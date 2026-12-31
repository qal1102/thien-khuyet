/* Thiên Khuyết: dòng kiếp. Mọi kiếp nằm trên cùng một dòng thời gian, trong cùng một thiên hạ.
   Chết rồi thì thế giới được cất lại, trôi thêm chừng ấy năm, rồi kiếp sau sinh ra ngay trong đó: núi sông cũ, người cũ già đi, mộ nằm đúng chỗ ngã xuống.
   Hai cách sang kiếp: qua cầu (đầu thai) hoặc đi ngược cầu (trọng sinh về đúng kiếp vừa sống).
   Của cả ô lưu: S.W.dk = { nam, dem, tg:{co,hd,g1,g2}, mat:[], q:{}, nha, tong, cach }. Của một đời: L.dk = { k, n0, gap, cu }, L.tue 0..100, L.nkk nhật ký, L.nd khi trọng sinh.
   Của một người: p.kc = { v, k, gap, xong } là dây nối từ kiếp trước. */
(function (root) {
  "use strict";
  const G = root.TKG || require("./engine.js"), W = root.TKW || require("./gioi.js"), D = root.TKD || require("./data.js"), X = root.TKX || require("./truyen.js"), Q = root.TKNQ || require("./nhanqua.js"), LH = root.TKLH || require("./luanhoi.js"), M = root.TKMD || require("./machchinh.js");
  const S = () => G.state(), L = () => S() && S().L, T = () => W.T && W.T(), rnd = () => G.rnd(), ri = G.ri, pick = G.pick, kep = (x, a, b) => Math.max(a, Math.min(b, x)), may = (p) => rnd() * 100 < p, so = (x) => G.so(x), kq = (...a) => G.kq(...a), lvTa = () => L().r * 4 + L().t, xa = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const loi = (e) => { if (typeof process !== "undefined" && process.env && process.env.TMLOI) throw e; else if (root.TKLT) root.TKLT.ghiLoi(e, "dòng kiếp"); };
  const H = {}, f = W.f, han = (p) => (p.gt === "f" ? "nàng" : "hắn"), Hoa = (s) => s[0].toUpperCase() + s.slice(1), ho = (t) => { const s = String(t || ""), h = D.HO.find((y) => y.includes(" ") && s.startsWith(y + " ")); return h || s.split(" ")[0]; };
  const dk = (H.dk = () => { const w = S().W; return (w.dk = w.dk || { nam: 0, dem: 0, tg: {}, mat: [], q: {} }); });
  const kiepId = (id) => (S().W.kiep || []).find((k) => k.id === id), kiepCuoi = () => { const a = S().W.kiep || []; return a[a.length - 1]; };
  const nay = (H.nay = () => { const l = L(); return Math.round(((l.dk && l.dk.n0) || 0) + Math.max(0, (l.tuoi || 18) - 18)); });
  const canhG = (lv) => G.canh(Math.floor(lv / 4), lv % 4), nhieu = (n) => (n >= 1e6 ? so(n) : Math.round(n).toLocaleString("vi-VN"));

  /* ================= CẤT THẾ GIỚI ================= */
  const loc = (o, ks) => { const r = {}; for (const k of ks) if (o[k] !== undefined && o[k] !== null) r[k] = o[k]; return r; };
  const KN = "id k ten x y lv lk e phe toc v tk mo ky que kq mk md cuop cu tuong".split(" "), KP = "id gt ten anh dm o phe tam lv tu tai xt thich toc chu vc hinh dtu pk v15 dn kc hau giuDo tt".split(" "), KF = "id ten k nha luc mau thu toc diet".split(" ");
  const nen = (s) => { let r = [], c = "0", n = 0; for (let i = 0; i < s.length; i++) { if (s[i] === c) n++; else { r.push(n.toString(36)); c = s[i]; n = 1; } } r.push(n.toString(36)); return r.join(","); };
  const gian = (s, d) => { let r = "", c = "0"; for (const x of String(s || "").split(",")) { r += c.repeat(parseInt(x, 36) || 0); c = c === "0" ? "1" : "0"; } return r.slice(0, d).padEnd(d, "0"); };
  const soId = (id) => +String(id).replace(/^\D+/, "") || 0;
  const ghiGoc = (t) => { if (!t || t.bc) return; const o = { thang: t.thang, dem: t.dem, ng: {}, noi: {}, phe: t.phe.map((p) => loc(p, KF)) }; t.ng.forEach((p) => { if (!p.q) o.ng[p.id] = [p.lv, p.tu, p.o]; }); t.noi.forEach((n) => { o.noi[n.id] = [n.lv, n.phe || 0]; }); t.goc = o; t.gm = []; };
  function gon(t) {
    const r = loc(t, ["v", "g", "hat", "rong", "cao", "thang", "dem", "idMoi", "s", "ox", "oy", "vung", "kq", "tocXong", "sinh", "v15n", "goc", "gm"]);
    r.mu = nen(t.mu || ""); r.biet = t.noi.filter((n) => !n.an).map((n) => n.id);
    r.noi = t.noi.filter((n) => n.k !== "bk").map((n) => { const o = loc(n, KN); if (n.mat && n.ten0) { o.ten = n.ten0; o.do = 1; } return o; });
    r.phe = t.phe.map((p) => loc(p, KF)); r.ng = t.ng.filter((p) => !p.q && !p.chet).map((p) => loc(p, KP)); r.so = r.ng.length;
    if (t.vt) { const v = {}; for (const k in t.vt) if (t.vt[k].kh || t.vt[k].ch) v[k] = { n: {}, kh: t.vt[k].kh, ch: t.vt[k].ch, t: t.vt[k].t }; r.vt = v; }
    return r;
  }
  const choTrong = (t, x, y, r0, r1, min) => { for (let i = 0; i < 160; i++) { const a = rnd() * 6.283, d = r0 + (r1 - r0) * rnd() + i * 0.4, p = { x: Math.round(x + Math.cos(a) * d), y: Math.round(y + Math.sin(a) * d) }; if (p.x < 40 || p.y < 50 || p.x > t.rong - 40 || p.y > t.cao - 50 || W.dat(t, p.x, p.y) === "bien") continue; if (t.noi.some((n) => xa(n, p) < (min || 40))) continue; return p; } return { x: Math.round(x), y: Math.round(y) }; };
  const oGioi = (g, fn) => { const l = L(), cu = l.tg; l.tg = g; try { return fn(l.tgs[g]); } finally { l.tg = cu; } };
  const noiMoi = (t, o) => { const n = Object.assign({ id: "n" + ++t.dem, lk: 2, an: 1, e: W.dat(t, o.x, o.y) }, o); if (n.lv === undefined) n.lv = kep(W.lvVung(n.x, n.y, t), 0, 79); t.noi.push(n); return n; };
  const pheMoi = (t, n, k, luc, mau) => { let i = t.phe.length, id; do id = "f" + i++; while (t.phe.some((p) => p.id === id)); const p = { id, ten: n.ten, k, nha: n.id, luc: Math.round(kep(luc, 20, 95)), qh: 0, mau }; t.phe.push(p); n.phe = id; return p; };
  const nguoiMoi = (g, o, kc) => oGioi(g, (t) => { const n = o.noi || pick(t.noi.filter((q) => ["thanh", "tran", "kinh", "tong", "mon"].includes(q.k))) || t.noi[0], p = W.taoNg({ o: n.id, phe: n.phe, gt: o.gt, lv: kep(Math.round(o.lv), 0, [19, 35, 79][g]) }); p.ten = o.ten; p.tu = Math.max(1, Math.round(o.tuoi || 20)); if (o.tai) p.tai = o.tai; if (o.anh) p.anh = o.anh; if (o.dm) p.dm = o.dm; if (o.tam) p.tam = o.tam; if (o.chu) p.chu = 1; p.kc = kc; return p; });
  const LOAILC = { phe: 0, tap: 1, tam: 2, song: 3, dibien: 4, thien: 5, hondon: 6, thaiso: 6 };

  /* nhật ký của đời này: những chuyện đủ nặng để sau này còn quay lại */
  H.su = (k, p, o) => { const l = L(); if (!l) return; const a = (l.nkk = l.nkk || []); const x = Object.assign({ k }, p ? { ten: p.ten, gt: p.gt, id: p.id } : {}, o || {}); if (a.some((y) => y.k === k && y.ten === x.ten)) return; a.push(x); if (a.length > 14) a.shift(); };
  const matLu0 = W.matLu; W.matLu = function (p) { const r = matLu0.apply(this, arguments); try { if (p) H.su("lu", p); } catch (e) { loi(e); } return r; };
  const chetNg0 = W.chetNg; W.chetNg = function (p) { try { const t = T(); if (p && !p.chet && t && t.goc && t.goc.ng[p.id] && t.gm && t.gm.length < 90) t.gm.push(loc(p, KP)); } catch (e) { loi(e); } return chetNg0.apply(this, arguments); };

  const timTen = (ten) => { const l = L(); for (const t of l.tgs) if (t && !t.bc) { const p = t.ng.find((q) => q.ten === ten && !q.q); if (p) return p; } return null; };
  function keGiet(ly) {
    const l = L(); ly = String(ly || ""); if (/thiên kiếp|lôi/.test(ly)) return { k: "loi" }; if (/thọ/.test(ly)) return { k: "tho" };
    let hop = null; for (const t of l.tgs) if (t && !t.bc) t.ng.forEach((p) => { if (!p.q && ly.includes(p.ten) && (!hop || p.ten.length > hop.ten.length)) hop = p; });
    if (hop) return { k: "nguoi", ten: hop.ten, gt: hop.gt, anh: hop.anh, id: hop.id, p: loc(hop, KP) };
    const m = /(?:dưới tay|dưới kiếm của) ([^,]+)/.exec(ly); return m ? { k: "nguoi", ten: m[1], gt: "m" } : { k: "khac" };
  }

  H.cat = function (mang) {
    const st = S(), l = st && st.L; if (!l || l.daCat || !l.tgs || !l.tgs.some((t) => t && !t.bc)) return false; const k = kiepCuoi(); if (!k) return false; l.daCat = 1;
    const x = dk(), n1 = nay();
    /* bản lưu cũ chưa có mốc ngày đầu: ước lại từ người đang sống, bớt đi chừng ấy năm */
    { const t0 = l.tgs[0], sn = Math.max(0, (l.tuoi || 18) - 18); if (t0 && !t0.goc) { const o = { thang: Math.max(0, t0.thang - sn * 12), dem: t0.dem, ng: {}, noi: {}, phe: t0.phe.map((p) => loc(p, KF)) }; t0.ng.forEach((p) => { if (p.q || p.chet) return; const tu = Math.round((p.tu || 30) - sn), tre = tu < 15; o.ng[p.id] = [tre ? ri(0, 3) : Math.max(0, Math.round(p.lv * 0.6)), tre ? ri(18, 45) : tu, p.o]; }); t0.noi.forEach((n) => { o.noi[n.id] = [n.lv, n.phe || 0]; }); t0.goc = o; t0.gm = []; } }
    k.id = ++x.dem; k.n0 = (l.dk && l.dk.n0) || 0; k.n1 = n1; k.cach = (l.dk && l.dk.k) || "dau"; k.goc = Object.assign({}, l.goc0 || { ten: l.ten, gt: l.gt, anh: l.anh, dm: l.dm, bc: l.bc, than: l.than, lc: l.lcCu || l.lc, he: l.he }); k.tue = l.tue || 0;
    const gC = l.tgs[l.tg] && !l.tgs[l.tg].bc ? l.tg : l.tgVe !== undefined && l.tgs[l.tgVe] ? l.tgVe : l.tgs.findIndex((t) => t && !t.bc), tC = l.tgs[gC], gKey = (g) => (g ? "g" + g : l.bc || "co");
    /* dây nối cũ chưa gỡ thì theo thêm một kiếp nữa, rồi phai */
    l.tgs.forEach((t) => { if (t && !t.bc) t.ng.forEach((p) => { if (p.kc && (p.kc.xong || k.id - p.kc.k > 2)) delete p.kc; }); });
    const buoc = (p, v, o) => { if (!p) return; const u = { lu: 9, giet: 11, gietcon: 7, con: 9, de: 6, nghia: 6, thay: 5, ban: 4, thu: 3 }; if (p.kc && p.kc.k === k.id && u[p.kc.v] >= u[v]) return; p.kc = Object.assign({ v, k: k.id }, o || {}); };
    const conSong = (l.con || []).filter((c) => !c.chet && !c.di), chap = [];
    x.q = x.q || {}; for (const q in x.q) if (k.id - x.q[q].k > 2) delete x.q[q];
    (l.lu || []).forEach((id) => { if (X.QUEN[id]) x.q[id] = { v: "lu", k: k.id, n: ((x.q[id] || {}).n || 0) + 1 }; else { const p = W.ngId(id); if (p && p.q) x.q[p.q] = { v: "lu", k: k.id, n: ((x.q[p.q] || {}).n || 0) + 1 }; else buoc(p, "lu"); } });
    for (const q in l.ql || {}) if (!x.q[q] && l.ql[q] >= 60 && X.QUEN[q]) x.q[q] = { v: "ban", k: k.id, n: 1 };
    (l.luMat || []).slice(-3).forEach((id) => { const p = W.ngId(id); if (p) x.mat.push({ ten: p.ten, gt: p.gt, v: "lu", k: k.id, truoc: 1 }); });
    l.tgs.forEach((t) => { if (!t || t.bc) return; t.ng.forEach((p) => { if (p.q || p.chet) return; if (p.nghia) buoc(p, "nghia"); if (l.su2 === p.id) buoc(p, "thay"); if (p.giet) buoc(p, "gietcon", { con: p.giet }); }); t.ng.filter((p) => !p.q && !p.chet && p.qh >= 50).sort((a, b) => b.qh - a.qh).slice(0, 4).forEach((p) => buoc(p, "ban")); t.ng.filter((p) => !p.q && !p.chet && p.qh <= -55).sort((a, b) => b.lv - a.lv).slice(0, 3).forEach((p) => buoc(p, "thu")); });
    const bd = l.nm && l.nm.ban && W.ngId(l.nm.ban); if (bd) { k.banDau = loc(bd, KP); buoc(bd, "ban"); } const kd = l.nm && l.nm.ke && W.ngId(l.nm.ke); if (kd) k.keDau = loc(kd, KP);
    /* chết vì đâu */
    const ng = (k.ngay = l.ket ? { k: "khac" } : keGiet(l.lyDo || k.ly)); if (ng.id) buoc(W.ngId(ng.id), "giet"); l.tgs.forEach((t) => { if (t && !t.bc) t.ng.forEach((p) => { if (p.dn && p.kc && p.kc.v !== "giet") delete p.kc; }); });
    /* chuyện để lại */
    const su = (l.nkk || []).slice(), diem = { con: 9, phan: 8, lu: 7, nocu: 5, doatxa: 5, giamao: 4, nui: 4, ban: 2 }; if (bd && !su.some((y) => y.ten === bd.ten)) su.push({ k: "ban", ten: bd.ten, gt: bd.gt }); k.su = su.sort((a, b) => (diem[b.k] || 0) - (diem[a.k] || 0)).slice(0, 4).map((y) => loc(y, ["k", "ten", "gt", "con", "tuoi"]));
    if (ng.k === "nguoi") chap.push("Chết dưới tay " + ng.ten); su.forEach((y) => { if (y.k === "con") chap.push("Không giữ được " + (y.con || "con")); else if (y.k === "lu") chap.push(y.ten + " đi trước"); else if (y.k === "phan") chap.push("Bị " + y.ten + " phản"); }); if (ng.k === "loi") chap.push("Chỉ còn một đạo lôi"); if (ng.k === "khac" && !l.ket) chap.push("Chết không kịp nói câu nào"); k.chap = chap.slice(0, 4);
    /* nhà, phái: có người ở lại thì thành nơi chốn thật */
    try {
      const gN = l.nha && l.tgs[l.nhaG] ? l.nhaG : l.tgs[0] ? 0 : gC, tN = l.tgs[gN], goc = (l.nha && l.nhaG === gN && tN.noi.find((n) => n.id === l.nha)) || (l.tong && tN.noi.find((n) => n.tk === l.tong)) || tN.noi.find((n) => n.que) || tN.noi[0];
      const cu = l.nha && l.tgs[l.nhaG] && l.tgs[l.nhaG].noi.find((n) => n.id === l.nha); if (cu) cu.cu = k.id;
      if (conSong.length) {
        const cung = x.nha && !x.nha.mat && l.dk && l.dk.nha && x.nha.g === gN && tN.noi.find((n) => n.id === x.nha.noi); let n = cung;
        const manh = Math.max(...conSong.map((c) => c.lv || 0));
        if (!n) { const p = choTrong(tN, goc.x, goc.y, 46, 130, 40); n = oGioi(gN, (t) => noiMoi(t, { k: "gia", ten: ho(l.ten) + " gia trang", x: p.x, y: p.y, lk: 3 })); pheMoi(tN, n, "gia", 35 + manh * 2, "#b9925c"); x.nha = { g: gN, noi: n.id, phe: n.phe, ho: ho(l.ten), k: k.id }; } else x.nha.k = k.id;
        conSong.slice().sort((a, b) => (b.lv || 0) - (a.lv || 0)).slice(0, 7).forEach((c, i) => nguoiMoi(gN, { ten: c.ten, gt: c.gt, lv: c.lv || 0, tuoi: c.tuoi, tai: LOAILC[c.lc] || 2, noi: n, chu: i === 0 }, { v: c.pa ? "chau" : "con", k: k.id, tuoi: Math.max(0, Math.floor(c.tuoi)) }));
      }
      if (l.tm) {
        const p = choTrong(tN, goc.x, goc.y, 60, 160, 44), n = oGioi(gN, (t) => noiMoi(t, { k: "mon", ten: l.tm.ten, x: p.x, y: p.y, lk: 3 })), ds = (l.de || []).filter((d) => !d.chet).sort((a, b) => (b.lv || 0) - (a.lv || 0)); pheMoi(tN, n, "mon", 40 + Math.min(45, (l.tm.danh || 0) / 4 + (l.tm.dt || 0) / 3), "#7f9fb0"); x.tong = { g: gN, noi: n.id, phe: n.phe, ten: l.tm.ten, danh: l.tm.danh || 0, k: k.id };
        ds.slice(0, 5).forEach((d, i) => nguoiMoi(gN, { ten: d.ten, gt: d.gt || pick(["m", "f"]), lv: d.lv || 0, tuoi: d.tuoi || 24, tai: LOAILC[d.lc] || 2, noi: n, chu: i === 0 }, { v: "de", k: k.id }));
      } else (l.de || []).filter((d) => !d.chet).sort((a, b) => (b.lv || 0) - (a.lv || 0)).slice(0, 3).forEach((d) => nguoiMoi(gN, { ten: d.ten, gt: d.gt || pick(["m", "f"]), lv: d.lv || 0, tuoi: d.tuoi || 24, tai: LOAILC[d.lc] || 2 }, { v: "de", k: k.id }));
      /* mộ nằm đúng chỗ ngã xuống. Kẻ đi hết đường thì người ta dựng miếu */
      const mac = Object.values(l.mac || {}), mon = (l.tui || []).filter((m) => m.id !== mang && m.ph >= 1 && !m.bm).sort((a, b) => (mac.includes(b.id) - mac.includes(a.id)) || b.ph - a.ph).slice(0, 3).map((m) => JSON.parse(JSON.stringify(m)));
      const p = choTrong(tC, tC.x, tC.y, 4, 22, 14), mieu = l.ket && l.r >= 15; const n = oGioi(gC, (t) => noiMoi(t, { k: mieu ? "di" : "mo", ten: (mieu ? "Miếu thờ " : "Mộ ") + (l.dao || l.ten), x: p.x, y: p.y, mk: k.id })); if (mieu) n.tuong = 1; else n.md = mon; k.mo = { g: gC, key: gKey(gC), noi: n.id, vung: oGioi(gC, () => W.tenVung ? "" : ""), do: n.md ? n.md.length : 0 }; const gan = tC.noi.filter((q) => q !== n && !q.mk && !["sao", "ma"].includes(q.k)).sort((a, b) => xa(a, n) - xa(b, n))[0]; k.mo.gan = gan ? gan.ten : "";
      const mos = tC.noi.filter((q) => q.mk); if (mos.length > 6) { const b = mos.sort((a, c) => a.mk - c.mk)[0]; tC.noi = tC.noi.filter((q) => q !== b); }
    } catch (e) { loi(e); }
    l.tgs.forEach((t, g) => { if (t && !t.bc && g < 3) { const r = gon(t); r.luc = n1; x.tg[gKey(g)] = r; } });
    x.nam = n1; x.mat = x.mat.slice(-24); delete S().W.giaCu; delete S().W.tongCu; return true;
  };

  /* ================= THỜI GIAN TRÔI ================= */
  const R0 = [0, 5, 9], RM = [3, 7, 14];
  function troi(t, nam, tin) {
    const x = dk(), cap = [19, 35, 79][t.g], sn = Math.min(nam, 2e5), b = Math.max(2, Math.min(60, sn / 80)), tho = (lv) => D.THO[Math.floor(lv / 4)] * 0.92, hau = [];
    t.thang += nam * 12;
    t.ng = t.ng.filter((p) => {
      if (p.dn) { p.tu += nam; return p.tu < tho(p.lv) * 1.5; } let y = 0, ly = "";
      while (y < sn && !ly) {
        const s = Math.min(b, sn - y); y += s; p.tu += s; if (p.tu > tho(p.lv)) { ly = "hết thọ"; break; }
        const r = Math.floor(p.lv / 4), th = D.THO[r], ff = 0.6 + (p.tai || 3) * 0.2; if (p.tu < 15) continue;
        if (p.lv % 4 < 3) { if (p.lv < cap && rnd() < (s * ff) / (th * 0.2)) p.lv++; }
        else if (p.lv < cap && rnd() < s / (th * 0.15)) { if (rnd() < kep(0.3 * ff * Math.pow(0.6, r - R0[t.g]) * (r + 1 > RM[t.g] ? 0.18 : r + 1 === RM[t.g] ? 0.45 : 1) * (p.kc && p.kc.v === "con" ? 1.6 : 1), 0.004, 0.8)) p.lv++; else if (may(10)) ly = "tẩu hoả lúc phá cảnh"; else p.tu += Math.round(th * 0.06); }
      }
      if (nam > sn) ly = ly || "hết thọ"; if (!ly) return true;
      if (p.kc && !p.kc.xong) { x.mat.push({ ten: p.ten, gt: p.gt, v: p.kc.v, k: p.kc.k, con: p.kc.con, nam: Math.round(x.nam + y), ly, o: p.o, g: t.g, tuoi: Math.round(p.tu) }); hau.push([p, nam - y]); } return false;
    });
    /* người đi rồi thì con cháu, đồ tôn còn lại */
    hau.slice(0, 8).forEach(([p, du]) => {
      const v = { con: "chau", chau: "chau", de: "doton", giet: "hauthu", gietcon: "hauthu", nghia: "haunghia", ban: "haunghia", lu: "haulu" }[p.kc.v]; if (!v || may(v === "chau" ? 5 : 45)) return; const n = t.noi.find((q) => q.id === p.o), g2 = pick(["m", "f"]);
      const q = nguoiMoi(t.g, { ten: v === "doton" ? G.tenNg(g2) : ho(p.ten) + " " + pick(g2 === "m" ? D.TENM : D.TENF), gt: g2, lv: Math.max(R0[t.g] * 4, Math.round(p.lv * (0.3 + rnd() * 0.5))), tuoi: 20 + rnd() * Math.min(60, du + 10), tai: kep((p.tai || 2) + ri(-1, 1), 0, 6), noi: n, chu: p.chu }, { v, k: p.kc.k, goc: p.ten, gocGt: p.gt, doi: (p.kc.doi || 1) + Math.max(1, Math.round(nam / 60)) }); if (p.chu) q.chu = 1;
    });
    const can = kep(t.so0 || 46, 40, 70), dan = t.noi.filter((n) => ["thon", "tran", "thanh", "kinh", "tong", "mon", "gia", "an"].includes(n.k)); let i = 0; while (t.ng.length < can && dan.length && i++ < 80) { const n = pick(dan); W.taoNg({ o: n.id, phe: n.phe }); }
    /* thế lực lên xuống */
    t.phe.forEach((p) => { p.luc = Math.round(kep(p.luc + (rnd() - 0.5) * Math.min(50, nam / 5), 18, 98)); });
    const nha = x.nha && x.nha.g === t.g && !x.nha.mat ? t.noi.find((n) => n.id === x.nha.noi) : null, mon = x.tong && x.tong.g === t.g && !x.tong.mat ? t.noi.find((n) => n.id === x.tong.noi) : null;
    const sup = (n, o, cho) => { if (!n || rnd() < Math.exp(-nam / cho)) return false; n.k = "di"; n.ten = "Phế tích " + n.ten; const p = t.phe.find((q) => q.id === n.phe); if (p) p.diet = 1; t.ng.forEach((q) => { if (q.phe === n.phe) { q.phe = undefined; q.chu = 0; q.o = pick(dan).id; } }); n.phe = undefined; o.mat = Math.round(x.nam + rnd() * nam); return true; };
    const mNha = nha ? Math.max(0, ...t.ng.filter((p) => p.phe === nha.phe).map((p) => p.lv)) : 0;
    if (sup(nha, x.nha, 500 + mNha * 70)) tin.push(["Nhà họ " + x.nha.ho + " không còn. Người già bảo có một đêm cháy đỏ cả góc trời.", 1]); else if (nha) { const c = t.ng.filter((p) => p.phe === nha.phe && p.kc).sort((a, b2) => b2.lv - a.lv)[0]; tin.push(["Nhà họ " + x.nha.ho + " vẫn đứng đó" + (c ? ", gia chủ là " + c.ten + ", " + canhG(c.lv) : "") + ".", 1]); }
    if (sup(mon, x.tong, 450 + (x.tong ? x.tong.danh * 8 : 0))) tin.push([x.tong.ten + " đã tan. Sơn môn cỏ mọc ngang ngực, tấm biển còn treo lệch.", 1]); else if (mon) { const c = t.ng.filter((p) => p.phe === mon.phe).sort((a, b2) => b2.lv - a.lv)[0]; tin.push([x.tong.ten + " vẫn mở sơn môn" + (c ? ", chưởng môn là " + c.ten : "") + ". Trên vách khắc tên người lập phái.", 1]); }
    if (nam >= 200) { const y = t.noi.filter((n) => n.k === "mon" && !n.tk && !(x.tong && n.id === x.tong.noi)), n = y.length > 3 && pick(y); if (n) { const ten = n.ten; if (sup(n, {}, 1)) tin.push([ten + " bị diệt môn từ lâu, giờ trẻ con vào đó bắt dế.", 0]); } const v = t.noi.filter((q) => q.k === "thon" && !q.que && / Thôn$/.test(q.ten)); if (v.length > 3) { const q = pick(v), ten = q.ten; q.k = "tran"; q.ten = ten.replace(/Thôn$/, "Trấn"); tin.push([ten + " giờ đã thành " + q.ten + ".", 0]); } }
    /* mộ để lâu thì có kẻ đào */
    t.noi.filter((n) => n.md && n.md.length && !n.cuop).forEach((n) => { if (nam < 20 || !may(kep(8 + nam / 6, 0, 62))) return; const a = t.ng.filter((p) => !p.q && !(p.kc && ["con", "chau", "lu"].includes(p.kc.v)) && p.lv >= 4 && !p.giuDo), p = a.length && pick(a); if (!p) return; const m = n.md.shift(), k = kiepId(n.mk); p.giuDo = { m, ten: k ? k.ten : "người đã khuất", mk: n.mk }; n.cuop = p.id; });
    t.noi.forEach((n) => { if (n.k === "bi") n.mo = Math.round(t.thang) + ri(6, 40); });
  }

  /* ================= DỰNG LẠI ================= */
  /* một quyển lịch chung cho mọi giới, mọi kiếp */
  const lich = (t) => { const d = nay() * 12 - Math.floor(t.thang); if (Math.abs(d) < 12) return; t.thang += d; t.noi.forEach((n) => { if (n.mo !== undefined) n.mo += d; }); (t.ev || []).forEach((e) => { if (e.han) e.han += d; }); (t.cuc || []).forEach((c) => { if (c.den) c.den += d; }); };
  const xong = (g) => { const l = L(), cu = l.tg; return cu === undefined ? g : cu; };
  function dungLai(g, c) {
    const l = L(), x = dk(), ng = l.dk && l.dk.k === "nghich", kCu = kiepCuoi(), t = Object.assign({}, c, { tok: [], ev: [], viec: [], cuc: [], tin: [], idMoi: c.idMoi || 1 }); delete t.luc; delete t.so; delete t.biet; delete t.goc; delete t.gm;
    const dai = Math.ceil(t.rong / 25) * Math.ceil(t.cao / 25), muCu = c.mu, biet = new Set(c.biet || []), tin = []; t.mu = "0".repeat(dai); t.so0 = c.so; t.ng = c.ng.map((p) => Object.assign({ qh: 0, nho: [], di: 0 }, p)); t.noi = c.noi.map((n) => Object.assign({}, n, { an: 1 })); t.phe = c.phe.map((p) => Object.assign({}, p, { qh: p.k === "ma" ? -10 : 0 }));
    const cuTg = xong(g); l.tgs[g] = t; l.tg = g;
    if (ng && c.goc) {
      /* trọng sinh: mọi thứ lùi về đúng ngày đầu của kiếp ấy */
      const o = c.goc, dem = o.dem, co = {}; t.thang = o.thang; t.noi = t.noi.filter((n) => soId(n.id) <= dem); t.noi.forEach((n) => { const y = o.noi[n.id]; if (y) { n.lv = y[0]; n.phe = y[1] || undefined; } delete n.do; }); t.phe = o.phe.map((p) => Object.assign({}, p, { qh: p.k === "ma" ? -10 : 0 })); t.vt = {};
      t.ng = t.ng.concat((c.gm || []).filter((p) => !t.ng.some((q) => q.id === p.id)).map((p) => Object.assign({ qh: 0, nho: [], di: 0 }, p))).filter((p) => o.ng[p.id]); t.ng.forEach((p) => { const y = o.ng[p.id]; p.lv = y[0]; p.tu = y[1]; p.o = y[2]; co[p.id] = 1; delete p.giuDo; delete p.vc; if (p.kc) p.kc = { v: p.kc.v, k: p.kc.k, con: p.kc.con, nd: 1 }; });
      const kg = kCu && kCu.ngay; if (kg && kg.k === "nguoi" && kg.p && !co[kg.id] && soId(kg.id) - g * 1e4 < 1e4 && soId(kg.id) >= g * 1e4) { const p = Object.assign({ qh: 0, nho: [], di: 0 }, kg.p, { lv: kep(R0[g] * 4 + ri(1, 6), 0, 79), tu: ri(19, 30), kc: { v: "giet", k: kCu.id, nd: 1 } }); if (!t.noi.some((n) => n.id === p.o)) p.o = pick(t.noi.filter((n) => ["thon", "tran", "thanh"].includes(n.k))).id; if (!t.phe.some((q) => q.id === p.phe)) delete p.phe; delete p.chu; t.ng.push(p); }
      t.mu = gian(muCu, dai); t.noi.forEach((n) => { if (biet.has(n.id)) n.an = 0; }); if (x.nha && x.nha.k === kCu.id && x.nha.g === g) x.nha = null; if (x.tong && x.tong.k === kCu.id && x.tong.g === g) x.tong = null;
    } else {
      const nam = Math.max(0, Math.round(nay() - (c.luc === undefined ? x.nam : c.luc))); troi(t, nam, tin); t.muCu = muCu; t.biet = [...biet];
      if (nam >= 40) t.noi.forEach((n) => { delete n.do; }); lich(t);
    }
    /* chỗ bắt đầu */
    const tk = g === 0 && l.tong && t.noi.find((n) => n.tk === l.tong), thon = t.noi.filter((n) => ["thon", "tran"].includes(n.k) && n.v === undefined && !n.do), nhaN = !ng && l.dk && l.dk.nha && x.nha && x.nha.g === g && t.noi.find((n) => n.id === x.nha.noi);
    if (g === 0 && thon.length && (!ng || (tk && xa(tk, t.s) > 170))) { const moc = nhaN || tk, q = moc ? thon.slice().sort((a, b) => xa(a, moc) - xa(b, moc))[0] : pick(thon); t.noi.forEach((n) => { delete n.que; }); q.que = 1; q.th = 1; const s = tk || q; t.s = { x: s.x, y: s.y }; const l0 = 0, l1 = 19; t.noi.forEach((n) => { if (n.v !== undefined || n.mk) return; n.lv = kep(Math.round(l0 + Math.pow(kep(xa(n, t.s) / 900, 0, 1), 1.1) * (l1 - l0) + (rnd() * 3 - 1.5) + (n.k === "cam" ? 5 : ["sao", "mo", "ma"].includes(n.k) ? 0.8 : 0)), l0, l1); if (["kinh", "tong", "mon", "gia"].includes(n.k)) n.lv = Math.max(n.lv, 3); }); q.lv = 0; }
    t.x = t.s.x; t.y = t.s.y; if (tk) { tk.ta = 1; tk.lv = Math.min(tk.lv, 8); const p = t.phe.find((q) => q.id === tk.phe); if (p) p.qh = 40; }
    /* người có tên trong sổ trời: đời nào cũng sinh lại */
    if (g === 0) { const md = t.noi.filter((n) => n.k === "ma"), que = t.noi.find((n) => n.que) || t.noi[0]; Object.keys(X.QUEN).forEach((k) => { const n = ["huyentran", "linhnhi", "lacbang", "thietmac"].includes(k) ? tk || que : k === "nguong" ? t.noi.find((q) => q.k === "an") : k === "hongloan" ? md[0] : k === "uyennhi" ? t.noi.find((q) => q.k === "duoc") : t.noi.find((q) => q.k === (k === "kimbat" ? "thanh" : "gia")); W.themQuen(k, (n || que).id); }); } else W.dem2(t);
    if (!ng) for (const q in x.q || {}) { const p = t.ng.find((y) => y.q === q); if (p) { p.kc = { v: x.q[q].v, k: x.q[q].k, qs: 1 }; if (x.q[q].v === "lu" && !(l.ql[q] > 0)) l.ql[q] = 8; } }
    if (nhaN) { const p = t.phe.find((q) => q.id === nhaN.phe); if (p) p.qh = 55; t.ng.forEach((q) => { if (q.phe === nhaN.phe) q.qh = 35; }); nhaN.an = 0; }
    t.ng.forEach((p) => { if (!p.muc) p.muc = W.taoMuc(p); });
    W.moMu(t, t.s.x, t.s.y, 170); t.noi.forEach((n) => { if (W.thay(n.x, n.y) || n.k === "kinh" || n.k === "tong" || (n.k === "thanh" && xa(n, t.s) < 520)) n.an = 0; }); t.noi.forEach((n) => { if (n.mk || ["di", "mo", "an", "cam"].includes(n.k)) { if (!ng && !(xa(n, t.s) < 60)) n.an = n.mk && n.tuong ? 0 : 1; } });
    if (t.vt) { const d = (S().W.dv || {}); if (d.do && d.do.ch && d.do.g === g) t.dvX = { x: d.do.x, y: d.do.y }; }
    W.nhin(); for (let i = 0; i < 7; i++) W.themTok(); for (let i = 0; i < 9; i++) W.themEv(); W.datChuong(); for (let i = 0; i < 2; i++) W.themCuc(); ghiGoc(t);
    if ((l.tue || 0) >= 35 && !ng) nhoDuong(t); tin.sort((a, b) => a[1] - b[1]).forEach((y) => W.tin(y[0], y[1])); l.giaCuDat = 1; l.tongCuDat = 1; l.moCu = 1;
    l.tg = cuTg; return t;
  }
  const tg0 = W.taoGioi;
  W.taoGioi = function (g) {
    const l = L(), x = dk(), key = g ? "g" + g : l.bc || "co", c = x.tg[key]; if (kiepCuoi() && kiepCuoi().id) { l.giaCuDat = 1; l.tongCuDat = 1; l.moCu = 1; }
    if (!c || g > 2) { const r = tg0.apply(this, arguments); try { if (l.tgs[g] && !l.tgs[g].bc) lich(l.tgs[g]); ghiGoc(l.tgs[g]); } catch (e) { loi(e); } return r; }
    delete x.tg[key]; try { return dungLai(g, c); } catch (e) { loi(e); l.tgs[g] = null; const r = tg0.apply(this, arguments); try { ghiGoc(l.tgs[g]); } catch (z) { loi(z); } return r; }
  };

  /* ================= CẦU ================= */
  const chapCo = (k) => !!(k && k.chap && k.chap.length && k.goc && k.cach !== "nghich" && dk().tg[k.goc.bc || "co"] && dk().tg[k.goc.bc || "co"].goc);
  H.quaCau = function (mang) {
    const st = S(), l = st && st.L; if (!l || !st.canh || st.canh.k !== "het") return null; H.cat(mang); const k = kiepCuoi(), x = dk(); if (!k || !k.id) { G.sangKiep(mang); return null; } x.mang = mang || null;
    st.canh = { k: "chon", _x: 1, lon: 1, giu: 1, vi: "Cầu bắc qua sông", ten: "Đầu cầu", bg: "cau", txt: "Sông không rộng, nước không chảy. Đầu cầu có một bà lão bán nước, bát nào cũng rót sẵn.\n\n\"Uống thì quên. Không uống thì nhớ, mà nhớ thì nặng, đi chậm lắm.\" Bà nhìn ngươi, rót thêm một chút." + (k.chap.length ? " \"Ngươi còn ngoái lại. " + k.chap[0] + ", phải không?\"" : " \"Ngươi đi nhẹ nhỉ. Không còn gì ngoái lại.\""),
      lua: [["Uống cạn", "Quên hết, nghiệp cũ sạch, khí vận +5. Thiên hạ trôi thêm một hai trăm năm", "dkCau", ["uong"]], ["Nhấp một ngụm rồi thôi", "Nhớ lờ mờ. Vài chục năm sau. Người quen cũ còn kẻ còn người mất", "dkCau", ["nhap"]], ["Đổ xuống sông", "Nhớ gần hết. Sinh lại ngay, ai cũng còn đó, kể cả kẻ thù. Thiên kiếp nặng thêm", "dkCau", ["do"]]].concat(chapCo(k) ? [["Quay lưng, đi ngược cầu", "Trọng sinh về năm mười tám tuổi của chính kiếp này", "dkCau", ["nghich"]]] : k.cach === "nghich" ? [["Quay lưng, đi ngược cầu", "Cầu này chỉ đi ngược được một lần", "dkCau", ["nghich"], 1]] : []) };
    return st.canh;
  };
  G.dkCau = function (c) {
    const x = dk(), k = kiepCuoi(), st = S(); if (!k) return null; if (c === "nghich") { if (!chapCo(k)) return null; x.cach = { k: "nghich" }; return qua(); }
    x.cach = { k: c, gap: c === "uong" ? ri(90, 260) : c === "nhap" ? ri(28, 75) : 18, v: 1 }; const n = x.nha && !x.nha.mat && x.nha.k === k.id, bc = k.goc && k.goc.bc;
    if (n) { st.canh = { k: "chon", _x: 1, lon: 1, giu: 1, vi: "Cầu bắc qua sông", ten: "Bên kia cầu", bg: "cau", txt: "Qua hết cầu, sương tan dần. Phía dưới có rất nhiều ngọn đèn, mỗi ngọn là một nhà sắp có trẻ con. Có một ngọn trông quen. Trên cửa nhà ấy treo chữ " + x.nha.ho + ".", lua: [["Về nhà cũ, làm con cháu của chính mình", "Mang họ " + x.nha.ho + ". Có người nhà che chở, có công phu gia truyền", "dkNha", [1]], ["Rẽ sang ngọn đèn khác", "Người lạ, họ lạ. Không ai biết ngươi là ai", "dkNha", [0]]] }; void bc; return st.canh; }
    return qua();
  };
  G.dkNha = function (v) { const x = dk(); if (!x.cach) return null; x.cach.nha = v ? 1 : 0; return qua(); };
  const qua = () => { const x = dk(), m = x.mang; delete x.mang; G.sangKiep(m || undefined); return undefined; };
  H.cho = () => { const x = S().W.dk, k = kiepCuoi(); if (!x || !x.cach || !k) return null; const c = x.cach; return c.k === "nghich" ? { nghich: 1, nut: "Mở mắt ra", tx: "Năm " + nhieu(k.n0 + 1) + ". Trần nhà quen quá. " + k.ten + " vừa tròn mười tám tuổi, lần thứ hai." } : { nut: "", tx: "Năm " + nhieu(x.nam + c.gap + 1) + ", " + c.gap + " năm sau ngày " + k.ten + " mất. Vẫn thiên hạ ấy." + (c.nha ? " Nhà họ " + x.nha.ho + " vừa có người tròn mười tám." : "") }; };
  H.hoMoi = () => { const x = S().W.dk; return x && x.cach && x.cach.nha && x.nha ? x.nha.ho : ""; };
  const sk0 = G.sangKiep; G.sangKiep = function (id) { try { H.cat(id); } catch (e) { loi(e); } return sk0.apply(this, arguments); };

  /* ================= VÀO ĐỜI ================= */
  const TUE = { uong: 0, nhap: 10, do: 40, nghich: 100 };
  const tao0 = G.taoDoi;
  G.taoDoi = function (o) {
    const st = S(); try { if (st && st.L && !st.L.daCat && st.canh && st.canh.k === "het") H.cat(); } catch (e) { loi(e); }
    const k = st && kiepCuoi(), x = st && dk(); let c = null; if (k && k.id) c = x.cach || { k: "nhap", gap: ri(28, 75) }; if (x) x.cach = null; const ng = c && c.k === "nghich" && k.goc; let o2 = o; if (ng) o2 = Object.assign({}, k.goc, { btv: "khong", kho: o && o.kho }); if (c && c.nha && x.nha && o2 && ho(o2.ten) !== x.nha.ho) o2 = Object.assign({}, o2, { ten: x.nha.ho + " " + (String(o2.ten).slice(ho(o2.ten).length).trim() || o2.ten) });
    const r = tao0.call(this, o2);
    try {
      const l = L(); if (!l) return r; l.dk = c ? { k: c.k, n0: ng ? k.n0 : x.nam + c.gap, gap: ng ? 0 : c.gap, cu: k.id, nha: c.nha ? 1 : 0 } : { k: "dau", n0: (x && x.nam) || 0 }; l.tue = c ? TUE[c.k] || 0 : 0;
      l.goc0 = { ten: o2.ten, gt: o2.gt, anh: o2.anh, dm: JSON.parse(JSON.stringify(o2.dm || {})), bc: l.bc, than: l.than, lc: l.lc, he: l.he, hes: (l.hes || []).slice(), thuan: l.thuan };
      if (!c) return r; const Y = c.gap, ma = (x.mat || []).filter((y) => y.k === k.id && y.truoc);
      if (ng) {
        const z = k.goc; l.tuoi = 18; l.nhapDao = 1; if (G.thucTinhCan) G.thucTinhCan(true); else l.loCan = 1; if (z.hes) { l.hes = z.hes.slice(); l.lcH = l.lc; l.thuan = z.thuan; } st.hang = st.hang.filter((h) => h.k !== "trac" && !(h.ch && h.ch[0] && h.ch[0][0] === "Di sản kiếp trước")); if (!st.hang.some((h) => h.k === "mochuong")) st.hang.push({ k: "mochuong" }); if (z.tp && z.tp.length) { st.hang = st.hang.filter((h) => !(h.k === "tp" && h.dau)); l.tp = z.tp.slice(); l.goc0.tp = z.tp.slice(); }
        l.kbEp = "nghichdong"; l.kbB = 1; l.nd = { uid: k.id, ten: k.ten, r: k.r, su: (k.su || []).slice(), ngay: Object.assign({}, k.ngay, { p: undefined }) };
        st.canh = { k: "thoai", bg: "nhacu", bo: 1, ds: [["", "Ngươi mở mắt. Trần nhà dột đúng ba chỗ. Ngươi biết là ba, vì kiếp trước đã nằm đếm chúng suốt một mùa mưa."], ["", "Hai bàn tay trước mặt còn nhẵn, chưa có vết sẹo nào. Ngoài sân gà gáy. Hôm nay là ngày trắc linh, và lát nữa sẽ có người gõ cửa gọi dậy."], ["T", k.ngay && k.ngay.k === "nguoi" ? "\"" + k.ngay.ten + ".\" Ngươi nói thử cái tên ấy thành tiếng. Trên đời lúc này chưa ai biết vì sao ngươi phải nói khẽ như thế." : "\"Lần này,\" ngươi nói với trần nhà, rồi không biết nói tiếp gì."]] };
        G.ghi("Đi ngược cầu, mở mắt ở năm mười tám tuổi. Nhớ hết."); return r;
      }
      if (c.k === "uong") { l.van = (l.van || 0) + 5; } if (c.nha) { l.lt += 220; const s = k.kq && k.kq.chieu; if (s && D.C[s] && D.C[s].h) { l.sk[s] = 1; l.mang = (l.mang || []).concat(s).slice(0, 4); } }
      if (c.nha && st.canh && st.canh.k === "thoai") { const lao = (() => { const w = x.tg[l.bc || "co"]; const p = w && w.ng.filter((q) => q.kc && (q.kc.v === "con" || q.kc.v === "chau")).sort((a, b) => b.lv - a.lv)[0]; return p ? p.ten : ""; })(); st.canh.ds = [["", "Sáng nay cả nhà họ " + x.nha.ho + " dậy sớm. Trong từ đường, khói hương quấn quanh bài vị đặt cao nhất, chữ thếp vàng đã bong: " + k.ten + "."], ["", (lao ? lao + " chỉnh lại cổ áo cho ngươi, tay hơi run. " : "Người lớn chỉnh lại cổ áo cho ngươi. ") + "\"Mười tám rồi. Vào lạy cụ một lạy, rồi đi trắc linh.\""], ["T", "Ngươi quỳ xuống, nhìn cái tên trên bài vị, và không hiểu sao cứ muốn bật cười."]]; }
      const cau = { uong: "Ngươi không nhớ gì cả, và cũng không biết là mình quên. Chỉ có điều từ bé ngươi đã không uống được nước đựng trong bát sành.", nhap: "Đêm nào ngươi cũng mơ thấy một con sông không chảy. Tỉnh dậy, có cái tên ở ngay đầu lưỡi, mà không nói ra được.", do: "Lên ba, ngươi đã gọi đúng tên những ngọn núi chưa ai dạy. Mẹ sợ lắm. Từ đó ngươi học cách giả vờ không biết." }[c.k];
      st.hang.splice(Math.min(1, st.hang.length), 0, { k: "kq", bg: "muagat", vi: "Dòng kiếp", txt: cau + "\n\nNăm nay là năm " + nhieu(l.dk.n0 + 1) + ". " + k.ten + " mất đã " + nhieu(Y) + " năm." + (c.nha ? " Trong từ đường nhà họ " + x.nha.ho + " có bài vị của người ấy. Lần nào thắp hương ngươi cũng thấy ngượng." : ma.length ? " Mộ " + ma[ma.length - 1].ten + " ở cạnh đó." : ""), ch: [["Túc tuệ " + l.tue + "/100", l.tue ? 1 : 0]].concat(c.k === "uong" ? [["Khí vận +5", 1]] : c.k === "do" ? [["Thiên kiếp nặng hơn", 0]] : [], c.nha ? [["Linh thạch +220", 1]] : []) });
    } catch (e) { loi(e); }
    return r;
  };
  const ctp0 = G.chonTp; G.chonTp = function () { const dau = S().canh && S().canh.k === "tp" && S().canh.dau, r = ctp0.apply(this, arguments); try { const l = L(); if (dau && l && l.goc0) l.goc0.tp = l.tp.slice(); } catch (e) { loi(e); } return r; };
  const tl0 = G.tiLeThi; G.tiLeThi = () => (L() && L().dk && L().dk.k === "nghich" ? 100 : tl0());
  /* bạn cùng phòng, đối thủ khoá ấy: trọng sinh thì vẫn đúng hai người đó */
  const nm0 = G.nmMo; G.nmMo = function () {
    const l0 = L(), ng = l0 && l0.dk && l0.dk.k === "nghich", k = ng && kiepCuoi(); if (ng && k) { const t = T(); [k.banDau, k.keDau].forEach((y) => { if (y && t) t.ng = t.ng.filter((p) => p.id !== y.id); }); }
    const c = nm0.apply(this, arguments);
    try { const l = L(); if (ng && k && l.nm) { [["ban", k.banDau], ["ke", k.keDau]].forEach(([v, y]) => { const p = W.ngId(l.nm[v]); if (!p || !y) return; const ten = p.ten; p.ten = y.ten; if (y.anh) p.anh = y.anh; if (y.dm) p.dm = y.dm; if (y.tam) p.tam = y.tam; p.gt = y.gt || p.gt; if (v === "ban") p.kc = { v: "ban", k: k.id, nd: 1, gap: 1 }; if (c && c.txt) c.txt = c.txt.split(ten).join(p.ten); if (c && c.lua) c.lua.forEach((q) => { q[0] = String(q[0]).split(ten).join(p.ten); if (q[1]) q[1] = String(q[1]).split(ten).join(p.ten); }); }); } } catch (e) { loi(e); }
    return c;
  };
  const mk0 = M.moKhac; M.moKhac = function (r, ds) {
    const l = L(), a = mk0 ? mk0.apply(this, arguments) : ds; if (r !== 0 || !l || !l.dk || l.dk.k === "dau") return a; const hd = l.bc === "hd", ai = hd ? "Bác lao công" : "Lão quét sân";
    if (l.dk.k === "nghich") return ds.slice(2, 3).concat([["huyentran", ai + " dừng chổi, nghiêng tai nghe. \"Có người đi ngược cầu. Tiếng chân nghe khác lắm.\""], ["T", "\"Tiền bối nghe thấy sao?\""], ["huyentran", "\"Ai đi ngược một lần cũng tưởng mình được làm lại. Thật ra chỉ là được nhìn kỹ hơn.\""]]);
    return a.slice(0, -1).concat([["huyentran", "\"Trên trời có quyển sổ. Tên nào nằm trong ấy thì đời nào cũng sinh lại, đúng mặt ấy, đúng chỗ chết ấy. Con sẽ gặp lại họ, mà họ chẳng nhớ con đâu.\""], ["huyentran", "\"Con thì không có tên trong sổ. Nên con mới già, mới chết, mới quên. Và cũng chỉ con mới sửa được.\""]], a.slice(-1));
  };

  /* ================= TÚC TUỆ ================= */
  H.BAC = [[15, "Nhớ mặt", "Biết ai là người cũ, họ đang ở đâu"], [35, "Nhớ đường", "Bản đồ kiếp trước hiện lại"], [55, "Nhớ chiêu", "Lấy lại chiêu quen tay nhất"], [75, "Nhớ lối lên", "Tu nhanh hơn 35% cho tới cảnh giới cũ"], [95, "Nhớ mình", "Nhà cũ, phái cũ nhận ra ngươi"]];
  function nhoDuong(t) { if (!t || !t.muCu) return 0; const a = gian(t.muCu, t.mu.length); let m = ""; for (let i = 0; i < t.mu.length; i++) m += t.mu[i] === "1" || a[i] === "1" ? "1" : "0"; t.mu = m; let n = 0; const b = new Set(t.biet || []); t.noi.forEach((q) => { if (q.an && b.has(q.id)) { q.an = 0; n++; } }); delete t.muCu; delete t.biet; return n; }
  const quen = (v) => { const l = L(), a = []; l.tgs.forEach((t) => { if (t && !t.bc) t.ng.forEach((p) => { if (p.kc && !p.chet && !p.kc.xong && (!v || p.kc.v === v)) a.push(p); }); }); return a; };
  H.nho = (v, ch) => {
    const l = L(); if (!l || !l.dk || ["dau", "nghich"].includes(l.dk.k)) return; const a = l.tue || 0, b = Math.min(100, a + (a >= 55 ? Math.max(1, Math.round(v * 0.5)) : v)); if (b === a) return; l.tue = b; if (ch) ch.push(["Túc tuệ +" + (b - a), 1]);
    H.BAC.forEach((x, i) => {
      if (a >= x[0] || b < x[0]) return; const k = kiepId(l.dk.cu) || kiepCuoi(), c = []; let t = "";
      if (i === 0) { const q = quen().slice(0, 3).map((p) => p.ten); t = "Đêm ấy ngươi nằm mơ. Trong mơ có những gương mặt, mặt nào cũng có tên." + (q.length ? " " + q.join(", ") + "." : "") + " Tỉnh dậy, ngươi vẫn nhớ, và không sao ngủ lại được."; c.push(["Xem người cũ trong bảng Dòng kiếp", 1]); }
      if (i === 1) { const n = nhoDuong(T() && !T().bc ? T() : null); t = "Ngươi đi tới ngã ba, chân tự rẽ. Đi thêm hai dặm, đúng là có cái giếng ở đó, dưới gốc đa, như ngươi vừa nghĩ. Từ hôm ấy ngươi thôi hỏi đường."; c.push([n ? "Nhớ ra " + n + " nơi" : "Đường cũ hiện lại", 1]); }
      if (i === 2) { const s = k && k.kq && k.kq.chieu; t = "Có con ong bay sát mặt. Tay ngươi vung lên trước khi kịp nghĩ. Con ong không sao. Cái cây phía sau thì đổ."; if (s && D.C[s] && D.C[s].h && (l.sk[s] || 0) < 3) { l.sk[s] = 3; c.push(["Nhớ lại " + G.ct(s).ten + ", tầng 3", 1]); } else c.push(...G.ap("atk+4 sach:r")); }
      if (i === 3) { t = "Ngồi xuống, nhắm mắt, linh khí tự tìm đường mà đi. Kinh mạch này còn mới, nhưng người ngồi bên trong thì đã đi con đường này rồi."; c.push(["Tu nhanh hơn 35% cho tới " + D.R[(k && k.r) || 0], 1]); }
      if (i === 4) { t = "Ngươi soi mình trong chậu nước. Người trong nước nhìn lại, và gật đầu trước.\n\n" + (k ? k.ten : "Tên cũ") + ". Nói ra thành tiếng, cái tên ấy vừa như in."; const x2 = dk(); l.tgs.forEach((w) => { if (!w || w.bc) return; [x2.nha, x2.tong].forEach((y) => { const p = y && !y.mat && w.g === y.g && w.phe.find((q) => q.id === y.phe); if (p) { p.qh = Math.max(p.qh, 70); c.push([p.ten + " nhận ra ngươi", 1]); } }); }); c.push(...G.ap("danhvong+15 hp+5")); }
      S().hang.push({ k: "kq", giu: 1, lon: 1, vi: "Túc tuệ: " + x[1], bg: "muagat", txt: t, ch: c });
    });
  };
  const xp0 = G.heSoXp; G.heSoXp = function () { const r = xp0.apply(this, arguments), l = L(); if (!l || !l.dk || !l.dk.cu) return r; const k = kiepId(l.dk.cu); if (!k || l.r >= k.r) return r; return l.dk.k === "nghich" ? r * 1.6 : (l.tue || 0) >= 75 ? r * 1.35 : r; };
  const sl0 = G.satLoi; G.satLoi = function () { const r = sl0.apply(this, arguments), l = L(); return l && l.dk ? r * (l.dk.k === "do" ? 1.12 : l.dk.k === "nghich" ? 1.08 : 1) : r; };

  /* ================= GẶP LẠI ================= */
  /* [nhãn, mô tả, lời kể, thưởng, { qh, tue, xong, can, danh, tc, ma }] */
  const SC = {
    lu: {
      dt: ["{P} đang lau một tấm bia trong sân, bia không đề tên. Thấy ngươi, tay {H} dừng lại.\n\n{Y} năm rồi. Cái cách nghiêng đầu khi nhìn người lạ thì vẫn thế. \"Đạo hữu... chúng ta từng gặp nhau chưa?\"", [
        ["Nói một câu mà chỉ hai người biết", "Cần nhớ ra người này", "Cái khăn rơi xuống. {P} không khóc, chỉ hỏi rất khẽ: \"Sao lâu thế.\" Rồi vào bếp nhóm lửa, nấu món {C} từng thích. Kiếp này ngươi chưa ăn nó bao giờ, vậy mà nuốt không trôi.", "hoi+100 van+2", { qh: 90, tue: 14, xong: 1, can: 15 }],
        ["Cầm khăn, lau giúp một góc", "Không hỏi bia của ai", "Hai người lau xong thì trời tối. {P} rót trà, rót hai chén, nhìn chén thứ hai một lúc lâu rồi đẩy sang cho ngươi. \"Chén này bỏ không lâu lắm rồi.\"", "", { qh: 40, tue: 10 }],
        ["\"Chắc là người giống người.\"", "Để yên cho {H} sống", "{P} gật đầu, cười, lau tiếp. Lúc ngươi ra tới cổng, {H} gọi với theo: \"Đạo hữu, trời sắp mưa đấy.\" Ngươi ngẩng lên. Trời rất trong.", "ll+6", { qh: 12, tue: 6, xong: 1, tc: ["tinh", 4] }]]],
      nd: ["{P} đang mặc cả một bó rau, trẻ hơn trong trí nhớ của ngươi, giọng cũng to hơn. Kiếp trước phải lâu nữa hai người mới gặp nhau.\n\nBây giờ {H} chỉ cách ngươi bốn bước, và hoàn toàn không biết ngươi là ai.", [
        ["Trả tiền bó rau", "Mở đầu khác kiếp trước", "\"Ta tự trả được.\" {P} lườm ngươi. Đúng câu ấy, đúng kiểu lườm ấy, sớm hơn mười mấy năm. Ngươi đứng cười một mình giữa chợ.", "lt-10 van+2", { qh: 30 }],
        ["Đứng nhìn thêm một lúc, rồi đi", "Lần này đi chậm lại", "{P} mua được bó rau, đắc ý lắm, vừa đi vừa vung vẩy. Ngươi nghĩ: kiếp trước mình bận gì mà chưa từng nhìn thấy cảnh này.", "ll+6", { qh: 8 }],
        ["Tránh mặt. Quen ta, {H} khổ cả một đời", "Buông", "Ngươi rẽ sang phố khác. Từ đó mỗi lần nghe ai nhắc tên {P}, ngươi đều hỏi: có khoẻ không. Người ta bảo khoẻ. Vậy là được.", "van+3", { xong: 1, tc: ["tinh", 5] }]]],
      qs: ["{P} vẫn hai mươi mấy tuổi, vẫn đúng cái tên ấy, gương mặt ấy. Không phải {H} sống lâu. Có những người đời nào cũng sinh lại y như cũ, và lần nào cũng quên sạch.\n\n{P} chưa từng gặp ngươi. Vậy mà trên bàn đã bày sẵn hai cái chén. \"Lạ thật,\" {H} nói, \"ta cũng không biết mình đang chờ ai.\"", [
        ["Ngồi xuống chỗ còn trống", "Kiếp nào cũng ngồi chỗ ấy", "Trà vừa đúng độ nóng ngươi thích. {P} nhìn ngươi uống, tự dưng đỏ mắt, vội quay đi, bảo tại khói.", "", { qh: 28, tue: 10 }],
        ["\"Ta là người ngươi đang chờ.\"", "Cần nhớ ra người này", "{P} bật cười, định mắng ngươi vô lễ. Cười được nửa chừng thì thôi. \"Ừ,\" {H} nói, rất nhỏ, như nói với chính mình. \"Hình như thế thật.\"", "van+2", { qh: 45, tue: 12, xong: 1, can: 15 }],
        ["Cúi chào rồi đi", "Mỗi đời một duyên", "Đi được một quãng, ngươi nghe sau lưng có tiếng cất bớt một cái chén.", "ll+5", { tue: 5, xong: 1 }]]],
    },
    con: {
      dt: ["{P} ngồi ở ghế gia chủ, giọng sang sảng, vừa mắng xong ba đứa cháu. {A} tuổi rồi. Năm {C} mất, nó mới {T0} tuổi.\n\nNhìn thấy ngươi, {P} đứng bật dậy, rồi không biết mình đứng dậy để làm gì.", [
        ["Gọi nhũ danh của nó", "Cần nhớ ra người này", "Cả sảnh lặng đi. Vị gia chủ quỳ xuống trước một người mười mấy đôi mươi, ôm lấy gối người ấy, khóc như cái hồi ngã từ cây ổi xuống. Mấy đứa cháu nhìn nhau, không đứa nào dám thở.", "do:r1 lt+300 danhvong+8", { qh: 100, tue: 16, xong: 1, can: 15 }],
        ["Xin một bát cơm", "Đi đường xa, đói", "Bát cơm đầy, gắp toàn món ngươi thích. {P} ngồi nhìn ngươi ăn, không động đũa. \"Ăn giống một người quá,\" {H} nói, rồi gắp thêm.", "hoi+100 hp+2", { qh: 40, tue: 10 }],
        ["Đứng ngoài cổng nhìn một lúc rồi đi", "Nó sống tốt là được", "Qua khe cửa, {P} đang dạy đứa cháu nhỏ nhất cầm bút, y như có người từng dạy {H}. Ngươi đi, bước rất nhẹ.", "ll+10 van+3", { tue: 8, xong: 1 }]]],
    },
    con2: {
      dt: ["{P} chẳng làm gia chủ gì cả, mở một tiệm bánh nhỏ ở góc phố, tạp dề dính đầy bột. Năm {C} mất, nó mới {T0} tuổi. Giờ {A}.\n\nTrên tường tiệm treo một cái cần câu gãy. \"Của người nhà,\" {P} nói, thấy ngươi cứ nhìn mãi. \"Người ấy hứa dắt ta đi câu.\"", [
        ["\"Mai rảnh không? Đi câu.\"", "Cần nhớ ra người này", "Khay bánh nghiêng đi, đổ hết xuống sàn. {P} không nhặt. {H1} tháo tạp dề, đóng cửa tiệm giữa trưa, tay run tới mức cài then ba lần mới được.", "hoi+100 van+3", { qh: 100, tue: 16, xong: 1, can: 15 }],
        ["Mua hết bánh trong tiệm", "Tốn ít linh thạch", "Bánh hơi mặn. Ngươi ăn hết cái này tới cái khác, khen ngon. {P} gói thêm cho ngươi hai cái, không tính tiền. \"Khách ăn thật lòng thì ta biết.\"", "lt-30 hoi+60", { qh: 35, tue: 9 }],
        ["Lén nối lại cái cần câu rồi đi", "", "Sáng hôm sau {P} thấy cái cần trên tường đã lành. Người trong phố bảo chẳng thấy ai vào. {H1} đứng nhìn nó rất lâu, rồi đi mua mồi.", "ll+10 van+3", { tue: 8, xong: 1 }]]],
    },
    ban2: {
      dt: ["{P} đánh cờ một mình dưới gốc cây, đi nước đen xong lại đi vòng sang ngồi bên trắng. \"Bạn cờ của ta chết rồi,\" {H} nói, không ngẩng lên. \"Tên {C}. Đánh dở lắm. Mà không có ai đánh dở được như thế nữa.\"", [
        ["Ngồi vào bên trắng, đánh thật dở", "", "Tới nước thứ mười, {P} ngừng tay. Tới nước thứ mười một, {H} hất tung bàn cờ, y như ngày trước. Rồi ngồi thụp xuống, nhặt từng quân một, không cho ngươi nhặt giúp.", "ll+8 van+2", { qh: 60, tue: 12, xong: 1 }],
        ["Chỉ cho {H} một nước thắng", "", "\"Nước này ta nghĩ mười năm không ra.\" {P} nhìn ngươi chằm chằm. \"Ngươi giỏi. Vậy thì chắc chắn không phải.\"", "xp+30", { qh: 25, tue: 7, xong: 1 }]]],
      nd: ["{P} đang khoe với cả quán về một trận đánh mà kiếp trước {H} cũng khoe, chỉ khác là lần này nó còn chưa xảy ra.", [
        ["Vỗ tay to nhất quán", "", "{P} được lời, kể thêm khúc giữa, còn hay hơn bản kiếp trước. Ngươi thuộc đoạn kết, mà vẫn chờ.", "ll+6", { qh: 32, xong: 1 }],
        ["\"Đoạn sau ngươi thua, phải trèo tường chạy.\"", "", "Cả quán im phăng phắc. \"Sao ngươi biết?\" {P} đỏ mặt tía tai. Đúng ba tháng sau, {H} trèo tường chạy thật.", "van+2", { qh: 18, xong: 1 }]]],
    },
    de2: {
      dt: ["{P} bỏ kiếm từ lâu, giờ cuốc đất. Bên luống rau cắm một thanh kiếm gỉ, làm cọc cho bí leo. \"Kiếm sư phụ ta cho đấy,\" {H} lau mồ hôi. \"Sư phụ dặn: kiếm là để bảo vệ thứ gì đó. Ta có mỗi vườn bí này.\"", [
        ["\"Học đúng rồi.\"", "Cần nhớ ra người này", "Cái cuốc dừng giữa chừng. {P} quay lại chậm lắm, như sợ quay nhanh thì mất. \"Sư phụ khen ai bao giờ đâu,\" {H} nói, mắt đỏ hoe. \"Nên ta biết là thật.\"", "van+3 danhvong+4", { qh: 95, tue: 15, xong: 1, can: 15 }],
        ["Xin một quả bí", "", "Quả bí to, vỏ xước một đường do chạm vào lưỡi kiếm. Ngươi ôm nó đi suốt ba ngày mới nỡ nấu.", "hoi+60 ll+6", { qh: 30, tue: 9, xong: 1 }]]],
    },
    chau: {
      dt: ["{P} mang đúng cái họ ấy, và đúng cái cằm ấy. Con cháu đời thứ {N} của {C}, theo gia phả là thế.\n\n{H1} đang bán một thanh kiếm cũ để trả nợ, vừa bán vừa kể: \"Kiếm của cụ tổ ta đấy. Cụ tổ ta ghê gớm lắm.\"", [
        ["Mua thanh kiếm, rồi đưa lại cho {H}", "Tốn linh thạch", "\"Ngài mua rồi sao lại trả?\" Ngươi bảo cụ tổ nhà ngươi nhờ. {P} ngẩn ra, rồi cười, tưởng ngươi nói đùa.", "lt-150 van+4 danhvong+4", { qh: 60, tue: 10, xong: 1 }],
        ["Hỏi cụ tổ ghê gớm thế nào", "Nghe người ta kể về mình", "{P} kể một canh giờ. Trong đó có chừng ba câu là thật. Ngươi nghe rất chăm chú, có đoạn còn vỗ tay.", "ll+6", { qh: 25, tue: 12 }],
        ["Chê kiếm rỉ, bỏ đi", "Con cháu có phúc của con cháu", "Đi được mười bước, sau lưng có tiếng: \"Rỉ thì cũng là kiếm của cụ ta!\" Ngươi gật đầu một mình. Được, còn biết cãi.", "ll+5", { tue: 5, xong: 1 }]]],
    },
    de: {
      dt: ["{P} đang dạy một lớp đệ tử nhỏ. Câu nào cũng là câu {C} từng nói. Có câu hồi ấy nói sai, {H} cũng dạy nguyên xi.\n\n\"Sư tổ các con bảo thế,\" {P} gõ thước, \"nên cứ thế mà học.\"", [
        ["Đứng dậy, sửa lại câu sai ấy", "Cần nhớ ra người này", "Thước rơi xuống nền. \"Câu ấy... chỉ có sư phụ biết là sai. Sư phụ dặn ta đừng nói với ai.\" {P} đuổi hết lớp ra ngoài, đóng cửa, rồi dập đầu ba cái, cái thứ ba hơi mạnh.", "sach:r1 xp+40 danhvong+6", { qh: 95, tue: 15, xong: 1, can: 15 }],
        ["Ngồi xuống hàng cuối, nghe hết buổi", "Học lại từ đầu", "Hoá ra ngày xưa mình giảng khó hiểu tới thế. Cuối buổi, {P} giữ ngươi lại, nhìn mãi. \"Con ngồi giống một người. Lưng thẳng quá.\"", "xp+45", { qh: 35, tue: 9 }],
        ["Hỏi sư phụ của {H} là người thế nào", "Nghe thật", "\"Chết dở lắm.\" {P} đáp ngay. Rồi im. Rồi nói: \"Mà ta tìm khắp thiên hạ, không thấy ai dạy ta được như thế nữa.\"", "ll+8", { qh: 22, tue: 9 }]]],
    },
    doton: { dt: ["{P} thắp hương trước bức hoạ của {C}, vẽ sai bét, {RAU}. \"Sư tổ của ta,\" {H} giải thích với ngươi. \"Nghe nói rất hiền.\"", [
        ["\"Nghe ai nói?\"", "", "\"{G}, sư phụ ta. Người hay kể lắm. Kể tới lúc nhắm mắt.\" {P} chia cho ngươi một nén hương. Ngươi thắp cho chính mình, thấy khói cay hơn bình thường.", "ll+8 van+1", { qh: 35, tue: 10, xong: 1 }],
        ["Vẽ lại bức khác cho giống", "Cần nhớ ra mình trông thế nào", "Vẽ xong, {P} nhìn tranh, nhìn ngươi, nhìn tranh. Không nói gì. Từ đó mỗi lần ngươi ghé, chỗ ngồi đầu tiên luôn để trống.", "danhvong+5 xp+30", { qh: 70, tue: 12, xong: 1, can: 35 }],
        ["Bái một bái rồi đi", "", "Tự bái mình, nghĩ cũng buồn cười. Ra tới cổng mới cười.", "ll+4", { tue: 6, xong: 1 }]]] },
    nghia: {
      dt: ["Quán rượu cũ, bàn cũ. {P} ngồi một mình, trước mặt có hai cái chén. Người trong quán bảo năm nào đúng ngày này {H} cũng tới, năm nào cũng rót đầy chén thứ hai, rồi đổ đi.", [
        ["Ngồi xuống, cầm chén thứ hai lên uống", "Cần nhớ ra người này", "{P} đặt tay lên chuôi đao, ngẩng lên, rồi tay buông ra. \"Rượu của người chết,\" {H} nói, giọng khàn hẳn. \"Uống thế thì phải là đồ mặt dày nhất thiên hạ.\" Ngươi rót thêm. \"Ừ, ta đây.\"", "xp+30 hoi+80", { qh: 95, tue: 14, xong: 1, can: 15 }],
        ["Gọi thêm một vò, mời cả quán", "Tốn linh thạch", "Đông người thì đỡ buồn. {P} nâng chén với ngươi, uống cạn. \"Hôm nay là lần đầu tiên chén thứ hai không phải đổ đi.\"", "lt-60 danhvong+4", { qh: 45, tue: 9 }],
        ["Ngồi bàn bên cạnh, không nói gì", "", "Hai người ngồi hai bàn, uống tới lúc quán đóng cửa. Lúc về {P} vỗ vai ngươi một cái, như quen tay, rồi nhìn bàn tay mình, khó hiểu.", "ll+6", { qh: 15, tue: 8 }]]],
      nd: ["{P} đang bị một con chó dữ đuổi quanh gốc cây. Kiếp trước {H} luôn thề là chuyện này chưa bao giờ xảy ra.", [
        ["Đuổi chó giúp", "", "\"Không được kể với ai.\" {P} thở hồng hộc. Ngươi hứa. Ngươi đã giữ lời hứa này suốt một đời, vì ngươi có biết đâu.", "van+2", { qh: 40 }],
        ["Trèo lên cây ngồi xem", "", "Tới vòng thứ chín {P} mới nhìn thấy ngươi. \"Ngươi ngồi đó từ bao giờ?!\" Tình nghĩa hai đời, bắt đầu bằng một câu chửi.", "ll+6", { qh: 28 }]]],
    },
    haunghia: { dt: ["{P} chặn ngươi lại giữa đường, ấp úng mãi. \"{G} nhà ta, lúc sắp đi, có dặn: sau này gặp ai uống rượu mà rót hai chén thì mời về nhà.\" {H1} liếc xuống bàn ngươi. Hai chén.", [
        ["Theo về nhà {H}", "", "Trên tường treo một cái nón cũ, một cây sáo gãy, toàn thứ vặt vãnh. Thứ nào ngươi cũng biết. {P} nói {G} bảo giữ hộ, không nói giữ cho ai.", "van+3 do:r", { qh: 50, tue: 12, xong: 1 }],
        ["\"Rót nhầm thôi.\"", "", "{P} xin lỗi, đi ra, đứng ngoài cửa một lúc lâu. Ngươi nhìn hai cái chén, rồi uống cả hai.", "ll+6", { tue: 7, xong: 1 }]]] },
    haulu: { dt: ["{P} có đôi mắt của {G}. Ngươi đánh rơi thứ đang cầm trên tay. \"Người ta hay bảo ta giống {G},\" {H} nhặt lên trả ngươi. \"Ngài quen {G} à? Ngài trẻ thế cơ mà.\"", [
        ["Hỏi {G} về sau sống có tốt không", "", "\"Tốt. Ở một mình thôi, mà lúc nào cũng cười. Trong nhà có cái ghế, ai ngồi vào là {G} đuổi.\" Ngươi gật đầu, gật mãi.", "ll+10 van+2", { qh: 25, tue: 12, xong: 1 }],
        ["Xin chỉ đường tới mộ {G}", "", "Mộ sạch, có hoa. Ngươi ngồi tới lúc sương xuống. Trên bia khắc một dòng nhỏ: \"Người kia tới muộn cũng được.\"", "ma-8 van+3", { qh: 20, tue: 16, xong: 1, ma: -8 }]]] },
    ban: {
      dt: ["{P} già đi nhiều, đang ngồi phơi nắng trước hiên, tay bóc lạc. Ngày trước {H} với {C} thân nhau lắm. Thấy ngươi đi ngang, {H} chìa ra một nắm. \"Ăn đi. Trông ngươi quen quá.\"", [
        ["Ngồi xuống bóc lạc cùng", "", "{P} kể chuyện {C}: hồi trẻ ngu thế nào, liều thế nào, nợ {H} mấy bữa rượu. Ngươi cãi lại một chi tiết. {P} trợn mắt. \"Sao ngươi biết?\"", "ll+8 van+1", { qh: 40, tue: 10, xong: 1 }],
        ["Trả mấy bữa rượu còn nợ", "Cần nhớ ra người này. Tốn linh thạch", "Ngươi đặt lên bàn đúng số tiền, đúng cái kiểu xếp thành hai chồng lệch nhau. {P} nhìn hai chồng tiền ấy, rồi cười, cười tới chảy nước mắt. \"Lãi đâu?\"", "lt-60 xp+30", { qh: 85, tue: 12, xong: 1, can: 15 }]]],
      nd: ["{P} đứng ở đầu cầu, lục túi tìm tiền trả đò, lục mãi không ra. Kiếp trước là ngươi thiếu tiền, còn {H} trả giúp.", [
        ["Trả tiền đò cho hai người", "", "\"Nợ ngươi một lần.\" {P} nói. Ngươi bảo: hoà rồi.", "lt-5 van+2", { qh: 35, xong: 1 }]]],
    },
    thay: { dt: ["{P} vẫn ngồi đúng tảng đá ấy, vẫn câu nói ấy. \"Lại đây. Đưa tay ra.\" {H1} nắn cổ tay ngươi, cau mày. \"Kinh mạch này lạ. Mà thế đứng thì ta dạy rồi.\"", [
        ["\"Sư phụ.\"", "Cần nhớ ra người này", "{P} im rất lâu. \"Chết rồi còn quay lại bái sư. Ta dạy ra cái thứ gì thế này.\" Nói vậy, mà tay không buông.", "xp+60 atk+3", { qh: 90, tue: 14, xong: 1, can: 15 }],
        ["Xin chỉ điểm", "", "{H1} dạy lại từ bài thứ nhất. Bài thứ nhất ngươi làm sai đúng chỗ cũ. {P} bật cười, rồi thôi cười.", "xp+50", { qh: 40, tue: 9 }]]] },
    giet: {
      dt: ["{P}, {CG}, đang chọn kẹo cho cháu, cầm lên đặt xuống mãi. Bàn tay ấy, {Y} năm trước, đã giết {C}.\n\nNgươi đứng cách {H} đúng một tầm kiếm. {P} quay sang hỏi: \"Trẻ con giờ thích vị gì nhỉ?\"", [
        ["\"Ta là {C}.\"", "Cần nhớ ra người này. Trận lớn", "", "", { danh: 1, can: 15 }],
        ["\"Vị mận.\"", "Không nói gì thêm", "{P} cảm ơn, mua một gói vị mận. Ngươi nhìn theo bóng lưng ấy tới lúc khuất. Tay ngươi chưa hề chạm vào chuôi kiếm, và ngươi không biết như thế là hèn hay là gì khác.", "ll+12", { tue: 12, qh: 5 }],
        ["Bỏ đi. Nợ của kiếp trước thì để kiếp trước đòi", "Buông", "Đi được nửa con phố, ngươi thấy vai nhẹ hẳn. Ngươi không tha cho {H}. Ngươi chỉ thôi mang {H} theo.", "van+5 xp+40", { tue: 10, xong: 1, tc: ["thien", 8], ma: -12 }]]],
      nd: ["{P} đang ngồi vá áo bên đường, đường kim vụng lắm. Kiếp trước chính tay này giết ngươi. Bây giờ {H} chưa từng giết ai, và đang bị kim đâm vào ngón tay.", [
        ["Ra tay luôn", "Lúc này {H} yếu. Trận nhỏ", "", "", { danh: 1 }],
        ["Khâu giúp mấy mũi", "", "\"Khéo thật.\" {P} ngắm ống tay áo, cười hở cả lợi. \"Sau này ta giàu, ta trả công cho ngươi.\" Ngươi bảo không cần trả. Nhớ là được.", "van+3", { qh: 45, xong: 1, tc: ["thien", 8] }],
        ["Đi qua, nhớ kỹ chỗ này", "", "Ngươi đi, đếm bước. Còn nhiều năm nữa. Kẻ biết trước thì có thời gian.", "ll+6", { qh: -5 }]]],
    },
    gietcon: {
      dt: ["{P}, {CG}. Tay này từng giết {CON}. {C} đi tìm {H} tới lúc chết vẫn chưa tìm ra, vậy mà bây giờ gặp ở một quán mì, dễ như không.\n\n{H1} húp nốt nước mì, đặt bát xuống. \"Nhìn gì?\"", [
        ["\"Có người gửi lời hỏi thăm ngươi. Tên {CON}.\"", "Trận lớn", "", "", { danh: 1 }],
        ["Ngồi xuống, hỏi vì sao", "", "\"Người ta trả tiền.\" {P} nhún vai. Im một lúc. \"Hồi ấy ta cũng có đứa con bằng tuổi. Nó bệnh.\" Ngươi hỏi nó sống không. {P} lắc đầu. Hai người ngồi nhìn hai cái bát không.", "ll+14 xp+40", { tue: 12, tc: ["thien", 4] }],
        ["Trả tiền hai bát mì, đi", "Để đó", "Chưa phải hôm nay. Ngươi ghi nhớ cái quán, và cái bát mẻ một góc.", "lt-4 ll+6", { tue: 6 }]]],
    },
    hauthu: { dt: ["{P} treo trong nhà một thanh kiếm gãy, gặp ai cũng khoe. \"{G} nhà ta từng giết được {C} đấy! Chuyện lớn nhất đời {G}.\" {H1} rót rượu mời ngươi. \"Kể tới lúc chết vẫn còn kể.\"", [
        ["Nghe hết, khen hay", "Buông", "Trong chuyện kể, {C} mạnh ghê gớm, ngã xuống còn cười. Hoá ra kẻ thù nhớ ngươi kỹ hơn cả bạn bè. Ngươi uống cạn chén rượu.", "ll+10 van+4", { qh: 30, tue: 12, xong: 1, ma: -10, tc: ["thien", 5] }],
        ["Hỏi {G} có bao giờ hối hận không", "", "{P} ngẩn ra. \"Có một lần. Say rồi mới nói. Bảo người ấy lúc ngã xuống có gọi tên ai đó, mà nghe không rõ.\" Ngươi biết đó là tên ai.", "xp+50 ll+8", { qh: 15, tue: 14, xong: 1 }],
        ["Bẻ nốt nửa thanh kiếm còn lại", "Danh vọng, ác danh", "Rắc. Cả nhà lặng đi. Ngươi đặt hai mảnh lên bàn, xếp ngay ngắn. \"Kiếm này của ta. Ta lấy lại.\" Không ai dám hỏi vì sao.", "danhvong+8 acdanh+5 atk+2", { qh: -60, tue: 8, xong: 1 }]]] },
    thu: { dt: ["{P} vừa thấy ngươi đã cau mày, tay với lấy đao, rồi khựng lại, chính {H} cũng không hiểu vì sao. \"Ta ghét cái mặt ngươi,\" {H} nói thật lòng. \"Lạ. Ta có biết ngươi đâu.\"", [
        ["\"Ta cũng thế.\"", "", "Hai người trừng mắt nhìn nhau một lúc, rồi cùng phì cười. Thù hằn mà quên mất lý do thì cũng nhạt.", "ll+8", { qh: 25, tue: 8, xong: 1 }],
        ["Đánh luôn cho khỏi thắc mắc", "Trận vừa", "", "", { danh: 1 }]]] },
    giu: { dt: ["Trên lưng {P} đeo {M}. Ngươi nhận ra nó trước khi nhận ra là mình đang nhìn. Chỗ mẻ gần chuôi là do ngươi làm mẻ.\n\n\"Đồ tốt đấy,\" {P} vỗ vỗ. \"Đào được trong mộ {C}.\"", [
        ["Mua lại", "{GIA} linh thạch", "Tiền trao, đồ trả. Vừa vào tay, nó rung lên một cái rất khẽ, như con chó già nhận ra chủ.", "", { mua: 1, tue: 10, xong: 1 }],
        ["\"Đồ của ta. Trả đây.\"", "Trận lớn. Thắng thì lấy lại", "", "", { danh: 1, do: 1 }],
        ["Để {H} giữ", "Đồ thì cũng cần người dùng", "\"Giữ cho kỹ nhé.\" {P} nhìn ngươi khó hiểu. Đi xa rồi, ngươi vẫn nghe tiếng nó khua lách cách, và thấy cũng được.", "van+2 ll+4", { tue: 5, xong: 1 }]]] },
  };
  SC.chau.nd = null;
  const thayChu = (s, p) => {
    const l = L(), kc = p.kc || {}, k = kiepId(kc.k || (p.giuDo && p.giuDo.mk)) || kiepCuoi() || {}; const y = Math.max(1, nay() - (k.n1 || 0)), t = {
      P: p.ten, H: han(p), H1: Hoa(han(p)), C: k.ten || "người ấy", Y: nhieu(y), A: nhieu(p.tu || 20), T0: kc.tuoi === undefined ? "mấy" : kc.tuoi, N: kc.doi || 3, G: kc.goc || "Ông nội", CON: kc.con || "đứa bé", CG: canhG(p.lv), M: (p.giuDo && p.giuDo.m.ten) || "món đồ cũ", GIA: so(giaChuoc(p)), RAU: k.gt === "f" ? "mắt quá to, tay áo quá dài" : "mắt quá to, râu quá dài" };
    return String(s).replace(/\{(\w+)\}/g, (z, q) => (t[q] === undefined ? z : t[q])).replace(/(^|[.!?…]["”]?\s+|\n)(hắn|nàng) /g, (z, a, b) => a + Hoa(b) + " ");
  };
  const giaChuoc = (p) => (p.giuDo ? Math.round((60 + p.giuDo.m.ph * 70) * G.giaTri()) : 0);
  const canhGap = (p) => { const kc = p.kc, giu = p.giuDo && !p.giuDo.gap; let v = kc && kc.v; const da = L().dkS || {}, kieu = kc && (kc.nd ? "nd" : kc.qs ? "qs" : "dt");
    if (!giu) { if (!kc || kc.gap) return null; if (v === "con" && !p.chu && !da["con2/dt"]) v = "con2"; else if (da[v + "/" + kieu] && SC[v + "2"]) v += "2"; if (da[v + "/" + kieu]) return null; }
    const a = giu ? SC.giu : SC[v]; if (!a) return null; const nd = kc && kc.nd; return p.giuDo && !p.giuDo.gap ? ["giu", "dt", a.dt] : nd ? (a.nd ? [v, "nd", a.nd] : null) : kc.qs ? (a.qs || a.dt ? [v, a.qs ? "qs" : "dt", a.qs || a.dt] : null) : a.dt ? [v, "dt", a.dt] : null; };
  H.gap = function (p) {
    const c = canhGap(p); if (!c) return null; const l = L(), nd = c[1] === "nd", tt = l.tue || 0;
    const lua = c[2][1].map((y, i) => { const o = y[4] || {}; let tat = 0, mo = thayChu(y[1], p); if (o.can && tt < o.can && !nd) { tat = 1; mo = "Ngươi chưa nhớ ra. Cần túc tuệ " + o.can; } if (o.danh && !tat) { const d = G.duBao({ lv: p.lv, kho: 1, h: "kim", ten: p.ten }); if (p.lv > lvTa() + 7) { tat = 1; mo = Hoa(han(p)) + " ở " + canhG(p.lv) + ". Lúc này là tìm chết"; } else mo = "Ước chừng: " + d[0].toLowerCase() + (o.do ? ". Thắng thì lấy lại" : ""); } if (o.mua && l.lt < giaChuoc(p)) tat = 1; return [thayChu(y[0], p), mo, "dkGap", [p.id, c[0], c[1], i], tat]; });
    return { k: "chon", giu: 1, vi: nd ? "Người của kiếp trước" : "Cố nhân", bg: W.nenDay ? W.nenDay() : "nui", ai: p.q ? p.q : "ng:" + p.id, txt: thayChu(c[2][0], p), lua: lua.every((y) => y[4]) ? lua.concat([["Đi qua", "", "thoi"]]) : lua };
  };
  const goDay = (p) => { if (p.kc) { p.kc.xong = 1; } if (p.q && dk().q) delete dk().q[p.q]; };
  const layDo = (p, ch) => { const m = p.giuDo && p.giuDo.m; delete p.giuDo; if (!m) return; const q = Object.assign({}, m, { id: "m" + Date.now().toString(36) + ri(1, 999), lv: Math.min(m.lv || 0, lvTa()), bm: 0 }); G.nhanDo(q); ch.push([q.ten + " về lại tay ngươi", 1, q.ph]); };
  G.dkGap = function (id, v, w, i) {
    const p = W.ngId(id), a = SC[v] && SC[v][w], y = a && a[1][i]; if (!p || !y) return G.tiep(); const o = y[4] || {}, l = L(); if (v === "giu") { if (p.giuDo) p.giuDo.gap = 1; } else { if (p.kc) p.kc.gap = 1; (l.dkS = l.dkS || {})[v + "/" + w] = 1; }
    if (o.danh) return W.danh({ ten: p.ten, anh: p.anh, dm: p.dm, bienId: p.q ? undefined : p.id, lv: p.lv, kho: w === "nd" ? 0.9 : 1, loai: "nguoi", h: pick(Object.keys(D.H)), tinh: 1, tay: 1 }, "dkTra", [id, v]);
    const txt = thayChu(y[2], p), ch = y[3] ? W.ap(y[3].replace(/ ?ma-\d+/, "")) : []; if (o.mua) { const g = giaChuoc(p); if (l.lt < g) return null; l.lt -= g; ch.push(["Linh thạch −" + so(g), 0]); layDo(p, ch); } if (o.qh) { W.themQh(p, o.qh); if (!p.chet) ch.push([p.ten + (o.qh > 0 ? " thân hơn" : " xa cách hơn"), o.qh > 0 ? 1 : 0]); } if (o.tc && Q.tc) Q.tc(o.tc[0], o.tc[1]); if (o.ma) l.ma = Math.max(0, (l.ma || 0) + o.ma); if (o.xong) { goDay(p); ch.push(["Gỡ được một dây nối kiếp trước", 1]); } if (o.tue) H.nho(o.tue, ch); if (l.lyDo) return G.tiep();
    return kq(txt, ch, { ai: p.q ? p.q : "ng:" + p.id, vi: "Cố nhân" });
  };
  W.sau.dkTra = (d, ch, id, v) => { const p = W.ngId(id), l = L(), k = kiepCuoi() || {}; if (!p) return kq(d.ten + " ngã xuống.", ch); if (v === "giu") { layDo(p, ch); H.nho(8, ch); return kq(p.ten + " tháo dây đeo, ném trả, xoa cổ tay. \"Của ngươi thật à? Nó nhìn ngươi suốt.\"", ch); } if (v === "thu") { W.themQh(p, 30); goDay(p); return kq(p.ten + " nằm ngửa ra đất, thở phì phò. \"Dễ chịu hẳn. Chẳng hiểu sao.\"", ch.concat(W.ap("ll+6"))); } const con = p.kc && p.kc.con, ten = l.dao || l.ten; goDay(p); p.giet = null; l.ma = Math.max(0, (l.ma || 0) - 12); H.nho(12, ch); const nd = p.kc && p.kc.nd; W.chetNg(p, "chết dưới tay " + ten); return kq(nd ? p.ten + " nằm xuống bên cái áo vá dở, mắt mở to. Tới cuối cùng vẫn không hiểu mình đã làm gì sai. Ngươi hiểu. Chỉ có mình ngươi hiểu." : con ? p.ten + " khuỵu xuống. \"" + con + "...\" Hoá ra " + han(p) + " vẫn nhớ cái tên. Ngươi chờ mình thấy nhẹ đi, và chờ khá lâu." : p.ten + " nhìn ngươi, nhìn thật kỹ, rồi bật cười, máu trào ra khoé miệng. \"" + (k.ten || "Là ngươi") + ". Ta biết mà. Đêm nào ta cũng chờ ngươi.\"", ch.concat(W.ap("danhvong+8 ll+10"), [["Món nợ kiếp trước đã trả", 1]])); };
  W.thuaRoi.dkTra = (d, id) => { const p = W.ngId(id); if (p && p.kc) { p.kc.gap = 0; const d = L() && L().dkS; if (d) { delete d[p.kc.v + "/dt"]; delete d[p.kc.v + "/nd"]; } } if (p && p.giuDo) p.giuDo.gap = 0; }; W.chayRoi.dkTra = W.thuaRoi.dkTra;

  const vao = () => {
    const l = L(), t = T(); if (!l || !t || t.bc || l.lyDo || !l.dk || l.dk.k === "dau" || l.vtc || S().canh || S().hang.length > 1 || (l.nm && G.nmViec && G.nmViec())) return null; if (l.dkL !== undefined && l.luot - l.dkL < 1) return null;
    const n = W.noiDay(); if (!n) return null; const a = t.ng.filter((p) => p.o === n.id && !p.chet && !p.di && (p.tu === undefined || p.tu >= 6) && canhGap(p)); if (!a.length) return null; const u = { lu: 9, con: 9, giet: 8, gietcon: 8, de: 7, nghia: 7, giu: 6 }; a.sort((x, y) => (u[(y.kc || {}).v] || 3) - (u[(x.kc || {}).v] || 3)); const c = H.gap(a[0]); if (!c) return null; l.dkL = l.luot; return c;
  };
  H.vao = vao;
  const tiep0 = G.tiep; G.tiep = function () { const r = tiep0.apply(this, arguments); try { if (!S().canh && L() && !L().lyDo) { const c = vao(); if (c) { S().canh = c; return c; } } } catch (e) { loi(e); } return r; };

  /* ================= MỘ, ĐỘNG PHỦ CŨ ================= */
  const vt0 = W.viecTai; W.viecTai = function (n) {
    const r = vt0.apply(this, arguments);
    try {
      if (n && n.mk && !T().bc) {
        const k = kiepId(n.mk), l = L(), moi = !(n.dkD || {}).doc; r.A = [["Đọc " + (n.tuong ? "tấm biển" : "bia"), k ? k.ten + ", mất " + nhieu(Math.max(1, nay() - k.n1)) + " năm trước" : "Chữ mờ gần hết", "dkMo", [n.id, "doc"], 0], [n.tuong ? "Thắp hương" : "Thắp hương cho chính mình", (n.dkH || -99) + 12 > T().thang ? "Hương cũ chưa tàn" : "Lòng nhẹ đi", "dkMo", [n.id, "huong"], (n.dkH || -99) + 12 > T().thang ? 1 : 0]];
        if (!n.tuong) r.A.push([(l.tue || 0) >= 55 ? "Lấy lại đồ của mình" : "Đào mộ", n.md && n.md.length ? "Bên trong còn " + n.md.length + " món" : n.dkX ? "Trống rồi" : "Đất có vẻ từng bị đào", "dkMo", [n.id, "dao"], n.dkX ? 1 : 0]); r.K = []; void moi;
      } else if (n && n.cu && !n.cuX && !T().bc && L().dk && L().dk.k !== "nghich") { const k = kiepId(n.cu); if (k) r.A.unshift(["Mở mật thất", (L().tue || 0) >= 35 ? "Chỉ người bày ra nó mới biết cách mở" : "Cửa đá không nhúc nhích. Cần túc tuệ 35", "dkMo", [n.id, "phu"], (L().tue || 0) >= 35 ? 0 : 1]); }
    } catch (e) { loi(e); } return r;
  };
  f.dkMo = function (id, v) {
    const n = W.noiId(id), l = L(), x = dk(); if (!n || S().canh) return null; const k = kiepId(n.mk || n.cu), ch = []; W.qua(0.05, 1); if (l.lyDo) return G.tiep(); const dau = !(n.dkD || {})[v]; n.dkD = Object.assign({}, n.dkD, { [v]: 1 });
    if (v === "phu") { n.cuX = 1; H.nho(9, ch); return kq("Ba viên gạch, thứ tự trái, phải, giữa. Tay ngươi bấm trước khi đầu kịp nghĩ. Cửa đá trượt ra, bụi dày một đốt tay, trên bàn còn nửa ván cờ " + (k ? k.ten : "người xưa") + " đánh dở. Ngươi ngồi xuống đi nốt một nước.", ch.concat(W.ap("lt+260 dan:tukhi dan:hoixuan xp+30")), { bg: "bequan" }); }
    if (v === "doc") {
      if (dau) H.nho(n.tuong ? 8 : 14, ch); const lu = x.mat.find((y) => y.k === n.mk && y.v === "lu"), ls = quen("lu").find((p) => p.kc.k === n.mk), con = quen("con").find((p) => p.kc.k === n.mk);
      return kq((k ? "\"" + (k.bia || k.ten + ", " + G.canh(k.r, k.t) + ".") + "\"" : "Chữ mòn hết, chỉ còn cái họ.") + " " + (n.tuong ? "Tượng tạc không giống chút nào. Người gác miếu bảo ai cũng nói thế, mà chẳng ai nhớ mặt thật ra sao." : ls ? "Cỏ quanh mộ mới cắt. Có người vẫn tới, đều đặn, và người ấy còn sống." : lu && !lu.truoc ? "Ngay bên cạnh có thêm một nấm mộ, đề tên " + lu.ten + ", mất sau " + nhieu(Math.max(1, (lu.nam || k.n1 + 1) - k.n1)) + " năm. Hai tấm bia quay mặt vào nhau." : con ? "Chân mộ có dấu gối quỳ, lõm sâu xuống, chắc là quỳ nhiều năm lắm." : "Cỏ cao ngang ngực. Không ai tới đây lâu rồi."), ch, { bg: "mo" });
    }
    if (v === "huong") { n.dkH = T().thang; l.ma = Math.max(0, (l.ma || 0) - 8); if (dau) H.nho(5, ch); return kq(pick(["Ngươi không biết nên khấn gì với chính mình. Cuối cùng chỉ nói: \"Vất vả rồi.\"", "Khói đi thẳng lên, tới ngang tầm mắt thì rẽ sang phía ngươi. Ngươi xua tay. Khói vẫn rẽ.", "Ba nén hương. Nén giữa cháy nhanh hơn hẳn, như có ai đang vội."]), ch.concat(W.ap("ll+5 van+1")), { bg: "mo" }); }
    n.dkX = 1; const nho = (l.tue || 0) >= 55, a = n.md || []; n.md = []; a.forEach((m) => { const q = Object.assign({}, m, { id: "m" + Date.now().toString(36) + ri(1, 9999), lv: Math.min(m.lv || 0, lvTa()), bm: 0, cong: Math.min(m.cong || 0, 5) }); G.nhanDo(q); ch.push([q.ten, 1, q.ph]); }); if (!nho) { l.ma = (l.ma || 0) + 8; if (Q.tc) Q.tc("thien", -3); } H.nho(8, ch);
    const c = n.cuop && W.ngId(n.cuop), cn = c && !c.chet && c.giuDo ? W.noiId(c.o) : null; if (cn) cn.an = 0;
    return kq((a.length ? nho ? "Ngươi đào thẳng xuống đúng chỗ, không trượt nhát xẻng nào. Đồ nằm im trong bọc vải, linh tính ngủ say, gặp hơi tay ngươi thì trở mình." : "Quan tài mục quá nửa. Ngươi cố không nhìn người nằm trong. Nhưng đồ người ấy mang thì vừa tay ngươi một cách kỳ lạ." : "Trống. Đất từng bị xới, đã lâu.") + (cn ? " Có một dấu hiệu khắc trên nắp: " + c.ten + ". Kẻ ấy đang ở " + cn.ten + ", mang theo " + c.giuDo.m.ten + "." : ""), ch.concat(nho ? [] : [["Tâm ma dày thêm", 0]]), { bg: "mo" });
  };

  /* trọng sinh: những chuyện đáng ghi vào nhật ký, do kiếp nạn báo sang */
  LH.DS["nghichdong:qua"] = ["Ngày sinh nhật, ngươi bỗng thấy nhẹ cả người, như vừa bước qua một chỗ hiểm nào đó mà không biết.", "atk+3 hp+3"]; LH.DS["nghichdong:hoa"] = ["Trời chưa mưa mà có người lạ dúi cho ngươi cái nón. Đi được một đoạn thì mưa.", "van+5"]; LH.DS["nghichdong:vong"] = ["Ngươi đi qua cây cầu nào cũng đếm nhịp, và lần nào cũng đếm đúng trước khi đi hết.", "xp+40 van+1"];

  /* ================= BẢNG DÒNG KIẾP ================= */
  const VAI = { lu: "Đạo lữ kiếp trước", con: "Con ngươi", chau: "Cháu chắt của ngươi", de: "Đồ đệ cũ", doton: "Đồ tôn", nghia: "Huynh đệ kết nghĩa", haunghia: "Con cháu của huynh đệ cũ", haulu: "Người nhà của đạo lữ cũ", ban: "Bạn cũ", thay: "Sư phụ cũ", giet: "Kẻ giết ngươi", gietcon: "Kẻ giết con ngươi", hauthu: "Con cháu kẻ giết ngươi", thu: "Kẻ thù cũ" };
  const CACH = { dau: "Kiếp đầu tiên", uong: "Uống cạn bát canh, quên hết", nhap: "Nhấp một ngụm, nhớ lờ mờ", do: "Đổ canh xuống sông, nhớ gần hết", nghich: "Đi ngược cầu, trọng sinh" };
  H.VAI = VAI; H.CACH = CACH; H.quen = quen;
  (root.TKMOD = root.TKMOD || []).push((U) => {
    const { TO, HD, nut, nho, esc, chips, chip } = U; void chips; void chip; void HD;
    TO.dongkiep = () => {
      const l = L(), x = S().W.dk || { mat: [] }, ks = (S().W.kiep || []).slice().reverse(), tt = (l && l.tue) || 0; let h = "";
      if (l) {
        h += '<div class="dkd"><b>Kiếp thứ ' + (ks.length + 1) + "</b><span>" + (l.dk && l.dk.k !== "dau" ? "Năm " + nhieu(l.dk.n0 + 1) + " tới nay. " + CACH[l.dk.k] : "Chưa có kiếp trước nào. Sống xong kiếp này, thiên hạ này vẫn còn đó cho kiếp sau.") + "</span></div>";
        if (l.dk && !["dau", "nghich"].includes(l.dk.k)) h += '<h3>Túc tuệ ' + tt + '/100</h3><div class="dkt"><i style="width:' + tt + '%"></i></div><ol class="dkb">' + H.BAC.map((b) => '<li class="' + (tt >= b[0] ? "co1" : "") + '"><b>' + b[1] + "</b><span>" + b[2] + "</span><em>" + b[0] + "</em></li>").join("") + '</ol><p class="gt">Gặp người cũ, đọc bia mộ, mở lại động phủ xưa thì nhớ thêm.</p>';
        if (l.dk && l.dk.k !== "dau" && l.tgs) { const a = quen(), biet = tt >= 15, t = T(); if (a.length) h += "<h3>Dây nối còn lại</h3>" + (biet ? '<div class="ds">' + a.slice(0, 9).map((p) => { const w = l.tgs.find((q) => q && !q.bc && q.ng.includes(p)), n = w && w.noi.find((q) => q.id === p.o), cung = w === t; return '<div class="kh"><div class="khc"><b>' + esc(p.ten) + "</b><small>" + VAI[p.kc.v] + ". " + canhG(p.lv) + (n ? ", ở " + esc(n.ten) : "") + (cung ? "" : ", giới khác") + (p.kc.gap ? ". Đã gặp" : "") + "</small></div>" + (cung && n ? nho("dkDi|" + n.id, "Tìm tới") : "") + "</div>"; }).join("") + "</div>" : "<p>Có " + a.length + " người trong thiên hạ từng quen ngươi. Ngươi chưa nhớ ra họ là ai.</p>"); }
      }
      if (ks.length) {
        const mot = (k) => { const t = l && l.tgs && k.mo && l.tgs[k.mo.g], n = t && !t.bc && t.noi.find((q) => q.mk === k.id), m = (x.mat || []).filter((y) => y.k === k.id && !y.truoc); let o = '<div class="dkk"><b>' + esc(k.ten) + "</b><small>" + G.canh(k.r, k.t) + ", sống " + so(k.tuoi) + " năm" + (k.id ? ". Năm " + nhieu(k.n0 + 1) + " tới " + nhieu(k.n1 + 1) : "") + "</small><p>" + esc(k.ket || Hoa(k.ly || "không rõ vì sao")) + "." + (k.cach === "nghich" ? " Kiếp này đi ngược cầu mà có." : "") + "</p>"; if (k.mo) o += "<p>" + (n && n.an === 0 ? "Mộ ở " + esc(n.ten) + (k.mo.gan ? ", gần " + esc(k.mo.gan) : "") + "." : k.mo.gan ? "Mộ ở đâu đó gần " + esc(k.mo.gan) + "." : "") + "</p>"; if (m.length) o += "<p>" + m.slice(0, 3).map((y) => esc(y.ten) + " mất năm " + nhieu(y.nam + 1)).join(", ") + ".</p>"; if (n && t === T()) o += '<div class="hang">' + nho("dkDi|" + n.id, "Tới mộ") + "</div>"; return o + "</div>"; };
        h += "<h3>Những kiếp đã qua</h3>" + ks.slice(0, 2).map(mot).join("") + (ks.length > 2 ? "<details><summary>" + (ks.length - 2) + " kiếp trước nữa</summary>" + ks.slice(2).map(mot).join("") + "</details>" : "");
        const nn = [x.nha && "Nhà họ " + esc(x.nha.ho) + (x.nha.mat ? ", tan năm " + nhieu(x.nha.mat + 1) : ", vẫn còn"), x.tong && esc(x.tong.ten) + (x.tong.mat ? ", tan năm " + nhieu(x.tong.mat + 1) : ", vẫn mở sơn môn")].filter(Boolean); if (nn.length) h += "<h3>Để lại cho đời</h3><p>" + nn.join("<br>") + "</p>";
      }
      h += "<details><summary>Luật của dòng sông</summary><p>Mọi kiếp cùng ở trong một thiên hạ. Ngươi chết thì năm tháng vẫn trôi: người quen già đi, con cháu lớn lên, mộ nằm đúng chỗ ngươi ngã xuống.</p><p>Uống canh thì quên. Bỏ lại bao nhiêu ký ức trên cầu, bấy nhiêu có thể tự đi bộ về tìm ngươi.</p><p>Còn chấp niệm thì đi ngược cầu được, một lần: sống lại đúng kiếp vừa rồi từ năm mười tám tuổi, vẫn những người ấy, họ chưa làm gì cả.</p><p>Vài người có tên trong sổ trời, đời nào cũng sinh lại y hệt và không nhớ gì. Chỉ ngươi sửa được số của họ.</p></details>";
      return ["Dòng kiếp", h];
    };
    const them0 = TO.them; TO.them = function () { const r = them0.apply(this, arguments), l = L(), n = (S().W.kiep || []).length; r[1] = r[1].replace('<div class="viec">', '<div class="viec">' + nut("moTo|dongkiep", "Dòng kiếp", n ? "Kiếp thứ " + (n + 1) + (l && l.dk && !["dau", "nghich"].includes(l.dk.k) ? ", túc tuệ " + (l.tue || 0) + "/100" : "") : "Kiếp này nối sang kiếp sau ra sao")); return r; };
    HD.dkDi = (id) => { const n = W.noiId(id); if (!n) return; n.an = 0; const b = document.createElement("button"); b.dataset.a = W.xa(n, T()) < 9 ? "moTo|diem|" + n.id : "dichM|n:" + n.id; document.querySelector("#app").appendChild(b); b.click(); b.remove(); };
  });

  root.TKDK = H; if (typeof module !== "undefined") module.exports = H;
})(typeof window !== "undefined" ? window : globalThis);
