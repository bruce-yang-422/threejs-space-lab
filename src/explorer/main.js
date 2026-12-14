import * as THREE from 'three';
import { scene, camera, renderer, controls, composer, bloom } from './renderer.js';
import { sun, corona, systems, pickables } from './bodies/solar-system.js';
import { AU_KM, KM_UNIT } from './bodies/orbital-math.js';
import { textureCredits } from './bodies/body-catalog.js';
import { setSolarSystemVisible, exhibitRoot, clearExhibit } from './missions/exhibit.js';
import { updateEarthOrbit } from './missions/earth-orbit.js';
import { updateNaturalSatellites } from './bodies/natural-satellites.js';
import { createLagrangeView } from './lagrange.js';
import { createTrueScale } from './true-scale.js';
import { bindMissionViews } from './missions/mission-views.js';
import { selectWorld } from './sidebar.js';
import { createStellarSurface } from './bodies/stellar-surface.js';
import { createBigDipper, dipperStars } from './bodies/big-dipper.js';
import { createMilkyWay } from './bodies/milky-way.js';
import { m87, radiusAU } from './bodies/m87-observations.js';
import { openBlackHoleGuide } from './black-hole-guide.js';
import { showM87Info } from './m87-sky.js';
import { createWormhole, showWormholeInfo } from './bodies/wormhole.js';
import { createBlackHole } from './bodies/black-hole.js';
import { view } from './view-state.js';
const info = document.querySelector('#info'),
  tip = document.querySelector('#tip'),
  ray = new THREE.Raycaster(),
  pointer = new THREE.Vector2(9, 9),
  scaleLabel = document.querySelector('#scaleLabel'),
  scaleContext = document.querySelector('#scaleContext'),
  zoomRange = document.querySelector('#zoomRange'),
  zoomOut = document.querySelector('#zoomOut');
let hover = null,
  focusTransition = false,
  trackedPosition = new THREE.Vector3(),
  trackedValid = false;
