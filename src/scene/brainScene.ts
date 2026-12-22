// @ts-nocheck — ported from mock/y2k.html (the approved prototype). Plain three.js, driven from React.
import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js'
import { mergeVertices, mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

export type Mode = 'person' | 'brain' | 'panel'
export type SceneState = { mode: Mode; sel: number; hover: number; t: number; h: number; headHover: boolean }
export type SceneApi = {
  go: (m: Mode) => void
  open: (i: number) => void
  setHover: (i: number) => void
  /** Screen position of a brain part's anchor, or null while the brain is hidden. */
  anchor: (i: number) => [number, number] | null
  center: () => [number, number] | null
  state: () => SceneState
  dispose: () => void
}
export type SceneOpts = {
  tints: string[]
  modelUrl: string
  /** Fraction of the screen width the brain slides left when a panel opens. */
  panelShift?: number
  reducedMotion?: boolean
  onChange: (s: SceneState) => void
  onProgress?: (p: number) => void
  onReady?: () => void
  onFrame?: () => void
}

const N = 5 // brain parts: 0 frontal, 1 parietal, 2 temporal, 3 occipital, 4 cerebellum + stem

export function createBrainScene(canvas: HTMLCanvasElement, dip: HTMLElement, opts: SceneOpts): SceneApi {
  const RM = !!opts.reducedMotion
  const SPEED = RM ? 0.35 : 1
  const PANEL_SHIFT = opts.panelShift ?? 0.22

  /* ───────── utils ───────── */
  const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
  const EASE = { glide: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, out: t => 1 - Math.pow(1 - t, 4), soft: t => .5 - .5 * Math.cos(Math.PI * t) }
  const S = { t: 0, h: 0, rot: 0, mode: 'person', sel: -1, hover: -1, headHover: 0, hh: 0 }
  const tweens = {}
  const tween = (k, to, dur, ease = 'glide', delay = 0, done?) =>
    (tweens[k] = { from: S[k], to, dur: dur * 1000 * SPEED, start: performance.now() + delay * 1000 * SPEED, ease: EASE[ease], done })
  function runTweens(now) {
    for (const k in tweens) {
      const w = tweens[k]; if (now < w.start) continue
      const p = Math.min(1, (now - w.start) / w.dur); S[k] = w.from + (w.to - w.from) * w.ease(p)
      if (p >= 1) { delete tweens[k]; w.done && w.done() }
    }
  }
  const emit = () => opts.onChange({ mode: S.mode, sel: S.sel, hover: S.hover, t: S.t, h: S.h, headHover: !!S.headHover })

  const perm = new Uint8Array(512)
  { const p = [...Array(256).keys()]; let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647
    for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [p[i], p[j]] = [p[j], p[i]] }
    for (let i = 0; i < 512; i++) perm[i] = p[i & 255] }
  const fade = t => t * t * t * (t * (t * 6 - 15) + 10), lr = (t, a, b) => a + t * (b - a)
  const grad = (h, x, y, z) => { h &= 15; const u = h < 8 ? x : y, v = h < 4 ? y : (h === 12 || h === 14 ? x : z); return ((h & 1) ? -u : u) + ((h & 2) ? -v : v) }
  function pn(x, y, z) {
    const X = Math.floor(x) & 255, Y = Math.floor(y) & 255, Z = Math.floor(z) & 255; x -= Math.floor(x); y -= Math.floor(y); z -= Math.floor(z)
    const u = fade(x), v = fade(y), w = fade(z), A = perm[X] + Y, AA = perm[A] + Z, AB = perm[A + 1] + Z, B = perm[X + 1] + Y, BA = perm[B] + Z, BB = perm[B + 1] + Z
    return lr(w, lr(v, lr(u, grad(perm[AA], x, y, z), grad(perm[BA], x - 1, y, z)), lr(u, grad(perm[AB], x, y - 1, z), grad(perm[BB], x - 1, y - 1, z))), lr(v, lr(u, grad(perm[AA + 1], x, y, z - 1), grad(perm[BA + 1], x - 1, y, z - 1)), lr(u, grad(perm[AB + 1], x, y - 1, z - 1), grad(perm[BB + 1], x - 1, y - 1, z - 1))))
  }

  /* ───────── renderer / lights ───────── */
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.setClearColor(0x000000, 0)
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.0
  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  {
    const es = new THREE.Scene()
    es.add(new THREE.Mesh(new THREE.SphereGeometry(10, 64, 32), new THREE.ShaderMaterial({
      side: THREE.BackSide,
      vertexShader: `varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec3 vP;void main(){vec3 d=normalize(vP);float y=d.y;float a=atan(d.x,d.z);
   vec3 c=mix(vec3(1.,.72,.88),vec3(.66,.84,1.),smoothstep(-.1,.55,y));
   c=mix(c,vec3(.78,.68,1.),smoothstep(.1,-.7,y));
   c+=vec3(1.)*smoothstep(.05,0.,abs(y-.12))*1.6;
   c+=vec3(.9,.8,1.)*smoothstep(.04,0.,abs(y+.32))*.8;
   c+=vec3(.08)*sin(a*3.);
   c*=mix(.35,1.,smoothstep(-1.,-.4,y));
   gl_FragColor=vec4(c*1.15,1.);}`,
    })))
    const pan = (x, y, z, w, h) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 4, 4.2) })); m.position.set(x, y, z); m.lookAt(0, 0, 0); es.add(m) }
    pan(-5, 4, 5, 3, 5); pan(6, 1, -3, 2, 6); pan(0, 7, 0, 6, 2)
    scene.environment = pmrem.fromScene(es, 0.02).texture; scene.environmentIntensity = 1.0
  }
  const W = () => canvas.clientWidth || innerWidth, H = () => canvas.clientHeight || innerHeight
  const camera = new THREE.PerspectiveCamera(30, W() / H(), 0.05, 80)
  const key = new THREE.DirectionalLight('#fff5fb', 1.0); key.position.set(-4, 3.5, 2.5); scene.add(key)
  const rim = new THREE.DirectionalLight('#dfe9ff', 1.2); rim.position.set(4, 2.5, -4); scene.add(rim)
  const hemi = new THREE.HemisphereLight('#ffe3f4', '#d8e6ff', 0.35); scene.add(hemi)
  // Sculpture light for the white bust: one high side key that casts real shadows (nose, brows, lips, hair),
  // so the face reads on a white surface. It only exists while the head is on screen.
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap
  const bustKey = new THREE.DirectionalLight('#fffaf4', 2.6); bustKey.position.set(-2.4, 2.6, 2.2); scene.add(bustKey)
  bustKey.castShadow = true; bustKey.shadow.mapSize.set(2048, 2048); bustKey.shadow.bias = -.0004; bustKey.shadow.normalBias = .015; bustKey.shadow.radius = 11; bustKey.shadow.blurSamples = 20
  bustKey.shadow.intensity = .78 // shadows never go fully dark
  Object.assign(bustKey.shadow.camera, { left: -1.6, right: 1.6, top: 1.6, bottom: -1.6, near: .5, far: 8 })

  /* ───────── head ───────── */
  const headGroup = new THREE.Group(); scene.add(headGroup)
  let headMesh
  const headMat = new THREE.MeshPhysicalMaterial({ color: '#f4f2ff', metalness: 1, roughness: .06, iridescence: .85, iridescenceIOR: 1.6, iridescenceThicknessRange: [200, 750] })
  const BUST = { on: false, hit: null }
  const PRE = []
  // The model's own frame (scale, centre), so the brain can be placed in its skull in model units.
  const MODEL = { s: 1.148, c: new THREE.Vector3(-.02, -.02, -.025) }

  // Living bust: head + neck bend on the GPU (see prototype for notes). NECK is in the model's own units.
  const NECK = { y0: -.38, y1: -.06, pivot: new THREE.Vector3(0, -.24, .03) }
  const BEND = { yaw: { value: 0 }, pitch: { value: 0 }, roll: { value: 0 }, breath: { value: 0 }, y0: { value: NECK.y0 }, y1: { value: NECK.y1 }, pivot: { value: NECK.pivot } }
  function addBend(mat, extra?, fade = false) {
    mat.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, { uYaw: BEND.yaw, uPitch: BEND.pitch, uRoll: BEND.roll, uBreath: BEND.breath, uY0: BEND.y0, uY1: BEND.y1, uPivot: BEND.pivot })
      sh.vertexShader = `uniform float uYaw,uPitch,uRoll,uBreath,uY0,uY1;uniform vec3 uPivot;
mat3 bendRot(float w){float a=uYaw*w,b=uPitch*w,c=uRoll*w;
  mat3 ry=mat3(cos(a),0.,-sin(a), 0.,1.,0., sin(a),0.,cos(a));
  mat3 rx=mat3(1.,0.,0., 0.,cos(b),sin(b), 0.,-sin(b),cos(b));
  mat3 rz=mat3(cos(c),sin(c),0., -sin(c),cos(c),0., 0.,0.,1.);
  return ry*rx*rz;}
float bendW(){return smoothstep(uY0,uY1,position.y);}
` + sh.vertexShader
        .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n objectNormal=bendRot(bendW())*objectNormal;')
        .replace('#include <begin_vertex>', `#include <begin_vertex>
 float bw=bendW();
 transformed=bendRot(bw)*(transformed-uPivot)+uPivot;
 float chest=(1.-bw)*smoothstep(-1.,-.45,position.y);
 transformed.z+=uBreath*.014*chest*step(0.,position.z); transformed.y+=uBreath*.006*chest;`)
      extra && extra(sh)
      if (fade) addFade(sh)
    }
    mat.customProgramCacheKey = () => 'bend' + (extra ? '+shade' : '') + (fade ? '+fade' : '')
  }
  // Head → brain reveal: a glowing scan line runs down the head; above it the head turns to glass (only its rim stays),
  // so the brain inside shows through. uYr = model-space y range of the bust (min, max, span).
  const FADE = { uScan: { value: 0 }, uHAlpha: { value: 1 }, uYr: { value: new THREE.Vector3(-1, 1, 2) } }
  function addFade(sh) {
    Object.assign(sh.uniforms, FADE)
    sh.vertexShader = 'varying float vFadeY;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vFadeY=position.y;')
    sh.fragmentShader = 'uniform float uScan,uHAlpha;uniform vec3 uYr;varying float vFadeY;\n' + sh.fragmentShader.replace('#include <opaque_fragment>', `{
 float sy=mix(uYr.y+uYr.z*.04,uYr.x-uYr.z*.04,uScan), w=uYr.z*.04;
 float rev=smoothstep(sy-w,sy+w,vFadeY);                       // 1 above the scan line: glass
 float fr=pow(1.-abs(dot(normalize(vNormal),normalize(vViewPosition))),2.2);
 vec3 glass=mix(vec3(.95,.92,1.),vec3(.6,.48,.96),fr);
 outgoingLight=mix(outgoingLight,glass*1.08,rev*.75);
 float a=mix(1.,.05+.6*fr,rev);
 float band=exp(-pow((vFadeY-sy)/(uYr.z*.01),2.))*step(.002,uScan)*step(uScan,.998);
 outgoingLight+=vec3(.82,.66,1.)*band*1.3;
 diffuseColor.a=max(a,band*.9)*uHAlpha; }
#include <opaque_fragment>`)
  }
  const LIVE = { yaw: 0, pitch: 0, roll: 0 }
  const HW = { w: 1, yaw: 0 }
  const GLASS = .75 // how much the head's own motion still drives things (1 on the bust, 0 once we are in the brain)
  function animateBust(t) {
    const hov = S.hh
    const ty = sm.x * .55 + Math.sin(t * .43) * .04 + Math.sin(t * .17) * .03
    const tp = -sm.y * .28 + Math.sin(t * .61) * .02 - hov * .06
    const tr = hov * .16 + Math.sin(t * .37) * .025
    LIVE.yaw += (ty - LIVE.yaw) * .07; LIVE.pitch += (tp - LIVE.pitch) * .07; LIVE.roll += (tr - LIVE.roll) * .06
    BEND.yaw.value = LIVE.yaw * HW.w; BEND.pitch.value = LIVE.pitch * HW.w; BEND.roll.value = LIVE.roll * HW.w
    BEND.breath.value = Math.sin(t * 1.25)
  }
  // An untextured bust stays plain white: same finish as the textured one, no colour.
  function whiteMaterial() {
    // soft matte white (like plaster): little gloss and less ambient fill, so shadows aren't washed out
    const m = new THREE.MeshPhysicalMaterial({ color: '#ffffff', metalness: 0, roughness: .62, clearcoat: .08, clearcoatRoughness: .5, specularIntensity: .35, envMapIntensity: .32 })
    // own reference to the environment: with only scene.environment, three ignores envMapIntensity and lights the bust at full strength
    m.envMap = scene.environment; m.transparent = true
    addBend(m, softHairShadows, true); return m
  }
  // Full shadow strength on the face (so it reads), much lighter everywhere else, so the hair isn't covered in dark patches.
  // Face ellipse in model units: centre (x, y), radius (x, y).
  const SHADE = { face: new THREE.Vector4(-.02, .27, .29, .42), elsewhere: .2 }
  // Pastel tint that follows the page background: blush at the top left, lilac in the middle, periwinkle at the bottom right.
  // Eyes: the mesh's eye shapes are very shallow, so each eye socket gets a soft, broad shade (from the mesh's own
  // broad hollowness, only inside two small eye ellipses). Centres / radii in model units, and strength.
  const EYES = { l: new THREE.Vector4(-.165, .385, .12, .075), r: new THREE.Vector4(.135, .385, .12, .075), strength: .5 }
  const TINT = [new THREE.Color('#f6dcec'), new THREE.Color('#e7dcf8'), new THREE.Color('#d9e2fb')]
  function softHairShadows(sh) {
    Object.assign(sh.uniforms, { uEyeL: { value: EYES.l }, uEyeR: { value: EYES.r }, uEyeS: { value: EYES.strength }, uShadeF: { value: SHADE.face }, uShadeO: { value: SHADE.elsewhere }, uTintA: { value: TINT[0] }, uTintB: { value: TINT[1] }, uTintC: { value: TINT[2] } })
    // off the face, light with the smoothed normals (aSoftN) so the hair shades in soft, flowing gradients
    sh.vertexShader = 'attribute vec3 aSoftN;attribute float aHollow;uniform vec4 uShadeF;varying vec3 vPO,vNO;varying float vHollow;\n' + sh.vertexShader
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
 { vec2 q=(position.xy-uShadeF.xy)/uShadeF.zw; float fw=(1.-smoothstep(.7,1.,length(q)))*smoothstep(.1,.45,normal.z);
   float keep=max(fw,.35);                                   // hair keeps 35% of its real shape, so locks stay defined
   keep=dot(aSoftN,objectNormal)<.3?1.:keep;                 // never let smoothing flip a thin fold (dark slivers)
   objectNormal=normalize(mix(aSoftN,objectNormal,keep)); }`)
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n vPO=position; vNO=normal; vHollow=aHollow;')
    const dirShadow = 'getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] )'
    const chunk = THREE.ShaderChunk.lights_fragment_begin
    if (!chunk.includes(dirShadow)) return // three changed its shadow code: keep the plain shadows
    sh.fragmentShader = 'uniform vec4 uShadeF,uEyeL,uEyeR;uniform float uShadeO,uEyeS;uniform vec3 uTintA,uTintB,uTintC;varying vec3 vPO,vNO;varying float vHollow;\n' + sh.fragmentShader
      .replace('#include <opaque_fragment>', `{ float el=1.-smoothstep(.55,1.,length((vPO.xy-uEyeL.xy)/uEyeL.zw)), er=1.-smoothstep(.55,1.,length((vPO.xy-uEyeR.xy)/uEyeR.zw));
 outgoingLight*=1.-clamp(vHollow,0.,1.)*uEyeS*max(el,er)*step(.0,vPO.z); }
#include <opaque_fragment>`)

      .replace('#include <map_fragment>', `#include <map_fragment>
 { float g=clamp(.5-.5*vPO.y+.22*vPO.x,0.,1.); diffuseColor.rgb*=g<.5?mix(uTintA,uTintB,g*2.):mix(uTintB,uTintC,g*2.-1.); }`)
      .replace('#include <lights_fragment_begin>',
      `float shadeW; { vec2 q=(vPO.xy-uShadeF.xy)/uShadeF.zw; shadeW=mix(uShadeO,1.,(1.-smoothstep(.7,1.,length(q)))*smoothstep(.1,.45,normalize(vNO).z)); }\n`
      + chunk.replace(dirShadow, `mix( 1.0, ${dirShadow}, shadeW )`))
  }
  // The shadow pass must bend the head the same way the visible mesh does, or the shadows slide off the face.
  function bendDepth() { const d = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); addBend(d); return d }
  // Smoothed copy of the normals, for lighting only (the shape is untouched): averages each normal with its
  // neighbours many times, so small folds in the hair stop breaking the light into harsh patches.
  function addSoftNormals(g) {
    const nrm = g.attributes.normal, idx = g.index ? g.index.array : null, n = nrm.count
    let a = new Float32Array(nrm.array)
    if (idx) for (let it = 0; it < 4; it++) {
      const b = new Float32Array(a)
      for (let i = 0; i < idx.length; i += 3) for (let k = 0; k < 3; k++) {
        const p = idx[i + k], q = idx[i + (k + 1) % 3]
        b[p * 3] += a[q * 3]; b[p * 3 + 1] += a[q * 3 + 1]; b[p * 3 + 2] += a[q * 3 + 2]
        b[q * 3] += a[p * 3]; b[q * 3 + 1] += a[p * 3 + 1]; b[q * 3 + 2] += a[p * 3 + 2]
      }
      for (let v = 0; v < n; v++) { const l = Math.hypot(b[v * 3], b[v * 3 + 1], b[v * 3 + 2]) || 1; b[v * 3] /= l; b[v * 3 + 1] /= l; b[v * 3 + 2] /= l }
      a = b
    }
    g.setAttribute('aSoftN', new THREE.BufferAttribute(a, 3))
  }
  // Broad hollowness per vertex (umbrella Laplacian along the normal, heavily smoothed, minus the head's overall
  // roundness), 0..1. Only used inside the eye ellipses.
  function addHollow(g) {
    const pos = g.attributes.position, nrm = g.attributes.normal, idx = g.index ? g.index.array : null, n = pos.count
    if (!idx) { g.setAttribute('aHollow', new THREE.BufferAttribute(new Float32Array(n), 1)); return }
    const sum = new Float32Array(n * 3), cnt = new Float32Array(n); let el = 0
    for (let i = 0; i < idx.length; i += 3) for (let k = 0; k < 3; k++) {
      const a = idx[i + k], b = idx[i + (k + 1) % 3]
      sum[a * 3] += pos.getX(b); sum[a * 3 + 1] += pos.getY(b); sum[a * 3 + 2] += pos.getZ(b); cnt[a]++
      sum[b * 3] += pos.getX(a); sum[b * 3 + 1] += pos.getY(a); sum[b * 3 + 2] += pos.getZ(a); cnt[b]++
      el += Math.hypot(pos.getX(a) - pos.getX(b), pos.getY(a) - pos.getY(b), pos.getZ(a) - pos.getZ(b))
    }
    el /= idx.length
    let c = new Float32Array(n)
    for (let v = 0; v < n; v++) c[v] = ((sum[v * 3] / cnt[v] - pos.getX(v)) * nrm.getX(v) + (sum[v * 3 + 1] / cnt[v] - pos.getY(v)) * nrm.getY(v) + (sum[v * 3 + 2] / cnt[v] - pos.getZ(v)) * nrm.getZ(v)) / el
    const smooth = (c, times) => {
      for (let it = 0; it < times; it++) {
        const s2 = new Float32Array(n), k2 = new Float32Array(n)
        for (let i = 0; i < idx.length; i += 3) for (let k = 0; k < 3; k++) { const a = idx[i + k], b = idx[i + (k + 1) % 3]; s2[a] += c[b]; k2[a]++; s2[b] += c[a]; k2[b]++ }
        const nc = new Float32Array(n); for (let v = 0; v < n; v++) nc[v] = .5 * c[v] + .5 * s2[v] / k2[v]; c = nc
      }
      return c
    }
    const broad = smooth(c, 12), base = smooth(c, 60)
    let mx = 0; const E = [EYES.l, EYES.r]
    for (let v = 0; v < n; v++) {
      c[v] = broad[v] - base[v]
      for (const e of E) { const qx = (pos.getX(v) - e.x) / e.z, qy = (pos.getY(v) - e.y) / e.w; if (qx * qx + qy * qy < 1 && pos.getZ(v) > 0) mx = Math.max(mx, c[v]) }
    }
    for (let v = 0; v < n; v++) c[v] = Math.max(0, c[v] / (mx || 1))
    g.setAttribute('aHollow', new THREE.BufferAttribute(c, 1))
  }
  function setupMe(root) {
    const box = new THREE.Box3().setFromObject(root), c = new THREE.Vector3(), sz = new THREE.Vector3(); box.getCenter(c); box.getSize(sz)
    const s = 2.25 / sz.y; MODEL.s = s; MODEL.c.copy(c); FADE.uYr.value.set(box.min.y, box.max.y, sz.y); placeBrain()
    root.position.sub(c.clone().multiplyScalar(s)); root.scale.setScalar(s)
    const pre = []
    root.traverse(o => {
      if (!o.isMesh) return; o.frustumCulled = false
      if (!o.geometry.attributes.normal) { let g = o.geometry; g = mergeVertices(g, 1e-5); g.computeVertexNormals(); o.geometry = g }
      o.renderOrder = 3; pre.push(o)
      if (!o.material.map) { addSoftNormals(o.geometry); if (o.geometry.attributes._hollow) o.geometry.setAttribute('aHollow', o.geometry.attributes._hollow); else addHollow(o.geometry); o.material = whiteMaterial(); o.castShadow = o.receiveShadow = true; o.customDepthMaterial = bendDepth(); return }
      o.material = [].concat(o.material).map(m => {
        const n = new THREE.MeshPhysicalMaterial({ map: m.map, color: '#ffffff', metalness: 0, roughness: .62, clearcoat: .18, clearcoatRoughness: .45, sheen: .25, sheenColor: new THREE.Color('#ffe4ee'), sheenRoughness: .6, specularIntensity: .4, envMapIntensity: 1.0 })
        if (n.map) { n.map.anisotropy = 8; n.map.colorSpace = THREE.SRGBColorSpace }
        n.transparent = true; addBend(n, undefined, true); return n
      })
      if (o.material.length === 1) o.material = o.material[0]
    })
    // Depth pre-pass: while the head is glass, only its nearest surface is drawn (no hair layers showing through each other).
    const preMat = new THREE.MeshBasicMaterial({ colorWrite: false, transparent: true, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 2 }); addBend(preMat) // transparent: drawn after the brain, in render order
    for (const o of pre) { const m = new THREE.Mesh(o.geometry, preMat); m.renderOrder = 2; m.frustumCulled = false; m.position.copy(o.position); m.quaternion.copy(o.quaternion); m.scale.copy(o.scale); o.parent.add(m); PRE.push(m) }
    headMesh = root; headGroup.add(root)
    const hb = new THREE.Box3().setFromObject(root), hs = hb.getSize(new THREE.Vector3()), ct = hb.getCenter(new THREE.Vector3())
    BUST.hit = new THREE.Mesh(new THREE.BoxGeometry(hs.x * .8, hs.y, hs.z), new THREE.MeshBasicMaterial({ visible: false }))
    BUST.hit.position.copy(ct); headGroup.add(BUST.hit); BUST.on = true
  }
  function chromeFallback() {
    // If the model fails to load: a liquid-chrome egg-head so the flow still works.
    const g = new THREE.SphereGeometry(.8, 96, 64); g.scale(.85, 1.1, .95)
    headMesh = new THREE.Mesh(g, headMat); headGroup.add(headMesh)
  }

  /* ───────── brain (procedural) ───────── */
  // The brain lives inside the skull: it hangs from the neck pivot, so it moves with the head while the head is
  // on screen, and the camera flies into it. SKULL is the cranium in model units: centre + brain scale.
  const SKULL = { c: new THREE.Vector3(0, .6, .01), k: .38 }
  const neckPivot = new THREE.Group(), brainOffset = new THREE.Group(), brainRoot = new THREE.Group()
  headGroup.add(neckPivot); neckPivot.add(brainOffset); brainOffset.add(brainRoot)
  neckPivot.rotation.order = 'YXZ'
  const TB = new THREE.Vector3() // camera target once inside: the brain's centre in the world
  function placeBrain() {
    const toWorld = v => v.clone().sub(MODEL.c).multiplyScalar(MODEL.s)
    const pin = toWorld(SKULL.c), pw = toWorld(NECK.pivot), k = SKULL.k * MODEL.s
    neckPivot.position.copy(pw); brainOffset.position.copy(pin).sub(pw); brainRoot.scale.setScalar(k)
    TB.copy(brainCenter).multiplyScalar(k).add(pin); BK.k = k
  }
  const BK = { k: .46 }
  const lift = new Array(N).fill(0), selA = new Array(N).fill(0)
  const BU = { uLift: { value: lift }, uSel: { value: selA }, uTint: { value: opts.tints.map(t => new THREE.Color(t)) }, uDim: { value: 0 }, uBase: { value: .38 }, uGlow: { value: 0 } }
  const brainMat = new THREE.MeshPhysicalMaterial({ vertexColors: true, metalness: .12, roughness: .2, clearcoat: 1, clearcoatRoughness: .06, iridescence: 1, iridescenceIOR: 1.4, iridescenceThicknessRange: [150, 620], transparent: true, opacity: .72, depthWrite: true })
  brainMat.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, BU)
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>
    attribute float aRegion; uniform float uLift[${N}]; uniform float uSel[${N}]; uniform vec3 uTint[${N}]; varying float vLift; varying float vSel; varying vec3 vTint;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
    int rr=int(aRegion+.5); vLift=uLift[rr]; vSel=uSel[rr]; vTint=uTint[rr]; transformed+=objectNormal*vLift*.022;`)
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
    uniform float uDim,uBase,uGlow; varying float vLift; varying float vSel; varying vec3 vTint;`)
      .replace('#include <color_fragment>', `#include <color_fragment>
    float lum=dot(diffuseColor.rgb,vec3(.3,.59,.11));
    float tw=clamp(uBase+vLift*.6+vSel*.5,0.,.8);
    diffuseColor.rgb=mix(diffuseColor.rgb,vTint*(.5+.6*lum),tw);
    float off=uDim*(1.-vSel);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.85,.93)*(.4+.6*lum),off*.8);`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
    totalEmissiveRadiance+=vTint*vTint*vLift*.06+vTint*uGlow*.3;`)
  }
  const C_GYR = new THREE.Color('#fff4fb'), C_SUL = new THREE.Color('#8e7fc4'), C_CB = new THREE.Color('#f4f0ff'), C_ST = new THREE.Color('#fbefff')
  const tmpC = new THREE.Color()

  function cerebrumPoint(x, y, z) {
    let X = x * .78, Y = y * .68
    const Z = z
    X *= 1 - .12 * Math.max(0, z) - .1 * Math.max(0, -z); Y *= 1 - .08 * Math.max(0, z)
    if (Y < -.2) Y = -.2 + (Y + .2) * .5
    const ax = Math.abs(x)
    const tm = ss(.45, .85, ax) * ss(.15, -.35, y) * ss(-.6, -.1, z) * ss(.62, .3, z); Y -= .06 * tm; X += Math.sign(x) * .03 * tm
    const sd = x > 0 ? 0 : 31.7
    let qx = x * 2.0 + sd, qy = y * 2.3, qz = z * 1.8
    const wx = pn(qx * .9 + 11, qy * .9, qz * .9), wy = pn(qx * .9, qy * .9 + 23, qz * .9), wz = pn(qx * .9, qy * .9, qz * .9 + 37)
    qx += wx * .8; qy += wy * .8; qz += wz * .8
    const nn = pn(qx, qy, qz) + .22 * pn(qx * 2.3 + 7, qy * 2.3, qz * 2.3)
    const band = Math.abs(Math.sin(nn * 10.0 + pn(qx * .5 + 3, qy * .5, qz * .5) * 2.2))
    const g = Math.pow(band, .45)
    let d = (g - 1) * .04 + pn(qx * 14, qy * 14, qz * 14) * .0025
    const fis = Math.exp(-(X * X) / .0018) * ss(-.45, 0, Y); d -= .3 * fis; d -= .05 * Math.exp(-(X * X) / .02) * ss(-.3, .2, Y)
    const ys = -.08 + (Z - .4) * -.38, syl = Math.exp(-((Y - ys) ** 2) / .0012) * ss(.45, .7, ax) * ss(-.5, -.3, Z) * ss(.62, .42, Z); d -= .12 * syl
    const zc = .12 - .25 * Y, cen = Math.exp(-((Z - zc) ** 2) / .0009) * ss(-.05, .25, Y); d -= .05 * cen
    const zo = -.6 + .1 * Y, po = Math.exp(-((Z - zo) ** 2) / .0008) * ss(-.1, .3, Y); d -= .035 * po
    const len = Math.hypot(X, Y, Z)
    const cav = Math.max(0, g * (1 - fis * .9) * (1 - syl * .85) * (1 - cen * .6) * (1 - po * .5))
    let reg; const temporal = Y < ys && Z > -.55 && Z < .55 && ax > .3 && Y < .05
    if (Z < zo) reg = 3; else if (temporal) reg = 2; else if (Z > zc) reg = 0; else reg = 1
    return { X: X + X / len * d, Y: Y + Y / len * d, Z: Z + Z / len * d, cav, reg, q: [qx, qy, qz] }
  }
  function buildCerebrum(detail, full) {
    let g = new THREE.IcosahedronGeometry(1, detail); g.deleteAttribute('normal'); g.deleteAttribute('uv'); g = mergeVertices(g)
    const P = g.attributes.position, n = P.count, reg = new Float32Array(n), col = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) {
      const o = cerebrumPoint(P.getX(i), P.getY(i), P.getZ(i)); P.setXYZ(i, o.X, o.Y, o.Z); reg[i] = o.reg
      if (full) {
        const [qx, qy, qz] = o.q
        tmpC.copy(C_SUL).lerp(C_GYR, Math.pow(o.cav, 1.6))
        tmpC.multiplyScalar(1 + pn(qx * 9, qy * 9, qz * 9) * .08)
        col.set([tmpC.r, tmpC.g, tmpC.b], i * 3)
      }
    }
    g.setAttribute('aRegion', new THREE.BufferAttribute(reg, 1)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals(); return g
  }
  function buildCerebellum(detail) {
    let g = new THREE.IcosahedronGeometry(1, detail); g.deleteAttribute('normal'); g.deleteAttribute('uv'); g = mergeVertices(g)
    const P = g.attributes.position, n = P.count, reg = new Float32Array(n).fill(4), col = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) {
      const x = P.getX(i), y = P.getY(i), z = P.getZ(i)
      let X = x * .6
      const Y = y * .27, Z = z * .34
      X *= 1 + .08 * Math.cos(x * Math.PI)
      const t = Y + .12 * Z * Z + .06 * X * X + .012 * pn(x * 3, y * 3, z * 3)
      const s = Math.sin(t * 150), f = Math.pow(s * .5 + .5, .6)
      let d = (f - 1) * .014; const verm = Math.exp(-(X * X) / .0018); d -= verm * .045
      const len = Math.hypot(X, Y, Z); P.setXYZ(i, X + X / len * d, Y + Y / len * d - .4, Z + Z / len * d - .6)
      tmpC.copy(C_SUL).lerp(C_CB, Math.pow(f * (1 - verm * .6), .8)); col.set([tmpC.r, tmpC.g, tmpC.b], i * 3)
    }
    g.setAttribute('aRegion', new THREE.BufferAttribute(reg, 1)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals(); return g
  }
  function buildStem() {
    const pr = [[.0, .02], [.12, 0], [.16, -.1], [.155, -.2], [.115, -.3], [.1, -.45], [.085, -.62], [0, -.64]].map(p => new THREE.Vector2(p[0], p[1]))
    const g = new THREE.LatheGeometry(pr, 48); g.scale(1.05, .72, 1.05); g.rotateX(.3); g.translate(0, -.5, -.24)
    const n = g.attributes.position.count, reg = new Float32Array(n).fill(4), col = new Float32Array(n * 3)
    for (let i = 0; i < n; i++) { const v = .9 + .1 * pn(g.attributes.position.getX(i) * 14, g.attributes.position.getY(i) * 14, 1); tmpC.copy(C_ST).multiplyScalar(v); col.set([tmpC.r, tmpC.g, tmpC.b], i * 3) }
    g.setAttribute('aRegion', new THREE.BufferAttribute(reg, 1)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals(); return g
  }
  const weak = (navigator.hardwareConcurrency || 8) <= 4 || Math.min(screen.width, screen.height) < 600
  const brainGroup = new THREE.Group(); brainRoot.add(brainGroup)
  brainGroup.add(new THREE.Mesh(buildCerebrum(weak ? 90 : 150, true), brainMat), new THREE.Mesh(buildCerebellum(weak ? 50 : 80), brainMat), new THREE.Mesh(buildStem(), brainMat))
  const proxyMat = new THREE.MeshBasicMaterial()
  const proxies = [new THREE.Mesh(buildCerebrum(36, false), proxyMat), new THREE.Mesh(buildCerebellum(24), proxyMat), new THREE.Mesh(buildStem(), proxyMat)]
  proxies.forEach(p => { p.visible = false; brainGroup.add(p) })
  const anchors = Array.from({ length: N }, () => new THREE.Vector3()), cnt = new Array(N).fill(0)
  {
    const P = proxies[0].geometry.attributes.position, R = proxies[0].geometry.attributes.aRegion
    for (let i = 0; i < P.count; i++) { const x = P.getX(i); if (x < .42) continue; const r = R.getX(i); anchors[r].x += x; anchors[r].y += P.getY(i); anchors[r].z += P.getZ(i); cnt[r]++ }
    for (let r = 0; r < 4; r++) { anchors[r].divideScalar(Math.max(1, cnt[r])); anchors[r].x += .12 }
    anchors[4].set(.5, -.45, -.66)
  }
  const brainCenter = new THREE.Vector3(0, -.08, 0)
  brainGroup.traverse(o => { if (o.isMesh) o.renderOrder = 0 })
  placeBrain()

  // Neural sparks: points on the cortex that fire in waves, in each part's colour; the hovered / chosen part lights up.
  const synMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uTime: { value: 0 }, uPR: { value: renderer.getPixelRatio() }, uOp: { value: 0 }, uLift: BU.uLift, uSel: BU.uSel, uTint: BU.uTint, uDim: BU.uDim },
    vertexShader: `attribute float aR,aS;uniform float uTime,uPR,uOp,uDim;uniform float uLift[${N}];uniform float uSel[${N}];uniform vec3 uTint[${N}];
  varying vec3 vC;varying float vA;
  void main(){int r=int(aR+.5);vec4 mv=modelViewMatrix*vec4(position,1.);
   float wave=pow(.5+.5*sin(dot(position,vec3(3.1,2.3,1.7))*2.2-uTime*2.4+aS*6.283),10.);
   float hl=uLift[r]*.9+uSel[r];
   vA=uOp*(.3+.7*wave)*mix(1.,.15+.85*uSel[r],uDim)*(1.+hl*.6);
   vC=mix(uTint[r],vec3(1.),.25*wave);
   gl_PointSize=(2.+6.*wave+4.*hl)*uPR*clamp(2.4/-mv.z,.4,3.);gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `varying vec3 vC;varying float vA;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.05,d);
  if(a*vA<.01)discard;gl_FragColor=vec4(mix(vC,vec3(1.),smoothstep(.2,0.,d)*.7),a*vA);}`,
  })
  {
    const P = proxies[0].geometry.attributes.position, R = proxies[0].geometry.attributes.aRegion
    const n = weak ? 700 : 1400, pos = new Float32Array(n * 3), reg = new Float32Array(n), sd = new Float32Array(n)
    for (let i = 0; i < n; i++) {
      const j = Math.floor(Math.random() * P.count); const x = P.getX(j), y = P.getY(j), z = P.getZ(j), l = Math.hypot(x, y, z) || 1
      pos.set([x + x / l * .02, y + y / l * .02, z + z / l * .02], i * 3); reg[i] = R.getX(j); sd[i] = Math.random()
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aR', new THREE.BufferAttribute(reg, 1)); g.setAttribute('aS', new THREE.BufferAttribute(sd, 1))
    const pts = new THREE.Points(g, synMat); pts.renderOrder = 1; pts.frustumCulled = false; brainGroup.add(pts)
  }

  // sparkles
  const spkMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { uTime: { value: 0 }, uPR: { value: renderer.getPixelRatio() } },
    vertexShader: `attribute float aS;uniform float uTime,uPR;varying float vS;varying float vA;
  void main(){vS=aS;vA=.55+.45*sin(uTime*(1.2+aS*2.)+aS*40.);vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=(14.+aS*22.)*vA*uPR*(6./-mv.z);gl_Position=projectionMatrix*mv;}`,
    fragmentShader: `varying float vS;varying float vA;void main(){vec2 p=gl_PointCoord-.5;
  float a=max(0.,1.-abs(p.x)*2.)*max(0.,1.-abs(p.y)*22.),b=max(0.,1.-abs(p.y)*2.)*max(0.,1.-abs(p.x)*22.);
  float s=max(a,b)+smoothstep(.12,0.,length(p));if(s<.02)discard;
  vec3 c=mix(vec3(1.),vec3(.66,.55,1.),step(.5,fract(vS*7.)));gl_FragColor=vec4(c,clamp(s,0.,1.)*vA);}`,
  })
  {
    const n = 46, p = new Float32Array(n * 3), a = new Float32Array(n)
    for (let i = 0; i < n; i++) { p[i * 3] = (Math.random() - .5) * 9; p[i * 3 + 1] = (Math.random() - .5) * 5.5; p[i * 3 + 2] = (Math.random() - .5) * 4 - 1; a[i] = Math.random() }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aS', new THREE.BufferAttribute(a, 1)); scene.add(new THREE.Points(g, spkMat))
  }

  /* ───────── camera ───────── */
  const personZ = () => 6.6 * Math.max(1, .95 / (W() / H())), headLook = new THREE.Vector3(0, .05, 0)
  const OFF = new THREE.Vector3(4.6, 1.0, .6)
  const thetaCam = Math.atan2(OFF.x, OFF.z), phiCam = Math.asin(OFF.y / OFF.length())
  const rotFor = i => { const a = anchors[i]; let p = thetaCam - Math.atan2(a.x, a.z); while (p > Math.PI) p -= 2 * Math.PI; while (p < -Math.PI) p += 2 * Math.PI; return p }

  /* ───────── state ───────── */
  // 360° spin: drag sideways to turn the head (and the brain in it) all the way round; it keeps turning a little after release.
  const DRAG = { yaw: 0, vel: 0, down: false, x0: 0, last: 0, dragged: false }
  const wrapPi = a => a - 2 * Math.PI * Math.round(a / (2 * Math.PI))
  // Fold the spin into rot and aim at the nearest equal angle, so a tween never unwinds several turns.
  function rotTo(target, dur, ease = 'glide', delay = 0) {
    S.rot += DRAG.yaw; DRAG.yaw = 0; DRAG.vel = 0
    tween('rot', S.rot + wrapPi(target - S.rot), dur, ease, delay)
  }
  function go(m) {
    if (m === S.mode) return
    if (m === 'person') { tween('h', 0, .6); rotTo(0, 1.4); tween('t', 0, 3.2, 'soft', S.h > 0 ? .4 : 0); S.sel = -1 }
    if (m === 'brain') { tween('h', 0, .8); if (S.mode === 'panel') rotTo(0, 1.1); if (S.t < 1) tween('t', 1, 3.6, 'soft'); S.sel = -1 }
    if (m === 'panel') { open(S.sel < 0 ? 0 : S.sel); return }
    S.mode = m; emit()
  }
  function open(i) {
    const ready = S.t >= .999; S.sel = i; S.mode = 'panel'; S.hover = -1
    if (!ready) tween('t', 1, 3.6, 'soft')
    const d = ready ? 0 : 3.3
    rotTo(rotFor(i), 1.2, 'glide', d); tween('h', 1, 1.2, 'glide', d, emit)
    emit()
  }

  const mouse = new THREE.Vector2(), sm = new THREE.Vector2(), ray = new THREE.Raycaster()
  let moved = false, lastPick = 0, externalHover = -1
  const onMove = e => { const r = canvas.getBoundingClientRect(); mouse.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); moved = true }
  const onDown = e => { if (S.mode === 'panel') return; DRAG.down = true; DRAG.dragged = false; DRAG.x0 = DRAG.last = e.clientX; DRAG.vel = 0 }
  const onDrag = e => {
    if (!DRAG.down) return
    const dx = e.clientX - DRAG.last; DRAG.last = e.clientX
    if (Math.abs(e.clientX - DRAG.x0) > 6) { DRAG.dragged = true; canvas.style.cursor = 'grabbing' }
    if (DRAG.dragged) { const v = dx * 6 / Math.max(600, W()); DRAG.yaw += v; DRAG.vel = v }
  }
  const onUp = () => { DRAG.down = false }
  const onClick = e => {
    if (DRAG.dragged) { DRAG.dragged = false; return } // that was a spin, not a click
    onMove(e); pick() // taps have no hover: test what is under the finger first
    if (S.mode === 'person' && S.headHover) go('brain')
    else if (S.mode !== 'person' && S.t > .98 && S.hover >= 0) open(S.hover)
  }
  addEventListener('pointermove', onMove)
  canvas.addEventListener('click', onClick)
  canvas.addEventListener('pointerdown', onDown); addEventListener('pointermove', onDrag); addEventListener('pointerup', onUp); addEventListener('pointercancel', onUp)
  function pick() {
    ray.setFromCamera(mouse, camera)
    const hh = S.mode === 'person' && headMesh && ray.intersectObject(BUST.hit || headMesh, true).length ? 1 : 0
    let hov = S.hover
    if (externalHover >= 0) hov = externalHover
    else if (S.mode !== 'person' && S.t > .95) { const h = ray.intersectObjects(proxies)[0]; hov = h ? Math.round(h.object.geometry.attributes.aRegion.getX(h.face.a)) : -1 }
    else hov = -1
    canvas.style.cursor = (hh || hov >= 0) ? 'pointer' : 'default'
    if (hh !== S.headHover || hov !== S.hover) { S.headHover = hh; S.hover = hov; emit() }
  }

  /* ───────── loop ───────── */
  const clock = new THREE.Clock(), tmp = new THREE.Vector3(), tgt = new THREE.Vector3()
  let raf = 0, lastEmitT = -1
  function frame(now) {
    raf = requestAnimationFrame(frame); const time = clock.getElapsedTime(); runTweens(now)
    sm.lerp(mouse, .05); if (moved && now - lastPick > 50) { pick(); lastPick = now; moved = false }
    const t = S.t, h = S.h
    // One continuous move: push in to the forehead, then orbit round to the side of the brain while the head turns to glass.
    {
      const aspK = Math.max(1, .85 / (W() / H()))
      tgt.lerpVectors(headLook, TB, ss(0, .45, t))
      const d1 = BK.k * OFF.length() * aspK * (1.22 + .3 * h) // a bit wider than the brain alone, so the glass head frames it
      const dist = d1 + (personZ() - d1) * (1 - ss(0, .7, t)) - .7 * Math.exp(-(((t - .55) / .16) ** 2))
      const o = ss(.4, 1, t), th = thetaCam * o, ph = .01 + (phiCam - .01) * o
      camera.position.set(Math.sin(th) * Math.cos(ph), Math.sin(ph), Math.cos(th) * Math.cos(ph)).multiplyScalar(dist).add(tgt)
      camera.position.x += sm.x * .15 * (1 - t); camera.position.y += sm.y * (.08 * (1 - t) + .1 * BK.k * t)
      camera.lookAt(tgt)
    }
    camera.setViewOffset(W(), H(), h * W() * PANEL_SHIFT, 0, W(), H())
    dip.style.opacity = '0'
    HW.w = 1 - ss(.35, .9, t)
    // in the brain the head stays as a faint glass outline (GLASS = how much of the glass is left), fainter still behind a panel
    const scan = ss(.08, .48, t), ghost = (1 - ss(.55, .86, t) * (1 - GLASS)) * (1 - .45 * h)
    FADE.uScan.value = scan; FADE.uHAlpha.value = ghost
    if (headMesh) headMesh.visible = ghost > .001; for (const m of PRE) m.visible = scan > 0
    brainRoot.visible = t > .1
    brainMat.opacity = .72 * ss(.14, .4, t); synMat.uniforms.uOp.value = ss(.3, .7, t)
    BU.uGlow.value = Math.sin(Math.PI * ss(.15, .85, t)) * .8
    { const hm = 1 - ss(.2, .7, t) // 1 while the bust is shown, 0 for the brain
      bustKey.intensity = 2.4 * hm; bustKey.castShadow = hm > .02
      key.intensity = 1.0 - .75 * hm; rim.intensity = 1.2 - .65 * hm; hemi.intensity = .35 - .2 * hm } // dim the fill lights on the bust so its shadows keep depth
    if (BUST.on) { animateBust(time); HW.yaw += (sm.x * .12 * HW.w - HW.yaw) * .05; headGroup.rotation.x += (-sm.y * .04 * HW.w - headGroup.rotation.x) * .05 }
    else { HW.yaw += (sm.x * .35 * HW.w - HW.yaw) * .06; headGroup.rotation.x += (-sm.y * .12 * HW.w - headGroup.rotation.x) * .06 }
    headGroup.position.y = Math.sin(time * 1.1) * .012 * HW.w
    neckPivot.rotation.set(BEND.pitch.value, BEND.yaw.value, BEND.roll.value)
    S.hh += ((S.headHover ? 1 : 0) - S.hh) * .1; headMat.emissive.setScalar(S.hh * .025)
    if (headMesh && !headMesh.isMesh) headMesh.traverse(o => { if (o.isMesh) for (const m of [].concat(o.material)) m.emissive && m.emissive.setScalar(S.hh * .04) })
    // the brain's turn is applied to the whole head (brain + glass), so they turn as one; the brain sits on the head's axis
    if (!DRAG.down) { DRAG.yaw += DRAG.vel; DRAG.vel *= .95 }
    headGroup.rotation.y = HW.yaw + DRAG.yaw + S.rot + (Math.sin(time * .2) * .1 * (1 - h) + sm.x * .06) * (1 - HW.w); brainGroup.rotation.y = 0; brainGroup.rotation.x = -sm.y * .04 * (1 - HW.w)
    BU.uDim.value = h
    for (let i = 0; i < N; i++) { const tl = i === S.hover ? 1 : 0; lift[i] += (tl - lift[i]) * .12; selA[i] += ((i === S.sel ? h : 0) - selA[i]) * .12 }
    spkMat.uniforms.uTime.value = time; synMat.uniforms.uTime.value = time
    renderer.render(scene, camera)
    // tell React when the transition crosses the "brain fully visible" point (for labels)
    const tq = Math.round(t * 20) * 100 + Math.round(h * 20); if (tq !== lastEmitT) { lastEmitT = tq; emit() }
    opts.onFrame?.()
  }
  const onResize = () => { camera.aspect = W() / H(); camera.updateProjectionMatrix(); renderer.setSize(W(), H(), false) }
  addEventListener('resize', onResize)
  onResize()

  /* ───────── load ───────── */
  const mgr = new THREE.LoadingManager()
  mgr.onProgress = (_u, l, t) => opts.onProgress?.(l / t)
  // the head is Draco-compressed (16 MB → 0.9 MB); the decoder lives in public/draco/
  const draco = new DRACOLoader(mgr).setDecoderPath(`${import.meta.env.BASE_URL}draco/`).setDecoderConfig({ type: 'wasm' })
  new GLTFLoader(mgr).setDRACOLoader(draco).load(
    opts.modelUrl,
    g => { setupMe(g.scene); opts.onReady?.() },
    e => { if (e.total) opts.onProgress?.(e.loaded / e.total) },
    () => { chromeFallback(); opts.onReady?.() },
  )
  raf = requestAnimationFrame(frame)
  if (import.meta.env.DEV) (window as any).__mind = { S, SKULL, placeBrain, tweens, camera, brainRoot, brainMat, TB, BK, MODEL, THREE }
  void RoundedBoxGeometry; void mergeGeometries

  return {
    go,
    open,
    setHover: i => { externalHover = i; S.hover = i; emit() },
    anchor: i => {
      if (S.t < .5 || i < 0) return null
      tmp.copy(anchors[i]); brainGroup.localToWorld(tmp); const p = tmp.project(camera)
      const r = canvas.getBoundingClientRect()
      return [(p.x * .5 + .5) * r.width + r.left, (-p.y * .5 + .5) * r.height + r.top]
    },
    /** Screen position of the brain's centre (labels pick their side from it), or null while the brain is hidden. */
    center: () => {
      if (S.t < .5) return null
      tmp.copy(brainCenter); brainGroup.localToWorld(tmp); const p = tmp.project(camera)
      const r = canvas.getBoundingClientRect()
      return [(p.x * .5 + .5) * r.width + r.left, (-p.y * .5 + .5) * r.height + r.top]
    },
    state: () => ({ mode: S.mode, sel: S.sel, hover: S.hover, t: S.t, h: S.h, headHover: !!S.headHover }),
    dispose: () => {
      cancelAnimationFrame(raf)
      removeEventListener('pointermove', onMove); removeEventListener('pointermove', onDrag); removeEventListener('pointerup', onUp); removeEventListener('pointercancel', onUp); canvas.removeEventListener('pointerdown', onDown); removeEventListener('resize', onResize); canvas.removeEventListener('click', onClick)
      // free the GPU memory too, so going back and forth between pages doesn't pile it up
      scene.traverse(o => {
        o.geometry?.dispose()
        for (const m of [].concat(o.material || [])) { for (const v of Object.values(m)) if (v?.isTexture) v.dispose(); m.dispose() }
      })
      scene.environment?.dispose(); draco.dispose()
      renderer.dispose(); pmrem.dispose()
    },
  }
}
