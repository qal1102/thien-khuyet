/* Thiên Khuyết: tâm ma, bí cảnh mở theo mùa, kẻ thù truyền kiếp. */
(function (root) {
  const D = root.TKD || require("./data.js"),
    G = root.TKG || require("./engine.js"),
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
    canh = (lv) => G.canh(Math.floor(kep(lv, 0, 79) / 4), kep(lv, 0, 79) % 4),
    hang = (c) => S().hang.push(c),
    lua = (t, m, a) => [t, m, "v4Chon", a],
    tc = (k, v) => Q.tc(k, v),
    nq = () => Q.nq();
  const cn = (c) => hang(Object.assign({ k: "chon", bg: "nhacu" }, c));
  const dau = (lv, p, a) => (Q.dau ? Q.dau(lv, p, "v4Chon", a) : may(Q.coDanh(lv)));
  const thoMat = (pt) => {
    const l = L(),
      y = Math.round(D.THO[l.r] * pt / 100);
    l.thoThem = (l.thoThem || 0) - y;
    return ["Thọ −" + so(y) + " năm", 0];
  };

  /* thêm danh hiệu mới vào bảng của vui2 */
  if (V2 && V2.DH) {
    V2.DH.tamma = ["Đạo Tâm Như Kính", "Từng nhìn thẳng vào tâm ma mà không chớp mắt", { hp: 4 }, () => (L().v4 || {}).thangMa >= 1];
    V2.DH.oan = ["Người Khép Ân Oán", "Mối thù truyền kiếp đã có hồi kết", { atk: 4 }, () => (L().v4 || {}).hetOan >= 1];
    V2.DH.bicanh = ["Khách Bí Cảnh", "Ba lần vào bí cảnh, ba lần trở ra", { hp: 2, atk: 2 }, () => (L().v4 || {}).bc >= 3];
  }
  const v4 = () => (L().v4 = L().v4 || { tma: 0, bc: 0 });

  /* =================== TÂM MA =================== */
  const tamMa = () => v4().tma || 0;
  const doiMa = (v) => (v4().tma = kep(tamMa() + v, 0, 100));
  H.doiMa = doiMa;
  const cb0 = G.chuanBi;
  G.chuanBi = function (c) {
    const o = cb0.apply(this, arguments),
      m = L() && L().v4 && L().v4.tma;
    if (m >= 30) o.push(["Tâm ma quấy nhiễu", Math.min(1.5, 1 + (m - 20) / 160)]);
    return o;
  };
  const HINH = () => {
    const l = L(),
      ds = [];
    const k = l.v4 && l.v4.kt && W.ngId(l.v4.kt.id);
    if (k && !k.chet) ds.push(["kethu", k.ten, "Gương mặt của " + k.ten + " hiện ra, cười đúng kiểu hắn vẫn cười."]);
    const ny = (nq().boNy || []).slice(-1)[0];
    if (ny) ds.push(["ny", ny, "Bóng " + ny + " ngồi bên giường, hỏi đúng một câu năm xưa ngươi không trả lời."]);
    if ((nq().tc.thien || 0) < -30) ds.push(["oan", "những người ngươi đã giết", "Từng người ngươi giết bước ra khỏi bóng tối, đứng thành hàng, không nói gì."]);
    ds.push(["ta", "chính ngươi", "Một kẻ giống hệt ngươi ngồi đối diện, mặc áo ngươi mặc năm mười sáu tuổi, hỏi ngươi tu để làm gì."]);
    return pick(ds);
  };
  Q.SK.tamma = {
    dk: () => tamMa() >= 40 && !((nq().da.tamma || -99) > nq().nam - 6) && T() && !T().bc,
    w: () => 1.5 + (tamMa() - 40) / 20,
    mo() {
      nq().da.tamma = nq().nam;
      const [loai, ten, txt] = HINH();
      const ls = [
        lua("Đối mặt", "Ba hiệp với chính lòng mình. Thắng thì tâm sáng như gương", ["tamma", loai, ten, "dau"]),
        lua("Uống đan trấn tâm", "Mất " + so(Math.round(180 * gia())) + " linh thạch, ma tạm lui", ["tamma", loai, ten, "dan"]),
      ];
      if (tamMa() >= 80) ls.push(lua("Buông, để ma nhập", "Sức mạnh tăng vọt, nhưng không còn đường quay lại", ["tamma", loai, ten, "nhap"]));
      else ls.push(lua("Mặc kệ", "Ma sẽ quay lại, mạnh hơn", ["tamma", loai, ten, "ke"]));
      cn({ bg: "loi", txt: "Đang nhập định thì tâm ma hiện hình. " + txt + " Tâm ma đã tới mức " + Math.round(tamMa()) + "/100.", lua: ls });
      return true;
    },
  };

  /* =================== BÍ CẢNH THEO MÙA =================== */
  const TEN_BC = ["Huyễn Nguyệt Cốc", "Thanh Đồng Cổ Điện", "Vạn Táng Lâm", "Long Uyên Thuỷ Phủ", "Lạc Nhật Sa Hải", "Cửu U Băng Huyệt", "Thất Sát Kiếm Trủng"];
  const bcNay = () => {
    const t = T();
    return t && t.bc4 && t.bc4.het >= nq().nam ? t.bc4 : null;
  };
  const PHONG = [
    ["Hành lang sáng ánh ngọc", "Rộng rãi, dễ đi"],
    ["Hang tối có tiếng nước chảy", "Ẩm, khó nhìn"],
    ["Cầu đá treo trên vực", "Gió thổi rất mạnh"],
    ["Cửa đá khắc phù văn", "Còn hơi ấm của trận pháp"],
    ["Rừng cây hoá đá", "Lá rơi không chạm đất"],
  ];
  function moPhong() {
    const x = L().v4.bx,
      ba = PHONG.slice().sort(() => rnd() - 0.5).slice(0, 3);
    cn({
      bg: "mo",
      txt: x.ten + ", tầng " + (x.tang + 1) + "/3. Trước mặt có ba lối.",
      lua: ba.map((p) => lua(p[0], p[1], ["bc", "", "", "di"])).concat([lua("Rút ra ngoài", "Giữ những gì đã lấy được", ["bc", "", "", "ra"])]),
    });
  }
  Q.SK.bicanh = {
    dk: () => {
      const b = bcNay();
      return b && b.vao !== b.mo && !L().v4?.bx;
    },
    w: () => 3,
    mo() {
      const b = bcNay(),
        l = L();
      b.vao = b.mo;
      v4().bcTen = b.ten;
      v4().bcLv = b.lv;
      const lv = kep(b.lv, 0, 79);
      cn({
        bg: "mo",
        txt: b.ten + " đã mở cửa, chỉ mở đến hết năm sau. Người vào nhiều, người ra ít. Kẻ mạnh nhất đã vào là " + canh(lv) + ".",
        lua: [lua("Vào bí cảnh", "Ba tầng, càng sâu càng quý, càng nguy", ["bc", "", "", "vao"]), lua("Ở ngoài chờ người ra rồi mua lại đồ", "An toàn, giá đắt", ["bc", "", "", "mua"]), lua("Không đi", "", ["bc", "", "", "khong"])],
      });
      return true;
    },
  };

  /* =================== KẺ THÙ TRUYỀN KIẾP =================== */
  const kt = () => {
    const k = v4().kt,
      p = k && W.ngId(k.id);
    return p && !p.chet ? p : null;
  };
  H.lapKt = function (p, vi) {
    if (!p || v4().kt) return;
    v4().kt = { id: p.id, ten: p.ten, vi: vi || "một mối hận cũ", lan: 0, nam: nq().nam, thang: 0 };
    p.ktt = 1;
    p.qh = -100;
    Q.tieng && Q.tieng(p.ten + " thề rằng trên đời này chỉ có thể còn một trong hai người, hắn hoặc " + L().ten + ".");
    W.tin(p.ten + " đã trở thành kẻ thù truyền kiếp của ngươi.", 1);
    G.ghi && G.ghi("Kết thù truyền kiếp với " + p.ten);
  };
  function taoKt() {
    const t = T(),
      l = L();
    const n = pick(t.noi.filter((q) => W.dan(q))) || t.noi[0];
    const vi = pick(["ngươi cướp mất cơ duyên đời hắn", "ngươi làm hắn mất mặt trước cả tông môn", "sư phụ hắn chết trong một trận có ngươi", "người hắn thương chọn ngươi"]);
    const p = W.taoNg({ o: n.id, lv: Math.min(79, lvTa() + 1), tam: "cuong" });
    H.lapKt(p, vi);
  }
  Q.SK.kethu = {
    dk: () => kt() && !((v4().kt.nam || -99) > nq().nam - 5) && T() && !T().bc,
    w: () => 1.6,
    mo() {
      const p = kt(),
        l = L(),
        k = v4().kt;
      k.nam = nq().nam;
      const con = (l.con || []).filter((c) => !c.chet && !c.bo),
        ny = (nq().ny || []).map((id) => W.ngId(id)).filter((q) => q && !q.chet);
      const loai = pick(["phuc", "cuop", "chien"].concat(con.length || ny.length ? ["bat"] : []).concat(k.thang >= 2 ? ["chien", "chien"] : []));
      const co = Q.coDanh(p.lv);
      if (loai === "phuc")
        cn({
          bg: "vankiem",
          txt: "Trên đường núi, kiếm khí từ sau lưng chém tới. " + p.ten + " (" + canh(p.lv) + ") lại tìm tới. \"Lần này ngươi không thoát.\"",
          lua: [lua("Đánh", "Cơ hội " + co + "%", ["kt", p.id, "phuc", "danh"])]
            .concat(((l.v10 && l.v10.tran) || 0) >= 1 ? [lua("Dụ hắn vào trận đã bày sẵn", "Vào trận là chiếm lợi thế ngay hiệp đầu", ["kt", p.id, "phuc", "tran"])] : [])
            .concat([lua("Bỏ chạy", "Mất ít đồ, giữ được mạng", ["kt", p.id, "phuc", "chay"])]),
        });
      else if (loai === "cuop")
        cn({
          bg: "mo",
          txt: "Ngươi lần theo tin một gốc linh dược ngàn năm suốt ba tháng. Tới nơi, " + p.ten + " đã đứng đó, cầm gốc dược trên tay, cười: \"Lại chậm một bước.\"",
          lua: [lua("Giành lại", "Cơ hội " + co + "%", ["kt", p.id, "cuop", "danh"]), lua("Nuốt giận bỏ đi", "Tâm ma tăng", ["kt", p.id, "cuop", "di"])],
        });
      else if (loai === "bat") {
        const ai = con.length && (!ny.length || may(50)) ? ["con", con[0].ten] : ["ny", ny[0].ten];
        cn({
          bg: "nhacu",
          txt: "Một mảnh giấy cắm trên mũi phi tiêu: \"" + ai[1] + " đang ở chỗ ta. Một mình tới Hắc Phong Nhai.\" Chữ của " + p.ten + ".",
          lua: [
            lua("Một mình tới", "Cơ hội " + Q.coDanh(p.lv + 1) + "%, hắn có bày trận", ["kt", p.id, "bat", "toi", ai[0], ai[1]]),
            lua("Mang tiền chuộc", "Mất " + so(Math.round(600 * gia())) + " linh thạch", ["kt", p.id, "bat", "chuoc", ai[0], ai[1]]),
            lua("Không đi", ai[1] + " sẽ không bao giờ quên", ["kt", p.id, "bat", "bo", ai[0], ai[1]]),
          ],
        });
      } else
        cn({
          bg: "vankiem",
          txt: p.ten + " gửi chiến thư, hẹn trên đỉnh Vọng Nguyệt. Thiên hạ kéo tới xem chật núi. Đây là lần thứ " + (k.lan + 1) + " hai người đối mặt.",
          lua: [lua("Nhận chiến", "Cơ hội " + co + "%", ["kt", p.id, "chien", "danh"]), lua("Từ chối", "Thiên hạ cười ngươi sợ", ["kt", p.id, "chien", "tu"])],
        });
      return true;
    },
  };

  /* =================== XỬ LÝ LỰA CHỌN =================== */
  G.v4Chon = function (k, a, b, c, d, e) {
    const l = L(),
      kq = G.kq,
      v = v4();
    if (k === "tamma") {
      const ten = b;
      if (c === "dau") {
        const w = dau(lvTa(), { ten: "Tâm ma mang hình dạng " + ten, tam: "gian" }, ["tamma", a, b, c]);
        if (w === null) return S().canh;
        if (w) {
          doiMa(-45);
          v.thangMa = (v.thangMa || 0) + 1;
          tc("ngao", -3);
          G.ghi && G.ghi("Thắng tâm ma");
          return kq("Bóng ma vỡ ra như gương rơi. Ngươi mở mắt, thấy lòng mình trong như nước giếng sáng sớm.", [["Tâm ma −45", 1], ...G.ap("xp+50")]);
        }
        doiMa(10);
        l.mau = Math.min(l.mau, 0.35);
        return kq("Ngươi thua chính mình. Khi tỉnh lại, khoé miệng còn vết máu, tai còn tiếng cười.", [["Tâm ma +10", 0], ["Bị thương", 0]]);
      }
      if (c === "dan") {
        const g = Math.min(l.lt, Math.round(180 * gia()));
        l.lt -= g;
        doiMa(-15);
        return kq("Viên đan tan trong miệng, lạnh tới tận óc. Bóng ma mờ đi. Nó chưa đi, chỉ đang chờ.", [["Mất " + so(g), 0], ["Tâm ma −15", 1]]);
      }
      if (c === "nhap") {
        v.ma = 1;
        doiMa(-50);
        tc("thien", -25);
        l.acdanh += 20;
        return kq("Ngươi thôi chống cự. Bóng ma bước vào người ngươi như về nhà. Mắt ngươi đỏ lên, rồi không bao giờ hết đỏ nữa.", G.ap("atk+8 hp+4"));
      }
      doiMa(8);
      return kq("Ngươi quay mặt vào vách, giả như không thấy. Bóng ma ngồi xuống bên cạnh, kiên nhẫn.", [["Tâm ma +8", 0]]);
    }
    if (k === "bc") {
      const bc = bcNay();
      if (c === "khong") return kq("Ngươi nhìn người ta đi vào, rồi quay về động phủ.", []);
      if (c === "mua") {
        const g = Math.min(l.lt, Math.round(400 * gia()));
        l.lt -= g;
        return kq("Ba tháng sau, kẻ sống sót bước ra, mặt mày hốc hác. Ngươi mua lại món đồ đẹp nhất với giá cắt cổ.", [["Mất " + so(g), 0], ...G.ap("do:r1")]);
      }
      if (c === "vao") {
        G.luot(undefined, { im: 1 });
        l.v4.bx = { tang: 0, lv: bc ? bc.lv : v.bcLv === undefined ? lvTa() + 1 : v.bcLv, ten: v.bcTen || (bc && bc.ten) || "Vô Danh Cổ Cảnh" };
        moPhong();
        return kq("Ngươi bước vào " + l.v4.bx.ten + ". Cửa đá đóng lại sau lưng.", []);
      }
      const x = l.v4.bx;
      if (!x) return kq("Bí cảnh đã đóng.", []);
      if (c === "ra") {
        delete l.v4.bx;
        v.bc = (v.bc || 0) + 1;
        return kq("Ngươi lần theo đường cũ trở ra. Sau lưng, cửa bí cảnh rung lên.", []);
      }
      if (c === "danh") {
        const w = dau(x.lv + x.tang - 1, { ten: "Thủ vệ bí cảnh", tam: pick(["cuong", "lanh", "gian"]) }, ["bc", a, b, c]);
        if (w === null) return S().canh;
        if (w) {
          x.tang++;
          const r = G.ap(x.tang >= 3 ? "xp+90 do:r1 sach:r" : "xp+35 lt+" + 150 * x.tang + " do:r");
          if (x.tang >= 3) return xongBC(x, "Thủ vệ cuối cùng gục xuống. Sau lưng nó là một gian thạch thất, giữa phòng có bộ hài cốt ngồi xếp bằng, trước mặt để sẵn truyền thừa.", r);
          moPhong();
          return kq("Thủ vệ gục xuống. Ngươi lấy những gì nó canh giữ.", r);
        }
        delete l.v4.bx;
        l.mau = Math.min(l.mau, 0.3);
        v.bc = (v.bc || 0) + 1;
        return kq("Thủ vệ quá mạnh. Ngươi lết ra khỏi bí cảnh, máu thấm đỏ cửa đá.", [["Bị thương nặng", 0]]);
      }
      /* đi vào một phòng */
      const ra = pick(["kho", "kho", "canh", "bay", "gap"].concat(x.tang >= 1 ? ["canh"] : []));
      if (ra === "canh") {
        const lv = x.lv + x.tang - 1;
        return (S().canh = {
          k: "chon",
          bg: "vankiem",
          txt: "Một thủ vệ bằng đá đứng dậy khỏi bệ, mắt cháy lửa xanh. Nó là " + canh(lv) + ".",
          lua: [lua("Đánh", "Cơ hội " + Q.coDanh(lv) + "%", ["bc", "", "", "danh"]), lua("Rút ra ngoài", "Giữ những gì đã lấy được", ["bc", "", "", "ra"])],
        });
      }
      let txt, r;
      if (ra === "kho") {
        r = G.ap(x.tang >= 2 ? "xp+40 lt+400 do:r1" : "xp+25 lt+" + (180 + 120 * x.tang));
        txt = pick(["Một gian kho cũ, bình lọ đổ vỡ, nhưng vẫn còn vài món dùng được.", "Một cây linh thảo mọc giữa khe đá, ngươi nhổ cả rễ.", "Trên vách khắc mấy dòng tâm đắc của người xưa. Ngươi ngồi xuống chép."]);
      } else if (ra === "bay" && ((l.v10 && l.v10.tran) || 0) >= 2) {
        r = G.ap("xp+20 lt+" + (150 + 100 * x.tang));
        txt = "Sàn đá dưới chân có vân trận rất mảnh. Ngươi nhận ra ngay: một sát trận cổ. Ngươi gỡ từng nút, lấy luôn trận kỳ đem bán.";
      } else if (ra === "bay") {
        const m = Math.min(l.lt, Math.round(l.lt * 0.08));
        l.lt -= m;
        l.mau = Math.min(l.mau, 0.5);
        r = [["Trúng bẫy, mất máu", 0]].concat(m ? [["Rơi mất " + so(m) + " linh thạch", 0]] : []);
        txt = "Sàn đá sụp xuống. Ngươi bám được mép vực, túi càn khôn rách một góc.";
      } else {
        const p = W.taoNg({ o: (T().noi[0] || {}).id, lv: kep(x.lv - 1, 0, 79), tam: pick(["hien", "nghia", "gian"]) });
        r = [];
        txt = p.ten + " bị kẹt dưới một tảng đá, chân gãy. Hắn nhìn ngươi, rồi nhìn đống đồ hắn ôm trong lòng.";
        x.tang++;
        if (x.tang >= 3) return xongBC(x, txt + " Ngươi không kịp làm gì thì bí cảnh rung lên, đẩy tất cả ra ngoài.", r);
        return (S().canh = {
          k: "chon",
          bg: "mo",
          txt,
          lua: [
            lua("Cứu hắn", "Mất thời gian, được một người bạn", ["bcg", p.id, "", "cuu"]),
            lua("Lấy đồ của hắn", "Được của, mất đức", ["bcg", p.id, "", "cuop"]),
            lua("Đi tiếp", "", ["bcg", p.id, "", "di"]),
          ],
        });
      }
      x.tang++;
      if (x.tang >= 3) return xongBC(x, txt + " Phía trước là lối ra, ánh sáng ngoài trời chiếu vào.", r);
      moPhong();
      return kq(txt, r);
    }
    if (k === "bcg") {
      const p = W.ngId(a),
        x = l.v4.bx;
      if (c === "cuu" && p) {
        tc("thien", 4);
        W.themQh(p, 40);
        Q.gieo && Q.gieo("traon", ri(2, 6), { ai: p.id, ten: p.ten });
      }
      let r = [];
      if (c === "cuop" && p) {
        tc("thien", -6);
        tc("liem", -4);
        doiMa(6);
        r = G.ap("lt+350 do:r");
        if (may(35) && !v.kt) H.lapKt(p, "ngươi cướp đồ của hắn khi hắn gãy chân trong bí cảnh");
      }
      if (!x) return G.kq("Ngươi ra khỏi bí cảnh.", r);
      moPhong();
      return kq(c === "cuu" ? "Ngươi nắn lại chân cho " + (p ? p.ten : "hắn") + ". Hắn chắp tay, không nói được câu nào." : c === "cuop" ? "Ngươi đi, để lại tiếng chửi sau lưng." : "Ngươi bước qua, không ngoái lại.", r);
    }
    if (k === "kt") {
      const p = W.ngId(a),
        K = v.kt;
      if (!p || !K) return kq("Người đó không còn trên đời.", []);
      const lv = b === "bat" && c === "toi" ? p.lv + 1 : p.lv;
      if (c === "danh" || c === "toi" || c === "tran") {
        const w = Q.dau ? Q.dau(lv, p, "v4Chon", ["kt", a, b, c, d, e], c === "tran" ? { diem: 1 + Math.floor(((l.v10 && l.v10.tran) || 0) / 3), mo: p.ten + " đuổi theo vào hẻm núi, bước trúng trận nhãn. Sương trận dâng lên quanh hắn." } : null) : may(Q.coDanh(lv));
        if (w === null) return S().canh;
        K.lan++;
        if (w) {
          K.thang++;
          if (b === "chien" && K.thang >= 3) {
            return G.kq(p.ten + " quỳ một gối trên đỉnh núi, kiếm gãy làm đôi. Cả ngàn người im lặng chờ ngươi.", [], {
              k: "chon",
              bg: "vankiem",
              lua: [lua("Kết liễu", "Ân oán chấm dứt, máu trả máu", ["ktx", a, "", "giet"]), lua("Tha", "Hắn sẽ phải sống với thất bại này", ["ktx", a, "", "tha"])],
            });
          }
          tc("ngao", 2);
          l.danhvong += 4;
          const t =
            b === "bat"
              ? "Ngươi phá trận, đưa " + e + " về. " + p.ten + " ôm vết thương bỏ chạy."
              : b === "cuop"
                ? "Gốc linh dược về tay ngươi. " + p.ten + " bỏ đi, không quay đầu."
                : p.ten + " trúng một kiếm, bỏ chạy vào mây. Hắn sẽ quay lại.";
          return kq(t, G.ap(b === "cuop" ? "xp+45" : "xp+20"));
        }
        l.mau = Math.min(l.mau, 0.3);
        doiMa(6);
        p.lv = Math.min(79, p.lv + (may(50) ? 1 : 0));
        if (b === "bat") {
          if (d === "con") {
            const ch = (l.con || []).find((x) => x.ten === e);
            if (ch && !ch.chet) ch.di = l.luot + 8;
          }
          return kq("Trận pháp nuốt ngươi. Khi tỉnh lại, " + e + " đã bị mang đi chỗ khác" + (d === "con" ? ", mấy lượt nữa mới trốn về được. " : ". ") + p.ten + " để lại một câu: \"Lần sau.\"", [["Bị thương", 0], ["Tâm ma +6", 0]]);
        }
        return kq(p.ten + " đứng trên người ngươi, cười dài rồi bỏ đi. Hắn không giết ngươi. Đó là điều làm ngươi đau nhất.", [["Bị thương", 0], ["Tâm ma +6", 0]]);
      }
      if (c === "chay") {
        const g = Math.min(l.lt, Math.round(l.lt * 0.1));
        l.lt -= g;
        return kq("Ngươi ném lại túi càn khôn, độn thổ chạy. Sau lưng là tiếng cười của " + p.ten + ".", [["Mất " + so(g), 0]]);
      }
      if (c === "di") {
        doiMa(8);
        return kq("Ngươi quay lưng. Gốc linh dược ấy, về sau ngươi nghe nói đã giúp " + p.ten + " qua một lần độ kiếp.", [["Tâm ma +8", 0]]);
      }
      if (c === "chuoc") {
        const g = Math.min(l.lt, Math.round(600 * gia()));
        l.lt -= g;
        return kq(e + " về nhà, gầy rộc. " + p.ten + " đếm tiền ngay trước mặt ngươi.", [["Mất " + so(g), 0]]);
      }
      if (c === "bo") {
        doiMa(14);
        tc("tinh", -8);
        if (d === "ny") {
          const q = (nq().ny || []).map((id) => W.ngId(id)).find((x) => x && x.ten === e);
          if (q) {
            nq().ny = nq().ny.filter((id) => id !== q.id);
            (nq().boNy = nq().boNy || []).push(q.ten);
          }
        } else {
          const ch = (l.con || []).find((x) => x.ten === e);
          if (ch) ch.bo = 1;
        }
        return kq("Ngươi không đi. Mấy tháng sau " + e + " được thả, đi ngang qua ngươi như đi qua một người lạ.", [["Tâm ma +14", 0]]);
      }
      if (c === "tu") {
        tc("ngao", -4);
        l.danhvong = Math.max(0, l.danhvong - 6);
        doiMa(5);
        return kq("Ngươi không lên núi. Từ hôm ấy, trong các quán trà, người ta kể chuyện về " + p.ten + ", không ai kể về ngươi.", [["Danh vọng −6", 0]]);
      }
    }
    if (k === "ktx") {
      const p = W.ngId(a);
      v.hetOan = (v.hetOan || 0) + 1;
      delete v.kt;
      doiMa(-30);
      if (c === "giet") {
        if (p) W.chetNg(p, "ngã dưới kiếm của " + l.ten, 1);
        tc("thien", -3);
        l.danhvong += 10;
        G.ghi && G.ghi("Kết liễu kẻ thù truyền kiếp " + (p ? p.ten : ""));
        if (may(40) && p) Q.gieo && Q.gieo("baothu", ri(3, 8), { ten: "đồ đệ của " + p.ten });
        return kq("Một kiếm. Bao nhiêu năm thù hận đổ xuống đỉnh núi cùng với máu. Ngươi thấy nhẹ, rồi thấy trống.", G.ap("xp+60"));
      }
      if (p) {
        p.ktt = 0;
        W.themQh(p, 60);
      }
      tc("thien", 6);
      tc("ngao", -2);
      l.danhvong += 14;
      G.ghi && G.ghi("Tha cho kẻ thù truyền kiếp " + (p ? p.ten : ""));
      return kq("Ngươi tra kiếm vào vỏ, quay lưng xuống núi. Mười năm sau, có người kể " + (p ? p.ten : "hắn") + " đã bế quan, tu tâm, và không bao giờ nhắc tên ngươi bằng giọng hằn học nữa.", G.ap("xp+40"));
    }
    return kq("…", []);
  };
  function xongBC(x, txt, r) {
    const l = L();
    delete l.v4.bx;
    v4().bc = (v4().bc || 0) + 1;
    G.ghi && G.ghi("Đi qua ba tầng " + x.ten);
    return G.kq(txt, r.concat(G.ap("xp+40")));
  }

  /* =================== NỐI VÀO NĂM =================== */
  const mn0 = W.motNam;
  W.motNam = function (k) {
    const r = mn0.apply(this, arguments);
    try {
      const l = L(),
        t = T();
      if (l && t && !t.bc && l.nq) {
        const v = v4(),
          n = nq(),
          tcn = n.tc,
          cdTong = Object.values(n.cd || {}).reduce((a, b) => a + b, 0),
          y = Math.min(3, k || 1);
        /* tâm ma trôi theo cách sống */
        let dm = -0.5;
        if ((tcn.thien || 0) < -30) dm += 1.5;
        if ((tcn.thien || 0) > 30) dm -= 0.7;
        if (cdTong >= 80) dm += 1.2;
        if (v.kt) dm += 0.4;
        if (l.giaThu && l.giaThu.length) dm += 0.4;
        if (v.ma) dm += 0.6;
        doiMa(dm * y);
        /* bí cảnh mở theo mùa */
        if (!bcNay() && n.nam >= (t.bc4n || 0) && l.luot - (v.bcL === undefined ? -99 : v.bcL) >= 18 && may(18 * y)) {
          v.bcL = l.luot;
          t.bc4 = { ten: pick(TEN_BC), mo: n.nam, het: n.nam + 1, lv: kep(lvTa() + ri(-1, 1), 0, 79) };
          t.bc4n = n.nam + ri(5, 9);
          W.tin(t.bc4.ten + " vừa mở cửa. Tu sĩ khắp nơi đổ về.", 1);
        }
        /* kẻ thù truyền kiếp */
        if (!v.kt && !v.hetOan && l.r >= 2) {
          const co = n.moi.some((m) => m.k === "baothu") || (l.acdanh || 0) > 20 || (tcn.ngao || 0) > 30;
          if (may((co ? 7 : 2) * y)) taoKt();
        }
        const p = v.kt && W.ngId(v.kt.id);
        if (v.kt && (!p || p.chet)) {
          W.tin("Tin báo về: " + v.kt.ten + " đã chết. Không phải dưới tay ngươi.", 1);
          G.ghi && G.ghi(v.kt.ten + " chết, mối thù truyền kiếp bỏ dở");
          delete v.kt;
          doiMa(5);
        } else if (p) {
          /* kẻ thù luôn bám sát ngươi */
          const dich = Math.min(79, lvTa() + (v.kt.thang >= 2 ? 1 : 0));
          if (p.lv < dich - 1) p.lv = dich - 1;
          else if (p.lv < dich && may(40)) p.lv++;
          p.tu = Math.min(p.tu || 20, (l.tuoi || 20) + 10);
        }
        /* ba mạch chính không phải xếp hàng với các chuyện vặt */
        if (S().hang.length <= 5 && !(n.lan && n.nam - n.lan < 1)) {
          for (const [sk, pc] of [["bicanh", 70], ["kethu", 18], ["tamma", 30]]) {
            let ok = false;
            try {
              ok = Q.SK[sk].dk() && may(pc * y);
            } catch (e) {}
            if (ok && Q.SK[sk].mo()) {
              n.lan = n.nam;
              break;
            }
          }
        }
      }
    } catch (e) {
      if (typeof process !== "undefined" && process.env && process.env.TMLOI) throw e;
    }
    return r;
  };

  /* bỏ người thương thì người ấy thành bóng tâm ma */
  /* =================== GIAO DIỆN =================== */
  H.ui = function (U) {
    const { esc } = U;
    const ch0 = U.TO.chuong;
    U.TO.chuong = function () {
      const r = ch0(),
        l = L(),
        v = l.v4;
      if (!v) return r;
      const m = Math.round(v.tma || 0),
        p = v.kt && W.ngId(v.kt.id);
      let h = "";
      if (m >= 10)
        h +=
          '<p class="gt">Tâm ma <b>' +
          m +
          "/100</b>" +
          (m >= 30 ? ". Đang làm độ kiếp khó hơn." : ".") +
          (v.ma ? " Ma đã nhập." : "") +
          "</p>";
      if (p && !p.chet) h += '<p class="gt">Kẻ thù truyền kiếp: <b>' + esc(p.ten) + "</b>, " + esc(canh(p.lv)) + ". Vì " + esc(v.kt.vi) + ". Đã đối mặt " + v.kt.lan + " lần, thắng " + v.kt.thang + ".</p>";
      const b = bcNay();
      if (b) h += '<p class="gt">' + esc(b.ten) + " đang mở cửa.</p>";
      if (h) r[1] = r[1].replace("<h3>Tính cách</h3>", "<h3>Trong lòng</h3>" + h + "<h3>Tính cách</h3>");
      return r;
    };
  };
  (root.TKMOD = root.TKMOD || []).push((U) => H.ui(U));
  root.TKV4 = H;
  if (typeof module !== "undefined") module.exports = H;
})(typeof window !== "undefined" ? window : globalThis);