let focusRequest = 0;
function beginFocus(object, framing = {}) {
  updateWebbBodyScale();
  const request = ++focusRequest;
  view.focus = object;
  controls.enablePan = false;
  controls.zoomToCursor = false;
  // Consume any drag inertia before placing the camera at a new observing position.
  const damping = controls.enableDamping;
  controls.enableDamping = false;
  controls.update();
  controls.enableDamping = damping;
  focusTransition = false;
  trackedValid = false;
  scene.updateMatrixWorld(true);
  object.updateWorldMatrix(true, true);
  const placeCamera = () => {
    if (request !== focusRequest || view.focus !== object) return;
    const wp = new THREE.Vector3();
    object.getWorldPosition(wp);
    const geometryRadius = object.geometry?.parameters?.radius || object.geometry?.boundingSphere?.radius;
    const radius = object.userData.focusRadius || geometryRadius || 2;
    const physical = view.realSolarScale && (view.scaleMode === 'solar' || view.scaleMode === 'webbLocation');
    controls.minDistance = framing.minDistance ?? (physical ? Math.max(0.00001, (geometryRadius || 0) * 1.08) : 0.15);
    const defaultDistance = object.userData.name === '天王星' ? radius * 3.8 : radius * 2.9;
    const distance =
      framing.distance ?? (physical ? Math.max(defaultDistance, 0.00002) : Math.max(defaultDistance, 2));
    const direction =
      framing.direction ??
      (object.userData.name === '天王星' || (physical && object !== sun)
        ? sun
            .getWorldPosition(new THREE.Vector3())
            .sub(wp)
            .normalize()
            .add(new THREE.Vector3(0, 0.48, 0))
            .normalize()
        : new THREE.Vector3(0.32, 0.55, 1).normalize());
    controls.target.copy(wp);
    camera.position.copy(wp).addScaledVector(direction, distance);
    trackedPosition.copy(wp);
    trackedValid = true;
    camera.updateMatrixWorld(true);
    controls.update();
  };
  placeCamera();
  requestAnimationFrame(placeCamera);
}
function stopAutoFocus() {
  focusTransition = false;
}
function niceScale(v) {
  const p = 10 ** Math.floor(Math.log10(Math.max(v, 1e-9))),
    n = v / p;
  return (n < 2 ? 1 : n < 5 ? 2 : 5) * p;
}
function updateScale() {
  const distance = camera.position.distanceTo(controls.target),
    worldPerPixel = (2 * distance * Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5))) / innerHeight;
  let length = niceScale(worldPerPixel * 180),
    label;
  if (view.scaleMode === 'stellar') {
    const km = 180 * worldPerPixel * 695700 / camera.zoom;
    label = km.toLocaleString(undefined, { maximumSignificantDigits: 3 }) + ' km';
    scaleContext.textContent = '恆星近景｜焦點平面';
  } else if (view.scaleMode === 'bigDipper') {
    label = (180 * worldPerPixel / camera.zoom).toFixed(1) + ' 光年';
    scaleContext.textContent = '焦點平面尺度';
  } else if (view.scaleMode === 'wormhole') {
    const angle = 2 * Math.atan(180 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) / innerHeight);
    label = THREE.MathUtils.radToDeg(angle).toFixed(1) + '°';
    scaleContext.textContent = '視野中心角尺度';
  } else if (view.scaleMode === 'galaxy') {
    label = (180 * worldPerPixel).toLocaleString(undefined, { maximumSignificantDigits: 3 }) + ' kpc';
    scaleContext.textContent = '銀河系尺度｜千秒差距';
  } else if (view.scaleMode === 'blackHole') {
    label = (180 * worldPerPixel).toLocaleString(undefined, { maximumSignificantDigits: 3 }) + ' Rₛ';
    scaleContext.textContent = '約 ' + (180 * worldPerPixel * radiusAU).toLocaleString(undefined, {maximumSignificantDigits: 3}) + ' AU';
  } else if (view.scaleMode === 'earthOrbit') {
    const km = length * (exhibitRoot.userData.unitKm || 637.1);
    label = Math.round(km).toLocaleString() + ' km';
    scaleContext.textContent = '地球軌道尺度｜載具圖示已放大';
  } else if (view.scaleMode === 'artifact') {
    const meters = length * (view.focus?.userData.unitMeters || 1);
    label = meters >= 1000 ? (meters / 1000).toFixed(2) + ' km' : Math.round(meters) + ' m';
    scaleContext.textContent = '載具近距離尺度';
  } else if (view.realSolarScale) {
    const km = length / KM_UNIT;
    label = km >= 1e6 ? (km / AU_KM).toFixed(3) + ' AU' : Math.round(km).toLocaleString() + ' km';
    scaleContext.textContent = '真實比例｜焦點平面';
  } else if (view.focus?.geometry?.parameters?.radius && view.focus.userData.radius) {
    const realKm = parseFloat(String(view.focus.userData.radius).replace(/,/g, '')),
      km = (length * realKm) / view.focus.geometry.parameters.radius;
    label = km >= 1e6 ? (km / 149597870.7).toFixed(3) + ' AU' : Math.round(km).toLocaleString() + ' km';
    scaleContext.textContent = '所選天體尺度';
  } else {
    label = (length / 68).toFixed(2) + ' AU';
    scaleContext.textContent = '軌道示意尺度';
  }
  scaleLabel.textContent = '━━ ' + label + ' ━━';
}
function showInfo(object) {
  const d = object.userData,
    credit = textureCredits[d.name] || '程序化材質／無外部照片';
  const radius =
    view.realSolarScale && object.geometry?.parameters?.radius
      ? (object.geometry.parameters.radius / KM_UNIT).toLocaleString('en-US', { maximumFractionDigits: 1 }) +
        ' km'
      : d.radius;
  const fact =
    view.realSolarScale && object === sun
      ? '太陽占太陽系總質量約 99.86%。此模式使用太陽的名義半徑。'
      : d.fact;
  if (d.parentName) {
    info.innerHTML = `<h2>${d.name}</h2><div class="en">${d.en}</div><p><strong>母天體：</strong>${d.parentName}<br><strong>平均半徑：</strong>${radius}<br><strong>軌道半長軸：</strong>${d.axis.toLocaleString()} km<br><strong>公轉週期：</strong>${d.period}</p><p class="hint">${fact} 畫面使用簡化圓軌道與示意表面。</p><p class="asset-credit"><a href="https://ssd.jpl.nasa.gov/sats/phys_par/">JPL 半徑</a> · <a href="https://ssd.jpl.nasa.gov/sats/elem/">JPL 軌道資料</a></p>`;
    return;
  }
  info.innerHTML = `<h2>${d.name}</h2><div class="en">${d.en}</div><p><strong>半徑：</strong>${radius}<br><strong>公轉週期：</strong>${d.period}<br><strong>平均溫度：</strong>${d.temp}</p><p class="hint">${fact}</p><p class="asset-credit"><strong>影像／貼圖來源：</strong>${credit}</p>`;
}
addEventListener('pointermove', (e) => {
  pointer.set((e.clientX / innerWidth) * 2 - 1, -((e.clientY / innerHeight) * 2 - 1));
  tip.style.left = e.clientX + 'px';
  tip.style.top = e.clientY + 'px';
});
const sceneCanvas = renderer.domElement;
let pickGesture = null;
sceneCanvas.addEventListener('pointerdown', (event) => {
  if (!event.isPrimary || event.button !== 0) {
    pickGesture = null;
    return;
  }
  pickGesture = { id: event.pointerId, x: event.clientX, y: event.clientY };
});
sceneCanvas.addEventListener('pointermove', (event) => {
  if (
    pickGesture?.id === event.pointerId &&
    Math.hypot(event.clientX - pickGesture.x, event.clientY - pickGesture.y) > 5
  ) {
    pickGesture = null;
  }
});
sceneCanvas.addEventListener('pointercancel', () => {
  pickGesture = null;
});
sceneCanvas.addEventListener('pointerup', (event) => {
  const gesture = pickGesture;
  pickGesture = null;
  if (gesture?.id !== event.pointerId || Math.hypot(event.clientX - gesture.x, event.clientY - gesture.y) > 5)
    return;
  if (!['solar', 'webbLocation', 'bigDipper'].includes(view.scaleMode)) return;
  const bounds = sceneCanvas.getBoundingClientRect();
  pointer.set(
    ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
    1 - ((event.clientY - bounds.top) / bounds.height) * 2,
  );
  camera.updateMatrixWorld();
  ray.setFromCamera(pointer, camera);
  if (view.scaleMode === 'bigDipper') {
    const star = ray.intersectObjects(bigDipper.pickables)[0]?.object;
    if (star) showDeepSky(star.userData.english);
    return;
  }
  const hit = ray.intersectObjects(pickables)[0]?.object;
  if (!hit || hit === view.focus) return;
  setSolarSystemVisible(true);
  exhibitRoot.visible = false;
  view.scaleMode = 'solar';
  beginFocus(hit);
  showInfo(hit);
});
let high = true;
const speed = document.querySelector('#speed');
speed.oninput = () => {
  view.timeScale = +speed.value;
  document.querySelector('#speedOut').textContent = view.timeScale.toFixed(1) + '×';
};
const pauseBtn = document.querySelector('#pause'),
  pauseIcon = document.querySelector('#pauseIcon'),
  pauseText = document.querySelector('#pauseText'),
  playStatusBtn = document.querySelector('#playStatus'),
  playStatusText = document.querySelector('#playStatusText'),
  mobilePauseBtn = document.querySelector('#mobilePause'),
  mobilePauseIcon = document.querySelector('#mobilePauseIcon'),
  mobilePauseText = document.querySelector('#mobilePauseText');
