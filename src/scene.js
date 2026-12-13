import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

import certImage from '../assets/cpts.webp'; // inlined, so WebGL can use it when the page is opened from disk

const BG = 0x06090b;
const RED = new THREE.Color(1.5, 0.12, 0.08);
const LIME = new THREE.Color(0.5, 1.35, 0.2);
const END_Z = -61;
const FACE = 1.55;   // distance from the aisle centre to the rack doors
const RACK = { w: 0.8, h: 2.25, d: 1.1 };

// Seeded, so the hall looks the same on every visit
let seed = 7;
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

function canvas(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

// One 42U cabinet front: colour, height (bump) and emissive maps drawn together
function cabinet() {
  const W = 512, H = 1440, U = 33;
  const make = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return [c, c.getContext('2d')]; };
  const [cc, g] = make(), [bc, b] = make(), [ec, e] = make();
  g.fillStyle = '#07090a'; g.fillRect(0, 0, W, H);
  b.fillStyle = '#000'; b.fillRect(0, 0, W, H);
  e.fillStyle = '#000'; e.fillRect(0, 0, W, H);
  const rect = (x, y, w, h, col, z) => { g.fillStyle = col; g.fillRect(x, y, w, h); b.fillStyle = `rgb(${z},${z},${z})`; b.fillRect(x, y, w, h); };
  const led = (x, y, col, s = 4) => { g.fillStyle = col; g.fillRect(x, y, s, s); e.fillStyle = col; e.fillRect(x, y, s, s); };
  const L = 34, R = W - 34, IW = R - L;
  // mounting rails with square holes
  for (const x of [8, W - 28]) { rect(x, 0, 20, H, '#34393c', 70); for (let y = 6; y < H; y += 11) rect(x + 7, y, 6, 6, '#050607', 0); }
  const metal = ['#23282b', '#2c3235', '#191d1f', '#3b4144', '#15181a'];
  let y = 10;
  while (y < H - 2 * U) {
    const k = rnd(), tone = metal[Math.floor(rnd() * metal.length)];
    let u = 1;
    if (k < 0.24) { // 2U storage: rows of drive caddies
      u = 2; const h = U * 2 - 3; rect(L, y, IW, h, tone, 120);
      const n = 12, cw = (IW - 44) / n;
      for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) {
        const x = L + 22 + i * cw, yy = y + 4 + j * 29;
        rect(x, yy, cw - 3, 26, '#0d0f10', 150); rect(x + 3, yy + 4, cw - 15, 18, '#2a2f31', 190);
        for (let q = 0; q < 4; q++) rect(x + 5, yy + 6 + q * 4, cw - 19, 2, '#090a0b', 40);
        led(x + cw - 9, yy + 5, rnd() < 0.93 ? '#2fd873' : '#ffae34', 3);
      }
    } else if (k < 0.5) { // 1U server: vents, handles, label
      rect(L, y, IW, U - 3, tone, 130); rect(L + 4, y + 5, 10, U - 13, '#5a6266', 230); rect(R - 14, y + 5, 10, U - 13, '#5a6266', 230);
      for (let x = L + 26; x < R - 150; x += 6) for (let yy = y + 6; yy < y + U - 8; yy += 6) rect(x + ((yy / 6) % 2) * 3, yy, 3, 3, '#040505', 10);
      rect(R - 138, y + 7, 62, U - 17, '#0c0e0f', 160); rect(R - 68, y + 10, 26, 8, '#8d979b', 135);
      led(R - 32, y + 8, '#3aa0ff'); led(R - 32, y + 18, '#2fd873');
    } else if (k < 0.66) { // switch: 48 ports, link lights, patch leads
      rect(L, y, IW, U - 3, '#1b2023', 130);
      for (let i = 0; i < 24; i++) for (let j = 0; j < 2; j++) {
        const x = L + 18 + i * 15 + Math.floor(i / 6) * 5; rect(x, y + 4 + j * 13, 12, 9, '#030404', 20);
        if (rnd() < 0.72) led(x + 1, y + 3 + j * 13, rnd() < 0.8 ? '#3df07e' : '#ffb13d', 3);
      }
      const hue = ['#2b5f9e', '#8f9699', '#b58a1d', '#2b5f9e'][Math.floor(rnd() * 4)];
      for (let i = 0; i < 15; i++) { // cords sag into the row below
        const x = L + 22 + Math.floor(rnd() * 24) * 15.5, x2 = rnd() < 0.5 ? L - 4 : R + 4;
        for (const [ctx, c, w] of [[g, '#050606', 6], [g, hue, 4], [b, '#eee', 4]]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x, y + 14); ctx.bezierCurveTo(x, y + 60 + rnd() * 20, x2, y + 34, x2, y + 74); ctx.stroke(); }
      }
      y += U; rect(L, y, IW, 4, '#22272a', 90);
    } else if (k < 0.8) { // 4U chassis
      u = 4; const h = U * 4 - 3; rect(L, y, IW, h, tone, 130);
      for (let yy = y + 12; yy < y + h - 12; yy += 8) for (let x = L + 28; x < R - 130; x += 9) rect(x + ((yy / 8) % 2) * 4, yy, 5, 5, '#040505', 8);
      rect(R - 116, y + 12, 92, h - 24, '#101314', 170); rect(R - 106, y + 24, 72, 24, '#0b2a33', 150);
      e.fillStyle = '#123f4c'; e.fillRect(R - 106, y + 24, 72, 24); e.fillStyle = '#7fd6ee'; e.fillRect(R - 100, y + 30, 44, 3); e.fillRect(R - 100, y + 38, 30, 3);
      led(R - 100, y + 62, '#2fd873', 5); led(R - 86, y + 62, '#3aa0ff', 5);
    } else { // blanking plate
      u = 1 + Math.floor(rnd() * 2); rect(L, y, IW, U * u - 3, '#101315', 110); rect(L + 10, y + 10, 5, 5, '#4a5154', 60); rect(R - 15, y + 10, 5, 5, '#4a5154', 60);
    }
    y += U * u;
  }
  // shade from the frame, and floor-level falloff
  let s = g.createLinearGradient(0, 0, 0, H); s.addColorStop(0, '#000c'); s.addColorStop(0.07, '#0000'); s.addColorStop(0.75, '#0000'); s.addColorStop(1, '#000b');
  g.fillStyle = s; g.fillRect(0, 0, W, H);
  const tex = (c, srgb) => { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  return { map: tex(cc, true), bump: tex(bc, false), emissive: tex(ec, true) };
}

