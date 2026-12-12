import * as THREE from 'three';
const telescopeModels = new Map();
export function loadTelescopeModel(filename, displaySpan) {
  if (telescopeModels.has(filename)) return telescopeModels.get(filename);
  const pending = Promise.all([
    import('three/addons/loaders/GLTFLoader.js'),
    import('three/addons/loaders/DRACOLoader.js'),
  ])
    .then(async ([{ GLTFLoader }, { DRACOLoader }]) => {
      const decoder = new DRACOLoader();
      decoder.setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.171.0/examples/jsm/libs/draco/gltf/');
      try {
        const asset = await new GLTFLoader().setDRACOLoader(decoder).loadAsync('./assets/models/' + filename);
        const bounds = new THREE.Box3().setFromObject(asset.scene);
        const size = bounds.getSize(new THREE.Vector3());
        const span = Math.max(size.x, size.y, size.z);
        if (!Number.isFinite(span) || span <= 0) throw new Error('Empty telescope model');
        const center = bounds.getCenter(new THREE.Vector3());
        const normalized = new THREE.Group();
        asset.scene.position.sub(center);
        normalized.add(asset.scene);
        normalized.scale.setScalar(displaySpan / span);
        return normalized;
      } finally {
        decoder.dispose();
      }
    })
    .catch((error) => {
      telescopeModels.delete(filename);
      throw error;
    });
  telescopeModels.set(filename, pending);
  return pending;
}
