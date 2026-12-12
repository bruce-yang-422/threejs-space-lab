import * as THREE from 'three';
import { camera, controls } from './renderer.js';
import {
  sun,
  stars,
  corona,
  systems,
  pickables,
  earthSystem,
  moonDisplayGeometry,
  moonDisplayDistance,
} from './bodies/solar-system.js';
import { KM_UNIT, orbitalFrame } from './bodies/orbital-math.js';
import { exhibitRoot, setSolarSystemVisible } from './missions/exhibit.js';
import { updateNaturalSatellites } from './bodies/natural-satellites.js';
import { view } from './view-state.js';
export function createTrueScale({ overview, beginFocus, showInfo, lagrange, info }) {
  const webbEarth = earthSystem.mesh,
    webbMoon = earthSystem.moon;
  const scaleToggle = document.querySelector('#scaleToggle');
  const physicalEpoch = document.querySelector('#physicalEpoch');
  const epochJ2000 = Date.UTC(2000, 0, 1, 12);
  const dayMs = 86400000;
  const maxPhysicalDays = (Date.UTC(2050, 0, 1) - epochJ2000) / dayMs;
  view.physicalDays = THREE.MathUtils.clamp(
    (Date.now() - epochJ2000) / dayMs,
    (Date.UTC(1800, 0, 1) - epochJ2000) / dayMs,
    maxPhysicalDays,
  );
  let physicalTrackDay = -Infinity;
  const representativeRadii = [2439.7, 6051.8, 6371.0, 3389.5, 69911, 58232, 25362, 24622, 1188.3];
  const physicalBodies = systems.map((system, index) => {
    const ring = system.tiltGroup?.children.find((child) => child.geometry?.type === 'RingGeometry');
    return {
      ...system,
      anchor: system.tiltGroup || system.mesh,
      ring,
      displayGeometry: system.mesh.geometry,
      displayTrack: system.track.geometry,
      displayRing: ring?.geometry,
      displayFocus: system.mesh.userData.focusRadius,
      physicalGeometry: new THREE.SphereGeometry(representativeRadii[index] * KM_UNIT, 96, 64),
      physicalTrack: new THREE.BufferGeometry().setAttribute(
        'position',
        new THREE.BufferAttribute(new Float32Array(256 * 3), 3),
      ),
      physicalRing: ring ? new THREE.RingGeometry(66970 * KM_UNIT, 136780 * KM_UNIT, 256) : null,
    };
  });
  const physicalSun = new THREE.SphereGeometry(695700 * KM_UNIT, 128, 96);
  const displaySun = sun.geometry;
  const physicalMoon = new THREE.SphereGeometry(1737.4 * KM_UNIT, 64, 48);
  const earthBody = physicalBodies.find((body) => body.name === '地球');
  const moonOffset = new THREE.Vector3();
  const projection = new THREE.Vector3();
  const tracksProjection = new THREE.Vector3();
  const physicalLabels = pickables.map((body) => {
    const label = document.createElement('button');
    label.type = 'button';
    label.className = 'physical-target';
    label.textContent = body.userData.name;
    label.hidden = true;
    label.addEventListener('click', () => {
      setSolarSystemVisible(true);
      exhibitRoot.visible = false;
      view.scaleMode = 'solar';
      beginFocus(body);
      showInfo(body);
    });
    document.body.append(label);
    return { body, label };
  });
  function updatePhysicalPositions() {
    const refreshTracks = Math.abs(view.physicalDays - physicalTrackDay) >= 1;
    physicalBodies.forEach((body, index) => {
      const frame = orbitalFrame(index, view.physicalDays);
      frame.position(body.pivot.position);
      if (refreshTracks) {
        const positions = body.physicalTrack.attributes.position;
        for (let i = 0; i < positions.count; i++) {
          frame.position(tracksProjection, (i / positions.count) * Math.PI * 2);
          positions.setXYZ(i, tracksProjection.x, tracksProjection.y, tracksProjection.z);
        }
        positions.needsUpdate = true;
        body.physicalTrack.computeBoundingSphere();
      }
    });
    if (refreshTracks) physicalTrackDay = view.physicalDays;
    // Illustrative mean lunar orbit and the corresponding Earth–Moon barycenter offset.
    const lunarAngle = ((218.316 + (view.physicalDays * 360) / 27.3217) * Math.PI) / 180;
    moonOffset.set(Math.cos(lunarAngle), 0, -Math.sin(lunarAngle)).multiplyScalar(384400 * KM_UNIT);
    earthBody.mesh.position.copy(moonOffset).multiplyScalar(-0.0121506);
    webbMoon.position.copy(moonOffset).add(earthBody.mesh.position);
  }
  function updatePhysicalLabels() {
    const visible = view.realSolarScale && (view.scaleMode === 'solar' || view.scaleMode === 'webbLocation');
    physicalEpoch.hidden = !visible;
    if (visible) {
      const date = new Date(epochJ2000 + view.physicalDays * dayMs).toISOString().slice(0, 10);
      const text = '真實尺度 · ' + date + ' UTC · 1× 每秒 8 天 · 行星位置近似';
      if (physicalEpoch.textContent !== text) physicalEpoch.textContent = text;
      camera.updateMatrixWorld();
    }
    for (const { body, label } of physicalLabels) {
      if (!visible || body === view.focus || (view.scaleMode === 'webbLocation' && body === webbEarth)) {
        label.hidden = true;
        continue;
      }
      if (
        (body === webbMoon || body.userData.parentName) &&
        camera.position.distanceTo(controls.target) > 3
      ) {
        label.hidden = true;
        continue;
      }
      body.getWorldPosition(projection).project(camera);
      label.hidden =
        Math.abs(projection.x) > 0.95 || Math.abs(projection.y) > 0.94 || Math.abs(projection.z) > 1;
      label.style.left = ((projection.x + 1) * innerWidth) / 2 + 'px';
      label.style.top = ((1 - projection.y) * innerHeight) / 2 + 'px';
    }
  }
  scaleToggle.addEventListener('change', () => {
    overview();
    lagrange.updateWebbBodyScale();
    view.realSolarScale = scaleToggle.checked;
    document.querySelector('#scaleModeStatus').textContent = view.realSolarScale ? '開' : '關 · 展示比例';
    controls.maxDistance = view.realSolarScale ? 3600 : 1200;
    camera.near = view.realSolarScale ? 0.000002 : 0.02;
    camera.far = view.realSolarScale ? 6500 : 2000;
    camera.updateProjectionMatrix();
    stars.scale.setScalar(view.realSolarScale ? 3 : 1);
    lagrange.setPhysicalScale(view.realSolarScale);
    sun.geometry = view.realSolarScale ? physicalSun : displaySun;
    sun.userData.focusRadius = view.realSolarScale ? physicalSun.parameters.radius : 22;
    corona.visible = !view.realSolarScale;
    physicalBodies.forEach((body, index) => {
      body.mesh.geometry = view.realSolarScale ? body.physicalGeometry : body.displayGeometry;
      body.mesh.scale.setScalar(1);
      body.track.geometry = view.realSolarScale ? body.physicalTrack : body.displayTrack;
      body.mesh.userData.focusRadius = view.realSolarScale
        ? body.ring
          ? 136780 * KM_UNIT
          : body.physicalGeometry.parameters.radius
        : body.displayFocus;
      if (body.ring) body.ring.geometry = view.realSolarScale ? body.physicalRing : body.displayRing;
      body.pivot.position.set(0, 0, 0);
      body.pivot.rotation.y = view.realSolarScale ? 0 : index * 0.73;
      body.anchor.position.set(view.realSolarScale ? 0 : body.dist, 0, 0);
    });
    (view.realSolarScale ? earthBody.pivot : earthSystem.moonPivot).add(webbMoon);
    webbMoon.geometry = view.realSolarScale ? physicalMoon : moonDisplayGeometry;
    webbMoon.position.set(view.realSolarScale ? 0 : moonDisplayDistance, 0, 0);
    if (view.realSolarScale) {
      physicalTrackDay = -Infinity;
      updatePhysicalPositions();
    }
    updateNaturalSatellites(0);
    overview();
    if (view.realSolarScale) corona.visible = false;
    info.innerHTML = view.realSolarScale
      ? '<h2>真實比例</h2><p>天體半徑與公轉距離使用同一套尺度。行星位置採 JPL 近似軌道，月球採平均距離的簡化軌道。太空載具另有近看與任務軌道示意。</p><p class="asset-credit"><a href="https://ssd.jpl.nasa.gov/planets/approx_pos.html">JPL 軌道元素</a> · <a href="https://ssd.jpl.nasa.gov/planets/phys_par.html">JPL 天體半徑</a></p>'
      : '<h2>太陽系</h2><p>展示比例｜點選天體後可旋轉、縮放查看。</p>';
  });

  function advance(dt) {
    if (view.realSolarScale && !view.paused) {
      view.physicalDays = Math.min(maxPhysicalDays, view.physicalDays + dt * view.timeScale * 8);
      updatePhysicalPositions();
    }
  }
  return { advance, updatePhysicalLabels };
}