// Raised-floor tiles: 4 x 4 panels, a few perforated for cold air
function floorMaps() {
  const S = 1024, T = S / 4;
  const c = document.createElement('canvas'), k = document.createElement('canvas'); c.width = c.height = k.width = k.height = S;
  const g = c.getContext('2d'), q = k.getContext('2d');
  q.fillStyle = '#555'; q.fillRect(0, 0, S, S);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
    const v = 74 + rnd() * 12; g.fillStyle = `rgb(${v},${v + 4},${v + 6})`; g.fillRect(i * T, j * T, T, T);
    for (let n = 0; n < 900; n++) { const d = rnd(); g.fillStyle = d < 0.5 ? '#0000001f' : '#ffffff14'; g.fillRect(i * T + rnd() * T, j * T + rnd() * T, 1 + rnd() * 3, 1 + rnd() * 2); }
    if ((i * 4 + j) % 5 === 2) for (let x = 24; x < T - 18; x += 13) for (let y = 24; y < T - 18; y += 13) { g.fillStyle = '#0a0c0d'; g.beginPath(); g.arc(i * T + x, j * T + y, 3.6, 0, 7); g.fill(); }
    g.strokeStyle = '#14181a'; g.lineWidth = 5; g.strokeRect(i * T, j * T, T, T);
    g.strokeStyle = '#8d979b55'; g.lineWidth = 1.5; g.strokeRect(i * T + 4, j * T + 4, T - 8, T - 8);
  }
  for (let n = 0; n < 60; n++) { // scuffs
    const x = rnd() * S, y = rnd() * S, a = rnd() * 7, l = 20 + rnd() * 90; const v = rnd() < 0.5 ? '#8a8a8a30' : '#22222240';
    for (const ctx of [g, q]) { ctx.strokeStyle = v; ctx.lineWidth = 1 + rnd() * 5; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); ctx.stroke(); }
  }
  return [c, k].map((cv, i) => { const t = new THREE.CanvasTexture(cv); if (!i) t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(24 / 2.4, 84 / 2.4); t.anisotropy = 16; return t; });
}

const sign = (text) => canvas(512, 128, (g) => {
  g.fillStyle = '#d9dee0'; g.fillRect(0, 0, 512, 128);
  g.fillStyle = '#14181a'; g.fillRect(8, 8, 112, 112);
  g.fillStyle = '#d9dee0'; g.font = '600 64px "Chakra Petch", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('A', 64, 68);
  g.fillStyle = '#14181a'; g.textAlign = 'left'; g.font = '600 72px "Chakra Petch", sans-serif'; g.fillText(text, 142, 68);
});

