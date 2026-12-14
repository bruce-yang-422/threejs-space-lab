import * as THREE from 'three';
import { fieldStars } from './dipper-field.js';

// VizieR I/311/hip2: HIP, ICRS RA and Dec (degrees; epoch J1991.25), parallax (mas).
export const dipperStars = [
  ['天樞', 'Dubhe', 54061, 165.93265337, 61.75111903, 26.54, 26.85, 4650, 'K 型巨星 · 主星'],
  ['天璇', 'Merak', 53910, 165.45996142, 56.38234469, 40.90, 3.02, 9377, 'A 型星'],
  ['天璣', 'Phecda', 58001, 178.45725512, 53.69473297, 39.21, 3.385, 6751, '快速自轉的 A 型主星', 2.186, 10520],
  ['天權', 'Megrez', 59774, 183.85603762, 57.03259770, 40.51, 1.4, 9480, 'A 型主序星'],
  ['玉衡', 'Alioth', 62956, 193.50680405, 55.95984299, 39.51, 4.29, 8908, 'A 型化學特殊星'],
  ['開陽', 'Mizar', 65378, 200.98091528, 54.92541509, 38.01, 2.4, 9000, '多星系統 · 開陽 Aa'],
  ['瑤光', 'Alkaid', 67301, 206.88560910, 49.31330297, 31.38, 3.4, 15540, 'B 型主序星'],
].map(([name, english, hip, ra, dec, parallax, radius, temperature, description, polarRadius, polarTemperature]) => ({
  name, english, hip, ra, dec, parallax, radius, temperature, description, polarRadius, polarTemperature,
  distance: 3261.56 / parallax,
}));
const eyeDistance = 92; // Origin of the axes is the orbit-control pivot, in light-years.
const degrees = Math.PI / 180;
const centreRA = 186 * degrees, centreDec = 57 * degrees;
const forward = new THREE.Vector3(Math.cos(centreDec)*Math.cos(centreRA), Math.sin(centreDec), Math.cos(centreDec)*Math.sin(centreRA));
const west = new THREE.Vector3(Math.sin(centreRA), 0, -Math.cos(centreRA));
// Use the projection of the north celestial pole for a north-up, east-left sky.
const north = new THREE.Vector3(-Math.sin(centreDec)*Math.cos(centreRA), Math.cos(centreDec), -Math.sin(centreDec)*Math.sin(centreRA));

