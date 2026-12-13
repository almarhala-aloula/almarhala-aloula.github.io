/* =========================================================
   الفيلا الحجازية التفاعلية — three.js
   أنماط (تقليدي/انتقالي/معاصر) + ألوان الواجهة والخشب + الوقت
   دوران / تجوّل / جيروسكوب الجوال / مشاركة مع العائلة
   ========================================================= */
import * as THREE from 'three';
import { OrbitControls } from './vendor/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from './vendor/jsm/environments/RoomEnvironment.js';
import { Sky } from './vendor/jsm/objects/Sky.js';
import { EffectComposer } from './vendor/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from './vendor/jsm/postprocessing/RenderPass.js';
import { GTAOPass } from './vendor/jsm/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from './vendor/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from './vendor/jsm/postprocessing/OutputPass.js';
import { buildPalace, PZ, PAL } from './palace3d.js';

const host = document.getElementById('v3d');
if (host){ // تشغيل كسول: لا يُبنى العرض إلا عند الاقتراب من القسم
  if (/[?&]still/.test(location.search) || /villa=/.test(location.hash)) init();
  else { const io = new IntersectionObserver(es => { if (es[0].isIntersecting){ io.disconnect(); setTimeout(init, 30); } }, { rootMargin: '600px 0px' }); io.observe(host); }
}

function init(){
const AR = () => document.documentElement.lang !== 'en';
const canvas = host.querySelector('canvas');
const STILL = /[?&]still/.test(location.search);
const MOBILE = matchMedia('(max-width:760px)').matches || /Android|iPhone|iPad/i.test(navigator.userAgent);
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: STILL });
let PR = Math.min(devicePixelRatio, MOBILE ? 1.25 : 1.5); renderer.setPixelRatio(PR);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = .35;

const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 2000);
camera.position.set(22, 9, 30);
const controls = new OrbitControls(camera, canvas);
controls.target.set(0, 5, 0);
controls.enableDamping = true; controls.dampingFactor = .07;
controls.minDistance = 12; controls.maxDistance = 75;
controls.maxPolarAngle = Math.PI * .495; controls.minPolarAngle = .25;
controls.autoRotate = true; controls.autoRotateSpeed = .55;
controls.enablePan = false;

/* ---------- textures (canvas) ---------- */
function ctex(w, h, draw, rep){ const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.repeat.set(rep[0], rep[1]); return t; }
const rnd = (a, b) => a + Math.random() * (b - a);
const plasterT = ctex(256, 256, (g, w, h) => { g.fillStyle = '#f4f4f4'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 5000; i++){ const v = 220 + rnd(-22, 22) | 0; g.fillStyle = `rgba(${v},${v},${v},.35)`; g.fillRect(rnd(0, w), rnd(0, h), rnd(1, 3), rnd(1, 3)); } });
const woodT = ctex(256, 256, (g, w, h) => { g.fillStyle = '#d8d8d8'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 70; i++){ g.strokeStyle = `rgba(90,90,90,${rnd(.08, .25)})`; g.lineWidth = rnd(.5, 2.2); g.beginPath(); let x = rnd(0, w); g.moveTo(x, 0); for (let y = 0; y <= h; y += 16){ x += rnd(-1.5, 1.5); g.lineTo(x, y); } g.stroke(); } });
function latticeDraw(g, w, h, open){ // open=true => draw openings bright (emissive)
  g.fillStyle = open ? '#000' : '#e8e8e8'; g.fillRect(0, 0, w, h);
  const s = 16; g.fillStyle = open ? '#ffcf8a' : '#2a2a2a';
  for (let y = 0; y < h; y += s) for (let x = 0; x < w; x += s){
    g.beginPath(); g.moveTo(x + s / 2, y + 3); g.lineTo(x + s - 3, y + s / 2); g.lineTo(x + s / 2, y + s - 3); g.lineTo(x + 3, y + s / 2); g.closePath(); g.fill(); }
  g.fillStyle = open ? '#000' : '#cfcfcf'; g.fillRect(0, 0, w, 6); g.fillRect(0, h - 6, w, 6); g.fillRect(0, 0, 6, h); g.fillRect(w - 6, 0, 6, h);
}
const latT = ctex(128, 128, (g, w, h) => latticeDraw(g, w, h, false));
const latE = ctex(128, 128, (g, w, h) => latticeDraw(g, w, h, true));
const paverT = ctex(256, 256, (g, w, h) => { g.fillStyle = '#bdb3a4'; g.fillRect(0, 0, w, h);
  for (let y = 0; y < h; y += 32) for (let x = (y / 32 % 2) * 32; x < w + 64; x += 64){ const v = 200 + rnd(-14, 14) | 0; g.fillStyle = `rgb(${v},${v - 8},${v - 20})`; g.fillRect(x - 64 + 2, y + 2, 60, 28); } }, [10, 10]);
const grassT = ctex(256, 256, (g, w, h) => { g.fillStyle = '#5d7d3a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++){ g.fillStyle = `hsl(${rnd(80, 105)},${rnd(35, 55)}%,${rnd(22, 40)}%)`; g.fillRect(rnd(0, w), rnd(0, h), 1.5, rnd(2, 5)); } }, [8, 8]);
const asphaltT = ctex(256, 256, (g, w, h) => { g.fillStyle = '#3a3c40'; g.fillRect(0, 0, w, h); for (let i = 0; i < 7000; i++){ const v = rnd(40, 90) | 0; g.fillStyle = `rgb(${v},${v},${v + 3})`; g.fillRect(rnd(0, w), rnd(0, h), 1.4, 1.4); } }, [12, 3]);
const marbleT = ctex(512, 512, (g, w, h) => { g.fillStyle = '#f1ede6'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 40; i++){ g.strokeStyle = `rgba(150,140,125,${rnd(.05, .22)})`; g.lineWidth = rnd(.5, 2); g.beginPath(); let x = rnd(-50, w), y = rnd(0, h); g.moveTo(x, y); for (let k = 0; k < 12; k++){ x += rnd(10, 45); y += rnd(-25, 25); g.lineTo(x, y); } g.stroke(); }
  g.strokeStyle = 'rgba(190,180,165,.5)'; g.lineWidth = 2; for (let x = 0; x <= w; x += 256){ g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); g.beginPath(); g.moveTo(0, x); g.lineTo(w, x); g.stroke(); } }, [4, 4]);
const carpetT = ctex(512, 512, (g, w, h) => { g.fillStyle = '#7a1f24'; g.fillRect(0, 0, w, h); g.strokeStyle = '#d8b26a'; g.lineWidth = 10; g.strokeRect(18, 18, w - 36, h - 36); g.lineWidth = 3; g.strokeRect(44, 44, w - 88, h - 88);
  g.fillStyle = '#1f2d4a'; g.fillRect(60, 60, w - 120, h - 120); g.fillStyle = '#7a1f24';
  for (let y = 80; y < h - 80; y += 40) for (let x = 80; x < w - 80; x += 40){ g.save(); g.translate(x + 20, y + 20); g.rotate(Math.PI / 4); g.fillStyle = (x + y) % 80 ? '#a8423a' : '#d8b26a'; g.fillRect(-8, -8, 16, 16); g.restore(); }
  g.fillStyle = '#d8b26a'; g.beginPath(); g.ellipse(w / 2, h / 2, 90, 130, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = '#7a1f24'; g.beginPath(); g.ellipse(w / 2, h / 2, 70, 105, 0, 0, Math.PI * 2); g.fill(); });
carpetT.wrapS = carpetT.wrapT = THREE.ClampToEdgeWrapping;
const leafT = ctex(64, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = '#2f5a1f'; g.lineWidth = 3; g.beginPath(); g.moveTo(32, 0); g.lineTo(32, h); g.stroke();
  for (let y = 6; y < h; y += 7){ const l = 30 * Math.sin(Math.PI * y / h) + 3; g.strokeStyle = `hsl(${rnd(88, 110)},45%,${rnd(26, 36)}%)`; g.lineWidth = 3; g.beginPath(); g.moveTo(32, y); g.lineTo(32 - l, y + 10); g.moveTo(32, y); g.lineTo(32 + l, y + 10); g.stroke(); } });
