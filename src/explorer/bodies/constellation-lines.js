import * as THREE from 'three';

let showLines = true;

export function constellationLines(points, paths, spacing) {
  const vertices = [];
  for (const path of paths) {
    for (let i = 1; i < path.length; i++) vertices.push(points[path[i - 1]], points[path[i]]);
  }
  const lines = new THREE.LineSegments(
    new THREE.BufferGeometry().setFromPoints(vertices),
    new THREE.LineDashedMaterial({
      color: 0x80c9dc, dashSize: spacing * .58, gapSize: spacing * .42,
      transparent: true, opacity: .62, depthWrite: false,
    }),
  );
  lines.computeLineDistances();
  return lines;
}

export function bindLineSwitch(input, lines) {
  input.checked = lines.visible = showLines;
  input.onchange = () => { showLines = lines.visible = input.checked; };
}
