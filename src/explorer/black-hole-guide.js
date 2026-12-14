import * as THREE from 'three';

const features = [
  ['吸積盤', '中央橫跨黑洞前方的亮帶，是高速繞行的高溫氣體。從接近盤面的角度看，薄盤顯得又窄又長。', 23, 56],
  ['上方亮弧', '吸積盤遠側上表面的光經過黑洞附近，路徑彎向觀察者，讓我們看見原本位於黑洞後方的盤面。', 50, 21],
  ['下方亮弧', '從吸積盤下表面發出的光也能繞過黑洞抵達觀察者，因此同一片薄盤在暗區下方還有一個像。', 50, 76],
  ['黑洞陰影', '沿著中央暗區的視線回溯，光線會落入黑洞。引力彎曲光路，使可見陰影比事件視界更大。', 50, 48],
  ['盤面亮度差', '氣體朝向觀察者運動的一側看起來更亮，遠離的一側較暗。接近側視時，這種相對論性增亮最容易辨認。', 69, 49],
  ['光子環', '緊貼陰影的細亮圈來自被強烈偏折的光。沿黑洞周圍繞行後才抵達觀察者的光，會形成一層層越來越窄的像。', 58, 36],
];

// Keep a side-on view for the labels and share the live disk's time uniform.
function animateDisk(canvas, mesh) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setSize(canvas.width, canvas.height, false);
  const scene = new THREE.Scene();
  scene.add(mesh.clone());
  const camera = new THREE.PerspectiveCamera(32, canvas.width / canvas.height, .1, 100);
  camera.position.set(0, 4.2, 23);
  camera.lookAt(0, 0, 0);
  let lastTime;
  renderer.setAnimationLoop(() => {
    const time = mesh.material.uniforms.time.value;
    if (time === lastTime) return;
    renderer.render(scene, camera);
    lastTime = time;
  });
  return () => {
    renderer.setAnimationLoop(null);
    renderer.dispose();
    renderer.forceContextLoss();
  };
}

export function openBlackHoleGuide(mesh) {
  const dialog = document.createElement('dialog');
  dialog.className = 'm87-dialog bh-guide';
  dialog.setAttribute('aria-labelledby', 'bh-guide-title');
  dialog.innerHTML = `<form method="dialog"><button autofocus>關閉</button></form>
    <h2 id="bh-guide-title">黑洞與吸積盤</h2>
    <p>模型側視圖 · 點選圖中標記查看說明</p>
    <div class="bh-plate"><canvas width="960" height="540" role="img" aria-label="薄吸積盤橫過黑洞前方，上下兩道亮弧環繞中央陰影"></canvas>
    ${features.map(([name,,x,y], i) => `<button type="button" class="bh-pin" style="left:${x}%;top:${y}%" aria-label="${i+1} ${name}" aria-controls="bh-description">${i+1}</button>`).join('')}</div>
    <p id="bh-description" aria-live="polite"></p>
    <a href="https://www.nasa.gov/universe/nasa-visualization-shows-a-black-holes-warped-world/" target="_blank" rel="noopener">圖解依據 · NASA 黑洞模擬說明 ↗</a>`;
  const pins = [...dialog.querySelectorAll('.bh-pin')];
  function select(index) {
    const [name, explanation] = features[index];
    pins.forEach((pin,i) => pin.setAttribute('aria-pressed', String(i === index)));
    dialog.querySelector('#bh-description').innerHTML = `<strong>${index+1}　${name}</strong><br>${explanation}`;
  }
  pins.forEach((pin,i) => pin.onclick = () => select(i));
  select(0);
  const stop = animateDisk(dialog.querySelector('canvas'), mesh);
  dialog.addEventListener('close', () => { stop(); dialog.remove(); }, {once:true});
  document.body.append(dialog);
  dialog.showModal();
}