leafT.wrapS = leafT.wrapT = THREE.ClampToEdgeWrapping;

/* ---------- materials ---------- */
const M = {
  wall: new THREE.MeshStandardMaterial({ map: plasterT, color: '#f3efe6', roughness: .92 }),
  trim: new THREE.MeshStandardMaterial({ map: plasterT, color: '#ffffff', roughness: .85 }),
  base: new THREE.MeshStandardMaterial({ map: plasterT, color: '#cbbfa8', roughness: .95 }),
  wood: new THREE.MeshStandardMaterial({ map: woodT, color: '#8a5a35', roughness: .62 }),
  lat: new THREE.MeshStandardMaterial({ map: latT, color: '#8a5a35', roughness: .65, emissiveMap: latE, emissive: '#000000' }),
  glass: new THREE.MeshStandardMaterial({ color: '#6f8ea6', roughness: .06, metalness: .35, envMapIntensity: 2.2, emissive: '#000000' }),
  metal: new THREE.MeshStandardMaterial({ color: '#2a2c30', roughness: .45, metalness: .7 }),
  paver: new THREE.MeshStandardMaterial({ map: paverT, roughness: .95 }),
  grass: new THREE.MeshStandardMaterial({ map: grassT, roughness: 1 }),
  asphalt: new THREE.MeshStandardMaterial({ map: asphaltT, roughness: .95 }),
  curb: new THREE.MeshStandardMaterial({ color: '#d9d4cb', roughness: .9 }),
  trunk: new THREE.MeshStandardMaterial({ color: '#7a6248', roughness: 1 }),
  leaf: new THREE.MeshStandardMaterial({ map: leafT, alphaTest: .4, side: THREE.DoubleSide, roughness: .8 }),
  line: new THREE.MeshBasicMaterial({ color: '#e8e3d6' }),
  glassT: new THREE.MeshPhysicalMaterial({ color: '#cfe3ee', roughness: .03, metalness: 0, transmission: .0, transparent: true, opacity: .28, envMapIntensity: 2.5, depthWrite: false }),
  marble: new THREE.MeshStandardMaterial({ map: marbleT, roughness: .12, metalness: .05, envMapIntensity: 1.2 }),
  inwall: new THREE.MeshStandardMaterial({ map: plasterT, color: '#efe6d6', roughness: .9 }),
  ceil: new THREE.MeshStandardMaterial({ map: plasterT, color: '#fbf8f2', roughness: .95 }),
  sofa: new THREE.MeshStandardMaterial({ color: '#6e1d22', roughness: .85 }),
  cushion: new THREE.MeshStandardMaterial({ color: '#8c2a2e', roughness: .9 }),
  gold: new THREE.MeshStandardMaterial({ color: '#c9a25a', roughness: .3, metalness: .9 }),
  carpet: new THREE.MeshStandardMaterial({ map: carpetT, roughness: 1 }),
  glow: new THREE.MeshStandardMaterial({ color: '#fff3d6', emissive: '#ffd08a', emissiveIntensity: 2.2 }),
  pot: new THREE.MeshStandardMaterial({ color: '#d8cbb5', roughness: .7 }),
  plant: new THREE.MeshStandardMaterial({ color: '#3c6b2a', roughness: .9 })
};