export function createBigDipper(onChoose) {
  const target = new THREE.Group();
  const sky = document.createElement('div');
  sky.className = 'dipper-labels';
  sky.hidden = true;
  document.body.append(sky);
  const positions = [], photometry = [], colors = [];
  const pointsByHip = new Map();
  const primaries = new Map(dipperStars.map(star => [star.hip, star]));
  const blue = new THREE.Color(0xb5cfff), white = new THREE.Color(0xfff8ef), amber = new THREE.Color(0xffbd80);
  for (const [hip, ra, dec, parallax, magnitude, bv] of fieldStars) {
    const primary = primaries.get(hip);
    const distance = primary?.distance ?? 3261.56 / parallax;
    const alpha = (primary?.ra ?? ra) * degrees, delta = (primary?.dec ?? dec) * degrees;
    const d = new THREE.Vector3(Math.cos(delta)*Math.cos(alpha), Math.sin(delta), Math.cos(delta)*Math.sin(alpha));
    const position = new THREE.Vector3(distance*d.dot(west), distance*d.dot(north), eyeDistance-distance*d.dot(forward));
    position.toArray(positions, positions.length);
    const tint = bv < .5 ? blue.clone().lerp(white, THREE.MathUtils.clamp((bv+.25)/.75,0,1))
      : white.clone().lerp(amber, THREE.MathUtils.clamp((bv-.5)/1.05,0,1));
    tint.toArray(colors, colors.length);
    photometry.push(distance, 10 ** (-.4 * (magnitude - 2)));
    if (primary) pointsByHip.set(hip, {position, magnitude});
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('photometry', new THREE.Float32BufferAttribute(photometry, 2));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  const light = new THREE.ShaderMaterial({
    vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { pixelRatio: { value: 1 } },
    vertexShader: `
      uniform float pixelRatio;
      attribute vec2 photometry;
      varying vec3 tint;
      varying float flux;
      void main() {
        vec4 eye = modelViewMatrix * vec4(position, 1.);
        float relativeDistance = photometry.x / max(length(eye.xyz), .001);
        flux = clamp(photometry.y * relativeDistance * relativeDistance, .001, 20.);
        gl_PointSize = pixelRatio * (2. + 12. * pow(flux, .36));
        gl_Position = projectionMatrix * eye;
        tint = color;
      }`,
    fragmentShader: `
      varying vec3 tint;
      varying float flux;
      void main() {
        vec2 p = 2. * gl_PointCoord - 1.;
        float r2 = dot(p,p);
        float psf = (exp(-28. * r2) + .08 * exp(-5. * r2)) * (1. - smoothstep(.65, 1., r2));
        gl_FragColor = vec4(tint * (1.3 + .5 * sqrt(flux)), psf * min(1., 1.3 * pow(flux, .28)));
        #include <colorspace_fragment>
      }`,
  });
  const field = new THREE.Points(geometry, light);
  field.onBeforeRender = renderer => {
    light.uniforms.pixelRatio.value = (renderer.getRenderTarget()?.height ?? renderer.domElement.height) / renderer.domElement.clientHeight;
  };
  target.add(field);
  const hitMaterial = new THREE.SpriteMaterial({visible: false});
  const stars = dipperStars.map(({name, english, hip, distance}) => {
    const {position, magnitude} = pointsByHip.get(hip);
    const star = new THREE.Sprite(hitMaterial);
    star.position.copy(position);
    star.scale.setScalar(1.85);
    target.add(star);
    const label = document.createElement('button');
    label.type = 'button';
    label.textContent = name;
    label.setAttribute('aria-label', '近看' + name + ' ' + english);
    label.onclick = () => onChoose(english);
    star.userData.english = english;
    sky.append(label);
    return { star, label, name, english, hip, distance, magnitude };
  });
  const edges = [[0,1],[1,2],[2,3],[3,0],[3,4],[4,5],[5,6]];
  const line = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(
    edges.flatMap(edge => edge.map(i => stars[i].star.position))
  ), new THREE.LineBasicMaterial({color:0x6cdcbc, transparent:true, opacity:.28}));
  line.visible = false;
  target.add(line);
  const projected = new THREE.Vector3();
  function updateLabels(camera) {
    sky.hidden = false;
    for (const {star,label} of stars) {
      star.getWorldPosition(projected).project(camera);
      label.hidden = Math.max(Math.abs(projected.x), Math.abs(projected.y), Math.abs(projected.z)) > 1;
      label.style.left = ((projected.x + 1) * 50) + '%';
      label.style.top = ((1 - projected.y) * 50) + '%';
    }
  }
  function open(info, beginFocus) {
    function face(side) {
      beginFocus(target, {
        direction: side ? new THREE.Vector3(1,.25,.18).normalize() : new THREE.Vector3(0,0,1),
        distance: side ? 72 / Math.min(1, innerWidth / innerHeight) : eyeDistance, minDistance: 2,
      });
    }
    face(false);
    info.innerHTML = `<h2>北斗七星</h2><div class="en">BIG DIPPER · URSA MAJOR</div>
      <p>從太陽系方向看，天樞、天璇、天璣、天權圍成斗身；從天權經玉衡、開陽再到瑤光，連成斗柄。切到側面可以看出七星的遠近差異。</p>
      <div class="dipper-views"><button type="button" data-side="sun">太陽系視角</button><button type="button" data-side="depth">側看深度</button></div>
      <label><input type="checkbox" id="dipperLines"> 七星連線</label>
      <p><label>恆星 <select id="dipperStar">${stars.map((s,i)=>`<option value="${i}">${s.name} · ${s.english}</option>`).join('')}</select></label></p>
      <p id="dipperDistance" aria-live="polite"></p><button type="button" id="dipperApproach">近看恆星</button>
      <p class="asset-credit">方向與距離依 Hipparcos 星表（ICRS，曆元 1991.25）。星點亮度與星色依 V 星等和 B−V 色指數呈現。<a href="https://vizier.cds.unistra.fr/viz-bin/VizieR?-source=I/311/hip2">七星位置</a> · <a href="https://heasarc.gsfc.nasa.gov/W3Browse/all/hipparcos.html">周邊星場與測光</a></p>`;
    info.querySelectorAll('[data-side]').forEach(b => b.onclick = () => face(b.dataset.side === 'depth'));
    const lines = info.querySelector('#dipperLines');
    lines.checked = line.visible;
    lines.onchange = () => {line.visible = lines.checked;};
    const select = info.querySelector('#dipperStar');
    function selectStar() {
      const selected = stars[Number(select.value)];
      for (const star of stars) star.label.classList.toggle('selected', star === selected);
      info.querySelector('#dipperDistance').textContent = selected.name + '距太陽系約 ' + selected.distance.toFixed(1) + ' 光年（HIP ' + selected.hip + '），視星等 ' + selected.magnitude.toFixed(2) + '。';
    }
    info.querySelector('#dipperApproach').onclick = () => onChoose(stars[Number(select.value)].english);
    select.onchange = selectStar;
    selectStar();
  }
  return {target, open, updateLabels, pickables: stars.map(s => s.star), hideLabels() {sky.hidden = true;}};
}
