import * as THREE from 'three';
import { systems, pickables } from './solar-system.js';
import { planetTexture } from './materials.js';
import { KM_UNIT } from './orbital-math.js';
import { naturalSatelliteData } from './body-catalog.js';
import { view } from '../view-state.js';
const satelliteList = document.querySelector('#naturalSatelliteList');
const naturalSatellites = naturalSatelliteData.map(
  ([parentName, name, en, radius, axis, period, base, land, fact], index) => {
    const host = systems.find((system) => system.name === parentName);
    const orbitalPlane = new THREE.Group();
    if (parentName === '土星') orbitalPlane.rotation.z = THREE.MathUtils.degToRad(26.7);
    if (parentName === '天王星') orbitalPlane.rotation.z = THREE.MathUtils.degToRad(97.77);
    host.pivot.add(orbitalPlane);
    const displayRadius = (radius * 1.15) / 6371;
    const displayDistance =
      (host.mesh.userData.focusRadius || host.mesh.geometry.parameters.radius) +
      1.2 +
      Math.sqrt(axis / 100000) * 1.8;
    const physicalDistance = axis * KM_UNIT;
    const material = new THREE.MeshStandardMaterial({
      map: planetTexture(base, land, 81 + index, false, 256),
      roughness: 0.94,
    });
    const displayGeometry = new THREE.SphereGeometry(displayRadius, 48, 32);
    const physicalGeometry = new THREE.SphereGeometry(radius * KM_UNIT, 48, 32);
    const moon = new THREE.Mesh(displayGeometry, material);
    moon.userData = {
      name,
      en,
      radius: radius.toLocaleString('en-US') + ' km',
      period: period.toFixed(2) + ' 天',
      parentName,
      axis,
      fact,
    };
    orbitalPlane.add(moon);
    pickables.push(moon);
    const unitCircle = new THREE.BufferGeometry().setFromPoints(
      Array.from({ length: 128 }, (_, i) => {
        const angle = (i * Math.PI) / 64;
        return new THREE.Vector3(Math.cos(angle), 0, -Math.sin(angle));
      }),
    );
    const track = new THREE.LineLoop(
      unitCircle,
      new THREE.LineBasicMaterial({ color: 0x6b8bb3, transparent: true, opacity: 0.35 }),
    );
    track.visible = false;
    orbitalPlane.add(track);
    const entry = document.createElement('button');
    entry.className = 'tree-item';
    entry.type = 'button';
    entry.dataset.body = name;
    entry.textContent = en + ' ' + name;
    satelliteList.append(entry);
    return {
      host,
      orbitalPlane,
      moon,
      track,
      displayGeometry,
      physicalGeometry,
      displayDistance,
      physicalDistance,
      period,
      retrograde: en === 'Triton',
      initialPhase: index * 0.91,
      phase: index * 0.91,
    };
  },
);
export function updateNaturalSatellites(dt) {
  for (const satellite of naturalSatellites) {
    const { host, orbitalPlane, moon, track, period, retrograde } = satellite;
    const center = host.tiltGroup || host.mesh;
    orbitalPlane.position.copy(center.position);
    moon.geometry = view.realSolarScale ? satellite.physicalGeometry : satellite.displayGeometry;
    const distance = view.realSolarScale ? satellite.physicalDistance : satellite.displayDistance;
    const direction = retrograde ? -1 : 1;
    if (!view.realSolarScale && !view.paused)
      satellite.phase =
        (satellite.phase + ((dt * view.timeScale * 0.72) / Math.sqrt(period)) * direction) % (Math.PI * 2);
    const angle = view.realSolarScale
      ? satellite.initialPhase + ((view.physicalDays % period) / period) * Math.PI * 2 * direction
      : satellite.phase;
    moon.position.set(Math.cos(angle) * distance, 0, -Math.sin(angle) * distance);
    track.scale.setScalar(distance);
    track.visible =
      (view.scaleMode === 'solar' || view.scaleMode === 'webbLocation') &&
      (view.focus === host.mesh || view.focus === moon);
  }
}
