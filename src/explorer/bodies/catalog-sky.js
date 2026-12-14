import * as THREE from 'three';
import { brightStars } from './bright-star-catalog.js';

export const byHip = new Map(brightStars.map(row => [row[0], row]));
const radians = Math.PI / 180;
export function skyDirection(ra, dec) {
  const a = ra * radians, d = dec * radians;
  return new THREE.Vector3(Math.cos(d)*Math.cos(a), Math.sin(d), Math.cos(d)*Math.sin(a));
}

export function skyFrame(forward) {
  const west = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), forward).normalize();
  const north = new THREE.Vector3().crossVectors(forward, west);
  return d => new THREE.Vector3(d.dot(west), d.dot(north), -d.dot(forward));
}

// Directions use the chart's fixed equatorial axes. The camera translation is
// expressed separately in parsecs so an orbit around one star doesn't spin the sky.
export function createCatalogSky() {
  const geometry = new THREE.BufferGeometry();
  const uniforms = { observer: {value: new THREE.Vector3()}, pixelRatio: {value: 1} };
  const material = new THREE.ShaderMaterial({
    uniforms, depthTest: false, depthWrite: false,
    vertexShader: `
      uniform vec3 observer;
      uniform float pixelRatio;
      attribute float parsecs;
      attribute float mag;
      attribute vec3 tint;
      varying vec3 light;
      void main() {
        vec3 delta = parsecs > 0. ? parsecs * position - observer : position;
        float distancePc = max(length(delta), .00001);
        float apparent = mag;
        if (parsecs > 0.) apparent += 5. * log(distancePc / parsecs) / log(10.);
        vec3 eye = mat3(viewMatrix) * (delta / distancePc);
        gl_Position = projectionMatrix * vec4(eye * 100., 1.);
        float bright = clamp(exp(-.42 * (apparent - 3.)), .02, 6.);
        gl_PointSize = pixelRatio * (2.2 + 2.2 * sqrt(bright));
        light = tint * min(1.8, bright);
      }`,
    fragmentShader: `
      varying vec3 light;
      void main() {
        vec2 xy = gl_PointCoord * 2. - 1.;
        float profile = exp(-5. * dot(xy,xy));
        if (profile < .04) discard;
        gl_FragColor = vec4(light * profile, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const points = new THREE.Points(geometry, material);
  points.name = 'Catalogue sky';
  points.frustumCulled = false;
  points.renderOrder = -10000;
  points.visible = false;
  points.onBeforeRender = renderer => {
    uniforms.pixelRatio.value = (renderer.getRenderTarget()?.height ?? renderer.domElement.height) / renderer.domElement.clientHeight;
  };
  let rows = [];
  function configure(frame, excluded, observer = new THREE.Vector3()) {
    uniforms.observer.value.copy(observer);
    rows = brightStars.filter(row => !excluded.has(row[0]) && (row[3] || !observer.lengthSq()));
    const directions = [], colors = [];
    const white = new THREE.Color(0xfff8f0), amber = new THREE.Color(0xffae75), blue = new THREE.Color(0xacceff);
    for (const [, ra, dec, , , bv] of rows) {
      frame(skyDirection(ra, dec)).toArray(directions, directions.length);
      const index = bv ?? .45;
      white.clone().lerp(index < .45 ? blue : amber, Math.min(1, Math.abs(index-.45))).toArray(colors, colors.length);
    }
    geometry.dispose();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(directions, 3));
    geometry.setAttribute('parsecs', new THREE.Float32BufferAttribute(rows.map(r => r[3] ?? 0), 1));
    geometry.setAttribute('mag', new THREE.Float32BufferAttribute(rows.map(r => r[4]), 1));
    geometry.setAttribute('tint', new THREE.Float32BufferAttribute(colors, 3));
  }
  function pick(pointer, camera, bounds) {
    const v = new THREE.Vector3(), positions = geometry.getAttribute('position');
    let best = 5, selected;
    rows.forEach((row, i) => {
      v.fromBufferAttribute(positions, i);
      if (row[3]) {
        v.multiplyScalar(row[3]).sub(uniforms.observer.value);
        if (row[4] + 5 * Math.log10(v.length() / row[3]) > 7) return;
      }
      v.normalize().multiplyScalar(100).add(camera.position).project(camera);
      const distance = Math.hypot((v.x-pointer.x)*bounds.width/2, (v.y-pointer.y)*bounds.height/2);
      if (Math.abs(v.z)<1 && distance<best) {
        best=distance;
        const [hip,ra,dec,pc,magnitude,bv,name,spectrum] = row;
        selected = {hip,ra,dec,pc,magnitude,bv,name:name || 'HIP '+hip,spectrum};
      }
    });
    return selected;
  }
  return { points, configure, pick, observer: uniforms.observer.value };
}
