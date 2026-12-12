import * as THREE from 'three';
import { clearExhibit, exhibitRoot } from './exhibit.js';
const matWhite = new THREE.MeshStandardMaterial({ color: 0xdbe4ec, metalness: 0.55, roughness: 0.34 }),
  matDark = new THREE.MeshStandardMaterial({ color: 0x15202b, metalness: 0.7, roughness: 0.3 }),
  matGold = new THREE.MeshStandardMaterial({ color: 0xc99532, metalness: 0.8, roughness: 0.24 }),
  matSolar = new THREE.MeshStandardMaterial({
    color: 0x123b72,
    emissive: 0x061a38,
    emissiveIntensity: 0.6,
    metalness: 0.38,
    roughness: 0.32,
  });
const box = (x, y, z, m = matWhite) => new THREE.Mesh(new THREE.BoxGeometry(x, y, z), m),
  cyl = (r, l, m = matWhite) => {
    const o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, l, 24), m);
    o.rotation.z = Math.PI / 2;
    return o;
  };
function panels(parent, count = 2, span = 3) {
  const made = [];
  for (let i = 0; i < count; i++) {
    const p = box(span, 1.2, 0.09, matSolar);
    p.position.x = (i - (count - 1) / 2) * (span + 1);
    parent.add(p);
    made.push(p);
  }
  return made;
}
function dish(parent, r = 0.8) {
  const d = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), matWhite);
  d.scale.z = 0.18;
  d.rotation.x = Math.PI / 2;
  parent.add(d);
}
function buildISS() {
  const g = new THREE.Group();
  g.userData = { name: '國際太空站', focusRadius: 11, unitMeters: 6 };
  // 11 段整合桁架：模型全寬約 18 單位，對應真實約 109 公尺。
  for (let i = -5; i <= 5; i++) {
    const seg = box(1.58, 0.22, 0.26, i % 2 ? matDark : matWhite);
    seg.position.x = i * 1.58;
    g.add(seg);
    const brace1 = box(0.06, 0.62, 0.06, matWhite),
      brace2 = brace1.clone();
    brace1.position.set(i * 1.58, 0.22, 0);
    brace1.rotation.z = 0.65;
    brace2.position.set(i * 1.58, -0.22, 0);
    brace2.rotation.z = -0.65;
    g.add(brace1, brace2);
  }
  // 八片主太陽能翼，每片含中央桿、分區與可辨識的光伏格線。
  [-7.1, -5.2, 5.2, 7.1].forEach((x, bank) =>
    [-1, 1].forEach((side) => {
      const wing = new THREE.Group();
      wing.position.set(x, side * 3.05, 0);
      for (let row = 0; row < 6; row++)
        for (let col = 0; col < 3; col++) {
          const cell = box(0.7, 0.72, 0.055, matSolar);
          cell.position.set((col - 1) * 0.74, (row - 2.5) * 0.76, 0);
          wing.add(cell);
        }
      const mast = box(0.08, 4.8, 0.11, matGold);
      wing.add(mast);
      wing.rotation.z = (bank - 1.5) * 0.025;
      g.add(wing);
    }),
  );
  // 美國／國際加壓艙主軸：Unity、Destiny、Harmony、Tranquility、Kibo、Columbus。
  const moduleSpecs = [
    [-4.5, 0.48, 1.8],
    [-2.9, 0.58, 1.5],
    [-1.4, 0.66, 1.55],
    [0, 0.72, 1.45],
    [1.5, 0.62, 1.45],
    [3, 0.55, 1.4],
    [4.4, 0.48, 1.35],
  ];
  moduleSpecs.forEach(([z, r, l], i) => {
    const m = cyl(
      r,
      l,
      i === 4
        ? new THREE.MeshStandardMaterial({ color: 0xe8edf2, metalness: 0.62, roughness: 0.3 })
        : matWhite,
    );
    m.rotation.y = Math.PI / 2;
    m.position.z = z;
    g.add(m);
    const band = new THREE.Mesh(new THREE.TorusGeometry(r * 1.02, 0.035, 8, 32), matDark);
    band.position.z = z;
    g.add(band);
  });
  // 俄羅斯艙段與小型太陽翼。
  const russian = cyl(0.58, 3.1, matWhite);
  russian.rotation.y = Math.PI / 2;
  russian.position.z = -6.8;
  g.add(russian);
  for (const side of [-1, 1]) {
    const p = box(2.6, 1, 0.07, matSolar);
    p.position.set(side * 1.8, 0, -6.8);
    g.add(p);
  }
  // Kibo 與 Columbus 橫向實驗艙、外部實驗平台。
  const kibo = cyl(0.55, 3.3, matWhite);
  kibo.position.set(2.1, -0.8, 1.2);
  g.add(kibo);
  const columbus = cyl(0.48, 2.2, matWhite);
  columbus.position.set(-1.8, -0.75, 0.7);
  g.add(columbus);
  const exposed = box(2.3, 0.18, 1.1, matGold);
  exposed.position.set(4, -0.8, 1.2);
  g.add(exposed);
  // 六片白色散熱器。
  for (let i = -2; i <= 2; i += 2)
    for (const side of [-1, 1]) {
      const radiator = box(1.5, 1.8, 0.06, matWhite);
      radiator.position.set(i, side * 1.35, 0.65);
      radiator.rotation.x = 0.22 * side;
      g.add(radiator);
    }
  // Canadarm2：兩段長臂、三個關節與末端執行器。
  const arm = new THREE.Group();
  arm.position.set(1.2, 0.45, 1);
  const a1 = cyl(0.07, 2.6, matWhite);
  a1.rotation.z = 0.35;
  a1.position.x = 1.15;
  const a2 = cyl(0.07, 2.4, matWhite);
  a2.rotation.z = -0.55;
  a2.position.set(3.2, 0.35, 0);
  arm.add(a1, a2);
  [
    [0, 0],
    [2.35, 0.8],
    [4.2, -0.25],
  ].forEach(([x, y]) => {
    const j = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), matGold);
    j.position.set(x, y, 0);
    arm.add(j);
  });
  g.add(arm);
  // Cupola、天線與目前停靠載具的輪廓。
  const cupola = new THREE.Mesh(
    new THREE.SphereGeometry(0.32, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2),
    matDark,
  );
  cupola.position.set(0, -0.72, 0.6);
  cupola.rotation.x = Math.PI;
  g.add(cupola);
  [-3.2, 0, 3.2].forEach((x) => {
    const a = new THREE.Group();
    a.position.set(x, 0.45, 0.55);
    dish(a, 0.23);
    g.add(a);
  });
  const dragon = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.9, 24), matWhite);
  dragon.rotation.x = Math.PI;
  dragon.position.set(0, -1.35, 3.6);
  g.add(dragon);
  return g;
}
function buildWebb(model) {
  const gold = new THREE.MeshStandardMaterial({ color: 0xe8b951, metalness: 0.38, roughness: 0.27 });
  const graphite = new THREE.MeshStandardMaterial({ color: 0x343642, roughness: 0.62 });
  const foil = new THREE.MeshStandardMaterial({
    color: 0xc9b7d9,
    metalness: 0.34,
    roughness: 0.38,
    side: THREE.DoubleSide,
  });
  const segment = new THREE.CylinderGeometry(0.55, 0.55, 0.085, 6);
  segment.rotateX(Math.PI / 2);
  const mirror = new THREE.Group();
  mirror.position.set(0, 0.85, 0.18);
  mirror.rotation.x = -0.26;
  for (let q = -2; q <= 2; q++)
    for (let r = -2; r <= 2; r++) {
      if (Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r)) > 2 || (q === 0 && r === 0)) continue;
      const panel = new THREE.Mesh(segment, gold);
      const x = 0.99 * (q + r / 2),
        y = 0.857 * r;
      panel.position.set(x, y, -0.065 * (x * x + y * y));
      panel.rotation.set(-y * 0.07, x * 0.07, 0);
      mirror.add(panel);
    }
  const secondary = new THREE.Mesh(new THREE.SphereGeometry(0.24, 24, 16), gold);
  secondary.position.set(0, 0.02, 1.8);
  secondary.scale.z = 0.32;
  mirror.add(secondary);
  for (const [x, y] of [
    [-1.4, -0.82],
    [1.4, -0.82],
    [0, 1.66],
  ]) {
    const base = new THREE.Vector3(x, y, -0.15);
    const span = secondary.position.clone().sub(base);
    const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.075, span.length(), 10), graphite);
    strut.position.copy(base).addScaledVector(span, 0.5);
    strut.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), span.normalize());
    mirror.add(strut);
  }
  model.add(mirror);

  const outline = new THREE.Shape();
  outline.moveTo(0, -3.35);
  outline.lineTo(2.48, -1.08);
  outline.lineTo(2.05, 1.22);
  outline.lineTo(0, 2.15);
  outline.lineTo(-2.05, 1.22);
  outline.lineTo(-2.48, -1.08);
  outline.closePath();
  const membrane = new THREE.ShapeGeometry(outline);
  membrane.rotateX(-Math.PI / 2);
  for (let layer = 0; layer < 5; layer++) {
    const shield = new THREE.Mesh(membrane, foil);
    shield.scale.setScalar(1 - layer * 0.035);
    shield.position.set(0, -1.35 - layer * 0.13, -0.28);
    model.add(shield);
  }
  const bus = box(1.25, 0.55, 1.65, graphite);
  bus.position.set(0, -2.12, -0.48);
  const solar = box(1.05, 0.07, 2.1, matSolar);
  solar.position.set(0, -2.1, 1.3);
  model.add(bus, solar);
  model.rotation.y = -0.28;
  model.userData.focusRadius = 3.8;
}

