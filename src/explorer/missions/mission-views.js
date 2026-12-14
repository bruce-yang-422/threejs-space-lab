import * as THREE from 'three';
import { camera, controls } from '../renderer.js';
import { pickables } from '../bodies/solar-system.js';
import { earthMaterial } from '../bodies/materials.js';
import { earthOrbitAltitudes, addEarthOrbitContext, fitEarthOrbitModel } from './earth-orbit.js';
import { exhibitRoot, clearExhibit, setSolarSystemVisible } from './exhibit.js';
import { buildArtifact } from './spacecraft-models.js';
import { loadTelescopeModel } from './model-loader.js';
import { spacecraftReferences, nasaMissionModels, missionPositions } from './mission-catalog.js';
import { view } from '../view-state.js';
export function bindMissionViews({ overview, beginFocus, showInfo, showWebbLocation, showDeepSky, info }) {
  const catalogDetail = document.querySelector('#catalogDetail');
  catalogDetail.querySelector('.close').onclick = () => catalogDetail.classList.remove('open');
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') catalogDetail.classList.remove('open');
  });
  function addSpacecraftReference(title) {
    const filename = spacecraftReferences[title];
    if (!filename) return;
    const credit = document.createElement('p');
    credit.className = 'asset-credit';
    const image = document.createElement('a');
    image.href = './assets/references/' + encodeURIComponent(filename);
    image.textContent = '查看參考影像';
    const attribution = document.createElement('a');
    attribution.href = './credits.html';
    attribution.textContent = 'NASA 來源與授權';
    credit.append(image, ' · ', attribution);
    info.append(credit);
  }
  document.querySelectorAll('.tree-item').forEach((item) =>
    item.addEventListener('click', () => {
      document.querySelectorAll('.tree-item.active').forEach((x) => x.classList.remove('active'));
      item.classList.add('active');
      catalogDetail.classList.remove('open');
      if (item.dataset.scene) {
        showDeepSky(item.dataset.scene);
        return;
      }
      if (item.dataset.en === 'VOYAGER 1') {
        showNasaMissionModel('voyager');
        return;
      }
      if (item.dataset.en === 'KEPLER') {
        showNasaMissionModel('kepler');
        return;
      }
      if (item.dataset.en === 'SPITZER') {
        showNasaMissionModel('spitzer');
        return;
      }
      if (item.dataset.en === 'TESS') {
        showTessOrbit();
        return;
      }
      if (item.dataset.en === 'JWST') {
        showWebbLocation();
        return;
      }
      if (item.dataset.body) {
        setSolarSystemVisible(true);
        view.scaleMode = 'solar';
        exhibitRoot.visible = false;
        const body = pickables.find((x) => x.userData.name === item.dataset.body);
        if (body) {
          beginFocus(body);
          showInfo(body);
        }
      } else {
        setSolarSystemVisible(false);
        const model = buildArtifact(item.dataset.title),
          isEarthOrbit = Object.hasOwn(earthOrbitAltitudes, item.dataset.title);
        view.scaleMode = isEarthOrbit ? 'earthOrbit' : 'artifact';
        if (isEarthOrbit) addEarthOrbitContext(model, item.dataset.title);
        if (item.dataset.en === 'HUBBLE') model.clear();
        beginFocus(
          model,
          item.dataset.en === 'TIANGONG'
            ? { distance: 3.4, direction: new THREE.Vector3(0.32, 0.45, 1).normalize() }
            : isEarthOrbit
              ? { distance: exhibitRoot.userData.focusRadius * 2.25 }
              : {},
        );
        const position =
          missionPositions[item.dataset.title] || '位置資料待 JPL Horizons／CelesTrak 星曆確認';
        info.innerHTML = `<h2>${item.dataset.title}</h2><div class="en">${item.dataset.en}</div><p>${item.dataset.desc}</p><p><strong>位置示意：</strong>${position}</p><p class="hint">${isEarthOrbit ? '地球軌道模式｜軌道高度按比例，載具圖示為方便辨識而放大。' : '獨立近距離檢視艙｜模型不代表太陽系座標。'} 拖曳旋轉、滾輪縮放，按「全景」返回。</p>${item.dataset.title === '福爾摩沙衛星五號' ? '<p class="asset-credit"><button type="button" id="formosatReference" aria-haspopup="dialog">查看在軌概念圖與署名</button></p>' : ''}`;
        addSpacecraftReference(item.dataset.title);
        if (item.dataset.en === 'ISS') {
          info.insertAdjacentHTML(
            'beforeend',
            '<p class="asset-credit">沿公開軌道參數模擬；1× 時每秒推進 2 分鐘。 <a href="https://eol.jsc.nasa.gov/Tools/orbitTutorial.htm">NASA 軌道資料</a> · <button type="button" data-nasa-model="iss">近看 NASA 3D 模型</button></p><p class="hint" role="status">正在載入 NASA 3D 模型…</p>',
          );
          applyIssOrbitModel(model, info.querySelector('[role="status"]'));
        }
        if (item.dataset.en === 'TIANGONG') {
          info.insertAdjacentHTML(
            'beforeend',
            '<p class="asset-credit"><button type="button" data-tiangong-view="model">近看 3D 模型</button> · <a href="https://github.com/bilawalsidhu/gods-eye-view/blob/main/public/models/tiangong.glb" target="_blank" rel="noopener">Bilawal Sidhu（MIT）</a></p><p class="hint" role="status">正在載入天宮 3D 模型…</p>',
          );
          applyTiangongOrbitModel(model, info.querySelector('[role="status"]'));
        }
        if (item.dataset.en === 'HUBBLE') {
          info.insertAdjacentHTML(
            'beforeend',
            '<p><button type="button" data-hubble-view="model">近看 NASA 3D 模型</button></p>',
          );
        }
      }
    }),
  );

  function showTessOrbit() {
    setSolarSystemVisible(false);
    clearExhibit();
    exhibitRoot.visible = true;
    view.scaleMode = 'earthOrbit';
    const earthRadius = 1.5;
    const a = 38 * earthRadius,
      e = 21 / 38,
      b = a * Math.sqrt(1 - e * e);
    const earth = new THREE.Mesh(new THREE.SphereGeometry(earthRadius, 64, 48), earthMaterial);
    const target = new THREE.Object3D();
    target.userData.name = '凌日系外行星巡天衛星';
    target.position.x = a * (1 - e);
    const points = Array.from({ length: 256 }, (_, i) => {
      const angle = (i / 256) * Math.PI * 2;
      return new THREE.Vector3(a * (Math.cos(angle) - e), 0, -b * Math.sin(angle));
    });
    const track = new THREE.LineLoop(
      new THREE.BufferGeometry().setFromPoints(points),
      new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.7 }),
    );
    exhibitRoot.add(earth, target, track);
    exhibitRoot.userData = {
      unitKm: 6371 / earthRadius,
      orbit: { model: target, angle: 0, ellipse: { a, b, e } },
    };
    beginFocus(target, {
      distance: Math.min(controls.maxDistance, 280 / Math.min(camera.aspect, 1)),
      direction: new THREE.Vector3(0, 1, 0.001).normalize(),
    });
    info.innerHTML =
      '<h2>凌日系外行星巡天衛星</h2><div class="en">TESS</div><p>以四具廣角相機搜尋系外行星凌日。</p><p class="hint">高橢圓地球軌道示意。近地點與遠地點距地心約 17 與 59 個地球半徑，週期約 13.7 天。1× 時 32 秒模擬一圈。</p><p class="asset-credit"><button type="button" data-nasa-model="tess">近看 NASA 3D 模型</button> · <a href="https://heasarc.gsfc.nasa.gov/docs/tess/what-is-tess.html">NASA 軌道資料</a></p>';
  }
  async function showWebbModel() {
    setSolarSystemVisible(false);
    view.scaleMode = 'artifact';
    const target = buildArtifact('詹姆斯・韋伯望遠鏡');
    beginFocus(target);
    info.innerHTML =
      '<h2>詹姆斯・韋伯望遠鏡</h2><div class="en">JWST · 3D MODEL</div><p>拖曳旋轉，使用滾輪或鏡頭距離滑桿縮放。</p><p class="hint" role="status">正在載入 NASA 3D 模型…</p><p class="asset-credit"><button type="button" data-webb-view="location">查看日地 L2 位置</button> · <a href="https://science.nasa.gov/3d-resources/james-webb-space-telescope-b/">NASA 模型來源</a></p>';
    const status = info.querySelector('[role="status"]');
    try {
      const model = await loadTelescopeModel('jwst-nasa.glb', 6.4);
      if (
        !status.isConnected ||
        view.scaleMode !== 'artifact' ||
        !exhibitRoot.visible ||
        target.parent !== exhibitRoot
      )
        return;
      target.clear();
      target.add(model.clone(true));
      status.textContent = '已載入 NASA 3D 模型。';
    } catch (error) {
      console.warn('NASA Webb model could not be loaded', error);
      if (status.isConnected) status.textContent = 'NASA 模型載入失敗，目前顯示教學模型。';
    }
  }
  function showHubbleModel() {
    setSolarSystemVisible(false);
    view.scaleMode = 'artifact';
    const target = buildArtifact('哈伯太空望遠鏡');
    beginFocus(target);
    info.innerHTML =
      '<h2>哈伯太空望遠鏡</h2><div class="en">HST · 3D MODEL</div><p class="hint" role="status">正在載入 NASA 3D 模型…</p><p class="asset-credit"><button type="button" data-hubble-view="orbit">返回地球軌道視角</button> · <a href="https://science.nasa.gov/resource/hubble-space-telescope-3d-model/">NASA 模型來源</a></p>';
    applyHubbleModel(target, info.querySelector('[role="status"]'), 'artifact');
  }
  async function applyHubbleModel(target, status, viewMode) {
    try {
      const model = await loadTelescopeModel('hubble-nasa.glb', 7);
      if (
        !status.isConnected ||
        view.scaleMode !== viewMode ||
        !exhibitRoot.visible ||
        target.parent !== exhibitRoot
      )
        return;
      target.clear();
      target.add(model.clone(true));
      status.textContent = '已載入 NASA 3D 模型。';
    } catch (error) {
      console.warn('NASA Hubble model could not be loaded', error);
      if (status.isConnected) status.textContent = 'NASA 模型載入失敗，目前顯示教學模型。';
    }
  }
  async function applyIssOrbitModel(target, status) {
    const orbit = exhibitRoot.userData.orbit;
    target.clear();
    try {
      const { filename, span } = nasaMissionModels.iss;
      const model = await loadTelescopeModel(filename, span);
      if (
        !status.isConnected ||
        !exhibitRoot.visible ||
        view.scaleMode !== 'earthOrbit' ||
        exhibitRoot.userData.orbit !== orbit
      )
        return;
      target.add(model.clone(true));
      fitEarthOrbitModel(target, orbit.radius, orbit.earthRadius);
      status.textContent = '已載入 NASA 國際太空站模型。';
    } catch (error) {
      console.warn('NASA ISS orbit model could not be loaded', error);
      if (status.isConnected) status.textContent = 'NASA 模型載入失敗，目前以 ISS 定位點表示。';
    }
  }
  async function applyTiangongOrbitModel(target, status) {
    const earthRadius = 10;
    const orbitRadius = earthRadius * (1 + earthOrbitAltitudes['天宮太空站'] / 6371);
    try {
      const model = await loadTelescopeModel('tiangong.glb', 11);
      if (
        !status.isConnected ||
        !exhibitRoot.visible ||
        view.scaleMode !== 'earthOrbit' ||
        target.parent !== exhibitRoot
      )
        return;
      target.clear();
      target.add(model.clone(true));
      fitEarthOrbitModel(target, orbitRadius, earthRadius);
      status.textContent = '已載入天宮太空站 3D 模型。';
    } catch (error) {
      console.warn('Tiangong orbit model could not be loaded', error);
      if (status.isConnected) status.textContent = '天宮 3D 模型載入失敗，目前顯示簡化模型。';
    }
  }
  async function showTiangongModel() {
    setSolarSystemVisible(false);
    view.scaleMode = 'artifact';
    const target = buildArtifact('天宮太空站');
    target.userData.focusRadius = 5.5;
    target.userData.unitMeters = 5;
    beginFocus(target);
    info.innerHTML =
      '<h2>天宮太空站</h2><div class="en">TIANGONG · 3D MODEL</div><p>中國建造的模組化載人太空站，呈現天和核心艙、問天／夢天實驗艙與對接飛船的 T 字構型。</p><p class="hint" role="status">正在載入天宮 3D 模型…</p><p class="asset-credit"><button type="button" data-tiangong-view="orbit">返回地球軌道視角</button> · <a href="https://github.com/bilawalsidhu/gods-eye-view/blob/main/public/models/tiangong.glb" target="_blank" rel="noopener">Bilawal Sidhu（MIT）</a></p>';
    const status = info.querySelector('[role="status"]');
    try {
      const model = await loadTelescopeModel('tiangong.glb', 11);
      if (
        !status.isConnected ||
        view.scaleMode !== 'artifact' ||
        !exhibitRoot.visible ||
        target.parent !== exhibitRoot
      )
        return;
      target.clear();
      target.add(model.clone(true));
      status.textContent = '已載入天宮 3D 模型，幾何尺寸已調整供展示。';
    } catch (error) {
      console.warn('Tiangong 3D model could not be loaded', error);
      if (status.isConnected) status.textContent = '天宮 3D 模型載入失敗，目前顯示簡化模型。';
    }
  }
  async function showNasaMissionModel(key) {
    const { title, code, filename, span, source } = nasaMissionModels[key];
    setSolarSystemVisible(false);
    view.scaleMode = 'artifact';
    const target = buildArtifact(title);
    target.userData.focusRadius = span / 2;
    beginFocus(target);
    info.innerHTML = `<h2>${title}</h2><div class="en">${code} · 3D MODEL</div>${key === 'kepler' ? '<p>2018 年退役，仍在地球尾隨日心軌道上。</p>' : key === 'spitzer' ? '<p>2020 年退役，目前仍沿地球尾隨的日心軌道運行。</p>' : key === 'voyager' ? '<p>1977 年發射，飛掠木星與土星後進入星際空間。</p>' : ''}<p class="hint" role="status">正在載入 NASA 3D 模型…</p><p class="asset-credit">${key === 'kepler' || key === 'spitzer' || key === 'voyager' ? '<button type="button" data-nasa-overview>返回太陽系全景</button>' : `<button type="button" data-nasa-orbit="${code}">返回地球軌道視角</button>`} · <a href="${source}">NASA 模型來源</a></p>`;
    addSpacecraftReference(title);
    const status = info.querySelector('[role="status"]');
    try {
      const model = await loadTelescopeModel(filename, span);
      if (
        !status.isConnected ||
        view.scaleMode !== 'artifact' ||
        !exhibitRoot.visible ||
        target.parent !== exhibitRoot
      )
        return;
      target.clear();
      target.add(model.clone(true));
      status.textContent = '已載入 NASA 3D 模型，幾何尺寸已調整供展示。';
    } catch (error) {
      console.warn('NASA mission model could not be loaded', error);
      if (status.isConnected) status.textContent = 'NASA 模型載入失敗，目前顯示簡化模型。';
    }
  }
  info.addEventListener('click', (event) => {
    const nasaModel = event.target.closest('[data-nasa-model]')?.dataset.nasaModel;
    if (nasaModel) showNasaMissionModel(nasaModel);
    const orbit = event.target.closest('[data-nasa-orbit]')?.dataset.nasaOrbit;
    if (orbit) document.querySelector('.tree-item[data-en="' + orbit + '"]').click();
    if (event.target.closest('[data-nasa-overview]')) overview();
    const webbView = event.target.closest('[data-webb-view]')?.dataset.webbView;
    if (webbView === 'model') showWebbModel();
    if (webbView === 'location') showWebbLocation();
    const hubbleView = event.target.closest('[data-hubble-view]')?.dataset.hubbleView;
    if (hubbleView === 'model') showHubbleModel();
    if (hubbleView === 'orbit') document.querySelector('.tree-item[data-en="HUBBLE"]').click();
    const tiangongView = event.target.closest('[data-tiangong-view]')?.dataset.tiangongView;
    if (tiangongView === 'model') showTiangongModel();
    if (tiangongView === 'orbit') document.querySelector('.tree-item[data-en="TIANGONG"]').click();
  });
}
