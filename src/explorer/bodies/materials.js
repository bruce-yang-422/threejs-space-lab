import * as THREE from 'three';
import { renderer } from '../renderer.js';
export function planetTexture(base, land, seed = 1, bands = false, s = 1024) {
  const c = document.createElement('canvas');
  c.width = c.height = s;
  const x = c.getContext('2d');
  x.fillStyle = base;
  x.fillRect(0, 0, s, s);
  let n = seed * 999;
  const rnd = () => {
    n = Math.sin(n * 12.9898) * 43758.5453;
    return n - Math.floor(n);
  };
  if (bands) {
    for (let y = 0; y < s; y += 12 + rnd() * 22) {
      x.fillStyle = land;
      x.globalAlpha = 0.12 + rnd() * 0.28;
      x.fillRect(0, y, s, 8 + rnd() * 26);
    }
  } else
    for (let i = 0; i < 1100; i++) {
      const px = rnd() * s,
        py = rnd() * s,
        rx = 5 + rnd() * 90,
        ry = 3 + rnd() * 36;
      x.fillStyle = land;
      x.globalAlpha = 0.04 + rnd() * 0.28;
      x.beginPath();
      x.ellipse(px, py, rx, ry, rnd() * Math.PI, 0, Math.PI * 2);
      x.fill();
    }
  const g = x.createLinearGradient(0, 0, 0, s);
  g.addColorStop(0, '#ffffff18');
  g.addColorStop(0.5, '#ffffff00');
  g.addColorStop(1, '#00000055');
  x.globalAlpha = 1;
  x.fillStyle = g;
  x.fillRect(0, 0, s, s);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return t;
}
// 2:1 經緯度展開貼圖可直接使用 Three.js 球體的標準 UV。
const earthPhoto = new THREE.TextureLoader().load('./assets/textures/earth-color-2k.jpg');
earthPhoto.colorSpace = THREE.SRGBColorSpace;
earthPhoto.anisotropy = renderer.capabilities.getMaxAnisotropy();
earthPhoto.wrapS = THREE.RepeatWrapping;
export const earthMaterial = new THREE.MeshStandardMaterial({
  map: earthPhoto,
  roughness: 0.76,
  metalness: 0,
});
const moonPhoto = new THREE.TextureLoader().load('./assets/textures/moon-color-4k.jpg');
moonPhoto.colorSpace = THREE.SRGBColorSpace;
moonPhoto.anisotropy = renderer.capabilities.getMaxAnisotropy();
moonPhoto.wrapS = THREE.RepeatWrapping;
export const moonMaterial = new THREE.MeshStandardMaterial({
  map: moonPhoto,
  bumpMap: moonPhoto,
  bumpScale: 0.018,
  roughness: 0.96,
  metalness: 0,
});
const saturnPhoto = new THREE.TextureLoader().load('./assets/textures/saturn-color-4k.jpg');
saturnPhoto.colorSpace = THREE.SRGBColorSpace;
saturnPhoto.anisotropy = renderer.capabilities.getMaxAnisotropy();
saturnPhoto.wrapS = THREE.RepeatWrapping;
const saturnMaterial = new THREE.MeshStandardMaterial({
  map: saturnPhoto,
  emissiveMap: saturnPhoto,
  emissive: 0x24180c,
  emissiveIntensity: 0.2,
  roughness: 0.82,
  metalness: 0,
});
const jupiterPhoto = new THREE.TextureLoader().load('./assets/textures/jupiter-color-4k.jpg');
jupiterPhoto.colorSpace = THREE.SRGBColorSpace;
jupiterPhoto.anisotropy = renderer.capabilities.getMaxAnisotropy();
jupiterPhoto.wrapS = THREE.RepeatWrapping;
const jupiterMaterial = new THREE.MeshStandardMaterial({ map: jupiterPhoto, roughness: 0.8, metalness: 0 });
const marsPhoto = new THREE.TextureLoader().load('./assets/textures/mars-color-2k.jpg');
marsPhoto.colorSpace = THREE.SRGBColorSpace;
marsPhoto.anisotropy = renderer.capabilities.getMaxAnisotropy();
marsPhoto.wrapS = THREE.RepeatWrapping;
const marsMaterial = new THREE.MeshStandardMaterial({
  map: marsPhoto,
  bumpMap: marsPhoto,
  bumpScale: 0.008,
  roughness: 0.94,
  metalness: 0,
});
const mercuryPhoto = new THREE.TextureLoader().load('./assets/textures/mercury-color-2k.jpg');
mercuryPhoto.colorSpace = THREE.SRGBColorSpace;
mercuryPhoto.anisotropy = renderer.capabilities.getMaxAnisotropy();
mercuryPhoto.wrapS = THREE.RepeatWrapping;
const mercuryMaterial = new THREE.MeshStandardMaterial({
  map: mercuryPhoto,
  bumpMap: mercuryPhoto,
  bumpScale: 0.012,
  roughness: 0.96,
  metalness: 0,
});
const venusPhoto = new THREE.TextureLoader().load('./assets/textures/venus-surface-4k.jpg');
venusPhoto.colorSpace = THREE.SRGBColorSpace;
venusPhoto.anisotropy = renderer.capabilities.getMaxAnisotropy();
venusPhoto.wrapS = THREE.RepeatWrapping;
const venusMaterial = new THREE.MeshStandardMaterial({
  map: venusPhoto,
  bumpMap: venusPhoto,
  bumpScale: 0.006,
  roughness: 0.9,
  metalness: 0,
});
const uranusPhoto = new THREE.TextureLoader().load('./assets/textures/uranus-atmosphere-1k.jpg');
uranusPhoto.colorSpace = THREE.SRGBColorSpace;
uranusPhoto.anisotropy = renderer.capabilities.getMaxAnisotropy();
uranusPhoto.wrapS = THREE.RepeatWrapping;
const uranusMaterial = new THREE.MeshStandardMaterial({
  map: uranusPhoto,
  roughness: 0.88,
  metalness: 0,
  // Low-level display fill keeps the cloud texture readable on the night side.
  emissive: 0xffffff,
  emissiveMap: uranusPhoto,
  emissiveIntensity: 0.09,
});
const neptunePhoto = new THREE.TextureLoader().load('./assets/textures/neptune-atmosphere-1k.jpg');
neptunePhoto.colorSpace = THREE.SRGBColorSpace;
neptunePhoto.anisotropy = renderer.capabilities.getMaxAnisotropy();
neptunePhoto.wrapS = THREE.RepeatWrapping;
const neptuneMaterial = new THREE.MeshStandardMaterial({ map: neptunePhoto, roughness: 0.86, metalness: 0 });
const plutoPhoto = new THREE.TextureLoader().load('./assets/textures/pluto-color-512.png');
plutoPhoto.colorSpace = THREE.SRGBColorSpace;
plutoPhoto.anisotropy = renderer.capabilities.getMaxAnisotropy();
plutoPhoto.wrapS = THREE.RepeatWrapping;
const plutoMaterial = new THREE.MeshStandardMaterial({
  map: plutoPhoto,
  bumpMap: plutoPhoto,
  bumpScale: 0.003,
  roughness: 0.96,
  metalness: 0,
});
function saturnRingTexture() {
  const s = 1024,
    c = document.createElement('canvas');
  c.width = c.height = s;
  const x = c.getContext('2d'),
    g = x.createRadialGradient(s / 2, s / 2, s * 0.21, s / 2, s / 2, s * 0.5);
  g.addColorStop(0, '#b8a27c00');
  g.addColorStop(0.08, '#d8c49cbb');
  g.addColorStop(0.25, '#ead9b5dd');
  g.addColorStop(0.43, '#b9a27699');
  g.addColorStop(0.52, '#201b1508');
  g.addColorStop(0.57, '#201b1508');
  g.addColorStop(0.61, '#cbb589cc');
  g.addColorStop(0.78, '#e1cda4aa');
  g.addColorStop(0.93, '#a9946b66');
  g.addColorStop(1, '#8f7d5d00');
  x.fillStyle = g;
  x.fillRect(0, 0, s, s);
  for (let i = 0; i < 80; i++) {
    const r = s * (0.235 + Math.random() * 0.25);
    x.strokeStyle = `rgba(255,245,220,${Math.random() * 0.11})`;
    x.lineWidth = 0.4 + Math.random() * 1.3;
    x.beginPath();
    x.arc(s / 2, s / 2, r, 0, Math.PI * 2);
    x.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return t;
}
export const ringMaterial = new THREE.MeshStandardMaterial({
  map: saturnRingTexture(),
  transparent: true,
  alphaTest: 0.025,
  side: THREE.DoubleSide,
  roughness: 0.88,
  metalness: 0,
  depthWrite: false,
});

export const planetMaterials = {
  水星: mercuryMaterial,
  金星: venusMaterial,
  地球: earthMaterial,
  火星: marsMaterial,
  木星: jupiterMaterial,
  土星: saturnMaterial,
  天王星: uranusMaterial,
  海王星: neptuneMaterial,
  冥王星: plutoMaterial,
};
