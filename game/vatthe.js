/* Thiên Khuyết: chạm vào thế giới. Cây, giếng, bia, hang, xác... mọc ở mọi vùng theo hạt giống của bản đồ, không cần lưu; chỉ lưu thứ người chơi đã đụng tới.
   Kèm: người và thú qua lại trên đường, chữ khắc và đồ chôn truyền sang kiếp sau, tám kỳ quan ở tám vùng ngoài. */
(function (root) {
  "use strict";
  const G = root.TKG || require("./engine.js"), W = root.TKW || require("./gioi.js"), D = root.TKD || require("./data.js"), C = root.TKC || require("./chuyen.js"), Q = root.TKNQ || require("./nhanqua.js"), V = root.TKVAT || require("./vatdata.js");
  const S = () => G.state(), L = () => S() && S().L, T = () => W.T && W.T(), rnd = () => G.rnd(), ri = G.ri, pick = G.pick, kep = (x, a, b) => Math.max(a, Math.min(b, x)), may = (p) => rnd() * 100 < p, so = (x) => G.so(x), kq = (...a) => G.kq(...a), f = W.f;
  const loi = (e) => { if (typeof process !== "undefined" && process.env && process.env.TMLOI) throw e; else if (root.TKLT) root.TKLT.ghiLoi(e, "vật"); };
  const H = {}, O = V.O, CO = 64, xa = W.xa;
  const bam = (x, y, h) => { let n = (Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(h, 1274126177)) | 0; n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
  const THEO = {}; for (const k in O) for (const e of O[k].dat.split(" ")) (THEO[e] = THEO[e] || []).push([k, O[k].w]);

  /* ---------- vật nào ở đâu ---------- */
  let nho = { ma: "", m: new Map() };
  const goc = (t, i, j) => {
    const ma = t.hat + "|" + t.g + "|" + (t.ox || 0) + "|" + t.noi.length; if (nho.ma !== ma) nho = { ma, m: new Map() }; const kh = i + "," + j; if (nho.m.has(kh)) return nho.m.get(kh);
    let o = null; const h = t.hat + 9001;
    if (i >= 0 && j >= 0 && bam(i, j, h) < 0.44) {
      const x = Math.round((i + 0.12 + bam(i, j, h + 1) * 0.76) * CO), y = Math.round((j + 0.12 + bam(i, j, h + 2) * 0.76) * CO);
      if (x > 20 && y > 25 && x < t.rong - 20 && y < t.cao - 20 && W.docao(t, x, y) > 0.425 && !t.noi.some((n) => !n.mat && Math.abs(n.x - x) < 34 && Math.abs(n.y - y) < 34)) {
        const e = W.dat(t, x, y), a = THEO[e]; if (a) { let r = bam(i, j, h + 3) * a.reduce((s, q) => s + q[1], 0), k = a[0][0]; for (const q of a) { r -= q[1]; if (r <= 0) { k = q[0]; break; } } o = { id: kh, k, x, y, e, r: bam(i, j, h + 4) }; }
      }
    }
    nho.m.set(kh, o); return o;
  };
  const tt = (id) => { const t = T(); return t.vt && t.vt[id]; };
  const ghiTt = (id) => { const t = T(), v = (t.vt = t.vt || {}); if (!v[id]) { const ks = Object.keys(v); if (ks.length > 220) ks.sort((a, b) => (v[a].t || 0) - (v[b].t || 0)).slice(0, 60).forEach((k) => { if (!v[k].ch) delete v[k]; }); v[id] = { n: {} }; } v[id].t = Math.round(t.thang); return v[id]; };
  const con = (o) => { if (!o) return null; const s = tt(o.id), d = O[o.k]; if (s && s.het && !(d.hoi && T().thang - s.het > d.hoi * 12)) return null; return o; };
  const dvBia = (o) => { const a = (S().W.dv || {}).chu || []; if (!a.length || !/da|go/.test(O[o.k].the)) return null; const h = bam(o.x, o.y, T().hat + 77); return h < 0.05 ? a[Math.floor(h / 0.05 * a.length)] : null; };
  /* đồ kiếp trước chôn lại: nằm đâu đó quanh chỗ bắt đầu */
  const cho = (t) => { const d = (S().W.dv || {}).do; if (!d || t.g || !t.s || t.dvL) return null; if (!t.dvX) { for (let i = 0; i < 60; i++) { const a = rnd() * 6.283, r = 70 + rnd() * 160, x = Math.round(t.s.x + Math.cos(a) * r), y = Math.round(t.s.y + Math.sin(a) * r); if (W.dat(t, x, y) !== "bien" && !t.noi.some((n) => xa(n, { x, y }) < 30)) { t.dvX = { x, y }; break; } } if (!t.dvX) return null; } return { id: "xua", k: "xua", x: t.dvX.x, y: t.dvX.y, e: "dong", r: 0 }; };
  O.xua = { ten: "Chỗ đất xới lên", ic: "hasty-grave", dat: "", w: 0, the: "", mo: ["Đất ở đây từng bị đào lên rồi lấp lại. Cỏ mọc đều, nhưng tay ngươi run lên khi chạm vào, như gặp lại nét chữ của chính mình."], viec: [] };
  H.lay = (id) => { const t = T(); if (!t || t.bc) return null; if (id === "xua") return cho(t); const a = String(id).split(",").map(Number); return con(goc(t, a[0], a[1])); };
  H.gan = (r) => { const t = T(); if (!t || t.bc) return []; const R = r || Math.min(300, W.tam() * 1.7), o = [], c = cho(t); for (let j = Math.floor((t.y - R) / CO); j <= (t.y + R) / CO; j++) for (let i = Math.floor((t.x - R) / CO); i <= (t.x + R) / CO; i++) { const q = con(goc(t, i, j)); if (q && xa(q, t) < R && (t.lo || W.thay(q.x, q.y))) o.push(q); } if (c && xa(c, t) < R * 1.3) o.push(c); return o; };
  H.ten = (o) => O[o.k].ten;
  H.mo = (o) => { const d = O[o.k], c = dvBia(o), s = tt(o.id); return d.mo[Math.floor(o.r * d.mo.length)] + (s && s.kh ? " Trên đó có dòng chữ ngươi từng khắc: “" + s.kh + "”" : c ? " Trên đó có một dòng chữ rất cũ: “" + c.x + "”, ký tên " + c.ten + "." : ""); };

  /* ---------- việc làm được với một vật ---------- */
  const gia = () => G.giaTri(), tien = (c) => (c === "lt" ? 20 : c === "lt5" ? 5 : 0) * gia();
  const dsViec = (o) => { const d = O[o.k], a = d.viec.map((v, i) => Object.assign({ id: "r" + i }, v)); d.the.split(" ").filter(Boolean).forEach((h) => (V.THE[h] || []).forEach((v) => a.push(v))); return a; };
  const lau = (m) => (m < 0.034 ? "chốc lát" : W.khoang(m));
  H.viec = (o) => {
    const s = tt(o.id) || { n: {} }, l = L(), a = [];
    if (o.k === "xua") return [["Đào lên", "Nửa ngày, chỗ này quen lắm", ["vt", o.id, "daoxua"], 0]];
    for (const v of dsViec(o)) { if (v.lan && (s.n[v.id] || 0) >= v.lan) continue; const c = tien(v.c); a.push([v.t, v.g + ". " + lau(v.m).replace(/^./, (x) => x.toUpperCase()), ["vt", o.id, v.id], c && l.lt < c ? 1 : 0]); }
    const the = O[o.k].the; if (/da|go/.test(the) && !s.kh) a.push(["Khắc một dòng chữ", "Để lại cho người sau, có thể là chính ngươi", ["vtKhac", o.id], 0]); if (/dat|go|da/.test(the) && !(S().W.dv && S().W.dv.moi)) a.push(["Giấu lại một món đồ", "Kiếp sau quay lại mà lấy", ["vtGiau", o.id], 0]);
    return a;
  };
  const chonKq = (ds) => { const van = Math.max(0, (G.st().van || 0)), w = ds.map((k) => k[0] * (k[3] && k[3].qui ? Math.min(2.4, 0.7 + van / 60) : 1)); let r = rnd() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < ds.length; i++) { r -= w[i]; if (r <= 0) return ds[i]; } return ds[0]; };
  const loNoi = (muc, ch) => { const t = T(), R = muc > 1 ? 1500 : 620, a = t.noi.filter((n) => n.an && !n.mat && xa(n, t) < R).sort((x, y) => xa(x, t) - xa(y, t)), n = a[muc > 1 ? Math.floor(rnd() * Math.min(6, a.length)) : Math.floor(rnd() * Math.min(3, a.length))]; if (!n) return; n.an = 0; W.moMu(t, n.x, n.y, 55); ch.push(["Biết thêm: " + n.ten + ", phía " + W.huong(t, n), 1]); };
  H.loNoi = loNoi;
  const ngoThem = (n, ch) => { const l = L(); l.v17 = l.v17 || { ngo: 0 }; l.v17.ngo = (l.v17.ngo || 0) + n; ch.push(["Ngộ +" + n + ", phá bình cảnh dễ hơn", 1]); };
  H.ngoThem = ngoThem;
  const hieu = (s, ch) => { const l = L(), a = []; (s || "").split(" ").filter(Boolean).forEach((x) => { if (x === "loikiep") return; if (x === "thuongnhe") { l.thuong = Math.max(l.thuong || 0, 1); ch.push(["Bị thương nhẹ", 0]); } else if (x === "dandoc") { l.danDoc = (l.danDoc || 0) + 18; ch.push(["Đan độc +18", 0]); }
      /* chuyện dọc đường nuôi được vận và sức, nhưng mỗi cảnh giới chỉ tới một mức */
      else if (/^(van|atk|hp)\+[1-3]$/.test(x)) { const k = x[0] === "v" ? "van" : "luc", v = +x.slice(-1), c = (l.vtC = l.vtC || {}); if ((c[k] || 0) + v > (k === "van" ? 4 : 5) + l.r * (k === "van" ? 2 : 3)) return; c[k] = (c[k] || 0) + v; a.push(x); } else a.push(x); }); if (a.length) ch.push(...W.ap(a.join(" "))); };
  const FN = {
    quenset: (ch) => { const l = L(); l.vv.loikiep = Math.min(65, (l.vv.loikiep || 0) + 4); ch.push(["Thiên lôi yếu đi 4%", 1]); },
    ngo: (ch) => ngoThem(1, ch),
    mat3nam: (ch) => { W.qua(36, 1); ch.push(["Trôi mất ba năm", 0]); },
    dichxa: (ch) => { const t = T(); for (let i = 0; i < 80; i++) { const a = rnd() * 6.283, d = 300 + rnd() * 700, x = Math.round(t.x + Math.cos(a) * d), y = Math.round(t.y + Math.sin(a) * d); if (x < 30 || y < 30 || x > t.rong - 30 || y > t.cao - 30 || W.docao(t, x, y) < 0.43) continue; t.x = x; t.y = y; W.nhin(); ch.push(["Bị đưa tới " + W.tenVung(), 1]); return; } },
    canhbao: (ch) => { const l = L(); l.canhBao = Math.min(3, (l.canhBao || 0) + 1); ch.push(["Đề phòng hơn: nhận ra nguy hiểm sớm hơn", 1]); },
    hoaibich: (ch) => { const l = L(); l.hoaiBich = l.luot; ch.push(["Bảo vật thì không giấu được lâu", 0]); },
    bilo: () => { const l = L(); l.biLo = l.luot; },
    the: (ch) => { ngoThem(1, ch); }, thuon: () => { const l = L(); l.thuOn = (l.thuOn || 0) + 1; }, quabao: () => { const l = L(); l.canhBao = Math.min(3, (l.canhBao || 0) + 1); },
  };
  const tcGhi = (n) => { if (!n || !Q.tc) return; const m = /^(\w+?)([+-]\d+)$/.exec(n); if (m) Q.tc(m[1], +m[2]); };
  H.kq = (k, o, bg) => {
    const ch = [], x = k[3] || {}; hieu(k[2], ch); if (x.f && FN[x.f]) FN[x.f](ch); tcGhi(x.n); if (x.lo) loNoi(x.lo, ch); if (L().lyDo) return G.tiep();
    const r = kq(k[1], ch, bg ? { bg } : {});
    if (x.d && !G.gm("batTu")) { const lvv = kep(W.lvVung(o.x, o.y) + ri(-1, 1), 0, 79); S().hang.unshift({ k: "vaotg", o: { ten: x.d[0], anh: x.d[1] || undefined, lv: lvv, kho: x.d[2], loai: /cướp|Chủ nhà|đặt bẫy|sống sót/.test(x.d[0]) ? "nguoi" : "yeu", h: pick(Object.keys(D.H)), tinh: x.d[2] >= 1.15 ? 1 : 0, ta: x.d[1] === null ? 1 : undefined }, sau: "vtXong", args: [x.d[3] || ""] }); }
    return r;
  };
  W.sau.vtXong = (d, ch, thuong) => { hieu(thuong, ch); return kq(pick([d.ten + " đổ xuống. Xung quanh yên hẳn, yên tới mức nghe được tiếng mình thở.", "Xong. Ngươi ngồi bệt xuống, đợi tay hết run rồi mới nhặt đồ.", d.ten + " nằm im. Ngươi chờ thêm mười nhịp thở nữa cho chắc."]), ch); };
  f.vt = (id, vid) => {
    const o = H.lay(id), t = T(); if (!o || xa(o, t) > 34 || S().canh) return null;
    if (vid === "daoxua") { const d = S().W.dv.do; W.qua(0.1, 1); t.dvL = 1; delete S().W.dv.do; const m = Object.assign({}, d.m, { id: "m" + Date.now().toString(36) + ri(1, 999), lv: Math.min(d.m.lv || 0, 2) }), r = G.nhanDo(m); nho.ma = ""; return kq("Bọc vải mở ra, bên trong là " + r.ten + ", và một mảnh giấy: “" + d.ten + " gửi lại. Đừng lặp lại chuyện cũ.” Ngươi không quen ai tên " + d.ten + ". Nhưng nét chữ thì đúng là của ngươi.", [[r.ten, 1, r.ph]], { bg: "co" }); }
    const v = dsViec(o).find((q) => q.id === vid); if (!v) return null; const s = ghiTt(id); if (v.lan && (s.n[vid] || 0) >= v.lan) return null; if (tien(v.c) > L().lt) return null; s.n[vid] = (s.n[vid] || 0) + 1;
    if (v.m > 0) W.qua(v.m, 1); if (L().lyDo) return G.tiep(); if (S().canh) return S().canh;
    const k = chonKq(v.k); if (k[3] && k[3].het) { s.het = Math.max(1, Math.round(t.thang)); }
    return H.kq(k, o);
  };
  const CHU = () => { const l = L(); return ["Ta đã tới đây, và đã đi tiếp.", "Đừng tin người cười trước khi nói.", "Đường này cụt. Đường kia cũng cụt. Cứ đi.", (l.dao || l.ten) + " từng ngồi ở chỗ này.", "Nếu ngươi là ta, thì lần này đừng vội.", "Ở đây từng có một người rất nhớ nhà."]; };
  f.vtKhac = (id) => { const o = H.lay(id); if (!o || xa(o, T()) > 34) return null; const a = CHU().sort(() => rnd() - 0.5).slice(0, 4); return (S().canh = { k: "chon", bg: "nui", txt: "Ngươi rút dao, phủi bụi trên mặt " + H.ten(o).toLowerCase() + ", nghĩ xem nên viết gì. Chữ khắc rồi thì sống lâu hơn người khắc.", lua: a.map((x) => [x, "", "vtKhac2", [id, x]]).concat([["Thôi, không viết", "", "thoi"]]) }); };
  G.vtKhac2 = (id, x) => { const s = ghiTt(id), dv = (S().W.dv = S().W.dv || {}); s.kh = x; W.qua(0.05, 1); dv.chu = (dv.chu || []).concat([{ x, ten: L().dao || L().ten }]).slice(-8); if (L().lyDo) return G.tiep(); return kq("Nét cuối cùng hơi lệch. Ngươi thổi bụi đá đi, lùi lại nhìn. Mưa nắng rồi sẽ làm nó đẹp hơn.", [["Dòng chữ này sẽ còn đó ở những kiếp sau", 1], ...W.ap("ll+2")]); };
  f.vtGiau = (id) => { const l = L(), o = H.lay(id); if (!o || xa(o, T()) > 34) return null; const mac = Object.values(l.mac), a = l.tui.filter((m) => !mac.includes(m.id) && m.ph <= 3).sort((x, y) => y.ph - x.ph).slice(0, 5); if (!a.length) return kq("Ngươi lục túi. Món đáng giấu thì đang mặc trên người, món không mặc thì không đáng giấu.", []); return (S().canh = { k: "chon", bg: "co", txt: "Chôn sâu một chút, bọc kỹ một chút. Kiếp này không quay lại thì kiếp sau. Chỉ giấu được một món, từ Địa phẩm trở xuống.", lua: a.map((m) => [m.ten, D.PH[m.ph] + " phẩm", "vtGiau2", [id, m.id]]).concat([["Thôi", "", "thoi"]]) }); };
  G.vtGiau2 = (id, mid) => { const l = L(), i = l.tui.findIndex((m) => m.id === mid); if (i < 0) return G.tiep(); const m = l.tui.splice(i, 1)[0], dv = (S().W.dv = S().W.dv || {}); dv.moi = { m, ten: l.dao || l.ten }; ghiTt(id).ch = 1; W.qua(0.1, 1); if (l.lyDo) return G.tiep(); return kq("Ngươi lấp đất, giẫm chặt, rắc lá lên trên, rồi đi giật lùi để xoá dấu chân. Đi được một đoạn lại quay lại xem. Vẫn thấy lộ. Ai cũng thấy chỗ mình giấu là lộ.", [[m.ten + " nằm lại đây", 1], ["Kiếp sau sẽ tìm thấy nó gần chỗ bắt đầu", 1]]); };
  const sk0 = G.sangKiep; if (sk0) G.sangKiep = function () { try { const dv = S().W.dv; if (dv && dv.moi) { dv.do = dv.moi; delete dv.moi; } } catch (e) { loi(e); } return sk0.apply(this, arguments); };

  /* ---------- người và thú gặp trên đường ---------- */
  const NG = {
    nguoi: { ten: "Người đi đường", v: "hoi duong cho cung cuop" }, ganh: { ten: "Người gánh hàng", v: "mua hoi duong cuop" }, xe: { ten: "Xe hàng", v: "mua di duong cuop" }, nong: { ten: "Nông dân", v: "giup hoi duong cuop" }, tu: { ten: "Tán tu", v: "dam thu ban duong cuop" }, kiem: { ten: "Đệ tử đi tuần", v: "dam thu ban cuop" }, bay: { ten: "Tu sĩ ngự kiếm", v: "duoi" },
    hac: { ten: "Tiên hạc", v: "an theo san" }, nai: { ten: "Hươu rừng", v: "an theo san" }, heo: { ten: "Lợn rừng", v: "an san" }, tho: { ten: "Thỏ", v: "an theo san" }, bo: { ten: "Bò", v: "an" },
  };
  H.NG = NG;
  const VN = {
    hoi: ["Hỏi chuyện quanh đây", "Nửa ngày, nghe được gì hay thì nghe", 0.02, [[4, "Người ấy kể một mạch: nhà ai cưới, nhà ai mất trâu, tiên nhân nào vừa rơi xuống ruộng. Chuyện cuối cùng thì đáng nghe.", "ll+2", { lo: 1 }], [3, "\"Dạo này đường vắng. Vắng thì phải có lý do.\" Nói xong, người ấy nhìn quanh rồi rảo bước.", "ll+2", { f: "canhbao" }], [4, "Chuyện nhà, chuyện cửa. Ngươi nghe hết, và thấy đỡ cô đơn hơn một chút.", "hoi+10"]]],
    duong: ["Hỏi đường", "Biếu ít tiền trà nước", 0.02, [[5, "Người ấy vẽ bằng que lên mặt đất, vẽ rất kỹ, rồi lấy chân xoá đi. \"Nhớ nhé.\"", "lt-6", { lo: 1 }], [1, "Chỉ rất tận tình. Chỉ sai.", "lt-6 ll+2"]], "lt5"],
    cho: ["Cho người ta ít linh thạch", "Áo vá ba lớp", 0, [[5, "Người ấy nhìn mấy viên đá trong tay, lại nhìn ngươi, không nói được gì. Đi xa rồi vẫn còn ngoái lại.", "lt-20 danhvong+2 van+1", { n: "thien+3" }], [1, "\"Ta không phải ăn mày.\" Người ấy trả lại, rồi cho ngươi một củ khoai.", "hoi+15 ll+2", { n: "ngao-2" }]], "lt"],
    cung: ["Đi cùng một đoạn", "Mười ngày, cho có bạn đường", 0.35, [[4, "Hai người đi cạnh nhau mười ngày, nói chưa tới hai mươi câu. Tới ngã ba, người ấy chào bằng cách giơ nón.", "ll+4 hoi+20"], [2, "Người ấy đi thăm con gái lấy chồng xa. Con gái không nhận ra cha ngay. Ngươi đứng ngoài ngõ chờ, không hiểu sao cũng thấy cay mắt.", "ll+5 van+1", { n: "tinh+3" }], [1, "Đêm thứ chín, người bạn đường biến mất cùng túi tiền của ngươi.", "lt-60 ll+4"]]],
    cuop: ["Cướp", "Giữa đường, không ai thấy. Có thể", 0.02, [[4, "Người ấy không chống cự, chỉ hỏi ngươi có đói không. Túi có bấy nhiêu.", "lt+22 acdanh+5", { n: "thien-6" }], [2, "Người ấy không phải người thường.", "acdanh+4", { d: ["Cao nhân cải trang", "dosi", 1.35, "do:r1"], n: "thien-5" }], [2, "Có người thấy. Tin đi nhanh hơn ngươi.", "lt+18 acdanh+10", { n: "thien-6" }]]],
    mua: ["Mua ít hàng", "Rẻ hơn trong thành", 0.02, [[3, "Dưới lớp rau là một bó linh thảo. Người bán không biết, hoặc giả vờ không biết.", "lt-25 nl:thao+3"], [3, "Đậu phụ. Ngon thật.", "lt-3 hoi+20"], [2, "Một viên Hồi Xuân Đan bọc giấy dầu. \"Của ông khách nợ tiền, ta có biết dùng đâu.\"", "lt-40 dan:hoixuan"], [2, "Quặng thô, cân thiếu một lạng. Hai bên đều biết, không ai nói.", "lt-25 nl:sat+2"]], "lt"],
    di: ["Xin đi nhờ xe", "Nửa tháng, tới đâu thì tới", 0.5, [[4, "Con bò biết đường. Người đánh xe ngủ, ngươi cũng ngủ. Lúc dậy đã ở một nơi khác.", "hoi+40", { f: "dinho" }], [1, "Xe chở quan tài. Người đánh xe bảo đừng gõ vào nó, nó sẽ gõ lại.", "ll+6", { f: "dinho" }]]],
    giup: ["Xắn tay làm đồng", "Nửa tháng, lưng mỏi", 0.5, [[5, "Cấy xong ba sào. Bác nông dân khen ngươi cấy thẳng, và đó là lời khen ngươi nhớ lâu nhất trong năm.", "danhvong+3 hoi+30 hp+1", { n: "thien+2" }], [2, "Lưỡi cày chạm phải thứ gì đó. Bác nông dân bảo cứ cầm đi, để đây chỉ tổ mẻ cày.", "do:r danhvong+2", { n: "thien+2" }]]],
    dam: ["Đàm đạo", "Ba ngày bên đường", 0.1, [[4, "Hai người nói ba ngày, cãi nhau hai ngày rưỡi. Cả hai đều về nhà với một điều mới.", "xp+14"], [2, "Người ấy kẹt ở đúng chỗ ngươi từng kẹt. Lúc giảng cho người ta, ngươi mới hiểu hết.", "xp+10", { f: "ngo" }], [2, "Người ấy gật gù suốt buổi, cuối cùng hỏi: \"Đạo hữu vừa nói gì ấy nhỉ?\"", "ll+2"]]],
    thu: ["Thử một chiêu", "Điểm tới là dừng", 0.02, null],
    ban: ["Kết bạn", "Biết đâu còn gặp lại", 0.1, null],
    duoi: ["Bay đuổi theo", "Xem ai nhanh hơn", 0.02, [[3, "Ngươi thắng nửa thân kiếm. Người kia ngoái lại, cười, rồi đâm vào một đàn vịt trời.", "ll+3 van+1"], [3, "Thua xa. Trên trời chỉ còn lại một câu: \"Kiếm ngươi rẻ quá!\"", "ll+3"], [1, "Hai người bay tới lúc mặt trời lặn, chẳng ai nhớ là đang thi. \"Lần sau gặp lại.\"", "xp+14 ll+3"]]],
    an: ["Cho ăn", "Nửa phần lương khô", 0, [[5, "Nó ăn trên tay ngươi, lưỡi ráp và ấm.", "van+1", { n: "thien+1", f: "thuon" }], [1, "Nó ăn hết phần của ngươi, rồi nhìn sang tay kia.", "van+1", { n: "thien+1", f: "thuon" }], [0.25, "Ăn xong, nó không đi nữa. Ngươi đi, nó đi theo.", "thu", { qui: 1 }]]],
    theo: ["Lặng lẽ đi theo", "Nửa tháng, đừng để nó thấy", 0.5, [[4, "Nó dẫn ngươi tới chỗ nó vẫn uống nước. Chỗ ấy không có trong bản đồ nào.", "ll+3 hoi+20", { lo: 1 }], [2, "Nó biết ngươi đi theo từ đầu. Nó dắt ngươi đi vòng quanh ngọn núi ba lần.", "ll+4"], [1, "Nó dừng trước một bụi cỏ, gặm một cây, chừa lại cho ngươi một cây.", "nl:lien+1 nl:thao+2"]]],
    san: ["Săn", "Da, thịt, xương", 0.1, [[5, "Một mũi tên. Nhanh và gọn.", "lt+14 nl:cot+1", { n: "thien-1" }], [2, "Trượt. Nó nhìn ngươi, thất vọng, rồi mới chạy.", "ll+1"]]],
  };
  FN.dinho = (ch) => { const t = T(), a = t.noi.filter((n) => !n.mat && ["thon", "tran", "thanh"].includes(n.k) && xa(n, t) > 60 && xa(n, t) < 620 && W.muc(n.lv) <= 2); const n = a.length && pick(a); if (n) { n.an = 0; t.x = n.x; t.y = n.y; W.nhin(); W.toi(n); ch.push(["Tới " + n.ten, 1]); } };
  H.nguoiViec = (k) => { const l = L(), t = T(), d = NG[k]; if (!d) return []; const het = (l.qdN || {}).m === Math.floor(t.thang) && l.qdN.n >= 3; return d.v.split(" ").map((v) => { const q = VN[v]; return [q[0], q[1], ["qdl", k, v], het || (q[4] && l.lt < tien(q[4])) || (v === "duoi" && l.r < 1) ? 1 : 0]; }); };
  f.qdl = (k, v) => {
    const l = L(), t = T(), q = VN[v]; if (!NG[k] || !q || t.bc || S().canh) return null; const m = Math.floor(t.thang); if (!l.qdN || l.qdN.m !== m) l.qdN = { m, n: 0 }; if (l.qdN.n >= 3 || (q[4] && l.lt < tien(q[4]))) return null; l.qdN.n++;
    if (q[2]) W.qua(q[2], 1); if (l.lyDo) return G.tiep(); if (S().canh) return S().canh; const o = { x: t.x, y: t.y };
    if (v === "thu") return W.danh({ ten: NG[k].ten + " " + G.tenNg("m"), anh: k === "kiem" ? "kiemtre" : "dosi", lv: kep(W.lvVung(t.x, t.y) + ri(-2, 1), 0, 79), kho: 0.95, loai: "ban", h: pick(Object.keys(D.H)) }, "qdThu", []);
    if (v === "ban") {
      const n = t.noi.filter((x) => !x.mat && ["thon", "tran", "thanh", "mon", "tong"].includes(x.k)).sort((a, b) => xa(a, t) - xa(b, t))[0], moi = t.ng.filter((p) => p.qd && !p.chet).length;
      if (!n || moi >= 8 || may(30)) return kq("\"Đạo hữu khách sáo rồi. Có duyên sẽ gặp.\" Câu ấy, ở giới tu tiên, thường có nghĩa là không.", W.ap("ll+1"));
      const p = W.taoNg({ o: n.id, phe: n.phe, lv: kep(G.lv() + ri(-3, 1), 0, 79) }); p.qd = 1; p.muc = W.taoMuc(p); W.themQh(p, 26); n.an = 0; return kq("\"" + p.ten + ".\" Người ấy chắp tay. \"Ta ở " + n.ten + ". Rảnh thì ghé, có rượu.\" Đi được mấy bước lại quay đầu: \"Rượu dở thôi, nói trước.\"", [["Quen thêm " + p.ten, 1], ["Tìm thấy trong mục Nhân mạch", 1]], { ai: "ng:" + p.id });
    }
    return H.kq(chonKq(q[3]), o);
  };
  W.sau.qdThu = (d, ch) => { ch.push(...W.ap("xp+10 danhvong+1")); return kq("Mũi vũ khí dừng ngay trước cổ. Người kia thở ra. \"Được. Hôm nay đi đường này không uổng.\"", ch); };

  /* ---------- tám kỳ quan ---------- */
  const NAM = (pt) => (D.THO[L().r] * pt) / 100, BAC = ["phe", "tap", "tam", "song", "dibien", "thien"];
  const lenBac = (toi, ch) => { const l = L(), i = BAC.indexOf(l.lc); if (i < 0 || i >= toi) return false; l.lc = BAC[i + 1]; if (l.lc === "dibien") l.he = D.DI[pick(Object.keys(D.DI))][1]; G.chuanLc(); ch.push(["Linh căn đổi thành " + D.LC[l.lc].ten, 1]); G.ghi && G.ghi("Linh căn đổi thành " + D.LC[l.lc].ten + "."); return true; };
  const KQ = [
    { ten: "Long Cốt Đảo", bg: "kq_0", mo: "Cả hòn đảo là một bộ xương rồng. Sóng vỗ vào xương sườn nghe như tiếng thở.", v: [["Uống giọt máu cuối trong tim rồng", "Được thì đổi mệnh, hỏng thì mất mạng", 0], ["Ngủ trong hộp sọ rồng", "Mất chừng 3% thọ nguyên, mơ giấc mơ của nó", 3]] },
    { ten: "Vườn Vạn Độc", bg: "kq_1", mo: "Hoa đẹp nhất nở trên xác thứ vừa ngửi nó. Đất ở đây đen và mềm.", v: [["Nếm từng loại độc", "Mất chừng 4% thọ nguyên. Sống sót thì không độc nào làm gì được nữa", 4], ["Hái rồi chạy", "Dược liệu hiếm, đừng hít thở", 0]] },
    { ten: "Gốc Kiến Mộc", bg: "kq_2", mo: "Thân cây to bằng một ngọn núi. Ngửa mặt lên không thấy ngọn, chỉ thấy mây quấn ngang lưng cây.", v: [["Leo tới khi không leo được nữa", "Mất chừng 5% thọ nguyên", 5]] },
    { ten: "Chiến Trường Vạn Năm", bg: "kq_3", mo: "Giáo gãy cắm kín mặt đất. Đêm xuống, lính của cả hai bên đứng dậy, đánh lại trận ấy từ đầu.", v: [["Đánh cùng họ một đêm", "Không rõ mình ở phe nào", 0], ["Chôn cất cho từ người đầu tiên", "Mất chừng 4% thọ nguyên", 4]] },
    { ten: "Thành Dưới Cát", bg: "kq_4", mo: "Gió đổi hướng, cát tuột xuống, để lộ một toà thành còn sáng đèn. Trong chợ, người ta bán hàng và không ai có bóng.", v: [["Trả bằng năm tháng", "Mất 8% thọ nguyên, đổi lấy một món chỉ ở đây mới có", 0], ["Trả bằng ký ức", "Mất lịch luyện, đổi lấy công pháp", 0]] },
    { ten: "Thang Lên Trời", bg: "kq_5", mo: "Chín nghìn chín trăm chín mươi chín bậc đá. Dưới chân thang khắc: \"Tới đây, linh lực vô dụng. Chỉ còn hai cái chân.\"", v: [["Bước lên", "Mất chừng 6% thọ nguyên. Linh căn tốt xấu ở đây như nhau", 6]] },
    { ten: "Quan Tài Huyền Băng", bg: "kq_6", mo: "Dưới lớp băng xanh có một người đang nằm, mắt mở. Mắt ấy nhìn theo ngươi.", v: [["Phá băng", "Thả người ấy ra, rồi tính", 0], ["Ngồi nói chuyện qua lớp băng", "Mất chừng 3% thọ nguyên, người ấy nghe được", 3]] },
    { ten: "Kiếp Lôi Mộc", bg: "kq_7", mo: "Cái cây này bị sét đánh mỗi ngày một lần, đã chín nghìn năm. Nó vẫn đứng.", v: [["Ngồi xuống cạnh cây, chịu cùng nó", "Mỗi đạo sét một phần được, một phần mất", 0]] },
  ];
  H.KQ = KQ;
  H.datKq = (t) => { if (!t || !t.ox || t.kq) return; t.kq = 1; for (let v = 0; v < 8; v++) { const a = t.noi.filter((n) => n.v === v && n.k === "di" && !n.kq), n = a[0] || t.noi.find((q) => q.v === v && ["mo", "sao", "an"].includes(q.k)); if (n) { n.kq = v + 1; n.ten = KQ[v].ten; if (n.k !== "di") n.k = "di"; } } };
  const vtA = W.viecTai; W.viecTai = function (n) { const r = vtA.apply(this, arguments); try { if (n && n.kq && !T().bc) { const q = KQ[n.kq - 1], d = n.kqX || {}; q.v.forEach((x, i) => { if (!d[i]) r.A.unshift([x[0], x[1], "kqv", [n.id, i], 0]); }); } } catch (e) { loi(e); } return r; };
  const bang = (a) => { let r = rnd() * a.reduce((s, x) => s + x[0], 0); for (const x of a) { r -= x[0]; if (r <= 0) return x; } return a[0]; };
  f.kqv = (id, i) => {
    const n = W.noiId(id), l = L(), van = Math.max(0, G.st().van || 0); if (!n || !n.kq || S().canh) return null; const v = n.kq - 1, q = KQ[v].v[i]; if (!q || (n.kqX || {})[i]) return null; n.kqX = Object.assign({}, n.kqX, { [i]: 1 });
    if (q[2]) W.qua(NAM(q[2]) * 12, 1); if (l.lyDo) return G.tiep(); if (S().canh) return S().canh; const ch = [], ra = (x, e) => { hieu(e, ch); if (l.lyDo) return G.tiep(); return kq(x, ch, { bg: KQ[v].bg || "vankiem" }); };
    if (v === 0 && !i) { const p = rnd() * 100; if (p < 18 + van * 0.25 && lenBac(4, ch)) return ra("Giọt máu rơi vào cổ họng như nuốt cả mặt trời. Xương ngươi gãy rồi liền, liền rồi gãy, bảy lần. Tới lần thứ tám thì ngươi không còn là người lúc bước lên đảo nữa.", "hp+8"); if (p < 62) return ra("Máu rồng quá mạnh. Phần lớn cháy hết trước khi kịp làm gì, nhưng chút còn lại cũng đủ cho xương cốt ngươi kêu lên như sắt.", "hp+8 atk+4 mau-40"); G.matMenh("chết vì một giọt máu rồng"); return ra("Ngươi thấy một con mắt khổng lồ mở ra trong đầu mình. Nó nhìn, không vừa ý, rồi nhắm lại. Tới lúc tỉnh, ngươi đang nổi trên mặt biển.", l.lyDo ? "" : "hp+4"); }
    if (v === 0) return ra("Ngươi mơ thấy mình bay, mơ thấy mình đói, mơ thấy mình già đi trên một hòn đảo chưa có tên. Tỉnh dậy, ngươi khóc cho một con rồng chưa từng gặp.", "tho+9 xp+40");
    if (v === 1 && !i) { if (may(26 - Math.min(14, van * 0.15))) { G.matMenh("chết ở Vườn Vạn Độc"); return ra("Tới loại thứ chín mươi mốt thì tim ngươi ngừng. Nó ngừng khá lâu.", ""); } l.danDoc = 0; l.danMien = 1; return ra("Chín mươi chín loại độc, ngươi nếm đủ. Lúc bước ra khỏi vườn, con rắn bên đường nhìn ngươi, rồi nhường lối.", "hp+10 bao+4 xp+30"); }
    if (v === 1) return ra("Ngươi nín thở chạy một mạch hai mươi dặm. Gùi thuốc nặng trĩu, còn mặt ngươi thì tím ngắt.", "nl:lien+5 nl:sam+5 nl:thao+5 mau-35");
    if (v === 2) { const x = bang([[5, "Ngươi leo tới tầng mây thứ ba thì tay không nghe lời nữa. Ngồi trên một cái lá to bằng sân đình, ngươi thấy hết cả lục địa, nhỏ như bàn cờ.", 2, ""], [3, "Tầng mây thứ bảy. Ở đây có người từng dựng một căn chòi, và để lại toàn bộ những gì ông ta hiểu được trên vách.", 3, "sach:r1"], [1 + van / 60, "Ngươi leo qua tầng mây thứ chín. Trên ấy không có gì cả, chỉ có một khoảng lặng rất lớn, và khoảng lặng ấy nhận ra ngươi.", 5, "tp"]]); ngoThem(x[2], ch); const t = T(); W.moMu(t, n.x, n.y, 520); ch.push(["Nhìn thấy cả một vùng rộng", 1]); return ra(x[1], "xp+30 " + x[3]); }
    if (v === 3 && !i) return W.danh({ ten: "Đội trưởng đội cảm tử", anh: "tuongquan", lv: kep(Math.max(G.lv(), n.lv - 1), 0, 79), kho: 1.12, loai: "ma", tinh: 1, h: "kim" }, "kqTran", []);
    if (v === 3) return ra("Ngươi đào từng ngôi mộ, khắc từng cái tên. Người nào không có tên thì ngươi đặt cho. Đêm cuối cùng, không ai đứng dậy nữa. Trên nấm mồ đầu tiên có một thanh kiếm đặt ngay ngắn.", "do:4 van+6 danhvong+10");
    if (v === 4 && !i) { l.thoThem = (l.thoThem || 0) - Math.round(NAM(8)); ch.push(["Thọ −" + so(NAM(8)) + " năm", 0]); l.hoaiBich = l.luot; return ra("Người bán hàng cân tám phần trăm đời ngươi trên một cái cân bằng xương, gật đầu, rồi đẩy sang một bọc vải. \"Đừng mở trước mặt người ta.\"", "do:4"); }
    if (v === 4) { l.ll = 0; ch.push(["Lịch luyện về 0", 0]); return ra("Ngươi bán một mùa hè. Bán xong thì không nhớ mùa hè ấy có gì, chỉ thấy hơi trống ở ngực. Đổi lại là hai quyển sách viết bằng chữ của người chết.", "sach:r1 sach:r1 xp+20"); }
    if (v === 5) { const p = 34 + van * 0.2; if (may(p) && lenBac(3, ch)) return ra("Bậc cuối cùng. Chân ngươi không còn da. Trên đỉnh có một cái ao nhỏ bằng cái chậu. Ngươi rửa mặt, và thấy thứ vẫn cản linh khí trong người mình từ lúc lọt lòng trôi theo nước, đục ngầu.", "van+3 xp+40"); ngoThem(2, ch); return ra("Bậc thứ bảy nghìn hai trăm, đầu gối ngươi gập xuống và không thẳng lại được. Ngươi ngồi đó rất lâu. Lạ là không thấy buồn. Bảy nghìn hai trăm bậc ấy không ai lấy lại được của ngươi.", "hp+5 atk+3 van+1"); }
    if (v === 6 && !i) { if (may(48 + van * 0.2)) return ra("Băng vỡ. Người ấy ngồi dậy, hỏi năm nào rồi, nghe xong thì cười mãi. \"Vậy là ta thắng cược.\" Trước khi đi, người ấy chạm một ngón tay lên trán ngươi.", "xp+90 tp atk+3"); return W.danh({ ten: "Kẻ trong băng", anh: "y_bang", lv: kep(Math.max(G.lv() + 2, n.lv), 0, 79), kho: 1.1, loai: "nguoi", tinh: 1, h: "thuy" }, "kqTran", []); }
    if (v === 6) { ngoThem(2, ch); return ra("Người trong băng không đáp được, nhưng mắt thì đáp. Ngươi kể hết. Tới lúc đứng dậy, ngươi nhận ra mình chưa từng nói với ai nhiều như thế.", "xp+30 van+2"); }
    n.kqX = Object.assign({}, n.kqX, { set: 0 }); return setHoi(n.id, 0);
  };
  const setHoi = (id, k) => (S().canh = { k: "chon", bg: KQ[7].bg || "loi", txt: k ? "Đạo thứ " + ["", "nhất", "hai", "ba", "tư", "năm", "sáu"][k] + " qua rồi. Máu nóng chảy từ tai xuống cổ. Cái cây bên cạnh vẫn đứng, như đang chờ xem ngươi chịu tới đâu." : "Ngươi ngồi xuống, lưng tựa vào thân cây cháy. Mây kéo tới, đúng giờ như một người đi làm.", lua: [["Ở lại chịu đạo nữa", "Khí huyết +3%, thiên lôi yếu đi 5%. Nguy hiểm tăng dần", "kqSet", [id, k]], ["Đứng dậy", "Chừng này là đủ", "thoi"]] });
  G.kqSet = (id, k) => { const l = L(), ch = []; l.vv.loikiep = Math.min(65, (l.vv.loikiep || 0) + 5); hieu("hp+3", ch); ch.push(["Thiên lôi yếu đi 5%", 1]); if (may(6 + k * 11)) { G.matMenh("chết dưới gốc Kiếp Lôi Mộc"); if (l.lyDo) return G.tiep(); return kq("Đạo này không giống những đạo trước. Tới lúc mở mắt, ngươi thấy cành cây cháy đen vươn ra che trên đầu mình. Nó đã đỡ hộ ngươi một nửa.", ch.concat([["Mệnh hồn −1", 0]]), { bg: KQ[7].bg || "loi" }); } if (k >= 5) return kq("Đạo thứ sáu tan. Cái cây rung nhẹ, thả xuống một cành xanh, cành duy nhất trong chín nghìn năm.", ch.concat(W.ap("do:4 van+3")), { bg: KQ[7].bg || "loi" }); return setHoi(id, k + 1); };
  W.sau.kqTran = (d, ch) => { ch.push(...W.ap("atk+4 hp+3 do:r1 danhvong+6")); return kq(d.ten + " lùi lại, đặt vũ khí xuống trước chân ngươi. Không phải chịu thua. Là giao lại.", ch); };

  /* ---------- lần đầu đặt chân tới một vùng ---------- */
  const VAO = [
    "Mùi muối. Trước mặt là nước, nước, và những hòn đảo nổi lên rồi lặn xuống như lưng cá.", "Sương xanh lờ lờ, dính vào da. Thứ gì ở đây cũng có màu rất đẹp, và ngươi được dạy rằng đẹp nghĩa là đừng chạm.", "Rừng ở đây không có lối. Có tiếng trống ở rất xa, và mỗi lần ngươi đi nhanh hơn thì trống cũng nhanh hơn.", "Đất trắng vì xương. Không có chim. Gió đi qua những hốc mắt, thổi thành một điệu nhạc mà ngươi mong mình quên được.",
    "Cát nóng tới mức không khí cong đi. Dấu chân ngươi vừa để lại đã biến mất. Ở đây, không ai chứng minh được mình từng tới.", "Núi chồng lên núi. Có những ngọn mây chỉ dám đi ngang thắt lưng. Linh khí đặc tới mức thở mạnh là say.", "Trắng. Trắng tới mức mất cả khoảng cách. Hơi thở rơi xuống đất, kêu lách tách.", "Trời ở đây lúc nào cũng sắp mưa. Tóc trên tay ngươi dựng lên, và không chịu nằm xuống nữa.",
  ];
  const di0 = W.di;
  W.di = function () { const r = di0.apply(this, arguments); try { const t = T(), l = L(); if (r && !r.loi && t && t.ox && !t.bc) { const v = W.vung(t, t.x, t.y); if (v >= 0) { t.vao = t.vao || {}; if (!t.vao[v]) { t.vao[v] = 1; G.ghi && G.ghi("Lần đầu tới " + W.TENV[t.g][v] + "."); S().hang.push({ k: "kq", txt: VAO[v], bg: { bien: "co", tuyet: "vothanh", nui: "nui", ma: "mo" }[W.dat(t, t.x, t.y)] || "vankiem", len: W.TENV[t.g][v], ch: W.ap("ll+8 xp+6") }); if (!S().canh) G.tiep(); } } } } catch (e) { loi(e); } return r; };
  const mr0 = W.moRong; W.moRong = function (t) { const r = mr0.apply(this, arguments); try { if (t && t.ox) H.datKq(t); } catch (e) { loi(e); } return r; };

  /* ---------- giao diện ---------- */
  if (typeof document !== "undefined") {
    const HI = root.TKVH || {}, CAOV = { ruong: 14, nam: 13, trung: 13, riu: 15, sen: 13, hoa: 14, sach: 12, rua: 13, lua: 14, qua: 13, chongda: 15, cay: 27, cayset: 27, cayqua: 24, toong: 25, coixay: 27, cot: 24, cau: 20, hang: 21 };
    H.svg = (o) => { const c = CAOV[o.k] || 18; return '<svg viewBox="0 0 512 512" width="' + c + '" height="' + c + '">' + (HI[O[o.k].ic] || "") + "</svg>"; };
    let U = null, nguoi = null;
    (root.TKMOD = root.TKMOD || []).push((u) => {
      U = u; const { TO, HD, nut, esc } = U;
      TO.vat = (id) => { const o = H.lay(id); if (!o) return ["Chỗ này", "<p>Không còn gì ở đây nữa.</p>"]; const a = H.viec(o); return [H.ten(o), '<div class="vat0"><div class="vat1">' + H.svg(o) + '</div><p>' + esc(H.mo(o)) + "</p></div>" + (a.length ? '<div class="viec mot">' + a.map((v) => nut("viecm|" + v[2].join("|"), v[0], v[1], { tat: !!v[3] })).join("") + "</div>" : "<p>Ở đây không còn gì để làm. Để nó yên thôi.</p>")]; };
      TO.nguoidi = () => { const n = nguoi; if (!n) return ["Trên đường", "<p>Người ấy đã đi xa rồi.</p>"]; const d = NG[n.k], a = H.nguoiViec(n.k); return [d.ten, (n.cau ? '<p class="loin">' + esc(n.cau) + "</p>" : "") + '<div class="viec mot">' + a.map((v) => nut("ngdi|" + v[2].slice(1).join("|"), v[0], v[1], { tat: !!v[3] })).join("") + "</div>" + (a.length && a.every((v) => v[3]) ? "<p>Tháng này ngươi đã bắt chuyện đủ rồi. Đi tiếp đi, rồi lại gặp người khác.</p>" : "")]; };
      HD.ngdi = (k, v) => { const n = nguoi; nguoi = null; if (n && n.di) n.di(); return HD.viecm("qdl", k, v); };
    });
    H.moNguoi = (k, cau, di) => { if (!U || !NG[k]) return; nguoi = { k, cau, di }; U.moTo("nguoidi"); };
  }

  root.TKVX = H; if (typeof module !== "undefined") module.exports = H;
})(typeof window !== "undefined" ? window : globalThis);
