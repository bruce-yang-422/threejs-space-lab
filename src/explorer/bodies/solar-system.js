import * as THREE from 'three';
import { scene, renderer } from '../renderer.js';
import { planetTexture, planetMaterials, moonMaterial, ringMaterial } from './materials.js';
import { planets } from './body-catalog.js';
// 星空使用 BufferGeometry，12,000 顆星只需一次 draw call。
const starCount = 12000,
  sp = new Float32Array(starCount * 3),
  sc = new Float32Array(starCount * 3),
  tmp = new THREE.Color();
for (let i = 0; i < starCount; i++) {
  const r = 650 + Math.random() * 650,
    u = Math.random() * 2 - 1,
    a = Math.random() * Math.PI * 2,
    k = Math.sqrt(1 - u * u);
  sp.set([r * k * Math.cos(a), r * u, r * k * Math.sin(a)], i * 3);
  tmp.setHSL(0.52 + Math.random() * 0.14, 0.25 + Math.random() * 0.55, 0.65 + Math.random() * 0.35);
  sc.set([tmp.r, tmp.g, tmp.b], i * 3);
}
const sg = new THREE.BufferGeometry();
sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
sg.setAttribute('color', new THREE.BufferAttribute(sc, 3));
const stars = new THREE.Points(
  sg,
  new THREE.PointsMaterial({
    size: 0.85,
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
  }),
);
scene.add(stars);

const pickables = [],
  systems = [];
function orbitLine(r) {
  const pts = Array.from({ length: 256 }, (_, i) => {
    const a = (i / 256) * Math.PI * 2;
    return new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r);
  });
  const g = new THREE.BufferGeometry().setFromPoints(pts);
  const line = new THREE.LineLoop(
    g,
    new THREE.LineBasicMaterial({ color: 0x6b8bb3, transparent: true, opacity: 0.22 }),
  );
  scene.add(line);
  return line;
}
const sunPhoto = new THREE.TextureLoader().load('./assets/textures/sun-color-4k.jpg');
sunPhoto.colorSpace = THREE.SRGBColorSpace;
sunPhoto.anisotropy = renderer.capabilities.getMaxAnisotropy();
sunPhoto.wrapS = THREE.RepeatWrapping;
const sun = new THREE.Mesh(
  new THREE.SphereGeometry(20, 128, 96),
  new THREE.MeshBasicMaterial({ map: sunPhoto }),
);
sun.userData = {
  name: '太陽',
  en: 'SUN',
  radius: '696,340 km',
  period: '銀河系中心約 2.3 億年',
  temp: '約 5,500°C（表面）',
  fact: '占太陽系總質量的 99.86%。太陽尺寸在全景中經過壓縮；九個行星彼此使用真實直徑比例。',
  focusRadius: 22,
};
pickables.push(sun);
scene.add(sun);
// 真空中的直射陽光使用中性白色；暖色只保留在可見的太陽本體與日冕。
const sunlight = new THREE.PointLight(0xffffff, 200, 1200, 1);
sunlight.castShadow = false;
scene.add(sunlight);
scene.add(new THREE.AmbientLight(0x40506a, 0.38));
const corona = new THREE.Sprite(
  new THREE.SpriteMaterial({
    map: (() => {
      const c = document.createElement('canvas');
      c.width = c.height = 512;
      const x = c.getContext('2d'),
        g = x.createRadialGradient(256, 256, 40, 256, 256, 256);
      g.addColorStop(0, '#fffde8bb');
      g.addColorStop(0.2, '#fff1b844');
      g.addColorStop(1, '#ffd36a00');
      x.fillStyle = g;
      x.fillRect(0, 0, 512, 512);
      return new THREE.CanvasTexture(c);
    })(),
    transparent: true,
    opacity: 0.72,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  }),
);
corona.scale.set(54, 54, 1);
scene.add(corona);
planets.forEach((d, index) => {
  const [name, en, dist, size, base, land, speed, spin, radius, period, temp, fact] = d;
  const track = orbitLine(dist);
  const pivot = new THREE.Group();
  scene.add(pivot);
  const mat =
    planetMaterials[name] ??
    new THREE.MeshStandardMaterial({
      map: planetTexture(base, land, index + 2, index === 4 || index === 5),
      roughness: index === 0 ? 0.9 : 0.65,
      metalness: 0.02,
    });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(size, 128, 96), mat);
  mesh.position.x = dist;
  // 行星尺寸為了可見性大幅放大；禁用跨行星 Shadow Map，避免產生比例失真的巨大假日食。
  mesh.castShadow = false;
  mesh.receiveShadow = true;
  mesh.userData = { name, en, radius, period, temp, fact };
  pivot.rotation.y = index * 0.73;
  pickables.push(mesh);
  pivot.add(mesh);
  systems.push({ name, pivot, mesh, speed, spin, dist, track });
  if (name === '土星') {
    mesh.userData.focusRadius = size * 2.65;
    const tiltGroup = new THREE.Group();
    tiltGroup.position.copy(mesh.position);
    tiltGroup.rotation.z = THREE.MathUtils.degToRad(26.7);
    pivot.remove(mesh);
    mesh.position.set(0, 0, 0);
    tiltGroup.add(mesh);
    pivot.add(tiltGroup);
    const ring = new THREE.Mesh(new THREE.RingGeometry(size * 1.25, size * 2.35, 320), ringMaterial);
    ring.rotation.x = Math.PI / 2;
    ring.castShadow = false;
    ring.receiveShadow = true;
    tiltGroup.add(ring);
    systems[systems.length - 1].tiltGroup = tiltGroup;
  }
  if (name === '天王星') mesh.rotation.z = Math.PI * 0.54;
  if (name === '地球') {
    const mp = new THREE.Group();
    mesh.add(mp);
    const moon = new THREE.Mesh(new THREE.SphereGeometry(0.29, 64, 48), moonMaterial);
    moon.position.x = 2.15;
    moon.castShadow = false;
    moon.receiveShadow = true;
    moon.userData = {
      name: '月球',
      en: 'THE MOON',
      radius: '1,737 km',
      period: '27.3 天',
      temp: '約 -173°C 至 127°C',
      fact: '地球唯一的天然衛星，表面遍布撞擊坑、月海與高地。',
    };
    pickables.push(moon);
    mp.add(moon);
    systems[systems.length - 1].moonPivot = mp;
    systems[systems.length - 1].moon = moon;
  }
});
export const earthSystem = systems.find((system) => system.name === '地球');
export const moonDisplayGeometry = earthSystem.moon.geometry;
export const moonDisplayDistance = earthSystem.moon.position.x;
export { stars, sun, corona, pickables, systems };