function setPaused(next) {
  view.paused = next;
  const iconSrc = view.paused ? './assets/icons/play.svg' : './assets/icons/pause.svg';
  const label = view.paused ? '開始' : '暫停';
  pauseBtn.setAttribute('aria-pressed', String(view.paused));
  pauseIcon.src = iconSrc;
  pauseText.textContent = label;
  mobilePauseBtn.setAttribute('aria-pressed', String(view.paused));
  mobilePauseIcon.src = iconSrc;
  mobilePauseText.textContent = label;
  playStatusBtn.classList.toggle('is-paused', view.paused);
  playStatusText.textContent = view.paused ? '已暫停' : '運行中';
}
pauseBtn.onclick = () => setPaused(!view.paused);
mobilePauseBtn.onclick = () => setPaused(!view.paused);
playStatusBtn.onclick = () => setPaused(!view.paused);
document.querySelector('#mobileOverview').onclick = () => {
  overview();
  document.querySelector('#info')?.classList.remove('mobile-open');
};
addEventListener('keydown', (e) => {
  if (e.code !== 'Space' || e.metaKey || e.ctrlKey || e.altKey) return;
  const tag = document.activeElement?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'BUTTON') return;
  e.preventDefault();
  setPaused(!view.paused);
});
const overviewInfo = Array.from(info.children)
  .filter(element => !element.classList.contains('info-close'))
  .map(element => element.outerHTML).join('');
