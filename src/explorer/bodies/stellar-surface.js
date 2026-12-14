import * as THREE from 'three';

// Local view: one scene unit equals one nominal solar radius.
export function createStellarSurface() {
  const uniforms = {
    cool: { value: new THREE.Color() }, hot: { value: new THREE.Color() },
    equatorialFlux: { value: 1 }, contrast: { value: 0 }, cellScale: { value: 28 }, clock: { value: 0 }, seed: { value: 0 },
  };
  const surface = new THREE.Mesh(new THREE.SphereGeometry(1, 128, 96), new THREE.ShaderMaterial({
    uniforms,
    vertexShader: `
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 surfacePoint, eyeNormal, toEye;
      void main() {
        surfacePoint = position;
        eyeNormal = normalMatrix * normal;
        vec4 p = modelViewMatrix * vec4(position, 1.);
        toEye = -p.xyz;
        gl_Position = projectionMatrix * p;
        #include <logdepthbuf_vertex>
      }`,
    fragmentShader: `
      varying vec3 surfacePoint, eyeNormal, toEye;
      uniform vec3 cool, hot;
      uniform float contrast, clock, seed, equatorialFlux, cellScale;
      #include <logdepthbuf_pars_fragment>
      float hash(vec3 p) {
        p = fract(p*.1031); p += dot(p, p.yzx+33.33);
        return fract((p.x+p.y)*p.z);
      }
      float noise3(vec3 p) {
        vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
        vec2 k = vec2(0.,1.);
        return mix(mix(mix(hash(i),hash(i+k.yxx),f.x),mix(hash(i+k.xyx),hash(i+k.yyx),f.x),f.y),
                   mix(mix(hash(i+k.xxy),hash(i+k.yxy),f.x),mix(hash(i+k.xyy),hash(i+k.yyy),f.x),f.y),f.z);
      }
      // The two nearest sites define the darker lanes between bright rising cells.
      float cellInterior(vec3 p) {
        vec3 cell = floor(p), local = fract(p);
        float first = 8., second = 8.;
        for (int x=-1; x<=1; x++) for (int y=-1; y<=1; y++) for (int z=-1; z<=1; z++) {
          vec3 n = vec3(x,y,z), id = cell + n;
          vec3 site = .2 + .6 * vec3(hash(id), hash(id+17.3), hash(id+52.7));
          vec3 d = n + site - local;
          float dist = dot(d,d);
          second = min(second, max(first, dist));
          first = min(first, dist);
        }
        return smoothstep(0., .58, second-first);
      }
      void main() {
        #include <logdepthbuf_fragment>
        vec3 p = normalize(surfacePoint);
        vec3 q = p * cellScale + seed;
        float time = clock * .085;
        q += 1.4 * vec3(noise3(q*.34+time), noise3(q*.37-time+8.), noise3(q*.31+12.));
        float cells = cellInterior(q + .42 * noise3(q*1.6 + time));
        float resolved = 1. - smoothstep(.22, .9, length(fwidth(q)));
        float fine = .6*noise3(q*2.7 + time) + .4*noise3(q*5.1-time);
        float plume = noise3(q*.57 - time*.35);
        float textureLight = 1. + contrast * resolved * (.32*(cells-.45) + 1.20*(fine-.5) + 1.16*(plume-.5));
        float mu = clamp(dot(normalize(eyeNormal), normalize(toEye)), 0., 1.);
        float limb = 1. - .55*(1.-mu) - .14*pow(1.-mu,2.);
        float latitude = p.y*p.y;
        vec3 color = mix(cool * equatorialFlux, hot, latitude);
        vec3 radiance = color * limb * pow(vec3(max(textureLight, .15)), vec3(.65, 1.15, 1.7));
        gl_FragColor = vec4(1.28 * radiance, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
  // Representative visible colours for the quoted effective temperatures.
  function tint(kelvin) {
    const warm = new THREE.Color(0xffbe79), white = new THREE.Color(0xfff3e8);
    const blue = new THREE.Color(0x9cbcff);
    if (kelvin <= 6000) return warm.lerp(white, THREE.MathUtils.clamp((kelvin-4500)/1500,0,1));
    return white.lerp(blue, THREE.MathUtils.clamp((kelvin-6000)/9500,0,1));
  }
  function configure(star) {
    surface.scale.set(star.radius, star.polarRadius ?? star.radius, star.radius);
    surface.rotation.set(0, 0, 0);
    uniforms.cool.value.copy(tint(star.temperature));
    uniforms.hot.value.copy(tint(star.polarTemperature ?? star.temperature));
    uniforms.equatorialFlux.value = star.polarTemperature ? (star.temperature / star.polarTemperature) ** 4 : 1;
    // Cooler giant convection is depicted at larger scales. Hotter stars have smoother disks.
    uniforms.cellScale.value = star.temperature < 6000 ? 29 : 48;
    uniforms.contrast.value = star.temperature < 6000 ? .87 : star.temperature > 12000 ? .12 : .32;
    uniforms.seed.value = star.hip % 199;
    uniforms.clock.value = 0;
  }
  function advance(dt) {
    uniforms.clock.value += dt;
    surface.rotation.y += dt * .055;
  }
  return { surface, configure, advance };
}
