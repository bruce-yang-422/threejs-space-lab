import * as THREE from 'three';
import { bindLineSwitch, constellationLines } from './constellation-lines.js';

import { skyDirection, skyFrame } from './catalog-sky.js';
import { chartMembers } from './zodiac-objects.js';

const radians = Math.PI / 180;

export function createZodiacChart(id, figure) {
  const target = new THREE.Group();
  const members = chartMembers(id, figure);
  const directions = members.map(o => skyDirection(o.ra, o.dec));
  const forward = directions.slice(0, figure.stars.length).reduce((sum,d) => sum.add(d), new THREE.Vector3()).normalize();
  const frame = skyFrame(forward);
  const distances = members.map(o => o.pc).filter(Boolean).sort((a,b) => a-b);
  const pivotPc = distances[Math.floor(distances.length / 2)];
  const unitsPerPc = Math.min(40 / pivotPc, 650 / distances.at(-1));
  const skyRadius = pivotPc * unitsPerPc;
  const positions = directions.map((d,i) => {
    const position = frame(d).multiplyScalar((members[i].pc ?? pivotPc) * unitsPerPc);
    position.z += skyRadius;
    return position;
  });
  const lines = constellationLines(positions, figure.paths, .85);
  target.add(lines);

  const starPositions = positions.slice(0, figure.stars.length);
  const geometry = new THREE.BufferGeometry().setFromPoints(starPositions);
  const solarEye = new THREE.Vector3(0, 0, skyRadius);
  geometry.setAttribute('solarDistance', new THREE.Float32BufferAttribute(starPositions.map(p => p.distanceTo(solarEye)), 1));
  geometry.setAttribute('magnitude', new THREE.Float32BufferAttribute(figure.stars.map(s => s[3]), 1));
  const colors = [];
  for (const [, , , , bv] of figure.stars) {
    const color = new THREE.Color(0xfff8ef);
    if (bv !== null && bv < .4) color.lerp(new THREE.Color(0xb4cdff), THREE.MathUtils.clamp((.4 - bv) / .7, 0, 1));
    if (bv !== null && bv > .4) color.lerp(new THREE.Color(0xffb47a), THREE.MathUtils.clamp((bv - .4) / 1.4, 0, 1));
    colors.push(color.r, color.g, color.b);
  }
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  const material = new THREE.ShaderMaterial({
    vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { pixelRatio: { value: 1 } },
    vertexShader: `
      uniform float pixelRatio;
      attribute float magnitude;
      attribute float solarDistance;
      varying vec3 tint;
      void main() {
        vec4 eye = modelViewMatrix * vec4(position, 1.);
        gl_Position = projectionMatrix * eye;
        float apparent = magnitude + 5. * log(max(length(eye.xyz), .001) / solarDistance) / log(10.);
        gl_PointSize = pixelRatio * clamp(4. + 10. * exp(-.25 * apparent), 4., 28.);
        tint = color;
      }`,
    fragmentShader: `
      varying vec3 tint;
      void main() {
        vec2 p = gl_PointCoord * 2. - 1.;
        float r2 = dot(p,p);
        float light = exp(-13. * r2) + .14 * exp(-4. * r2);
        gl_FragColor = vec4(tint, light * (1. - smoothstep(.65, 1., r2)));
        #include <colorspace_fragment>
      }`,
  });
  const stars = new THREE.Points(geometry, material);
  stars.onBeforeRender = renderer => {
    const height = renderer.getRenderTarget()?.height ?? renderer.domElement.height;
    material.uniforms.pixelRatio.value = height / renderer.domElement.clientHeight;
  };
  target.add(stars);

  for (let i = figure.stars.length; i < members.length; i++) {
    const marker = new THREE.Points(new THREE.BufferGeometry().setFromPoints([positions[i]]),
      new THREE.ShaderMaterial({
        uniforms: material.uniforms, transparent: true, depthWrite: false,
        vertexShader: 'uniform float pixelRatio; void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=16.*pixelRatio;}',
        fragmentShader: 'void main(){float r=length(gl_PointCoord-.5);float a=1.-smoothstep(.03,.09,abs(r-.34));gl_FragColor=vec4(.34,.92,.87,a);}',
      }));
    target.add(marker);
  }
  function pick(pointer, camera, bounds) {
    let nearest = null, best = 11;
    positions.forEach((p,i) => {
      const v = target.localToWorld(p.clone()).project(camera);
      const pixels = Math.hypot((v.x-pointer.x)*bounds.width/2,(v.y-pointer.y)*bounds.height/2);
      if (Math.abs(v.z) < 1 && pixels < best) { best = pixels; nearest = members[i]; }
    });
    return nearest;
  }
  // Project the chart bounds from the observer so wide and tall figures both fit.
  const halfWidth = Math.max(...positions.map(p => Math.abs(p.x) / (skyRadius - p.z)));
  const halfHeight = Math.max(...positions.map(p => Math.abs(p.y) / (skyRadius - p.z)));
  function fitZoom(camera) {
    return .72 * Math.tan(camera.fov * radians / 2) / Math.max(halfWidth / camera.aspect, halfHeight);
  }
  function open(info, beginFocus, choose) {
    const reset = () => beginFocus(target, {direction: new THREE.Vector3(0,0,1), distance: skyRadius, minDistance: .1});
    reset();
    info.innerHTML = `<h2>${figure.name}</h2><div class="en">${figure.english}</div>
      <p>從太陽系看向${figure.name}，上方是天北，左方是天東。拖曳可從側面查看恆星的遠近。背景依星表方向與距離繪製。點星點可近看恆星，青色圓環標示星雲。</p>
      <p><label>天體 <select id="zodiacMember"></select></label> <button type="button" id="inspectMember">近看天體</button></p>
      <label><input type="checkbox" role="switch" id="zodiacLines"> 顯示星座虛線</label>
      <p><button type="button" id="zodiacReset">回到太陽系觀測方向</button></p>
      <p class="asset-credit"><a href="https://github.com/ofrohn/d3-celestial">D3-Celestial 星圖與連線</a> · <a href="./credits.html">資料來源</a></p>`;
    const missingDistances = members.filter(o => !o.pc);
    if (missingDistances.length) {
      const note = document.createElement('p');
      note.textContent = missingDistances.map(o => o.name).join('、') + ' 的星表距離未定；星圖保留觀測方向，側視深度採用成員距離中位數。';
      info.querySelector('.asset-credit').before(note);
    }
    const select = info.querySelector('#zodiacMember');
    members.forEach((o,i) => select.add(new Option(o.id ? o.name+' · '+o.id : o.name, String(i))));
    info.querySelector('#inspectMember').onclick = () => choose(members[Number(select.value)]);
    bindLineSwitch(info.querySelector('#zodiacLines'), lines);
    info.querySelector('#zodiacReset').onclick = reset;
  }
  return { id, target, fitZoom, open, members, frame, skyRadius, unitsPerPc, pick };
}
