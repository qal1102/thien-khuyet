/* Thiên Khuyết: lời tiên tri của Thiên Cơ Các thành thật theo cách ngươi chọn, và tin tức từ cố hương. */
(function (root) {
  const D = root.TKD || require("./data.js"),
    G = root.TKG || require("./engine.js"),
    W = root.TKW || require("./gioi.js");
  const Q = root.TKNQ || require("./nhanqua.js");
  const V2 = root.TKV2 || (typeof require !== "undefined" ? require("./vui2.js") : null);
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
    lua = (t, m, a) => [t, m, "v11Chon", a],
    nq = () => Q.nq(),
    tc = (k, v) => Q.tc && Q.tc(k, v),
    ma = (v) => root.TKV4 && root.TKV4.doiMa && root.TKV4.doiMa(v);
  const cn = (c) => hang(Object.assign({ k: "chon", bg: "nhacu" }, c));
  const v11 = () => (L().v11 = L().v11 || {});
  const HUONG = ["phương bắc", "phương nam", "phía đông", "phía tây"];

  /* ---------- thiên cơ ---------- */
  function moTienTri() {
    const v = v11(),
      k = may(55) ? "hoa" : "phuc",
      sau = ri(3, 8),
      h = pick(HUONG);
    v.tcN = nq().nam;
    v.tc = { k, nam: nq().nam + sau, h, bua: 0, giai: 0, tim: 0 };
    const g = Math.round(220 * gia());
    if (k === "hoa")
      cn({
        bg: "nhacu",
        txt: "Một đạo sĩ áo xám của Thiên Cơ Các chặn đường, nhìn ngươi rất lâu rồi nói: \"Trong khoảng " + sau + " năm nữa, ở " + h + ", ngươi gặp một kiếp nạn máu. Tin hay không tuỳ ngươi.\"",
        lua: [
          lua("Mua bùa hộ thân của lão", "Mất " + so(g) + " linh thạch. Lúc nạn tới, ngươi chiếm thế trước", ["tt", "bua", g]),
          lua("Hỏi cách hoá giải", "Lão bảo làm một việc thiện lớn", ["tt", "giai", 0]),
          lua("Cười cho qua", "Số mệnh nằm trong tay ta", ["tt", "cuoi", 0]),
        ],
      });
    else
      cn({
        bg: "nhacu",
        txt: "Đạo sĩ áo xám của Thiên Cơ Các bấm đốt ngón tay, mặt dần giãn ra: \"Trong khoảng " + sau + " năm, ở " + h + ", có một phần cơ duyên đang chờ chủ. Đi tìm thì được nhiều, ngồi đợi thì được ít.\"",
        lua: [lua("Trả quẻ và ghi nhớ", "Mất " + so(Math.round(g / 2)) + " linh thạch", ["tt", "tim", Math.round(g / 2)]), lua("Cười cho qua", "", ["tt", "cuoi", 0])],
      });
  }
  function ung() {
    const l = L(),
      v = v11(),
      c = v.tc;
    v.tc = null;
    if (c.k === "phuc") {
      const nhieu = c.tim;
      hang({
        k: "kq",
        bg: "mo",
        txt: nhieu
          ? "Đúng " + c.h + ", đúng năm ấy. Ngươi lần theo lời quẻ, tìm thấy một động phủ cổ chưa ai đặt chân tới."
          : "Năm ấy, một người lạ ở " + c.h + " gửi tới cho ngươi một chiếc hộp gỗ, nói là của ai đó dặn lại. Ngươi chợt nhớ lời quẻ năm nào.",
        ch: G.ap(nhieu ? "xp+70 lt+500 do:r1" : "xp+30 lt+200"),
      });
      return;
    }
    if (c.giai >= 2) {
      hang({ k: "kq", bg: "nhacu", txt: "Năm ấy ở " + c.h + ", có một đám người bịt mặt đợi ngươi ở cửa ải. Chúng nhìn ngươi, nhìn nhau, rồi lặng lẽ rút đi. Ngươi không bao giờ biết vì sao.", ch: [["Kiếp nạn đã qua", 1]] });
      G.ghi && G.ghi("Thoát một kiếp nạn đã được báo trước");
      return;
    }
    const kt = l.v4 && l.v4.kt && W.ngId(l.v4.kt.id),
      lv = kt && !kt.chet ? kt.lv : Math.min(79, lvTa() + 1);
    cn({
      bg: "vankiem",
      txt: "Đúng " + c.h + ", đúng năm ấy. " + (kt && !kt.chet ? kt.ten + " đứng chờ giữa đường, như đã biết trước ngươi sẽ đi qua." : "Một nhóm sát thủ áo đen từ hai bên vách núi lao xuống.") + " Lời quẻ năm nào vang lên trong đầu.",
      lua: [lua("Đánh", "Cơ hội " + Q.coDanh(lv) + "%" + (c.bua ? ", có bùa hộ thân" : ""), ["nan", lv, c.bua ? 1 : 0, kt && !kt.chet ? kt.id : ""])],
    });
  }

  /* ---------- cố hương ---------- */
  const que = () => {
    const l = L(),
      t0 = l.tgs && l.tgs[0];
    return t0 && t0.noi.find((n) => n.que);
  };
  function tinQue() {
    const v = v11(),
      q = que(),
      l = L();
    v.queN = nq().nam;
    if (!q) return false;
    const ds = ["mo", "ban"];
    if (!q.mat) ds.push("nan", "nan");
    if (!q.mat && (l.r || 0) >= 3) ds.push("tu");
    const loai = pick(ds);
    if (loai === "nan")
      cn({
        bg: "nhacu",
        txt: "Một lá thư nhàu nát tới tay ngươi, chữ run run của trưởng làng " + q.ten + ": yêu thú kéo về, đã có người chết, xin ngươi nhớ tới chỗ mình sinh ra.",
        lua: [lua("Về cứu làng", "Đánh một trận ở quê", ["que", "cuu"]), lua("Gửi tiền nhờ người khác lo", "Mất " + so(Math.round(300 * gia())) + " linh thạch", ["que", "tien"]), lua("Không về", "Đường xa, việc nhiều", ["que", "bo"])],
      });
    else if (loai === "mo")
      cn({
        bg: "muagat",
        txt: "Tiết thanh minh. Ngươi chợt nhớ ra đã bao nhiêu năm chưa về thắp hương cho cha mẹ ở " + q.ten + ".",
        lua: [lua("Về thắp hương", "Mất ít thời gian. Lòng nhẹ đi", ["que", "mo"]), lua("Để năm sau", "", ["que", "hen"])],
      });
    else if (loai === "ban") {
      const ten = (Array.isArray(D.HO) ? pick(D.HO) : "Lý") + " " + (Array.isArray(D.TENM) ? pick(D.TENM) : "Nhị");
      cn({
        bg: "nhacu",
        txt: ten + ", thằng bạn cùng chăn trâu ở " + q.ten + " ngày xưa, tìm tới tận động phủ. Râu tóc đã bạc, tay chai sạn. Nó hỏi vay một khoản để cưới vợ cho con.",
        lua: [lua("Cho luôn, không cần trả", "Mất " + so(Math.round(150 * gia())) + " linh thạch", ["que", "cho"]), lua("Cho mượn có giấy tờ", "Mất ít hơn, tình cảm cũng ít hơn", ["que", "muon"]), lua("Nói là không nhớ nó", "", ["que", "quen"])],
      });
    } else
      cn({
        bg: "nhacu",
        txt: "Người " + q.ten + " góp tiền dựng một ngôi miếu nhỏ đầu làng, trong miếu đặt tượng ngươi, hương khói quanh năm. Họ xin ngươi về khai quang.",
        lua: [lua("Về khai quang", "Dân làng mừng như hội", ["que", "mieu"]), lua("Bảo họ dỡ đi", "Ngươi chưa chết, thờ cái gì", ["que", "do"])],
      });
    return true;
  }

  G.v11Chon = function (k, a, b, c) {
    const l = L(),
      kq = G.kq,
      v = v11(),
      q = que();
    if (k === "tt") {
      const T0 = v.tc;
      if (!T0) return kq("Đạo sĩ đã đi.", []);
      if (a === "cuoi") {
        tc("ngao", 2);
        return kq("Ngươi cười. Đạo sĩ cũng cười, rồi chống gậy đi, không ngoái lại.", []);
      }
      const g = Math.min(l.lt, +b || 0);
      l.lt -= g;
      if (a === "bua") T0.bua = 1;
      if (a === "tim") T0.tim = 1;
      if (a === "giai") {
        T0.giai = 1;
        return kq("\"Cứu một trăm người, hoặc tha một kẻ đáng chết.\" Lão nói xong thì biến mất giữa đám đông.", [["Nhớ lời hoá giải", 1]]);
      }
      return kq(a === "bua" ? "Lá bùa vàng gấp tam giác, ấm như hơi người. Ngươi giắt vào trong áo." : "Đạo sĩ nhận tiền, nói thêm một câu: \"Nhớ lấy phương hướng.\"", g ? [["Mất " + so(g), 0]] : []);
    }
    if (k === "nan") {
      const lv = +a,
        p = c && W.ngId(c);
      const w = Q.dau ? Q.dau(lv, p || { ten: "Sát thủ áo đen", tam: "gian" }, "v11Chon", [k, a, b, c], +b ? { diem: 1, mo: "Lá bùa trong áo nóng rực lên, đẩy lùi đòn đánh lén đầu tiên." } : null) : may(Q.coDanh(lv));
      if (w === null) return S().canh;
      if (w) return kq("Kiếp nạn qua đi trong máu. Ngươi đứng giữa đường núi, thở dốc, nhớ lại gương mặt đạo sĩ áo xám.", G.ap("xp+35"));
      l.mau = Math.min(l.mau, 0.3);
      return kq("Lời quẻ không sai. Ngươi sống sót, nhưng nằm liệt mấy tháng.", [["Bị thương nặng", 0]]);
    }
    if (k === "que") {
      if (a === "cuu") {
        const lv = Math.max(0, Math.min(lvTa(), (q && q.lv + 4) || 4));
        const w = Q.dau ? Q.dau(lv, { ten: "Thú vương", tam: "cuong" }, "v11Chon", [k, a, b, c]) : may(Q.coDanh(lv));
        if (w === null) return S().canh;
        tc("thien", 5);
        if (w) {
          v.anQue = (v.anQue || 0) + 1;
          return kq("Ngươi về tới đúng lúc. Thú vương ngã xuống trước cổng làng, đám trẻ con chạy ra sờ vào bộ lông nó. Có một bà cụ nhận ra ngươi, gọi ngươi bằng cái tên hồi nhỏ.", G.ap("danhvong+8 van+1"));
        }
        l.mau = Math.min(l.mau, 0.35);
        return kq("Ngươi đuổi được bầy thú nhưng không giết được con đầu đàn. Làng còn, người mất mấy nhà.", [["Bị thương", 0]]);
      }
      if (a === "tien") {
        const g = Math.min(l.lt, Math.round(300 * gia()));
        l.lt -= g;
        return kq("Tiền tới, người ta thuê được tán tu về giữ làng. Thư cảm ơn viết rất lịch sự.", [["Mất " + so(g), 0]]);
      }
      if (a === "bo") {
        ma(6);
        tc("thien", -2);
        if (q && may(50)) {
          q.mat = 1;
          W.tin(q.ten + ", quê của ngươi, đã bị yêu thú san phẳng.", 1);
          return kq("Mùa thu năm ấy, có tin " + q.ten + " không còn nữa. Ngươi đọc xong, gấp thư lại, ngồi rất lâu.", [["Tâm ma +6", 0]]);
        }
        return kq("Làng tự lo được. Nhưng trong thư sau, không ai nhắc tên ngươi nữa.", [["Tâm ma +6", 0]]);
      }
      if (a === "mo") {
        G.luot && G.luot(undefined, { im: 1 });
        ma(-12);
        return kq("Cỏ trên mộ đã cao ngang gối. Ngươi nhổ từng nắm, rồi ngồi đó tới khi trăng lên.", [["Tâm ma −12", 1]]);
      }
      if (a === "hen") return kq("Năm sau, rồi năm sau nữa.", []);
      if (a === "cho") {
        const g = Math.min(l.lt, Math.round(150 * gia()));
        l.lt -= g;
        tc("thien", 3);
        return kq("Nó cầm tiền, cúi đầu rất thấp. Lúc đi tới cổng còn quay lại: \"Hồi nhỏ mày cũng tốt như vậy.\"", [["Mất " + so(g), 0]]);
      }
      if (a === "muon") {
        const g = Math.min(l.lt, Math.round(80 * gia()));
        l.lt -= g;
        return kq("Nó ký tên rất chậm. Ngươi biết khoản này sẽ không bao giờ về.", [["Mất " + so(g), 0]]);
      }
      if (a === "quen") {
        tc("thien", -3);
        tc("ngao", 3);
        return kq("Nó nhìn ngươi một lúc, gật đầu, rồi xin lỗi vì đã nhận nhầm người.", []);
      }
      if (a === "mieu") {
        G.luot && G.luot(undefined, { im: 1 });
        v.mieu = 1;
        return kq("Cả làng đốt pháo, mổ lợn. Ngươi nhìn bức tượng không giống mình chút nào, mà vẫn thấy cổ họng nghèn nghẹn.", G.ap("danhvong+6 van+1"));
      }
      tc("ngao", -2);
      return kq("Họ dỡ miếu đi, nhưng mỗi tết vẫn có người lén thắp hương chỗ nền cũ.", []);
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
        const v = v11(),
          n = nq(),
          y = Math.min(3, k || 1);
        /* làm việc thiện lớn thì hoá giải */
        if (v.tc && v.tc.giai && (n.tc.thien || 0) > (v.tc.thien0 === undefined ? (v.tc.thien0 = n.tc.thien || 0) : v.tc.thien0) + 8) v.tc.giai = 2;
        if (S().hang.length <= 5 && !(n.lan === n.nam)) {
          let xong = false;
          if (v.tc && n.nam >= v.tc.nam) {
            ung();
            xong = true;
          } else if (!v.tc && (v.tcN || -99) <= n.nam - 25 && l.r >= 1 && may(8 * y)) {
            moTienTri();
            xong = true;
          } else if (t.g === 0 && (v.queN || -99) <= n.nam - 12 && may(9 * y)) xong = tinQue();
          else if (t.g > 0 && (v.queN || -99) <= n.nam - 40 && may(4 * y)) xong = tinQue();
        }
      }
    } catch (e) {
      if (typeof process !== "undefined" && process.env && process.env.TMLOI) throw e;
    }
    return r;
  };
  if (V2 && V2.DH) V2.DH.queHuong = ["Con Của Làng", "Quê nhà còn nhớ, và ngươi cũng nhớ quê nhà", { hp: 3 }, () => (L().v11 || {}).anQue >= 1 || (L().v11 || {}).mieu];
})(typeof window !== "undefined" ? window : globalThis);