function scaleUV(geo, sx, sy){ const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * sx, uv.getY(i) * sy); uv.needsUpdate = true; return geo; }
function box(w, h, d, mat, x, y, z, parent, uv){ const g = new THREE.BoxGeometry(w, h, d); scaleUV(g, uv ? w / uv : Math.max(w, d) / 3, uv ? h / uv : h / 3);
  const m = new THREE.Mesh(g, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m; }

/* ---------- state ---------- */
const S = { model: 'palace', style: 'trad', wall: '#e6d3b0', wood: '#8a5a35', time: 'day' };
try { const h = decodeURIComponent(location.hash); const m = h.match(/villa=([a-z]+),(#?[0-9a-f]{6}),(#?[0-9a-f]{6}),([a-z]+)/i);
  const mm = h.match(/villa=[^,]+,[^,]+,[^,]+,[a-z]+,([a-z]+)/); if (mm) S.model = mm[1];
  if (m){ S.style = m[1]; S.wall = '#' + m[2].replace('#', ''); S.wood = '#' + m[3].replace('#', ''); S.time = m[4]; } } catch (e){}

/* ---------- static site ---------- */
const site = new THREE.Group(); scene.add(site); const hejSite = new THREE.Group(); site.add(hejSite); const nb30 = new THREE.Group(); site.add(nb30);
function ground(){
  const sandT = ctex(256, 256, (g, w, h) => { g.fillStyle = '#d9c8a6'; g.fillRect(0, 0, w, h); for (let i = 0; i < 8000; i++){ const v = rnd(-18, 18) | 0; g.fillStyle = `rgb(${205 + v},${188 + v},${152 + v})`; g.fillRect(rnd(0, w), rnd(0, h), 2, 2); } }, [300, 300]);
  const sand = new THREE.Mesh(new THREE.PlaneGeometry(3000, 3000), new THREE.MeshStandardMaterial({ map: sandT, roughness: 1 })); sand.rotation.x = -Math.PI / 2; sand.position.y = -.02; sand.receiveShadow = true; site.add(sand);
  const g = new THREE.Mesh(scaleUV(new THREE.PlaneGeometry(24, 27), 1.2, 1.35), M.grass); g.rotation.x = -Math.PI / 2; g.position.set(0, .005, 1.5); g.receiveShadow = true; hejSite.add(g);
  // حيّ مجاور: فلل بسيطة بألوان هادئة
  const SITE0 = site;
  const NC = ['#efe7da', '#e7d8bf', '#f2efe8', '#ddd0bb', '#e9e1d2'];
  const nb = (x, z, w, d, h, c) => { const site = Math.abs(x) === 30 && z === 0 ? nb30 : SITE0; const m = new THREE.MeshStandardMaterial({ map: plasterT, color: c, roughness: .95 }); box(w, h, d, m, x, h / 2, z, site, 3); box(w + .3, .9, d + .3, m, x, h + .45, z, site);
    box(w * .4, 3, d * .4, m, x - w * .2, h + 1.5, z - d * .2, site);
    const wm = new THREE.MeshStandardMaterial({ map: plasterT, color: c, roughness: .95 }); for (const sx of [-1, 1]) box(.3, 2.4, d + 9, wm, x + sx * (w / 2 + 4.5), 1.2, z + 2, site); box(w + 9, 2.4, .3, wm, x, 1.2, z + d / 2 + 6.5, site);
    for (let f = 0; f < Math.round(h / 3.4); f++) for (let k = -1; k <= 1; k++) box(1.2, 1.6, .06, M.glass, x + k * w / 3.2, f * 3.4 + 1.6, z + d / 2 + .02, site); };
  let k = 0; for (const x of [-30, 30, -60, 60, -90, 90]) nb(x, 0, 13 + (k % 3), 12, 3.4 * (2 + (k++ % 2)), NC[k % 5]);
  for (const x of [-60, -30, 0, 30, 60]) { const h = 3.4 * (2 + (k % 2)); const g2 = new THREE.Group(); g2.position.set(x, 0, 46); g2.rotation.y = Math.PI; site.add(g2); const m = new THREE.MeshStandardMaterial({ map: plasterT, color: NC[k++ % 5], roughness: .95 }); box(14, h, 12, m, 0, h / 2, 0, g2, 3); box(14.3, .9, 12.3, m, 0, h + .45, 0, g2); for (let f = 0; f < Math.round(h / 3.4); f++) for (let q = -1; q <= 1; q++) box(1.2, 1.6, .06, M.glass, q * 4.4, f * 3.4 + 1.6, 6.02, g2); box(22, 2.4, .3, m, 0, 1.2, 12.5, g2); }
  for (const x of [-30, 30, 0]) { const m = new THREE.MeshStandardMaterial({ map: plasterT, color: NC[k++ % 5], roughness: .95 }); box(14, 6.8, 12, m, x, 3.4, -32, site, 3); box(14.3, .9, 12.3, m, x, 7.25, -32, site); }
  const pv = new THREE.Mesh(scaleUV(new THREE.PlaneGeometry(24, 9), 2.4, .9), M.paver); pv.rotation.x = -Math.PI / 2; pv.position.set(0, .02, 10.5); pv.receiveShadow = true; hejSite.add(pv);
  const pv2 = new THREE.Mesh(scaleUV(new THREE.PlaneGeometry(4, 6), .4, .6), M.paver); pv2.rotation.x = -Math.PI / 2; pv2.position.set(9.6, .021, 3); pv2.receiveShadow = true; hejSite.add(pv2);
  const rd = new THREE.Mesh(new THREE.PlaneGeometry(200, 12), M.asphalt); rd.rotation.x = -Math.PI / 2; rd.position.set(0, .01, 23); rd.receiveShadow = true; site.add(rd);
  box(200, .18, 2.4, M.curb, 0, .09, 16.2, site); box(200, .18, 2.4, M.curb, 0, .09, 29.8, site);
  for (let x = -96; x < 100; x += 6){ const l = new THREE.Mesh(new THREE.PlaneGeometry(3, .18), M.line); l.rotation.x = -Math.PI / 2; l.position.set(x, .02, 23); site.add(l); }
}
ground();
function palm(x, z, s, parent, off){
  const p = new THREE.Group(); p.position.set(x, 0, z + (off || 0)); p.scale.setScalar(s); (parent || site).add(p);
  const tr = new THREE.Mesh(new THREE.CylinderGeometry(.18, .3, 6.5, 8, 6), M.trunk); tr.position.y = 3.25; tr.castShadow = true; p.add(tr);
  for (let i = 0; i < 12; i++){ const geo = new THREE.PlaneGeometry(1.1, 3.6, 1, 8); const pos = geo.attributes.position;
    for (let k = 0; k < pos.count; k++){ const yy = pos.getY(k) + 1.8; pos.setZ(k, -Math.pow(yy / 3.6, 2) * 1.6); pos.setY(k, yy); }
    geo.computeVertexNormals(); const lf = new THREE.Mesh(geo, M.leaf); lf.castShadow = true;
    const piv = new THREE.Group(); piv.position.y = 6.4; piv.rotation.y = i / 12 * Math.PI * 2; piv.add(lf); lf.rotation.x = -.95 + (i % 2) * .35; p.add(piv); }
}
[[-9.5, 12.5, 1], [-6, 14.2, .85], [10.6, 13, .95], [-10.5, -6, 1.05], [10.5, -8, .9]].forEach(a => palm(a[0], a[1], a[2], hejSite));
for (let x = -84; x <= 84; x += 14) if (Math.abs(x) > 24) palm(x, 17.2, .75 + (Math.abs(x) % 3) * .05);
for (let x = -77; x <= 77; x += 14) palm(x, 28.8, .7);

/* ---------- villa (rebuilt on style change) ---------- */
const W = 14, D = 12, FH = 3.4, NF = 3, H = FH * NF;
let villa = null, nightLights = [];
const FACES = {
  front: { w: W, set: g => { g.position.set(0, 0, D / 2); } },
  back:  { w: W, set: g => { g.position.set(0, 0, -D / 2); g.rotation.y = Math.PI; } },
  right: { w: D, set: g => { g.position.set(W / 2, 0, 0); g.rotation.y = Math.PI / 2; } },
  left:  { w: D, set: g => { g.position.set(-W / 2, 0, 0); g.rotation.y = -Math.PI / 2; } }
};

function roshan(F, u, v0, w, h, st){
  const g = new THREE.Group(); g.position.set(u, v0, 0); F.add(g);
  const d = st === 'trad' ? .75 : .55;
  // قاعدة ومساند (كوابيل)
  box(w + .24, .22, d + .12, M.wood, 0, .11, (d + .12) / 2, g);
  box(w - .2, .22, d - .15, M.wood, 0, -.11, (d - .15) / 2, g);
  if (st === 'trad') for (const s of [-1, 1]) box(.18, .7, d - .3, M.wood, s * (w / 2 - .25), -.55, (d - .3) / 2, g);
  // الجسم: لوح سفلي خشبي + شبك علوي
  const solid = Math.min(1.0, h * .28);
  box(w, solid, d, M.wood, 0, .22 + solid / 2, d / 2, g, .8);
  const lh = h - solid - .55;
  const lat = box(w, lh, d, M.lat, 0, .22 + solid + lh / 2, d / 2, g, .6);
  // قوائم رأسية
  const n = Math.max(2, Math.round(w / .9));
  for (let i = 0; i <= n; i++) box(.07, lh + solid, .06, M.wood, -w / 2 + i * w / n, .22 + (lh + solid) / 2, d + .03, g);
  box(w, .08, .06, M.wood, 0, .22 + solid, d + .03, g);
  // التاج
  box(w + .3, .2, d + .18, M.wood, 0, h - .23, (d + .18) / 2, g);
  if (st === 'trad'){ box(w + .12, .16, d + .08, M.wood, 0, h - .05, (d + .08) / 2, g);
    const cn = Math.round(w / .35); for (let i = 0; i < cn; i++){ const c = new THREE.Mesh(new THREE.ConeGeometry(.1, .22, 4), M.wood); c.position.set(-w / 2 + (i + .5) * w / cn, h + .14, d + .04); c.castShadow = true; g.add(c); } }
  return lat;
}

function windowU(F, u, v0, w, h, st, gm){
  const g = new THREE.Group(); g.position.set(u, v0, 0); F.add(g);
  const gl = box(w, h, .06, gm || M.glass, 0, h / 2, .02, g); if (gm) gl.castShadow = false;
  const fr = st === 'mod' ? M.metal : M.wood, t = st === 'mod' ? .06 : .1;
  box(w + t * 2, t, .1, fr, 0, h + t / 2, .05, g); box(w + t * 2, t, .1, fr, 0, -t / 2, .05, g);
  box(t, h, .1, fr, -w / 2 - t / 2, h / 2, .05, g); box(t, h, .1, fr, w / 2 + t / 2, h / 2, .05, g);
  if (st !== 'mod'){ // إطار جبسي + مصاريع شيش
    box(w + .5, .14, .18, M.trim, 0, h + .3, .09, g); box(w + .4, .1, .22, M.trim, 0, -.16, .11, g);
    box(w, h * .45, .07, M.lat, 0, h * .775, .09, g, .5);
    if (st === 'trad'){ for (const s of [-1, 1]) box(w / 2, h, .05, M.lat, s * (w * .75 + .12), h / 2, .04, g, .5); }
  } else { box(w + .3, .06, .35, M.metal, 0, h + .2, .17, g); }
}

function door(F, u, st){
  const g = new THREE.Group(); g.position.set(u, 0, 0); F.add(g);
  const w = 1.9, h = 3.0;
  if (st === 'mod'){ box(w + .8, h + .5, .5, M.trim, 0, (h + .5) / 2, .25, g); box(w, h, .1, M.wood, 0, h / 2, .52, g, .8); box(.05, 1.2, .08, M.metal, .55, 1.2, .6, g); return; }
  // قوس حجري
  const sh = new THREE.Shape(); const R = w / 2 + .35; sh.moveTo(-R, 0); sh.lineTo(-R, h - .3); sh.absarc(0, h - .3, R, Math.PI, 0, true); sh.lineTo(R, 0); sh.lineTo(-R, 0);
  const hole = new THREE.Path(); const r = w / 2; hole.moveTo(-r, 0); hole.lineTo(-r, h - .3); hole.absarc(0, h - .3, r, Math.PI, 0, true); hole.lineTo(r, 0); sh.holes.push(hole);
  const ag = new THREE.ExtrudeGeometry(sh, { depth: .35, bevelEnabled: false, curveSegments: 24 }); scaleUV(ag, .3, .3);
  const arch = new THREE.Mesh(ag, M.trim); arch.castShadow = arch.receiveShadow = true; g.add(arch);
  for (const sd of [-1, 1]){ // ضلفتين مفتوحتين للداخل
    const pv = new THREE.Group(); pv.position.set(sd * r, 0, -.12); pv.rotation.y = -sd * 1.25; g.add(pv);
    box(r, 2.68, .08, M.wood, -sd * r / 2, 1.34 + .6, 0, pv, .8);
    for (let k = 0; k < 3; k++) box(r * .62, .6, .03, M.lat, -sd * r / 2, .95 + k * .78, .05, pv, .4);
  }
  box(w + 1.2, .3, .9, M.base, 0, .15, .45, g); // عتبة
}

function band(F, fw, y, gaps){ // شريط خشبي (تكاليل) مع تجاوز الفتحات
  let segs = [[-fw / 2, fw / 2]];
  gaps.filter(o => y > o.v0 - .2 && y < o.v1 + .2).forEach(o => { const out = []; segs.forEach(([a, b]) => { if (o.u1 <= a || o.u0 >= b) out.push([a, b]); else { if (o.u0 > a) out.push([a, o.u0]); if (o.u1 < b) out.push([o.u1, b]); } }); segs = out; });
  segs.forEach(([a, b]) => { if (b - a > .2) box(b - a, .09, .06, M.wood, (a + b) / 2, y, .03, F, .8); });
}

function groundWall(F, fw, holes){ // جدار الدور الأرضي مع فتحات حقيقية
  const t = .3, xs = [-fw / 2, fw / 2]; holes.forEach(h => xs.push(h[0], h[1])); xs.sort((a, b) => a - b);
  for (let i = 0; i < xs.length - 1; i++){ const a = xs[i], b = xs[i + 1]; if (b - a < .01) continue; const m = (a + b) / 2;
    const hl = holes.find(h => m > h[0] && m < h[1]);
    if (!hl) box(b - a, FH, t, M.wall, m, FH / 2, -t / 2, F, 3);
    else { if (hl[2] > .01) box(b - a, hl[2], t, M.wall, m, hl[2] / 2, -t / 2, F, 3); box(b - a, FH - hl[3], t, M.wall, m, hl[3] + (FH - hl[3]) / 2, -t / 2, F, 3);
      box(b - a, .04, t, M.trim, m, hl[2] + .02, -t / 2, F); } }
}
let inLights = [];
function interior(){ // مجلس سعودي في الدور الأرضي
  const IW = W - .6, ID = D - .6, y0 = .6, G = new THREE.Group(); villa.add(G);
  const fl = new THREE.Mesh(scaleUV(new THREE.PlaneGeometry(IW, ID), IW / 4, ID / 4), M.marble); fl.rotation.x = -Math.PI / 2; fl.position.y = y0 + .005; fl.receiveShadow = true; G.add(fl);
  // سقف جبسي بإنارة مخفية
  const cy = FH - .02; box(IW, .3, 1.2, M.ceil, 0, cy - .15, -ID / 2 + .6, G); box(IW, .3, 1.2, M.ceil, 0, cy - .15, ID / 2 - .6, G);
  box(1.2, .3, ID, M.ceil, -IW / 2 + .6, cy - .15, 0, G); box(1.2, .3, ID, M.ceil, IW / 2 - .6, cy - .15, 0, G);
  for (const z of [-ID / 2 + 1.22, ID / 2 - 1.22]) box(IW - 2.4, .04, .04, M.glow, 0, cy - .32, z, G);
  for (const x of [-IW / 2 + 1.22, IW / 2 - 1.22]) box(.04, .04, ID - 2.4, M.glow, x, cy - .32, 0, G);
  // جلسات أرضية (كنب مجلس) على ثلاث جهات
  const sofa = (len, x, z, rot) => { const s = new THREE.Group(); s.position.set(x, y0, z); s.rotation.y = rot; G.add(s);
    box(len, .32, .82, M.sofa, 0, .16, 0, s); box(len, .12, .76, M.cushion, 0, .38, .02, s); box(len, .55, .2, M.cushion, 0, .6, -.32, s);
    box(len, .03, .02, M.gold, 0, .3, .42, s); const n = Math.floor(len / 1.1); for (let i = 0; i < n; i++) box(.5, .42, .14, M.sofa, -len / 2 + .6 + i * len / n, .66, -.18, s); };
  sofa(IW - 1.0, 0, -ID / 2 + .45, 0); sofa(6.2, -IW / 2 + .45, -1.9, Math.PI / 2); sofa(6.2, IW / 2 - .45, -1.9, -Math.PI / 2);
  // سجادة + صينية نحاسية
  const cp = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 4.6), M.carpet); cp.rotation.x = -Math.PI / 2; cp.position.set(0, y0 + .012, -2.2); cp.receiveShadow = true; G.add(cp);
  const tb = new THREE.Mesh(new THREE.CylinderGeometry(.75, .75, .05, 40), M.gold); tb.position.set(0, y0 + .32, -2.2); tb.castShadow = true; G.add(tb);
  const lg = new THREE.Mesh(new THREE.CylinderGeometry(.12, .3, .3, 16), M.wood); lg.position.set(0, y0 + .15, -2.2); G.add(lg);
  const dl = new THREE.Mesh(new THREE.SphereGeometry(.14, 20, 14), M.gold); dl.scale.set(1, 1.2, 1); dl.position.set(-.25, y0 + .5, -2.1); G.add(dl);
  const sp = new THREE.Mesh(new THREE.ConeGeometry(.04, .18, 12), M.gold); sp.rotation.z = 1.1; sp.position.set(-.08, y0 + .55, -2.1); G.add(sp);
  for (let i = 0; i < 4; i++){ const c = new THREE.Mesh(new THREE.CylinderGeometry(.04, .03, .07, 12), M.trim); c.position.set(.15 + i * .12, y0 + .38, -2.3 + (i % 2) * .12); G.add(c); }
  // ثريا
  const ch = new THREE.Group(); ch.position.set(0, FH - .55, -2.2); G.add(ch);
  box(.03, .5, .03, M.gold, 0, .25, 0, ch); const ring = new THREE.Mesh(new THREE.TorusGeometry(.55, .03, 8, 40), M.gold); ring.rotation.x = Math.PI / 2; ch.add(ring);
  for (let i = 0; i < 10; i++){ const a = i / 10 * Math.PI * 2, b = new THREE.Mesh(new THREE.SphereGeometry(.07, 12, 8), M.glow); b.position.set(Math.cos(a) * .55, .08, Math.sin(a) * .55); ch.add(b); }
  const cg = new THREE.Mesh(new THREE.SphereGeometry(.16, 16, 12), M.glow); cg.position.y = -.12; ch.add(cg);
  // ستارة مشربية تفصل المدخل عن المجلس
  for (const sx of [-1, 1]){ box(4.4, 2.4, .08, M.lat, sx * 4.25, y0 + 1.2, 1.9, G, .55); box(4.5, .1, .14, M.wood, sx * 4.25, y0 + 2.45, 1.9, G); box(.12, 2.5, .14, M.wood, sx * 2.05, y0 + 1.25, 1.9, G); }
  // نباتات ولوحة
  for (const sx of [-1, 1]){ const pt = new THREE.Mesh(new THREE.CylinderGeometry(.28, .2, .55, 20), M.pot); pt.position.set(sx * 1.6, y0 + .28, 4.9); pt.castShadow = true; G.add(pt);
    const pl = new THREE.Mesh(new THREE.IcosahedronGeometry(.5, 1), M.plant); pl.scale.set(1, 1.5, 1); pl.position.set(sx * 1.6, y0 + 1.15, 4.9); pl.castShadow = true; G.add(pl); }
  box(3.2, 1.3, .05, M.gold, 0, 2.35, -ID / 2 + .03, G); box(3.0, 1.1, .04, M.carpet, 0, 2.35, -ID / 2 + .06, G);
  for (const x of [-3.6, 3.6]){ box(.14, .3, .1, M.gold, x, 2.25, -ID / 2 + .06, G); const gl = new THREE.Mesh(new THREE.SphereGeometry(.09, 12, 8), M.glow); gl.position.set(x, 2.45, -ID / 2 + .12); G.add(gl); }
  inLights = [[0, 2.7, -2.2], [-4.2, 2.6, -2.5], [4.2, 2.6, -2.5], [0, 2.6, 3.6]].map(p => { const l = new THREE.PointLight('#ffcf94', 0, 9, 1.6); l.position.set(...p); villa.add(l); return l; });
}

function build(){
  if (villa){ scene.remove(villa); villa.traverse(o => { if (o.geometry) o.geometry.dispose(); }); villa = null; }
  nightLights.forEach(l => scene.remove(l)); nightLights = []; inLights = [];
  hejSite.visible = nb30.visible = S.model !== 'palace'; host.classList.toggle('m-palace', S.model === 'palace');
  if (S.model === 'palace'){ villa = new THREE.Group(); scene.add(villa); const ctx = { M, box, scaleUV, rnd, villa, scene, nightLights, inLights, palm }; buildPalace(ctx); applyTime(true); return; }
  buildHejazi();
}
function buildHejazi(){
  if (villa){ scene.remove(villa); villa.traverse(o => { if (o.geometry) o.geometry.dispose(); }); }
  nightLights.forEach(l => scene.remove(l)); nightLights = [];
  villa = new THREE.Group(); scene.add(villa);
  const st = S.style;
  // الكتلة الأساسية
  box(W + .4, .6, D + .4, M.base, 0, .3, 0, villa);
  box(W, H - FH, D, M.wall, 0, FH + (H - FH) / 2, 0, villa, 3);
  interior();
  // كرانيش الأدوار
  for (let f = 1; f < NF; f++){ box(W + .26, .18, D + .26, M.trim, 0, f * FH, 0, villa); if (st !== 'mod') box(W + .16, .1, D + .16, M.trim, 0, f * FH - .16, 0, villa); }
  // أعمدة الأركان
  if (st !== 'mod') for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(.6, H, .6, M.trim, sx * (W / 2 - .2), H / 2, sz * (D / 2 - .2), villa);
  // الدروة (الشرفات)
  const ph = st === 'mod' ? 1.1 : st === 'tran' ? 1.0 : .7;
  const rim = (y, h, t, m) => { box(W, h, t, m, 0, y, D / 2 - t / 2, villa); box(W, h, t, m, 0, y, -D / 2 + t / 2, villa); box(t, h, D, m, W / 2 - t / 2, y, 0, villa); box(t, h, D, m, -W / 2 + t / 2, y, 0, villa); };
  rim(H + ph / 2, ph, .3, M.wall);
  box(W + .3, .14, D + .3, M.trim, 0, H + .07, 0, villa);
  if (st === 'mod'){ box(W + .1, .1, D + .1, M.metal, 0, H + ph - .05, 0, villa); }
  else {
    box(W + .2, .12, D + .2, M.trim, 0, H + ph + .06, 0, villa);
    if (st === 'trad'){ // شرفات متدرجة
      const s = new THREE.Shape(); s.moveTo(-.3, 0); s.lineTo(.3, 0); s.lineTo(.3, .3); s.lineTo(.18, .3); s.lineTo(.18, .5); s.lineTo(0, .72); s.lineTo(-.18, .5); s.lineTo(-.18, .3); s.lineTo(-.3, .3); s.lineTo(-.3, 0);
      const sg = new THREE.ExtrudeGeometry(s, { depth: .26, bevelEnabled: false }); sg.translate(0, 0, -.13);
      const pts = []; const step = .95;
      for (let x = -W / 2 + .5; x <= W / 2 - .4; x += step){ pts.push([x, D / 2 - .15, 0]); pts.push([x, -D / 2 + .15, 0]); }
      for (let z = -D / 2 + 1.2; z <= D / 2 - 1.1; z += step){ pts.push([W / 2 - .15, z, Math.PI / 2]); pts.push([-W / 2 + .15, z, Math.PI / 2]); }
      const im = new THREE.InstancedMesh(sg, M.trim, pts.length); const o = new THREE.Object3D();
      pts.forEach((p, i) => { o.position.set(p[0], H + ph + .12, p[1]); o.rotation.set(0, p[2], 0); o.updateMatrix(); im.setMatrixAt(i, o.matrix); });
      im.castShadow = true; villa.add(im);
    }
  }
  // الملحق العلوي
  const aw = 6, ad = 5, ah = 3.2, az = -D / 2 + ad / 2 + .6;
  box(aw, ah, ad, M.wall, -1.5, H + ah / 2, az, villa, 3);
  box(aw + .3, .2, ad + .3, M.trim, -1.5, H + ah + .1, az, villa);
  if (st !== 'mod') box(aw + .1, .5, ad + .1, M.wall, -1.5, H + ah + .45, az, villa);
  const AF = new THREE.Group(); AF.position.set(-1.5, H, az + ad / 2); villa.add(AF);
  windowU(AF, -1.4, .9, 1.2, 1.5, st); box(1.1, 2.3, .08, M.wood, 1.3, 1.15, .04, AF, .8);
  // مظلة السطح
  if (st !== 'trad'){ for (let i = 0; i < 7; i++) box(.12, .22, 4.4, M.wood, 2.6 + i * .55, H + 2.9, -2.5, villa); for (const x of [2.4, 6.0]) for (const z of [-.5, -4.5]) box(.14, 2.9, .14, M.metal, x, H + 1.45, z, villa); }

  // الواجهات
  const lats = [];
  for (const key in FACES){
    const fc = FACES[key], F = new THREE.Group(); fc.set(F); villa.add(F);
    const gaps = []; const fw = fc.w;
    const R = (u, v0, w, h) => { lats.push(roshan(F, u, v0, w, h, st)); gaps.push({ u0: u - w / 2 - .2, u1: u + w / 2 + .2, v0: v0 - 1, v1: v0 + h + .4 }); };
    const holes = [];
    const Wn = (u, v0, w, h) => { const g0 = v0 < FH; windowU(F, u, v0, w, h, st, g0 ? M.glassT : null); if (g0) holes.push([u - w / 2, u + w / 2, v0, v0 + h]); gaps.push({ u0: u - w * (st === 'trad' ? 1.05 : .5) - .3, u1: u + w * (st === 'trad' ? 1.05 : .5) + .3, v0, v1: v0 + h + .4 }); };
    if (key === 'front'){
      door(F, 0, st); holes.push([-.95, .95, 0, 2.7]); gaps.push({ u0: -1.6, u1: 1.6, v0: 0, v1: 3.4 });
      Wn(-4.6, .9, 1.3, 2.0); Wn(4.6, .9, 1.3, 2.0);
      if (st === 'trad'){ R(0, FH + .35, 3.4, FH * 2 - .9); R(-4.6, FH + .35, 2.0, FH - .6); R(4.6, FH + .35, 2.0, FH - .6); R(-4.6, FH * 2 + .35, 2.0, FH - .6); R(4.6, FH * 2 + .35, 2.0, FH - .6); }
      else if (st === 'tran'){ R(0, FH + .35, 3.0, FH * 2 - .9); Wn(-4.6, FH + .7, 1.3, 2.0); Wn(4.6, FH + .7, 1.3, 2.0); Wn(-4.6, FH * 2 + .7, 1.3, 2.0); Wn(4.6, FH * 2 + .7, 1.3, 2.0); }
      else { // معاصر: زعانف خشبية رأسية + زجاج طولي
        box(3.6, FH * 2 - .4, .05, M.glass, 0, FH + (FH * 2 - .4) / 2 + .2, .03, F);
        for (let i = 0; i < 14; i++) box(.09, FH * 2 - .3, .35, M.wood, -1.95 + i * .3, FH + (FH * 2 - .3) / 2 + .15, .3, F, .8);
        box(4.4, .2, .6, M.wood, 0, FH * 3 - .1, .3, F); gaps.push({ u0: -2.2, u1: 2.2, v0: FH, v1: H });
        Wn(-4.6, FH + .6, 1.0, 2.4); Wn(4.6, FH + .6, 1.0, 2.4); Wn(-4.6, FH * 2 + .6, 1.0, 2.4); Wn(4.6, FH * 2 + .6, 1.0, 2.4);
      }
    } else {
      const us = key === 'back' ? [-4, 0, 4] : [-3.2, 3.2];
      for (let f = 0; f < NF; f++) us.forEach(u => {
        if (st === 'trad' && f === 2 && u === us[us.length - 1] && key !== 'back') R(u, f * FH + .35, 1.8, FH - .6);
        else if (!(key === 'back' && f === 0 && u === 0)) Wn(u, f * FH + (f ? .7 : .9), 1.1, 1.8);
      });
    }
    groundWall(F, fw, holes);
    if (st === 'trad') for (let f = 0; f < NF; f++) [1.25, 2.45].forEach(dy => band(F, fw - 1.2, f * FH + dy, gaps));
  }
  M._lats = lats;

  // السور والبوابات
  const wallH = 2.6, PW = 24, PZ0 = -12, PZ1 = 15;
  const wl = (w, x, z, rot) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot || 0; villa.add(g); box(w, wallH, .3, M.wall, 0, wallH / 2, 0, g, 3); box(w + .1, .12, .45, M.trim, 0, wallH + .06, 0, g); };
  wl(PW, 0, PZ0); wl(PZ1 - PZ0, PW / 2, (PZ0 + PZ1) / 2, Math.PI / 2); wl(PZ1 - PZ0, -PW / 2, (PZ0 + PZ1) / 2, Math.PI / 2);
  wl(9.2, -7.4, PZ1); wl(2.6, 2.7, PZ1); wl(1.6, 11.2, PZ1);
  for (const x of [-2.6, -.4, 3.8, 10.2]) { box(.7, 3.1, .7, M.trim, x + .2, 1.55, PZ1, villa); if (st === 'trad') box(.5, .4, .5, M.trim, x + .2, 3.3, PZ1, villa); }
  box(1.9, 2.4, .1, M.wood, -1.3, 1.2, PZ1, villa, .8); box(1.8, .9, .06, M.lat, -1.3, 1.9, PZ1 + .07, villa, .5);
  for (let i = 0; i < 18; i++) box(.06, 2.3, .06, M.metal, 4.4 + i * .32, 1.2, PZ1, villa);
  box(6, .1, .12, M.metal, 7.0, 2.3, PZ1, villa); box(6, .1, .12, M.metal, 7.0, .2, PZ1, villa);

  // إنارة ليلية للواجهة
  const mk = (x, z, tx, ty, tz) => { const l = new THREE.SpotLight('#ffc27a', 0, 16, .55, .6, 1.4); l.position.set(x, .3, z); l.target.position.set(tx, ty, tz); scene.add(l, l.target); nightLights.push(l, l.target); };
  [-6.8, -2.4, 2.4, 6.8].forEach(x => mk(x, D / 2 + .8, x, 8, D / 2));
  const pl = new THREE.PointLight('#ffb866', 0, 12, 1.6); pl.position.set(0, 3.4, D / 2 + 1.6); scene.add(pl); nightLights.push(pl);
  applyTime(true);
}

