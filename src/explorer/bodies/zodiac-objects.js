import * as THREE from 'three';
import { byHip } from './catalog-sky.js';

import { nebulae } from './nebula-catalog.js';

export function chartMembers(id, figure) {
  const stars = figure.stars.map(([hip, ra, dec]) => {
    const [, , , pc, magnitude, bv, designation, spectrum] = byHip.get(hip);
    return { hip, ra, dec, pc, magnitude, bv, spectrum, name: designation || 'HIP ' + hip };
  });
  return stars.concat(nebulae.filter(o => o.sign === id).map(o => ({...o, pc: o.ly / 3.26156})));
}

const nebulaViews = new Map();
export function nebulaImage(object) {
  if (nebulaViews.has(object.id)) return nebulaViews.get(object.id);
  const material = new THREE.SpriteMaterial({toneMapped: false, color: 0xffffff});
  const sprite = new THREE.Sprite(material);
  material.map = new THREE.TextureLoader().load('./assets/references/' + object.file, texture => {
    texture.colorSpace = THREE.SRGBColorSpace;
    sprite.scale.set(2, 2 * texture.image.height / texture.image.width, 1);
  });
  sprite.scale.set(2, 2, 1);
  nebulaViews.set(object.id, sprite);
  return sprite;
}
