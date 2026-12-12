import * as THREE from 'three';
import { scene, camera, controls } from './renderer.js';
import { exhibitRoot } from './missions/exhibit.js';
import { earthSystem, moonDisplayGeometry, moonDisplayDistance } from './bodies/solar-system.js';
import { collinearLagrangeRatios } from './bodies/orbital-math.js';
import { view } from './view-state.js';
export function createLagrangeView({ overview, beginFocus, info }) {
  const webbPin = document.querySelector('#webbPin');
  const webbEarth = earthSystem.mesh,
    webbMoon = earthSystem.moon;
  const webbEarthPin = document.querySelector('#webbEarthPin');
  const earthDisplayGeometry = webbEarth.geometry;
  const unitsPerKm = webbEarth.position.x / 149_597_870.7;
  const earthToScale = new THREE.SphereGeometry(6371 * unitsPerKm, 64, 48);
  const moonToScale = new THREE.SphereGeometry(1737 * unitsPerKm, 48, 32);
  function updateWebbBodyScale() {
    if (view.realSolarScale) return;
    const proportional = view.scaleMode === 'webbLocation';
    if ((webbEarth.geometry === earthToScale) === proportional) return;
    webbEarth.geometry = proportional ? earthToScale : earthDisplayGeometry;
    webbMoon.geometry = proportional ? moonToScale : moonDisplayGeometry;
    webbMoon.position.x = proportional ? 384400 * unitsPerKm : moonDisplayDistance;
  }
  const webbEarthPosition = new THREE.Vector3();
  const webbPosition = new THREE.Vector3();
  const webbProjection = new THREE.Vector3();
  const webbTarget = new THREE.Object3D();
  const earthOrbitRadius = webbEarth.position.x;
  const lagrangeOffset = (earthOrbitRadius * 1_500_000) / 149_597_870.7;
  const physicalLagrangeRatios = collinearLagrangeRatios();
  function lagrangePointsOverlapEarth(index) {
    const offset = view.realSolarScale
      ? webbEarthPosition.length() * Math.abs(physicalLagrangeRatios[index] - 1)
      : lagrangeOffset;
    return offset <= webbEarth.geometry.parameters.radius * webbEarth.scale.x;
  }
  const lagrangePoints = [
    new THREE.Vector3(earthOrbitRadius - lagrangeOffset, 0, 0),
    new THREE.Vector3(earthOrbitRadius + lagrangeOffset, 0, 0),
    new THREE.Vector3(-earthOrbitRadius, 0, 0),
    new THREE.Vector3(earthOrbitRadius * 0.5, 0, (-earthOrbitRadius * Math.sqrt(3)) / 2),
    new THREE.Vector3(earthOrbitRadius * 0.5, 0, (earthOrbitRadius * Math.sqrt(3)) / 2),
  ];
  const earthOrbitPoint = new THREE.Vector3(earthOrbitRadius, 0, 0);
  const sunPoint = new THREE.Vector3();
  const [, l2, l3, l4, l5] = lagrangePoints;
  const lagrangeGeometry = new THREE.BufferGeometry().setFromPoints([
    l3,
    l2,
    sunPoint,
    l4,
    l4,
    earthOrbitPoint,
    sunPoint,
    l5,
    l5,
    earthOrbitPoint,
  ]);
  const physicalLagrangePoints = lagrangePoints.map((point, index) =>
    index < 3 ? new THREE.Vector3(physicalLagrangeRatios[index] * earthOrbitRadius, 0, 0) : point,
  );
  const physicalLagrangeGeometry = new THREE.BufferGeometry().setFromPoints([
    physicalLagrangePoints[2],
    physicalLagrangePoints[1],
    sunPoint,
    l4,
    l4,
    earthOrbitPoint,
    sunPoint,
    l5,
    l5,
    earthOrbitPoint,
  ]);
  const lagrangeMaterial = new THREE.LineDashedMaterial({
    color: 0x79cdda,
    transparent: true,
    opacity: 0.62,
    dashSize: 2,
    gapSize: 1.35,
    depthWrite: false,
  });
  const lagrangeLines = new THREE.LineSegments(lagrangeGeometry, lagrangeMaterial);
  lagrangeLines.computeLineDistances();
  lagrangeLines.visible = false;
  scene.add(lagrangeLines);
  const lagrangeLabels = lagrangePoints.map((_, index) => {
    const label = document.createElement('span');
    label.className = 'lagrange-pin';
    label.textContent = 'L' + (index + 1);
    label.hidden = true;
    document.body.append(label);
    return label;
  });
  const lagrangeToggle = document.querySelector('#lagrangeToggle');
  const lagrangeLegend = document.querySelector('#lagrangeLegend');
  const lagrangeProjection = new THREE.Vector3();
  let lagrangeEnabled = false;
  let webbLagrangeOverride = null;
  lagrangeToggle.addEventListener('click', () => {
    if (view.scaleMode === 'webbLocation') {
      webbLagrangeOverride = !(webbLagrangeOverride ?? true);
    } else {
      lagrangeEnabled = !lagrangeEnabled;
      if (lagrangeEnabled) overview();
    }
  });
  function updateLagrangeOverlay() {
    const visible =
      view.scaleMode === 'webbLocation'
        ? (webbLagrangeOverride ?? true)
        : view.scaleMode === 'solar' && lagrangeEnabled;
    lagrangeToggle.setAttribute('aria-pressed', String(visible));
    lagrangeLegend.hidden = !visible;
    lagrangeLines.visible = visible;
    if (visible) {
      webbEarth.getWorldPosition(webbEarthPosition);
      lagrangeLines.rotation.y = Math.atan2(-webbEarthPosition.z, webbEarthPosition.x);
      lagrangeLines.scale.setScalar(webbEarthPosition.length() / earthOrbitRadius);
      lagrangeLines.updateMatrixWorld(true);
      camera.updateMatrixWorld();
    }
    lagrangeLabels.forEach((label, index) => {
      if (
        !visible ||
        (index < 2 && lagrangePointsOverlapEarth(index)) ||
        (view.scaleMode === 'webbLocation' && index === 1)
      ) {
        label.hidden = true;
        return;
      }
      lagrangeProjection
        .copy((view.realSolarScale ? physicalLagrangePoints : lagrangePoints)[index])
        .applyMatrix4(lagrangeLines.matrixWorld)
        .project(camera);
      label.hidden =
        Math.abs(lagrangeProjection.x) > 1 ||
        Math.abs(lagrangeProjection.y) > 1 ||
        Math.abs(lagrangeProjection.z) > 1;
      label.style.left = ((lagrangeProjection.x + 1) * innerWidth) / 2 + 'px';
      label.style.top = ((1 - lagrangeProjection.y) * innerHeight) / 2 + 'px';
    });
  }
  function syncWebbTarget() {
    webbEarth.getWorldPosition(webbEarthPosition);
    const offset = view.realSolarScale
      ? webbEarthPosition.length() * (physicalLagrangeRatios[1] - 1)
      : lagrangeOffset;
    webbPosition.copy(webbEarthPosition).multiplyScalar(1 + offset / webbEarthPosition.length());
    webbTarget.position.copy(webbPosition);
  }
  function updateWebbPin() {
    webbPin.classList.toggle('webb-callout', view.scaleMode === 'webbLocation');
    webbEarthPin.hidden = true;
    if (view.scaleMode === 'webbLocation') {
      camera.updateMatrixWorld();
      webbProjection.copy(webbEarthPosition).project(camera);
      if (
        Math.abs(webbProjection.x) <= 1 &&
        Math.abs(webbProjection.y) <= 1 &&
        Math.abs(webbProjection.z) <= 1
      ) {
        const distance = camera.position.distanceTo(webbEarthPosition);
        const diameter =
          (webbEarth.geometry.parameters.radius * innerHeight) /
          (distance * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
        webbEarthPin.classList.toggle('earth-miniature', diameter < 20);
        webbEarthPin.hidden = false;
        webbEarthPin.style.left = ((webbProjection.x + 1) * innerWidth) / 2 + 'px';
        webbEarthPin.style.top = ((1 - webbProjection.y) * innerHeight) / 2 + 'px';
      }
      webbPin.textContent = 'JWST · L2';
      webbProjection.copy(webbPosition);
    } else if (
      view.scaleMode === 'earthOrbit' &&
      ['哈伯太空望遠鏡', '凌日系外行星巡天衛星'].includes(view.focus?.userData.name)
    ) {
      webbPin.textContent = view.focus.userData.name === '哈伯太空望遠鏡' ? 'HST' : 'TESS';
      view.focus.getWorldPosition(webbProjection);
    } else if (
      view.scaleMode === 'earthOrbit' &&
      exhibitRoot.userData.name === '國際太空站' &&
      exhibitRoot.userData.orbit?.model.children.length === 0
    ) {
      webbPin.textContent = 'ISS';
      exhibitRoot.userData.orbit.model.getWorldPosition(webbProjection);
    } else {
      webbPin.hidden = true;
      return;
    }
    camera.updateMatrixWorld();
    webbProjection.project(camera);
    webbPin.hidden =
      Math.abs(webbProjection.x) > 1 || Math.abs(webbProjection.y) > 1 || Math.abs(webbProjection.z) > 1;
    webbPin.style.left = ((webbProjection.x + 1) * innerWidth) / 2 + 'px';
    webbPin.style.top = ((1 - webbProjection.y) * innerHeight) / 2 + 'px';
  }
  function showWebbLocation() {
    overview();
    view.scaleMode = 'webbLocation';
    webbLagrangeOverride = null;
    syncWebbTarget();
    const distance = Math.min(
      controls.maxDistance,
      (view.realSolarScale ? 1.6 : 190) / Math.min(camera.aspect, 1),
    );
    beginFocus(webbTarget, { distance, direction: new THREE.Vector3(0, 1, 0.001).normalize() });
    info.innerHTML =
      '<h2>詹姆斯・韋伯望遠鏡</h2><div class="en">JWST · SUN–EARTH L2</div><p>韋伯繞日地 L2 附近的暈軌道運行。L2 在地球背向太陽的一側，距地球約 150 萬公里。</p><p class="hint">地月與 L2 的位置維持同一尺度。遠看時，地球以小球圖示標記；拉近後可看比例模型。</p><p class="asset-credit"><button type="button" data-webb-view="model">近看 3D 模型</button></p>';
  }

  function setPhysicalScale(enabled) {
    lagrangeLines.geometry = enabled ? physicalLagrangeGeometry : lagrangeGeometry;
    lagrangeLines.computeLineDistances();
  }
  return {
    showWebbLocation,
    updateWebbBodyScale,
    syncWebbTarget,
    updateWebbPin,
    updateLagrangeOverlay,
    setPhysicalScale,
  };
}