function showOverviewInfo() {
  info.innerHTML = view.realSolarScale
    ? '<h2>太陽系</h2><p>真實比例｜天體大小與軌道距離使用同一尺度。</p>'
    : overviewInfo;
}
function overview() {
  if (document.body.classList.contains('deep-sky')) {
    document.body.classList.remove('deep-sky');
    selectWorld('solar');
    showOverviewInfo();
  }
  controls.enablePan = true;
  controls.minDistance = view.realSolarScale ? 0.00001 : 0.15;
  view.focus = null;
  focusTransition = false;
  trackedValid = false;
  view.scaleMode = 'solar';
  setSolarSystemVisible(true);
  exhibitRoot.visible = false;
  controls.target.set(0, 0, 0);
  camera.position.set(0, view.realSolarScale ? 1250 : 260, view.realSolarScale ? 1850 : 460);
}
document.querySelector('#overview').onclick = overview;
document.querySelector('#unfollow').onclick = () => {
  controls.enablePan = true;
  view.focus = null;
  focusTransition = false;
  trackedValid = false;
  info.querySelector('.hint')?.insertAdjacentText('beforeend', ' 已解除追蹤。');
};
zoomRange.oninput = () => {
  stopAutoFocus();
  const min = controls.minDistance,
    max = controls.maxDistance,
    distance = min * Math.pow(max / min, +zoomRange.value / 100),
    direction = camera.position.clone().sub(controls.target).normalize();
  camera.position.copy(controls.target).addScaledVector(direction, distance);
};
renderer.domElement.addEventListener('wheel', stopAutoFocus, { passive: true });
document.querySelector('#qualityBtn').onclick = (e) => {
  high = !high;
  milkyWay?.setQuality(high);
  renderer.setPixelRatio(Math.min(devicePixelRatio, high ? 2.25 : 1));
  bloom.enabled = high;
  renderer.shadowMap.enabled = high;
  e.target.textContent = high ? '效能模式' : '高畫質模式';
  document.querySelector('#quality').textContent = high ? '● HIGH QUALITY' : '● PERFORMANCE';
  document.querySelector('#quality').style.color = high ? '#86efac' : '#fde68a';
};

const lagrange = createLagrangeView({ overview, beginFocus, info });
const { updateWebbBodyScale, syncWebbTarget, updateWebbPin, updateLagrangeOverlay, showWebbLocation } =
  lagrange;
const galacticSunPin = document.querySelector('#galacticSunPin');
let blackHole, milkyWay, wormhole, bigDipper, stellarModel;
const dipperBranch = document.querySelector('#dipperBranch');
for (const star of dipperStars) {
  const button = document.createElement('button');
  button.className = 'tree-item';
  button.type = 'button';
  button.dataset.scene = star.english;
  button.dataset.en = '北斗七星 Big Dipper HIP ' + star.hip;
  button.textContent = star.name + ' ' + star.english;
  dipperBranch.append(button);
}

