import * as THREE from 'three';

// Two repeatable synthetic celestial spheres, fixed in angular coordinates.
function makeSky(warm) {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  let state = warm ? 2029 : 8513;
  function random() {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 4294967296;
  }
  ctx.fillStyle = warm ? '#281318' : '#081624';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const tint = warm ? '224,128,70' : '72,149,201';
  function band(x) {
    return 512 + 200 * Math.sin(x * Math.PI / 1024 + (warm ? 2 : 0));
  }
  // Repeat clouds across the longitude seam.
  for (let i = 0; i < 850; i++) {
    const x = random() * canvas.width;
    const y = band(x) + (random() + random() - 1) * 95;
    const radius = 8 + random() * 60;
    for (const cx of [x - canvas.width, x, x + canvas.width]) {
      if (cx + radius < 0 || cx - radius > canvas.width) continue;
      const glow = ctx.createRadialGradient(cx, y, 0, cx, y, radius);
      glow.addColorStop(0, 'rgba(' + tint + ',0.16)');
      glow.addColorStop(1, 'rgba(' + tint + ',0)');
      ctx.fillStyle = glow;
      ctx.fillRect(cx - radius, y - radius, 2 * radius, 2 * radius);
    }
  }
  for (let i = 0; i < 11500; i++) {
    const x = random() * canvas.width;
    const y = i % 3 ? Math.acos(2 * random() - 1) * canvas.height / Math.PI
      : band(x) + (random() + random() - 1) * 110;
    const brightness = random();
    ctx.fillStyle = 'rgba(239,241,254,' + (0.25 + 0.75 * brightness) + ')';
    const r = 0.45 + 1.35 * brightness ** 5;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 2 * Math.PI);
    ctx.fill();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  return texture;
}

export function createWormhole() {
  const uniforms = {
    radius: { value: 1 }, sideB: { value: false },
    skyA: { value: makeSky(false) }, skyB: { value: makeSky(true) },
  };
  const material = new THREE.ShaderMaterial({
    uniforms, depthTest: false, depthWrite: false, transparent: true,
    vertexShader: `
      varying vec3 ray;
      varying vec3 eye;
      void main() {
        vec2 clip = position.xy;
        vec3 local = vec3(clip.x/projectionMatrix[0][0], clip.y/projectionMatrix[1][1], -1.);
        ray = local * mat3(viewMatrix);
        eye = cameraPosition - modelMatrix[3].xyz;
        gl_Position = vec4(clip, 0., 1.);
      }`,
    fragmentShader: `
      uniform sampler2D skyA, skyB;
      uniform float radius;
      uniform bool sideB;
      varying vec3 ray;
      varying vec3 eye;

      // F(theta,k) = sin(theta) RF(cos²(theta),1-k² sin²(theta),1).
      // Carlson duplication converges to a common mean even near the light ring.
      float ellipticF(float sine, float k) {
        vec3 v = vec3(max(0., 1.-sine*sine), max(1e-7, 1.-k*k*sine*sine), 1.);
        for (int i = 0; i < 7; i++) {
          vec3 s = sqrt(v);
          float lambda = s.x*s.y + s.y*s.z + s.z*s.x;
          v = (v + lambda)*.25;
        }
        return sine * inversesqrt((v.x+v.y+v.z)/3.);
      }
      void main() {
        float l = max(length(eye), 1e-7);
        vec3 n = eye/l;
        vec3 direction = normalize(ray);
        float radial = dot(direction, n);
        vec3 tangent = direction - radial*n;
        float sinAngle = length(tangent);
        float arealRadius = sqrt(l*l + radius*radius);
        float b = arealRadius*sinAngle;
        bool crosses = radial < 0. && b < radius;
        float larger = max(b, radius);
        float k = min(b, radius)/larger;
        float sweep = ellipticF(min(1., larger/arealRadius), k);
        if (radial < 0.) sweep = 2.*ellipticF(1., k) - sweep;
        sweep *= b/larger;
        vec3 source = cos(sweep)*n + sin(sweep)*tangent/max(1e-7,sinAngle);
        vec2 uv = vec2(atan(source.z, source.x)/6.2831853 + .5,
                       asin(clamp(source.y,-1.,1.))/3.14159265 + .5);
        vec3 a = texture2D(skyA, uv).rgb;
        vec3 bColor = texture2D(skyB, uv).rgb;
        gl_FragColor = vec4(crosses != sideB ? bColor : a, 1.);
        #include <colorspace_fragment>
      }`,
  });
  const target = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  target.frustumCulled = false;
  target.renderOrder = 100;
  return { target, uniforms };
}

export function showWormholeInfo(info, { uniforms }) {
  info.innerHTML = `<h2>可穿越蟲洞</h2><div class="en">ELLIS WORMHOLE</div>
    <p><strong>理論模擬 · 尚無觀測確認</strong></p>
    <p>藍色與琥珀色代表兩端的模擬星空。朝喉部看，中央區域的光來自另一端。拖曳視角可觀察邊緣附近扭曲、重複的星像。</p>
    <label for="throatRadius">喉部半徑 <output id="throatValue" for="throatRadius"></output></label>
    <input id="throatRadius" type="range" min="0.5" max="3" step="0.1" value="${uniforms.radius.value}">
    <p>維持喉部的徑向張力<br><strong id="throatTension"></strong></p>
    <button type="button" id="wormholeSide"></button>
    <details><summary>模型假設與文獻</summary>
    <p>採用靜態、球對稱的 Ellis 幾何。若沿徑向距喉部 ℓ，該處球面的面積為 4π(ℓ² + a²)，其中 a 是喉部半徑。沿光線回推，得到它抵達相機前所來自的星空方向。</p>
    <p>張力 τ = c⁴/(8πGa²)，a 以公尺代入。此模型需要違反零能量條件的物質。兩端星圖由程式生成。</p>
    <p class="asset-credit"><a href="https://doi.org/10.1119/1.15620">Morris 與 Thorne · 可穿越條件</a><br>
    <a href="https://doi.org/10.1103/PhysRevD.95.024030">Tsukamoto 與 Harada · 穿越喉部的光路</a></p></details>`;
  const slider = info.querySelector('#throatRadius');
  function updateRadius() {
    const km = Number(slider.value);
    uniforms.radius.value = km;
    info.querySelector('#throatValue').textContent = km.toFixed(1) + ' km';
    const tension = 299792458 ** 4 / (8 * Math.PI * 6.67430e-11 * (km * 1000) ** 2);
    const [mantissa, exponent] = tension.toExponential(2).split('e');
    info.querySelector('#throatTension').innerHTML = mantissa + ' × 10<sup>' + Number(exponent) + '</sup> Pa';
  }
  const side = info.querySelector('#wormholeSide');
  function updateSide() {
    side.textContent = uniforms.sideB.value ? '目前在琥珀端 · 切換至藍端' : '目前在藍端 · 切換至琥珀端';
  }
  slider.oninput = updateRadius;
  side.onclick = () => { uniforms.sideB.value = !uniforms.sideB.value; updateSide(); };
  updateSide();
  updateRadius();
}
