/* Thiên Khuyết: lãng khách và đồng môn. Tán tu đi khắp nơi, người thì có chuyện dài ba hồi, người thì chỉ một chuyện nhỏ dọc đường.
   Quen rồi thì tuỳ: mời về ở cùng, kết nghĩa, nói lòng mình, hoặc tiễn một đoạn rồi thôi. Tông môn đông người, sống chung lâu ngày thì thân.
   Lời kể nằm ở langdata.js. Chỗ này chỉ lo: ai đang ở đâu, tới hồi nào, gặp lúc nào thì hợp lý. */
(function (root) {
  "use strict";
  const G = root.TKG || require("./engine.js"), W = root.TKW || require("./gioi.js"), D = root.TKD || require("./data.js"), DL = root.TKLD || require("./langdata.js");
  const { LK, NHA, TONG, DUONG } = DL, H = {};
  const S = () => G.state(), L = () => S() && S().L, T = () => W.T && W.T(), rnd = () => G.rnd(), ri = G.ri, pick = G.pick, kep = (x, a, b) => Math.max(a, Math.min(b, x)), may = (p) => rnd() * 100 < p, so = (x) => G.so(x), kq = (...a) => G.kq(...a), gia = () => G.giaTri(), f = W.f;
  const loi = (e) => { if (typeof process !== "undefined" && process.env && process.env.TMLOI) throw e; else if (root.TKLT) root.TKLT.ghiLoi(e, "lãng khách"); };
  const lvTa = () => L().r * 4 + L().t, song = (p) => p && !p.chet && !p.q, khac = () => (L().gt === "f" ? "m" : "f"), lon = () => L().tuoi >= 18, tran = (t) => [[0, 17], [20, 34], [36, 72]][t.g] || [0, 72];
  const MUON = 7, TAN = 13, DONG = 165;

  /* ---------- sổ riêng của một đời ---------- */
  const lk = () => {
    const l = L(); if (l.lk) return l.lk;
    /* đời mới: người có chuyện dở dang với kiếp trước thì thành người thường, ai từng ở cùng thì ra ngoài sống tiếp */
    (l.tgs || []).filter(Boolean).forEach((t) => t.ng.forEach((p) => { if (p.lk) { delete p.lk; } if (p.cung) { delete p.cung; p.di = 0; } }));
    return (l.lk = { p: {}, nha: [], cho: l.luot + ri(2, 4), nhaL: l.luot + 12, son: l.luot + ri(8, 14), gop: l.luot + 5, tg: {}, dg: {}, du: {}, so: [], da: [] });
  };
  H.lk = lk;
  const chu = (s, p, them) => { const l = L(), n = W.noiDay && W.noiDay(), h = p && p.gt === "f" ? "nàng" : "hắn"; let r = String(s).replace(/\n\n/g, "\n").replace(/\{P\}/g, p ? p.ten : "Người ấy").replace(/\{H1\}/g, h === "nàng" ? "Nàng" : "Hắn").replace(/\{H\}/g, h).replace(/\{T\}/g, l.dao || l.ten).replace(/\{N\}/g, n ? n.ten : "vùng này"); for (const k in them || {}) r = r.split("{" + k + "}").join(them[k]); return r; };
  H.chu = chu;
  const tien = (e) => { const m = /(?:^|\s)lt-(\d+)/.exec(e || ""); return m ? Math.round(+m[1] * gia()) : 0; };
  const tuCo = (p, k) => p && p.lk && LK[p.lk] && (k || lk().p[p.id]);
  const nha = () => lk().nha.map((id) => W.ngId(id)).filter(song);
  H.nha = nha; const CHO = () => 4 + Math.min(6, L().r);
  const oCung = (id) => { const l = L(); return !!(l && l.lk && l.lk.nha.includes(id)); }; H.oCung = oCung;

  /* ---------- nghề của người ở cùng: mỗi người đỡ một tay, không ai làm hộ việc tu ---------- */
  const NGHE = {
    thuong: { ten: "Buôn bán", mo: "Thỉnh thoảng mang linh thạch về", lam: (p) => { const g = Math.round(ri(18, 34) * gia()); L().lt += g; return p.ten + " bán được chuyến hàng, " + so(g) + " linh thạch"; } },
    kiem: { ten: "Kiếm", mo: "Sáng nào cũng có người đấu cùng", lam: (p) => { W.ap("xp+7"); return "Đấu với " + p.ten + " trong sân, ngộ ra đôi chút"; } },
    dan: { ten: "Đàn, thơ", mo: "Tâm ma lắng xuống", lam: (p) => { const l = L(); l.ma = Math.max(0, (l.ma || 0) - 4); W.ap("ll+2"); return "Nghe " + p.ten + " tới khuya, lòng nhẹ đi"; } },
    tin: { ten: "Nghe ngóng", mo: "Biết trước chuyện sắp xảy ra", lam: (p) => { const l = L(); if ((l.canhBao || 0) < 1) { l.canhBao = 1; return p.ten + " nghe được điều gì đó, dặn ngươi dạo này cẩn thận"; } W.ap("lo:1"); return p.ten + " mang về tin của một nơi chưa ai ghi trên bản đồ"; } },
    duoc: { ten: "Thuốc", mo: "Có thảo dược, có người sắc thuốc", lam: (p) => { const l = L(); if (may(30)) { l.dan.hoixuan = (l.dan.hoixuan || 0) + 1; return p.ten + " để phần ngươi một viên Hồi Xuân Đan"; } l.nl.thao = (l.nl.thao || 0) + 2; return p.ten + " hái thuốc về, chia cho ngươi hai bó"; } },
  };
  H.NGHE = NGHE;
  const ngheCua = (p) => (p.lk0 && LK[p.lk0] ? LK[p.lk0].nghe : Object.keys(NGHE)[(+String(p.id).replace(/\D/g, "") || 0) % 5]); H.ngheCua = ngheCua;

  /* ---------- thả người vào thiên hạ ---------- */
  const dan = (n) => n && !n.mat && !n.toc && ["thon", "tran", "thanh", "kinh"].includes(n.k);
  function choO(t) { const a = t.noi.filter(dan), gan = a.filter((n) => { const d = Math.hypot(n.x - t.x, n.y - t.y); return d > 24 && d < 620; }); return pick(gan.length > 2 ? gan : a.length ? a : t.noi); }
  function them(t, key) {
    const n = choO(t); if (!n) return null; const [l0, l1] = tran(t), p = W.taoNg({ o: n.id, phe: null, gt: may(66) ? khac() : L().gt === "f" ? "f" : "m", tam: key ? LK[key].tam : undefined, lv: kep(lvTa() + ri(-4, 2), l0, l1) });
    p.phe = null; p.tu = may(84) ? ri(19, 28) : ri(30, 38); p.hinh = 1; if (root.TKKM && root.TKKM.chon) { const a = root.TKKM.chon({ gt: p.gt, bac: root.TKKM.bac(p.tu), phe: null, tranh: t.ng.filter((q) => q !== p && !q.chet).map((q) => q.anh), h: "lk" + p.id + "-" + t.hat }); if (a) p.anh = a; }
    if (key) { p.lk = p.lk0 = key; const s = lk(); s.p[p.id] = { h: 0, den: L().luot }; s.da.push(key); } else { p.tt = 1; if (!p.muc && W.taoMuc) p.muc = W.taoMuc(p); }
    return p;
  }
  function chuyenMoi() { const s = lk(), cu = S().W.lkCu || [], con = Object.keys(LK).filter((k) => !s.da.includes(k)); if (!con.length) return null; const a = con.filter((k) => !cu.includes(k)); return pick(a.length ? a : con); }
  function bu() {
    const t = T(), l = L(), s = lk(); if (!t || t.bc) return; const n = t.ng.filter((p) => song(p) && p.lk && s.p[p.id] && !s.p[p.id].het && s.p[p.id].h < 3).length;
    let muon = Math.min(MUON, 3 + Math.floor((l.luot || 0) / 8)); for (let i = n; i < muon; i++) { const k = chuyenMoi(); if (!k) break; them(t, k); }
    /* thiên hạ đông quá thì người chưa từng gặp mặt lặng lẽ đi nơi khác, cho nhẹ */
    if (t.ng.length > DONG) { let bot = t.ng.length - DONG; t.ng = t.ng.filter((p) => !(bot > 0 && p.tt && !p.lk && p.gapT === undefined && !p.nho.length && Math.abs(p.qh) < 14 && !p.vc && !p.kc && !p.chu && !p.di && !p.giu && l.ban !== p.id && bot--)); }
    const m = t.ng.filter((p) => song(p) && !p.phe && !p.chu && !oCung(p.id) && !p.lk).length; for (let i = m, c = 0; i < TAN && c < (m < 8 ? 9 : 3); i++, c++) them(t);
  }
  H.bu = bu;

  /* ---------- ai đang có chuyện để kể ---------- */
  const co = (p) => {
    if (!song(p) || p.tu < 18 || !lon()) return ""; const l = L(), s = lk();
    if (p.lk && s.p[p.id]) { const q = s.p[p.id]; if (!q.het && q.h < 3 && l.luot >= q.den && (q.h < 1 || W.qh(p) >= (q.h > 1 ? 30 : -5))) return "lk"; return ""; }
    if (!p.phe && !p.chu && !s.du[p.id] && !p.vc && !oCung(p.id) && W.qh(p) > -20 && W.qh(p) < 45 && !l.lu.includes(p.id)) return "duong"; return "";
  };
  H.co = co;
  const danh = (k) => lk()[k];
  const itDung = (a, sm) => { const s = danh(sm); let m = 1e9; a.forEach((x, i) => { m = Math.min(m, s[i] === undefined ? -1 : s[i]); }); const c = a.map((x, i) => i).filter((i) => (s[i] === undefined ? -1 : s[i]) === m); return pick(c); };
  const NEN = { tron: "tra", kiem: "vankiem", dan: "pho", san: "tra", thuoc: "lang", bac: "pho", thanh: "mo", ho: "rung", ve: "tra", quantai: "co" }, nen = (k) => NEN[k] || (W.nenDay ? W.nenDay() : undefined);
  H.NEN = NEN; H.loi = loi; H.trongNha = () => trongNha(); H.luaTu = (ds, p, fn, dau) => luaTu(ds, p, fn, dau); H.ketQua = (p, x) => ketQua(p, x); H.itDung = (a, sm) => itDung(a, sm);
  const luaTu = (ds, p, fn, dau) => ds.map((x, i) => { const g = tien(x[3]); return [chu(x[0], p), chu(x[1], p) + (g ? (x[1] ? ", " : "") + "mất " + so(g) : ""), fn, dau.concat([i]), g && L().lt < g ? 1 : 0]; });
  const HOI = { 1: "hồi hai", 2: "hồi cuối" };
  H.canh = function (p) {
    const c = co(p); if (!c) return null; const s = lk(); p.gapT = p.gapT === undefined ? T().thang : p.gapT; s.cho = L().luot + ri(3, 6);
    if (c === "duong") { const i = itDung(DUONG, "dg"), d = DUONG[i]; s.dg[i] = L().luot; s.du[p.id] = 1; return { k: "chon", vi: "Trên đường", ai: "ng:" + p.id, bg: W.nenDay ? W.nenDay() : undefined, txt: chu(d.x, p), lua: luaTu(d.l, p, "lkDuong", [p.id, i]).concat([["Chào rồi đi", "", "lkDuong", [p.id, i, 9], 0]]) }; }
    const q = s.p[p.id], d = LK[p.lk], h = "abc"[q.h], o = { k: "chon", vi: d.ten + (HOI[q.h] ? ", " + HOI[q.h] : ""), ai: "ng:" + p.id, bg: nen(p.lk), txt: chu(d[h].x, p) };
    if (q.h < 2) return Object.assign(o, { lua: luaTu(d[h].l, p, "lkChon", [p.id, q.h]).concat([["Để sau", "Lúc khác nói tiếp", "lkSau", [p.id, q.h], 0]]) });
    const l = L(), qh = W.qh(p), ta = p.gt === "f" ? "nàng" : "hắn", day = nha().length >= CHO(), n = NGHE[ngheCua(p)], lua = [["Mời " + ta + " về ở cùng", day ? "Nhà chật rồi, " + nha().length + " người" : n.ten + ": " + n.mo.toLowerCase(), "lkCuoi", [p.id, "moi"], day ? 1 : 0]];
    if (!p.vc && !l.lu.includes(p.id) && (q.tu || 0) < 2) lua.push(["Nói lòng mình", tiLe(p) >= 75 ? "Ánh mắt ấy, chắc là hiểu rồi" : tiLe(p) >= 45 ? "Có thể " + ta + " cũng nghĩ thế" : "Chưa chắc " + ta + " nghĩ giống mình", "lkCuoi", [p.id, "long"], 0]);
    if (!p.nghia) lua.push(["Kết nghĩa", qh < 55 ? "Chưa thân tới mức ấy" : "Công, máu +3%, có nạn cùng chịu", "lkCuoi", [p.id, "nghia"], qh < 55 ? 1 : 0]);
    lua.push(["Tiễn " + ta + " một đoạn", "Đường ai nấy đi, còn gặp lại", "lkCuoi", [p.id, "di"], 0]);
    lua.push(["Để ta nghĩ thêm", "Chưa vội quyết", "lkCuoi", [p.id, "sau"], 0]); return Object.assign(o, { lua });
  };
  const tiLe = (p) => Math.round(kep((W.qh(p) - 30) * 1.5 - (L().lu.length > 1 ? 6 * (L().lu.length - 1) : 0), 8, 96)); H.tiLe = tiLe;
  const mo = (p) => { const c = H.canh(p); if (c) S().canh = c; return c; }; H.mo = mo;
  f.lkGap = (id) => { const p = W.ngId(id); return p && !S().canh ? mo(p) : null; };

  const ketQua = (p, x) => {
    W.ctx().ng = p.id; const g = tien(x[3]); if (g && L().lt < g) return null; const qh0 = W.qh(p); let ch = x[3] ? W.ap(x[3]) : []; if (x[4]) W.themQh(p, x[4]); const d = W.qh(p) - qh0; if (d) ch = ch.concat([[p.ten + (d > 0 ? " thân hơn" : " xa cách hơn"), d > 0 ? 1 : 0]]); return ch;
  };
  G.lkDuong = (id, i, j) => { const p = W.ngId(id), x = DUONG[i] && DUONG[i].l[j]; if (!p) return G.tiep(); if (!x) { W.themQh(p, 3); return kq(chu(pick(["{P} chắp tay chào lại. Bụi đường che mất nửa nụ cười.", "Hai người gật đầu với nhau. Thiên hạ rộng, thế cũng là đủ.", "Đi được một quãng, ngươi ngoái lại. {P} cũng vừa ngoái lại."]), p), [], { ai: "ng:" + id }); } const ch = ketQua(p, x); if (!ch) return G.tiep(); return kq(chu(x[2], p), ch, { ai: "ng:" + id }); };
  G.lkChon = (id, h, i) => {
    const p = W.ngId(id), s = lk(), q = p && s.p[id]; if (!q || q.h !== h) return G.tiep(); const x = LK[p.lk]["ab"[h]].l[i], o = x[5] || {}, l = L(); let txt = x[2], ch;
    if (o.cuoc) { const g = Math.min(l.lt, Math.round(90 * gia())), an = may(50 + G.st().van / 4); l.lt += an ? g : -g; W.themQh(p, x[4]); txt = an ? "Ba con xúc xắc đứng lại: sáu, sáu, sáu. {P} trả tiền, mắt nhìn ngươi rất lạ. \"Lâu lắm rồi mới có người thắng ta,\" {H} nói. \"Thua ngươi thấy dễ chịu hơn thua họ.\"" : "Ba con xúc xắc đứng lại: một, một, hai. {P} gom tiền, rồi đẩy trả ngươi một nửa. \"Tiền học phí. Lần sau đừng chơi với người không có tên.\""; if (!an) l.lt += Math.round(g / 2); ch = [["Linh thạch " + (an ? "+" + so(g) : "−" + so(g - Math.round(g / 2))), an ? 1 : 0], [p.ten + " thân hơn", 1]]; }
    else { ch = ketQua(p, x); if (!ch) return G.tiep(); }
    q.h++; q.den = l.luot + ri(4, 8); if (o.het) q.het = 1; return kq(chu(txt, p), ch, { ai: "ng:" + id });
  };
  /* ---------- thu nhận ---------- */
  function vao(p) { const s = lk(); if (s.nha.includes(p.id)) return; s.nha.push(p.id); p.cung = 1; p.di = 1; const t = T(); if (t.tok) t.tok = t.tok.filter((k) => !(k.k === "ng" && k.ng === p.id)); const q = s.p[p.id]; if (q) q.h = 3; }
  function ra(p) { const s = lk(); s.nha = s.nha.filter((x) => x !== p.id); delete p.cung; p.di = 0; const n = W.noiDay && W.noiDay(); if (n && !T().bc) p.o = n.id; }
  H.vao = vao; H.ra = ra;
  const FAIL = ["{P} im lặng rất lâu. \"Ta nghe rồi,\" {H} nói. \"Cho ta ít thời gian.\" Rồi {H} đi, đi chậm hơn mọi khi.", "{P} cười, cười hơi gượng. \"Ngươi say à?\" Trên bàn chỉ có trà. {H1} cũng nhìn thấy trên bàn chỉ có trà.", "\"Đừng nói lúc này.\" {P} quay mặt đi. \"Lúc này mà nói thì ta gật mất.\" Đi rồi, ngươi mới nghĩ ra câu ấy nghĩa là gì."];
  G.lkSau = (id, h) => { const p = W.ngId(id), s = lk(), q = p && s.p[id]; if (!p || !q || q.h !== h) return G.tiep(); q.den = L().luot + ri(3, 6); s.cho = L().luot + ri(3, 5); return kq(chu(pick(["{P} gật đầu, cất chuyện vào túi. \"Khi nào rảnh hãy nói tiếp.\"", "{P} cười khẽ. \"Ừ, không vội. Ta còn ở quanh đây.\""]), p), [["Chuyện này để sau", 1]], { ai: "ng:" + id }); };
  G.lkCuoi = (id, k) => {
    const p = W.ngId(id), l = L(), s = lk(), q = p && s.p[id]; if (!q || q.h !== 2) return G.tiep(); const d = LK[p.lk].c;
    if (k === "sau") { q.den = l.luot + ri(3, 6); s.cho = l.luot + ri(3, 5); return kq(chu("{P} gật đầu, không giục ngươi. \"Nghĩ kỹ rồi hẵng trả lời.\"", p), [["Chuyện này để sau", 1]], { ai: "ng:" + id }); }
    if (k === "moi") { W.themQh(p, 12); vao(p); G.ghi(p.ten + " về ở cùng."); return kq(chu(d.moi, p), [[p.ten + " về ở cùng ngươi", 1], [NGHE[ngheCua(p)].mo, 1]], { ai: "ng:" + id }); }
    if (k === "nghia") { p.qh = Math.max(p.qh, 70); const r = f.ketNghia(id); if (!r) return G.tiep(); q.h = 3; return r; }
    if (k === "long") {
      if (!may(tiLe(p))) { q.tu = (q.tu || 0) + 1; q.den = l.luot + ri(5, 9); W.themQh(p, 6); return kq(chu(pick(FAIL), p), [["Chuyện này chưa xong", 1]], { ai: "ng:" + id }); }
      p.qh = Math.max(p.qh, 100); const r = f.luNg(id); if (!r) { q.h = 3; return G.tiep(); } r.txt = chu(d.long, p); if (nha().length < CHO()) { vao(p); r.ch = (r.ch || []).concat([[p.ten + " về ở cùng ngươi", 1]]); } q.h = 3; return r;
    }
    q.h = 3; W.themQh(p, 10); return kq(chu(d.di, p), W.ap("van+2").concat([[p.ten + " nhớ ngươi", 1]]), { ai: "ng:" + id });
  };
  f.lkMoi = (id) => { const p = W.ngId(id); if (!song(p) || oCung(id) || p.chu || p.phe || nha().length >= CHO() || !(L().lu.includes(id) || W.qh(p) >= 60)) return null; vao(p); G.ghi(p.ten + " về ở cùng."); return kq(chu(pick(["{P} nghĩ chừng nửa tuần trà. \"Ta ăn nhiều lắm đấy.\" Rồi đi lấy tay nải, tay nải đã gói sẵn từ bao giờ.", "\"Ở bao lâu?\" {P} hỏi. Ngươi bảo tới khi nào chán. {H1} gật đầu. \"Vậy chắc là lâu.\"", "{P} đi một vòng quanh sân, đá thử bậc cửa, ngửa mặt nhìn mái. \"Dột một chỗ,\" {H} nói. \"Mai ta lợp lại.\""]), p), [[p.ten + " về ở cùng ngươi", 1], [NGHE[ngheCua(p)].ten + ": " + NGHE[ngheCua(p)].mo.toLowerCase(), 1]], { ai: "ng:" + id }); };
  f.lkDi = (id) => { const p = W.ngId(id); if (!p || !oCung(id)) return null; ra(p); W.themQh(p, L().lu.includes(id) ? -20 : -6); return kq(chu("{P} gói đồ trong một buổi sáng. Ra tới cổng, {H} sửa lại cánh cửa vẫn hay kêu, rồi mới đi.", p), [[p.ten + " dọn đi", 0]], { ai: "ng:" + id }); };

  /* ---------- trong nhà có người ---------- */
  const trongNha = () => { const l = L(), ids = new Set(lk().nha); l.lu.forEach((id) => { const p = W.ngId(id); if (song(p) && W.T().ng.includes(p)) ids.add(id); }); return [...ids].map((id) => W.ngId(id)).filter(song); };
  function chuyenNha() {
    if (root.TKSC && root.TKSC.chuyenNha && root.TKSC.chuyenNha()) return true;
    const a = trongNha(); if (a.length < 2) return false; const s = lk(); s.nd = s.nd || {}; const p = pick(a), q = pick(a.filter((x) => x !== p)), i = itDung(NHA, "nd"), d = NHA[i]; s.nd[i] = L().luot; s.nhaL = L().luot + ri(14, 22);
    S().hang.push({ k: "chon", vi: "Trong nhà", ai: "ng:" + p.id, bg: "tra", txt: chu(d[0], p, { A: p.ten, B2: q.ten }), lua: d[1].map((x, j) => [chu(x[0], p, { A: p.ten, B2: q.ten }), x[1], "lkNha", [i, j, p.id, q.id], 0]).concat([["Để sau", "Lúc khác phân xử", "lkNha", [i, 9, p.id, q.id], 0]]) }); return true;
  }
  G.lkNha = (i, j, a, b) => { if (j === 9) { lk().nhaL = L().luot + ri(6, 10); return kq("Chuyện trong sân tạm gác lại. Cả hai vẫn làm việc của mình.", [], { ai: "ng:" + a }); } const x = NHA[i][1][j], p = W.ngId(a), q = W.ngId(b); if (!p || !q) return G.tiep(); const ch = W.ap(x[3]); W.themQh(p, x[4]); W.themQh(q, x[5]); return kq(chu(x[2], p, { A: p.ten, B2: q.ten }), ch, { ai: "ng:" + a }); };
  const GOP = () => { const a = nha(), s = lk(), l = L(); if (!a.length) return; const p = pick(a); let loiGop = NGHE[ngheCua(p)].lam(p); if (root.TKSC && root.TKSC.gopThem) loiGop += root.TKSC.gopThem(a) || ""; s.so.unshift([Math.floor(l.tuoi), loiGop]); s.so.length = Math.min(6, s.so.length); p.qh = Math.min(150, p.qh + 1); a.forEach((x) => { if (x.lv < Math.min(tran(T())[1], lvTa() - 3) && may(45)) x.lv++; }); };

  /* ---------- đồng môn ---------- */
  const nutTong = () => { const l = L(), t = T(); return l.tong && t && t.noi.find((n) => n.tk === l.tong); };
  const pheTa = () => { const n = nutTong(); return n && n.phe && W.pheId(n.phe); };
  const dongMon = () => { const F = pheTa(), l = L(); return F ? T().ng.filter((p) => song(p) && p.phe === F.id && !p.chu && p.tu >= 18 && p.tu <= 60 && !p.vc && !l.lu.includes(p.id) && l.su2 !== p.id && W.qh(p) > -20) : []; }; H.dongMon = dongMon;
  const duTong = () => { const l = L(), s = lk(); if (l.tong && s.dm !== l.tong && root.TKV14 && nutTong()) { s.dm = l.tong; root.TKV14.bu(T()); } };
  H.tongCanh = function (v) {
    duTong(); const a = dongMon(); if (!a.length || !lon()) return null; const s = lk(), quen = a.filter((p) => W.qh(p) >= 15 && W.qh(p) < 110), lech = (x) => { const y = x.filter((p) => p.gt === khac()); return y.length && may(68) ? y : x; }; const p = pick(lech(quen.length && may(quen.length > 3 ? 78 : 50) ? quen : a));
    s.tp = s.tp || {}; const da = s.tp[p.id] || [], c = TONG.map((x, i) => i).filter((i) => !da.includes(i) && (!v || TONG[i].v === v)); if (!c.length) return null; let m = Math.min(...c.map((i) => s.tg[i] || 0)); const i = pick(c.filter((j) => (s.tg[j] || 0) === m)), d = TONG[i]; s.tg[i] = L().luot; s.tp[p.id] = da.concat(i); s.cho = L().luot + ri(3, 6); p.gapT = p.gapT === undefined ? T().thang : p.gapT; p.hinh = 1;
    return { k: "chon", vi: "Trong tông", ai: "ng:" + p.id, bg: D.TONG[L().tong] ? D.TONG[L().tong].bg : undefined, txt: chu(d.x, p, { F: G.tenTong() }), lua: luaTu(d.l, p, "lkTong", [p.id, i]) };
  };
  G.lkTong = (id, i, j) => { const p = W.ngId(id), x = TONG[i].l[j]; if (!p || !x) return G.tiep(); const ch = ketQua(p, x); if (!ch) return G.tiep(); if (TONG[i].v === "thudo" && root.TKV14) { try { const F = pheTa(); if (F) { root.TKV14.them(T(), F, pick(["ep", "nghich", "trang", "kieu"]), khac()); root.TKV14.them(T(), F, pick(["lanh", "nghich", "trang", "ep"]), may(50) ? "f" : "m"); ch.push(["Tông môn thêm người mới", 1]); } } catch (e) { loi(e); } } if (W.qh(p) >= 60 && !p.moLong) { p.moLong = 1; ch.push([p.ten + " hay đi ngang chỗ ngươi luyện công", 1]); } return kq(chu(x[2], p), ch, { ai: "ng:" + id }); };
  const dt0 = G.daoTong; G.daoTong = function () { try { const l = L(); if (l.tong && l.daoL !== l.luot && may(62)) { const c = H.tongCanh(); if (c) { l.daoL = l.luot; S().canh = c; return c; } } } catch (e) { loi(e); } return dt0.apply(this, arguments); };

  /* ---------- người tới bái sơn: phái riêng của ngươi ---------- */
  function baiSon() {
    const t = T(), l = L(); if (!l.tm) return false; const a = them(t), b = them(t); if (!a || !b) return false; b.gt === a.gt && void 0; [a, b].forEach((p) => { p.lv = kep(lvTa() - ri(6, 10), tran(t)[0], tran(t)[1]); p.gapT = t.thang; lk().du[p.id] = 1; });
    lk().son = l.luot + ri(18, 28); const cho = l.de.filter((d) => !d.chet).length < (root.TKTM && root.TKTM.cho ? root.TKTM.cho() : 6), ta = (p) => (p.gt === "f" ? "nàng" : "hắn");
    S().hang.push({ k: "chon", vi: "Người tới bái sơn", ai: "ng:" + a.id, bg: "sonmon", txt: "Dưới chân núi " + l.tm.ten + " có " + ri(9, 40) + " người quỳ từ đêm qua, sương ướt vai. Quản sự đi một vòng, dừng lại trước hai người.\n\n" + a.ten + " quỳ thẳng lưng, đầu gối rớm máu, hỏi gì cũng chỉ đáp: \"Ta chờ được.\" Còn " + b.ten + " đã ngủ gật từ lúc nào, đầu gật gù, tay vẫn nắm chặt lá đơn viết sai ba chữ.",
      lua: [["Nhận " + a.ten + " làm đồ đệ", cho ? "Người chờ được thì học được" : "Hết chỗ cho đồ đệ", "lkSon", [a.id, b.id, "a"], cho ? 0 : 1], ["Nhận " + b.ten + " làm đồ đệ", cho ? "Ngủ được ở đây là gan to" : "Hết chỗ cho đồ đệ", "lkSon", [b.id, a.id, "b"], cho ? 0 : 1], ["Mời cả hai làm khách, xem tính nết", "Quen hai người, chưa hứa gì", "lkSon", [a.id, b.id, "khach"], 0], ["Mở cổng, ai cũng vào ngoại môn", "Đông người, tốn cơm", "lkSon", [a.id, b.id, "het"], 0]] }); void ta; return true;
  }
  G.lkSon = (id, id2, k) => {
    const p = W.ngId(id), q = W.ngId(id2), l = L(), t = T(); if (!p || !q || !l.tm) return G.tiep();
    if (k === "khach") { W.themQh(p, 30); W.themQh(q, 30); return kq(p.ten + " được dọn cho một gian phòng, đứng ở cửa, không dám bước lên cái chiếu sạch. " + q.ten + " thì đã nằm xuống rồi.", [[p.ten + " và " + q.ten + " thành người quen", 1], ["Tìm thấy trong mục Nhân mạch", 1]], { ai: "ng:" + id }); }
    if (k === "het") { const n = ri(12, 26); l.tm.dt += n; t.ng = t.ng.filter((x) => x !== p && x !== q); const g = Math.min(l.lt, Math.round(60 * gia())); l.lt -= g; return kq("Cổng mở. Đám người ùa vào rồi khựng lại, không ai dám giẫm lên bậc đá đầu tiên. Ngươi phải xuống, dắt đứa đứng đầu hàng đi lên.", [["Ngoại môn +" + n, 1], ["Linh thạch −" + so(g), 0]]); }
    p.qh = 55; p.lv = Math.min(p.lv, lvTa() - 5); const r = f.thuNg(id); W.themQh(q, 12); if (!r) return G.tiep(); r.txt = k === "a" ? p.ten + " dập đầu ba cái, đứng dậy thì ngã, vì chân đã tê từ canh ba. Sương trên vai " + (p.gt === "f" ? "nàng" : "hắn") + " còn chưa khô." : p.ten + " giật mình tỉnh dậy, thấy cả sân đang nhìn. \"Con... con không ngủ. Con đang ngộ đạo.\" Từ đó có thêm một đồ đệ rất hay ngộ đạo."; return r;
  };

  /* ---------- nhịp: mỗi lượt xem một lần, không dồn dập ---------- */
  const nhip = () => {
    const l = L(), t = T(); if (!l || l.lyDo || !l.tgs || !t || t.bc || l.vtc) return; const s = lk();
    s.nha = s.nha.filter((id) => { const p = W.ngId(id); if (song(p)) { p.di = 1; return true; } if (p && !l.luMat?.includes(id) && S().hang.length < 6) S().hang.push({ k: "kq", bg: "muagat", txt: chu(pick(["Sáng ấy phòng {P} không mở cửa. Trên bàn còn một chén trà rót cho ngươi, đã nguội. Cả nhà ăn cơm im lặng, vẫn dọn thừa một cái bát.", "{P} đi lúc gần sáng, không gọi ai dậy. Đồ đạc xếp gọn, như người sắp đi xa mà không muốn phiền ai tiễn."]), p), ch: [[p.ten + " đã mất", 0]], lon: 1 }); return false; });
    if ((l.luot || 0) % 2 === 0) bu(); duTong(); if (l.luot >= s.gop) { s.gop = l.luot + ri(4, 7); GOP(); }
    if (s.chuyenL === l.luot || S().hang.length || S().canh || (l.nm && l.nm.b !== undefined && G.nmViec && G.nmViec()) || (l.kb && G.kbBan && G.kbBan())) return;
    if (l.tm && l.luot >= s.son && baiSon()) { s.chuyenL = l.luot; s.cho = l.luot + ri(3, 6); return; }
    if (l.luot < s.cho || !lon()) return;
    /* chuyện dở dang thì người ta tìm tới, khỏi phải đi tìm */
    const xong = t.ng.filter((p) => song(p) && p.lk && s.p[p.id] && s.p[p.id].h > 0 && !oCung(p.id) && co(p) === "lk" && l.luot >= s.p[p.id].den); if (xong.length && may(62)) { const p = xong.sort((a, b) => s.p[a.id].den - s.p[b.id].den)[0], n = W.noiDay && W.noiDay(); if (n) p.o = n.id; const c = H.canh(p); if (c) { s.chuyenL = l.luot; S().hang.push(c); return; } }
    /* chưa vướng chuyện ai thì đường đời đưa một người tới */
    const dang = Object.keys(s.p).filter((id) => { const q = s.p[id]; return q.h > 0 && q.h < 3 && !q.het && song(W.ngId(id)) && W.qh(W.ngId(id)) > -5; }).length;
    if (dang < 3 && may(dang ? 26 : 42)) { const p = t.ng.filter((q) => q.lk && s.p[q.id] && !s.p[q.id].h && co(q) === "lk").map((q) => { const n = W.noiId(q.o); return [q, n ? Math.hypot(n.x - t.x, n.y - t.y) : 9e9]; }).sort((a, b) => a[1] - b[1])[0]; if (p) { const n = W.noiDay && W.noiDay(); if (n) p[0].o = n.id; const c = H.canh(p[0]); if (c) { s.chuyenL = l.luot; S().hang.push(c); return; } } }
    if (l.luot >= s.nhaL && may(40) && chuyenNha()) { s.chuyenL = l.luot; s.cho = l.luot + ri(3, 6); return; }
    const n = nutTong(); if (n && may(30) && Math.hypot(n.x - t.x, n.y - t.y) < 140) { const c = H.tongCanh(); if (c) { s.chuyenL = l.luot; S().hang.push(c); return; } }
  };
  H.nhip = nhip;
  const l0 = G.luot; G.luot = function () { const r = l0.apply(this, arguments); try { nhip(); } catch (e) { loi(e); } return r; };
  const gd0 = W.gapDuoc; W.gapDuoc = (p) => gd0(p) || (song(p) && oCung(p.id));
  const vn0 = W.vaiNg; W.vaiNg = (p) => (p && oCung(p.id) ? "Người ở cùng, " + NGHE[ngheCua(p)].ten.toLowerCase() : vn0(p));

  /* gặp giữa đường: thẻ người trên bản đồ có chuyện thì mở ra chuyện ấy */
  const ct0 = W.canhTok;
  W.canhTok = function (k) { try { if (k && k.k === "ng" && !k.duoi) { const p = W.ngId(k.ng); if (p && co(p)) { const c = H.canh(p); if (c) { W.xoaTok(k.id); const n = W.noiDay && W.noiDay(); void n; S().canh = c; return c; } } } } catch (e) { loi(e); } return ct0.apply(this, arguments); };
  /* tới một nơi mà người có chuyện đang ở đó */
  const di0 = W.di;
  W.di = function () { const r = di0.apply(this, arguments); try { const l = L(), t = T(), n = W.noiDay && W.noiDay(); if (r && !r.loi && l && !l.lyDo && t && !t.bc && n && !l.vtc && l.lk && l.lk.chuyenL !== l.luot && l.luot >= l.lk.cho && !S().canh && !S().hang.length && !(l.nm && l.nm.b !== undefined && G.nmViec && G.nmViec())) { const a = W.ngO(n).filter((p) => co(p)); const u = a.filter((p) => p.lk); if (a.length && may(u.length ? 74 : 20)) { const c = H.canh(pick(u.length ? u : a)); if (c) { l.lk.chuyenL = l.luot; S().canh = c; } } } } catch (e) { loi(e); } return r; };

  /* người nào đang đi giữa hai nơi này: bản đồ dùng để cho đi lại thật */
  H.raDuong = (dang) => { const t = T(), s = lk(); if (!lon()) return null; const a = t.ng.filter((p) => song(p) && !p.phe && !p.chu && !p.di && p.tu >= 18 && p.tu < 60 && !dang.includes(p.id) && W.qh(p) > -20 && (!W.coHinh || W.coHinh(p))); if (!a.length) return null; const gan = a.filter((p) => { const n = W.noiId(p.o); return n && Math.hypot(n.x - t.x, n.y - t.y) < 760; }); if (gan.length > 3) a.splice(0, a.length, ...gan); const u = a.filter((p) => (p.lk && s.p[p.id] && co(p)) || W.qh(p) >= 20); const p = u.length && Math.random() < 0.55 ? u[Math.floor(Math.random() * u.length)] : a[Math.floor(Math.random() * a.length)]; return p.id; };
  /* chạm vào người ấy trên bản đồ */
  H.cham = (id) => { const p = W.ngId(id), n = W.noiDay && W.noiDay(); if (!song(p)) return null; if (n && !T().bc) p.o = n.id; if (co(p)) return mo(p) ? "canh" : null; p.gapT = p.gapT === undefined ? T().thang : p.gapT; return "ng"; };

  /* chết: nhớ những chuyện vừa gặp để kiếp sau gặp chuyện khác trước */
  H.dong = () => { try { const l = L(); if (!l || !l.lk) return; S().W.lkCu = l.lk.da.slice(-10); (l.tgs || []).filter(Boolean).forEach((t) => t.ng.forEach((p) => { if (p.cung) { delete p.cung; p.di = 0; } delete p.lk; delete p.moLong; })); } catch (e) { loi(e); } };
  if (root.TKDK && root.TKDK.cat) { const c0 = root.TKDK.cat; root.TKDK.cat = function () { H.dong(); return c0.apply(this, arguments); }; }

  /* ---------- giao diện ---------- */
  (root.TKMOD = root.TKMOD || []).push((U) => {
    const { TO, nut, esc } = U, ng0 = TO.ng, nguoi0 = TO.nguoi;
    if (ng0) TO.ng = function (id) {
      const r = ng0.apply(this, arguments); try {
        const p = W.ngId(id); if (!song(p) || !Array.isArray(r)) return r; const c = W.gapDuoc(p) && co(p), l = L(); let b = "", d = "";
        if (c) b += nut("viecm|lkGap|" + id, c === "lk" ? "Chuyện của " + esc(p.ten) : "Bắt chuyện", c === "lk" ? LK[p.lk].ten + ", hồi " + (lk().p[id].h + 1) + "/3" : "Hình như đang có chuyện gì", { cl: "lon" });
        if (oCung(id)) d += nut("viecm|lkDi|" + id, "Để " + (p.gt === "f" ? "nàng" : "hắn") + " dọn đi", "Hảo cảm giảm"); else if (!p.phe && !p.chu && p.tu >= 18 && W.gapDuoc(p)) { const q = l.lu.includes(id) || W.qh(p) >= 60, day = nha().length >= CHO(); d += nut("viecm|lkMoi|" + id, "Mời về ở cùng", day ? "Nhà chật rồi" : q ? NGHE[ngheCua(p)].ten + ": " + NGHE[ngheCua(p)].mo.toLowerCase() : "Cần 60 hảo cảm", { tat: day || !q }); }
        if (b) r[1] = r[1].replace('<div class="viec">', '<div class="viec">' + b); if (d) { const i = r[1].indexOf('<div class="viec">'), j = i < 0 ? -1 : r[1].indexOf("</div>", i); if (j > 0) r[1] = r[1].slice(0, j) + d + r[1].slice(j); }
      } catch (e) { loi(e); } return r;
    };
    if (nguoi0) TO.nguoi = function () {
      const r = nguoi0.apply(this, arguments); try {
        const a = nha(), s = lk(); if (!a.length || !Array.isArray(r)) return r; const i = (k) => (root.TKBT ? root.TKBT.i(k) : "");
        const h = '<div class="nmh nmcung"><div class="nmd">' + i("nha") + "<b>Ở cùng</b><small>" + a.length + "/" + CHO() + " người</small></div><div class=\"nmc\">" + a.map((p) => '<button data-a="moTo|ng|' + p.id + '">' + U.avaNg(p.id) + "<b>" + esc(p.ten) + "</b><small>" + (L().lu.includes(p.id) ? "Đạo lữ" : NGHE[ngheCua(p)].ten) + "</small></button>").join("") + "</div>" + (s.so.length ? '<p class="gt">' + s.so[0][0] + " tuổi: " + esc(s.so[0][1]) + ".</p>" : "") + "</div>";
        r[1] = r[1].replace('<div class="nmo">', () => h + '<div class="nmo">');
      } catch (e) { loi(e); } return r;
    };
    H.moNg = (id) => U.moTo("ng", id); H.veLai = () => U.ve(); H.ava = (id) => U.avaNg(id); H.nap = U.nap;
  });

  root.TKLKH = H; if (typeof module !== "undefined") module.exports = H;
})(typeof window !== "undefined" ? window : globalThis);
