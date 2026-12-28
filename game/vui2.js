/* Thiên Khuyết: danh hiệu thiên hạ đặt cho ngươi, chuyện của người khác ngươi tình cờ chen vào, và những ngày hội trong năm. */
(function (root) {
  const D = root.TKD || require("./data.js"),
    G = root.TKG || require("./engine.js"),
    W = root.TKW || require("./gioi.js");
  const Q = root.TKNQ || require("./nhanqua.js");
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
    canh = (lv) => G.canh(Math.floor(kep(lv, 0, 79) / 4), kep(lv, 0, 79) % 4),
    hang = (c) => S().hang.push(c),
    lua = (t, m, a) => [t, m, "v2Chon", a];
  const cn = (c) => hang(Object.assign({ k: "chon", bg: "nhacu" }, c));

  /* ---------- danh hiệu ---------- */
  const tc = () => Q.nq().tc;
  const DH = (H.DH = {
    thien: ["Thiện Tâm Kiếm Khách", "Đi tới đâu người ta mở cửa tới đó", { hp: 3 }, () => tc().thien >= 50],
    huyet: ["Huyết Thủ Nhân Đồ", "Kẻ yếu tránh đường, kẻ mạnh tìm tới", { atk: 4 }, () => tc().thien <= -50],
    tin: ["Nhất Ngôn Cửu Đỉnh", "Lời hứa của ngươi đáng giá bằng vàng", { hp: 3 }, () => tc().tin >= 50],
    ho: ["Hồ Ly Mặt Người", "Không ai tin, nhưng ai cũng phải đề phòng", { atk: 2 }, () => tc().tin <= -50],
    cuong: ["Cuồng Ngạo Thiên Kiêu", "Ánh mắt nhìn ai cũng như nhìn từ trên xuống", { atk: 3 }, () => tc().ngao >= 50],
    an: ["Ẩn Long", "Không ai biết ngươi mạnh tới đâu", { hp: 4 }, () => tc().ngao <= -50],
    tinh: ["Đa Tình Lãng Tử", "Đi tới đâu cũng có người nhớ", { hp: 2 }, () => tc().tinh >= 50],
    lanh: ["Băng Tâm", "Tim lạnh, tay vững", { atk: 2, hp: 2 }, () => tc().tinh <= -50],
    khoi: ["Khôi Thủ Thiên Hạ", "Tên khắc trên bảng vàng đại hội", { atk: 3, hp: 3 }, () => (L().su || []).some((x) => /Khôi thủ Thiên Hạ Đại Hội/.test(x[1]))],
    tong: ["Nhất Đại Tông Sư", "Người lập nên một tông môn có tiếng", { hp: 3 }, () => L().tm && (L().tm.danh || 0) >= 80],
    gia: ["Lão Tổ Một Nhà", "Con cháu đầy đàn", { hp: 3 }, () => (L().con || []).filter((c) => !c.chet).length >= 12],
    tai: ["Phú Khả Địch Quốc", "Giàu tới mức tông môn phải hỏi vay", { hp: 2 }, () => (L().lt || 0) >= 30000 * gia()],
    sat: ["Đồ Tể Yêu Thú", "Yêu thú ngửi thấy mùi ngươi là bỏ chạy", { atk: 3 }, () => ((L().ng || {}).sat || []).length >= 12],
  });
  const dsDH = () => (L().dhs = L().dhs || []);
  H.apDH = function () {
    const l = L(),
      cu = l.dhAp || {},
      k = l.dhChon,
      moi = k && DH[k] ? DH[k][2] : {};
    for (const x of ["atk", "hp"]) {
      l.vv[x] = (l.vv[x] || 0) - (cu[x] || 0) + (moi[x] || 0);
    }
    l.dhAp = Object.assign({}, moi);
  };
  H.chonDH = function (k) {
    if (!dsDH().includes(k)) return null;
    L().dhChon = k;
    H.apDH();
    return "Từ nay người ta gọi ngươi là " + DH[k][0];
  };
  H.tenTa = () => {
    const k = L().dhChon;
    return k && DH[k] ? DH[k][0] : "";
  };
  function xetDH() {
    const l = L();
    for (const k in DH) {
      if (dsDH().includes(k)) continue;
      let ok = false;
      try {
        ok = DH[k][3]();
      } catch (e) {}
      if (!ok) continue;
      dsDH().push(k);
      if (!l.dhChon) {
        l.dhChon = k;
        H.apDH();
      }
      G.ghi("Thiên hạ gọi ngươi là " + DH[k][0] + ".");
      hang({ k: "kq", bg: "vankiem", txt: "Ở tửu lâu, người kể chuyện vỗ bàn: \"…chính là " + DH[k][0] + "!\" Cả quán ồ lên. Ngươi ngồi góc trong, nâng chén trà che mặt.", ch: [["Danh hiệu mới: " + DH[k][0], 1], [DH[k][1], 1]] });
      return;
    }
  }

  /* ---------- chuyện của người khác ---------- */
  const haiNg = () => {
    const t = T();
    if (!t || t.bc) return null;
    const ds = t.ng.filter((p) => !p.chet && !p.q && !p.dn && !p.dt);
    if (ds.length < 4) return null;
    const a = pick(ds),
      b = pick(ds.filter((p) => p !== a && Math.abs(p.lv - a.lv) <= 8));
    return b ? [a, b] : null;
  };
  Q.SK.kich = {
    dk: () => !((Q.nq().da.kich || -99) > Q.nq().nam - 2) && haiNg(),
    w: () => 2.2,
    mo() {
      const c = haiNg();
      if (!c) return false;
      Q.nq().da.kich = Q.nq().nam;
      const [a, b] = c.sort((x, y) => y.lv - x.lv),
        loai = pick(["duoi", "tinh", "dotpha"]);
      if (loai === "duoi")
        cn({
          bg: "vankiem",
          txt: b.ten + " chạy bổ nhào vào lưng ngươi, áo rách, tay ôm một túi gấm. Sau lưng, " + a.ten + " (" + canh(a.lv) + ") cầm kiếm đuổi tới: \"Tránh ra! Chuyện của ta với nó.\"",
          lua: [
            lua("Che cho " + b.ten, "Cơ hội " + Q.coDanh(a.lv) + "% nếu phải đánh. " + b.ten + " mang ơn", ["duoi", a.id, b.id, "che"]),
            lua("Giữ " + b.ten + " lại giao cho " + a.ten, a.ten + " cảm ơn, có thưởng", ["duoi", a.id, b.id, "giao"]),
            lua("Bước sang một bên", "Không phải chuyện của ngươi", ["duoi", a.id, b.id, "di"]),
          ],
        });
      else if (loai === "tinh")
        cn({
          txt: "Giữa hội chợ, " + a.ten + " quỳ một gối trước " + b.ten + ", hai tay dâng một cành ngọc thụ. " + b.ten + " lắc đầu, quay đi. Người xung quanh bắt đầu cười.",
          lua: [
            lua("Kéo " + a.ten + " đi uống rượu", "Có thêm một người bạn", ["tinh", a.id, b.id, "an"]),
            lua("Cười theo đám đông", "Vui, nhưng " + a.ten + " nhớ mặt ngươi", ["tinh", a.id, b.id, "cuoi"]),
            lua("Đi tiếp", "", ["tinh", a.id, b.id, "di"]),
          ],
        });
      else
        cn({
          bg: "loi",
          txt: a.ten + " phá cảnh ngay giữa đường, linh khí cuộn thành lốc. Không ai hộ pháp. Một bước sai là tẩu hoả, mà linh khí tràn ra thế này, ai đứng gần cũng hút được một ít.",
          lua: [
            lua("Ngồi xuống hộ pháp", "Mất vài tháng. " + a.ten + " sẽ không quên", ["dotpha", a.id, "", "ho"]),
            lua("Nhân lúc hút linh khí", "Tu vi lên ngay, " + a.ten + " có thể tẩu hoả", ["dotpha", a.id, "", "hut"]),
            lua("Đi chỗ khác", "", ["dotpha", a.id, "", "di"]),
          ],
        });
      return true;
    },
  };
  /* ---------- ngày hội ---------- */
  Q.SK.hoi = {
    dk: () => !((Q.nq().da.hoi || -99) > Q.nq().nam - 3) && T() && !T().bc && !T().cuc.some((c) => c.k === "hoi"),
    w: () => 1.3,
    mo() {
      Q.nq().da.hoi = Q.nq().nam;
      const l = L(),
        ny = (Q.nq().ny || []).map((id) => W.ngId(id)).filter((p) => p && !p.chet),
        con = (l.con || []).filter((c) => !c.chet && !c.bo && c.tuoi < 18 && c.tuoi >= 3),
        ten = pick(["Hội xuân đầu năm", "Tết Trung Thu", "Hội đua thuyền mùa hạ", "Lễ tế sao cuối năm"]);
      const ls = [];
      if (ny.length) ls.push(lua("Đi cùng " + ny[0].ten, "Người ấy vui cả tháng", ["hoi", ny[0].id, "", "ny"]));
      if (con.length) ls.push(lua("Dắt " + con[0].ten + " đi chơi", "Con nhớ mãi", ["hoi", con[0].id, "", "con"]));
      ls.push(lua("Đi một mình", "Ngắm đèn, nghĩ chuyện đạo", ["hoi", "", "", "mot"]));
      ls.push(lua("Ở nhà bế quan", "Trong lúc người ta vui, ngươi tu", ["hoi", "", "", "tu"]));
      cn({ txt: ten + ". Phố xá đỏ rực đèn lồng, mùi bánh nướng bay tới tận động phủ.", lua: ls });
      return true;
    },
  };

  G.v2Chon = function (k, a, b, c) {
    const l = L(),
      kq = G.kq,
      p = a && W.ngId(a),
      q = b && W.ngId(b);
    if (k === "duoi") {
      if (c === "di") return kq("Ngươi bước sang một bên. Tiếng la hét xa dần sau lưng.", []);
      if (c === "giao") {
        Q.tc("thien", -4);
        if (p) W.themQh(p, 20);
        if (q) W.themQh(q, -40);
        return kq((p ? p.ten : "Hắn") + " túm cổ áo " + (q ? q.ten : "kẻ kia") + ", ném cho ngươi một túi linh thạch như ném cho người làm.", G.ap("lt+" + Math.round(140 * gia())));
      }
      Q.tc("thien", 5);
      if (q) {
        W.themQh(q, 35);
        q.nghia = q.nghia || (may(40) ? 1 : 0);
      }
      if (p && may(55)) {
        G.luot(undefined, { im: 1 });
        if (may(Q.coDanh(p.lv))) {
          W.themQh(p, -30);
          l.danhvong += 3;
          return kq("Ba chiêu, " + (p ? p.ten : "hắn") + " lùi lại, nhìn ngươi rất lâu rồi bỏ đi. " + (q ? q.ten : "Người kia") + " lạy ngươi một lạy, mắt đỏ hoe.", [["Có người mang ơn", 1]]);
        }
        l.mau = Math.min(l.mau, 0.4);
        return kq("Ngươi đỡ được một kiếm, kiếm thứ hai thì không. Nhưng " + (q ? q.ten : "người kia") + " đã chạy thoát.", [["Bị thương", 0], ["Có người mang ơn", 1]]);
      }
      if (p) W.themQh(p, -15);
      return kq((p ? p.ten : "Hắn") + " nhìn cảnh giới của ngươi, nghiến răng, tra kiếm vào vỏ.", [["Có người mang ơn", 1]]);
    }
    if (k === "tinh") {
      if (c === "an") {
        if (p) W.themQh(p, 30);
        Q.tc("thien", 2);
        return kq("Hai người uống tới khuya. " + (p ? p.ten : "Hắn") + " khóc một trận, rồi cười, rồi đòi kết bái.", [["Có thêm một người bạn", 1]]);
      }
      if (c === "cuoi") {
        if (p) W.themQh(p, -25);
        Q.tc("ngao", 3);
        return kq("Ngươi cười to nhất. " + (p ? p.ten : "Hắn") + " ngẩng lên, nhìn thẳng mặt ngươi, như để nhớ cho kỹ.", [["Có người nhớ mặt ngươi", 0]]);
      }
      return kq("Ngươi đi tiếp. Sau lưng, tiếng cười vẫn chưa dứt.", []);
    }
    if (k === "dotpha") {
      if (c === "di") return kq("Ngươi đi chỗ khác. Chiều tối nghe tin " + (p ? p.ten : "người ấy") + (may(50) ? " đã phá cảnh thành công." : " tẩu hoả, may mà giữ được mạng."), []);
      if (c === "ho") {
        l.tuoi += 0.25;
        Q.tc("thien", 4);
        if (p) {
          W.themQh(p, 45);
          p.lv = Math.min(79, p.lv + 1);
          p.nghia = 1;
        }
        return kq("Ngươi ngồi xuống, dựng một vòng linh lực quanh " + (p ? p.ten : "người ấy") + ". Ba tháng sau, người ấy mở mắt, việc đầu tiên là cúi đầu trước ngươi.", [["Ba tháng trôi qua", 0], [(p ? p.ten : "Người ấy") + " mang ơn ngươi", 1]], { bg: "loi" });
      }
      Q.tc("thien", -5);
      Q.tc("liem", -3);
      if (p) {
        if (may(40)) W.chetNg(p, "tẩu hoả khi phá cảnh giữa đường", 0);
        else {
          W.themQh(p, -50);
          Q.gieo("baothu", ri(2, 5), { ten: p.ten });
        }
      }
      return kq("Linh khí chảy vào người ngươi như nước vỡ bờ. Ngươi không ngoái lại xem người kia thế nào.", G.ap("xp+45"), { bg: "loi" });
    }
    if (k === "tn") {
      if (c === "thoi") return kq("Ngươi đọc hết các tờ giấy rồi đi.", []);
      const p = W.ngId(a);
      if (!p || p.chet) return kq("Kẻ đó đã chết.", []);
      l.tn = p.id;
      const n = W.noiId(p.o);
      return kq("Ngươi bóc tờ lệnh bắt " + p.ten + " xuống, gấp làm tư. Người ta nói hắn đang ở " + (n ? n.ten : "nơi xa") + ".", [["Tới " + (n ? n.ten : "nơi đó") + " để bắt", 1]], { bg: "vothanh" });
    }
    if (k === "hoi") {
      if (c === "ny") {
        if (p) W.themQh(p, 15);
        Q.cd("sac", 3);
        return kq("Hai người thả một chiếc đèn hoa trên sông. Người ấy viết gì lên đèn, không cho ngươi xem.", [["Người ấy vui", 1]], { bg: "nhacu" });
      }
      if (c === "con") {
        const x = (l.con || []).find((z) => z.id === a);
        if (x) x.than = Math.min(100, x.than + 15);
        return kq((x ? x.ten : "Đứa nhỏ") + " cưỡi trên vai ngươi, tay cầm chong chóng, miệng dính đầy đường. Ngươi mua cho nó mọi thứ nó chỉ.", [[(x ? x.ten : "Con") + " thân ngươi hơn", 1]], { bg: "nhacu" });
      }
      if (c === "mot") return kq("Ngươi đứng trên cầu nhìn đèn trôi. Có một ý nghĩ về đạo, chưa thành hình, nhưng ngươi nhớ nó.", G.ap("xp+20 van+1"), { bg: "nhacu" });
      return kq("Tiếng pháo vọng vào động. Ngươi ngồi yên, đếm hơi thở.", G.ap("xp+30"), { bg: "bequan" });
    }
    return kq("Chuyện đã qua.", []);
  };


  /* ---------- truy nã: bảng ở thành, và khi tên ngươi lên bảng ---------- */
  const f = W.f,
    sau = W.sau;
  H.dsTN = function () {
    const t = T();
    if (!t || t.bc) return [];
    let ds = t.ng.filter((p) => !p.chet && !p.q && !p.dn && !p.dt && !p.nghia && (p.truyNa || p.giet) && W.noiId(p.o));
    if (ds.length < 2) {
      const xa = t.noi.filter((n) => ["di", "mo", "an", "khoang", "linh", "ma"].includes(n.k) && !n.mat);
      const n = pick(xa.length ? xa : t.noi),
        p = W.taoNg({ o: n.id, lv: Math.max(0, lvTa() + ri(-3, 1)), tam: "cuong" });
      p.truyNa = 1;
      p.toi = pick(["giết cả nhà một tiêu cục", "cướp kho lương của thành", "hút máu trẻ con luyện công", "đốt một ngôi chùa có người bên trong", "trộm bảo vật trấn thành"]);
      p.muc = W.taoMuc(p);
      ds = ds.concat(p);
    }
    return ds.slice(0, 3);
  };
  H.thuongTN = (p) => Math.round((120 + p.lv * p.lv * 3) * gia());
  f.tnBang = function () {
    const l = L(),
      ds = H.dsTN();
    G.luot(undefined, { im: 1 });
    const lua2 = ds.map((p) => {
      const n = W.noiId(p.o);
      return lua("Nhận lệnh bắt " + p.ten, canh(p.lv) + ", đang ở " + (n ? n.ten : "nơi xa") + ". Thưởng " + so(H.thuongTN(p)), ["tn", p.id, "", "nhan"]);
    });
    lua2.push(lua("Thôi", "", ["tn", "", "", "thoi"]));
    S().canh = {
      k: "chon",
      bg: "vothanh",
      txt:
        "Bảng truy nã dán kín vách cổng thành, giấy mới đè giấy cũ." +
        ((l.acdanh || 0) >= 30 ? " Ở góc trên cùng có một tờ còn ướt mực, vẽ một khuôn mặt rất quen: là ngươi, giá " + so(Math.round((l.acdanh || 0) * 25 * gia())) + " linh thạch." : ""),
      lua: lua2,
    };
    return S().canh;
  };
  f.tnBat = function (id) {
    const p = W.ngId(id);
    if (!p || p.chet) return null;
    return W.danh({ ten: p.ten, anh: p.anh, dm: p.dm, lv: p.lv, kho: 1, loai: "nguoi", ng: p.id }, "tnXong", [id]);
  };
  sau.tnXong = (d, ch, id) => {
    const l = L(),
      p = W.ngId(id);
    const g = p ? H.thuongTN(p) : Math.round(200 * gia());
    l.tn = null;
    if (p) W.chetNg(p, "bị " + l.ten + " bắt theo lệnh truy nã", 1);
    l.lt += g;
    l.danhvong += 4;
    Q.tc("thien", 2);
    Q.tieng(l.ten + " lôi được " + (p ? p.ten : "kẻ bị truy nã") + " về trước cổng thành.");
    return G.kq("Ngươi kéo " + (p ? p.ten : "hắn") + " về tới cổng thành. Lính gác nhìn bức hoạ, nhìn ngươi, rồi chạy đi gọi quan.", ch.concat([["Thưởng " + so(g) + " linh thạch", 1], ["Danh vọng +4", 1]]));
  };
  const vt0 = W.viecTai;
  W.viecTai = function (n) {
    const r = vt0.apply(this, arguments),
      l = L(),
      t = T();
    try {
      if (!t || t.bc || !n || !r) return r;
      const v = (a, ten, mo, id, args, tat) => a && a.push([ten, mo || "", id, args || [], tat ? 1 : 0]);
      if (["thanh", "kinh", "tran"].includes(n.k)) v(r.K || r.A, "Xem bảng truy nã", (l.acdanh || 0) >= 30 ? "Có cả tên ngươi trên đó" : "Bắt kẻ ác lấy thưởng", "tnBang", []);
      if (l.tn) {
        const p = W.ngId(l.tn);
        if (p && !p.chet && p.o === n.id) v(r.A || r.K, "Bắt " + p.ten, "Kẻ bị truy nã đang ở đây, " + canh(p.lv), "tnBat", [p.id]);
      }
    } catch (e) {}
    return r;
  };

  /* ---------- nối vào năm ---------- */
  const mn0 = W.motNam;
  W.motNam = function (k) {
    const r = mn0.apply(this, arguments);
    try {
      const l = L(),
        t = T();
      if (l && t && !t.bc && l.nq) {
        xetDH();
        if ((l.acdanh || 0) >= 30 && W.choSan && W.choSan("ts")) {
          const n = pick(t.noi.filter((q) => W.dan(q))) || t.noi[0],
            p = W.taoNg({ o: n.id, lv: Math.min(79, lvTa() + ri(0, 2)), tam: "lanh" });
          p.thoSan = 1;
          W.themDuoi({ ten: p.ten, anh: p.anh, dm: p.dm, loai: "nguoi", lv: p.lv, kho: 1, ng: p.id, thoSan: 1 });
          W.tin("Một thợ săn tiền thưởng tên " + p.ten + " nhận lệnh truy nã ngươi.", 1);
        }
      }
    } catch (e) {
      if (typeof process !== "undefined" && process.env && process.env.TMLOI) throw e;
    }
    return r;
  };

  /* ---------- giao diện: thêm danh hiệu vào trang Tiếng tăm ---------- */
  H.ui = function (U) {
    const { chips, chip, esc } = U;
    const ch0 = U.TO.chuong;
    U.TO.chuong = function () {
      const r = ch0(),
        l = L(),
        ds = dsDH();
      if (!ds.length) return r;
      const h =
        "<h3>Danh hiệu</h3>" +
        chips(ds.map((k) => chip("v2T|dh|" + k, DH[k][0], l.dhChon === k)).join("")) +
        (l.dhChon && DH[l.dhChon] ? '<p class="gt">' + esc(DH[l.dhChon][1]) + ".</p>" : "");
      r[1] = r[1].replace("<h3>Tính cách</h3>", h + "<h3>Tính cách</h3>");
      return r;
    };
    U.HD.v2T = U.tren((a, b) => (a === "dh" ? H.chonDH(b) : null));
  };
  (root.TKMOD = root.TKMOD || []).push((U) => H.ui(U));

  root.TKV2 = H;
  if (typeof module !== "undefined") module.exports = H;
})(typeof window !== "undefined" ? window : globalThis);
