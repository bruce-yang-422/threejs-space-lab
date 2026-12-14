import { m87, radiusAU, ringDiameterAU, core, novae } from './bodies/m87-observations.js';

const sexagesimal = value => {
  const [degrees, minutes, seconds] = value.split(' ').map(Number);
  return degrees + minutes / 60 + seconds / 3600; // All catalogue declinations are positive.
};
const centerRA = sexagesimal(core[0]) * 15;
const centerDec = sexagesimal(core[1]);
const sources = novae.map(([id, ra, dec]) => {
  const east = (sexagesimal(ra) * 15 - centerRA) * Math.cos(centerDec * Math.PI / 180) * 3600;
  const north = (sexagesimal(dec) - centerDec) * 3600;
  return { id, ra, dec, x: -east, y: -north, offset: Math.hypot(east, north) };
});
const catalog = 'https://arxiv.org/pdf/1602.00758#page=56';
function skyMap() {
  return `<svg class="m87-map" viewBox="-145 -145 290 290" role="img" aria-label="M87 核心周圍 41 個新星位置，北上東左">
    <g fill="none" stroke="#294059" stroke-width=".65">
      <circle r="60"/><circle r="120"/><path d="M-130 0H130 M0 -130V130" stroke-dasharray="2 5"/>
    </g>
    <g fill="#92b6ca" font-size="9"><text x="4" y="-129">北</text><text x="-138" y="-5">東</text>
      <text x="64" y="-4">60″</text><text x="101" y="-4">120″</text></g>
    <circle r="3.3" fill="#ffbf69"/><text x="6" y="11" fill="#ffd699" font-size="9">M87*</text>
    ${sources.map(s => `<circle data-nova="${s.id}" cx="${s.x.toFixed(3)}" cy="${s.y.toFixed(3)}" r="2.4" fill="#b3ddff"><title>Nova ${s.id} · ${s.offset.toFixed(1)}″</title></circle>`).join('')}
  </svg>`;
}

function openMap() {
  const dialog = document.createElement('dialog');
  dialog.className = 'm87-dialog';
  dialog.setAttribute('aria-label', 'M87 核心周邊星圖');
  dialog.innerHTML = `<form method="dialog"><button autofocus>關閉</button></form><h2>M87 核心周邊星圖</h2>
    <p>HST 歷史新星位置 · 北上東左 · 等大符號</p>${skyMap()}
    <label>選取新星 <select>${sources.map(s => `<option value="${s.id}">Nova ${s.id}</option>`).join('')}</select></label>
    <p aria-live="polite" class="m87-readout"></p><p>位置為天球投影。沿視線的深度未知，標記僅代表曾觀測到的爆發位置。</p>
    <a href="${catalog}" target="_blank" rel="noopener">Shara 等人（2016）· HST 位置表</a>`;
  const picker = dialog.querySelector('select');
  function highlight(id) {
    const source = sources.find(s => s.id === Number(id));
    picker.value = String(source.id);
    for (const point of dialog.querySelectorAll('[data-nova]')) {
      point.classList.toggle('selected', Number(point.dataset.nova) === source.id);
    }
    const pc = source.offset * Math.PI / (180 * 3600) * m87.distanceMpc * 1e6;
    dialog.querySelector('.m87-readout').textContent =
      `J2000 赤經 ${source.ra} · 赤緯 ${source.dec} ｜ 距核心 ${source.offset.toFixed(1)}″，投影約 ${Math.round(pc).toLocaleString()} pc`;
  }
  picker.onchange = () => highlight(picker.value);
  dialog.querySelector('svg').onclick = event => {
    if (event.target.dataset.nova) highlight(event.target.dataset.nova);
  };
  dialog.addEventListener('close', () => dialog.remove(), { once: true });
  document.body.append(dialog);
  highlight(1);
  dialog.showModal();
}

export function showM87Info(info, openGuide) {
  info.innerHTML = `<h2>M87* 核心黑洞</h2><div class="en">MESSIER 87 · EHT 2017</div>
    <p>質量 <strong>${m87.massSolar / 1e8} ± 7 億太陽質量</strong><br>距離 ${m87.distanceMpc} ± 0.8 Mpc<br>
    觀測亮環直徑 ${m87.ringMicroarcsec} ± 3 μas（約 ${Math.round(ringDiameterAU)} AU）</p>
    <p>1 Rₛ ≈ ${radiusAU.toFixed(1)} AU。採非旋轉黑洞與薄盤近似，預設沿噴流軸外 ${m87.jetAngleDeg}° 觀看，假設盤軸與噴流對齊。亮團隨氣體繞行，內圈轉得較快。動畫 1× 每秒推進三天；色彩與亮團分布為示意。</p>
    <button type="button" class="m87-guide-open" aria-haspopup="dialog">看黑洞圖解</button>
    <button type="button" class="m87-preview" aria-haspopup="dialog">${skyMap()}<span>放大周邊星圖 · ${sources.length} 個歷史新星位置 ↗</span></button>
    <figure class="m87-reference">
      <a href="./assets/references/schwarzschild-accretion-disk.jpg" target="_blank" rel="noopener"><img src="./assets/references/schwarzschild-accretion-disk.jpg" alt="從接近盤面的角度看黑洞，發光盤面環繞中央暗區，上方可見一道亮弧。"></a>
      <figcaption><strong>NASA 黑洞模擬影像</strong><br>薄吸積盤照亮了史瓦西黑洞事件視界外的區域。盤面遠側的光受到黑洞引力偏折，形成上方的亮弧。
      <br><a href="https://www.nasa.gov/feature/goddard/2019/nasa-visualization-shows-a-black-hole-s-warped-world">NASA’s Goddard Space Flight Center/Jeremy Schnittman</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></figcaption>
    </figure>
    <p class="asset-credit"><a href="https://doi.org/10.3847/2041-8213/ab0ec7">EHT 質量與亮環</a> ·
    <a href="https://doi.org/10.3847/2041-8213/ab0f43">噴流與視角</a> · <a href="${catalog}">HST 星表</a></p>`;
  info.querySelector('.m87-guide-open').onclick = openGuide;
  info.querySelector('.m87-preview').onclick = openMap;
}