/* ---------- lighting / time ---------- */
const hemi = new THREE.HemisphereLight('#cfe3ff', '#b49a74', 1.1); scene.add(hemi);
const sun = new THREE.DirectionalLight('#fff3df', 3); sun.castShadow = true; sun.shadow.mapSize.set(MOBILE ? 1024 : 2048, MOBILE ? 1024 : 2048);
Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 24, bottom: -24, near: 1, far: 120 }); sun.shadow.bias = -.0004; sun.shadow.normalBias = .03;
scene.add(sun, sun.target);
const skyC = document.createElement('canvas'); skyC.width = 4; skyC.height = 256; const skyT = new THREE.CanvasTexture(skyC); skyT.colorSpace = THREE.SRGBColorSpace; scene.background = skyT;
function sky(stops){ const g = skyC.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256); stops.forEach(s => gr.addColorStop(s[0], s[1])); g.fillStyle = gr; g.fillRect(0, 0, 4, 256); skyT.needsUpdate = true; }
// سماء فيزيائية + انعكاسات منها
const skyM = new Sky(); skyM.scale.setScalar(900); scene.add(skyM);
const skyS = new THREE.Scene(); const skyE = new Sky(); skyE.scale.setScalar(900); skyS.add(skyE);
let envRT = null;
function skyTime(t){
  const night = t.night >= 1; skyM.visible = !night; scene.background = night ? skyT : null;
  const sp = new THREE.Vector3(...t.sun[2]).normalize();
  for (const k of [skyM, skyE]){ const u = k.material.uniforms; u.sunPosition.value.copy(sp); u.turbidity.value = t.turb || 6; u.rayleigh.value = t.ray || 1.6; u.mieCoefficient.value = .004; u.mieDirectionalG.value = .86; }
  if (envRT) envRT.dispose();
  envRT = night ? pmrem.fromScene(new RoomEnvironment(), .04) : pmrem.fromScene(skyS);
  scene.environment = envRT.texture; scene.environmentIntensity = night ? .1 : (t.envI || .9);
}
const TIMES = {
  day:    { turb: 5, ray: 1.4, envI: .22, sky: [[0, '#5d97d6'], [.6, '#a9cdec'], [1, '#e8eef0']], sun: ['#fff3df', 3.0, [30, 42, 24]], hemi: ['#cfe3ff', '#b49a74', .55], fog: '#dfe8ee', exp: .5, night: 0 },
  sunset: { turb: 8, ray: 2.6, envI: .2, sky: [[0, '#2d3e6e'], [.45, '#d9826a'], [.75, '#f6b27a'], [1, '#fde3c2']], sun: ['#ffb070', 2.6, [-38, 12, 20]], hemi: ['#f3c7a4', '#6d5a4a', .4], fog: '#f2c29a', exp: .5, night: .35 },
  night:  { sky: [[0, '#050a1a'], [.6, '#102046'], [1, '#2a3560']], sun: ['#9fb6ff', .35, [-20, 40, -10]], hemi: ['#3c4f86', '#1b1a22', .35], fog: '#121c38', exp: 1.15, night: 1 }
};
function applyTime(){
  const t = TIMES[S.time]; sky(t.sky);
  sun.color.set(t.sun[0]); sun.intensity = t.sun[1]; sun.position.set(...t.sun[2]);
  hemi.color.set(t.hemi[0]); hemi.groundColor.set(t.hemi[1]); hemi.intensity = t.hemi[2];
  scene.fog = new THREE.Fog(t.fog, 120, 520); renderer.toneMappingExposure = t.exp;
  M.glass.emissive.set(t.night ? '#ffb45e' : '#000000'); M.glass.emissiveIntensity = t.night * 1.4;
  M.lat.emissive.set(t.night ? '#ffffff' : '#000000'); M.lat.emissiveIntensity = t.night * 1.2;
  nightLights.forEach(l => { if (l.isLight) l.intensity = t.night * (l.isSpotLight ? 60 : 14); });
  inLights.forEach(l => l.intensity = (S.model === 'palace' ? 9 : 4.5) + t.night * 4); M.glow.emissiveIntensity = 1.4 + t.night * .6;
  skyTime(t); if (M.lamp) M.lamp.emissiveIntensity = t.night * 5 + (S.time === 'sunset' ? .8 : 0); if (M.water) M.water.emissiveIntensity = t.night * .5;
}
function applyColors(){ M.wall.color.set(S.wall); M.trim.color.set(new THREE.Color(S.wall).lerp(new THREE.Color('#ffffff'), .45)); M.wood.color.set(S.wood); M.lat.color.set(S.wood); }