function buildFormosat(model) {
  const foil = new THREE.MeshStandardMaterial({
    color: 0xc89b39,
    metalness: 0.48,
    roughness: 0.38,
    flatShading: true,
  });
  const silver = new THREE.MeshStandardMaterial({ color: 0xbac9d7, metalness: 0.45, roughness: 0.4 });
  const black = new THREE.MeshStandardMaterial({ color: 0x101722, roughness: 0.68 });
  const glass = new THREE.MeshStandardMaterial({ color: 0x122a42, metalness: 0.37, roughness: 0.15 });
  const add = (geometry, material, x, y, z) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    model.add(mesh);
    return mesh;
  };
  add(new THREE.CylinderGeometry(0.58, 0.64, 1.22, 8), foil, 0, 0, 0);
  add(new THREE.CylinderGeometry(0.45, 0.58, 0.2, 8), foil, 0, 0.71, 0);
  add(new THREE.CylinderGeometry(0.64, 0.64, 0.07, 8), silver, 0, -0.59, 0);
  for (let i = 0; i < 8; i++) {
    const angle = ((i + 0.5) * Math.PI) / 4;
    const blanket = add(
      new THREE.BoxGeometry(0.39, 0.99, 0.025),
      foil,
      Math.sin(angle) * 0.562,
      0,
      Math.cos(angle) * 0.562,
    );
    blanket.rotation.y = angle;
  }
  // Recessed nadir-facing optical instrument, nested inside a dark baffle.
  add(new THREE.CylinderGeometry(0.52, 0.54, 0.19, 48, 1, true), black, 0, -0.7, 0);
  add(new THREE.TorusGeometry(0.514, 0.023, 10, 48), silver, 0, -0.8, 0).rotation.x = Math.PI / 2;
  add(new THREE.CylinderGeometry(0.44, 0.44, 0.035, 48), glass, 0, -0.648, 0);
  add(new THREE.TorusGeometry(0.448, 0.012, 8, 48), black, 0, -0.673, 0).rotation.x = Math.PI / 2;
  for (const sign of [-1, 1]) {
    const center = sign * 0.75;
    add(new THREE.BoxGeometry(0.71, 0.99, 0.042), silver, center, 0.1, 0.6);
    add(new THREE.BoxGeometry(0.675, 0.952, 0.013), matSolar, center, 0.1, 0.627);
    const cells = new THREE.InstancedMesh(new THREE.BoxGeometry(0.045, 0.052, 0.005), matSolar, 14 * 17);
    const transform = new THREE.Matrix4();
    for (let row = 0; row < 17; row++)
      for (let col = 0; col < 14; col++) {
        transform.makeTranslation(center + (col - 6.5) * 0.047, 0.1 + (row - 8) * 0.055, 0.638);
        const index = row * 14 + col;
        cells.setMatrixAt(index, transform);
        cells.setColorAt(
          index,
          new THREE.Color().setHSL(0.59 + (col % 3) * 0.015, 0.53, 0.44 + ((row * 5 + col * 3) % 7) * 0.035),
        );
      }
    model.add(cells);
    add(new THREE.BoxGeometry(0.33, 0.09, 0.13), silver, sign * 0.44, 0.1, 0.53);
    const antenna = add(new THREE.BoxGeometry(0.1, 0.4, 0.046), silver, sign * 0.14, 0.99, -0.03);
    antenna.rotation.z = -sign * 0.21;
  }
  add(new THREE.BoxGeometry(0.31, 0.17, 0.13), foil, 0, 0.53, 0.55);
  add(new THREE.CylinderGeometry(0.04, 0.04, 0.29, 12), silver, 0.36, 0.83, -0.18).rotation.z = 0.32;
  model.rotation.set(-0.15, -0.32, 0.1);
  model.userData.focusRadius = 1.42;
  model.userData.unitMeters = 1;
}

