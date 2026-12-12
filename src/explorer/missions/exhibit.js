import * as THREE from 'three';
import { scene } from '../renderer.js';
import { corona, stars } from '../bodies/solar-system.js';
import { view } from '../view-state.js';
// 已飛行太空載具的近距離教學模型區。
export const exhibitRoot = new THREE.Group();
exhibitRoot.position.set(0, 75, 0);
exhibitRoot.visible = false;
scene.add(exhibitRoot);
const exhibitLight = new THREE.DirectionalLight(0xffffff, 3.2);
exhibitLight.position.set(8, 12, 10);
exhibitRoot.add(exhibitLight);
exhibitRoot.add(new THREE.HemisphereLight(0xdbeafe, 0x172033, 1.4));
export function setSolarSystemVisible(visible) {
  scene.children.forEach((object) => {
    if (object !== exhibitRoot && !object.isLight && object !== stars)
      object.visible = visible && (object !== corona || !view.realSolarScale);
  });
}
export function clearExhibit() {
  while (exhibitRoot.children.length > 2) {
    const o = exhibitRoot.children[2];
    exhibitRoot.remove(o);
  }
}
