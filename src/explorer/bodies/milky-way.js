import * as THREE from 'three';
import { createLuminousDisk } from './galactic-disk.js';

import { thin, thick, thickProbability, solarRadius, orbitRate, patternRate } from './galactic-structure.js';
// In the companion annotated Spitzer plate the Sun is at (0.50, 0.692),
// with the Galactic centre at (0.50, 0.50). Image-down maps to local +Z.
const span = solarRadius / .192;
const tau = 2 * Math.PI;

function stellarVolume(image) {
  const resolution = 768;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = resolution;
  const context = canvas.getContext('2d');
  context.drawImage(image, 0, 0, resolution, resolution);
  const { data } = context.getImageData(0, 0, resolution, resolution);
  const count = 180000;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const brightness = new Float32Array(count);
  const rates = new Float32Array(count);
  const color = new THREE.Color();
  const white = new THREE.Color(1, 1, 1);
  // Local, repeatable sampling avoids changing other scenes' random sequences.
  let seed = 7241;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  // Draw the populations in random order so a shorter draw range still covers the galaxy.
  for (let i = 0; i < count;) {
    const disk = random() < thickProbability ? thick : thin;
    // The cylindrical area element is R dR. Its exponential-disk radial
    // distribution is Gamma(shape=2), the sum of two exponential draws.
    const r = -disk.length * (Math.log1p(-random()) + Math.log1p(-random()));
    if (r >= span / 2) continue;
    const angle = tau * random();
    const x = r * Math.cos(angle), z = r * Math.sin(angle);
    const u = .5 + x / span, v = .5 + z / span;
    const offset = 4 * (Math.floor(v * resolution) * resolution + Math.floor(u * resolution));
    const y = -disk.height * Math.log1p(-random()) * (random() < .5 ? -1 : 1);
    rates[i] = orbitRate(r);
    positions.set([x, y, z], 3 * i);
    color.setRGB(data[offset] / 255, data[offset + 1] / 255, data[offset + 2] / 255, THREE.SRGBColorSpace);
    color.multiplyScalar(1 / Math.max(color.r, color.g, color.b, .02));
    color.lerp(white, .32).toArray(colors, 3 * i);
    brightness[i++] = random() ** 7;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute('luminosity', new THREE.BufferAttribute(brightness, 1));
  geometry.setAttribute('orbitRate', new THREE.BufferAttribute(rates, 1));
  const material = new THREE.ShaderMaterial({
    uniforms: { bufferHeight: { value: 1 }, elapsedMyr: { value: 0 } },
    vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `
      uniform float bufferHeight;
      uniform float elapsedMyr;
      attribute float orbitRate;
      attribute float luminosity;
      varying vec3 starlight;
      void main() {
        vec3 localEye = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz;
        float a = orbitRate * elapsedMyr;
        vec3 star = position;
        star.xz = mat2(cos(a), sin(a), -sin(a), cos(a)) * position.xz;
        vec3 sight = normalize(localEye - star);
        vec4 eye = modelViewMatrix * vec4(star, 1.);
        gl_Position = projectionMatrix * eye;
        float pixelsPerKpc = .5 * bufferHeight * projectionMatrix[1][1] / max(.01, -eye.z);
        gl_PointSize = clamp(1. + pixelsPerKpc * mix(.012, .10, luminosity), 1., 5.);
        // Light from far-side stars crosses more of the dusty midplane.
        float nearSideHeight = position.y * sign(sight.y);
        float halfColumn = exp(-abs(nearSideHeight) / .22);
        float dust = nearSideHeight >= 0. ? halfColumn : 2. - halfColumn;
        float transmission = exp(-.28 * dust / max(.045, abs(sight.y)));
        starlight = color * (.045 + .85 * luminosity) * transmission;
      }`,
    fragmentShader: `
      varying vec3 starlight;
      void main() {
        vec2 p = 2. * gl_PointCoord - 1.;
        float r2 = dot(p, p);
        if (r2 > 1.) discard;
        float intensity = exp(-3.8 * r2) * (1. - smoothstep(.55, 1., r2));
        gl_FragColor = vec4(starlight, .32 * intensity);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const stars = new THREE.Points(geometry, material);
  stars.onBeforeRender = renderer => {
    material.uniforms.bufferHeight.value = renderer.getRenderTarget()?.height ?? renderer.domElement.height;
  };
  return stars;
}

export function createMilkyWay(highQuality = true) {
  let stars, disk;
  let elapsedMyr = 0;
  function setQuality(high) {
    highQuality = high;
    if (stars) {
      const total = stars.geometry.getAttribute('position').count;
      stars.geometry.setDrawRange(0, high ? total : Math.floor(total / 3));
    }
  }
  const target = new THREE.Group();
  const url = new URL('../../../assets/textures/milky-way-spitzer.jpg', import.meta.url);
  new THREE.TextureLoader().load(url.href, texture => {
    texture.colorSpace = THREE.SRGBColorSpace;
    disk = createLuminousDisk(texture, span);
    disk.renderOrder = -1;
    stars = stellarVolume(texture.image);
    setQuality(highQuality);
    target.add(disk, stars);
  });

  const sun = new THREE.Object3D();
  sun.position.set(0, .02, solarRadius);
  target.add(sun);
  const projected = new THREE.Vector3();
  function updatePin(camera, label) {
    sun.getWorldPosition(projected).project(camera);
    label.hidden = Math.abs(projected.x) > 1 || Math.abs(projected.y) > 1 || Math.abs(projected.z) > 1;
    if (!label.hidden) {
      label.style.left = ((projected.x + 1) * 50) + '%';
      label.style.top = ((1 - projected.y) * 50) + '%';
    }
  }
  function advance(seconds) {
    elapsedMyr += seconds * 5;
    if (disk) disk.rotation.y = -(elapsedMyr * patternRate) % tau;
    if (stars) stars.material.uniforms.elapsedMyr.value = elapsedMyr;
    const angle = elapsedMyr * orbitRate(solarRadius);
    sun.position.set(-solarRadius * Math.sin(angle), .02, solarRadius * Math.cos(angle));
  }
  return { target, updatePin, advance, setQuality };
}
