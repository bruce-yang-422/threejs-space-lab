import * as THREE from 'three';

import { m87, crossingSeconds } from './m87-observations.js';

// Trace only rays that enter the sphere around the disk. All lengths use Rs = 1.
export function createBlackHole() {
  const time = { value: 0 };
  const material = new THREE.ShaderMaterial({
    transparent: true,
    depthTest: false,
    depthWrite: false,
    side: THREE.BackSide,
    uniforms: { time },
    vertexShader: `
      varying vec3 surface;
      varying vec3 eye;
      void main() {
        surface = position;
        eye = cameraPosition - modelMatrix[3].xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,
    fragmentShader: `
      uniform float time;
      varying vec3 surface;
      varying vec3 eye;

      // Localized emission rotates at the circular frequency of each annulus.
      float hotArc(float azimuth, float r, float center, float offset, float width) {
        float phase = azimuth - time / pow(center, 1.5) - offset + .65*(r-center);
        return exp((cos(phase)-1.)*5. - pow((r-center)/width, 2.));
      }

      vec4 disk(vec3 p, vec3 velocity) {
        float r = length(p.xz);
        float edge = smoothstep(3., 3.35, r) * (1. - smoothstep(7., 10., r));
        float azimuth = atan(p.z, p.x);
        float angle = azimuth - time / pow(max(r, 1.), 1.5);
        float swirl = sin(3.*angle + 1.2*r) + 0.45*sin(7.*angle - 2.*r);
        float fibers = 0.70 + 0.20*sin(18.*r + 2.*swirl) + 0.10*sin(43.*r + 3.*swirl);
        float heat = exp(-0.37 * max(0., r - 3.));
        float approach = dot(normalize(vec3(-p.z, 0., p.x)), -normalize(velocity));
        vec3 color = mix(vec3(1., .19, .035), vec3(1., .79, .46), heat);
        float knots = hotArc(azimuth, r, 3.9, .2, .65)
                    + .85*hotArc(azimuth, r, 5.4, 2.8, .9)
                    + .75*hotArc(azimuth, r, 7.4, -1.8, 1.0);
        float emission = (.6 + .16*swirl + 1.9*knots) * fibers;
        return vec4(color * emission * (.35 + 2.*heat) * exp(.7*approach), edge);
      }

      void main() {
        vec3 v = normalize(surface - eye);
        float impact = length(cross(eye, v));
        float entry = -dot(eye, v) - sqrt(max(0., 144. - impact*impact));
        vec3 p = eye + v * max(entry, 0.);
        vec4 light = vec4(0.);
        for (int i = 0; i < 110; i++) {
          float r = length(p);
          if (r < 1.02) { light.a = 1.; break; }
          if (r > 12.05 && dot(p,v) > 0.) break;
          float stepSize = .095*r;
          // Approximate Schwarzschild null rays using a midpoint integration step.
          vec3 accel = -1.5 * impact*impact * p / pow(r, 5.);
          vec3 mid = p + .5*stepSize*v;
          vec3 next = p + stepSize*(v + .5*stepSize*accel);
          if ((p.y < 0.) != (next.y < 0.)) {
            vec4 gas = disk(mix(p, next, p.y / (p.y-next.y)), v);
            light.rgb += (1.-light.a)*gas.a*gas.rgb;
            light.a += (1.-light.a)*gas.a;
            if (light.a > .995) break;
          }
          v -= stepSize * 1.5 * impact*impact * mid / pow(length(mid), 5.);
          p = next;
        }
        if (light.a < .001) discard;
        gl_FragColor = vec4(light.rgb/light.a, light.a);
      }`,
  });
  const target = new THREE.Mesh(new THREE.SphereGeometry(12, 64, 40), material);
  target.renderOrder = 10;
  return { target, advance(dt) { // Circular orbital frequency: sqrt(GM/r³), with radius expressed in Rs.
    time.value += dt * m87.secondsPerSecond / (Math.SQRT2 * crossingSeconds); } };
}