/* ---------- UI ---------- */
const ui = host.querySelector('.v3-ui');
function sel(group, val){ ui.querySelectorAll(`[data-${group}]`).forEach(b => b.classList.toggle('on', b.dataset[group] === val)); }
ui.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.model){ S.model = b.dataset.model; sel('model', S.model); if (walk) act('walk', ui.querySelector('[data-act=walk]')); build(); applyColors(); homeCam(); say(); }
  if (b.dataset.style){ S.style = b.dataset.style; sel('style', S.style); build(); applyColors(); say(); }
  if (b.dataset.wall){ S.wall = b.dataset.wall; sel('wall', S.wall); applyColors(); }
  if (b.dataset.wood){ S.wood = b.dataset.wood; sel('wood', S.wood); applyColors(); }
  if (b.dataset.time){ S.time = b.dataset.time; sel('time', S.time); applyTime(); }
  if (b.dataset.act) act(b.dataset.act, b);
  wake();
});
function homeCam(){ if (S.model === 'palace'){ camera.position.set(34, 13, 36); controls.target.set(0, 6, PZ); controls.maxDistance = 95; } else { camera.position.set(22, 9, 30); controls.target.set(0, 5, 0); controls.maxDistance = 75; } controls.update(); }
const NAMES = { palace: ['القصر الكلاسيكي', 'Classical Palace'], trad: ['التقليدي', 'Traditional'], tran: ['الانتقالي', 'Transitional'], mod: ['المعاصر', 'Contemporary'] };
function say(){ const t = host.querySelector('.v3-tag'); if (!t) return; t.textContent = S.model === 'palace' ? NAMES.palace[AR() ? 0 : 1] : (AR() ? 'الفيلا الحجازية · ' : 'Hejazi villa · ') + NAMES[S.style][AR() ? 0 : 1]; }

