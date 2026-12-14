// The illustration supplies face-on colour and column brightness. Integrate those
// columns through a thin disk, a thicker component and the central bulge in kpc.
import * as THREE from 'three';
import { thin, thick, centralRatio } from './galactic-structure.js';

export function createLuminousDisk(texture, span) {
  const height = 5;
  return new THREE.Mesh(new THREE.BoxGeometry(span, height * 2, span), new THREE.ShaderMaterial({
    uniforms: { diskMap: { value: texture }, extent: { value: new THREE.Vector3(span / 2, height, span / 2) } },
    side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `
      varying vec3 localEye, exitPoint;
      void main() {
        localEye = (inverse(modelMatrix) * vec4(cameraPosition, 1.)).xyz;
        exitPoint = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,
    fragmentShader: `
      uniform sampler2D diskMap;
      uniform vec3 extent;
      varying vec3 localEye, exitPoint;
      vec2 diskUV(vec3 point) {
        return .5 + vec2(point.x, -point.z) / (2. * extent.x);
      }
      float border(vec2 uv) {
        vec2 edge = min(uv, 1. - uv);
        return smoothstep(0., .07, min(edge.x, edge.y));
      }
      void main() {
        vec3 ray = normalize(exitPoint - localEye);
        vec3 inv = mix(vec3(-1.), vec3(1.), step(vec3(0.), ray)) / max(abs(ray), vec3(.00001));
        vec3 entry = min((-extent-localEye)*inv, (extent-localEye)*inv);
        float nearT = max(0., max(entry.x, max(entry.y, entry.z)));
        float farT = length(exitPoint-localEye);
        float stepSize = (farT - nearT) / 40.;
        float inclination = abs(ray.y);
        // Resolve dust lanes and star-forming knots once on the thin disk.
        // Gradually transfer their light to the volume at grazing angles.
        float sheetT = -localEye.y * inv.y;
        vec3 sheet = localEye + ray * sheetT;
        vec2 sheetUV = diskUV(sheet);
        vec3 knots = texture2D(diskMap, sheetUV).rgb;
        float sheetFraction = .74 * smoothstep(.035, .25, inclination);
        float dustToSheet = 0.;
        vec3 p = localEye + ray * (nearT + .5 * stepSize);
        vec3 sum = vec3(0.);
        float transmission = 1.;
        for (int i = 0; i < 40; i++) {
          vec2 uv = diskUV(p);
          // The thicker stellar population has smooth light at each height.
          vec3 light = textureLod(diskMap, uv, 5.).rgb * border(uv);
          float z = abs(p.y);
          float r = length(p.xz);
          float thinMid = exp(-r / ${thin.length});
          float thickMid = ${centralRatio} * exp(-r / ${thick.length});
          // Normalize the vertical profile: the illustration already supplies
          // the unresolved disk's column brightness at this position.
          float column = (thinMid * exp(-z / ${thin.height}) + thickMid * exp(-z / ${thick.height}))
            / (2. * (thinMid * ${thin.height} + thickMid * ${thick.height}));
          // Ellipsoidal approximation to the VVV red-clump bulge (Wegg &
          // Gerhard 2013). Its near end lies 27 degrees from the Sun-centre line.
          vec2 majorAxis = vec2(-sin(radians(27.)), cos(radians(27.)));
          vec2 minorAxis = vec2(majorAxis.y, -majorAxis.x);
          vec3 bulgeAxes = vec3(dot(p.xz, majorAxis) / .70, dot(p.xz, minorAxis) / .44, p.y / .18);
          float bulge = exp(-length(bulgeAxes));
          vec3 emission = light * (.48 * (1. - sheetFraction) * column)
            + vec3(2.8, 2.25, 1.55) * bulge;
          sum += transmission * emission * stepSize;
          // A narrow midplane of obscuring dust becomes visible along long sightlines.
          float opticalDepth = stepSize * .64 * sqrt(dot(light, vec3(.21,.72,.07))) * exp(-z/.15);
          float fractionBeforeSheet = clamp((sheetT - nearT) / max(stepSize, .00001) - float(i), 0., 1.);
          dustToSheet += opticalDepth * fractionBeforeSheet;
          transmission *= exp(-opticalDepth);
          p += ray * stepSize;
        }
        if (sheetT >= nearT && sheetT <= farT) {
          sum += exp(-dustToSheet) * knots * border(sheetUV) * sheetFraction * .78 / max(.30, inclination);
        }
        // Compress long edge-on columns together to preserve their colour under bloom.
        float peak = max(sum.r, max(sum.g, sum.b));
        sum /= 1. + .95 * (1.-inclination) * peak;
        // Diffuse light of unresolved stars beneath the individually drawn points.
        gl_FragColor = vec4(sum, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
}
