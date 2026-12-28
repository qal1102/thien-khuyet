/* Thiên Khuyết: đệ tử các tông môn. Danh môn chính phái và Hợp Hoan Tông đều có nhiều đệ tử trẻ, mỗi người một vẻ.
   Ai cũng làm quen, tặng quà, kết đạo lữ, xin con được bằng các việc có sẵn khi gặp người. Chỉ thêm người và thêm chuyện. */
(function (root) {
  const G = root.TKG || require("./engine.js"),
    W = root.TKW || require("./gioi.js");
  const Q = root.TKNQ || require("./nhanqua.js");
  const V2 = root.TKV2 || (typeof require !== "undefined" ? require("./vui2.js") : null);
  const H = {};
  const S = () => G.state(),
    L = () => S().L,
    T = () => W.T && W.T(),
    rnd = () => G.rnd(),
    ri = G.ri,
    pick = G.pick,
    may = (p) => rnd() * 100 < p,
    kep = (x, a, b) => Math.max(a, Math.min(b, x)),
    so = G.so,
    gia = () => G.giaTri(),
    lvTa = () => L().r * 4 + L().t,
    hang = (c) => S().hang.push(c),
    lua = (t, m, a) => [t, m, "v14Chon", a],
    nq = () => Q.nq(),
    tc = (k, v) => Q.tc && Q.tc(k, v),
    cd = (k, v) => Q.cd && Q.cd(k, v);
  const cn = (c) => hang(Object.assign({ k: "chon", bg: "nhacu" }, c));
  const HH = "Hợp Hoan Tông";
  const VE = {
    lo: ["đa tình", "gian", "mắt lúc nào cũng như đang cười", "ánh mắt lúc nào cũng như đang trêu người"],
    ep: ["e ấp", "hien", "hay cúi đầu, đỏ mặt khi bị nhìn lâu", "ít nói, hay gãi đầu khi bị hỏi"],
    lanh: ["lạnh lùng", "lanh", "ít nói, đi qua để lại mùi trầm thoang thoảng", "ít nói, kiếm không rời tay"],
    nghich: ["tinh nghịch", "tham", "thích trêu người, cười khúc khích sau quạt", "thích đùa, nói không ngừng"],
    trang: ["đoan trang", "nghia", "cử chỉ chuẩn mực, nhưng ánh mắt thì không", "lễ độ, lưng lúc nào cũng thẳng"],
    phu: ["chín chắn", "ngao", "đã ngoài ba mươi, biết rõ mình đẹp", "đã ngoài ba mươi, giọng trầm và chắc"],
    mu: ["che mắt bằng dải ren", "si", "che mắt bằng một dải ren mỏng, nghe tiếng bước chân là biết ai", "che mắt bằng dải lụa đen, nghe gió là biết kiếm tới đâu"],
    kieu: ["kiêu sa", "cuong", "đi đâu cũng có người dạt ra, cằm hơi ngẩng", "đi đâu cũng có người nhường đường"],
  };
  const v14 = () => (L().v14 = L().v14 || {});
  const laHH = (f) => f && /Hợp Hoan/.test(f.ten);
  const chinh = (f) => f && !f.diet && (f.k === "tong" || f.k === "mon") && !laHH(f);
  const gtTa = () => (L().gt === "f" ? "f" : "m");
  const luDs = () => (L().lu || []).map((id) => W.ngId(id)).filter(Boolean);

  function hhPhe(t) {
    t = t || T();
    if (!t || t.bc) return null;
    const f = t.phe.find(laHH);
    if (f) return f;
    if (t.hhKhong) return null;
    const n = t.noi.filter((q) => (q.k === "thanh" || q.k === "tran" || q.k === "kinh") && !q.an).sort((a, b) => (b.lv || 0) - (a.lv || 0))[0];
    if (!n) {
      t.hhKhong = 1;
      return null;
    }
    /* dựng sơn môn riêng trên bản đồ, trên đất liền, gần toà thành ấy */
    let o = null;
    for (let i = 0; i < 300 && !o; i++) {
      const a = rnd() * 6.283,
        d = 60 + rnd() * 120,
        x = Math.round(n.x + Math.cos(a) * d),
        y = Math.round(n.y + Math.sin(a) * d);
      if (x < 40 || y < 50 || x > t.rong - 40 || y > t.cao - 50) continue;
      const e = W.dat ? W.dat(t, x, y) : "dong";
      if (e === "bien" || (W.docao && W.docao(t, x, y) < 0.42)) continue;
      if (t.noi.some((q) => Math.hypot(q.x - x, q.y - y) < 44)) continue;
      o = { id: "n" + ++t.dem, k: "mon", ten: HH, x, y, lv: n.lv || 0, lk: 3, an: 0, e };
    }
    if (!o) {
      t.hhKhong = 1;
      return null;
    }
    t.noi.push(o);
    try {
      W.moMu && W.moMu(t, o.x, o.y, 40);
    } catch (e) {}
    const p = { id: "f" + t.phe.length, ten: HH, k: "mon", nha: o.id, luc: 60, qh: 0, mau: "#c98aa6" };
    t.phe.push(p);
    o.phe = p.id;
    W.tin && W.tin(HH + " dựng sơn môn gần " + n.ten + ". Đèn lồng đỏ treo suốt đêm.", 1);
    return p;
  }
  H.phe = hhPhe;
  const deTu = (t, f) => (t || T()).ng.filter((p) => !p.chet && p.dtu && p.phe === f.id);
  H.deTu = deTu;
  function them(t, f, ve, gt) {
    const n = W.noiId(f.nha, t),
      K = root.TKKM,
      tu = ve === "phu" ? ri(33, 40) : ri(19, 28);
    let anh;
    try {
      if (K && K.chon) anh = K.chon({ gt, bac: K.bac(tu), phe: laHH(f) ? "hophoan" : null, tranh: t.ng.filter((p) => !p.chet).map((p) => p.anh), h: "dt" + (t.dem + 1) + "-" + t.hat });
    } catch (e) {}
    const l0 = [0, 20, 36][t.g] || 0,
      l1 = [17, 34, 72][t.g] || 72;
    const lv = kep((n ? n.lv : l0) - ri(2, 6), l0, l1);
    const o = { o: n ? n.id : t.noi[0].id, phe: f.id, gt, tam: VE[ve][1], lv };
    if (anh) o.anh = anh;
    const p = W.taoNg(o);
    p.dtu = 1;
    p.ve = ve;
    p.tu = tu;
    p.lv = lv;
    if (laHH(f)) p.hh = 1;
    return p;
  }
  function bu(t) {
    if (!t || t.bc) return;
    const khac = gtTa() === "f" ? "m" : "f";
    const ds = t.phe.filter(chinh);
    const hh = hhPhe(t);
    if (hh) ds.push(hh);
    for (const f of ds) {
      const co = deTu(t, f),
        cua = W.noiId(f.nha, t) || {},
        /* tông của mình đông nhất, nơi đã từng tới thì thấy nhiều người hơn, nơi chưa tới thì để thưa cho nhẹ */
        muon = cua.tk && cua.tk === L().tong ? 16 : laHH(f) ? 10 : cua.th ? 8 : 5,
        da = new Set(co.map((p) => p.ve)),
        thieu = Object.keys(VE).filter((k) => !da.has(k));
      for (let i = co.length; i < muon; i++) {
        const gt = laHH(f) ? (may(85) ? "f" : "m") : may(70) ? khac : gtTa();
        them(t, f, thieu.shift() || pick(Object.keys(VE)), gt);
      }
    }
  }
  H.bu = bu;
  H.them = them;
  root.TKV14 = H;

  const qh0 = W.themQh;
  W.themQh = function (p, v) {
    if (p && p.hh && v > 0 && !p.q) v = Math.round(v * 1.4);
    return qh0.apply(this, [p, v].concat([].slice.call(arguments, 2)));
  };
  const lu0 = W.f && W.f.luNg;
  if (lu0)
    W.f.luNg = function (id) {
      const r = lu0.apply(this, arguments);
      try {
        const p = W.ngId(id);
        if (r && p && p.hh) {
          cd("sac", 8);
          if (Array.isArray(r.ch)) r.ch.push(["Cám dỗ mỹ sắc tăng", 0]);
        }
      } catch (e) {}
      return r;
    };

  const ta = (p) => (p.gt === "f" ? "nàng" : "chàng");
  const Ta = (p) => (p.gt === "f" ? "Nàng" : "Chàng");
  const tenVe = (p) => (p && p.ve && VE[p.ve] ? VE[p.ve][0] : "");
  const taVe = (p) => (p && p.ve && VE[p.ve] ? VE[p.ve][p.gt === "f" ? 2 : 3] : "");
  function yen() {
    const t = T(),
      l = L(),
      fs = t.phe.filter((f) => chinh(f) || laHH(f)).filter((f) => deTu(t, f).length);
    const f = pick(fs);
    if (!f) return false;
    const ba = deTu(t, f)
      .filter((p) => !(l.lu || []).includes(p.id) && p.gt !== gtTa() && p.tu >= 18)
      .sort(() => rnd() - 0.5)
      .slice(0, 3);
    if (!ba.length) return false;
    v14().yenN = nq().nam;
    cn({
      txt: laHH(f)
        ? HH + " mở yến đêm trăng, thiệp mời có mùi hoa. Trong vườn, mấy đệ tử đang đợi khách: " + ba.map((p) => p.ten + " (" + tenVe(p) + ")").join(", ") + "."
        : f.ten + " mở hội luận đạo, mời tu sĩ các nơi. Mấy đệ tử trẻ được cử ra tiếp khách: " + ba.map((p) => p.ten + " (" + tenVe(p) + ")").join(", ") + ".",
      lua: ba.map((p) => lua("Ngồi cùng " + p.ten, taVe(p), ["yen", p.id])).concat([lua("Ngồi một mình", "", ["yen", ""])]),
    });
    return true;
  }
  function tim() {
    const l = L(),
      t = T(),
      p = pick(t.ng.filter((q) => !q.chet && q.dtu && q.gt !== gtTa() && q.tu >= 18 && !q.vc && !(l.lu || []).includes(q.id) && W.qh(q) >= 50));
    if (!p) return false;
    v14().timN = nq().nam;
    const f = W.pheId(p.phe);
    cn({
      txt: "Đêm khuya, " + p.ten + " của " + (f ? f.ten : "một tông môn") + " tới gõ cửa động phủ. " + Ta(p) + " " + taVe(p) + '. "Ta không đợi được nữa, nên tự tới."',
      lua: [lua("Kết làm đạo lữ", "Thành người một nhà" + (p.hh ? ". Cám dỗ mỹ sắc tăng" : ""), ["tim", p.id, "cuoi"]), lua("Pha trà, nói chuyện tới sáng", "Thân thêm, chưa hứa gì", ["tim", p.id, "tra"]), lua("Từ chối khéo", "", ["tim", p.id, "tu"])],
    });
    return true;
  }
  function chuoc() {
    const p = pick(luDs().filter((q) => q.dtu && q.phe && !q.chuoc && !q.chet));
    if (!p) return false;
    v14().chuocN = nq().nam;
    const f = W.pheId(p.phe),
      g = Math.round((p.hh ? 900 : 600) * gia());
    cn({
      txt: p.ten + " vẫn còn tên trong sổ của " + (f ? f.ten : "tông môn") + ". Mỗi năm phải về núi mấy tháng, tông môn gọi là phải đi. " + Ta(p) + " hỏi ngươi nên làm thế nào.",
      lua: [
        lua("Bỏ tiền xin cho rời tông", "Mất " + so(g) + " linh thạch", ["chuoc", p.id, "tien", g]),
        lua("Lên núi nói chuyện với tông chủ", "Có thể phải động tay", ["chuoc", p.id, "danh", 0]),
        lua("Để " + ta(p) + " tự lo", "", ["chuoc", p.id, "bo", 0]),
      ],
    });
    return true;
  }
  function ghen() {
    const ds = luDs().filter((q) => q.hh && !q.chet);
    if (ds.length < 2) return false;
    v14().ghenN = nq().nam;
    const [a, b] = ds.sort(() => rnd() - 0.5);
    cn({
      txt: a.ten + " và " + b.ten + " vốn là sư tỷ muội cùng " + HH + ", giờ ngồi hai đầu bàn, không ai gắp thức ăn cho ai.",
      lua: [lua("Ngồi giữa, gắp cho cả hai", "Khéo thì yên", ["ghen", a.id, b.id, "giua"]), lua("Đưa " + a.ten + " đi dạo riêng", b.ten + " sẽ nhớ", ["ghen", a.id, b.id, "a"]), lua("Ra ngoài tu luyện cho yên", "", ["ghen", a.id, b.id, "di"])],
    });
    return true;
  }

  G.v14Chon = function (k, a, b, c) {
    const l = L(),
      kq = G.kq,
      p = a ? W.ngId(a) : null;
    if (k === "yen") {
      if (!p) return kq("Ngươi ngồi một mình, uống hết một bình trà rồi về.", []);
      W.themQh(p, 18);
      const cau = {
        lo: p.ten + " rót rượu, ngón tay chạm vào tay ngươi lâu hơn cần thiết.",
        ep: p.ten + " nói chưa tới mười câu, nhưng lúc ngươi đứng dậy thì kéo nhẹ vạt áo ngươi.",
        lanh: p.ten + ' không cười lần nào. Lúc chia tay mới nói: "Hôm khác tới."',
        nghich: p.ten + " giấu chén rượu của ngươi, đòi ngươi đoán đúng ba câu đố mới trả.",
        trang: p.ten + " pha trà đúng mười hai bước. Tới bước cuối thì ngẩng lên, nhìn thẳng vào ngươi.",
        phu: p.ten + ' hỏi chuyện ngươi như hỏi một người em, rồi bật cười: "Đỏ mặt rồi kìa."',
        mu: p.ten + ' đưa tay chạm lên mặt ngươi, từ trán xuống cằm. "Giờ thì ta nhớ rồi."',
        kieu: p.ten + " để ngươi đợi nửa canh giờ mới tới, nhưng ngồi tới tận khi tàn tiệc.",
      }[p.ve];
      return kq(cau || p.ten + " ngồi cùng ngươi tới khuya.", [["Thân với " + p.ten + " hơn", 1]], { ai: "ng:" + p.id, bg: "nhacu" });
    }
    if (k === "tim") {
      if (!p) return kq("Người ấy đã đi.", []);
      if (b === "cuoi") {
        p.qh = Math.max(p.qh || 0, 100);
        const r = W.f && W.f.luNg ? W.f.luNg(p.id) : null;
        return r || kq(p.ten + " ở lại. Sáng ra, trên bàn có thêm một bát canh.", []);
      }
      if (b === "tra") {
        W.themQh(p, 12);
        return kq("Hai người nói chuyện tới khi gà gáy. " + p.ten + " về, đi được mấy bước lại quay đầu.", [["Thân hơn", 1]]);
      }
      tc("tinh", -2);
      return kq(p.ten + " cười, cúi chào rồi đi.", []);
    }
    if (k === "chuoc") {
      if (!p) return kq("Người ấy đã đi.", []);
      const f = W.pheId(p.phe);
      if (b === "tien") {
        const g = +c || 0;
        if ((l.lt || 0) < g) return kq("Ngươi không đủ linh thạch.", []);
        l.lt -= g;
        p.chuoc = 1;
        p.phe = null;
        if (p.hh) cd("sac", -4);
        return kq("Tông chủ gạch tên " + p.ten + " khỏi sổ. Trên đường về, " + p.ten + " nắm tay ngươi không buông.", [["Mất " + so(g) + " linh thạch", 0], [p.ten + " rời tông môn", 1]]);
      }
      if (b === "danh") {
        const lv = Math.min(79, Math.max(lvTa(), (f && (W.noiId(f.nha) || {}).lv) || lvTa()) + 1);
        const w = Q.dau ? Q.dau(lv, { ten: "Tông chủ " + (f ? f.ten : ""), tam: "cuong" }, "v14Chon", [k, a, b, c]) : may(Q.coDanh(lv));
        if (w === null) return S().canh;
        if (w) {
          p.chuoc = 1;
          p.phe = null;
          if (f) f.qh = Math.max(-100, (f.qh || 0) - 40);
          return kq('Tông chủ thu tay: "Mang đi. Đừng để ta thấy mặt ngươi nữa."', [[p.ten + " rời tông môn", 1], [(f ? f.ten : "Tông môn") + " ghét ngươi", 0]]);
        }
        l.mau = Math.min(l.mau, 0.35);
        return kq("Ngươi bị đánh văng xuống núi. " + p.ten + " chạy theo băng bó cho ngươi.", [["Bị thương", 0]]);
      }
      return kq(p.ten + " gật đầu, không nói gì. Năm ấy về núi ba tháng, trở về gầy đi một vòng.", []);
    }
    if (k === "ghen") {
      const q = W.ngId(b);
      if (c === "giua") {
        if (may(55)) return kq("Ngươi gắp miếng cá cho người này, múc bát canh cho người kia. Cuối bữa, hai người đã nói chuyện với nhau.", []);
        return kq("Ngươi gắp nhầm, đúng miếng cả hai cùng thích. Bữa cơm kết thúc còn im hơn lúc bắt đầu.", []);
      }
      if (c === "a") {
        if (q) W.themQh(q, -15);
        return kq("Ngươi đưa " + (p ? p.ten : "nàng") + " đi dạo bờ suối. Về tới cổng, " + (q ? q.ten : "người kia") + " đã đóng cửa phòng.", []);
      }
      return kq("Ngươi bế quan ba tháng. Ra ngoài, hai người đã tự làm lành, còn cùng nhau trách ngươi.", []);
    }
    return kq("…", []);
  };

  const mn0 = W.motNam;
  W.motNam = function (k) {
    const r = mn0.apply(this, arguments);
    try {
      const l = L(),
        t = T();
      if (l && t && !t.bc && l.nq) {
        const v = v14(),
          n = nq(),
          y = Math.min(3, k || 1);
        if (!t.dtB || n.nam >= t.dtB) {
          bu(t);
          t.dtB = n.nam + 5;
        }
        const soHH = luDs().filter((p) => p.hh && !p.chet).length;
        if (soHH >= 2) cd("sac", 1.5 * (soHH - 1) * y);
        if (S().hang.length <= 5 && n.lan !== n.nam) {
          if ((v.yenN || -99) <= n.nam - 6 && may(12 * y)) yen();
          else if ((v.timN || -99) <= n.nam - 6 && may(12 * y)) tim();
          else if ((v.chuocN || -99) <= n.nam - 10 && may(8 * y)) chuoc();
          else if ((v.ghenN || -99) <= n.nam - 6 && may(10 * y)) ghen();
        }
      }
    } catch (e) {
      if (typeof process !== "undefined" && process.env && process.env.TMLOI) throw e;
    }
    return r;
  };
  /* save cũ: người trong thế giới còn mặt kiểu cũ thì đổi sang mặt trong kho mới, một lần, không đụng gì khác */
  const MOI = /^(l[mf]|p[fm]|hh[fm]|cp[fm])\d/;
  function doiMat() {
    const l = L(),
      K = root.TKKM;
    if (!l || !l.tgs || !K || !K.chon || !root.TKI || !root.TKI.co || l.matMoi) return;
    let n = 0;
    for (const t of l.tgs) {
      if (!t || !t.ng) continue;
      const dung = t.ng.filter((p) => !p.chet && MOI.test(p.anh || "")).map((p) => p.anh);
      for (const p of t.ng) {
        if (p.chet || p.q || MOI.test(p.anh || "")) continue;
        const f = p.phe && t.phe.find((q) => q.id === p.phe);
        const a = K.chon({ gt: p.gt === "f" ? "f" : "m", bac: K.bac(p.tu || 25), phe: laHH(f) || p.hh ? "hophoan" : null, tranh: dung, h: p.id });
        if (a) {
          p.anh = a;
          dung.push(a);
          n++;
        }
      }
    }
    l.matMoi = 1;
    return n;
  }
  H.doiMat = doiMat;
  const T0 = W.T;
  if (T0)
    W.T = function () {
      const r = T0.apply(this, arguments);
      try {
        const l = L();
        if (l && !l.matMoi && !doiMat.dang) {
          doiMat.dang = 1;
          doiMat();
          doiMat.dang = 0;
        }
      } catch (e) {
        doiMat.dang = 0;
      }
      return r;
    };
  if (V2 && V2.DH) V2.DH.hophoan = ["Khách Quý Hợp Hoan", "Ba người của " + HH + " về làm đạo lữ", { hp: 2 }, () => luDs().filter((p) => p.hh).length >= 3];
  root.TKDT = H;
  if (typeof module !== "undefined") module.exports = H;
})(typeof window !== "undefined" ? window : globalThis);
