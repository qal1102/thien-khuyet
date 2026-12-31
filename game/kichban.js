/* Thiên Khuyết: máy chạy bàn tay vàng, dị biến, nhớ kiếp trước, ngả rẽ và kết cục.
   Của cả tài khoản lưu: S.W.lh2 = { lan, da:[kịch bản đã trúng], ket:{mã:số lần}, xem:{quyển:1}, vm:{quyển:1}, cd:{chuyện dài:1}, khac, truoc, ds }.
   Của một đời: L.kb = { id, i, v, last, noi, chon:[], xong }, L.md.bien = {k}. */
(function (root) {
  "use strict";
  const G = root.TKG || require("./engine.js"), W = root.TKW || G.W, D = root.TKD || require("./data.js"), X = root.TKX || require("./truyen.js"), C = root.TKC || require("./chuyen.js"), NQ = root.TKNQ || require("./nhanqua.js"), M = root.TKMD || require("./machchinh.js"), CDH = root.TKCHD;
  const KB = root.TKKB || require("./bantay.js"), LH = root.TKLH || require("./luanhoi.js");
  const H = (root.TKKBM = { KB, LH });
  const S = () => G.state(), L = () => S() && S().L, T = () => W.T && W.T(), so = (x) => G.so(x), ri = G.ri, pick = G.pick, rnd = () => G.rnd(), may = (p) => G.gm("luon") || rnd() * 100 < p, kep = (x, a, b) => Math.max(a, Math.min(b, x)), gia = () => G.giaTri();
  const kq = (t, c, o) => G.kq(t, c || [], o), hang = (c) => S().hang.push(c), md = () => M.khoi();
  const loi = (e) => { if (root.TMLOI || (typeof process !== "undefined" && process.env && process.env.TMLOI)) throw e; };
  const lh = (H.lh = () => { const w = S().W; const x = (w.lh2 = w.lh2 || { lan: w.kiep.length, da: [], ket: {}, xem: {}, vm: {}, cd: {} }); return x; });
  const btv = (k) => (L().btv || []).includes(k), kb = () => L() && L().kb, bo = () => KB[kb().id];

  /* bàn tay vàng mới cũng có tên trong bảng chung */
  for (const k in KB) D.BTV[k] = [KB[k].ten, KB[k].luat];
  H.DS_ID = Object.keys(KB).filter((k) => !KB[k].an);

  /* ---------- thay tên trong lời ---------- */
  const banDau = () => { const l = L(), n = l.nm && l.nm.ban && W.ngId(l.nm.ban); if (n && !n.chet) { n.cot = n.cot || "ban"; return n; } if (l.kbBan) { const p = W.ngId(l.kbBan); if (p && !p.chet) return p; } const t = T(), p = t.ng.filter((x) => !x.chet && !x.q && !x.cot && (x.tu || 20) >= 18 && !l.lu.includes(x.id)).sort((a, b) => W.qh(b) - W.qh(a))[0]; if (p) { l.kbBan = p.id; p.cot = "ban"; } return p || { ten: "người bạn cũ", id: "" }; };
  const nguoiQuen = () => { const t = T(), l = L(), m = l.md, c = m.bien && m.bien.ai && W.ngId(m.bien.ai); if (c && !c.chet) return c; const a = t.ng.filter((x) => !x.chet && !x.q && x.cot !== "trieukhai" && x.cot !== "cophong" && (x.tu || 20) >= 18).sort((x, y) => W.qh(y) - W.qh(x)), p = a[Math.min(a.length - 1, ri(0, 2))] || banDau(); if (m.bien) m.bien.ai = p.id; return p; };
  const kiepTruoc = () => { const k = S().W.kiep; return k.length ? k[k.length - 1].ten : "Mạc Vấn"; };
  const chu = (s, n) => { const l = L(); return String(s).split("{B}").join(banDau().ten).split("{K}").join(kiepTruoc()).split("{N}").join((n && n.ten) || "nơi này").split("{T}").join(l.dao || l.ten); };
  const gioi = (s) => (L().gt === "f" ? s.replace(/Tiểu tử/g, "Nha đầu").replace(/tiểu tử/g, "nha đầu") : s);

  /* ================= BÀN TAY VÀNG ================= */
  /* trúng cái nào: ưu tiên cái chưa từng gặp */
  const rut = () => { const x = lh(); let a = H.DS_ID.filter((k) => !x.da.includes(k)); if (!a.length) { x.da = x.da.slice(-3); a = H.DS_ID.filter((k) => !x.da.includes(k)); } return pick(a); };
  const CONG = {
    trungsinh: () => { for (let i = 0; i < 3; i++) G.hocSach(G.sachRoll ? G.sachRoll(3) : Object.keys(D.C)[5]); },
    caudao: () => { const l = L(); l.vv.atk = (l.vv.atk || 0) - 10; },
    mophong: () => {}, quydi: () => {}, binhnho: () => { L().bnLuot = L().luot - 8; }, diemdanh: () => {},
  };
  G.kbDat = function (id) {
    const l = L(); if (!l || !KB[id]) return null;
    if (l.kb && l.kb.id === id) return null;
    l.btv = l.btv.filter((k) => !KB[k]).concat(id); l.kb = { id, i: 0, v: 0, goc: l.r, last: l.r > 0 ? l.r - 1 : 0, chon: [], dd: {} };
    const x = lh(); x.da = x.da.filter((k) => k !== id).concat(id); if (CONG[id]) try { CONG[id](); } catch (e) { loi(e); }
    M.ghiKe("Bàn tay vàng: " + KB[id].ten + ".", 5); G.ghi("Trúng bàn tay vàng: " + KB[id].ten + "."); const s = l.su[l.su.length - 1]; if (s) s[4] = 1;
    if (l.md && l.md.r === l.r && ["giua", "trum"].includes(l.md.b) && coKb(l.r)) M.toi("kb");
    return l.kb;
  };
  /* cảnh vô tình trúng */
  function trung(id) {
    const l = L(); if (id === "nghichdong" && !l.nd) id = "trungsinh"; const k = KB[id]; if (!k) return null; banDau(); const p = [["Bàn tay vàng: " + k.ten, 1]];
    G.kbDat(id); const c = { k: "kq", lon: 1, _x: 1, bg: k.mo.bg || "nui", txt: (id === "trungsinh" && S().W.kiep.length ? "Không phải kiếp vừa rồi. Là một kiếp xa hơn nhiều, trước cả khi có cái tên " + kiepTruoc() + ".\n\n" : "") + gioi(chu(k.mo.x)), ch: p, vang: k.ten, luat: k.luat }; if (k.mo.ai) c.ai = k.mo.ai; return c;
  }
  H.trung = trung;
  const choTrung = () => { const l = L(); return l && l.tgs && !l.kb && !btv("vodich") && !l.lyDo && !(T() && T().bc); };

  /* hồi kế tiếp ở cảnh giới nào */
  /* trúng muộn (từ Tiên Tôn trở lên): các hồi kể liền nhau, không phải chờ lên cảnh giới */
  const muon = () => { const k = kb(); return !!(k && !k.xong && k.goc >= 12); };
  const canR = () => { const k = kb(); if (!k || k.xong) return 99; const b = bo(), h = b.hoi[k.i] || b.cuoi, dau = k.i === 0; return dau || muon() ? Math.max(h.r, k.goc) : Math.max(h.r, k.last + 1); };
  H.canR = canR;
  const coKb = (r) => { const k = kb(); return !!(k && !k.xong && r >= canR() && (!L().md || L().md.kbR !== r + 1)); };
  const hoiNay = () => { const k = kb(), b = bo(); return b.hoi[k.i] || b.cuoi; };
  M.chen.kb = {
    co: coKb, o: () => hoiNay().o, ten: () => chu(hoiNay().t), nho: () => { const k = kb(), b = bo(); return k.i < b.hoi.length ? b.goi + ", hồi " + (k.i + 1) + "/" + (b.hoi.length + 1) : b.goi + ", hồi cuối"; },
    lam: () => {
      const k = kb(), b = bo(), h = hoiNay(), n = W.noiId(L().md.noi), cuoi = k.i >= b.hoi.length; if (n) n.th = 1;
      const lua = cuoi ? h.l.map((x, i) => { const duoc = x[3](k.v), da = lh().ket[k.id + ":" + x[2]]; return [chu(x[0]), duoc ? chu(x[1]) + (x[4] ? ". Đánh: " + G.duBao(oCuoi())[0].toLowerCase() : "") : da ? chu(x[1]) : "Con đường này chưa mở. " + chu(x[1]), "kbCuoi", [i], duoc ? 0 : 1]; }) : h.l.map((x, i) => [chu(x[0]), chu(x[1]), "kbChon", [k.i, i]]);
      if (cuoi) lua.push(["Chưa phải lúc", "Để tới cảnh giới sau", "kbHoan"]);
      const c = { k: "chon", bg: h.bg || (n ? (C.LOAI[n.k] || [])[3] : "nui"), ten: chu(h.t), txt: gioi(chu(h.x, n)), lua, vang: b.ten }; if (h.ai) c.ai = h.ai; if (h.anh) c.anh = h.anh; return (S().canh = c);
    },
  };
  H.demHoi = () => { const k = kb(); return "Bàn tay vàng, " + (k.i < bo().hoi.length ? "hồi " + (k.i + 1) + "/" + (bo().hoi.length + 1) : "hồi cuối"); };
  H.ngay = () => { const l = L(); return !!(muon() && !S().canh && !btv("vodich") && canR() <= l.r && !(T() && T().bc)); };
  G.kbNgay = () => { if (!H.ngay()) return null; const c = M.chen.kb.lam(); c.lon = 1; return c; };
  /* Cheat: đổi bàn tay vàng, kể lại từ cảnh mở đầu */
  G.kbGod = (id) => { const l = L(), s = S(); if (!l || !KB[id]) return; if (s.canh && s.canh.luat) s.canh = null; s.hang = s.hang.filter((c) => !c.luat); l.kb = null; const c = trung(id); if (c) s.hang.unshift(c); };
  const oCuoi = () => { const l = L(), o = { ten: { hethong: "Người đọc thẻ", caudao: "Kẻ đốt thành", xuyenthu: chu("{B} của nguyên tác") }[kb().id] || "Kẻ chặn đường", lv: kep(l.r * 4 + 2, 0, 79), h: "loi", loai: "nguoi", trum: 1, tay: 1 }; if (bo().dich) Object.assign(o, bo().dich()); o.kho = M.vua(o, 2); return o; };
  G.kbChon = function (i, j) {
    const k = kb(); if (!k || k.xong || k.i !== i) return G.tiep(); const h = bo().hoi[i], x = h.l[j]; if (!x) return G.tiep(); const l = L(), m = l.md; W.qua(0.5, 1); if (l.lyDo) return G.tiep();
    k.v += x[4]; k.chon.push(j); k.i++; k.last = l.r; m.kbR = l.r + 1; M.ghiKe(chu(x[0]).replace(/^"|"$/g, "") + ".", 5);
    const n = W.noiId(m.noi), c = G.ap(x[3]), t = bo().truc; if (x[4]) c.push([(x[4] > 0 ? t[1] : t[0]) + " thêm một bước", x[4] > 0 ? 1 : 0]);
    if (m.b === "kb") M.toi("bien");
    const o = { bg: h.bg || (n ? (C.LOAI[n.k] || [])[3] : "nui") }; if (h.ai) o.ai = h.ai; return kq(gioi(chu(x[2], n)), c, o);
  };
  G.kbHoan = function () { const l = L(), m = l.md, k = kb(); if (k) k.last = l.r; m.kbR = l.r + 1; if (m.b === "kb") M.toi("bien"); return kq("Ngươi quay đi. Có những cánh cửa đứng yên chờ mình được khá lâu.", [["Kết cục này chờ tới cảnh giới sau", 1]]); };
  G.kbCuoi = function (j) {
    const k = kb(); if (!k || k.xong) return G.tiep(); const x = bo().cuoi.l[j]; if (!x || !x[3](k.v)) return null;
    if (x[4]) { W.qua(0.5, 1); return W.danh(oCuoi(), "kbCuoi", [j]); }
    return ketKb(x[2]);
  };
  W.sau.kbCuoi = (d, c, j) => { const k = kb(); if (!k || k.xong) return kq("Xong.", c); return ketKb(bo().cuoi.l[j][2]); };
  W.thuaRoi.kbCuoi = W.chayRoi.kbCuoi = () => {};
  function ketKb(e) {
    const k = kb(), b = bo(), x = b.ket[e]; k.xong = e; k.i = b.hoi.length + 1; const m = L().md; m.kbR = L().r + 1; if (m.b === "kb") M.toi("bien");
    return ketDoi2(k.id + ":" + e, x[0], [["", gioi(chu(x[1]))]], x[2]);
  }

  /* ================= KẾT CỤC ================= */
  /* mọi kết cục đều qua đây: cảnh kết, lời đoạn từng người, rồi chọn khép lại hay đi tiếp */
  function ketDoi2(ma, ten, ds, disan, hanKhep) {
    const l = L(), x = lh(), moi = !x.ket[ma]; x.ket[ma] = (x.ket[ma] || 0) + 1; l.ketMa = ma; l.ketTen = ten; M.ghiKe("Kết cục: " + ten + ".", 3); G.ghi("Kết cục: " + ten + "."); const s = l.su[l.su.length - 1]; if (s) s[4] = 1;
    const kbId = String(ma || "").split(":")[0], nenKet = (KB[kbId] && KB[kbId].mo && KB[kbId].mo.bg) || "muagat";
    S().canh = { k: "thoai", ds: M.loiNoi(ds, 0), bg: nenKet };
    hang({ k: "ketmoi", ma, ten, moi, disan: disan || "", bg: nenKet });
    hang({ k: "chon", bg: nenKet, _x: 1, lon: 1, txt: "Chuyện của " + (l.dao || l.ten) + " tới đây có thể khép lại.", lua: [["Khép lại kiếp này", disan ? disan : "Nghe người đời kể lại, rồi sang kiếp mới", "kbKhep"]].concat(hanKhep ? [] : [["Ở lại, đi tiếp quyển đang dở", "Kết cục này đã ghi vào sổ", "kbO"]]) });
    return S().canh;
  }
  H.ketDoi2 = ketDoi2;
  /* lời đoạn: từng lựa chọn giữa quyển để lại một dòng */
  const doan = () => { const l = L(), m = l.md, c = (m && m.chon) || {}, a = Object.keys(c).map((r) => LH.HAU[r] && LH.HAU[r][c[r]]).filter(Boolean); const v = Object.keys((m && m.doi) || {}).map((r) => LH.VM[r] && LH.VM[r][1]).filter(Boolean); if (v.length) a.push("Kiếp này ngươi đã đổi được số phận của " + v.join(", ") + "."); return a.slice(-9).map((t) => ["", chu(t)]); };
  H.doan = doan;
  /* ở lại: nếu vừa gặp kết thật thì quyển mười chín coi như đã xong */
  G.kbO = function () { const m = L() && L().md; if (m && m.that === 1 && m.r === 18 && m.b === "trum") { m.that = 2; return G.kbVm(18); } return G.tiep(); };
  G.kbKhep = function () { const l = L(); l.ket = l.ketTen || l.ket; return G.khep(); };

  /* sang kiếp: chép lại những gì đáng nhớ */
  const khep0 = G.khep;
  function chot() {
    const st = S(), k = st.W.kiep[st.W.kiep.length - 1], l = st.L; if (!l || !st.canh || st.canh.k !== "het" || l.daChot) return; l.daChot = 1;
    const x = lh(); x.lan++; if (l.ket && l.ket !== l.ketTen) x.ket["d_" + l.ket] = (x.ket["d_" + l.ket] || 0) + 1; else if (!l.ketMa) { const c = LH.CHET.find((y) => y[0].test(l.lyDo || k.ly || "")) || LH.CHET[LH.CHET.length - 1]; x.ket[c[1]] = (x.ket[c[1]] || 0) + 1; k.ketNho = [c[2], c[3]]; }
    const m = l.md; if (m) for (const r in m.xong) if (m.xong[r] === "xong") x.xem[r] = 1; for (const c in l.cdX || {}) if (l.cdX[c] === "xong") x.cd[c] = 1;
    x.ds = l.ketMa && LH.DS[l.ketMa] ? l.ketMa : null; x.truoc = { ten: l.dao || l.ten, r: l.r, kb: l.kb && l.kb.id, ket: l.ketTen || (k.ketNho || [])[0] || l.ket || "" };
    k.kb = l.kb && KB[l.kb.id] ? KB[l.kb.id].ten : ""; if (l.ketTen && !k.ket) k.ket = l.ketTen;
  }
  G.khep = function () {
    const l0 = L(), d = l0 && l0.ket && !l0.lyDo && !l0.daDoan ? doan() : [];
    if (d.length) { l0.daDoan = 1; S().canh = { k: "thoai", ds: [["", "Về sau, người ta kể lại thế này."]].concat(d), bg: "muagat" }; hang({ k: "khepLai" }); return S().canh; }
    const r = khep0.apply(this, arguments); try { chot(); } catch (e) { loi(e); } return r; };
  const tiep0 = G.tiep;
  G.tiep = function () {
    let r = tiep0.apply(this, arguments);
    try {
      if (S().canh && S().canh.k === "khepLai") { S().canh = null; return G.khep(); }
      chot(); if (choTrung() && !S().canh && !S().hang.length) { const c = xetTrung(); if (c) { S().canh = c; return c; } }
    } catch (e) { loi(e); }
    return S().canh === undefined ? r : S().canh;
  };
  /* vô tình: sau vài việc đầu đời, hoặc vài lượt với đời đang chơi dở */
  function xetTrung() {
    const l = L(); if (!choTrung()) return null; if (l.kbHen === undefined) l.kbHen = l.nm && !l.nm.xong ? l.luot + ri(2, 5) : l.luot + ri(1, 3);
    if (l.nm && !l.nm.xong) { if (l.kbB === undefined) l.kbB = ri(2, 4); if (l.nm.b < l.kbB || l.nm.thuaDai || l.nm.vong) return null; } else if (l.luot < l.kbHen) return null;
    return trung(l.kbEp && KB[l.kbEp] ? l.kbEp : rut());
  }

  /* ---------- vào đời: di sản, lời lão quét sân, chữ khắc lại ---------- */
  const tao0 = G.taoDoi;
  G.taoDoi = function (o) {
    const ep = o && o.btv && KB[o.btv] ? o.btv : null, o2 = ep ? Object.assign({}, o, { btv: "khong" }) : o, r = tao0.call(this, o2);
    try { const l = L(); if (l) { if (ep) l.kbEp = ep; const x = lh(); l.lan = x.lan; if (x.ds && LH.DS[x.ds] && !btv("vodich")) { const d = LH.DS[x.ds]; S().hang.splice(Math.min(1, S().hang.length), 0, { k: "kq", bg: "nui", txt: d[0], ch: [["Di sản kiếp trước", 1]].concat(G.ap(d[1])) }); }
      if (x.khac) { const k = LH.KHAC[x.khac.i]; if (k) { if (k[2] === "thuoc") l.dan.hoixuan = (l.dan.hoixuan || 0) + 5; if (k[2] === "com") l.vv.hp = (l.vv.hp || 0) + 6; if (k[2] === "tin") l.khacTin = 1; if (k[2] === "ban") l.khacBan = 1; } } } } catch (e) { loi(e); }
    return r;
  };
  M.moKhac = function (r, ds) {
    const l = L(), x = lh(), n = l.lan || 0;
    if (r === 0 && n > 0) { const a = LH.LAO[Math.min(n, LH.LAO.length) - 1], b = l.bc === "hd" ? (s) => s.replace(/Lão quét sân/g, "Bác lao công").replace(/lão quét sân/g, "bác lao công") : (s) => s; return ds.slice(2, 3).concat([["huyentran", b(a[0])], ["T", a[1]], ["huyentran", b(a[2])], ["huyentran", "\"Muốn biết thì Trúc Cơ đi đã. Chuyện này con thuộc rồi mà.\""]]); }
    if (x.xem[r] && ds.length > 3) return [["", "Ngươi có cảm giác mình đã đọc quyển này rồi. Lần này, có lẽ nên lật trang theo cách khác."]].concat(ds.slice(0, 1), ds.slice(-1));
    return ds;
  };
  M.boCd = (id) => !!lh().cd[id] && !(L().cd && L().cd.id === id);

  /* năm đầu đã sống một lần thì được lướt qua */
  const nm0 = G.nmMo;
  G.nmMo = function () { const c = nm0.apply(this, arguments), l = L(); if (l && l.khacBan && l.nm) { const p = W.ngId(l.nm.ban); if (p) p.qh = 45; } if (c && c.k === "chon" && (l.lan || 0) > 0 && l.nm && l.nm.b === 0) c.lua.push(["Những chuyện này ngươi nhớ hết rồi", l.nm.tan ? "Lướt tới ngày lên đài bến sông" : "Lướt thẳng tới đêm trước đại bỉ", "kbLuot"]); return c; };
  G.kbLuot = function () { const l = L(), n = l.nm; if (!n) return G.tiep(); n.b = n.tan ? 3 : 5; const p = W.ngId(n.ban); if (p) W.themQh(p, 20); W.qua(6, 1); const a = Object.keys(D.C).filter((k) => D.C[k].h && D.C[k].ph <= 2 && !l.sk[k] && l.hes.includes(D.C[k].h)), s = pick(a.length ? a : Object.keys(D.C).filter((k) => D.C[k].h)); return kq("Tháng ngày trôi qua đúng như trong trí nhớ: cái giường, cuốn sách, ba kẻ xách bao. Ngươi làm trước cả khi người ta kịp nói. " + (p ? p.ten + " nhìn ngươi đầy nghi ngờ. \"Ngươi biết trước à?\"" : ""), [[G.hocSach(s), 1]].concat(G.ap("xp+45 lt+120 danhvong+5"), p ? [["Thân hơn với " + p.ten, 1]] : []), p ? { ai: "ng:" + p.id } : {}); };

  /* ================= DỊ BIẾN ================= */
  const BI = (k) => LH.BIEN.find((b) => b.k === k);
  const coBien = (r) => { const l = L(), m = l.md; if (r < 1 || r > 17 || (m.bien && m.bien.xong)) return false; if (m.bien) return true;
    /* quyển có chuyện dài thì lần đầu không chen thêm */
    const q = M.Q[r]; if (q.cd && !lh().cd[q.cd] && (l.cdX || {})[q.cd]) return false;
    const da = (m.bienDa = m.bienDa || []), xa = lh().bienXa || [], kt = (M.ch(r).boss || {}).ai, hop = LH.BIEN.filter((b) => !(LH.CAM[b.k] || "").split(" ").includes(kt)), a = hop.filter((b) => !da.includes(b.k)), b2 = a.filter((b) => !xa.includes(b.k)); const b = pick(b2.length ? b2 : a.length ? a : hop); m.bien = { k: b.k }; da.push(b.k); if (da.length > 17) da.shift(); const x = lh(); x.bienXa = (x.bienXa || []).concat(b.k).slice(-14); return true; };
  const cb2 = (s) => { const m = L().md, q = M.Q[m.r]; return String(s).split("{V}").join(tenVat(m.r)).split("{K}").join(M.bossTen(m.r)).split("{A}").join(nguoiQuen().ten).split("{T}").join(L().dao || L().ten); };
  const tenVat = (r) => ({ 5: "tờ khế ước của linh mạch", 6: "khế đất linh mạch", 7: "bản đồ hai linh mạch", 8: "tấm lệnh lên đỉnh núi", 9: "tờ tiên tịch", 10: "thẻ ngồi ghế Kim Tiên", 11: "thẻ ngồi ghế Thái Ất", 12: "chìa khoá ngôi mộ", 13: "thẻ ngồi ghế Tiên Vương", 14: "thẻ ngồi ghế Tiên Đế", 15: "chiếc thìa của Thiên Đế", 16: "một trang của cuốn sổ", 17: "cây chổi của lão" }[r] || (M.Q[r].vat || ["thứ ấy"])[0]);
  M.chen.bien = {
    co: coBien, o: () => BI(L().md.bien.k).o, ten: () => cb2(BI(L().md.bien.k).t), nho: () => "Quyển này rẽ sang hướng khác",
    lam: () => { const m = L().md, b = BI(m.bien.k), n = W.noiId(m.noi), p = nguoiQuen(); if (n) n.th = 1; const x = cb2(b.x), c = { k: "chon", bg: n ? (C.LOAI[n.k] || [])[3] : "nui", ten: cb2(b.t), txt: x, lua: b.l.map((y, i) => [cb2(y[0]), cb2(y[1]), "kbBien", [i]]) }; if (/\{A\}/.test(b.x + b.t) && p.id) c.ai = "ng:" + p.id; else if (["hoa", "thuong", "roi", "do", "nghi", "cuoi", "nha", "guong", "luat"].includes(b.k)) c.ai = M.ch(m.r).boss.ai === "kieptruoc" ? undefined : M.ch(m.r).boss.ai; else if (b.k === "mao" || b.k === "chau") { c.anh = b.k === "mao" ? "tre_nam" : "tre_be"; } return (S().canh = c); },
  };
  G.kbBien = function (i) {
    const l = L(), m = l.md; if (m.b !== "bien" || !m.bien) return G.tiep(); const b = BI(m.bien.k), y = b.l[i], f = y[4] || {}; W.qua(0.5, 1); if (l.lyDo) return G.tiep();
    if (f.danh && !m.bien.danh) { m.bien.danh = 1; m.bien.i = i; const o = { ten: { nham: "Ba tên bịt mặt", cuoi: "Toán người lạ giữa đêm" }[m.bien.k] || "Đám săn tiền thưởng", lv: kep(G.lv(), 0, 79), h: "kim", loai: "nguoi", tay: 1 }; o.kho = M.vua(o, 3); return W.danh(o, "kbBien", [i]); }
    return xongBien(i, []);
  };
  W.sau.kbBien = (d, c, i) => (L().md.b === "bien" ? xongBien(i, c) : kq("Xong.", c)); W.thuaRoi.kbBien = W.chayRoi.kbBien = () => { const m = L() && L().md; if (m && m.bien) m.bien.danh = 0; };
  function xongBien(i, c0) {
    const l = L(), m = l.md, b = BI(m.bien.k), y = b.l[i], f = y[4] || {}, p = nguoiQuen(), txt = cb2(y[2]), ten = cb2(y[0]), n = W.noiId(m.noi), c = c0.concat(G.ap(y[3] || "")), q = M.Q[m.r];
    if (f.kho) { m.bk = (m.bk || 0) + f.kho; c.push([f.kho > 0 ? "Trận lớn sẽ khó hơn" : "Trận lớn sẽ dễ hơn", f.kho < 0 ? 1 : 0]); }
    if (f.cb && !m.cb[f.cb]) { m.cb[f.cb] = f.cb === "ban" ? p.ten || 1 : 1; c.push([{ tin: "Biết chỗ hở của địch", ban: "Có người đứng cạnh trận tới", the: "Có người chống lưng", dan: "Đủ thuốc" }[f.cb], 1]); }
    if (f.qh && p.id) { W.themQh(p, f.qh); c.push([p.ten + (f.qh > 0 ? " thân hơn" : " xa cách hơn"), f.qh > 0 ? 1 : 0]); }
    if (f.tc && NQ.TRUC[f.tc[0]]) NQ.tc(f.tc[0], f.tc[1]);
    if (f.vat) { if (q.vat && !q.can5 && !q.ghe) { m.vat = 1; c.push(["Có được: " + q.vat[0], 1]); } else { m.bk = (m.bk || 0) - 2; c.push(["Nắm được " + tenVat(m.r) + ", trận lớn dễ hơn nhiều", 1]); } }
    if (f.no) { m.noAi = m.r; c.push(["Mang nợ " + M.bossTen(m.r), 0]); }
    m.bien.xong = 1; M.ghiKe(cb2(b.t) + ": " + ten.replace(/^"|"$/g, "").replace(/^./, (z) => z.toLowerCase()) + ".", 0); M.toi("giua");
    const o = { bg: n ? (C.LOAI[n.k] || [])[3] : "nui" }; if (/\{A\}/.test(y[2]) && p.id) o.ai = "ng:" + p.id; else if (/\{K\}/.test(y[2]) && M.ch(m.r).boss.ai !== "kieptruoc") o.ai = M.ch(m.r).boss.ai; return kq(txt, c, o);
  }

  /* ================= NHỚ KIẾP TRƯỚC: đổi số phận, ngả rẽ ================= */
  M.themTrum = function (r) {
    const a = [], x = lh(), v = LH.VM[r]; if (v && x.xem[r]) a.push([chu(v[0]), x.vm[r] ? "Đổi số phận, như kiếp trước đã từng" : "Điều này chỉ kẻ đã sống một lần mới biết", "kbVm", [r]]);
    if (r === 18 && demVm() >= 12 && !(L().md && L().md.that)) a.push([LH.THAT[1], "Kết thật. Ngươi đã gom đủ người", "kbThat"]);
    const e = LH.RE[r]; if (e) a.push([e[1], "Ngả rẽ: đời này khép lại theo cách khác", "kbRe", [r]]); return a;
  };
  const demVm = (H.demVm = () => { const m = L() && L().md, x = lh().vm; return new Set(Object.keys(x).concat(Object.keys((m && m.doi) || {}))).size; });
  G.kbVm = function (r) {
    const m = L().md, v = LH.VM[r]; if (!v || m.r !== r || m.b !== "trum") return G.tiep(); const x = lh(), moi = !x.vm[r]; x.vm[r] = (x.vm[r] || 0) + 1; (m.doi = m.doi || {})[r] = 1; W.qua(0.5, 1); if (L().lyDo) return G.tiep(); M.ghiKe("Đổi số phận: " + v[1] + ".", 3);
    const ai = M.ch(r).boss.ai; return M.xongHoa([[ai === "kieptruoc" ? "" : ai, chu(v[2])]], [["Số phận của " + v[1] + " đã khác đi", 1]].concat(moi ? [["Sổ vận mệnh " + Object.keys(x.vm).length + "/19", 1]] : []));
  };
  G.kbRe = function (r) { const e = LH.RE[r]; if (!e) return G.tiep(); S().canh = { k: "chon", bg: M.Q[r].nen, txt: "Đi lối này là khép lại một đời. Không còn quyển sau, không còn mảnh trời. " + e[1] + "?", lua: [["Phải", "Kết cục: " + (lh().ket[e[0]] ? e[2] : "???"), "kbRe2", [r]], ["Nghĩ lại đã", "", "thoi"]] }; return S().canh; };
  G.kbRe2 = function (r) { const e = LH.RE[r]; if (!e) return G.tiep(); return ketDoi2(e[0], e[2], [["", chu(e[3])]], "", 1); };
  G.kbThat = function () { if (demVm() < 12) return null; L().md.that = 1; return ketDoi2(LH.THAT[0], LH.THAT[2], LH.THAT[3].map((x) => [x[0], chu(x[1])]), "Kiếp sau, trời không có vết nứt nào lúc ngươi thức dậy"); };
  /* đáy Đế Trì: đọc lời mình để lại, rồi khắc lời cho kiếp sau */
  M.xongQ = function (r) {
    const l = L(), x = lh(), o = []; if (r === 2) { if (x.khac && l.lan > 0) { const k = LH.KHAC[x.khac.i]; if (k) o.push({ k: "kq", bg: "q_detri", txt: "Dưới ba chữ cũ có thêm một dòng, nét còn mới: \"" + k[0] + ".\" Bên dưới ký tên " + x.khac.ten + ". Nét chữ nghiêng về bên trái, đúng nét của ngươi.", ch: G.ap("xp+40 van+2") }); }
      o.push({ k: "chon", bg: "q_detri", _x: 1, lon: 1, txt: "Vách đá dưới đáy Đế Trì vẫn còn một chỗ trống, vừa bằng một dòng chữ. Ngươi khắc gì để lại cho kẻ tới sau?", lua: LH.KHAC.map((k, i) => [k[0], k[1], "kbKhac", [i]]) }); }
    return o;
  };
  G.kbKhac = function (i) { const l = L(); lh().khac = { i, ten: l.dao || l.ten }; M.ghiKe("Khắc dưới đáy Đế Trì: " + LH.KHAC[i][0].toLowerCase() + ".", 3); return kq("Đá cứng, ngón tay rướm máu. Khắc xong, ngươi lùi lại nhìn, và chợt hiểu vì sao người trước chỉ khắc có ba chữ. Dưới nước thì khóc bao nhiêu cũng không ai biết.", [["Kiếp sau sẽ đọc được dòng này", 1]], { bg: "q_detri" }); };

  /* biết trước hệ quả: trùng sinh, đọc nguyên tác, hoặc đã sống qua */
  const DOC = (e) => String(e || "").split(/\s+/).map((z) => { let g; if ((g = z.match(/^ql:(\w+)([+-])/))) return (X.NV[g[1]] || {}).ten + (g[2] === "+" ? " thân hơn" : " xa cách"); if ((g = z.match(/^(xp|lt|atk|hp|van|bao|menh)([+-])/))) return ({ xp: "tu vi", lt: "linh thạch", atk: "công kích", hp: "khí huyết", van: "khí vận", bao: "bạo kích", menh: "mệnh hồn" }[g[1]]) + (g[2] === "+" ? " tăng" : " giảm"); if (/^do:/.test(z)) return "một pháp bảo"; if (/^sach:/.test(z)) return "một công pháp"; if (/^dan:/.test(z)) return "đan dược"; if (z === "tp") return "một thiên phú"; return ""; }).filter((z, i, a) => z && a.indexOf(z) === i).join(", ");
  M.thayTruoc = (r, i, e) => { const x = lh(); if (btv("xuyenthu")) return "Nguyên tác: " + DOC(e); if (btv("trungsinh") || btv("nghichdong") || x.xem[r]) return "Ngươi nhớ: " + DOC(e); return ""; };

  /* ================= LUẬT CHƠI RIÊNG ================= */
  const luot0 = G.luot;
  G.luot = function () {
    const l0 = L(), tuoi = l0 && l0.tuoi, r = luot0.apply(this, arguments);
    try {
      const l = L(), k = l && l.kb; if (l && l.tgs && !l.lyDo) {
        if (k && k.id === "caudao") { l.tuoi = Math.min(l.tuoi, Math.max(tuoi || 0, G.thoMax() * 0.55)); if (l.luot % 6 === 0) { l.vv.atk = (l.vv.atk || 0) + 1; l.vv.hp = (l.vv.hp || 0) + 1; } }
        if (k && k.id === "diemdanh") diemDanh();
        if (k && k.id === "quydi" && !k.xong && l.luot % 11 === 0 && !S().hang.length) hang({ k: "kq", _x: 1, bg: "bequan", txt: pick(QD), ch: G.ap(pick(["dan:hoixuan", "xp+35", "van+2", "hp+2", "dan:tukhi"])) });
        if (l.khacTin && l.md && l.md.b === "trum" && !l.md.cb.tin && l.r >= 1) { l.md.cb.tin = 1; l.khacTin = 0; M.ghiKe("Dòng chữ kiếp trước khắc lại hoá ra có ích.", 0); }
        if (k && k.id === "xuyenthu" && !k.xong && l.md && l.md.b === "trum" && !l.md.cb.tin) l.md.cb.tin = 1;
        if (choTrung() && !S().canh && !S().hang.length) { const c = xetTrung(); if (c) hang(c); }
      }
    } catch (e) { loi(e); }
    return r;
  };
  const QD = ["Đêm qua ở căn phòng trắng có người gọi điện. Ngươi nhấc máy, đầu dây bên kia là tiếng gió núi. Tỉnh dậy, tai còn lạnh.", "Người đàn bà bưng cháo, hôm nay là cháo cá. Ngươi ăn hết. Tỉnh dậy bên này, bụng vẫn no.", "Ông già quét hành lang dúi vào tay ngươi một thứ gói trong giấy báo. \"Cất đi. Bên kia dùng được.\"", "Ngoài cửa sổ phòng trắng có một cái cây. Hôm nay ngươi để ý, lá nó rơi đúng theo nhịp một bài kiếm.", "Bác sĩ hỏi hôm nay là thứ mấy. Ngươi đáp: rằm. Ông ghi vào sổ, bút dừng lại một lúc. \"Ở đâu rằm?\""];
  function diemDanh() {
    const l = L(), k = l.kb, t = T(), n = t && !t.bc && W.noiDay(); if (!n || k.xong || k.dd[t.g + n.id]) return; k.dd[t.g + n.id] = 1; const c = (k.n = (k.n || 0) + 1);
    if (c % 5 === 0) hang({ k: "kq", _x: 1, bg: (C.LOAI[n.k] || [])[3], txt: "\"" + (l.dao || l.ten) + ", có mặt ở " + n.ten + ".\" Sổ ghi tới dòng thứ " + c + ". Mặt đất nhả ra một món đồ, còn ấm.", ch: G.ap("do:r1").concat(G.ap("xp+20")) });
    else { const e = pick(["lt+60", "xp+14", "van+1", "dan:hoixuan", "nl:thao+2"]), x = G.ap(e); if (root.TKNP) root.TKNP.ghi("Điểm danh ở " + n.ten + ", dòng thứ " + c + ".", x); }
  }
  /* bình nhỏ: tám lượt một giọt */
  H.binh = () => { const l = L(); if (!l.kb || l.kb.id !== "binhnho" || l.kb.xong === "vo") return null; return Math.max(0, 8 - (l.luot - (l.bnLuot === undefined ? -8 : l.bnLuot))); };
  G.kbBinh = function (k) { const l = L(); if (H.binh() !== 0) return null; l.bnLuot = l.luot; const e = { hoixuan: "dan:hoixuan dan:hoixuan dan:hoixuan", tukhi: "dan:tukhi dan:tukhi", phacanh: "dan:phacanh", thao: "nl:thao+6 nl:lien+3 nl:sam+2" }[k]; if (!e) return null; return kq("Trăng lên. Giọt nước xanh rơi xuống gốc cây, đất sủi lên một tiếng rất khẽ. Sáng ra ngươi hái thuốc, rồi xới đất lại cho phẳng, xoá cả dấu chân của mình.", G.ap(e), { bg: "tanglam" }); };
  /* cây bút: viết nháp trận lớn */
  const NHAP = ["Nháp {n}: xông lên ngay chiêu đầu. Chết ở chiêu thứ ba. Bên lề ghi: hắn thủ thế bên trái.", "Nháp {n}: chờ hắn ra tay trước. Chờ hơi lâu. Chết.", "Nháp {n}: đánh rất hay, tới cuối thì trượt chân vào vũng máu của chính mình.", "Nháp {n}: uống thuốc sớm một nhịp. Sống thêm được bảy chiêu.", "Nháp {n}: chạy. Ba mươi năm sau hắn tìm ra.", "Nháp {n}: thắng. Bản này viết hơi vội, đọc lại thấy vô lý."];
  H.nhap = () => { const l = L(), m = l.md; return !!(l.kb && l.kb.id === "mophong" && l.kb.xong !== "gac" && m && m.b === "trum" && m.nhapR !== m.r); };
  G.kbNhap = function () { const l = L(), m = l.md; if (!H.nhap()) return null; m.nhapR = m.r; m.cb.tin = 1; const a = NHAP.slice().sort(() => rnd() - 0.5).slice(0, 3), n0 = (l.kb.nhap = (l.kb.nhap || 40) + 3) - 2; l.vv.atk = (l.vv.atk || 0) + 2; m.bk = (m.bk || 0) - 1; return kq("Ngươi chấm mực, viết trước trận với " + M.bossTen(m.r) + ". " + a.map((x, i) => x.replace("{n}", n0 + i)).join(" "), [["Biết chỗ hở của địch", 1], ["Chết nháp ba lần: công kích +2%, trận lớn dễ hơn", 1]], { bg: "bequan" }); };

  /* đời đang chơi: có bàn tay vàng từ bản trước thì nối kịch bản vào */
  H.noi = () => { const l = L(); if (l && l.tgs && !l.kb && l.btv && !btv("vodich")) { const k = l.btv.find((z) => KB[z]); if (k) { l.kb = { id: k, i: 0, v: 0, goc: l.r, last: l.r > 0 ? l.r - 1 : 0, chon: [], dd: {} }; const x = lh(); if (!x.da.includes(k)) x.da.push(k); } } };
  const nap0 = G.nap; G.nap = function () { const r = nap0.apply(this, arguments); try { if (L()) H.noi(); } catch (e) { loi(e); } return r; };

  /* ---------- danh sách mọi kết cục cho bảng sưu tập ---------- */
  H.moi = () => { const x = lh(), o = [], con = H.DS_ID.filter((i) => !x.da.includes(i)).length, r = Object.keys(LH.VM).find((i) => x.xem[i] && !x.vm[i]), vm = Object.keys(x.vm).length; if (r !== undefined) o.push("Kiếp sau gặp lại " + LH.VM[r][1] + ", ngươi có thể đổi số phận kẻ ấy."); if (con) o.push("Còn " + con + " bàn tay vàng chưa từng trúng."); if (vm >= 12 && !x.ket[LH.THAT[0]]) o.push("Kết thật đang chờ ở quyển mười chín."); return o.length ? '<div class="moi"><b>Kiếp sau</b>' + o.slice(0, 2).map((t) => "<p>" + t + "</p>").join("") + "</div>" : ""; };
  H.moiKet = () => { const o = []; for (const k in KB) o.push({ nhom: KB[k].ten, ds: Object.keys(KB[k].ket).map((e) => [k + ":" + e, KB[k].ket[e][0]]) }); o.push({ nhom: "Ngả rẽ giữa đường", ds: Object.values(LH.RE).map((e) => [e[0], e[2]]) }); o.push({ nhom: "Đỉnh của vạn giới", ds: ["Vá Trời", "Phá Trời, giải Khuyết Đế", "Hợp Đạo, thành Thiên Đạo", "Siêu Thoát ra Hỗn Độn", "Lập Đạo Thống", "Nhập Luân Hồi, giữ ký ức"].map((e) => ["d_" + e, e]) }); o.push({ nhom: "Ngã xuống", ds: LH.CHET.map((e) => [e[1], e[2]]) }); o.push({ nhom: "Kết thật", ds: [[LH.THAT[0], LH.THAT[2]]] }); return o; };
  if (typeof module !== "undefined") module.exports = H;
})(typeof window !== "undefined" ? window : globalThis);
