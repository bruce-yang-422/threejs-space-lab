import * as THREE from 'three';
import { exhibitRoot } from './exhibit.js';
import { earthMaterial } from '../bodies/materials.js';
import { view } from '../view-state.js';
export const earthOrbitAltitudes = {
  國際太空站: 420,
  天宮太空站: 390,
  哈伯太空望遠鏡: 540,
  費米伽瑪射線望遠鏡: 550,
  'Landsat 8／9': 705,
  '向日葵 9 號': 35786,
  'GPS Block IIR 衛星': 20200,
};
const earthOrbitAxis = new THREE.Vector3(1, 0, 0);
function orbitPosition(output, radius, angle, inclination) {
  return output
    .set(Math.cos(angle) * radius, 0, -Math.sin(angle) * radius)
    .applyAxisAngle(earthOrbitAxis, inclination);
}
export function addEarthOrbitContext(model, title) {
  const altitude = earthOrbitAltitudes[title];
  const earthRadius = 10;
  const orbitRadius = earthRadius * (1 + altitude / 6371);
  const inclination = title === '國際太空站' ? THREE.MathUtils.degToRad(51.6) : 0;
  const earth = new THREE.Mesh(new THREE.SphereGeometry(earthRadius, 128, 96), earthMaterial);
  earth.rotation.y = Math.PI;
  exhibitRoot.add(earth);
  const points = Array.from({ length: 256 }, (_, i) =>
    orbitPosition(new THREE.Vector3(), orbitRadius, (i / 256) * Math.PI * 2, inclination),
  );
  const track = new THREE.LineLoop(
    new THREE.BufferGeometry().setFromPoints(points),
    new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.65 }),
  );
  exhibitRoot.add(track);
  orbitPosition(model.position, orbitRadius, 0, inclination);
  fitEarthOrbitModel(model, orbitRadius, earthRadius);
  exhibitRoot.userData = { name: title, focusRadius: orbitRadius + 4, unitKm: 637.1 };
  if (title === '國際太空站') {
    exhibitRoot.userData.orbit = {
      model,
      radius: orbitRadius,
      earthRadius,
      inclination,
      angle: 0,
      periodMinutes: 92,
    };
  }
}
export function fitEarthOrbitModel(model, orbitRadius, earthRadius) {
  const preferredScale = Math.max(0.12, Math.min(0.4, orbitRadius * 0.012));
  model.scale.setScalar(1);
  const localBounds = new THREE.Box3().setFromObject(model);
  const center = model.getWorldPosition(new THREE.Vector3());
  const envelope = localBounds.getBoundingSphere(new THREE.Sphere());
  const extent = envelope.radius + envelope.center.distanceTo(center);
  // Keep even the furthest part of an enlarged model outside the Earth.
  const safeScale =
    extent > 0 && Number.isFinite(extent) ? ((orbitRadius - earthRadius) * 0.82) / extent : preferredScale;
  model.scale.setScalar(Math.min(preferredScale, safeScale));
}
export function updateEarthOrbit(dt) {
  const orbit = exhibitRoot.userData.orbit;
  if (view.paused || view.scaleMode !== 'earthOrbit' || orbit?.model.parent !== exhibitRoot) return;
  if (orbit.ellipse) {
    const { a, b, e } = orbit.ellipse;
    orbit.angle = (orbit.angle + (dt * view.timeScale * Math.PI * 2) / 32) % (Math.PI * 2);
    let anomaly = orbit.angle;
    for (let i = 0; i < 5; i++)
      anomaly -= (anomaly - e * Math.sin(anomaly) - orbit.angle) / (1 - e * Math.cos(anomaly));
    orbit.model.position.set(a * (Math.cos(anomaly) - e), 0, -b * Math.sin(anomaly));
    return;
  }
  // One real second at 1× advances two simulated minutes.
  orbit.angle =
    (orbit.angle + ((dt * view.timeScale * 2) / orbit.periodMinutes) * Math.PI * 2) % (Math.PI * 2);
  orbitPosition(orbit.model.position, orbit.radius, orbit.angle, orbit.inclination);
}