function inspectStar(star) {
  stellarModel ??= createStellarSurface();
  stellarModel.configure(star);
  exhibitRoot.add(stellarModel.surface);
  view.scaleMode = 'stellar';
  beginFocus(stellarModel.surface, {
    distance: 4.3 * star.radius / Math.min(1, camera.aspect), minDistance: 1.14 * star.radius,
  });
  const radii = star.polarRadius ? `赤道 ${star.radius}、兩極 ${star.polarRadius}` : star.radius;
  const temperatures = star.polarTemperature
    ? `赤道 ${star.temperature.toLocaleString()}、兩極 ${star.polarTemperature.toLocaleString()}`
    : star.temperature.toLocaleString();
  info.innerHTML = `<h2>${star.name}</h2><div class="en">${star.english} · HIP ${star.hip}</div>
    <p>${star.description}<br>距太陽系約 ${star.distance.toFixed(1)} 光年</p>
    <p>半徑約 ${radii} R☉<br>有效溫度約 ${temperatures} K</p>
    <p>拖曳繞行，滾輪縮放。光球紋理與自轉速度為示意。</p>
    <button type="button" id="returnToDipper">返回北斗七星</button>
    <p class="asset-credit"><a href="https://www.star-facts.com/${star.english.toLowerCase()}/">${star.english} · 恆星參數</a></p>`;
  info.querySelector('#returnToDipper').onclick = () => showDeepSky('big-dipper');
}
function showDeepSky(id) {
  const galaxy = id === 'milky-way';
  const star = dipperStars.find(entry => entry.english === id);
  selectWorld(galaxy || star || id === 'big-dipper' ? 'galaxy' : 'other');
  document.body.classList.add('deep-sky');
  document.querySelector('[data-scene="' + id + '"]').classList.add('active');
  setSolarSystemVisible(false);
  clearExhibit();
  exhibitRoot.userData = {};
  exhibitRoot.visible = true;
  if (star) {
    inspectStar(star);
    return;
  }
  if (id === 'big-dipper') {
    bigDipper ??= createBigDipper(showDeepSky);
    view.scaleMode = 'bigDipper';
    exhibitRoot.add(bigDipper.target);
    bigDipper.open(info, beginFocus);
    return;
  }
  if (id === 'wormhole') {
    wormhole ??= createWormhole();
    view.scaleMode = 'wormhole';
    exhibitRoot.add(wormhole.target);
    beginFocus(wormhole.target, {
      distance: 3.8 * wormhole.uniforms.radius.value / Math.min(camera.aspect, 1),
      direction: new THREE.Vector3(0, 0.12, 1).normalize(), minDistance: 0.05,
    });
    showWormholeInfo(info, wormhole);
    return;
  }
  view.scaleMode = galaxy ? 'galaxy' : 'blackHole';
  const target = galaxy ? (milkyWay ??= createMilkyWay(high)).target : (blackHole ??= createBlackHole()).target;
  exhibitRoot.add(target);
  const inclination = THREE.MathUtils.degToRad(m87.jetAngleDeg);
  const direction = galaxy ? new THREE.Vector3(.08, 2.3, 1).normalize()
    : new THREE.Vector3(0, Math.cos(inclination), Math.sin(inclination));
  beginFocus(target, { direction, distance: (galaxy ? 49 : 23) / Math.min(camera.aspect, 1), minDistance: galaxy ? .4 : 3 });
  if (galaxy) info.innerHTML = `<h2>銀河系</h2><div class="en">MILKY WAY GALAXY</div>
    <p>金色標記是太陽系。起始位置在獵戶臂上，距銀心 8.275 kpc（約 2.7 萬光年）。</p>
    <p>轉到側面，可見恆星密度隨高度遞減。薄盤與厚盤的指數尺度高度分別為 300、900 秒差距；銀心採三軸核球近似。</p><p>星點是統計抽樣，按半徑模擬圓軌道，5 kpc 以內簡化為固定角速度。旋臂插畫隨銀棒轉動，亮度為示意。1× 每秒推進 500 萬年。</p>
    <p class="asset-credit">俯視插畫：<a href="https://www.spitzer.caltech.edu/image/ssc2008-10a1-the-milky-way-galaxy">NASA/JPL-Caltech/R. Hurt (SSC/Caltech)</a> · <a href="https://doi.org/10.1051/0004-6361/202040208">GRAVITY · 銀心距離</a> · <a href="https://arxiv.org/abs/astro-ph/0510520">SDSS · 銀盤</a> · <a href="https://arxiv.org/abs/1308.0593">VVV · 核球</a> · <a href="https://arxiv.org/abs/1810.09466">公轉曲線</a> · <a href="https://arxiv.org/abs/1608.07954">銀棒轉速</a></p>`;
  else showM87Info(info, () => openBlackHoleGuide(target));
}
document.querySelectorAll('.scene-switch button').forEach(button => {
  button.addEventListener('click', () => {
    if (button.dataset.world === 'solar') {
      overview();
      selectWorld('solar');
      showOverviewInfo();
    } else showDeepSky(button.dataset.world === 'galaxy' ? 'milky-way' : 'black-hole');
  });
});
bindMissionViews({ overview, beginFocus, showInfo, showWebbLocation, showDeepSky, info });
const trueScale = createTrueScale({ overview, beginFocus, showInfo, lagrange, info });
const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const elapsed = clock.getDelta();
  const dt = Math.min(elapsed, 0.04);
  const deepSkySeconds = view.paused ? 0 : Math.min(elapsed, .5) * view.timeScale;
  controls.update();
  ray.setFromCamera(pointer, camera);
  const pickingBodies = view.scaleMode === 'solar' || view.scaleMode === 'webbLocation';
  const hit = pickingBodies ? ray.intersectObjects(pickables)[0]?.object || null : null;
  if (view.scaleMode === 'blackHole') blackHole.advance(deepSkySeconds);
  if (view.scaleMode === 'galaxy') milkyWay.advance(deepSkySeconds);
  if (view.scaleMode === 'stellar') stellarModel.advance(deepSkySeconds);
  if (hit !== hover) {
    if (hover) hover.scale.setScalar(1);
    hover = hit;
    if (hover && !view.realSolarScale) hover.scale.setScalar(1.12);
  }
  tip.style.display = hover ? 'block' : 'none';
  if (hover) tip.textContent = hover.userData.name;
  if (!view.paused) {
    sun.rotation.y += dt * 0.045;
    corona.material.rotation += dt * 0.008;
    systems.forEach((s) => {
      if (!view.realSolarScale) s.pivot.rotation.y += dt * s.speed * 0.055 * view.timeScale;
      s.mesh.rotation.y += dt * s.spin * 11;
      if (!view.realSolarScale && s.moonPivot) s.moonPivot.rotation.y += dt * 0.55 * view.timeScale;
    });
  }
  trueScale.advance(dt);
  updateNaturalSatellites(dt);
  updateEarthOrbit(dt);
  if (view.scaleMode === 'webbLocation') syncWebbTarget();
  if (view.focus) {
    const wp = new THREE.Vector3();
    view.focus.getWorldPosition(wp);
    if (trackedValid) {
      const delta = wp.clone().sub(trackedPosition);
      camera.position.add(delta);
      controls.target.add(delta);
    }
    const radius = view.focus.userData.focusRadius || view.focus.geometry?.boundingSphere?.radius || 2;
    if (focusTransition) {
      controls.target.lerp(wp, 0.1);
      const desired = wp
        .clone()
        .add(new THREE.Vector3(radius * 0.35, radius * 0.7, Math.max(6, radius * 2.5)));
      camera.position.lerp(desired, 0.06);
      if (camera.position.distanceTo(desired) < 0.08) focusTransition = false;
    } else controls.target.copy(wp);
    trackedPosition.copy(wp);
    trackedValid = true;
  }
  const currentDistance = camera.position.distanceTo(controls.target),
    zoomValue =
      (Math.log(currentDistance / controls.minDistance) /
        Math.log(controls.maxDistance / controls.minDistance)) *
      100;
  zoomRange.value = THREE.MathUtils.clamp(zoomValue, 0, 100);
  zoomOut.textContent = currentDistance < 10 ? currentDistance.toFixed(1) : Math.round(currentDistance);
  updateWebbBodyScale();
  updateScale();
  updateWebbPin();
  updateLagrangeOverlay();
  trueScale.updatePhysicalLabels();
  if (view.scaleMode === 'galaxy') {
    camera.updateMatrixWorld();
    milkyWay.updatePin(camera, galacticSunPin);
  } else galacticSunPin.hidden = true;
  const dipperActive = view.scaleMode === 'bigDipper';
  const zoom = dipperActive ? Math.min(1, camera.aspect * 1.45) : 1;
  if (camera.zoom !== zoom) {
    camera.zoom = zoom;
    camera.updateProjectionMatrix();
  }
  if (dipperActive) {
    camera.updateMatrixWorld();
    bigDipper.updateLabels(camera);
  } else bigDipper?.hideLabels();
  composer.render();
}
animate();
addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
  composer.setSize(innerWidth, innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio, high ? 2.25 : 1));
});
