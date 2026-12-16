// Release builds include inert JSON texture packs. Development builds may load sidecars.
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const registry = new Map();
const waiters = new Map();
const requested = new Set();
const glbRegistry = new Map();
const glbWaiters = new Map();
const glbRequested = new Set();

function loadImage(T, uri, isColor) {
 return new Promise((resolve) => {
  if (!uri || typeof Image === 'undefined') { resolve(null); return; }
  const img = new Image();
  img.onload = () => {
   const tex = new T.Texture(img);
   tex.wrapS = tex.wrapT = T.RepeatWrapping;
   tex.anisotropy = 8;
   tex.generateMipmaps = true;
   tex.minFilter = T.LinearMipmapLinearFilter;
   tex.magFilter = T.LinearFilter;
   tex.colorSpace = isColor ? T.SRGBColorSpace : T.NoColorSpace;
   tex.needsUpdate = true;
   resolve(tex);
  };
  img.onerror = () => resolve(null);
  img.src = uri;
 });
}

function base64ToArrayBuffer(b64) {
 const raw = atob(b64.replace(/^data:[^,]+,/, ''));
 const bytes = new Uint8Array(raw.length);
 for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
 return bytes.buffer;
}

export function initAssetLoader(T) {
 let gltfLoader = null;
 const api = {
  register(pack) {
   registry.set(pack.name, pack);
   const list = waiters.get(pack.name);
   if (list) {
    waiters.delete(pack.name);
    for (const fn of list) fn(pack);
   }
  },
  registerGLB(pack) {
   glbRegistry.set(pack.name, pack);
   const list = glbWaiters.get(pack.name);
   if (list) {
    glbWaiters.delete(pack.name);
    for (const fn of list) fn(pack);
   }
  },
  loadPBR(name, onReady, opts = {}) {
   if (typeof document === 'undefined' || typeof Image === 'undefined' || !document.head) return;
   const handle = async pack => {
    // All consumers share the same in-flight image, including concurrent registrations.
    const cache = pack._channels ??= new Map();
    const get = key => {
     if (!cache.has(key)) {
      if (!pack[key]) return null;
      cache.set(key, loadImage(T, pack[key], key.startsWith('albedo')));
      delete pack[key];
     }
     return cache.get(key);
    };
    const tint = opts.useTinted && (cache.has('albedoTinted') || pack.albedoTinted);
    const [map,normalMap,roughnessMap,aoMap] = await Promise.all([
     get(tint?'albedoTinted':'albedo'),get('normal'),
     opts.useRoughness!==false && get('roughness'),opts.useAO!==false && get('ao')
    ]);
    if(map)onReady({map,mapTinted:map,normalMap,roughnessMap,aoMap});
   };
   if (registry.has(name)) { handle(registry.get(name)); return; }
   if (!waiters.has(name)) waiters.set(name, []);
   waiters.get(name).push(handle);
   if (!requested.has(name)) {
    requested.add(name);
    const embedded=document.getElementById('pbr-'+name);
    if(embedded?.textContent){
     const pack=JSON.parse(embedded.textContent);
     embedded.remove();
     api.register(pack);
     return;
    }
    const sc = document.createElement('script');
    sc.async = true;
    sc.src = 'assets/pbr/' + name + '.pack.js';
    sc.onerror = () => { waiters.delete(name); requested.delete(name); };
    document.head.appendChild(sc);
   }
  },
  // Offline GLB loader over file:// via assets/models/<name>.glb.js base64 chunks.
  loadGLB(name, onReady) {
   if (typeof document === 'undefined' || typeof atob === 'undefined' || !document.head) return;
   const handle = pack => {
    if (pack._scene) { onReady(pack._scene.clone(true)); return; }
    if (!gltfLoader) gltfLoader = new GLTFLoader();
    try {
     const buf = base64ToArrayBuffer(pack.data);
     gltfLoader.parse(buf, '', gltf => {
      pack._scene = gltf.scene;
      onReady(pack._scene.clone(true));
     }, () => {});
    } catch {}
   };
   if (glbRegistry.has(name)) { handle(glbRegistry.get(name)); return; }
   if (!glbWaiters.has(name)) glbWaiters.set(name, []);
   glbWaiters.get(name).push(handle);
   if (!glbRequested.has(name)) {
    glbRequested.add(name);
    const sc = document.createElement('script');
    sc.async = true;
    sc.src = 'assets/models/' + name + '.glb.js';
    sc.onerror = () => { glbWaiters.delete(name); glbRequested.delete(name); };
    document.head.appendChild(sc);
   }
  },
  // Bind a Three.js MeshStandardMaterial to hot-upgrade with a real 2K PBR set or photo once loaded.
  bindMaterial(mat, pbrName, opts = {}) {
   if (!mat) return mat;
   api.loadPBR(pbrName, tex => {
    const useMap = opts.useTinted ? tex.mapTinted : tex.map;
    if (opts.replaceMap !== false && useMap) {
     if (opts.clamp) { useMap.wrapS = useMap.wrapT = T.ClampToEdgeWrapping; useMap.needsUpdate = true; }
     mat.map = useMap;
    }
    if (tex.normalMap) {
     mat.normalMap = tex.normalMap;
     const ns = opts.normalScale ?? 1.05;
     mat.normalScale = mat.normalScale ? mat.normalScale.set(ns, ns) : new T.Vector2(ns, ns);
    }
    if (opts.useRoughness !== false && tex.roughnessMap) {
     mat.roughnessMap = tex.roughnessMap;
     if (opts.roughness != null) mat.roughness = opts.roughness;
     else mat.roughness = 1.0;
    }
    if (opts.useAO !== false && tex.aoMap) {
     tex.aoMap.channel = 0;
     mat.aoMap = tex.aoMap;
     mat.aoMapIntensity = opts.aoIntensity ?? 0.78;
    }
    // Force Three.js to recompile shader with USE_AOMAP / USE_ROUGHNESSMAP / USE_NORMALMAP active!
    if (!mat.userData._pbrKeyWrapped) {
     mat.userData._pbrKeyWrapped = true;
     const prevKey = mat.customProgramCacheKey;
     mat.customProgramCacheKey = function () {
      return (prevKey ? prevKey.call(this) : 'std') + '|pbr:' + pbrName;
     };
    }
    mat.needsUpdate = true;
   }, opts);
   return mat;
  }
 };
 if (typeof window !== 'undefined') window.__AR_PBR__ = api;
 return api;
}
