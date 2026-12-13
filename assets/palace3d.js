/* =========================================================
   القصر الكلاسيكي — نموذج إجرائي فاخر (three.js)
   مبني على تصميم "قصر بطابع كلاسيكي" — المرحلة الأولى
   ========================================================= */
import * as THREE from 'three';

export const PZ = -8;               // موقع القصر على المحور Z
export const PAL = { W: 32, D: 20, PL: .9, FH: 4.6 };

export function buildPalace(ctx){
  const { M, box, scaleUV, rnd, villa, scene, nightLights } = ctx;
  const { W, D, PL, FH } = PAL;
  const Y1 = PL + FH, Y2 = PL + FH * 2;          // 5.5 , 10.1
  const root = new THREE.Group(); root.position.z = PZ; villa.add(root);
  const lamps = [];

  /* ---------- مواد خاصة ---------- */
  M.granite = M.granite || new THREE.MeshStandardMaterial({ color: '#3a3835', roughness: .28, metalness: .1, envMapIntensity: 1.4 });
  M.plaza = M.plaza || new THREE.MeshStandardMaterial({ map: M.marble.map, color: '#d9cdb8', roughness: .14, metalness: .05, envMapIntensity: 1.6 });
  M.iron = M.iron || new THREE.MeshStandardMaterial({ color: '#1f1e1c', roughness: .4, metalness: .8 });
  M.lamp = M.lamp || new THREE.MeshStandardMaterial({ color: '#fff1cf', emissive: '#ffb75e', emissiveIntensity: 0, roughness: .3 });
  M.water = M.water || new THREE.MeshStandardMaterial({ color: '#5b8aa3', roughness: .02, metalness: .6, envMapIntensity: 2, emissive: '#2a6f9a', emissiveIntensity: 0 });
  M.groove = M.groove || new THREE.MeshStandardMaterial({ color: '#b9ab92', roughness: .95 });
  M.sofaL = M.sofaL || new THREE.MeshStandardMaterial({ color: '#efe6d4', roughness: .8 });
  M.velvet = M.velvet || new THREE.MeshStandardMaterial({ color: '#5a1a2a', roughness: .9 });
  M.hedge = M.hedge || new THREE.MeshStandardMaterial({ color: '#3f6a2c', roughness: 1 });
  M.groove.color.copy(M.wall.color).multiplyScalar(.86);

  /* ---------- مجمّعات Instanced ---------- */
  const baluG = new THREE.LatheGeometry([[.0, 0], [.085, 0], [.085, .05], [.055, .09], [.045, .16], [.085, .31], [.095, .38], [.055, .5], [.04, .57], [.065, .61], [.065, .66], [0, .66]].map(p => new THREE.Vector2(p[0], p[1])), 12);
  const urnG = new THREE.LatheGeometry([[0, 0], [.16, 0], [.16, .06], [.09, .11], [.18, .27], [.17, .38], [.07, .46], [.05, .53], [.08, .58], [.02, .76], [0, .78]].map(p => new THREE.Vector2(p[0], p[1])), 14);
  const denG = new THREE.BoxGeometry(.11, .15, .13);
  const conG = new THREE.BoxGeometry(.22, .42, .34);
  const INST = new Map();
  const _o = new THREE.Object3D();
  function inst(parent, kind, x, y, z, ry, s){ const k = parent.uuid + kind; if (!INST.has(k)) INST.set(k, { parent, kind, list: [] }); INST.get(k).list.push([x, y, z, ry || 0, s || 1]); }
  function flushInst(){
    INST.forEach(({ parent, kind, list }) => {
      const geo = { bal: baluG, urn: urnG, den: denG, con: conG }[kind], mat = kind === 'urn' ? M.trim : M.trim;
      const im = new THREE.InstancedMesh(geo, mat, list.length);
      list.forEach((p, i) => { _o.position.set(p[0], p[1], p[2]); _o.rotation.set(0, p[3], 0); _o.scale.setScalar(p[4]); _o.updateMatrix(); im.setMatrixAt(i, _o.matrix); });
      im.castShadow = kind !== 'den'; im.receiveShadow = true; parent.add(im);
    });
  }

  /* ---------- عناصر معمارية ---------- */
  // درابزين حجري بين نقطتين (إحداثيات الأب)
  function balRun(P, x0, z0, x1, z1, y, h){
    h = h || 1; const L = Math.hypot(x1 - x0, z1 - z0), ang = Math.atan2(x1 - x0, z1 - z0) - Math.PI / 2;
    const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, sx = .66 / .66 * (h - .34) / .66;
    const g = new THREE.Group(); g.position.set(mx, y, mz); g.rotation.y = ang; P.add(g);
    box(L, .16, .5, M.trim, 0, .08, 0, g); box(L + .1, .14, .56, M.trim, 0, h - .07, 0, g);
    const n = Math.floor(L / .27);
    for (let i = 0; i < n; i++){ const x = -L / 2 + (i + .5) * L / n; const w = g.localToWorld ? null : null; inst(g, 'bal', x, .16, 0, 0, sx); }
    return g;
  }
  function balRect(P, x, z, w, d, y, posts){
    const x0 = x - w / 2, x1 = x + w / 2, z0 = z - d / 2, z1 = z + d / 2;
    balRun(P, x0, z1, x1, z1, y); balRun(P, x0, z0, x1, z0, y); balRun(P, x0, z0, x0, z1, y); balRun(P, x1, z0, x1, z1, y);
    const pp = posts || 3.2;
    const post = (px, pz) => { box(.48, 1.05, .48, M.trim, px, y + .52, pz, P); box(.58, .1, .58, M.trim, px, y + 1.1, pz, P); inst(P, 'urn', px, y + 1.15, pz, 0, .8); };
    for (let k = 0; k <= Math.round(w / pp); k++){ const px = x0 + k * w / Math.round(w / pp); post(px, z1); post(px, z0); }
    for (let k = 1; k < Math.round(d / pp); k++){ const pz = z0 + k * d / Math.round(d / pp); post(x0, pz); post(x1, pz); }
  }
  // كورنيش متعدد الطبقات + أسنان (dentils) + كوابيل
  function cornice(P, x, z, w, d, y, big){
    box(w + .3, .22, d + .3, M.trim, x, y + .11, z, P);
    const e = big ? .9 : .65;
    box(w + e, .2, d + e, M.trim, x, y + .42, z, P); box(w + e + .25, .14, d + e + .25, M.trim, x, y + .59, z, P);
    const run = (ax, az, bx, bz, ry) => { const L = Math.hypot(bx - ax, bz - az), n = Math.floor(L / .27); for (let i = 0; i < n; i++){ const t = (i + .5) / n; inst(P, 'den', ax + (bx - ax) * t, y + .27, az + (bz - az) * t, ry); } };
    const hw = w / 2 + .22, hd = d / 2 + .22;
    run(x - hw, z + hd, x + hw, z + hd, 0); run(x - hw, z - hd, x + hw, z - hd, 0); run(x - hw, z - hd, x - hw, z + hd, Math.PI / 2); run(x + hw, z - hd, x + hw, z + hd, Math.PI / 2);
    if (big){ const run2 = (ax, az, bx, bz, ry) => { const L = Math.hypot(bx - ax, bz - az), n = Math.floor(L / 1.1); for (let i = 0; i <= n; i++){ const t = i / n; inst(P, 'con', ax + (bx - ax) * t, y - .2, az + (bz - az) * t, ry); } };
      const hw2 = w / 2 + .17, hd2 = d / 2 + .17; run2(x - hw2, z + hd2, x + hw2, z + hd2, 0); run2(x - hw2, z - hd2, x + hw2, z - hd2, 0); run2(x - hw2, z - hd2, x - hw2, z + hd2, Math.PI / 2); run2(x + hw2, z - hd2, x + hw2, z + hd2, Math.PI / 2); }
  }
  // عمود كورنثي مبسّط
  const shaftG = new THREE.LatheGeometry([[0, 0], [.5, 0], [.5, .14], [.44, .2], [.46, .26], [.38, .34], [.37, 1.2], [.355, 2.4], [.33, 3.4], [.31, 3.6], [0, 3.6]].map(p => new THREE.Vector2(p[0], p[1])), 24);
  const capG = new THREE.LatheGeometry([[0, 0], [.33, 0], [.36, .06], [.42, .28], [.52, .5], [0, .5]].map(p => new THREE.Vector2(p[0], p[1])), 16);
  function column(P, x, y, z, h, gold){
    const sh = new THREE.Mesh(shaftG, M.trim); sh.scale.set(1, (h - .7) / 3.6, 1); sh.position.set(x, y, z); sh.castShadow = sh.receiveShadow = true; P.add(sh);
    const cp = new THREE.Mesh(capG, gold ? M.gold : M.trim); cp.position.set(x, y + h - .7, z); cp.castShadow = true; P.add(cp);
    for (let i = 0; i < 8; i++){ const a = i / 8 * Math.PI * 2, lf = new THREE.Mesh(new THREE.SphereGeometry(.13, 8, 6), gold ? M.gold : M.trim); lf.scale.set(1, 1.4, .6); lf.position.set(x + Math.cos(a) * .36, y + h - .5, z + Math.sin(a) * .36); lf.rotation.y = -a; P.add(lf); }
    box(1.05, .2, 1.05, gold ? M.gold : M.trim, x, y + h - .1, z, P);
  }
  // شباك مقوّس (إحداثيات واجهة محلية: u أفقي، v رأسي، n للخارج)
  function archWin(F, u, v0, w, h, o){
    o = o || {}; const r = w / 2, R = r + .26, vs = v0 + h - r;
    const sh = new THREE.Shape(); sh.moveTo(-R, -.05); sh.lineTo(-R, vs - v0); sh.absarc(0, vs - v0, R, Math.PI, 0, true); sh.lineTo(R, -.05); sh.lineTo(-R, -.05);
    const hole = new THREE.Path(); hole.moveTo(-r, 0); hole.lineTo(-r, vs - v0); hole.absarc(0, vs - v0, r, Math.PI, 0, true); hole.lineTo(r, 0); hole.lineTo(-r, 0); sh.holes.push(hole);
    const fg = new THREE.ExtrudeGeometry(sh, { depth: .24, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 1, curveSegments: 20 }); scaleUV(fg, .4, .4);
    const fr = new THREE.Mesh(fg, M.trim); fr.position.set(u, v0, 0); fr.castShadow = fr.receiveShadow = true; F.add(fr);
    const gs = new THREE.Shape(); gs.moveTo(-r, 0); gs.lineTo(-r, vs - v0); gs.absarc(0, vs - v0, r, Math.PI, 0, true); gs.lineTo(r, 0); gs.lineTo(-r, 0);
    const gl = new THREE.Mesh(new THREE.ShapeGeometry(gs, 20), o.gm || M.glass); gl.position.set(u, v0, .04); F.add(gl);
    const fm = M.wood;
    box(.07, h, .06, fm, u, v0 + h / 2, .08, F); box(w, .07, .06, fm, u, vs, .08, F);
    for (let k = 1; k < 3; k++) box(w, .04, .05, fm, u, v0 + k * (vs - v0) / 3, .08, F);
    for (let k = 1; k < 4; k++){ const a = k / 4 * Math.PI; box(.04, r, .05, fm, u + Math.cos(a) * r / 2, vs + Math.sin(a) * r / 2, .08, F).rotation.z = a - Math.PI / 2; }
    box(.42, .62, .36, M.trim, u, v0 + h + .22, .12, F);                                  // حجر المفتاح
    box(w + .75, .16, .42, M.trim, u, v0 - .1, .18, F);                                   // جلسة
    if (o.orn){ const sw = new THREE.Mesh(new THREE.TorusGeometry(.32, .07, 8, 20, Math.PI), M.trim); sw.rotation.z = Math.PI; sw.position.set(u, v0 + h + .75, .1); F.add(sw); const md = new THREE.Mesh(new THREE.SphereGeometry(.16, 12, 8), M.trim); md.scale.z = .5; md.position.set(u, v0 + h + .75, .14); F.add(md); }
    if (o.bal){ box(w + .9, .14, .7, M.trim, u, v0 - .05, .35, F); balRun(F, u - w / 2 - .35, .62, u + w / 2 + .35, .62, v0 + .02, .8); }
  }
  function face(x, z, ry, P){ const F = new THREE.Group(); F.position.set(x, 0, z); F.rotation.y = ry; (P || root).add(F); return F; }
  function grooves(F, fw, v0, v1, gaps){ for (let v = v0; v < v1; v += .52){ let segs = [[-fw / 2, fw / 2]];
      gaps.filter(g => v > g[2] - .3 && v < g[3] + .5).forEach(g => { const out = []; segs.forEach(([a, b]) => { if (g[1] <= a || g[0] >= b) out.push([a, b]); else { if (g[0] > a) out.push([a, g[0]]); if (g[1] < b) out.push([g[1], b]); } }); segs = out; });
      segs.forEach(([a, b]) => { if (b - a > .2) box(b - a, .06, .03, M.groove, (a + b) / 2, v, .01, F, 1); }); } }
  function lantern(P, x, y, z, ry){ const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry || 0; P.add(g);
    box(.06, .06, .34, M.iron, 0, .1, .17, g); box(.26, .06, .26, M.iron, 0, .34, .36, g); box(.2, .34, .2, M.lamp, 0, .14, .36, g); box(.24, .04, .24, M.iron, 0, -.05, .36, g);
    const c = new THREE.Mesh(new THREE.ConeGeometry(.2, .18, 4), M.iron); c.rotation.y = Math.PI / 4; c.position.set(0, .46, .36); g.add(c); lamps.push(g); }

  /* ---------- الأرضيات والساحة ---------- */
  const lawn = new THREE.Mesh(scaleUV(new THREE.PlaneGeometry(44, 40), 2.2, 2), M.grass); lawn.rotation.x = -Math.PI / 2; lawn.position.set(0, .006, 3.5); lawn.receiveShadow = true; root.add(lawn);
  const plaza = new THREE.Mesh(scaleUV(new THREE.PlaneGeometry(30, 12.6), 3, 1.3), M.plaza); plaza.rotation.x = -Math.PI / 2; plaza.position.set(0, .012, 16.7); plaza.receiveShadow = true; root.add(plaza);
  const ring = new THREE.Mesh(scaleUV(new THREE.PlaneGeometry(43, 4), 4, .4), M.plaza); ring.rotation.x = -Math.PI / 2; ring.position.set(0, .011, -12.2); root.add(ring);
  const out = new THREE.Mesh(scaleUV(new THREE.PlaneGeometry(60, 4.4), 6, .44), M.plaza); out.rotation.x = -Math.PI / 2; out.position.set(0, .013, 25.4); out.receiveShadow = true; root.add(out);

  /* ---------- الكتلة الرئيسية ---------- */
  const PW = 7.8, PX = W / 2 - PW / 2 + .4, HX = PX - PW / 2;   // الأجنحة الركنية
  box(W + .8, PL, D + .8, M.granite, 0, PL / 2, 0, root);
  box(W - PW * 2 + .8, FH + .6, D, M.wall, 0, Y1 + FH / 2 - .3 + .3, 0, root, 3);   // الدور الأول (يشكّل سقف القاعة)
  cornice(root, 0, 0, W - PW * 2 + .8, D, Y2, true);
  box(W - PW * 2 + .8, .6, D, M.wall, 0, Y1 - .1, 0, root);                              // بلاطة
  for (const s of [-1, 1]){
    const hp = Y2 + .9;
    box(PW, hp - PL, D + 1.8, M.wall, s * PX, PL + (hp - PL) / 2, 0, root, 3);
    box(PW + .4, .4, D + 2.2, M.trim, s * PX, Y1, 0, root);
    cornice(root, s * PX, 0, PW, D + 1.8, hp, true);
    balRect(root, s * PX, 0, PW - .2, D + 1.4, hp + .73);
    for (const zz of [-1, 1]) for (const xx of [-1, 1]) { box(.7, hp - PL, .7, M.trim, s * PX + xx * (PW / 2 - .1), PL + (hp - PL) / 2, zz * (D / 2 + .9), root); }
  }
  balRect(root, 0, 0, W - PW * 2 + .4, D - .4, Y2 + .73, 3.4);

  // الملحق العلوي (بلفيدير)
  const AW = 9, AD = 7, AH = 3.6, AZ = -3;
  box(AW, AH, AD, M.wall, 0, Y2 + .73 + AH / 2, AZ, root, 3); cornice(root, 0, AZ, AW, AD, Y2 + .73 + AH, false); balRect(root, 0, AZ, AW - .4, AD - .4, Y2 + .73 + AH + .73, 2.3);
  const AF = face(0, AZ + AD / 2, 0); for (const u of [-2.6, 0, 2.6]) archWin(AF, u, Y2 + 1.3, 1.3, 2.4, {});

  /* ---------- الرواق الأمامي ---------- */
  const RW = 11, RD = 3.4, RZ = D / 2 + RD / 2;
  // دور أرضي مجوّف (دهليز)
  const Fv = face(0, D / 2 + RD, 0);
  box(RW, PL, RD, M.granite, 0, PL / 2, RZ, root);
  const door = [-1.5, 1.5, PL, PL + 3.9];
  for (const [a, b] of [[-RW / 2, door[0]], [door[1], RW / 2]]) box(b - a, FH, .5, M.wall, (a + b) / 2, PL + FH / 2, -.25, Fv, 3);
  box(door[1] - door[0], FH - 3.9, .5, M.wall, 0, door[3] + (FH - 3.9) / 2, -.25, Fv);
  for (const s of [-1, 1]) box(.5, FH, RD, M.wall, s * (RW / 2 - .25), PL + FH / 2, RZ, root, 3);
  // إطار البوابة الرئيسية + ضلفتان مفتوحتان
  { const r = 1.5, R = 2.1, sh = new THREE.Shape(); sh.moveTo(-R, 0); sh.lineTo(-R, 2.4); sh.absarc(0, 2.4, R, Math.PI, 0, true); sh.lineTo(R, 0); sh.lineTo(-R, 0);
    const hl = new THREE.Path(); hl.moveTo(-r, 0); hl.lineTo(-r, 2.4); hl.absarc(0, 2.4, r, Math.PI, 0, true); hl.lineTo(r, 0); hl.lineTo(-r, 0); sh.holes.push(hl);
    const eg = new THREE.ExtrudeGeometry(sh, { depth: .35, bevelEnabled: true, bevelSize: .05, bevelThickness: .05, curveSegments: 24 }); const em = new THREE.Mesh(eg, M.trim); em.position.set(0, PL, 0); em.castShadow = true; Fv.add(em);
    box(.5, .8, .45, M.trim, 0, PL + 4.1, .15, Fv);
    for (const sd of [-1, 1]){ const pv = new THREE.Group(); pv.position.set(sd * r, PL, -.35); pv.rotation.y = -sd * 1.3; Fv.add(pv);
      box(r, 3.85, .12, M.wood, -sd * r / 2, 1.93, 0, pv, .8); for (let k = 0; k < 4; k++) box(r * .7, .7, .04, M.gold, -sd * r / 2, .5 + k * .9, .07, pv); }
    for (const sd of [-1, 1]) column(Fv, sd * 3.2, PL, .55, FH, false);
    box(1.2, .9, .9, M.trim, 0, PL - .45 + .45, 1.6, Fv);
    for (let k = 0; k < 3; k++) box(5.4 - k * .4, .3, .6, M.granite, 0, .15 + k * .3, 2.6 - k * .45, Fv);
    lantern(Fv, -2.3, PL + 2.6, .02); lantern(Fv, 2.3, PL + 2.6, .02);
  }
  // شرفة الرواق + أعمدة الدور الأول + جملون مكسور مع خرطوشة
  box(RW + .5, .5, RD + .4, M.trim, 0, Y1 + .05, RZ + .1, root);
  balRun(root, -RW / 2, D / 2 + RD + .1, RW / 2, D / 2 + RD + .1, Y1 + .3); balRun(root, -RW / 2, D / 2 + .2, -RW / 2, D / 2 + RD + .1, Y1 + .3); balRun(root, RW / 2, D / 2 + .2, RW / 2, D / 2 + RD + .1, Y1 + .3);
  for (const x of [-4.6, -1.7, 1.7, 4.6]) column(root, x, Y1 + .3, D / 2 + RD - .45, FH - .3, false);
  box(RW + .3, .75, RD + .2, M.trim, 0, Y2 + .37, RZ + .05, root);
  cornice(root, 0, RZ + .05, RW + .3, RD + .2, Y2 + .75, false);
  { const ped = new THREE.Group(); ped.position.set(0, Y2 + 1.35, D / 2 + RD + .25); root.add(ped);
    for (const sd of [-1, 1]){ const sg = new THREE.TorusGeometry(3.2, .22, 8, 24, .85); const m = new THREE.Mesh(sg, M.trim); m.scale.set(1, .38, 1); m.rotation.z = sd > 0 ? .05 : Math.PI - .9; m.position.set(sd * 2.1, -1.2, 0); m.castShadow = true; ped.add(m); }
    const sh = new THREE.Mesh(new THREE.CylinderGeometry(.75, .75, .3, 28), M.trim); sh.rotation.x = Math.PI / 2; sh.scale.set(1, 1, 1.3); sh.position.set(0, .2, 0); ped.add(sh);
    for (const sd of [-1, 1]){ const sc = new THREE.Mesh(new THREE.TorusGeometry(.38, .1, 8, 18, Math.PI * 1.5), M.trim); sc.position.set(sd * .95, .2, .05); sc.rotation.z = sd > 0 ? -1 : Math.PI + 1; ped.add(sc);
      const lf = new THREE.Mesh(new THREE.SphereGeometry(.28, 12, 8), M.trim); lf.scale.set(1.6, .7, .5); lf.position.set(sd * 1.7, -.2, .05); lf.rotation.z = sd * .4; ped.add(lf); }
    const cr = new THREE.Mesh(urnG, M.trim); cr.position.set(0, .95, 0); cr.scale.setScalar(1.1); ped.add(cr); }

  /* ---------- النوافذ والواجهات ---------- */
  const gm = M.glassT;
  // الواجهة الأمامية — الجزء الأوسط (جدار أرضي بفتحات حقيقية)
  { const F = face(0, D / 2, 0), fw = W - PW * 2 + .8, holes = [[-5.5, 5.5, PL, PL + 3.9]];
    for (const u of [-6.6]) { archWin(F, u, PL + .7, 1.5, 3.1, { gm, orn: true }); holes.push([u - .75, u + .75, PL + .7, PL + 3.8]); }
    for (const u of [6.6]) { archWin(F, u, PL + .7, 1.5, 3.1, { gm, orn: true }); holes.push([u - .75, u + .75, PL + .7, PL + 3.8]); }
    const xs = [-fw / 2, fw / 2]; holes.forEach(h => xs.push(h[0], h[1])); xs.sort((a, b) => a - b);
    for (let i = 0; i < xs.length - 1; i++){ const a = xs[i], b = xs[i + 1]; if (b - a < .01) continue; const m = (a + b) / 2, hl = holes.find(h => m > h[0] && m < h[1]);
      if (!hl) box(b - a, FH, .5, M.wall, m, PL + FH / 2, -.25, F, 3); else { box(b - a, hl[2] - PL + .001, .5, M.wall, m, PL + (hl[2] - PL) / 2, -.25, F); box(b - a, PL + FH - hl[3], .5, M.wall, m, hl[3] + (PL + FH - hl[3]) / 2, -.25, F); } }
    for (const u of [-6.6, -3, 3, 6.6]) archWin(F, u, Y1 + .55, 1.45, 3.0, { orn: Math.abs(u) > 4 });
    for (const u of [-4.6, 4.6]) lantern(F, u, PL + 2.8, .02);
  }
  // الواجهة الخلفية للجزء الأوسط
  { const F = face(0, -D / 2, Math.PI), fw = W - PW * 2 + .8, holes = [];
    for (const u of [-6, -2, 2, 6]) { archWin(F, u, PL + .7, 1.4, 3.0, { gm }); holes.push([u - .7, u + .7, PL + .7, PL + 3.7]); }
    const xs = [-fw / 2, fw / 2]; holes.forEach(h => xs.push(h[0], h[1])); xs.sort((a, b) => a - b);
    for (let i = 0; i < xs.length - 1; i++){ const a = xs[i], b = xs[i + 1]; if (b - a < .01) continue; const m = (a + b) / 2, hl = holes.find(h => m > h[0] && m < h[1]);
      if (!hl) box(b - a, FH, .5, M.wall, m, PL + FH / 2, -.25, F, 3); else { box(b - a, hl[2] - PL + .001, .5, M.wall, m, PL + (hl[2] - PL) / 2, -.25, F); box(b - a, PL + FH - hl[3], .5, M.wall, m, hl[3] + (PL + FH - hl[3]) / 2, -.25, F); } }
    for (const u of [-6, -2, 2, 6]) archWin(F, u, Y1 + .55, 1.4, 2.9, {});
  }
  // الأجنحة الركنية: نوافذ مزدوجة + بلكونات + تحزيز حجري
  for (const s of [-1, 1]){
    for (const [fz, ry, fwid] of [[D / 2 + .9, 0, PW], [-(D / 2 + .9), Math.PI, PW]]){
      const F = face(s * PX, fz, ry), gaps = [];
      archWin(F, 0, PL + .7, 1.7, 3.2, { orn: true }); gaps.push([-1.2, 1.2, PL + .5, PL + 4.4]);
      for (const u of [-1.05, 1.05]) archWin(F, u, Y1 + .6, 1.35, 2.9, {}); box(4.2, .14, .8, M.trim, 0, Y1 + .48, .4, F); balRun(F, -2, .72, 2, .72, Y1 + .55, .8); gaps.push([-2.2, 2.2, Y1 + .2, Y1 + 4]);
      const ml = new THREE.Mesh(new THREE.SphereGeometry(.42, 14, 10), M.trim); ml.scale.set(1.6, .8, .35); ml.position.set(0, Y2 - .1, .1); F.add(ml);
      grooves(F, fwid - .8, PL + .5, Y2 - .4, gaps);
      for (const u of [-2.9, 2.9]) lantern(F, u, PL + 2.8, .02);
    }
    const F = face(s * (W / 2 + .4), 0, s * Math.PI / 2), gaps = [];
    for (const u of [-6.5, -2.2, 2.2, 6.5]) { archWin(F, u, PL + .7, 1.4, 3.0, {}); archWin(F, u, Y1 + .55, 1.35, 2.9, { bal: Math.abs(u) < 3 }); gaps.push([u - 1.1, u + 1.1, PL + .4, Y2]); }
    grooves(F, 3, PL + .5, Y2 - .4, []);
  }

  /* ---------- القاعة الداخلية ---------- */
  { const IX = HX - .1, IZ = D / 2 - .5, y0 = PL, G = new THREE.Group(); root.add(G);
    const med = document.createElement('canvas'); med.width = med.height = 512; const g = med.getContext('2d');
    g.fillStyle = '#efe7da'; g.fillRect(0, 0, 512, 512); const cx = 256;
    [[240, '#6b5a45'], [226, '#efe7da'], [200, '#b08d57'], [186, '#efe7da'], [150, '#6b5a45'], [138, '#e8dcc6']].forEach(([r, c]) => { g.fillStyle = c; g.beginPath(); g.arc(cx, cx, r, 0, 7); g.fill(); });
    g.fillStyle = '#b08d57'; for (let i = 0; i < 16; i++){ g.save(); g.translate(cx, cx); g.rotate(i / 16 * Math.PI * 2); g.beginPath(); g.moveTo(0, -130); g.lineTo(18, -40); g.lineTo(0, 0); g.lineTo(-18, -40); g.closePath(); g.fill(); g.restore(); }
    g.fillStyle = '#6b5a45'; g.beginPath(); g.arc(cx, cx, 26, 0, 7); g.fill();
    const mt = new THREE.CanvasTexture(med); mt.colorSpace = THREE.SRGBColorSpace;
    const fl = new THREE.Mesh(scaleUV(new THREE.PlaneGeometry(IX * 2, IZ * 2), IX / 2.5, IZ / 2.5), M.marble); fl.rotation.x = -Math.PI / 2; fl.position.y = y0 + .005; fl.receiveShadow = true; G.add(fl);
    const md = new THREE.Mesh(new THREE.CircleGeometry(3.4, 64), new THREE.MeshStandardMaterial({ map: mt, roughness: .12, metalness: .05 })); md.rotation.x = -Math.PI / 2; md.position.set(0, y0 + .01, 3.2); md.receiveShadow = true; G.add(md);
    // سقف بتجاويف وذهب
    for (let x = -IX + 3; x < IX; x += 3) box(.35, .35, IZ * 2, M.ceil, x, Y1 - .55, 0, G);
    for (let z = -IZ + 3; z < IZ; z += 3) box(IX * 2, .35, .35, M.ceil, 0, Y1 - .55, z, G);
    box(IX * 2, .06, .06, M.gold, 0, Y1 - .75, IZ - .1, G); box(IX * 2, .06, .06, M.gold, 0, Y1 - .75, -IZ + .1, G);
    // أعمدة داخلية
    for (const x of [-3.6, 3.6]) for (const z of [-5.5, -1.5, 2.5, 6.5]) column(G, x, y0, z, FH - .55, true);
    // درج إمبراطوري
    const SW = 5, steps = 15, sh = (FH - .6) / steps;
    for (let i = 0; i < steps; i++) box(SW, sh * (i + 1), .42, M.marble, 0, y0 + sh * (i + 1) / 2, -2.8 - i * .42, G);
    for (const sd of [-1, 1]){ const L = Math.hypot(steps * .42, FH - .6), a = Math.atan2(FH - .6, steps * .42);
      const rail = box(.1, .12, L, M.gold, sd * (SW / 2 + .05), y0 + 1.05 + (FH - .6) / 2, -2.8 - steps * .21, G); rail.rotation.x = a;
      const pn = box(.05, .9, L, M.glassT, sd * (SW / 2 + .05), y0 + .5 + (FH - .6) / 2, -2.8 - steps * .21, G); pn.rotation.x = a; pn.castShadow = false; }
    // مرايا ذهبية وألواح جدارية
    for (const sd of [-1, 1]){ box(2.2, 3.2, .08, M.gold, sd * 5.6, y0 + 2.2, -IZ + .05, G); box(1.9, 2.9, .05, M.glass, sd * 5.6, y0 + 2.2, -IZ + .1, G);
      for (const z of [-6, -2, 2, 6]) { box(.05, 2.6, 2.6, M.gold, sd * (IX - .02), y0 + 1.9, z, G); box(.04, 2.4, 2.4, M.inwall, sd * (IX - .04), y0 + 1.9, z, G); } }
    // جلسة استقبال (يسار) وطاولة طعام (يمين)
    const sofa = (P, len, x, z, rot) => { const s = new THREE.Group(); s.position.set(x, y0, z); s.rotation.y = rot; P.add(s);
      box(len, .42, .9, M.sofaL, 0, .21, 0, s); box(len, .16, .8, M.sofaL, 0, .5, .03, s); box(len, .75, .22, M.sofaL, 0, .8, -.36, s);
      box(len + .1, .04, .04, M.gold, 0, 1.18, -.36, s); for (const e of [-1, 1]) box(.2, .65, .9, M.sofaL, e * (len / 2 + .1), .4, 0, s);
      for (let i = 0; i < Math.floor(len / 1); i++) box(.48, .42, .14, M.velvet, -len / 2 + .55 + i, .75, -.2, s); };
    sofa(G, 3.0, -6.2, -.2, 0); sofa(G, 3.0, -6.2, 4.4, Math.PI); sofa(G, 3.2, -IX + .6, 2.1, Math.PI / 2);
    const cp = new THREE.Mesh(new THREE.PlaneGeometry(5, 4.6), M.carpet); cp.rotation.x = -Math.PI / 2; cp.scale.set(.75, .95, 1); cp.position.set(-6.2, y0 + .012, 2.1); G.add(cp);
    const tb = new THREE.Mesh(new THREE.CylinderGeometry(.9, .9, .06, 40), M.glass); tb.position.set(-6.2, y0 + .45, 2.1); G.add(tb); const tl = new THREE.Mesh(new THREE.CylinderGeometry(.25, .45, .42, 20), M.gold); tl.position.set(-6.2, y0 + .21, 2.1); G.add(tl);
    box(1.6, .06, 4.2, M.granite, 6.2, y0 + .78, 2.1, G); for (const z of [.7, 3.5]) box(.25, .75, .25, M.gold, 6.2, y0 + .38, z, G);
    for (const sd of [-1, 1]) for (let k = 0; k < 4; k++){ const ch = new THREE.Group(); ch.position.set(6.2 + sd * 1.15, y0, .6 + k); ch.rotation.y = sd > 0 ? -Math.PI / 2 : Math.PI / 2; G.add(ch);
      box(.5, .08, .5, M.velvet, 0, .5, 0, ch); box(.5, .85, .08, M.velvet, 0, .95, -.24, ch); box(.54, .05, .1, M.gold, 0, 1.4, -.24, ch); for (const a of [-.22, .22]) for (const b of [-.22, .22]) box(.05, .5, .05, M.gold, a, .25, b, ch); }
    // ثريات كبيرة
    for (const [x, z] of [[0, 3.2], [-6.2, 2.1], [6.2, 2.1]]){ const big = x === 0, ch = new THREE.Group(); ch.position.set(x, Y1 - .9, z); G.add(ch);
      box(.04, .6, .04, M.gold, 0, .3, 0, ch);
      [[big ? 1.1 : .7, 0, 14], [big ? .8 : .5, -.45, 10], [big ? .45 : .3, -.85, 7]].forEach(([r, y, n]) => { const rg = new THREE.Mesh(new THREE.TorusGeometry(r, .025, 6, 40), M.gold); rg.rotation.x = Math.PI / 2; rg.position.y = y; ch.add(rg);
        for (let i = 0; i < n; i++){ const a = i / n * Math.PI * 2; const b = new THREE.Mesh(new THREE.SphereGeometry(.06, 8, 6), M.glow); b.position.set(Math.cos(a) * r, y + .06, Math.sin(a) * r); ch.add(b);
          const dr = new THREE.Mesh(new THREE.ConeGeometry(.03, .18, 6), M.glassT); dr.rotation.x = Math.PI; dr.position.set(Math.cos(a) * r, y - .12, Math.sin(a) * r); ch.add(dr); } });
      const cg = new THREE.Mesh(new THREE.SphereGeometry(big ? .22 : .14, 16, 12), M.glow); cg.position.y = -1.1; ch.add(cg); }
    // مزهريات ونباتات
    for (const [x, z] of [[-3, 8.6], [3, 8.6], [-3.4, -9], [3.4, -9]]){ const p = new THREE.Mesh(urnG, M.gold); p.scale.setScalar(1.3); p.position.set(x, y0, z); G.add(p); const pl = new THREE.Mesh(new THREE.IcosahedronGeometry(.55, 1), M.plant); pl.scale.set(1, 1.4, 1); pl.position.set(x, y0 + 1.5, z); pl.castShadow = true; G.add(pl); }
    ctx.inLights.push(...[[0, Y1 - 1.6, 3.2], [-6, Y1 - 1.4, 2], [6, Y1 - 1.4, 2], [0, Y1 - 1.4, -5], [0, Y1 - 1.6, 9]].map(p => { const l = new THREE.PointLight('#ffd6a0', 0, 14, 1.5); l.position.set(p[0], p[1], p[2] + PZ); scene.add(l); nightLights.push(l); return l; }));
  }

  /* ---------- السور الفخم والبوابة ---------- */
  const FZ = 23, BZ = -16, SX = 22, WH = 3.2;
  function fence(x0, z0, x1, z1, gap){
    const L = Math.hypot(x1 - x0, z1 - z0), ang = Math.atan2(x1 - x0, z1 - z0) - Math.PI / 2, g = new THREE.Group(); g.position.set((x0 + x1) / 2, 0, (z0 + z1) / 2); g.rotation.y = ang; root.add(g);
    const segs = gap ? [[-L / 2, gap[0]], [gap[1], L / 2]] : [[-L / 2, L / 2]];
    segs.forEach(([a, b]) => { const w = b - a, m = (a + b) / 2;
      box(w, .55, .7, M.granite, m, .27, 0, g); box(w, WH - .55, .45, M.wall, m, .55 + (WH - .55) / 2, 0, g, 3);
      box(w + .1, .25, .7, M.trim, m, WH + .12, 0, g); balRun(g, a + .3, 0, b - .3, 0, WH + .25, .95); box(w, .16, .62, M.trim, m, WH + 1.25, 0, g);
      const n = Math.max(1, Math.round(w / 2.7));
      for (let k = 0; k <= n; k++){ const x = a + k * w / n; box(.62, WH + 1.3, .72, M.trim, x, (WH + 1.3) / 2, 0, g); box(.74, .14, .84, M.trim, x, WH + 1.37, 0, g); inst(g, 'urn', x, WH + 1.44, 0, 0, .75);
        if (k > 0 && k < n || gap){ lantern(g, x, 2.1, .36); const lb = lantern; } } });
    return g;
  }
  fence(-SX, FZ, -3.4, FZ); fence(3.4, FZ, SX, FZ);
  fence(-SX, BZ, SX, BZ); fence(-SX, BZ, -SX, FZ); fence(SX, BZ, SX, FZ);
  // البوابة الكبرى
  for (const sd of [-1, 1]){ const x = sd * 3.4;
    box(1.7, 6.2, 1.7, M.trim, x, 3.1, FZ, root, 2); box(1.95, .3, 1.95, M.trim, x, 6.35, FZ, root); box(1.5, .4, 1.5, M.trim, x, 6.7, FZ, root); inst(root, 'urn', x, 6.9, FZ, 0, 1.5);
    box(1.9, .7, 1.9, M.granite, x, .35, FZ, root); lantern(root, x, 3.6, FZ + .85); }
  { const sh = new THREE.Shape(), R = 3.4, r = 2.55; sh.moveTo(-R, 4.2); sh.absarc(0, 4.2, R, Math.PI, 0, true); sh.lineTo(R, 6); sh.lineTo(-R, 6); sh.lineTo(-R, 4.2);
    const hl = new THREE.Path(); hl.moveTo(-r, 4.2); hl.absarc(0, 4.2, r, Math.PI, 0, true); hl.lineTo(-r, 4.2); sh.holes.push(hl);
    const ag = new THREE.ExtrudeGeometry(sh, { depth: .7, bevelEnabled: false, curveSegments: 28 }); const am = new THREE.Mesh(ag, M.trim); am.position.set(0, 0, FZ - .35); am.castShadow = true; root.add(am);
    // بوابة حديد مشغول مفتوحة
    for (const sd of [-1, 1]){ const pv = new THREE.Group(); pv.position.set(sd * 2.55, 0, FZ); pv.rotation.y = sd * 1.15; root.add(pv);
      for (let i = 0; i < 13; i++){ const x = -sd * (i + .5) * 2.55 / 13, hh = 4.0 + Math.sqrt(Math.max(0, 1 - Math.pow((i + .5) / 13, 2))) * .0 + (i / 13) * 1.2; box(.05, hh, .05, M.iron, x, hh / 2 + .1, 0, pv); const tip = new THREE.Mesh(new THREE.ConeGeometry(.06, .18, 6), M.gold); tip.position.set(x, hh + .2, 0); pv.add(tip); }
      for (const y of [.5, 1.6, 3.2]) box(2.55, .07, .07, M.iron, -sd * 1.275, y, 0, pv);
      for (let i = 0; i < 3; i++){ const c = new THREE.Mesh(new THREE.TorusGeometry(.32, .03, 6, 20), M.gold); c.position.set(-sd * (.6 + i * .7), 2.4, 0); pv.add(c); } } }
  // نافورة
  { const F = new THREE.Group(); F.position.set(0, 0, 16.6); root.add(F);
    const basin = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.35, .65, 48, 1, true), M.trim); basin.position.y = .32; basin.castShadow = true; F.add(basin);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(3.25, .16, 8, 48), M.trim); rim.rotation.x = Math.PI / 2; rim.position.y = .66; F.add(rim);
    const wt = new THREE.Mesh(new THREE.CircleGeometry(3.2, 48), M.water); wt.rotation.x = -Math.PI / 2; wt.position.y = .52; F.add(wt);
    const st = new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [.6, 0], [.4, .3], [.3, 1.4], [1.3, 1.6], [1.35, 1.75], [.25, 1.8], [.2, 2.6], [.7, 2.75], [.72, 2.85], [.15, 2.9], [.1, 3.4], [0, 3.6]].map(p => new THREE.Vector2(p[0], p[1])), 32), M.trim); st.position.y = .5; st.castShadow = true; F.add(st);
    for (const [r, y] of [[1.28, 2.24], [.68, 3.34]]){ const w2 = new THREE.Mesh(new THREE.CircleGeometry(r, 32), M.water); w2.rotation.x = -Math.PI / 2; w2.position.y = y; F.add(w2); }
    const jet = new THREE.Mesh(new THREE.CylinderGeometry(.02, .07, 1.1, 8), new THREE.MeshStandardMaterial({ color: '#e8f4ff', transparent: true, opacity: .55, emissive: '#9ad0ff', emissiveIntensity: .2 })); jet.position.y = 4.6; F.add(jet);
    ctx.water = jet; }
  // تنسيق: سياج أخضر، نخيل، أصص
  for (const sd of [-1, 1]){ box(.8, .9, 9, M.hedge, sd * 7, .45, 16.8, root); box(.8, .9, 9, M.hedge, sd * 13.5, .45, 16.8, root); }
  for (const x of [-18, -10, 10, 18]) ctx.palm(x, 17.5 + PZ, 1.05, root, -PZ);
  for (const x of [-19, 19]) for (const z of [-11, -2, 7]) ctx.palm(x, z + PZ, 1.1, root, -PZ);
  for (let x = -20; x <= 20; x += 4.5) if (Math.abs(x) > 4.5) { const p = new THREE.Mesh(urnG, M.trim); p.scale.setScalar(1.15); p.position.set(x, 0, FZ - 1.1); root.add(p); ctx.palm(x, FZ - 1.1 + PZ, .32, root, -PZ, .85); }

  flushInst();
  // إنارة واجهات ليلية
  [[-12, 12.2], [12, 12.2], [-4.6, 13.6], [4.6, 13.6], [-1.7, 14], [1.7, 14], [-12, -11.5], [12, -11.5]].forEach(([x, z]) => { const l = new THREE.SpotLight('#ffcf8f', 0, 22, .5, .55, 1.3); l.position.set(x, .4, z + PZ); l.target.position.set(x, 9, (z > 0 ? 10 : -10) + PZ); scene.add(l, l.target); nightLights.push(l, l.target); });
  const gl1 = new THREE.PointLight('#ffc27a', 0, 18, 1.4); gl1.position.set(0, 3, FZ + 1.5 + PZ); scene.add(gl1); nightLights.push(gl1);
  ctx.lamps = lamps;
}