/* walk mode */
let walk = false, yaw = 0, pitch = 0; const keys = {}; let moveBtn = 0;
function act(a, b){
  if (a === 'rotate'){ controls.autoRotate = !controls.autoRotate; b.classList.toggle('on', controls.autoRotate); }
  if (a === 'walk'){ walk = !walk; b.classList.toggle('on', walk); host.classList.toggle('walking', walk);
    if (walk){ controls.enabled = false; controls.autoRotate = false; ui.querySelector('[data-act=rotate]').classList.remove('on'); if (S.model === 'palace') camera.position.set(0, 1.65, PZ + 27); else camera.position.set(0, 1.65, 13.6); yaw = 0; pitch = .16; }
    else { controls.enabled = true; homeCam(); } }
  if (a === 'inside'){ if (!walk) act('walk', ui.querySelector('[data-act=walk]')); if (S.model === 'palace') camera.position.set(0, PAL.PL + 1.65, PZ + 11.5); else camera.position.set(0, 2.25, 4.4); yaw = 0; pitch = .05; wake(); toast(AR() ? 'أهلاً بك في المجلس 🤍' : 'Welcome to the majlis 🤍'); }
  if (a === 'gyro') gyroToggle(b);
  if (a === 'full'){ if (!document.fullscreenElement) (host.requestFullscreen || host.webkitRequestFullscreen || function(){}).call(host); else document.exitFullscreen(); }
  if (a === 'share'){ const url = location.origin + location.pathname + '#villa=' + [S.style, S.wall.slice(1), S.wood.slice(1), S.time, S.model].join(',');
    const msg = (AR() ? 'شوف تصميم ' + (S.model === 'palace' ? 'القصر' : 'الفيلا الحجازية') + ' اللي اخترته — وش رأيك؟ صوّت للون والطراز 👇\n' : 'Here is the Hejazi villa design I picked — what do you think?\n') + url;
    const wa = 'https://wa.me/?text=' + encodeURIComponent(msg); if (navigator.share && MOBILE) navigator.share({ title: 'تصميمي', text: msg }).catch(() => go(wa)); else go(wa); }
  if (a === 'order'){ const wallN = ui.querySelector(`[data-wall="${S.wall}"]`)?.title || S.wall, woodN = ui.querySelector(`[data-wood="${S.wood}"]`)?.title || S.wood;
    const msg = `السلام عليكم، أعجبني تصميم ${S.model === 'palace' ? 'القصر الكلاسيكي' : 'الفيلا الحجازية'} في موقعكم:\n• الطراز: ${S.model === 'palace' ? 'كلاسيكي' : NAMES[S.style][0]}\n• لون الواجهة: ${wallN}\n• لون الرواشين: ${woodN}\nأبغى أعرف أكثر عن تصميم فيلا لأرضي.`;
    go('https://wa.me/' + ((window.SITE && SITE.wa) || '966507766852') + '?text=' + encodeURIComponent(msg)); }
}
addEventListener('keydown', e => { keys[e.key.toLowerCase()] = 1; }); addEventListener('keyup', e => { keys[e.key.toLowerCase()] = 0; });
host.querySelectorAll('.v3-pad button').forEach(b => { const d = +b.dataset.mv; const on = e => { e.preventDefault(); moveBtn = d; wake(); }, off = () => moveBtn = 0;
  b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointerleave', off); });
let drag = null;
canvas.addEventListener('pointerdown', e => { if (walk){ drag = [e.clientX, e.clientY]; canvas.setPointerCapture(e.pointerId); } controls.autoRotate && wake(); stopAuto(); });
canvas.addEventListener('pointermove', e => { if (walk && drag){ yaw -= (e.clientX - drag[0]) * .005; pitch = Math.max(-.6, Math.min(.9, pitch - (e.clientY - drag[1]) * .004)); drag = [e.clientX, e.clientY]; wake(); } });
canvas.addEventListener('pointerup', () => drag = null);
let autoT; function stopAuto(){ if (walk) return; clearTimeout(autoT); const was = ui.querySelector('[data-act=rotate]').classList.contains('on'); if (!was) return; controls.autoRotate = false; autoT = setTimeout(() => controls.autoRotate = ui.querySelector('[data-act=rotate]').classList.contains('on'), 4000); }
function freeP(x, z){
  const zl = z - PZ; const nearCol = [-3.6, 3.6].some(cx => [-5.5, -1.5, 2.5, 6.5].some(cz => Math.hypot(x - cx, zl - cz) < .6));
  if (Math.abs(x) < 8 && zl > -9.3 && zl < 9.6) return !nearCol && !(Math.abs(x) < 2.7 && zl < -2.5);
  if (Math.abs(x) < 4.9 && zl >= 9.4 && zl < 13.1) return true;
  if (Math.abs(x) < 1.3 && zl >= 13 && zl < 14.6) return true;
  if (Math.abs(x) < 17.3 && zl > -11.3 && zl < 11.3) return false;
  if (Math.abs(x) < 5.9 && zl >= 10 && zl < 14.2) return false;
  if (Math.hypot(x, zl - 16.6) < 3.7) return false;
  if (Math.abs(x) < 21.4 && zl > -15.4 && zl < 22.5) return true;
  if (Math.abs(x) < 2.3 && zl >= 22.4 && zl < 23.7) return true;
  return zl >= 23.6 && Math.abs(x) < 40 && zl < 44;
}
function floorY(x, z){ if (S.model !== 'palace') return Math.abs(x) < W / 2 && Math.abs(z) < D / 2 + .2 ? .6 : 0; const zl = z - PZ; return (Math.abs(x) < 8.6 && zl > -10 && zl < 13.3) ? PAL.PL : 0; }
function free(x, z){ if (S.model === 'palace') return freeP(x, z);
  const iw = W / 2 - .55, id = D / 2 - .55;
  if (Math.abs(x) < iw && Math.abs(z) < id) return z > -id + .9 || Math.abs(x) < iw; // داخل المجلس
  if (Math.abs(x) < .7 && z > D / 2 - .8 && z < D / 2 + 1.6) return true; // ممر الباب
  return !(Math.abs(x) < W / 2 + .9 && Math.abs(z) < D / 2 + .9);
}
const box3 = { x0: -W / 2 - 1.2, x1: W / 2 + 1.2, z0: -D / 2 - 1.2, z1: D / 2 + 1.4 };
function walkStep(dt){
  const f = (keys.w || keys.arrowup ? 1 : 0) - (keys.s || keys.arrowdown ? 1 : 0) + moveBtn, s = (keys.d || keys.arrowright ? 1 : 0) - (keys.a || keys.arrowleft ? 1 : 0);
  if (keys.q) yaw += dt * 1.6; if (keys.e) yaw -= dt * 1.6;
  const sp = 4.2 * dt, dx = -Math.sin(yaw) * f * sp + Math.cos(yaw) * s * sp, dz = -Math.cos(yaw) * f * sp - Math.sin(yaw) * s * sp;
  let nx = Math.max(-11.3, Math.min(11.3, camera.position.x + dx)), nz = Math.max(-11.3, Math.min(14.5, camera.position.z + dz));
  if (!free(nx, nz)){ if (free(nx, camera.position.z)) nz = camera.position.z; else if (free(camera.position.x, nz)) nx = camera.position.x; else { nx = camera.position.x; nz = camera.position.z; } }
  camera.position.set(nx, floorY(nx, nz) + 1.65, nz);
  camera.rotation.set(0, 0, 0); camera.rotation.order = 'YXZ'; camera.rotation.y = yaw + gyro.dy; camera.rotation.x = pitch + gyro.dp;
}

/* gyro (phone tilt) */
const gyro = { on: false, b0: null, g0: null, dy: 0, dp: 0 };
function onOri(e){ if (e.beta == null) return; if (gyro.b0 == null){ gyro.b0 = e.beta; gyro.g0 = e.gamma; }
  const db = (e.beta - gyro.b0) * Math.PI / 180, dg = (e.gamma - gyro.g0) * Math.PI / 180;
  if (walk){ gyro.dy = -dg * 1.2; gyro.dp = -db * .8; } else { const sph = new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target)); sph.theta = gyro.th0 - dg * 1.8; sph.phi = Math.max(.35, Math.min(1.5, gyro.ph0 - db * .9)); camera.position.copy(controls.target).add(new THREE.Vector3().setFromSpherical(sph)); }
  wake(); }
