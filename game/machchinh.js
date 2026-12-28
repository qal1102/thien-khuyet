/* Thiên Khuyết: mạch đời. Hai mươi quyển nối thành một câu chuyện, lúc nào cũng có một việc tiếp theo rõ ràng.
   Mọi thứ sẵn có (chuyện dài, năm đầu, thế lực, đan dược, pháp bảo, đồng hành, linh mạch, ghế tiên) đều đổ về trận lớn của quyển đang đi.
   L.md = { r, b, noi, tin, cb, vat, ... }: b là bước đang đứng: mo, nm, cd, giua, trum, xong. */
(function (root) {
  "use strict";
  const G = root.TKG || require("./engine.js"), W = root.TKW || G.W, D = root.TKD || require("./data.js"), X = root.TKX || require("./truyen.js"), C = root.TKC || require("./chuyen.js"), NQ = root.TKNQ || require("./nhanqua.js"), V = root.TKVL, CDH = root.TKCHD, LG = root.TKLG;
  const { Q, HQ } = root.TKQY || require("./quyen.js");
  const H = (root.TKMD = {});
  const S = () => G.state(), L = () => S() && S().L, T = () => W.T && W.T(), so = (x) => G.so(x), ri = G.ri, pick = G.pick, rnd = () => G.rnd(), may = (p) => G.gm("luon") || rnd() * 100 < p, kep = (x, a, b) => Math.max(a, Math.min(b, x)), gia = () => G.giaTri();
  const hang = (c) => S().hang.push(c), kq = (t, ch, o) => G.kq(t, ch || [], o);
  const loi = (e) => { if (root.TMLOI || (typeof process !== "undefined" && process.env && process.env.TMLOI)) throw e; };
  const noi = (id) => W.noiId(id) || null, tenNoi = (id) => (noi(id) || {}).ten || "nơi ấy", hd = () => L().bc === "hd" && L().r < 5, tan = () => !L().tong && !L().tm;
  const cqR = (r) => Q[r] || Q[19], cq = () => cqR(L().md.r), ch = (r) => G.chuong(r), tenQ = (r) => G.chu(cqR(r).ten && !(L().bc === "hd" && r > 0 && r < 5) ? cqR(r).ten : ch(r).ten);
  H.tenQ = tenQ;

  /* ---------- lời theo người nghe ---------- */
  const DOI = [["Sư huynh sư huynh", "Sư tỷ sư tỷ"], ["Sư huynh", "Sư tỷ"], ["sư huynh", "sư tỷ"], ["Tiểu tử", "Nha đầu"], ["Sư đệ", "Sư muội"], ["sư đệ", "sư muội"], ["Tiểu lang quân", "Tiểu nương tử"], ["Huynh đệ", "Muội tử"], ["huynh", "tỷ"]];
  const loiNoi = (ds, r) => ds.map(([ai, t, cx]) => {
    if (L().gt === "f" && ["linhnhi", "huyentran", "thietmac", "hongloan", "kimbat"].includes(ai)) DOI.forEach(([a, b]) => { t = t.split(a).join(b); });
    if (tan() && r > 0) t = t.replace(/của \{P\}, vạn năm trước/, "năm xưa, vạn năm trước").replace("về thăm sơn môn cũ", "về thăm xóm cũ").replace("quay lại nhìn về phía sơn môn", "quay lại nhìn xuống dưới");
    return cx ? [ai, t, cx] : [ai, t];
  });
  const thay = (goc, o) => goc.map((x, i) => (o && o[i]) || x);

  /* ---------- khởi quyển ---------- */
  const DEM = (r) => Q.slice(0, r).filter((q) => q.kyuc).length;
  function khoiQ(r, cu) {
    const l = L(), m = l.md;
    Object.assign(m, { r, b: "mo", noi: null, tin: null, cb: {}, vat: 0, lan: 0, bk: 0, bien: null, kbR: 0, tre: 0, tl: 0, lieu: 0, luot0: l.luot });
    if (m.xong[r] === "xong") { m.b = "xong"; m.vat = 1; }
    if (cu) m.cu = 1;
    return m;
  }
  function khoi() {
    const l = L(); if (l.md) return l.md;
    l.md = { xong: {}, ke: [], hq: [], no: 0, hqL: {} };
    l.su.forEach((x) => { x[4] = 1; });
    /* đời đang chơi dở từ bản trước: những quyển đã qua coi như đã đi, mảnh trời đã ở sẵn trong người */
    if (l.r > 0) { for (let i = 0; i < l.r; i++) l.md.xong[i] = "cu"; l.manh = Math.max(l.manh || 0, Math.min(9, DEM(l.r))); }
    khoiQ(l.r, l.r > 0 ? 1 : 0);
    return l.md;
  }
  const ghiKe = (x, k) => { const m = L().md; m.ke.push([G.namTg ? G.namTg() : 0, m.r, x, k || 0]); if (m.ke.length > 60) m.ke.splice(0, m.ke.length - 60); };
  H.ghiKe = ghiKe;

  /* ---------- chỗ ---------- */
  function timNoi(o, tranh) {
    const l = L(), t = T(); if (!t) return null;
    if (o === "nha") {
      const n = (l.tm && t.noi.find((x) => x.tm || x.id === l.tm.noi)) || (l.tong && t.noi.find((x) => x.tk === l.tong && !x.mat)) || (l.nha && l.nhaG === t.g && W.noiId(l.nha)) || t.noi.find((x) => x.que && !x.mat);
      if (n) return n.id; o = ["thanh", "tran", "tong"];
    }
    const xa = t.noi.filter((n) => o.includes(n.k) && !n.mat && n.id !== tranh).sort((x, y) => W.xa(x, t) - W.xa(y, t)), gan = xa.filter((n) => n.lv <= G.lv() + 6), a = gan.length ? gan : xa;
    if (a.length) return a[Math.min(a.length - 1, ri(0, 2))].id;
    const b = t.noi.filter((n) => !n.mat && n.id !== tranh).sort((x, y) => W.xa(x, t) - W.xa(y, t));
    return b.length ? b[ri(0, Math.min(3, b.length - 1))].id : null;
  }
  const datNoi = (o, tranh) => { const id = timNoi(o, tranh), n = noi(id); if (n) n.an = 0; return id; };

  /* ---------- các bước ---------- */
  const coCd = (q) => q.cd && CDH && !(H.boCd && H.boCd(q.cd)) && !(L().cdX || {})[q.cd] && ((L().cd && L().cd.id === q.cd) || CDH.duoc(q.cd));
  const coGiua = (r) => !!(cqR(r).giua && ch(r).giua), coTrum = (r) => !!cqR(r).trum;
  function toi(b) {
    const m = L().md, q = cq(), r = m.r; m.b = b; m.bl = L().luot;
    if (b === "nm" && !(G.nmViec && G.nmViec())) return toi("cd");
    if (b === "kb" || b === "bien") { const c = H.chen[b]; m.noi = null; if (!c || !c.co(r)) return toi(b === "kb" ? "bien" : "giua"); m.noi = datNoi(c.o()); return; }
    if (b === "cd") {
      if (!coCd(q)) return toi("kb");
      if (!(L().cd && L().cd.id === q.cd)) {
        const h = S().hang.length, d = CDH.mo0(q.cd); if (!d) return toi("kb");
        const c = S().hang.splice(h)[0]; /* thay lời mở chuyện dài bằng lời nối của quyển */
        hang({ k: "kq", txt: (q.cdMo ? q.cdMo + " " : "") + c.txt, ch: [["Quyển " + (r + 1) + ": lần theo chuyện này trước", 1]], bg: "nui" });
      }
      return;
    }
    if (b === "giua") { if (!coGiua(r)) return toi("trum"); m.noi = datNoi(q.giua.o); return; }
    if (b === "trum") { if (!coTrum(r)) return toi("xong"); m.noi = datNoi(q.trum.o, m.noi); return; }
    m.noi = null;
  }
  H.toi = toi; H.chen = H.chen || {}; H.timNoi = datNoi;

  /* mở quyển: tấm bìa, cảnh mở, rồi nói thẳng cần gì */
  function moQuyen(truoc) {
    const m = khoi(), r = m.r, q = cq(), c = ch(r); if (m.b !== "mo") return null;
    let ds = r === 0 ? (L().bc === "hd" ? q.moHd : q.mo) : thay(c.mo, tan() && L().bc !== "hd" ? q.moTan : null);
    const lai = [];
    if (m.cu) {
      const b = Q.slice(Math.max(0, r - 3), r).map((x) => x.biet), n = L().manh || 0;
      lai.push(["", (n ? "Trong túi ngươi có " + n + " mảnh trời, không nhớ rõ nhặt từ bao giờ. Đêm nào chúng cũng nhắc đi nhắc lại mấy chuyện." : "Mấy năm nay, đêm nào ngươi cũng mơ thấy mấy chuyện.") ]);
      b.forEach((x) => lai.push(["", x])); m.cu = 0;
    }
    if (H.moKhac) ds = H.moKhac(r, ds) || ds;
    ds = lai.concat(ds, [["", tan() && q.canTan ? q.canTan : q.can]]);
    const st = S(); st.hang.unshift(...(truoc || []));
    st.hang.unshift({ k: "thoai", ds: loiNoi(ds, r), bg: q.nen });
    st.canh = { k: "quyen", r, ten: tenQ(r), cau: q.cau, tranh: q.tranh, bg: q.nen };
    m.tin = q.tin ? datNoi(q.tin.o) : null;
    ghiKe("Mở quyển: " + q.cau, 1);
    toi(r === 0 ? "nm" : "cd");
    if (r >= 19) m.b = "xong";
    return st.canh;
  }
  G.mdMoQ = () => moQuyen() || G.tiep();
  /* máy gọi khi vừa vào đời hoặc vừa lên đại cảnh giới */
  G.mdMo = function (truoc) {
    try {
      const l = L(); if (!l || !l.tgs) return null; soat(1);
      if (!l.md) khoi();
      if (truoc) H.nhapVai();
      return moQuyen(truoc ? [truoc] : null);
    } catch (e) { loi(e); return null; }
  };

  /* ---------- soát: đổi quyển khi đổi cảnh giới, sang bước khi việc cũ đã xong ---------- */
  function soat(lang) {
    const l = L(), t = T(); if (!l || !t || !l.tgs || l.lyDo) return;
    const m = khoi();
    if (m.r !== l.r) {
      const cu = m.r, q = cqR(cu);
      if (m.b !== "xong" && l.r > cu) { m.xong[cu] = "do"; if (q.kyuc) m.no++; ghiKe("Đi tiếp khi chuyện còn dở: " + tenQ(cu) + ".", 2); }
      for (let i = cu + 1; i < l.r; i++) if (!m.xong[i]) { m.xong[i] = "cu"; }
      if (l.r > cu + 1) { l.manh = Math.max(l.manh || 0, Math.min(9, DEM(l.r) - m.no)); }
      if (l.cd && CDH && q.cd === l.cd.id && l.r > cu + 1) { l.cdX = l.cdX || {}; l.cdX[l.cd.id] = "bo"; l.cd = null; }
      khoiQ(l.r, l.r > cu + 1); return;
    }
    if (t.bc) return;
    const q = cq();
    if (m.b === "nm") {
      const n = l.nm;
      if (n && n.hang === 1 && !m.vat) { layVat(1); return; }
      if (!n || n.xong) toi("cd");
    } else if (m.b === "cd") {
      if ((l.cdX || {})[q.cd]) { if (l.cdX[q.cd] !== "bo" && l.cdX[q.cd] !== "dut" && q.cdNoi) { hang({ k: "thoai", ds: loiNoi(q.cdNoi, m.r), bg: q.nen }); ghiKe("Xong chuyện " + CDH.A[q.cd].ten.toLowerCase() + ".", 0); } toi("kb"); }
      else if (!l.cd) toi("cd");
    } else if (m.b === "giua" || m.b === "trum" || m.b === "kb" || m.b === "bien") {
      const n = noi(m.noi); if (!n || n.mat || ((m.b === "kb" || m.b === "bien") && !H.chen[m.b].co(m.r))) toi(m.b);
      if (m.b === "trum" && l.t >= 2 && !m.tl) m.tl = l.luot;
    }
    if (m.tin) { const n = noi(m.tin); if (!n || n.mat) m.tin = q.tin ? datNoi(q.tin.o) : null; }
    if (!lang) hen();
  }
  H.soat = () => { try { soat(1); } catch (e) { loi(e); } };

  /* ---------- hạn: kẻ kia cũng không ngồi chờ ---------- */
  const HAN = 16;
  const conHan = () => { const m = L().md; return m.b === "trum" && m.tl && !m.tre ? Math.max(0, HAN - (L().luot - m.tl)) : null; };
  function hen() {
    const m = L().md, q = cq(); if (conHan() !== 0 || S().canh || S().hang.length) return;
    m.tre = 1; hang({ k: "kq", txt: G.chu(q.tre) + " Kẻ kia đã chuẩn bị kỹ hơn.", ch: [["Trận tới khó hơn một chút", 0], ["Từ giờ không còn hạn nữa", 1]], bg: q.nen, lon: 1 });
  }

  /* ---------- sáu thứ chuẩn bị trước trận lớn: gom mọi hệ thống về một chỗ ---------- */
  const canPh = (r) => kep(1 + Math.floor(r * 0.42), 1, 5), canSk = (r) => kep(2 + Math.floor(r * 0.45), 2, 8);
  H.chuanBi = () => {
    const l = L(), m = khoi(), q = cq(), t = T(), cb = m.cb, r = m.r, o = [], vk = l.mac && l.mac.vk && G.mon(l.mac.vk), sk = Math.max(0, ...(l.mang || []).map((k) => l.sk[k] || 0)), F = t && !t.bc ? t.phe.filter((f) => f.luc > 0 && (f.qh || 0) >= 30).sort((a, b) => b.qh - a.qh)[0] : null, dem = (l.dan && l.dan.hoixuan) || 0, ban = l.ban && (G.nv(W.ngId(l.ban) ? "ng:" + l.ban : l.ban) || {}).ten;
    const n = m.tin && noi(m.tin), day = n && t && !t.bc && W.noiDay() === n;
    if (q.tin) o.push({ k: "tin", ten: "Biết chỗ hở của địch", x: !!cb.tin, mo: cb.tin ? "Đã biết" : "Hỏi " + (G.nv(q.tin.ai) || {}).ten + " ở " + (n ? n.ten : "nơi khác"), nut: cb.tin ? null : day ? ["mach|tin", "Hỏi"] : ["dichM|n:" + m.tin, "Chỉ đường"] });
    o.push({ k: "ban", ten: "Có người đứng cạnh", x: !!(cb.ban || ban), mo: cb.ban || ban ? (cb.ban && cb.ban !== 1 ? cb.ban : ban) + " sẽ tới" : "Rủ một người thân đi cùng", nut: ["moTo|nguoi", "Nhân mạch"] });
    o.push({ k: "the", ten: "Có thế lực chống lưng", x: !!(cb.the || l.tm || F), mo: cb.the && cb.the !== 1 ? cb.the : l.tm ? l.tm.ten + " của ngươi" : F ? F.ten : cb.the ? "Đã có người đứng sau" : "Một nơi giao hảo từ 30", nut: ["moTo|thecuc", "Thế cục"] });
    o.push({ k: "do", ten: "Vũ khí từ " + D.PH[canPh(r)] + " phẩm", x: !!(vk && vk.ph >= canPh(r)), mo: vk ? "Đang cầm " + vk.ten + ", " + D.PH[vk.ph] + " phẩm" : "Tay không", nut: ["moTo|tui", "Túi đồ"] });
    o.push({ k: "phap", ten: "Một chiêu luyện tới tầng " + canSk(r), x: sk >= canSk(r), mo: "Cao nhất đang ở tầng " + sk, nut: ["moTo|phap", "Công pháp"] });
    o.push({ k: "dan", ten: "Hai viên Hồi Xuân Đan", x: !!(cb.dan || dem >= 2), mo: "Đang có " + so(dem), nut: ["moTo|che", "Luyện chế"] });
    return o;
  };
  const demCb = () => H.chuanBi().filter((x) => x.x).length;

  /* ---------- trận lớn ---------- */
  const vua = (o, p) => { for (let k = 2; k > 0.3; k -= 0.05) if (G.coThang(Object.assign({}, o, { kho: k })) >= p) return Math.round(k * 100) / 100; return 0.3; };
  function dich() {
    const m = L().md, q = cq(), c = ch(m.r), b = c.boss, n = G.nv(b.ai) || {}, x = demCb();
    const o = { ten: n.ten, anh: n.anh, dm: b.dm || n.dm, ta: n.ta, h: b.h, trum: 1, loai: m.r === 0 ? "ban" : b.h === "ma" ? "ma" : "nguoi", lv: kep(m.r * 4 + 2 + (m.tre ? 1 : 0), 0, 79), tay: 1 };
    let k = (b.kho + 0.06 + 0.055 * (m.bk || 0)) * (1 - 0.1 * x) * (1 - 0.07 * Math.min(4, m.lan || 0));
    o.kho = Math.max(0.3, Math.min(k, vua(o, san(m, x)))); const c1 = m.can; if (c1 && c1.k === khoaCan(m, x)) { o.kho = c1.kho; o.pT = c1.p; } return o;
  }
  /* chuẩn bị càng đủ thì cơ hội thấp nhất càng cao, thua một lần cũng học được cách đánh */
  const theoKho = () => ({ de: 0.14, kho: -0.1 }[S().opt.kho] || 0);
  const san = (m, x) => Math.max(0.04, Math.min(0.92, theoKho() * 0.7 + [0.08, 0.14, 0.22, 0.32, 0.43, 0.56, 0.7][Math.min(6, x)] + (m.r < 2 ? 0.12 : m.r < 4 ? 0 : m.r < 9 ? -0.01 * m.r : -0.015 * m.r) + 0.07 * Math.min(4, m.lan || 0)));
  /* trùm cũng nghe tin về ngươi: mạnh vừa thì hắn thủ kỹ hơn, còn mạnh vượt hẳn thì không ai cản nổi */
  const tran1 = (m, x) => Math.min(0.97, theoKho() + [0.32, 0.4, 0.49, 0.58, 0.68, 0.78, 0.88][Math.min(6, x)] + (m.r < 2 ? 0.1 : m.r < 4 ? -0.01 : m.r < 9 ? -0.012 * m.r : -0.018 * m.r) + 0.07 * Math.min(4, m.lan || 0));
  const khoaCan = (m, x) => { const l = L(), a = G.st(); return [m.r, m.lan || 0, x, m.tre || 0, m.bk || 0, l.t, l.r, Math.round(l.mau * 4), l.thuong ? 1 : 0, Math.round(Math.log(Math.max(1, a.CONG * a.MAU)) * 3), (l.mang || []).join("")].join("|"); };
  const thuTran = (o, n) => G.thuTran(o, n, { k: "tg", sau: "md", args: [] });
  const canTran = () => {
    const m = L().md; if (m.b !== "trum" || L().vtc || G.gm("motDon") || G.gm("batTu")) return;
    const x = demCb(), k = khoaCan(m, x); if (m.can && m.can.k === k) return;
    m.can = null; const o = dich(), f = san(m, x); let p = thuTran(o, 16), i = 0;
    while (p !== null && p < f - 0.1 && o.kho > 0.03 && i++ < 9) { o.kho *= f - p > 0.35 ? 0.66 : 0.86; p = thuTran(o, 12); }
    /* người dựng được bộ chiêu mạnh vượt hẳn thì vẫn dễ thở hơn */
    const k0 = o.kho, c = Math.min(0.97, tran1(m, x) + (p >= 0.95 ? 0.07 : 0)); i = 0; while (p !== null && p > c + 0.04 && o.kho < k0 * 4 && i++ < 8) { o.kho *= p > 0.95 ? 1.24 : 1.1; p = thuTran(o, 12); }
    if (p !== null) m.can = { k, kho: Math.round(o.kho * 1000) / 1000, p: Math.round(p * 100) / 100 };
  };
  const NHAN = (p) => (p >= 0.93 ? ["Dễ như trở bàn tay", 4, p] : p >= 0.78 ? ["Nắm chắc phần thắng", 3, p] : p >= 0.5 ? ["Ngang sức", 2, p] : p >= 0.22 ? ["Nguy hiểm", 1, p] : ["Chín phần chết", 0, p]);
  H.dich = dich; H.thuTran = thuTran; H.uoc = (ky) => { if (ky || typeof document === "undefined") canTran(); const o = dich(); return o.pT !== undefined ? NHAN(o.pT) : G.duBao(o); };
  function canhTrum() {
    const m = L().md, q = cq(), c = ch(m.r), n = noi(m.noi); if (n) n.th = 1;
    const lines = m.r === 0 ? q.trum.lines : tan() && q.bossTan ? q.bossTan : c.boss.lines;
    const st = S(), cb = H.chuanBi().filter((x) => x.x), LOI = { tin: "ngươi biết chỗ hở của hắn", ban: "", the: "", do: "vũ khí trong tay không thẹn với trận này", phap: "chiêu đã chín", dan: "thuốc đã sẵn trong tay áo" };
    const sau = cb.filter((x) => x.k === "ban" || x.k === "the").map((x) => x.mo.replace(/ sẽ tới$| của ngươi$/, "")), ba = cb.map((x) => LOI[x.k]).filter(Boolean);
    const db = H.uoc(1);
    const txt = (sau.length ? "Sau lưng ngươi là " + sau.join(", ") + ". " : "Sau lưng ngươi không có ai. ") + (ba.length ? ba.join(", ").replace(/^./, (x) => x.toUpperCase()) + "." : "Ngươi tới tay không, chỉ có cái gan.") + (m.lan ? " Vết thương lần trước còn nhói, của ngươi, và của kẻ kia." : "");
    if (m.gap !== m.r) { m.gap = m.r; st.canh = { k: "thoai", ds: loiNoi(lines, m.r), bg: q.nen }; hang({ k: "mdVao" }); return st.canh; }
    st.canh = { k: "chon", bg: q.nen, ai: c.boss.ai === "kieptruoc" ? undefined : c.boss.ai, ten: G.nv(c.boss.ai) && G.nv(c.boss.ai).ten, txt, lua: [["Ra tay", "Chuẩn bị " + cb.length + "/6. " + db[0], "mdDanh"], ...(H.themTrum ? H.themTrum(m.r) : []), ["Lui lại chuẩn bị thêm", "Hắn sẽ còn ở đây" + (conHan() ? " chừng " + conHan() + " lượt" : ""), "thoi"]] };
    return st.canh;
  }
  G.mdDanh = function () { const m = L() && L().md; if (!m || m.b !== "trum") return G.tiep(); W.qua(0.5, 1); if (L().lyDo) return G.tiep(); canTran(); const o = dich(); return W.danh(o, "md", []); };
  W.sau.md = (d, c) => { const m = L().md; if (m.b !== "trum") return kq("Xong.", c); return layVat(0, c); };
  /* thua trận lớn lần đầu trong một quyển: thoát chết, và học được cách đánh của kẻ kia */
  const THOAT = [
    "Ngươi ném ra tất cả những gì ném được rồi lăn thẳng xuống vách. Bò ba dặm. Vẫn sống. Trong đầu cứ lặp đi lặp lại một điều: đòn thứ ba của hắn luôn tới từ bên trái.",
    "Chưởng cuối đáng lẽ lấy mạng ngươi, nhưng mặt đất dưới chân sụp trước. Ngươi rơi xuống sông ngầm, trôi suốt một đêm. Tới lúc bò lên bờ, ngươi đã nghĩ ra mình sai ở đâu.",
    "Hắn quay lưng bỏ đi, tưởng ngươi đã chết. Ngươi cũng tưởng thế. Nửa canh giờ sau, ngón tay ngươi động đậy trước.",
  ];
  G.thuaTrum = (d, g, c) => {
    const l = L(), m = l && (g.sau === "md" ? l.md : g.sau === "cd" ? l.cd : null); if (!m || typeof m !== "object" || (m.lan || 0) > 0 || l.r > 1) return null;
    W.thuaRoi[g.sau](d); l.mau = 0.35; l.thuong = 2;
    return kq(pick(THOAT), (c || []).concat([["Thoát chết, không mất mệnh hồn", 1], ["Bị thương hai lượt: công, máu −20%", 0], ["Đã nhìn ra cách đánh của " + d.ten + ", lần sau dễ thắng hơn", 1]]), { thua: 1 });
  };
  W.thuaRoi.md = W.chayRoi.md = () => { const m = L() && L().md; if (m) m.lan = (m.lan || 0) + 1; };

  /* thắng: đoạn xoay, mảnh trời, vật phải có, đất hoặc ghế */
  function capMach(n) {
    const l = L(), t = l.tgs && l.tgs[1]; if (!t || l.tg !== 1) return []; const o = [];
    const co = () => t.noi.filter((x) => x.cua === "ta" && ["linh", "khoang", "duoc"].includes(x.k)).length;
    const a = t.noi.filter((x) => ["khoang", "linh", "duoc"].includes(x.k) && x.cua !== "ta" && !x.mat).sort((x, y) => (x.id === l.md.noi ? -1 : 0) - (y.id === l.md.noi ? -1 : 0) || W.xa(x, t) - W.xa(y, t));
    while (co() < n && a.length) { const x = a.shift(); x.cua = "ta"; x.phe = null; x.an = 0; o.push([x.ten + " thành linh mạch của ngươi", 1]); }
    return o;
  }
  function capGhe(r) {
    const l = L(); if (!LG || l.tg !== 2) return []; const g = LG.LG(); if (!g.dung) { const c = G.vuong; try { const x = [l.t, l.xp]; l.t = 3; l.xp = 100; c(); l.t = x[0]; l.xp = x[1]; } catch (e) {} }
    if (!g.ghe[r]) return []; for (const k in g.ghe) g.ghe[k] = g.ghe[k].map((x) => (x === "ta" ? null : x));
    if (!g.ghe[r].includes("ta")) { const i = g.ghe[r].length - 1, p = W.ngId(g.ghe[r][i]); if (p) p.ghe = 0; g.ghe[r][i] = "ta"; }
    return [["Ngồi vào ghế " + (Array.isArray(D.R[r]) ? D.R[r][0] : D.R[r]), 1]];
  }
  H.xongHoa = (ds, ch) => layVat(0, ch || [], ds);
  function layVat(nm, c0, rieng) {
    const l = L(), m = l.md, q = cq(), c = ch(m.r), r = m.r, st = S(); m.vat = 1; m.xong[r] = "xong";
    const p = (c0 || []).slice();
    if (!nm) p.push(...G.ap("xp+60 lt+300 do:r1 danhvong+8" + (r > 0 && r < 9 ? " sach:r" : "")));
    if (q.can5) p.push(...capMach(r === 7 ? 2 : 1));
    if (q.ghe) p.push(...capGhe(q.ghe));
    if (q.vat && !q.can5 && !q.ghe) p.unshift(["Có được: " + q.vat[0], 1]);
    if (r === 1) G.than("huyentran", 10);
    let ds = r === 0 ? (nm ? q.thangNm : q.thang) : c.thang.concat(q.thangThem || []);
    if (r === 0 && q.goc[l.mo]) ds = ds.slice(0, -1).concat([["", q.goc[l.mo]]], ds.slice(-1));
    if (rieng) ds = rieng.concat(q.thangThem || []);
    const canhs = [{ k: "thoai", ds: loiNoi(ds, r), bg: q.nen }];
    if (q.kyuc) {
      canhs.push({ k: "thoai", ds: [["", "Ngươi cầm mảnh trời lên. Nó lạnh, rồi ấm dần, rồi lên tiếng ngay trong đầu ngươi."], ["", "\"" + q.kyuc + "\""]], bg: "troi" });
      const them = [6, 12, 15].includes(r) ? m.no : 0; if (them) { m.no = 0; }
      for (let i = 0; i < 1 + them; i++) if ((l.manh || 0) < V.MANH) { const h = st.hang.length; V.nhanManh(""); const x = st.hang.splice(h)[0]; if (i === them) p.push(...x.ch); }
      if (them) p.push([them + " mảnh từng bỏ lỡ cũng ở đây", 1]);
    }
    canhs.push({ k: "kq", txt: q.biet, ch: p, bg: q.nen, lon: 1 });
    G.ghi((r === 0 ? "Giành được Trúc Cơ Đan" : c.muc) + "."); l.su[l.su.length - 1][4] = 1;
    ghiKe(q.biet, 3); m.b = "xong"; m.noi = null; if (H.xongQ) canhs.push(...(H.xongQ(r) || []));
    /* thiếu chủ họ Cố chết ở quyển bảy, xác thành tro */
    const td = T() && T().ng.find((x) => x.cot === "cophong"); if (r === 6 && td) { td.cot = 0; td.chet = 1; const v = l.v19 && l.v19.td; if (v && v.id === td.id) v.chet = 1; }
    if (nm) { st.hang.push(...canhs); return null; }
    st.hang.unshift(...canhs.slice(1)); st.canh = canhs[0]; return st.canh;
  }

  /* ---------- cảnh giữa, dò tin ---------- */
  function canhGiua() {
    const m = L().md, q = cq(), c = ch(m.r), n = noi(m.noi), st = S(); if (n) n.th = 1;
    const ls = thay(c.giua.lines, tan() ? q.giuaTan : null);
    st.canh = { k: "thoai", ds: loiNoi(ls, m.r), bg: q.nen };
    hang({ k: "chon", truyen: 1, txt: "", bg: q.nen, ai: (ls[ls.length - 1] || [])[0] || undefined, lua: c.giua.lua.map((x, i) => [loiNoi([["linhnhi", x[0]]], 0)[0][1], H.thayTruoc ? H.thayTruoc(m.r, i, x[2]) : "", "mdGiua", [m.r, i]]) });
    return st.canh;
  }
  G.mdGiua = function (r, i) {
    const m = L() && L().md; if (!m || m.b !== "giua" || m.r !== r) return G.tiep();
    const x = ch(r).giua.lua[i]; W.qua(0.5, 1); (m.chon = m.chon || {})[r] = i; ghiKe(G.chu(x[0]).replace(/^"|"$/g, "") + ".", 0); toi("trum");
    const n = G.nv(ch(r).boss.ai);
    return kq(x[1], G.ap(x[2]).concat([["Tiếp theo: " + (n ? n.ten : "trận lớn"), 1]]), { bg: cq().nen });
  };
  const giaTin = () => Math.round(45 * gia()), quen = (ai) => (L().ql || {})[ai] || 0;
  function canhTin() {
    const m = L().md, q = cq(), n = noi(m.tin); if (!q.tin || m.cb.tin) return null; if (n) n.th = 1;
    const a = q.tin.ai, x = loiNoi([[a, q.tin.x]], m.r)[0][1];
    S().canh = { k: "chon", bg: n ? (C.LOAI[n.k] || [])[3] : "tamphu", ai: a, txt: x, lua: [
      ["Hỏi thẳng, trả công đàng hoàng", "Tốn " + so(giaTin()) + " linh thạch", "mdTin", ["tra"], L().lt < giaTin() ? 1 : 0],
      ["Ngồi xuống uống với nhau một chén", quen(a) >= 25 ? "Chỗ quen biết, không lấy tiền" : "Cần 25 hảo cảm, đang có " + quen(a), "mdTin", ["quen"], quen(a) >= 25 ? 0 : 1],
      ["Kể một chuyện của mình để đổi", "Cơ hội 65%", "mdTin", ["ke"]]] };
    return S().canh;
  }
  G.mdTin = function (c) {
    const l = L(), m = l && l.md, q = m && cq(); if (!m || !q.tin || m.cb.tin) return G.tiep(); const a = q.tin.ai, nh = loiNoi([[a, q.tin.nhuoc]], m.r)[0][1];
    if (c === "tra") l.lt -= giaTin(); W.qua(0.5, 1);
    if (c === "ke" && !may(65)) return kq("Chuyện của ngươi hay, người nghe cười tới sặc, nhưng cười xong lại quên mất ngươi hỏi gì. Hôm khác vậy.", [["Chưa hỏi được, thử lại sau", 0]].concat(G.ap("van+1")), { ai: a });
    G.than(a, c === "quen" ? 4 : 3); m.cb.tin = 1; ghiKe((G.nv(a) || {}).ten + " chỉ cho chỗ hở của " + (G.nv(ch(m.r).boss.ai) || {}).ten + ".", 0);
    return kq(nh, [["Biết chỗ hở, trận lớn dễ hơn", 1], [(G.nv(a) || {}).ten + " mến ngươi thêm", 1]], { ai: a });
  };

  /* ---------- làm việc của mạch ---------- */
  G.mdLam = function (k) {
    const m = khoi();
    if (k === "tin") return canhTin();
    if (m.b === "mo") return moQuyen();
    if (m.b === "giua") return canhGiua();
    if (m.b === "trum") return canhTrum();
    if (m.b === "kb" || m.b === "bien") return H.chen[m.b].lam();
    return null;
  };
  W.f.mdLam = (k) => G.mdLam(k);
  const tiep0 = G.tiep;
  G.tiep = function () {
    try { soat(1); } catch (e) { loi(e); }
    const c = tiep0.apply(this, arguments);
    if (S().canh && S().canh.k === "mdVao") { S().canh = null; const m = L().md; return m && m.b === "trum" ? canhTrum() : G.tiep(); }
    return S().canh === undefined ? c : S().canh;
  };
  const vt0 = W.viecTai;
  W.viecTai = function (n) {
    const r = vt0.apply(this, arguments), l = L(), t = T(); if (!l || !l.md || !n || !t || t.bc) return r; const m = l.md, q = cq();
    if (m.tin === n.id && !m.cb.tin && m.b !== "mo" && m.b !== "xong" && q.tin) r.A.unshift(["Hỏi " + (G.nv(q.tin.ai) || {}).ten + " về " + (G.nv(ch(m.r).boss.ai) || {}).ten, "Dò chỗ hở trước trận lớn", "mdLam", ["tin"], 0]);
    if (m.noi === n.id && (m.b === "kb" || m.b === "bien")) r.A.unshift([H.chen[m.b].ten(), H.chen[m.b].nho(), "mdLam", ["x"], 0]);
    if (m.noi === n.id && (m.b === "giua" || m.b === "trum")) r.A.unshift([m.b === "giua" ? tenGiua() : q.trum.t, "Quyển " + (m.r + 1) + ". " + (m.b === "trum" ? "Chuẩn bị " + demCb() + "/6, " + H.uoc()[0].toLowerCase() : tenQ(m.r)), "mdLam", ["x"], 0]);
    return r;
  };
  const tenGiua = () => { const q = cq(); return tan() && q.giua.tTan ? q.giua.tTan : q.giua.t; };

  /* ---------- đột phá mà thiếu vật ---------- */
  const thieu = () => { const l = L(), m = l && l.md, q = m && cqR(l.r); return !!(m && m.r === l.r && q.vat && !q.can5 && !q.ghe && !m.vat && !m.lieu); };
  H.thieu = thieu;
  const giaCho = () => Math.round((L().r < 2 ? 700 : 1100) * gia()), pLieu = () => kep(Math.round(40 - L().r * 1.4 + (L().nen || 0) * 3), 12, 60);
  const dp0 = G.dotPha;
  G.dotPha = function () {
    const l = L();
    try {
      soat(1);
      if (l && l.tgs && l.t === 3 && !G.vuong() && thieu() && !G.gm("luon")) {
        const q = cq(), g = giaCho(), v = H.viec();
        S().canh = { k: "chon", bg: "bequan", txt: "Tu vi đã đầy, cửa ải ngay trước mặt. Chỉ thiếu " + q.vat[0] + ". " + q.vat[1], lua: [
          ["Đi tìm cho được", v ? v.tx : "", "thoi"],
          ...(l.r < 10 ? [["Mua lại trên chợ đen", "Tốn " + so(g) + " linh thạch. Không ai hỏi hàng từ đâu ra", "mdMua", [], l.lt < g ? 1 : 0]] : []),
          ["Liều, độ kiếp tay không", "Cơ hội " + pLieu() + "%. Hỏng thì trọng thương, mất 60 tu vi", "mdLieu"]] };
        return S().canh;
      }
    } catch (e) { loi(e); }
    return dp0.apply(this, arguments);
  };
  G.mdMua = function () {
    const l = L(), g = giaCho(), q = cq(); if (l.lt < g || !thieu()) return null; l.lt -= g; l.md.vat = 1; ghiKe("Mua " + q.vat[0] + " trên chợ đen.", 0);
    return kq("Người bán che mặt, đẩy cái hộp qua rồi đi thẳng, không đếm tiền. Dưới đáy hộp có một vết máu chưa kịp lau.", [["Có được: " + q.vat[0], 1], ["Mất " + so(g) + " linh thạch", 0], ["Chuyện của quyển này vẫn còn đó", 1]], { bg: "tamphu" });
  };
  G.mdLieu = function () {
    const l = L(), q = cq(); if (!thieu()) return G.tiep(); W.qua(1, 1);
    if (rnd() * 100 < pLieu()) { l.md.lieu = 1; ghiKe("Liều qua cửa ải mà không có " + q.vat[0] + ".", 2); return dp0.call(G); }
    l.xp = Math.max(0, l.xp - 60); l.tat = Math.min(4, (l.tat || 0) + 1); l.mau = Math.min(l.mau, 0.3);
    return kq("Cửa ải rung một cái, rồi đá ngươi văng ngược trở ra. Trong đan điền có tiếng gì đó nứt. Lão già đi ngang nhìn ngươi nằm dưới đất, lắc đầu: \"Thiếu thứ ấy mà cũng dám.\"", [["Tu vi −60", 0], ["Kinh mạch tổn thương", 0]], { ok: false, bg: "bequan" });
  };

  /* ---------- việc đã làm thì có người tới tìm ---------- */
  function docSu() {
    const l = L(), m = l.md;
    for (const x of l.su) {
      if (x[4]) continue; x[4] = 1;
      for (const h of HQ) { const g = x[1].match(h.re); if (!g) continue; if (m.hq.some((y) => y.k === h.k) || l.luot - (m.hqL[h.k] === undefined ? -99 : m.hqL[h.k]) < 18 || m.hq.length >= 4) break; m.hq.push({ k: h.k, g: [...g].map((y) => y || ""), den: l.luot + ri(h.sau[0], h.sau[1]), nam: G.namTg ? G.namTg() : 0 }); break; }
    }
  }
  const nguoiHq = (h, g) => {
    const l = L(), t = T(); let p = null;
    if (h.nao === "lu") { p = t.ng.find((x) => x.ten === g[1] && !x.chet); if (!p) { const k = Object.keys(X.NV).find((z) => X.NV[z].ten === g[1]); return k ? { ten: g[1], ai: k } : null; } }
    else if (h.nao === "nguoi") p = t.ng.filter((x) => !x.chet && !x.q && !x.cot && (x.tu || 20) >= 18 && x.ten !== g[1] && Math.abs(x.lv - G.lv()) <= 8 && !l.lu.includes(x.id)).sort(() => rnd() - 0.5)[0] || W.taoNg({ o: (W.noiDay() || t.noi[0]).id, lv: Math.max(0, G.lv() - 1) });
    return p ? { ten: p.ten, ai: "ng:" + p.id, id: p.id } : { ten: "", ai: h.nao === "than" && h.k === "sinh" ? "huyentran" : "" };
  };
  function noHq() {
    const l = L(), m = l.md, t = T(); if (!m.hq.length || t.bc || S().canh || S().hang.length || (l.nm && !l.nm.xong)) return;
    const x = m.hq.find((y) => y.den <= l.luot); if (!x) return; m.hq = m.hq.filter((y) => y !== x); m.hqL[x.k] = l.luot;
    const h = HQ.find((y) => y.k === x.k), p = nguoiHq(h, x.g); if (!p) return;
    const c = { k: "chon", bg: h.bg, vi: "Vì năm " + x.nam + " " + h.vi(x.g), txt: h.x(x.g, p), lua: h.l.map((y, i) => [y[0], y[1], "mdHq", [x.k, i, p.ten, p.ai || "", p.id || ""]]), lon: 1, _x: 1 };
    if (h.nao === "ong") { c.anh = "lm132"; c.ten = "Ông già đầu mỏ"; } else if (h.k === "lap") { c.anh = "tre_be"; c.ten = "Đứa bé ngủ gục"; } else if (h.k === "dode") { const d = (l.de || []).find((y) => y.ten === x.g[1] && !y.chet); if (!d) return; c.ai = "de:" + d.id; } else if (p.ai) c.ai = p.ai;
    ghiKe("Vì " + h.vi(x.g) + ", " + (p.ten && h.nao !== "lu" ? p.ten + " tìm tới" : "có chuyện tìm tới") + ".", 4);
    hang(c);
  }
  G.mdHq = function (k, i, ten, ai, id) {
    const h = HQ.find((y) => y.k === k), y = h && h.l[i]; if (!y) return G.tiep(); const l = L(), m = l.md, c = G.ap(y[3]);
    if (y[5]) for (const z in y[5]) if (NQ.TRUC[z]) NQ.tc(z, y[5][z]);
    if (y[4] && m.b !== "xong") { if (m.cb[y[4]]) c.push(...G.ap("xp+25")); else { m.cb[y[4]] = y[4] === "ban" && ten ? ten : 1; c.push([{ tin: "Biết chỗ hở của kẻ địch sắp tới", ban: (ten || "Có người") + " sẽ đứng cạnh ngươi trận tới", the: "Trận tới có người chống lưng", dan: "Thuốc cho trận tới đã đủ" }[y[4]], 1]); } }
    else if (y[4]) c.push(...G.ap("xp+30"));
    if (id && y[4]) { const p = W.ngId(id); if (p) { W.themQh(p, 12); c.push([p.ten + " mến ngươi thêm", 1]); } }
    const o = { vi: "" }; if (ai) o.ai = ai; return kq(y[2].split("{p}").join(ten || "người ấy"), c, o);
  };
  const luot0 = G.luot;
  G.luot = function () {
    const r = luot0.apply(this, arguments);
    try { const l = L(); if (l && l.tgs && !l.lyDo) { soat(); docSu(); noHq(); } } catch (e) { loi(e); }
    return r;
  };
  /* chuyện dài nào thuộc về một quyển thì để quyển ấy mở, không tự nhảy ra */
  if (CDH) {
    CDH.mo0 = CDH.mo; const cua = {}; Q.forEach((q, i) => { if (q.cd) cua[q.cd] = i; });
    CDH.mo = function (ep) { const l = L(); if (!ep && l && l.md) { const k = Object.keys(CDH.A).find(CDH.duoc); if (k && cua[k] === l.r) return null; if (l.md.b !== "xong") return null; } return CDH.mo0(ep); };
  }

  /* ---------- thư của người cũ: mỗi người một giọng, không ai gửi hai lần cùng một lá ---------- */
  const THU = {
    lacbang: [["\"Còn sống không? Sống thì trả lời.\" Phía dưới có một dòng bị gạch đi, soi lên đèn vẫn đọc được: ăn uống cho tử tế.", "xp+15"], ["Trong thư chỉ có một lá bùa bình an, thêu hơi lệch. Người như nàng mà thêu thì chắc đã đâm vào tay vài lần.", "van+2"], ["\"{K} không dễ đối phó. Ta gửi thuốc. Đừng dùng tới.\"", "dan:hoixuan dan:hoixuan"], ["\"Hôm nay luyện kiếm, đánh trượt một chiêu. Tại nghĩ chuyện khác. Không liên quan tới ngươi.\"", "xp+15"]],
    linhnhi: [["Thư dài ba trang, kể chuyện con mèo. Tới cuối mới dặn: \"Muội gửi kèm ít đồ, con mèo ngồi lên nên hơi nhăn.\"", "dan:hoixuan"], ["\"Huynh ơi, muội học được chữ mới, chữ nhớ. Khó viết ghê.\" Chữ ấy chép đầy một trang.", "van+2"], ["\"Muội nghe người ta nói về {K}. Muội không sợ đâu. Muội chỉ muốn hỏi huynh có sợ không.\"", "xp+20"], ["Trong phong bì có một cái lông gà nướng cháy. Không có chữ nào. Chắc là khoe.", "hoi+20"]],
    uyennhi: [["\"Viên này mới luyện, chưa thử. Ngươi thử giùm, sống thì viết thư cho ta.\"", "dan:tukhi"], ["\"Lò thứ ba trăm lẻ hai nổ rồi. Mái nhà cũng đi luôn. Ngắm sao rất rõ.\"", "van+1"], ["\"Nghe nói ngươi sắp đánh {K}. Ta bỏ vào đây ba viên, viên nào đắng nhất thì tốt nhất.\"", "dan:hoixuan dan:hoixuan dan:hoixuan"]],
    hongloan: [["Thư thơm nức. \"Tiểu lang quân, tỷ tỷ vừa giết một kẻ nói xấu ngươi. Không cần cảm ơn.\"", "acdanh+2 xp+20"], ["\"{K} hả? Để dành cho ta cái đầu.\" Bên dưới in một dấu son.", "xp+20"], ["\"Đêm nay trăng đẹp. Tiếc là ta đang bị truy sát.\"", "van+2"]],
    khuynhthanh: [["\"Ta chỉ tiện tay viết thôi.\" Nét chữ rất đẹp. Đẹp tới mức chắc phải là bản chép lại lần thứ mười.", "van+1"], ["\"Hôm nay có người hỏi ta có hối hận không. Ta bảo không. Ta nói dối.\"", "xp+20"], ["\"Ta biết vài chuyện về {K}. Khi nào ngươi rảnh, ta kể.\" Kèm một tờ bản đồ vẽ tay.", "xp+15 van+1"]],
    huyentran: [["Trong phong bì là một chiếc lá khô. Ngươi nhìn nó cả buổi chiều, tới lúc mặt trời lặn thì hiểu ra một chút.", "xp+40"], ["\"Sân vẫn chưa sạch.\"", "xp+20"], ["\"Đánh {K} thì đánh. Nhớ thở.\"", "xp+20 van+1"]],
    kimbat: [["\"Huynh đệ, ta vừa mở sòng cược trận của ngươi với {K}. Ta đặt ngươi. Đừng làm ta phá sản.\"", "lt+80"], ["Hoá đơn. Không ghi mua gì, chỉ ghi: đã trả đủ. Kèm một nắm linh thạch thối lại.", "lt+60"], ["\"Tin này tặng: đừng mua đồ của ta tháng này. Hàng lỗi.\"", "van+2"]],
    thietmac: [["\"Ăn cơm chưa?\" Hết thư.", "hoi+30"], ["\"Ta vừa lên một tầng. Chậm hơn ngươi. Nhưng lên rồi.\"", "xp+20"], ["\"{K} mạnh. Chờ ta. Không chờ được thì cứ đánh, ta tới sau.\"", "xp+15 van+1"]],
    nguong: [["Thư ướt, còn mùi cá. \"Hôm nay câu được cái giày. Của ngươi à?\"", "van+3"], ["Một tờ giấy trắng. Hơ lên lửa thì hiện ra bốn chữ: hôm nay không cá.", "xp+15"]],
  };
  G.thuTu = function () {
    const l = L(); if (!l || !l.md) return false; const m = l.md, da = (m.thu = m.thu || {}), bo = m.b === "trum" || m.b === "giua" ? bossTen(m.r) : "", kho = [];
    for (const k in THU) if ((l.ql[k] || 0) >= 20) THU[k].forEach((x, i) => { if (!(da[k] || []).includes(i) && (bo || !x[0].includes("{K}")) && !(bo && x[0].includes("{K}") && bo === (X.NV[k] || {}).ten)) kho.push([k, i, x, x[0].includes("{K}") ? 3 : 1]); });
    if (!kho.length || (m.thuL && l.luot - m.thuL < 8)) return false; let s = rnd() * kho.reduce((a, x) => a + x[3], 0), c = kho[0]; for (const x of kho) if ((s -= x[3]) <= 0) { c = x; break; }
    (da[c[0]] = da[c[0]] || []).push(c[1]); m.thuL = l.luot;
    hang({ k: "kq", txt: "Thư của " + X.NV[c[0]].ten + ". " + loiNoi([[c[0], c[2][0]]], 0)[0][1].split("{K}").join(bo), ch: G.ap(c[2][1]), ai: c[0], bg: "nhacu" }); return true;
  };

  /* ---------- người trong mạch không chết vặt ---------- */
  const ch0 = W.chetNg;
  W.chetNg = function (p) {
    if (p && !p.chet && (p.cot || p.q)) { p.nho = p.nho || []; W.tin(p.ten + " trọng thương, được người ta khiêng đi trong đêm. Mấy tháng sau đã thấy ngồi dậy cãi nhau với đại phu.", 1); return; }
    return ch0.apply(this, arguments);
  };
  /* thiếu chủ họ Cố chính là kẻ đuổi theo sau lưng ngươi cả đời */
  H.nhapVai = function () {
    const l = L(), t = T(); if (!t || t.g !== 0 || (l.v19 && l.v19.td)) return; const n = t.noi.find((x) => x.k === "gia") || t.noi.find((x) => x.k === "thanh"); if (!n) return;
    const p = W.taoNg({ o: n.id, phe: n.phe, gt: "m", tam: "ngao", lv: G.lv() + 3 }), v = X.NV.cophong; Object.assign(p, { ten: v.ten, anh: v.anh, dm: v.dm, cot: "cophong", tu: Math.round(l.tuoi) + 1, hinh: 1, tucdich: 1, qh: -15 });
    (l.v19 = l.v19 || {}).td = { id: p.id, han: 30, gap: 1, nam: Math.floor(l.tuoi), lech: 1, thang: 0, thua: 0, tam: "ngao" };
  };

  /* ---------- việc tiếp theo ---------- */
  const bossTen = (r) => (cqR(r).trum && ch(r).boss ? (G.nv(ch(r).boss.ai) || {}).ten : "");
  /* thân thể chưa chịu nổi thiên kiếp: chỉ đúng việc còn thiếu, hết việc thì đi dầm mưa sét */
  const thieuKiep = (k, o) => {
    const l = L(), t = T(), day = W.noiDay(), nh = l.nha && l.nhaG === t.g && noi(l.nha);
    /* kiếm mãi không ra đan, không ai chịu hộ pháp thì vẫn còn đường khác */
    const m = l.md; if (m.tkR !== l.r) { m.tkR = l.r; m.tkL = l.luot; } const lau = l.luot - m.tkL;
    if (!l.dan.phacanh && lau < 8) return o("Thiên kiếp sắp tới: kiếm một viên Độ Kiếp Đan", "moTo|che", 1);
    if (!k.ds[1][1] && lau < 14) return o("Thiên kiếp sắp tới: tìm một người hộ pháp", "moTo|nguoi", 1);
    if (nh && day !== nh && (nh.lk || 0) + (nh.dp || 0) >= 2) return o("Thiên kiếp sắp tới: về động phủ của ngươi", "dichM|n:" + nh.id, 1);
    if (!nh && W.lk() < 3) { const g = t.noi.filter((x) => x.th && !x.mat && !x.an && (x.lk || 0) + (x.dp || 0) >= 3).sort((a, b) => Math.hypot(a.x - t.x, a.y - t.y) - Math.hypot(b.x - t.x, b.y - t.y))[0]; if (g) return o("Thiên kiếp sắp tới: tới " + g.ten + ", linh khí ở đó dày", "dichM|n:" + g.id, 1); }
    return o("Thân thể chưa chịu nổi thiên kiếp: lên núi dầm mưa sét", "viecm|mdRen", 1);
  };
  /* trả về {nho, tx, a, nong}: một dòng nhỏ, một dòng to, bấm thì làm gì */
  H.viec = function () {
    const l = L(), t = T(); if (!l || !t || !l.tgs || t.bc) return null; soat(1); const m = khoi(), q = cq(), r = m.r, nho = "Quyển " + (r + 1) + " · " + tenQ(r), n = W.noiDay(), o = (tx, a, nong) => ({ nho, tx, a, nong: nong ? 1 : 0 });
    if (m.b === "mo") return o("Mở quyển mới", "mach|mo", 1);
    const nm = G.nmViec && G.nmViec(); if (nm) { const c = n && n.id === nm.noi; return { nho: nho + ", " + nm.i + "/" + nm.n, tx: c ? nm.ten : "Về " + tenNoi(nm.noi) + ": " + nm.ten, a: c ? "viecm|nm" : "dichM|n:" + nm.noi, nong: 0 }; }
    if (r >= 19) return G.viecChuong() ? o("Quyết định sau cùng", "lamChuong", 1) : o("Tu tới đại viên mãn, đầy tu vi", "moTo|mach");
    const day = l.t >= 3 && l.xp >= 100, vg = G.vuong();
    if (day && vg === "" && !thieu()) { const k = H.kiep(); return k && k.con <= 0 ? thieuKiep(k, o) : o("Đủ cả rồi. Độ kiếp lên " + D.R[r + 1], "dotPha", 1); }
    if (m.b === "cd") { const v = G.cdViec && G.cdViec(); if (v) { const c = n && n.id === v.noi; return o(c ? v.ten : "Tới " + tenNoi(v.noi) + ": " + v.ten, c ? "viecm|cd" : "dichM|n:" + v.noi, c); } }
    if (m.b === "kb" || m.b === "bien") { const c = n && n.id === m.noi, t1 = H.chen[m.b].ten(); return { nho: m.b === "kb" ? nho + " · " + H.chen.kb.nho() : nho, tx: c ? t1 : "Tới " + tenNoi(m.noi) + ": " + t1, a: c ? "viecm|mdLam|x" : "dichM|n:" + m.noi, nong: c ? 1 : 0 }; }
    if (m.b === "giua") { const c = n && n.id === m.noi; return o(c ? tenGiua() : "Tới " + tenNoi(m.noi) + ": " + tenGiua(), c ? "viecm|mdLam|x" : "dichM|n:" + m.noi, c); }
    if (m.b === "trum") {
      const c = n && n.id === m.noi, x = demCb(), h = conHan(), db = H.uoc()[1];
      if (c) return o(q.trum.t + (x < 6 ? ", chuẩn bị " + x + "/6" : ""), "viecm|mdLam|x", 1);
      const hn = h !== null ? ". Còn " + h + " lượt" : "", ht = h !== null && h <= 5;
      if (db < 4 && q.tin && !m.cb.tin && noi(m.tin)) { const g = n && n.id === m.tin, a = (G.nv(q.tin.ai) || {}).ten; return o((g ? "Hỏi " + a : "Tới " + tenNoi(m.tin) + " hỏi " + a) + " về " + bossTen(r) + hn, g ? "mach|tin" : "dichM|n:" + m.tin, ht); }
      if (l.t < 2 && db < 3) return o("Tu tới " + D.T[2] + " rồi đánh " + bossTen(r) + ". Đã chuẩn bị " + x + "/6", "moTo|mach");
      if (db < 2 && x < 5 && (m.lan || 0) < 2 && !ht && (!m.tl || l.luot - m.tl < 26)) return o("Chuẩn bị thêm rồi đánh " + bossTen(r) + ": " + x + "/6" + hn, "moTo|mach", ht);
      return o("Tới " + tenNoi(m.noi) + ", đánh " + bossTen(r) + hn, "dichM|n:" + m.noi, ht);
    }
    if (day && vg) return o(vg, LG && LG.muc() ? "moTo|" + LG.muc()[2] : "moTo|mach", 1);
    const v = CDH && G.cdViec && G.cdViec(); if (v) { const c = n && n.id === v.noi; return { nho: v.chuyen + ", hồi " + v.i + "/" + v.n, tx: c ? v.ten : "Tới " + tenNoi(v.noi) + ": " + v.ten, a: c ? "viecm|cd" : "dichM|n:" + v.noi, nong: 0 }; }
    return o((q.vat && !q.can5 && !q.ghe ? "Đã có " + q.vat[0] + ". " : "Chuyện đã xong. ") + "Tu tới " + D.T[3] + " rồi độ kiếp", "moTo|mach");
  };
  /* đường tu dài hơn thọ nguyên thì phải biết trước: chỉ chỗ linh khí dày hơn, và nhắc năm tháng còn lại */
  const viec0 = H.viec;
  H.viec = function () {
    const v = viec0.apply(this, arguments), l = L(), t = T(); if (!v || l.xp >= 100 || t.bc || !/[Tt]u tới/.test(v.tx)) return v;
    const max = G.thoMax(), con = max - l.tuoi; if (max > 1e11) return v; const q = W.tinhBq(1); if (con < max * 0.3) v.nho += " · thọ còn " + so(Math.max(0, Math.round(con))) + " năm";
    if (q.nam < con * 0.22) return v;
    const lk = (n) => Math.min(6, (n.lk || 0) + (n.dp || 0)), day = W.noiDay(), c0 = W.lk(), g = t.noi.filter((n) => n.th && !n.mat && !n.an && n !== day && lk(n) > c0 && W.muc(n.lv || 0) <= 1 && !["sao", "ma", "cam", "mo", "di"].includes(n.k)).sort((a, b) => lk(b) - lk(a) || Math.hypot(a.x - t.x, a.y - t.y) - Math.hypot(b.x - t.x, b.y - t.y))[0];
    if (g) { v.tx = "Ngồi đây tu thì không đủ thọ. Tới " + g.ten + ", linh khí dày hơn"; v.a = "dichM|n:" + g.id; v.nong = 0; }
    return v;
  };
  /* đang có việc của mạch chờ làm thì chuyện vặt thưa bớt */
  H.ban = () => { const m = L() && L().md; return !!(m && ["cd", "kb", "bien", "giua", "trum"].includes(m.b)); };
  H.dangNoi = () => { const l = L(), m = l && l.md; if (!m) return []; const a = [], v = m.b === "cd" && G.cdViec && G.cdViec(), k = G.nmViec && G.nmViec(); if (k) a.push([k.noi, 1]); if (v) a.push([v.noi, 1]); if (m.noi && ["kb", "bien", "giua", "trum"].includes(m.b)) a.push([m.noi, 1]); if (m.tin && !m.cb.tin && m.b !== "xong" && m.b !== "mo" && !k) a.push([m.tin, 0]); return a; };
  /* xem trước thiên kiếp: gồng hết các đạo lôi ở thế an toàn thì còn bao nhiêu máu, và những gì đang giúp */
  H.kiep = function () {
    const l = L(), t = T(); if (!l || !t || t.bc || l.t < 2) return null; const n = 3 + Math.min(6, Math.floor(l.r / 2)), nh = l.nha && l.nhaG === t.g && noi(l.nha), day = W.noiDay();
    const co = (o) => { const c = Object.assign({ i: 0, n, mau: 100, dan: !!l.dan.phacanh, ho: Object.keys(l.ql).some((k) => l.ql[k] >= 40) }, o); let s = 0; for (let i = 0; i < n; i++) { c.i = i; s += G.satLoi(c) * 0.45; } return Math.round(100 - s - 8); };
    return { con: co(), n, ds: [["Một viên Độ Kiếp Đan", !!l.dan.phacanh, ["moTo|che", "Luyện chế"]], ["Có người hộ pháp", Object.keys(l.ql).some((k) => l.ql[k] >= 40), ["moTo|nguoi", "Nhân mạch"]], ["Ngồi trong động phủ của mình", !!(nh && day === nh), nh ? ["dichM|n:" + nh.id, "Về động phủ"] : null], ["Linh khí từ mức " + W.LK[3].toLowerCase() + " trở lên", W.lk() >= 3, null], ["Kinh mạch lành lặn", !l.tat, null]] };
  };
  W.f.mdRen = G.mdRen = function () {
    const l = L(); if (!H.kiep()) return G.tiep(); W.qua(4, 1); if (l.lyDo) return G.tiep(); l.vv.loikiep = Math.min(65, (l.vv.loikiep || 0) + 7); l.mau = Math.min(l.mau, 0.6); if (l.tat && rnd() < 0.5) l.tat--;
    const k = H.kiep(), x = pick(["Ngươi trèo lên đỉnh núi trơ đá, cởi áo, ngồi chờ. Sét tháng ba nhỏ, chỉ bằng ngón tay, đánh vào vai nghe như ai gõ cửa. Tới sáng, vai đen thui mà người thì nhẹ hẳn.", "Có một lão tiều phu cũng lên đây hứng sét, bảo là chữa đau lưng. Hai người ngồi cạnh nhau, tóc cùng dựng ngược, chẳng ai cười ai.", "Lần này ngươi không né nữa. Lôi đi từ đỉnh đầu xuống gót chân, đi hết một vòng rồi chui xuống đất. Nó cũng chỉ muốn tìm đường về nhà."]);
    return kq(x, [["Thiên lôi yếu đi 7%", 1], [k && k.con > 0 ? "Đã chịu nổi thiên kiếp" : "Vẫn chưa đủ, dầm thêm một trận", k && k.con > 0 ? 1 : 0]], { bg: "nui" });
  };
  H.loiNoi = loiNoi; H.bossTen = bossTen; H.tan = tan; H.ch = ch; H.vua = vua; H.tenNoi = tenNoi; H.HQ = HQ;
  H.conHan = conHan; H.demCb = demCb; H.cq = cq; H.khoi = khoi; H.giaCho = giaCho; H.Q = Q;
  if (typeof module !== "undefined") module.exports = H;
})(typeof window !== "undefined" ? window : globalThis);