export function buildArtifact(title) {
  clearExhibit();
  const g = new THREE.Group();
  g.userData = { name: title, focusRadius: 5 };
  if (title === '福爾摩沙衛星五號') {
    buildFormosat(g);
    exhibitRoot.add(g);
    exhibitRoot.visible = true;
    return g;
  }
  if (/國際太空站/.test(title)) {
    const detailed = buildISS();
    exhibitRoot.add(detailed);
    exhibitRoot.visible = true;
    return detailed;
  }
  if (/天宮/.test(title)) {
    const core = cyl(0.68, 4.5, matWhite);
    g.add(core);
    for (const z of [-1.15, 1.15]) {
      const lab = cyl(0.55, 3.2, matWhite);
      lab.position.z = z;
      lab.rotation.y = Math.PI / 2;
      g.add(lab);
    }
    panels(g, 2, 4).forEach((p, i) => p.position.set(0, i ? 2.5 : -2.5, 0));
    g.userData.focusRadius = 5;
    g.userData.unitMeters = 6;
  } else if (/太空梭/.test(title)) {
    const body = cyl(0.62, 5);
    body.rotation.z = Math.PI / 2;
    g.add(body);
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.62, 1.3, 32), matWhite);
    nose.rotation.z = -Math.PI / 2;
    nose.position.x = 3.1;
    g.add(nose);
    const wing = box(2.8, 0.12, 4, matWhite);
    wing.position.x = -0.4;
    g.add(wing);
    const tail = box(1.5, 1.8, 0.12, matWhite);
    tail.position.set(-1.8, 0.9, 0);
    g.add(tail);
  } else if (/聯盟|載人龍|獵戶座/.test(title)) {
    const capsule = new THREE.Mesh(new THREE.ConeGeometry(1.15, 2.2, 32), matWhite);
    capsule.rotation.z = -Math.PI / 2;
    g.add(capsule);
    const service = cyl(0.9, 2.2, matDark);
    service.position.x = -1.8;
    g.add(service);
    if (/聯盟/.test(title)) {
      const p1 = box(3, 1, 0.08, matSolar),
        p2 = p1.clone();
      p1.position.set(-2, -2, 0);
      p2.position.set(-2, 2, 0);
      g.add(p1, p2);
    }
  } else if (/哈伯/.test(title)) {
    const tube = cyl(0.8, 4, matWhite);
    g.add(tube);
    panels(g, 2, 2.5).forEach((p, i) => p.position.set(0, i ? 2.1 : -2.1, 0));
    g.userData.focusRadius = 4;
  } else if (/韋伯/.test(title)) {
    buildWebb(g);
  } else if (/好奇號|毅力號/.test(title)) {
    const body = box(2.8, 0.7, 1.8, matWhite);
    g.add(body);
    for (let x of [-1.1, 0, 1.1])
      for (let z of [-1.2, 1.2]) {
        const w = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.28, 20), matDark);
        w.rotation.x = Math.PI / 2;
        w.position.set(x, -0.55, z);
        g.add(w);
      }
    const mast = box(0.18, 2, 0.18, matWhite);
    mast.position.y = 1.25;
    g.add(mast);
    const cam = box(0.7, 0.35, 0.35, matDark);
    cam.position.set(0.2, 2.2, 0);
    g.add(cam);
    g.userData.focusRadius = 3.5;
  } else if (/阿波羅/.test(title)) {
    const base = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.9, 1.2, 4), matGold);
    g.add(base);
    const cabin = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 1.3, 1.8, 6), matWhite);
    cabin.position.y = 1.4;
    g.add(cabin);
    for (let x of [-1.4, 1.4])
      for (let z of [-1.4, 1.4]) {
        const leg = cyl(0.08, 1.8, matWhite);
        leg.rotation.z = Math.PI / 4;
        leg.position.set(x, -1, z);
        g.add(leg);
      }
  } else {
    const body = cyl(0.72, 2.4, matGold);
    g.add(body);
    if (/航海家|新視野|卡西尼/.test(title)) {
      dish(g, 1.35);
      g.children[g.children.length - 1].position.x = 1.4;
    } else dish(g, 0.75);
    panels(g, /向日葵|陸地|GPS|費米|錢卓拉/.test(title) ? 2 : 1, 2.6).forEach((p, i, a) =>
      p.position.set(0, a.length === 1 ? 0 : i ? 2 : -2, 0),
    );
    g.userData.focusRadius = 4;
  }
  g.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = false;
      o.receiveShadow = false;
    }
  });
  exhibitRoot.add(g);
  exhibitRoot.visible = true;
  return g;
}