async function gyroToggle(b){
  if (gyro.on){ removeEventListener('deviceorientation', onOri); gyro.on = false; gyro.dy = gyro.dp = 0; b.classList.remove('on'); return; }
  try { if (typeof DeviceOrientationEvent !== 'undefined' && DeviceOrientationEvent.requestPermission){ const r = await DeviceOrientationEvent.requestPermission(); if (r !== 'granted') return; } } catch (e){ return; }
  if (!('ondeviceorientation' in window)){ toast(AR() ? 'الجيروسكوب يعمل من الجوال 📱' : 'Gyro works on phones 📱'); return; }
  const sph = new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target)); gyro.th0 = sph.theta; gyro.ph0 = sph.phi; gyro.b0 = null;
  controls.autoRotate = false; ui.querySelector('[data-act=rotate]').classList.remove('on');
  addEventListener('deviceorientation', onOri); gyro.on = true; b.classList.add('on'); toast(AR() ? 'حرّك جوالك يمين ويسار 👌' : 'Tilt your phone 👌');
}
function go(u){ const a = document.createElement('a'); a.href = u; a.target = '_blank'; a.rel = 'noopener'; document.body.appendChild(a); a.click(); a.remove(); }
function toast(t){ const el = host.querySelector('.v3-toast'); el.textContent = t; el.classList.add('show'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('show'), 2600); }

