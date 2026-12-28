/* Thiên Khuyết: mỗi giới một luật.
   Linh Giới: linh khí có chủ. Muốn lên cảnh lớn phải đang giữ linh mạch, giữ được thì mới lên được.
   Tiên Giới: mỗi bậc tiên chỉ có chừng ấy ghế. Ghế đầy thì phải có người đứng dậy. */
(function (root) {
  const G = root.TKG || require("./engine.js"),
    W = root.TKW || require("./gioi.js"),
    D = root.TKD || require("./data.js");
  const Q = root.TKNQ || require("./nhanqua.js");
  const H = {};
  const S = () => G.state(),
    L = () => S().L,
    T = () => W.T && W.T(),
    ri = G.ri,
    pick = G.pick,
    may = (p) => G.rnd() * 100 < p,
    kep = (x, a, b) => Math.max(a, Math.min(b, x)),
    so = G.so,
    gia = () => G.giaTri(),
    lvTa = () => L().r * 4 + L().t,
    kq = (...a) => G.kq(...a),
    f = W.f,
    hang = (c) => S().hang.push(c),
    tin = (t, ch) => (root.TKNP ? root.TKNP.ghi(t, ch || []) : W.tin(t, 1)),
    luon = () => S().opt.god && S().opt.god.bat && S().opt.god.luon,
    LG = () => (L().lg = L().lg || { muon: [], giu: {}, ghe: {} }),
    tgg = (g) => L().tgs && L().tgs[g];
  H.LG = LG;

  /* ================= LINH GIỚI: linh mạch ================= */
  const MACH = ["linh", "khoang", "duoc"],
    CANM = { 5: 1, 6: 1, 7: 2 };
  const machTa = () => (tgg(1) ? tgg(1).noi.filter((n) => n.cua === "ta" && MACH.includes(n.k)) : []);
  const machMuon = () => LG().muon.filter((m) => m.g === 1 && m.han > L().luot);
  const demMach = () => machTa().length + machMuon().length;
  H.canMach = () => {
    const l = L();
    return !!l && CANM[l.r] && l.tg === 1 && demMach() < CANM[l.r];
  };
  /* ================= TIÊN GIỚI: ghế tiên ================= */
  const GHE = { 11: 5, 12: 4, 13: 3, 14: 2, 15: 1 };
  function dungGhe() {
    const t = tgg(2),
      lg = LG();
    if (!t || lg.dung) return;
    const dung = new Set();
    for (const r of [15, 14, 13, 12, 11]) {
      lg.ghe[r] = [];
      for (let i = 0; i < GHE[r]; i++) {
        let p = t.ng.filter((q) => !q.chet && !q.q && !dung.has(q.id) && !L().lu.includes(q.id) && !q.ktr).sort((a, b) => Math.abs(a.lv - r * 4) - Math.abs(b.lv - r * 4))[0];
        if (!p || dung.size > 11) {
          const n = pick(t.noi.filter((q) => !q.mat && ["tong", "mon", "an", "kinh", "thanh"].includes(q.k))) || t.noi[0];
          p = W.taoNg({ o: n.id, phe: n.phe, lv: r * 4 });
        }
        p.lv = kep(r * 4 + ri(0, 2), 0, 79);
        p.ghe = r;
        dung.add(p.id);
        lg.ghe[r].push(p.id);
      }
    }
    const k = t.ng.find((q) => q.ktr && !q.chet);
    if (k) {
      k.ghe = 12;
      lg.ghe[12][0] = k.id;
    }
    /* túc địch bao giờ cũng ngồi trước ngươi một bậc */
    const v9 = L().v19 && L().v19.td,
      td = v9 && !v9.chet && !v9.ban && t.ng.find((q) => q.id === v9.id && !q.chet),
      rt = kep(L().r + 1, 11, 15);
    if (td && !td.ghe) {
      td.ghe = rt;
      lg.ghe[rt][lg.ghe[rt].length - 1] = td.id;
    }
    lg.dung = 1;
  }
  const tenBac = (r) => D.R[r] ? (Array.isArray(D.R[r]) ? D.R[r][0] : D.R[r]) : "bậc trên";
  const cuaTa = (r) => LG().ghe[r] && LG().ghe[r].includes("ta");
  const gheMuon = (r) => LG().muon.some((m) => m.ghe === r && m.han > L().luot);
  const canGhe = () => {
    const l = L();
    return l && l.tg === 2 && GHE[l.r + 1] && !cuaTa(l.r + 1) && !gheMuon(l.r + 1) ? l.r + 1 : 0;
  };
  H.canGhe = canGhe;

  /* ---------- cửa ải khi đột phá ---------- */
  const vuong0 = G.vuong;
  G.vuong = function () {
    const r = vuong0.apply(this, arguments),
      l = L();
    if (r || !l || l.t < 3 || !l.tgs || luon()) return r;
    if (CANM[l.r] && l.tgs[1] && l.tg === 1 && demMach() < CANM[l.r]) return "Cần giữ " + CANM[l.r] + " linh mạch, đang có " + demMach();
    if (l.tg === 2) {
      dungGhe();
      if (canGhe()) return "Ghế " + tenBac(l.r + 1) + " đã đầy, phải giành một ghế";
    }
    return r;
  };
  H.muc = () => {
    const l = L();
    if (!l || !l.tgs || l.t < 3 || l.xp < 70 || luon()) return null;
    if (H.canMach()) return ["Linh mạch", "Còn thiếu " + (CANM[l.r] - demMach()) + " linh mạch để đột phá", "linhmach"];
    if (l.tg === 2 && canGhe()) return ["Ghế tiên", "Giành một ghế " + tenBac(l.r + 1), "ghetien"];
    return null;
  };

  /* ---------- mượn linh mạch, đóng quân ---------- */
  const pheMuon = () => (T() ? T().phe.filter((q) => q.qh >= 30 && q.luc > 0 && !machMuon().some((m) => m.phe === q.id)) : []);
  G.lgMuon = (id) => {
    const l = L(),
      q = W.pheId(id),
      g = Math.round(260 * gia());
    if (!q || q.qh < 30 || l.lt < g) return null;
    l.lt -= g;
    q.qh = kep(q.qh - 8, -100, 100);
    LG().muon.push({ g: 1, phe: id, ten: q.ten, han: l.luot + 24 });
    return kq(q.ten + " chỉ cho ngươi một hang phía sau núi, linh khí đặc tới mức thở vào là ho. \"Hai mươi bốn lượt. Trễ một ngày thì tính lãi.\"", [["Mượn được một linh mạch, hạn 24 lượt", 1], ["Mất " + so(g) + " linh thạch, " + q.ten + " −8", 0]]);
  };
  const coTheGiu = () => {
    const l = L(),
      da = Object.values(LG().giu),
      a = [];
    (l.con || []).forEach((c, i) => !c.chet && (c.tuoi === undefined || c.tuoi >= 18) && a.push(["c" + (c.id || i), c.ten, 26]));
    (l.de || []).forEach((d) => !d.chet && !d.nv && d.tuoi >= 18 && a.push([d.id, d.ten, 14 + Math.round((d.trung || 50) / 6)]));
    return a.filter((x) => !da.includes(x[0]));
  };
  G.lgGiu = (n) => {
    const a = coTheGiu().sort((x, y) => y[2] - x[2])[0],
      m = W.noiId(+n, tgg(1)) || W.noiId(n, tgg(1));
    if (!a || !m) return null;
    LG().giu[m.id] = a[0];
    return a[1] + " mang chăn gối ra " + m.ten + " ở.";
  };
  const sucGiu = (n) => {
    const l = L(),
      id = LG().giu[n.id];
    let s = 24 + (l.tm ? l.tm.dt * 0.4 + ((l.tm.ct || {}).vo || 0) * 5 : 0);
    if (id) s += 14 + (/^c/.test(id) ? 14 : 10);
    return kep(Math.round(s), 15, 92);
  };
  const datCu = W.dat_;
  /* linh mạch ở Linh Giới có kẻ tranh theo nhịp riêng, nên phần cướp đất ngẫu nhiên cũ bỏ qua chúng */
  let trongNam = 0;
  const nam0 = W.motNam;
  W.motNam = function () {
    trongNam++;
    try {
      return nam0.apply(this, arguments);
    } finally {
      trongNam--;
    }
  };
  const boQuaMach = (a) => (L().tg === 1 ? a.filter((n) => !MACH.includes(n.k)) : a);
  W.dat_ = function () {
    const a = datCu.apply(this, arguments);
    return trongNam && H._loc ? boQuaMach(a) : a;
  };
  const day0 = W.canhGiu;
  W.canhGiu = function (n) {
    const c = day0.apply(this, arguments);
    c.lon = 1;
    return c;
  };
  const tranhMach = () => {
    const l = L(),
      lg = LG(),
      a = machTa();
    if (!a.length || l.tg !== 1 || l.luot < (lg.danhL || 0)) return;
    lg.danhL = l.luot + ri(7, 10);
    const n = pick(a),
      s = sucGiu(n),
      ph = T().phe.filter((q) => q.qh < 25 && q.luc > 15)[0];
    if (may(s)) return tin((ph ? "Người của " + ph.ten : "Một toán tán tu") + " tới tranh " + n.ten + ". Người của ngươi giữ được.", []);
    hang(Object.assign(W.canhGiu(n, ph), { tn: 1, lon: 1 }));
  };

  /* ---------- ghế: thách, xin nhường, mượn ---------- */
  const chuGhe = (r, i) => {
    const id = LG().ghe[r] && LG().ghe[r][i];
    return id && id !== "ta" ? (tgg(2).ng.find((p) => p.id === id && !p.chet) || null) : null;
  };
  const ngoi = (r, i) => {
    const lg = LG();
    for (const k in lg.ghe) lg.ghe[k] = lg.ghe[k].map((x) => (x === "ta" && +k !== r ? null : x));
    lg.ghe[r][i] = "ta";
    lg.giuL = L().luot + ri(13, 17);
    G.ghi("Ngồi ghế " + tenBac(r) + " thứ " + (i + 1) + ".");
  };
  G.gheLay = (r, i) => {
    r = +r;
    i = +i;
    if (chuGhe(r, i) || cuaTa(r)) return null;
    ngoi(r, i);
    return kq("Ghế đá lạnh. Trên tay vịn có vết mòn của người ngồi trước. Ngươi đặt tay vào đúng vết ấy, vừa khít.", [["Có ghế " + tenBac(r), 1]]);
  };
  G.gheThach = (r, i) => {
    const p = chuGhe(+r, +i);
    if (!p) return null;
    return moThach(p, +r, +i);
  };
  const moThach = (p, r, i) =>
    root.TKTL.mo({ ten: p.ten, anh: p.anh, bienId: p.id, lv: kep(lvTa() + 1, 0, 79), kho: 0.74 + (r - 11) * 0.02, loai: "nguoi", trum: 1 }, "gheXong", [r, i, p.id], { txt: p.ten + " đứng dậy khỏi ghế " + tenBac(r) + ", chậm rãi, như người đứng lên tiễn khách. \"Ghế này ta ngồi ba nghìn năm. Còn ấm đấy.\"", lui: ["Cáo từ", "gheLui"], bg: "vankiem" });
  G.gheLui = () => kq("\"Lúc nào muốn thì lại tới.\" Người ta ngồi xuống, còn chỉnh lại nếp áo.", []);
  W.sau.gheXong = (d, ch, r, i, id) => {
    const p = tgg(2).ng.find((q) => q.id === id);
    ngoi(r, i);
    if (p) {
      p.ghe = 0;
      p.lv = Math.max(36, p.lv - 3);
      W.themQh(p, -30);
    }
    return kq(d.ten + " nhặt thanh kiếm gãy lên, nhìn ghế một lần, rồi nhìn ngươi. \"Ngồi thẳng lưng vào. Phía dưới có người nhìn lên đấy.\"", ch.concat([["Có ghế " + tenBac(r), 1]], W.ap("danhvong+15")));
  };
  G.gheXin = (r, i) => {
    r = +r;
    i = +i;
    const p = chuGhe(r, i);
    if (!p || W.qh(p) < 70) return null;
    ngoi(r, i);
    p.ghe = 0;
    p.nghia = 1;
    return kq(p.ten + " cười, đứng dậy phủi ghế cho ngươi. \"Ta mỏi lưng lâu rồi. Chỉ chờ có người đáng để đưa.\"", [["Được nhường ghế " + tenBac(r), 1]]);
  };
  G.gheMuon = (r) => {
    const l = L(),
      g = Math.round(520 * gia());
    r = +r;
    if (l.lt < g || LG().muon.some((m) => m.ghe === r && m.han > l.luot)) return null;
    l.lt -= g;
    LG().muon.push({ ghe: r, han: l.luot + 30 });
    LG().no = (LG().no || 0) + 1;
    return kq("Người giữ sổ tiên tịch viết tên ngươi bằng mực nhạt. \"Ghế khách. Ba mươi lượt. Hết hạn mà chưa lên thì ta xoá.\"", [["Mượn ghế " + tenBac(r) + ", hạn 30 lượt", 1], ["Mất " + so(g) + " linh thạch", 0]]);
  };
  const nhipGhe = () => {
    const l = L(),
      lg = LG();
    if (l.tg !== 2) return;
    dungGhe();
    /* người giữ ghế chết đi hay rời giới thì ghế trống, để trống lâu sẽ có người khác ngồi */
    for (const r in lg.ghe)
      lg.ghe[r].forEach((id, i) => {
        if (id === "ta") return;
        if (id && !chuGhe(+r, i)) {
          lg.ghe[r][i] = null;
          lg.trong = lg.trong || {};
          lg.trong[r + ":" + i] = l.luot;
          if (+r === l.r + 1) hang({ k: "kq", tn: 1, lon: 1, txt: "Một ghế " + tenBac(+r) + " vừa trống. Tin này đi nhanh hơn chim.", ch: [["Ghế trống, tới lấy trước người khác", 1]] });
        } else if (!id && l.luot - ((lg.trong || {})[r + ":" + i] || 0) > 9) {
          const p = tgg(2).ng.filter((q) => !q.chet && !q.q && !q.ghe && !l.lu.includes(q.id)).sort((a, b) => b.lv - a.lv)[0];
          if (p) {
            p.ghe = +r;
            p.lv = Math.max(p.lv, +r * 4);
            lg.ghe[r][i] = p.id;
          }
        }
      });
    if (may(5)) {
      const r = pick([11, 12, 13, 14]),
        i = ri(0, GHE[r] - 1),
        p = chuGhe(r, i);
      if (p) {
        p.ghe = 0;
        lg.ghe[r][i] = null;
        lg.trong = lg.trong || {};
        lg.trong[r + ":" + i] = l.luot;
        tin(p.ten + " rời ghế " + tenBac(r) + ", nói là đi tìm một thứ còn thiếu.", []);
      }
    }
    const ta = Object.keys(lg.ghe).find((r) => lg.ghe[r].includes("ta"));
    if (ta && l.luot >= (lg.giuL || 0)) {
      lg.giuL = l.luot + ri(13, 17);
      const p = tgg(2).ng.filter((q) => !q.chet && !q.q && !q.ghe && !q.nghia && !l.lu.includes(q.id) && W.qh(q) < 40).sort((a, b) => b.lv - a.lv)[ri(0, 2)];
      if (p)
        hang({ k: "chon", tn: 1, lon: 1, bg: "vankiem", txt: p.ten + " đặt kiếm trước ghế " + tenBac(+ta) + " của ngươi. \"Xin một trận. Thắng thì ta ngồi, thua thì ta về cày ruộng.\"", lua: [["Nhận lời", "Giữ ghế", "gheGiu", [+ta, p.id]], ["Nhường ghế", "Mất ghế " + tenBac(+ta) + ", được tiếng rộng lượng", "gheNhuong", [+ta, p.id]]] });
    }
  };
  G.gheGiu = (r, id) => {
    const p = tgg(2).ng.find((q) => q.id === id) || { ten: "Kẻ thách đấu" };
    return W.danh(root.TKTL.vua({ ten: p.ten, anh: p.anh, bienId: p.id, lv: kep(lvTa(), 0, 79), kho: 0.86, loai: "nguoi", tinh: 1, h: "kim" }, 0.95), "gheGiuXong", [r, id]);
  };
  W.sau.gheGiuXong = (d, ch, r) => kq(d.ten + " thua, cúi đầu, về cày ruộng thật. Mùa sau có người gửi cho ngươi một bao gạo mới.", ch.concat(W.ap("danhvong+8")));
  const matGhe = (r, id) => {
    const lg = LG(),
      i = (lg.ghe[r] || []).indexOf("ta"),
      p = tgg(2).ng.find((q) => q.id === id);
    if (i < 0) return;
    lg.ghe[r][i] = p && !p.chet ? p.id : null;
    if (p) p.ghe = +r;
  };
  W.thuaRoi.gheGiuXong = (d, r, id) => matGhe(r, id);
  G.gheNhuong = (r, id) => {
    matGhe(r, id);
    const p = tgg(2).ng.find((q) => q.id === id);
    if (p) W.themQh(p, 45);
    Q.tc && Q.tc("thien", 4);
    return kq("Ngươi đứng dậy. Người kia ngẩn ra, vì đã chuẩn bị cho mọi thứ trừ chuyện này.", [["Mất ghế " + tenBac(+r), 0]].concat(W.ap("danhvong+6")));
  };

  const luot0 = G.sauLuot;
  G.sauLuot = function () {
    const r = luot0 ? luot0.apply(this, arguments) : undefined;
    try {
      const l = L();
      if (l && l.tgs && !l.lyDo && LG().x !== l.luot && !(T() && T().bc)) {
        LG().x = l.luot;
        LG().muon = LG().muon.filter((m) => m.han > l.luot);
        tranhMach();
        nhipGhe();
        /* bước vào một giới mới thì được nghe luật của giới ấy một lần */
        if (l.tg === 1 && l.r >= 5 && !LG().noi1) {
          LG().noi1 = 1;
          hang({ k: "kq", tn: 1, lon: 1, bg: "tamphu", txt: "Người gác cổng Linh Giới đưa ngươi một mảnh bản đồ, trên đó mỗi mạch núi đều có tên chủ. \"Ở đây linh khí không cho không. Muốn lên cảnh lớn thì phải giữ được linh mạch. Chiếm, mượn, hay xin, tuỳ ngươi.\"", ch: [["Luật Linh Giới: từ Luyện Hư trở lên, đột phá lớn cần giữ linh mạch", 1]] });
        }
        if (l.tg === 2 && l.r >= 9 && !LG().noi2) {
          LG().noi2 = 1;
          hang({ k: "kq", tn: 1, lon: 1, bg: "vankiem", txt: "Ở Tiên Giới, bậc nào cũng có ghế, và ghế nào cũng có người ngồi. Người dẫn đường chỉ lên dãy ghế đá xa tít. \"Năm Kim Tiên, bốn Thái Ất, ba Đại La, hai Tiên Vương, một Tiên Đế. Muốn lên thì phải có người đứng dậy.\"", ch: [["Luật Tiên Giới: từ Huyền Tiên, đột phá lớn cần một ghế", 1]] });
        }
      }
    } catch (e) {
      if (typeof process !== "undefined" && process.env && process.env.TMLOI) throw e;
    }
    return r;
  };

  /* ---------- giao diện ---------- */
  (root.TKMOD = root.TKMOD || []).push((U) => {
    const { esc, nut, nho } = U;
    U.TO.linhmach = () => {
      const l = L(),
        t = tgg(1);
      if (!t) return ["Linh mạch", "<p>Chuyện của Linh Giới. Còn xa.</p>"];
      const ta = machTa(),
        mu = machMuon(),
        can = CANM[l.r] || 0,
        gt = coTheGiu();
      const cho = t.noi.filter((n) => MACH.includes(n.k) && n.cua !== "ta" && !n.an && !n.mat).sort((a, b) => a.lv - b.lv).slice(0, 6);
      const g = Math.round(260 * gia());
      return [
        "Linh mạch",
        "<p>" + (can ? "Lần đột phá lớn tới cần giữ <b>" + can + "</b> linh mạch, đang có <b>" + demMach() + "</b>." : "Cảnh giới này chưa cần linh mạch, nhưng giữ sẵn thì thu lợi mỗi năm.") + "</p>" +
          (ta.length ? "<h3>Của ngươi</h3><div class=\"ds\">" + ta.map((n) => U.kh(esc(n.ten), "Khả năng giữ được " + sucGiu(n) + "%" + (LG().giu[n.id] ? ", đã có người canh" : ""), LG().giu[n.id] ? "" : nho("lgGiu|" + n.id, "Cử người", { tat: !gt.length }))).join("") + "</div>" : "") +
          (mu.length ? "<h3>Đang mượn</h3><div class=\"ds\">" + mu.map((m) => U.kh(esc(m.ten), "Còn " + (m.han - l.luot) + " lượt", "")).join("") + "</div>" : "") +
          (l.tg === 1 ? "<h3>Chiếm</h3>" + (cho.length ? '<div class="ds">' + cho.map((n) => U.kh(esc(n.ten), (n.phe && W.pheId(n.phe) ? "Của " + esc(W.pheId(n.phe).ten) : "Vô chủ, có thú canh") + ", " + G.canh(Math.floor(n.lv / 4), n.lv % 4), nho("dichM|n:" + n.id, "Chỉ đường"))).join("") + "</div>" : "<p>Chưa biết mạch nào. Đi rộng ra, hoặc hỏi chuyện ở trà lâu.</p>") + "<h3>Mượn</h3>" + (pheMuon().length ? '<div class="ds">' + pheMuon().map((q) => U.kh(esc(q.ten), so(g) + " linh thạch, 24 lượt", nho("lgMuon|" + q.id, "Mượn", { tat: l.lt < g }))).join("") + "</div>" : "<p>Cần giao tình từ 30 với một thế lực.</p>") : ""),
      ];
    };
    U.TO.ghetien = () => {
      const l = L();
      if (!tgg(2)) return ["Ghế tiên", "<p>Chuyện của Tiên Giới. Còn xa lắm.</p>"];
      dungGhe();
      const lg = LG(),
        r = GHE[l.r + 1] ? l.r + 1 : GHE[l.r] ? l.r : 11,
        g = Math.round(520 * gia());
      const hang1 = (k) =>
        "<h3>" + tenBac(k) + ", " + GHE[k] + " ghế</h3><div class=\"ds\">" +
        lg.ghe[k].map((id, i) => {
          if (id === "ta") return U.kh("<b>Ngươi</b>", "Đang ngồi", "");
          const p = chuGhe(k, i);
          if (!p) return U.kh("Ghế trống", "Ai tới trước thì ngồi", k === r && k === l.r + 1 ? nho("gheLay|" + k + "|" + i, "Ngồi vào") : "");
          return U.kh(esc(p.ten), W.vaiNg(p) + ", giao tình " + Math.round(W.qh(p)), k === l.r + 1 && l.t >= 3 ? (W.qh(p) >= 70 ? nho("gheXin|" + k + "|" + i, "Xin nhường") : nho("gheThach|" + k + "|" + i, "Thách")) : "");
        }).join("") + "</div>";
      return [
        "Ghế tiên",
        "<p>" + (canGhe() ? "Muốn lên " + tenBac(l.r + 1) + " thì phải có một ghế. Thách đấu, kết thân từ 70 để được nhường, mượn ghế khách, hoặc chờ có ghế trống." : "Ngồi ghế rồi thì sẽ có người tới tranh.") + "</p>" + hang1(r) +
          (canGhe() ? '<div class="viec mot">' + nut("gheMuon|" + (l.r + 1), "Mượn ghế khách", so(g) + " linh thạch, 30 lượt", { tat: l.lt < g }) + "</div>" : "") +
          [15, 14, 13, 12, 11].filter((k) => k !== r).map(hang1).join(""),
      ];
    };
    U.HD.lgMuon = U.lam((id) => G.lgMuon(id));
    U.HD.lgGiu = U.tren((id) => G.lgGiu(id));
    U.HD.gheLay = U.lam((a, b) => G.gheLay(a, b));
    U.HD.gheThach = U.lam((a, b) => G.gheThach(a, b));
    U.HD.gheXin = U.lam((a, b) => G.gheXin(a, b));
    U.HD.gheMuon = U.lam((a) => G.gheMuon(a));
  });
  H._loc = 1;
  root.TKLG = H;
  if (typeof module !== "undefined") module.exports = H;
})(typeof window !== "undefined" ? window : globalThis);