export function createScene(el, { reduced, onOwned }) {
  const renderer = new THREE.WebGLRenderer({ canvas: el, antialias: false, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(BG);
  scene.fog = new THREE.FogExp2(0x0a1013, 0.026);
  const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 160);

  // Small studio of strip lights: gives painted metal something to reflect
  const studio = new THREE.Scene();
  const put = (w, h, d, x, y, z, v) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: new THREE.Color(v, v * 1.04, v * 1.08), side: THREE.DoubleSide })); m.position.set(x, y, z); studio.add(m); };
  put(20, 10, 20, 0, 0, 0, 0.035);
  for (const x of [-3, 0, 3]) put(0.35, 0.1, 15, x, 4.5, 0, 9);
  put(18, 0.1, 18, 0, -4.5, 0, 0.12);
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(studio, 0.03).texture;
  scene.environmentIntensity = 0.75;
  pm.dispose();

  scene.add(new THREE.HemisphereLight(0xdfeaf0, 0x20262a, 0.35));
  const lamp = (c, i, d, x, y, z) => { const l = new THREE.PointLight(c, i, d, 1.7); l.position.set(x, y, z); scene.add(l); return l; };
  for (const z of [11, 2, -7, -17, -27, -37, -47, -56]) lamp(0xeaf3f7, 17, 15, 0, 3.5, z);

  // --- racks -------------------------------------------------------------
  const racks = [];
  for (let i = -16; i < 72; i++) {
    if ((i + 18) % 18 > 15) continue; // cross aisles
    for (const s of [-1, 1]) for (const row of [0, 1]) {
      racks.push({ s, x: s * (FACE + RACK.d / 2 + row * 3.1), z: -0.6 - i * RACK.w, own: 0, forced: false, jit: rnd() * 0.05, door: rnd() < 0.3, v: Math.floor(rnd() * 6) });
    }
  }
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), ONE = new THREE.Vector3(1, 1, 1), UP = new THREE.Vector3(0, 1, 0);
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const paint = new THREE.MeshStandardMaterial({ color: 0x15191b, roughness: 0.42, metalness: 0.75 });
  const steel = new THREE.MeshStandardMaterial({ color: 0x8b9498, roughness: 0.38, metalness: 0.9 });
  const pickable = [];
  const instanced = (geo, mat, list, place, flip = false) => {
    const m = new THREE.InstancedMesh(geo, mat, list.length);
    list.forEach((r, i) => { place(r); m.setMatrixAt(i, M); });
    m.frustumCulled = false;
    if (flip) m.scale.y = -1; // reflection under the floor
    scene.add(m);
    return m;
  };
  const both = (geo, mat, list, place) => [false, true].map((f) => instanced(geo, mat, list, place, f));
  const unit = new THREE.BoxGeometry(1, 1, 1);
  const solid = (b) => M.compose(V(b[0], b[1], b[2]), Q.identity(), V(b[3], b[4], b[5]));
  const front = (r) => r.x - r.s * RACK.d / 2;
  // cabinet shells: the equipment sits 7 cm behind the frame
  const shell = [];
  for (const r of racks) {
    const f = front(r), cx = r.x + r.s * 0.04;
    shell.push([cx, RACK.h / 2, r.z, RACK.d - 0.08, RACK.h - 0.02, RACK.w - 0.02]);
    for (const e of [-1, 1]) shell.push([f + r.s * 0.04, RACK.h / 2, r.z + e * (RACK.w / 2 - 0.028), 0.1, RACK.h, 0.05]);
    shell.push([f + r.s * 0.04, RACK.h - 0.06, r.z, 0.1, 0.12, RACK.w - 0.01], [f + r.s * 0.04, 0.06, r.z, 0.1, 0.12, RACK.w - 0.01]);
  }
  both(unit, paint, shell, solid);
  const face = new THREE.PlaneGeometry(0.7, 2.02);
  const turn = (r) => Q.setFromAxisAngle(UP, -r.s * Math.PI / 2);
  for (let v = 0; v < 6; v++) {
    const list = racks.filter((r) => r.v === v), t = cabinet();
    const mat = new THREE.MeshStandardMaterial({ map: t.map, bumpMap: t.bump, bumpScale: 2.2, emissiveMap: t.emissive, emissive: 0xffffff, emissiveIntensity: 1.5, roughness: 0.46, metalness: 0.55 });
    const [top] = both(face, mat, list, (r) => M.compose(V(front(r) + r.s * 0.066 - r.s * 0.068, 1.13, r.z), turn(r), ONE));
    top.userData.list = list; pickable.push(top);
  }
  // smoked mesh doors and handles on some cabinets
  const doors = racks.filter((r) => r.door);
  const mesh = new THREE.MeshStandardMaterial({ color: 0x05080a, roughness: 0.22, metalness: 0.6, transparent: true, opacity: 0.62 });
  instanced(face, mesh, doors, (r) => M.compose(V(front(r) - r.s * 0.016, 1.13, r.z), turn(r), V(1.04, 1.02, 1)));
  instanced(unit, steel, doors, (r) => M.compose(V(front(r) - r.s * 0.035, 1.15, r.z + 0.31), Q.identity(), V(0.025, 0.24, 0.025)));
  // status lamp in each top frame
  const inner = (r) => front(r) - r.s * 0.012;
  const bars = both(new THREE.BoxGeometry(0.014, 0.022, 0.46), new THREE.MeshBasicMaterial({ color: 0xffffff }), racks, (r) => M.makeTranslation(inner(r), RACK.h - 0.06, r.z));
  const col = new THREE.Color();
  const tint = (i) => { col.copy(RED).lerp(LIME, racks[i].own); for (const m of bars) m.setColorAt(i, col); };
  racks.forEach((_, i) => tint(i));

  // blinking activity LEDs
  const pos = [], phase = [];
  for (const r of racks) if (Math.abs(r.x) < 3) for (let k = 0; k < 12; k++) {
    pos.push(front(r) - r.s * 0.02, 0.25 + rnd() * 1.75, r.z - 0.28 + rnd() * 0.56);
    phase.push(rnd());
  }
  const ledGeo = new THREE.BufferGeometry();
  ledGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  ledGeo.setAttribute('phase', new THREE.Float32BufferAttribute(phase, 1));
  const ledMat = new THREE.ShaderMaterial({
    uniforms: { t: { value: 0 }, px: { value: 1 } },
    vertexShader: `attribute float phase; uniform float t, px; varying vec3 c; varying float a;
      void main(){ vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p;
      gl_PointSize=clamp(px*9./-p.z,.8,5.*px); a=step(.35,fract(phase*7.+t*(.4+phase*2.)))*exp(p.z*.05)*.9;
      c=phase<.14?vec3(1.,.6,.18):phase<.72?vec3(.25,1.,.45):vec3(.3,.62,1.); }`,
    fragmentShader: `varying vec3 c; varying float a; void main(){ if(a<.02)discard; gl_FragColor=vec4(c*1.2,a); }`,
    transparent: true, depthWrite: false
  });
  scene.add(new THREE.Points(ledGeo, ledMat));

  // --- hall --------------------------------------------------------------
  const [tiles, scuff] = floorMaps();
  const floorMat = new THREE.MeshStandardMaterial({ map: tiles, roughnessMap: scuff, roughness: 0.85, metalness: 0.15, transparent: true });
  // polished vinyl: mirror shows through more at grazing angles
  floorMat.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `
      float graze = pow(1. - abs(dot(normalize(vViewPosition), normal)), 3.);
      diffuseColor.a = mix(.95, .58, graze);
      #include <opaque_fragment>`);
  };
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(24, 84), floorMat);
  floor.rotation.x = -Math.PI / 2; floor.position.z = -25;
  scene.add(floor);
  // contact shading along the cabinets and under the desk
  const soft = canvas(64, 64, (g) => { const s = g.createLinearGradient(0, 0, 64, 0); s.addColorStop(0, '#000'); s.addColorStop(0.25, '#000a'); s.addColorStop(1, '#0000'); g.fillStyle = s; g.fillRect(0, 0, 64, 64); });
  for (const s of [-1, 1]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 70.4), new THREE.MeshBasicMaterial({ map: soft, transparent: true, opacity: 0.8, depthWrite: false }));
    m.rotation.set(-Math.PI / 2, 0, s > 0 ? Math.PI : 0); m.position.set(s * (FACE - 0.37), 0.004, -22.4); m.renderOrder = 2; scene.add(m);
  }



  const wall = new THREE.MeshStandardMaterial({ color: 0x4a5256, roughness: 0.92, metalness: 0 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x1b2023, roughness: 0.85, metalness: 0.2 });
  const shellBoxes = [[-9, 2.3, -25, 0.2, 4.6, 84], [9, 2.3, -25, 0.2, 4.6, 84], [0, 2.3, END_Z - 1.6, 18, 4.6, 0.2]];
  both(unit, wall, shellBoxes, solid);
  instanced(unit, dark, [[0, 4.7, -25, 18, 0.2, 84]], solid);
  // ceiling grid, ducts, sprinkler main
  const grid = [];
  for (let z = 14; z > END_Z; z -= 2.4) grid.push([0, 4.57, z, 18, 0.06, 0.05]);
  for (let x = -8.4; x < 9; x += 2.4) grid.push([x, 4.57, -25, 0.05, 0.06, 84]);
  both(unit, paint, grid, solid);
  const pipe = (r, x, y, color, rough) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 76, 20), new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0.5 })); m.rotation.x = Math.PI / 2; m.position.set(x, y, -24); scene.add(m); };
  pipe(0.3, -3.3, 4.15, 0x9aa3a7, 0.4); pipe(0.3, 3.3, 4.15, 0x9aa3a7, 0.4); pipe(0.05, 0.95, 4.25, 0x8c1f18, 0.5); pipe(0.035, -0.95, 4.3, 0x7d868a, 0.4);

  // linear lights over the aisle
  const lights = [], housings = [];
  for (let z = 13.8; z > END_Z + 3; z -= 2.4) for (const x of [-0.62, 0.62]) { lights.push([x, 3.93, z, 0.09, 0.02, 1.7]); housings.push([x, 3.975, z, 0.15, 0.07, 1.78], [x, 4.3, z - 0.6, 0.012, 0.6, 0.012], [x, 4.3, z + 0.6, 0.012, 0.6, 0.012]); }
  both(unit, new THREE.MeshBasicMaterial({ color: new THREE.Color(1.9, 2.05, 2.15) }), lights, solid);
  both(unit, dark, housings, solid);

  // ladder trays over each inner row, with cable bundles and a yellow fibre duct
  const trays = [], LEN = 72, MID = -22.5;
  for (const s of [-1, 1]) {
    for (const dx of [-0.24, 0.24]) trays.push([s * 2.15 + dx, 2.82, MID, 0.025, 0.1, LEN]);
    for (let z = 13; z > -58; z -= 0.4) trays.push([s * 2.15, 2.78, z, 0.48, 0.02, 0.035]);
    for (let z = 12; z > -58; z -= 4.8) for (const dx of [-0.26, 0.26]) trays.push([s * 2.15 + dx, 3.7, z, 0.014, 1.8, 0.014]);
  }
  both(unit, steel, trays, solid);
  const yellow = new THREE.MeshStandardMaterial({ color: 0xd79a12, roughness: 0.5, metalness: 0 });
  const duct = [];
  for (const s of [-1, 1]) { duct.push([s * 1.66, 2.72, MID, 0.16, 0.015, LEN]); for (const dx of [-0.08, 0.08]) duct.push([s * 1.66 + dx, 2.77, MID, 0.012, 0.11, LEN]); }
  for (let z = 12.4; z > -57; z -= 4.8) for (const s of [-1, 1]) duct.push([s * 1.66, 2.5, z, 0.12, 0.45, 0.1]);
  both(unit, yellow, duct, solid);
  const cords = [0x20476f, 0x20476f, 0x6f777a, 0x17191a, 0x6f777a].map((color) => new THREE.MeshStandardMaterial({ color, roughness: 0.65 }));
  for (const s of [-1, 1]) for (let k = 0; k < 11; k++) {
    const pts = []; for (let z = 13.5; z > -58.5; z -= 2) pts.push(V(s * 2.15 - 0.2 + (k % 6) * 0.075 + (rnd() - 0.5) * 0.035, 2.81 + Math.floor(k / 6) * 0.034 + rnd() * 0.012, z));
    scene.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 110, 0.017, 6), cords[k % 5]));
  }
  for (const r of racks) if (Math.abs(r.x) < 3 && rnd() < 0.55) for (let k = 0; k < 3; k++) {
    const z = r.z - 0.2 + k * 0.07 + rnd() * 0.04, x = r.s * (1.95 + k * 0.05);
    const c = new THREE.CatmullRomCurve3([V(x, 2.82, z - 0.25), V(x, 2.86, z - 0.08), V(x - r.s * 0.03, 2.6, z + rnd() * 0.06), V(x, RACK.h, z)]);
    scene.add(new THREE.Mesh(new THREE.TubeGeometry(c, 12, 0.013, 5), cords[(k + r.v) % 5]));
  }

  const plastic = new THREE.MeshStandardMaterial({ color: 0x0d0f10, roughness: 0.6, metalness: 0, envMapIntensity: 0.6 });

  // --- end of the hall: the domain controller cage -------------------------
  const end = new THREE.Group();
  const block = (w, h, d, x, y, z, m) => { const b = new THREE.Mesh(unit, m); b.scale.set(w, h, d); b.position.set(x, y, z); end.add(b); return b; };
  const coreGlow = new THREE.MeshBasicMaterial({ color: RED.clone() });
  const dcFront = cabinet();
  const dcMat = new THREE.MeshStandardMaterial({ map: dcFront.map, bumpMap: dcFront.bump, bumpScale: 2, emissiveMap: dcFront.emissive, emissive: 0xffffff, emissiveIntensity: 1.6, roughness: 0.45, metalness: 0.55 });
  for (let i = -2; i <= 2; i++) {
    block(0.98, 2.4, 1.1, i, 1.2, 0, paint);
    const p = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 2.15), dcMat); p.position.set(i, 1.2, 0.556); end.add(p);
    block(0.02, 2.15, 0.02, i + 0.45, 1.2, 0.565, coreGlow);
  }
  for (let x = -2.7; x <= 2.71; x += 1.35) block(0.05, 3, 0.05, x, 1.5, 1.35, steel);
  for (const y of [0.05, 1.05, 3]) block(5.45, 0.04, 0.04, 0, y, 1.35, steel);
  const status = (state, c) => canvas(1024, 320, (g) => {
    g.fillStyle = '#080c0e'; g.fillRect(0, 0, 1024, 320);
    g.fillStyle = c; g.fillRect(40, 40, 16, 240);
    g.font = '600 150px "Chakra Petch", sans-serif'; g.fillText('DC01', 90, 178);
    g.font = '500 44px "IBM Plex Mono", monospace'; g.fillStyle = '#cfd9dc'; g.fillText('lab.local', 92, 262); g.fillStyle = c; g.fillText(state, 560, 262);
  });
  const boards = [status('not owned', '#ff5238'), status('Domain Admin', '#b9ff4a')];
  const board = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1), new THREE.MeshBasicMaterial({ map: boards[0], color: new THREE.Color(1.1, 1.1, 1.1) }));
  board.position.set(0, 3.55, 0.2); block(3.3, 1.1, 0.08, 0, 3.55, 0.14, plastic); end.add(board);
  end.position.z = END_Z + 1;
  scene.add(end);
  for (const o of [end]) { const m = o.clone(); m.scale.y = -1; scene.add(m); }

  // --- attack path: one lit fibre that runs through the trays --------------
  const near = (s, z) => racks.filter((r) => r.s === s && Math.abs(r.x) < 3).reduce((a, b) => (Math.abs(b.z - z) < Math.abs(a.z - z) ? b : a));
  const hops = [['WEB01', near(-1, -5)], ['FS01', near(1, -14)], ['SQL01', near(-1, -23)], ['ADM-WS', near(1, -33)], ['CA01', near(-1, -44)]];
  const way = [V(-1.45, RACK.h - 0.03, 9.4), V(-1.45, 2.87, 9.4), V(-1.45, 2.87, 2)];
  let sideNow = -1;
  for (const [, r] of hops) {
    const x = r.s * 1.45;
    if (r.s !== sideNow) { way.push(V(sideNow * 1.45, 2.87, r.z + 3), V(x, 2.87, r.z + 3)); sideNow = r.s; }
    way.push(V(x, 2.87, r.z + 0.1), V(x, RACK.h - 0.03, r.z + 0.1), V(x, RACK.h - 0.03, r.z - 0.1), V(x, 2.87, r.z - 0.1));
  }
  way.push(V(-1.45, 2.87, -54), V(0, 2.87, -56), V(0, 2.45, END_Z + 1.6));
  const path = new THREE.CatmullRomCurve3(way, false, 'catmullrom', 0.06);
  path.arcLengthDivisions = 1500;
  const SEG = 1100;
  const wire = (rad, color) => { const m = new THREE.Mesh(new THREE.TubeGeometry(path, SEG, rad, 6), new THREE.MeshBasicMaterial({ color })); m.frustumCulled = false; scene.add(m); return m; };
  wire(0.006, new THREE.Color(0.5, 0.07, 0.05));
  const live = wire(0.011, LIME.clone());
  const packet = new THREE.Mesh(new THREE.SphereGeometry(0.028, 12, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color(2, 2.4, 1.7) }));
  scene.add(packet);
  for (const [name, r] of hops) { // aisle blade signs
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.13, 0.012), [plastic, plastic, plastic, plastic, new THREE.MeshStandardMaterial({ map: sign(name), roughness: 0.6 }), plastic]);
    b.position.set(r.s * 1.27, 2.36, r.z + 0.4); scene.add(b);
  }

  // --- certificate screen: lowered from the ceiling for its section ---------
  const CW = 2.7, CH = CW * 1406 / 1988, CZ = -53;
  const certTex = new THREE.TextureLoader().load(certImage, () => { dirty = true; });
  certTex.colorSpace = THREE.SRGBColorSpace; certTex.anisotropy = 16;
  const panel = new THREE.Group();
  const bar = (w, h, d, x, y, z, m) => { const b = new THREE.Mesh(unit, m); b.scale.set(w, h, d); b.position.set(x, y, z); panel.add(b); };
  const certMesh = new THREE.Mesh(new THREE.PlaneGeometry(CW, CH), new THREE.MeshBasicMaterial({ map: certTex, color: new THREE.Color(1.12, 1.12, 1.12) }));
  certMesh.position.z = 0.045; panel.add(certMesh);
  bar(CW + 0.05, CH + 0.05, 0.07, 0, 0, 0, plastic);
  for (const s of [-1, 1]) {
    bar(0.045, CH + 0.14, 0.11, s * (CW / 2 + 0.045), 0, 0, steel);
    bar(CW + 0.135, 0.045, 0.11, 0, s * (CH / 2 + 0.045), 0, steel);
    bar(0.022, 3.4, 0.022, s * 0.95, CH / 2 + 1.75, 0, steel);
    bar(0.12, 0.07, 0.13, s * 0.95, CH / 2 + 0.09, 0, plastic);
  }
  panel.position.z = CZ; scene.add(panel);
  const panelMirror = panel.clone(); panelMirror.scale.y = -1; scene.add(panelMirror);
  const certLight = lamp(0x9a5cff, 0, 8, 0, 1.6, CZ + 1.3);

  // dust in the light
  const dp = new Float32Array(1500).map((_, i) => (i % 3 === 0 ? (rnd() - 0.5) * 8 : i % 3 === 1 ? rnd() * 4 : 12 - rnd() * 70));
  const dustGeo = new THREE.BufferGeometry(); dustGeo.setAttribute('position', new THREE.BufferAttribute(dp, 3));
  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: 0x9fc4ba, size: 0.008, transparent: true, opacity: 0.35, depthWrite: false }));
  dust.material.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <logdepthbuf_vertex>', 'gl_PointSize = min(gl_PointSize, 3.0);\n#include <logdepthbuf_vertex>'); };
  scene.add(dust);

  // --- camera route: [beat, position, target] -----------------------------
  const route = [
    [0, V(0.1, 1.5, 10.35), V(0, 1.05, 0)],
    [1, V(-0.95, 1.4, 0.4), V(1.5, 1.2, -3.2)],
    [2, V(0.15, 1.5, -6.2), V(0, 1.5, -26)],
    [3, V(-0.75, 1.5, -12.6), V(1.5, 1.32, -15.6)],
    [4, V(-0.3, 3.35, -22), V(0.1, 1.1, -33)],
    [5, V(-0.3, 1.55, CZ + 3.4), V(0, 1.72, CZ)],
    [6, V(1.1, 1.15, -55), V(0, 2.35, END_Z)]
  ];
  const look = V(0, 0, 0), eye = V(0, 0, 0);
  const aim = (b) => {
    let i = 1; while (i < route.length - 1 && b > route[i][0]) i++;
    const [b0, p0, l0] = route[i - 1], [b1, p1, l1] = route[i];
    const k = THREE.MathUtils.smoothstep(b, b0, b1);
    eye.lerpVectors(p0, p1, k); look.lerpVectors(l0, l1, k);
  };

  // --- post, sizing, loop --------------------------------------------------
  const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 }));
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.28, 0.5, 0.9);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  let want = 0, now = 0, clock = 0, last = 0, paused = false, owned = -1, dirty = true;
  const ptr = { x: 0, y: 0, sx: 0, sy: 0 };
  let quality = 1, slow = 0, seen = 0;
  const size = () => {
    const w = el.clientWidth, h = el.clientHeight, pr = Math.min(devicePixelRatio || 1, w < 820 ? 1.5 : 1.6) * quality;
    renderer.setPixelRatio(pr); renderer.setSize(w, h, false);
    composer.setPixelRatio(pr); composer.setSize(w, h);
    bloom.resolution.set(w / 2, h / 2);
    ledMat.uniforms.px.value = pr;
    camera.aspect = w / h; camera.fov = w < h ? 64 : 52;
    // keep the vanishing point clear of the text: right on desktop, up on phones
    if (w > 820) camera.setViewOffset(w, h, -w * 0.19, 0, w, h);
    else camera.setViewOffset(w, h, 0, h * 0.2, w, h);
    camera.updateProjectionMatrix();
    // stand far enough back for the whole certificate to fit
    const focal = h / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
    route.find((k) => k[0] === 5)[1].z = CZ + Math.max((CW + 0.14) * focal / ((w > 820 ? 0.52 : 0.92) * w), CH * focal / ((w > 820 ? 0.74 : 0.4) * h));
    dirty = true;
  };

  const update = (dt) => {
    now = reduced ? want : THREE.MathUtils.damp(now, want, 4.5, dt);
    if (Math.abs(now - want) < 0.0004) now = want;
    ptr.sx = THREE.MathUtils.damp(ptr.sx, ptr.x, 4, dt); ptr.sy = THREE.MathUtils.damp(ptr.sy, ptr.y, 4, dt);
    aim(now);
    camera.position.copy(eye).add(V(ptr.sx * 0.16, -ptr.sy * 0.08 + Math.sin(clock * 0.5) * 0.012, 0));
    camera.lookAt(look.x + ptr.sx * 0.5, look.y - ptr.sy * 0.25, look.z);

    // the compromise front follows the scroll
    const prog = THREE.MathUtils.clamp(0.03 + now * 0.2, 0, 1);
    const n = Math.floor(prog * SEG);
    live.geometry.setDrawRange(0, n * 36);
    path.getPointAt(reduced ? prog : (clock * 0.07) % 1 * prog, packet.position);
    let count = 0, moved = false;
    racks.forEach((r, i) => {
      const goal = r.forced || prog - r.jit > (13.5 - r.z) / 74 ? 1 : 0;
      count += goal;
      if (r.own !== goal) {
        r.own = reduced || paused ? goal : THREE.MathUtils.damp(r.own, goal, 6, dt);
        if (Math.abs(r.own - goal) < 0.01) r.own = goal;
        tint(i); moved = true;
      }
    });
    if (moved) for (const m of bars) m.instanceColor.needsUpdate = true;
    if (count !== owned) onOwned(owned = count, racks.length);
    const c = THREE.MathUtils.smoothstep(prog, 0.93, 1);
    coreGlow.color.copy(RED).lerp(LIME, c);
    const down = THREE.MathUtils.smoothstep(now, 4.25, 4.85) * (1 - THREE.MathUtils.smoothstep(now, 5.15, 5.6));
    panel.position.y = 1.72 + (1 - down) * 3.9; panelMirror.position.y = -panel.position.y;
    panel.visible = panelMirror.visible = down > 0.001;
    certLight.intensity = down * 7;
    const b = boards[c > 0.5 ? 1 : 0];
    if (board.material.map !== b) board.material.map = b;
    ledMat.uniforms.t.value = clock;

    dust.position.y = Math.sin(clock * 0.12) * 0.25;

  };

  const frame = (ms) => {
    requestAnimationFrame(frame);
    if (document.hidden) { last = ms; return; }
    const dt = Math.min((ms - last) / 1000, 0.1); last = ms;
    const still = reduced || paused;
    if (!still) clock += dt;
    if (still && !dirty && now === want) return;
    // drop resolution on machines that cannot keep up
    if (!still && ++seen > 20) {
      slow = dt > 0.03 ? slow + 1 : Math.max(0, slow - 2);
      if (slow > 40 && quality > 0.55) { quality -= 0.15; slow = 0; size(); }
    }
    update(dt);
    composer.render();
    dirty = false;
  };

  size();
  addEventListener('resize', size);
  document.fonts?.ready.then(() => { dirty = true; });
  requestAnimationFrame(frame);

  const ray = new THREE.Raycaster();
  return {
    setBeat(b) { want = b; dirty = true; },
    jump() { now = want; },
    setPointer(x, y) { ptr.x = x; ptr.y = y; },
    setPaused(p) { paused = p; dirty = true; },
    overCert(x, y) {
      if (!panel.visible) return false;
      ray.setFromCamera(new THREE.Vector2(x, y), camera);
      return ray.intersectObject(certMesh, false).length > 0;
    },
    hit(x, y) {
      if (this.overCert(x, y)) return 'cert';
      ray.setFromCamera(new THREE.Vector2(x, y), camera);
      const h = ray.intersectObjects(pickable, false)[0];
      if (h) { h.object.userData.list[h.instanceId].forced = true; dirty = true; }
    }
  };
}
