/* Dựng mặt: vẽ lại hai mắt cho nhìn cùng hướng, nắn nét mặt, đổi màu, thêm dấu. Chạy hoàn toàn trên máy. */
(function () {
  const IDS = [33,246,161,160,159,158,157,173,133,155,154,153,145,144,163,7,362,398,384,385,386,387,388,466,263,249,390,373,374,380,381,382,70,63,105,66,107,336,296,334,293,300,168,6,4,1,2,98,327,129,358,61,40,37,0,267,270,291,321,314,17,84,91,13,14,152,148,377,150,379,172,397,58,288,132,361,234,454,50,280,10,151,9,8,205,425];
  const O = {}; IDS.forEach((v, i) => { if (!(v in O)) O[v] = i; });
  const M = window.TKM || {};
  const E1 = [33, 246, 161, 160, 159, 158, 157, 173, 133, 155, 154, 153, 145, 144, 163, 7], E2 = [362, 398, 384, 385, 386, 387, 388, 466, 263, 249, 390, 373, 374, 380, 381, 382];
  const VEMAT = { mc_m3: 1 }; // chỉ mặt này còn vẽ lại mắt; mặt mới giữ mắt gốc của tranh cho có hồn
  const NHIN = {};
  const kep = (x, a, b) => x < a ? a : x > b ? b : x, hx = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)), tron = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), css = (c, a) => 'rgba(' + c.map(v => Math.round(kep(v, 0, 255))).join(',') + ',' + (a == null ? 1 : a) + ')';
  const cong = (a, b, k) => [a[0] + b[0] * (k == null ? 1 : k), a[1] + b[1] * (k == null ? 1 : k)], tru = (a, b) => [a[0] - b[0], a[1] - b[1]], dai = a => Math.hypot(a[0], a[1]), giua = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], cham = (a, b) => a[0] * b[0] + a[1] * b[1];
  const khung = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

  function moc(k, W, H) { const m = M[k]; if (!m) return null; return id => { const i = O[id] * 2; return [m[i] / 1000 * W, m[i + 1] / 1000 * H]; }; }
  function truc(p) { // hệ trục khuôn mặt
    const a = giua(p(33), p(133)), b = giua(p(362), p(263)), d = tru(b, a), l = dai(d), x = [d[0] / l, d[1] / l], y = [-x[1], x[0]], cao = dai(tru(p(152), p(10)));
    const t = cham(tru(p(1), p(234)), x) / Math.max(1, cham(tru(p(454), p(234)), x));
    return { a, b, x, y, cao, rong: dai(tru(p(454), p(234))), quay: kep(t - .5, -.4, .4), giua: giua(a, b) };
  }
  function cong2(x, q, dong) { // đường cong trơn qua các điểm
    const n = q.length; if (dong) { const s = giua(q[n - 1], q[0]); x.moveTo(s[0], s[1]); for (let i = 0; i < n; i++) { const e = giua(q[i], q[(i + 1) % n]); x.quadraticCurveTo(q[i][0], q[i][1], e[0], e[1]); } x.closePath(); return; }
    x.moveTo(q[0][0], q[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? q[n - 1] : giua(q[i], q[i + 1]); x.quadraticCurveTo(q[i][0], q[i][1], e[0], e[1]); }
  }
  function net(x, q, d, mau) { // nét mực hai đầu nhọn
    const n = q.length, t = [], u = [];
    for (let i = 0; i < n; i++) { const a = q[Math.max(0, i - 1)], b = q[Math.min(n - 1, i + 1)], v = tru(b, a), l = dai(v) || 1, w = d(i / (n - 1)) / 2; t.push([q[i][0] - v[1] / l * w, q[i][1] + v[0] / l * w]); u.push([q[i][0] + v[1] / l * w, q[i][1] - v[0] / l * w]); }
    x.beginPath(); cong2(x, t); const r = u.reverse(); x.lineTo(r[0][0], r[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? r[n - 1] : giua(r[i], r[i + 1]); x.quadraticCurveTo(r[i][0], r[i][1], e[0], e[1]); } x.closePath(); x.fillStyle = mau; x.fill();
  }
  function daQuanh(x, c, r) { // màu da quanh một điểm, bỏ nét mực
    const s = Math.max(4, Math.round(r)), d = x.getImageData(Math.round(c[0] - s), Math.round(c[1] - s), s * 2, s * 2).data, a = [];
    for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 200) a.push([d[i], d[i + 1], d[i + 2]]); a.sort((p, q) => p[0] + p[1] + p[2] - q[0] - q[1] - q[2]);
    return a.length ? a[Math.floor(a.length * .7)] : [200, 170, 150];
  }

  function veMat(x, p, T, k, d) {
    const nn = NHIN[k] || {}, mau = d.matMau ? hx(d.matMau) : [56, 40, 32], he = 1 + (d.mo || 0) * .32, mats = [];
    for (const [E, trai] of [[E1, 1], [E2, 0]]) {
      let q = E.map(p); const a = q[0], b = q[8], v = tru(b, a), w = dai(v), ex = [v[0] / w, v[1] / w], ey = [-ex[1], ex[0]], g = giua(a, b);
      let P = q.map(z => { const r = tru(z, g); return [cham(r, ex), cham(r, ey)]; });
      let tren = 0, duoi = 0; P.forEach(z => { tren = Math.min(tren, z[1]); duoi = Math.max(duoi, z[1]); });
      const can = w * .30, h0 = duoi - tren, kx = 1.05, kc = Math.max(1, can / h0) * (nn.cao || 1);
      P = P.map(z => [z[0] * kx, z[1] * Math.min(kc, 2) * (z[1] > 0 ? 1.12 : 1.0) * he]);
      tren = 0; duoi = 0; P.forEach(z => { tren = Math.min(tren, z[1]); duoi = Math.max(duoi, z[1]); });
      const ra = z => [g[0] + ex[0] * z[0] + ey[0] * z[1], g[1] + ex[1] * z[0] + ey[1] * z[1]];
      mats.push({ P, w, ex, ey, g, ra, tren, duoi, trai, da: daQuanh(x, cong(p(trai ? 50 : 280), T.y, -T.cao * .02), T.cao * .03) });
    }
    const wm = Math.max(mats[0].w, mats[1].w), hm = (mats[0].duoi - mats[0].tren + mats[1].duoi - mats[1].tren) / 2;
    const r0 = Math.max(wm * .215, Math.min(hm * .6, wm * .265)), nhin = kep(-T.quay * .55 + (d.liec || 0) * .5, -.55, .55);
    for (const m of mats) {
      const hep = kep(m.w / wm, .72, 1), sang = (m.da[0] * .3 + m.da[1] * .59 + m.da[2] * .11), l = kep(sang * 1.1 + 16, 70, 238), trang = tron([l, l, l], m.da, .16), Q = m.P.map(m.ra), n8 = i => Q[i % 16];
      // xoá mắt cũ: phủ da mỏng quanh khe mắt rồi vẽ lại
      x.save(); x.beginPath(); cong2(x, m.P.map(z => m.ra([z[0] * .96, z[1] > 0 ? z[1] * 1.42 + m.w * .015 : z[1] * .9])), 1); x.fillStyle = css(tron(m.da, [60, 40, 40], .12)); x.fill(); x.restore();
      x.save(); x.beginPath(); cong2(x, Q, 1); x.clip(); x.fillStyle = css(trang); x.fillRect(m.g[0] - m.w, m.g[1] - m.w, m.w * 2, m.w * 2);
      const tam = m.ra([nhin * m.w * .5, (m.tren + m.duoi) * .5 - (m.duoi - m.tren) * .06]), rx = r0 * hep, ry = r0, go = Math.atan2(m.ex[1], m.ex[0]);
      const el = (cx, cy, a, b) => { x.beginPath(); x.ellipse(cx, cy, a, b, go, 0, 7); };
      el(tam[0], tam[1], rx, ry); x.fillStyle = css(tron(mau, [12, 12, 12], .72)); x.fill();
      el(tam[0], tam[1], rx * .84, ry * .86); const gr = x.createLinearGradient(tam[0], tam[1] - ry, tam[0], tam[1] + ry), ts = kep(sang / 190, .55, 1.1); gr.addColorStop(0, css(tron(mau, [10, 10, 10], .55))); gr.addColorStop(.55, css(mau.map(v => v * ts))); gr.addColorStop(1, css(tron(mau, [255, 255, 255], .38).map(v => v * ts))); x.fillStyle = gr; x.fill();
      el(tam[0], tam[1], rx * .4, ry * .42); x.fillStyle = '#0b0b0b'; x.fill();
      const bg = x.createLinearGradient(m.ra([0, m.tren])[0], m.ra([0, m.tren])[1], m.ra([0, m.duoi])[0], m.ra([0, m.duoi])[1]); bg.addColorStop(0, 'rgba(14,14,20,.62)'); bg.addColorStop(.42, 'rgba(14,14,20,0)'); x.fillStyle = bg; x.fillRect(m.g[0] - m.w, m.g[1] - m.w, m.w * 2, m.w * 2);
      el(tam[0] - rx * .34, tam[1] - ry * .3, rx * .2, ry * .2); x.fillStyle = 'rgba(255,255,255,' + kep(sang / 200, .45, .95) + ')'; x.fill(); x.restore();
      const tr = m.trai ? [0, 1, 2, 3, 4, 5, 6, 7, 8] : [0, 1, 2, 3, 4, 5, 6, 7, 8], ng = m.trai ? -1 : 1, mi = tr.map(n8), duoiQ = [8, 9, 10, 11, 12, 13, 14, 15, 16].map(n8);
      const ngoai = m.trai ? 0 : 1, keo = cong(cong(Q[m.trai ? 0 : 8], m.ex, ng * m.w * .13), m.ey, -m.w * .05); m.trai ? mi.unshift(keo) : mi.push(keo);
      net(x, mi, t => m.w * (.03 + .075 * Math.pow(Math.sin(Math.PI * kep(ngoai ? .1 + t * .8 : .1 + t * .8, 0, 1)), .7)), '#15130f');
      net(x, duoiQ, t => m.w * .032 * Math.sin(Math.PI * t), 'rgba(24,18,16,.75)');
      m.tam = tam; m.r = r0;
    }
    return mats;
  }

  const NG = new Float32Array(512); { let s = 7; for (let i = 0; i < 512; i++) { s = s * 16807 % 2147483647; NG[i] = s / 2147483647; } }
  function soi(t) { const f = z => { z = (z % 512 + 512) % 512; const i = z | 0, a = z - i; return NG[i] + (NG[(i + 1) & 511] - NG[i]) * a; }; return kep((f(t) * .55 + f(t * 2.7 + 91) * .45 - .28) * 2, 0, 1); }
  function doiMau(ctx, W, H, mask, d, dinh) {
    const co = d.tocMau || d.aoMau || d.daMau; if (!co || !mask) return;
    const mc = khung(W, H), mx = mc.getContext('2d', { willReadFrequently: true }); mx.imageSmoothingQuality = 'high'; mx.drawImage(mask, 0, 0, W, H);
    const lo8 = khung(Math.max(1, W >> 4), Math.max(1, H >> 4)), l8 = lo8.getContext('2d'); l8.imageSmoothingQuality = 'high'; l8.fillStyle = '#fff'; l8.fillRect(0, 0, W, H); l8.drawImage(ctx.canvas, 0, 0, lo8.width, lo8.height); const bc = khung(W, H), b2 = bc.getContext('2d', { willReadFrequently: true }); b2.imageSmoothingQuality = 'high'; b2.drawImage(lo8, 0, 0, W, H); const mo = b2.getImageData(0, 0, W, H).data;
    const m = mx.getImageData(0, 0, W, H).data, im = ctx.getImageData(0, 0, W, H), a = im.data;
    const viec = [[0, d.tocMau], [1, d.daMau], [2, d.aoMau]].filter(v => v[1]).map(v => { // khoảng sáng tối riêng từng vùng
      const h = new Uint32Array(256); let n = 0; const tb = [0, 0, 0]; for (let i = 0; i < a.length; i += 12) if (m[i + v[0]] > 200 && a[i + 3] > 200) { const l = (a[i] * 77 + a[i + 1] * 151 + a[i + 2] * 28) >> 8; h[l]++; n++; if (l > 90) { tb[0] += a[i]; tb[1] += a[i + 1]; tb[2] += a[i + 2]; } }
      let s = 0, lo = 0, hi = 255; for (let i = 0; i < 256; i++) { s += h[i]; if (s < n * .06) lo = i; if (s < n * .95) hi = i; } const T = hx(v[1]), L = (T[0] * 77 + T[1] * 151 + T[2] * 28) / 65280, bang = [];
      const q = tb[0] + tb[1] + tb[2] || 1, r = v[0] === 1 ? T.map((c, i) => kep(c / Math.max(60, daTb(tb, h, i)), .35, 1.7)) : null;
      for (let l = 0; l < 256; l++) { const t = Math.pow(kep((l - lo) / Math.max(24, hi - lo), 0, 1), .85), toi = tron([16, 17, 19], T, .3), c = t < .5 ? tron(toi, T.map(z => z * .82), t * 2) : tron(T.map(z => z * .82), tron(T, [255, 255, 255], .18 + L * .25), t * 2 - 1); bang.push(t < .1 ? tron([18, 19, 20], c, t * 10) : c); }
      return { i: v[0], bang, r, lo, d: Math.max(24, hi - lo), nang: v[0] === 1 ? 0 : 95 * kep(L * 1.6 + .25, 0, 1) };
    });
    function daTb(tb, h, i) { let n = 0; for (let l = 91; l < 256; l++) n += h[l]; return tb[i] / Math.max(1, n); }
    for (let i = 0; i < a.length; i += 4) { if (!a[i + 3]) continue; const l = (a[i] * 77 + a[i + 1] * 151 + a[i + 2] * 28) >> 8;
      for (const v of viec) { const w = kep((m[i + v.i] - 38) / 105, 0, 1); if (w < .02) continue; if (v.r) { const k = w * kep((l - 24) / 50, 0, 1); for (let c = 0; c < 3; c++) a[i + c] += (Math.min(250, a[i + c] * v.r[c]) - a[i + c]) * k; } else { const mt = kep(((mo[i] * 77 + mo[i + 1] * 151 + mo[i + 2] * 28 >> 8) - v.lo) / v.d, 0, 1), n = kep(1 - mt * 2.2, 0, 1); let ll = l; if (n > 0 && v.nang) { const j = i >> 2, X = j % W - dinh[0], Y = (j / W | 0) - dinh[1], r = Math.hypot(X, Y), g = v.i ? .5 : soi(Math.atan2(X, Y) * 34 + Math.sin(r / dinh[2] * 5) * .9); ll = l + v.nang / 255 * v.d * n * (.55 + 1.15 * g); } const b = v.bang[Math.min(255, Math.round(ll))]; for (let c = 0; c < 3; c++) a[i + c] += (b[c] - a[i + c]) * w; } } }
    ctx.putImageData(im, 0, 0);
  }

  function veMoi(x, p, T, mau) { x.save(); x.beginPath(); cong2(x, [61, 40, 37, 0, 267, 270, 291, 321, 314, 17, 84, 91].map(p), 1); x.globalCompositeOperation = 'source-atop'; x.filter = 'none'; x.globalAlpha = .55; x.fillStyle = mau; x.fill(); x.restore(); net(x, [p(61), p(13), p(291)], t => T.cao * .008 * Math.sin(Math.PI * kep(t, .05, .95)), 'rgba(24,14,14,.8)'); }

  const SON = '#c02a1c';
  function dau(x, p, T, d, mats, mask) {
    const D = d.dau || [], f = T.cao, tr = cong(p(9), tru(p(151), p(9)), .5), X = (c, a, b) => cong(cong(c, T.x, a * f), T.y, b * f), Z = 1.55, hep = 1 - Math.abs(T.quay) * 1.1; x.save(); x.globalCompositeOperation = 'source-atop'; x.lineJoin = x.lineCap = 'round';
    const mau = d.dauMau || SON;
    const la = (c, a, dl, r) => { dl *= Z; r *= Z * 1.1; const u = [Math.sin(a), -Math.cos(a)], q = X(c, u[0] * dl * hep, u[1] * dl), v = [Math.cos(a) * r, Math.sin(a) * r], g = X(c, u[0] * dl * .5 * hep, u[1] * dl * .5); x.beginPath(); x.moveTo(c[0], c[1]); let z = X(g, v[0] * hep, v[1]); x.quadraticCurveTo(z[0], z[1], q[0], q[1]); z = X(g, -v[0] * hep, -v[1]); x.quadraticCurveTo(z[0], z[1], c[0], c[1]); x.fill(); };
    if (D.includes('chusa')) { x.fillStyle = mau; la(X(tr, 0, .032), 0, .075, .02); }
    if (D.includes('sen')) { x.fillStyle = mau; const c = X(tr, 0, .035); la(c, 0, .062, .024); la(c, .85, .052, .019); la(c, -.85, .052, .019); [[0, .016], [.02, .008], [-.02, .008]].forEach(z => { x.beginPath(); const e = X(c, z[0] * hep, z[1]); x.arc(e[0], e[1], f * .0062, 0, 7); x.fill(); }); }
    if (D.includes('nguyet')) { const c = X(tr, 0, -.005); x.fillStyle = mau; x.beginPath(); x.ellipse(c[0], c[1], f * .046 * hep, f * .046, 0, .3, Math.PI - .3); const e = X(c, 0, -.017); x.ellipse(e[0], e[1], f * .042 * hep, f * .041, 0, Math.PI - .15, .15, true); x.fill(); la(X(c, 0, .004), 0, .032, .008); }
    if (D.includes('mat3')) { const c = X(tr, 0, 0), q = [X(c, 0, -.075), X(c, .034 * hep, 0), X(c, 0, .075), X(c, -.034 * hep, 0)]; x.beginPath(); cong2(x, q, 1); x.fillStyle = '#e8dcc6'; x.fill(); x.save(); x.clip(); x.beginPath(); x.arc(c[0], c[1], f * .02, 0, 7); x.fillStyle = mau; x.fill(); x.beginPath(); x.arc(c[0], c[1], f * .009, 0, 7); x.fillStyle = '#0b0b0b'; x.fill(); x.restore(); net(x, [X(c, 0, -.07), X(c, .036 * hep, 0), X(c, 0, .07)], t => f * .009 * Math.sin(Math.PI * kep(t, .08, .92)), '#17130f'); net(x, [X(c, 0, -.07), X(c, -.036 * hep, 0), X(c, 0, .07)], t => f * .009 * Math.sin(Math.PI * kep(t, .08, .92)), '#17130f'); }
    const gan = T.quay > 0 ? 0 : 1, m = mats[gan], ng = gan ? 1 : -1;
    if (D.includes('seo')) { const q = [X(m.g, ng * .035, -.13), X(m.g, ng * .022, -.05), X(m.g, ng * .03, .05), X(m.g, ng * .012, .15)]; net(x, q, t => f * .032 * Math.sin(Math.PI * kep(t, .06, .94)), 'rgba(128,40,32,.9)'); net(x, q.map(z => X(z, .005, 0)), t => f * .008 * Math.sin(Math.PI * t), 'rgba(255,214,196,.65)'); }
    if (D.includes('le')) mats.forEach(z => net(x, [X(z.tam, 0, .035), X(z.tam, .004, .1), X(z.tam, -.003, .17), X(z.tam, .002, .235)], t => f * .026 * (1 - t * .75), 'rgba(150,20,16,.9)'));
    if (D.includes('notruoi')) { const c = X(m.g, ng * .045, .065); x.beginPath(); x.arc(c[0], c[1], f * .0075, 0, 7); x.fillStyle = '#15110f'; x.fill(); }
    if (D.includes('van')) { mats.forEach((z, i) => { const s = i ? 1 : -1; [[.05, .03, .09, .1, .075, .19], [.02, .045, .03, .13, .06, .22], [.075, -.01, .13, .02, .15, .09]].forEach(v => { net(x, [X(z.g, s * v[0] * hep, v[1]), X(z.g, s * (v[0] + v[2]) * .5 * hep, (v[1] + v[3]) * .5 + .012), X(z.g, s * v[2] * hep * .8, v[3]), X(z.g, s * v[4] * hep, v[5])], t => f * .021 * (1 - t * .85), 'rgba(20,10,22,.86)'); }); }); }
    if (D.includes('phanmat')) mats.forEach((z, i) => { const s = i ? 1 : -1, o = X(z.g, s * z.w / f * .5, 0), q = [X(z.g, s * z.w / f * .1, -.026), X(o, 0, -.02), X(o, s * .055, -.045), X(o, s * .02, .008)]; x.globalAlpha = .55; x.beginPath(); cong2(x, q, 1); x.fillStyle = mau; x.fill(); x.globalAlpha = 1; });
    if (D.includes('bit')) { const goc = x, bc = khung(goc.canvas.width, goc.canvas.height); x = bc.getContext('2d'); const a = X(T.a, -.32, -.02), b = X(T.b, .32, -.02), c = X(T.giua, 0, -.0), h = .062, q = [X(a, 0, -h), X(T.a, 0, -h), X(c, 0, -h * .9), X(T.b, 0, -h), X(b, 0, -h)], r = [X(b, 0, h), X(T.b, 0, h * .95), X(c, 0, h * .8), X(T.a, 0, h * .95), X(a, 0, h)]; x.beginPath(); q.concat(r).forEach((z, i) => i ? x.lineTo(z[0], z[1]) : x.moveTo(z[0], z[1])); x.closePath(); x.fillStyle = d.dauMau || '#1b1d20'; x.fill(); net(x, q, () => f * .009, '#100e0c'); net(x, r, () => f * .009, '#100e0c'); net(x, [X(T.a, -.08, -.02), X(c, 0, .005), X(T.b, .06, -.012)], t => f * .006 * Math.sin(Math.PI * t), 'rgba(236,228,211,.3)'); net(x, [X(T.a, -.05, .025), X(c, .02, .03), X(T.b, .09, .02)], t => f * .005 * Math.sin(Math.PI * t), 'rgba(236,228,211,.2)'); if (mask) { x.globalCompositeOperation = 'destination-in'; const u = p(234), v = p(454); x.fillStyle = '#000'; x.beginPath(); x.rect(Math.min(u[0], v[0]) + T.rong * .01, 0, Math.abs(u[0] - v[0]) + T.rong * .12, bc.height); x.fill(); const mc = khung(bc.width, bc.height), my = mc.getContext('2d', { willReadFrequently: true }); my.drawImage(mask, 0, 0, bc.width, bc.height); const a = my.getImageData(0, 0, bc.width, bc.height), q = a.data; for (let i = 0; i < q.length; i += 4) q[i + 3] = 255 - kep((q[i] - 90) * 3, 0, 255); my.putImageData(a, 0, 0); x.drawImage(mc, 0, 0); } goc.drawImage(bc, 0, 0); x = goc; }
    x.restore();
    if (d.phat && !D.includes('bit')) { const c = hx(d.matMau || '#ff5a3c'); x.save(); x.globalCompositeOperation = 'lighter'; mats.forEach((z, i) => { const s = i ? 1 : -1, g = x.createRadialGradient(z.tam[0], z.tam[1], 0, z.tam[0], z.tam[1], z.w * .85); g.addColorStop(0, css(c, .95)); g.addColorStop(.22, css(c, .5)); g.addColorStop(1, css(c, 0)); x.fillStyle = g; x.fillRect(z.tam[0] - z.w, z.tam[1] - z.w, z.w * 2, z.w * 2); net(x, [z.tam, X(z.tam, s * .08, -.012), X(z.tam, s * .17, -.05)], t => f * .022 * (1 - t), css(c, .5)); }); x.restore(); }
  }

  /* nắn: mỗi phép là một chỗ kéo hoặc phóng, mờ dần ra ngoài */
  function phepNan(p, T, d) {
    const f = T.cao, L = [], v = n => (d[n] || 0) * 1.45, keo = (c, r, dx, dy) => L.push([c, r * f, 0, 0, (T.x[0] * dx + T.y[0] * dy) * f, (T.x[1] * dx + T.y[1] * dy) * f]), phong = (c, r, kx, ky) => L.push([c, r * f, kx, ky, 0, 0]);
    const a = T.a, b = T.b, tg = T.quay;
    if (v('matTo')) for (const c of [a, b]) phong(c, .15, v('matTo') * .34, v('matTo') * .34);
    if (v('matCach')) { keo(a, .15, -v('matCach') * .026, 0); keo(b, .15, v('matCach') * .026, 0); }
    if (v('matCao')) for (const c of [a, b]) keo(c, .15, 0, -v('matCao') * .024);
    if (v('matXech')) { keo(p(33), .075, 0, -v('matXech') * .026); keo(p(263), .075, 0, -v('matXech') * .026); keo(p(133), .06, 0, v('matXech') * .01); keo(p(362), .06, 0, v('matXech') * .01); }
    const m1 = p(105), m2 = p(334);
    if (v('mayCao')) for (const c of [m1, m2]) keo(c, .1, 0, -v('mayCao') * .026);
    if (v('mayXech')) { keo(p(107), .07, 0, v('mayXech') * .022); keo(p(336), .07, 0, v('mayXech') * .022); keo(p(70), .08, 0, -v('mayXech') * .02); keo(p(300), .08, 0, -v('mayXech') * .02); }
    if (v('mayDay')) for (const c of [m1, m2]) phong(c, .09, 0, v('mayDay') * .4);
    if (v('muiTo')) phong(giua(p(1), p(2)), .12, v('muiTo') * .3, 0);
    if (v('muiDai')) keo(p(1), .12, 0, v('muiDai') * .03);
    const mg = giua(p(61), p(291));
    if (v('miengRong')) phong(mg, .15, v('miengRong') * .28, 0);
    if (v('moiDay')) phong(mg, .1, 0, v('moiDay') * .36);
    if (v('cuoi')) { keo(p(61), .07, -v('cuoi') * .006, -v('cuoi') * .024); keo(p(291), .07, v('cuoi') * .006, -v('cuoi') * .024); }
    if (v('camDai')) keo(p(152), .2, 0, v('camDai') * .055);
    if (v('camNhon')) { const s = v('camNhon') * .042; keo(p(150), .13, s, 0); keo(p(379), .13, -s, 0); keo(p(172), .14, s * .9, 0); keo(p(397), .14, -s * .9, 0); }
    if (v('ma')) { const s = v('ma') * .03; keo(p(50), .13, -s, 0); keo(p(280), .13, s, 0); keo(p(132), .15, -s * .8, 0); keo(p(361), .15, s * .8, 0); }
    return L;
  }
  function nan(c, L) {
    if (!L.length) return c; const W = c.width, H = c.height, B = 6; let x0 = W, y0 = H, x1 = 0, y1 = 0;
    for (const l of L) { x0 = Math.min(x0, l[0][0] - l[1] * 2.4); x1 = Math.max(x1, l[0][0] + l[1] * 2.4); y0 = Math.min(y0, l[0][1] - l[1] * 2.4); y1 = Math.max(y1, l[0][1] + l[1] * 2.4); }
    x0 = Math.max(0, Math.floor(x0)); y0 = Math.max(0, Math.floor(y0)); x1 = Math.min(W, Math.ceil(x1)); y1 = Math.min(H, Math.ceil(y1)); const w = x1 - x0, h = y1 - y0; if (w < 8 || h < 8) return c;
    const gw = Math.ceil(w / B) + 2, gh = Math.ceil(h / B) + 2, DX = new Float32Array(gw * gh), DY = new Float32Array(gw * gh);
    for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) { const X = x0 + i * B, Y = y0 + j * B; let dx = 0, dy = 0; for (const l of L) { const ax = X - l[0][0], ay = Y - l[0][1], e = (ax * ax + ay * ay) / (l[1] * l[1]); if (e > 5.76) continue; const g = Math.exp(-e) * (e > 4 ? (5.76 - e) / 1.76 : 1); dx += g * (l[4] + ax * l[2] / (1 + l[2] * g)); dy += g * (l[5] + ay * l[3] / (1 + l[3] * g)); } DX[j * gw + i] = dx; DY[j * gw + i] = dy; }
    const x = c.getContext('2d'), S = x.getImageData(x0, y0, w, h), s = S.data, R = x.createImageData(w, h), r = R.data;
    for (let j = 0; j < h; j++) { const gj = (j / B) | 0, fy = j / B - gj; for (let i = 0; i < w; i++) {
      const gi = (i / B) | 0, fx = i / B - gi, q = gj * gw + gi, w0 = (1 - fx) * (1 - fy), w1 = fx * (1 - fy), w2 = (1 - fx) * fy, w3 = fx * fy;
      let u = i - (DX[q] * w0 + DX[q + 1] * w1 + DX[q + gw] * w2 + DX[q + gw + 1] * w3), t = j - (DY[q] * w0 + DY[q + 1] * w1 + DY[q + gw] * w2 + DY[q + gw + 1] * w3); u = kep(u, 0, w - 1.01); t = kep(t, 0, h - 1.01);
      const ui = u | 0, ti = t | 0, a = u - ui, b = t - ti, k = (ti * w + ui) * 4, o = (j * w + i) * 4, k2 = k + w * 4, c0 = (1 - a) * (1 - b) * s[k + 3], c1 = a * (1 - b) * s[k + 7], c2 = (1 - a) * b * s[k2 + 3], c3 = a * b * s[k2 + 7], al = c0 + c1 + c2 + c3;
      if (al > 0) { for (let z = 0; z < 3; z++) r[o + z] = (s[k + z] * c0 + s[k + 4 + z] * c1 + s[k2 + z] * c2 + s[k2 + 4 + z] * c3) / al; r[o + 3] = al; } } }
    x.putImageData(R, x0, y0); return c;
  }

  /* im: hình gốc, mask: mặt nạ (có thể null), d: các chỉnh sửa, s: cỡ (1 là đủ) */
  function dung(im, mask, k, d, s) {
    d = d || {}; const W = Math.round(im.naturalWidth * (s || 1)), H = Math.round(im.naturalHeight * (s || 1)), c = khung(W, H), x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, W, H);
    const p = moc(k, W, H); if (!p) return c; const T = truc(p);
    { const t = p(10); doiMau(x, W, H, mask, d, [t[0] - T.y[0] * T.cao * .18, t[1] - T.y[1] * T.cao * .18, T.cao]); } let mats;
    if (!VEMAT[k]) mats = [T.a, T.b].map((g, i) => ({ g, tam: g, w: dai(tru(p(i ? 263 : 33), p(i ? 362 : 133))) })); else mats = veMat(x, p, T, k, d);
    if (d.moiMau) veMoi(x, p, T, d.moiMau); dau(x, p, T, d, mats, mask); nan(c, phepNan(p, T, d));
    return c;
  }
  window.TKF = { dung, co: k => !!M[k], khuon: (k, W, H) => { const p = moc(k, W, H); if (!p) return null; const T = truc(p); return { x: T.giua[0], y: T.giua[1] + T.cao * .08, cao: T.cao }; } };
})();