/* ---------- loop (only while visible) ---------- */
let visible = false, raf = 0, last = performance.now(), idle = 0;
function wake(){ idle = 0; if (STILL) return; if (visible && !raf) raf = requestAnimationFrame(loop); }
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
const gtao = new GTAOPass(scene, camera, 800, 450); gtao.blendIntensity = .85; gtao.updateGtaoMaterial({ radius: .7, distanceExponent: 1.2, thickness: 1.2, scale: 1, samples: 16 }); gtao.enabled = false; composer.addPass(gtao);
const bloom = new UnrealBloomPass(new THREE.Vector2(800, 450), .28, .55, .92); composer.addPass(bloom);
composer.addPass(new OutputPass());
function draw(){ bloom.strength = S.time === 'night' ? .5 : S.time === 'sunset' ? .38 : .22; composer.render(); }
function resize(){ const r = host.getBoundingClientRect(); renderer.setSize(r.width, r.height, false); composer.setSize(r.width, r.height); camera.aspect = r.width / r.height; camera.fov = r.width < 640 ? 50 : 38; camera.updateProjectionMatrix(); wake(); }
// جودة تكيفية: تقيس زمن الإطار وتخفف أو ترفع الجودة تلقائياً
let fAcc = 0, fN = 0, tier = 1; const TIERS = [{ pr: .75, ao: false, sh: false }, { pr: 1, ao: false, sh: true }, { pr: 1.5, ao: true, sh: true }];
function setTier(k){ k = Math.max(0, Math.min(2, k)); if (k === tier) return; tier = k; const T = TIERS[k];
  PR = Math.min(devicePixelRatio, MOBILE ? Math.min(T.pr, 1.25) : T.pr); renderer.setPixelRatio(PR); gtao.enabled = T.ao && !MOBILE; renderer.shadowMap.enabled = T.sh; sun.castShadow = T.sh;
  scene.traverse(o => { if (o.material) [].concat(o.material).forEach(m => m.needsUpdate = true); }); resize(); }
function perf(ms){ if (STILL) return; fAcc += ms; fN++; if (fN < 40) return; const avg = fAcc / fN; fAcc = fN = 0; if (avg > 45) setTier(tier - 1); else if (avg < 14 && tier < 2) setTier(tier + 1); }
function loop(t){ raf = 0; const dt = Math.min(.05, (t - last) / 1000); perf(t - last); last = t;
  if (walk) walkStep(dt); else controls.update();
  draw();
  idle += dt; if (visible && (controls.autoRotate || walk || gyro.on || idle < 1.5)) raf = requestAnimationFrame(loop); }
controls.addEventListener('change', wake);
new ResizeObserver(resize).observe(host);
new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) wake(); }, { threshold: .05 }).observe(host);

applyColors(); build(); applyColors(); homeCam();
sel('model', S.model); sel('style', S.style); sel('wall', S.wall); sel('wood', S.wood); sel('time', S.time); say();
ui.querySelector('[data-act=rotate]').classList.add('on');
if (/villa=/.test(location.hash)) setTimeout(() => host.scrollIntoView({ behavior: 'smooth', block: 'center' }), 1500);
window.V3D = { S, build, applyTime, applyColors, act, camera, controls, render: draw, homeCam, PZ, setSize: (w, h) => { renderer.setPixelRatio(1); renderer.setSize(w, h, false); composer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); }, canvas, gtao };
host.classList.add('ready');
}
