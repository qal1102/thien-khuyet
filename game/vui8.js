/* Thiên Khuyết: giả chết đổi danh tính, và những năm cuối khi thọ nguyên sắp cạn. */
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
    lua = (t, m, a) => [t, m, "v8Chon", a],
    nq = () => Q.nq(),
    tc = (k, v) => Q.tc && Q.tc(k, v);
  const cn = (c) => hang(Object.assign({ k: "chon", bg: "nhacu" }, c));
  const dau = (lv, p, a) => (Q.dau ? Q.dau(lv, p, "v8Chon", a) : may(Q.coDanh(lv)));
  const v8 = () => (L().v8 = L().v8 || {});
  const tenTa = () => L().dao || L().ten;
  const tenMoi = () => {
    const l = L(),
      ho = Array.isArray(D.HO) ? pick(D.HO) : "Vô",
      ds = l.gt === "f" ? D.TENF : D.TENM;
    return ho + " " + (Array.isArray(ds) ? pick(ds) : "Danh");
  };
  const biSan = () => {
    const l = L(),
      t = T(),
      kt = l.v4 && l.v4.kt;
    return (l.acdanh || 0) >= 40 || (t && t.phe.some((f) => (f.qh || 0) <= -60)) || !!kt || (t && t.tok.some((q) => q.thoSan));
  };

  /* ---------- giả chết ---------- */
  function moAn() {
    v8().anN = nq().nam;
    cn({
      txt: "Một lão già mù gõ cửa động phủ lúc nửa đêm: \"Đầu ngươi đang treo giá khắp thiên hạ. Lão biết cách làm một cái xác giống hệt ngươi, và một cái tên mới. Giá " + so(Math.round(800 * gia())) + " linh thạch.\"",
      lua: [
        lua("Giả chết, sống với tên mới", "Ác danh xoá sạch, người săn ngươi mất dấu. Danh vọng cũng mất phần lớn", ["an", "co"]),
        lua("Đuổi lão đi", "Ngươi không trốn ai cả", ["an", "khong"]),
      ],
    });
  }
  function lo() {
    const l = L(),
      a = v8().an;
    a.lo = nq().nam;
    const p = pick(T().ng.filter((q) => !q.chet && q.lv <= lvTa() && q.lv >= lvTa() - 8)) || null;
    cn({
      bg: "vankiem",
      txt: (p ? p.ten : "Một người lạ") + " nhìn ngươi rất lâu trong quán trọ, rồi buột miệng: \"" + a.cu + "? Không thể nào… ngươi chết rồi mà.\"",
      lua: [
        lua("Giết người diệt khẩu", "Bí mật được giữ, tay nhuốm máu", ["lo", "giet", p ? p.id : ""]),
        lua("Đưa tiền bịt miệng", "Mất " + so(Math.round(300 * gia())) + " linh thạch, chưa chắc kín", ["lo", "tien", p ? p.id : ""]),
        lua("Nhận lại tên cũ", "Thiên hạ biết ngươi còn sống", ["lo", "nhan", p ? p.id : ""]),
      ],
    });
  }

  /* ---------- thọ nguyên sắp cạn ---------- */
  function moTho() {
    const l = L();
    v8().thoR = l.r;
    const con = (l.con || []).filter((c) => !c.chet && !c.bo && c.tuoi >= 16),
      de = (l.de || []).filter((d) => !d.chet);
    const ls = [
      lua("Vào hiểm địa tìm Thọ Nguyên Quả", "Đánh với yêu thú canh quả, thắng thì sống thêm", ["tho", "qua"]),
      lua("Đốt thọ nguyên lấy tu vi", "Tu vi tăng vọt, thọ ngắn đi", ["tho", "dot"]),
    ];
    if (con.length || de.length) {
      const ai = con.length ? con.sort((a, b) => (b.lv || 0) - (a.lv || 0))[0] : de.sort((a, b) => b.lv - a.lv)[0];
      ls.push(lua("Truyền y bát cho " + ai.ten, "Dồn nửa đời tu vi cho người sau", ["tho", "truyen", ai.id, con.length ? "con" : "de"]));
    }
    ls.push(lua("Thuận theo trời", "Lòng nhẹ đi, sống nốt những năm còn lại", ["tho", "thuan"]));
    cn({
      bg: "muagat",
      txt: "Sáng nay ngươi nhổ được sợi tóc bạc thứ một trăm. Thọ nguyên chỉ còn " + so(Math.max(1, Math.round(G.thoMax() - l.tuoi))) + " năm, mà cửa ải trước mặt vẫn đóng.",
      lua: ls,
    });
  }

  G.v8Chon = function (k, a, b, c) {
    const l = L(),
      kq = G.kq,
      v = v8();
    if (k === "an") {
      if (a === "khong") return kq("Lão mù cười khan, chống gậy đi vào đêm tối.", []);
      const g = Math.round(800 * gia());
      if (l.lt < g) return kq("Ngươi không đủ tiền. Lão lắc đầu bỏ đi.", []);
      l.lt -= g;
      const cu = tenTa(),
        moi = tenMoi();
      v.an = { cu, moi, nam: nq().nam, lo: nq().nam };
      l.dao = moi;
      l.acdanh = 0;
      l.danhvong = Math.round((l.danhvong || 0) * 0.3);
      const t = T();
      t.phe.forEach((f) => {
        if ((f.qh || 0) < 0) f.qh = 0;
      });
      t.tok = t.tok.filter((q) => !q.thoSan);
      if (l.v4 && l.v4.kt) l.v4.kt.nam = nq().nam + 12;
      if (l.tn) delete l.tn;
      W.tin("Tin đồn khắp nơi: " + cu + " đã chết, xác cháy đen dưới chân núi.", 1);
      G.ghi && G.ghi("Giả chết, đổi tên thành " + moi);
      return kq("Ba ngày sau, người ta tìm thấy xác " + cu + " dưới chân núi. Cùng lúc đó, ở một trấn nhỏ cách nghìn dặm, có một tu sĩ lạ mặt tên " + moi + " thuê một căn nhà.", [["Mất " + so(g), 0], ["Ác danh xoá sạch", 1], ["Danh vọng còn lại 30%", 0]]);
    }
    if (k === "lo") {
      const p = b && W.ngId(b),
        A = v.an;
      if (!A) return kq("…", []);
      if (a === "giet") {
        if (p) {
          const w = dau(p.lv, p, ["lo", a, b]);
          if (w === null) return S().canh;
          if (!w) {
            l.mau = Math.min(l.mau, 0.35);
            A.lo = -1;
            l.dao = A.cu;
            l.acdanh += 15;
            W.tin(A.cu + " còn sống! Kẻ ấy vừa ra tay giết người để giữ bí mật mà không thành.", 1);
            return kq(p.ten + " thoát được, chạy đi khắp nơi kể lại. Tên mới của ngươi coi như vứt.", [["Lộ thân phận", 0]]);
          }
          W.chetNg ? W.chetNg(p, "bị diệt khẩu") : (p.chet = 1);
        }
        tc("thien", -6);
        if (root.TKV4 && root.TKV4.doiMa) root.TKV4.doiMa(8);
        return kq("Đêm ấy quán trọ cháy. Sáng ra, " + A.moi + " vẫn ngồi uống trà ở trấn bên.", [["Tâm ma +8", 0]]);
      }
      if (a === "tien") {
        const g = Math.min(l.lt, Math.round(300 * gia()));
        l.lt -= g;
        if (may(30)) A.lo = nq().nam - 5;
        return kq("Hắn nhận tiền, gật đầu lia lịa. Không ai biết miệng hắn kín tới đâu.", [["Mất " + so(g), 0]]);
      }
      l.dao = A.cu;
      A.lo = -1;
      l.danhvong += 10;
      W.tin(A.cu + " chưa chết. Kẻ ấy vừa tự mình nói ra, rồi đi tiếp như không có chuyện gì.", 1);
      G.ghi && G.ghi("Nhận lại tên " + A.cu);
      return kq("\"Đúng, là ta.\" Cả quán im phăng phắc. Ngươi trả tiền rượu rồi bước ra, lưng thẳng hơn mấy năm nay.", [["Lấy lại tên " + A.cu, 1]]);
    }
    if (k === "tho") {
      if (a === "qua") {
        const lv = Math.min(79, lvTa() + 2);
        const w = dau(lv, { ten: "Yêu thú canh Thọ Nguyên Quả", tam: "cuong" }, ["tho", a]);
        if (w === null) return S().canh;
        if (w) return kq("Quả chín đỏ trên cành, vỏ mỏng như giấy. Ngươi nuốt vào, nghe trong người tiếng xuân về.", G.ap("tho+20"));
        l.mau = Math.min(l.mau, 0.3);
        const y = Math.round(D.THO[l.r] * 0.04);
        l.thoThem = (l.thoThem || 0) - y;
        return kq("Yêu thú quá mạnh. Ngươi lết về, mất thêm mấy năm vì thương thế.", [["Thọ −" + so(y) + " năm", 0]]);
      }
      if (a === "dot") {
        const y = Math.round(D.THO[l.r] * 0.12);
        l.thoThem = (l.thoThem || 0) - y;
        return kq("Ngươi đốt thọ nguyên như đốt củi khô. Tóc bạc trắng trong một đêm, nhưng tu vi tràn ra khắp kinh mạch.", [["Thọ −" + so(y) + " năm", 0], ...G.ap("xp+160")]);
      }
      if (a === "truyen") {
        const ai = c === "con" ? (l.con || []).find((x) => x.id === b) : (l.de || []).find((x) => x.id === b);
        if (!ai) return kq("Người ấy không còn ở đây.", []);
        ai.lv = Math.min(79, (ai.lv || 0) + 4);
        ai.yBat = 1;
        l.xp = Math.round((l.xp || 0) * 0.5);
        tc("thien", 4);
        if (root.TKV4 && root.TKV4.doiMa) root.TKV4.doiMa(-20);
        G.ghi && G.ghi("Truyền y bát cho " + ai.ten);
        return kq("Ngươi đặt tay lên đỉnh đầu " + ai.ten + ", dồn sang nửa đời tu vi. " + ai.ten + " quỳ dưới đất rất lâu không đứng dậy.", [[ai.ten + " lên bốn bậc", 1], ["Tu vi còn một nửa", 0]]);
      }
      if (root.TKV4 && root.TKV4.doiMa) root.TKV4.doiMa(-30);
      tc("ngao", -3);
      return kq("Ngươi dọn một mảnh vườn sau động phủ, trồng mấy luống rau. Đêm ngủ ngon hơn bao giờ hết.", [["Tâm ma −30", 1]]);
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
        const v = v8(),
          n = nq(),
          y = Math.min(3, k || 1);
        if (S().hang.length <= 5 && !(n.lan && n.nam - n.lan < 1)) {
          let xong = false;
          const conLai = G.thoMax() - l.tuoi;
          if (l.r < 19 && v.thoR !== l.r && conLai > 0 && conLai < G.thoMax() * 0.12 && may(50 * y)) {
            moTho();
            xong = true;
          } else if (!v.an && l.r >= 2 && biSan() && (v.anN || -99) <= n.nam - 12 && may(6 * y)) {
            moAn();
            xong = true;
          } else if (v.an && v.an.lo >= 0 && v.an.lo <= n.nam - 8 && may(8 * y)) {
            lo();
            xong = true;
          }
          if (xong) n.lan = n.nam;
        }
      }
    } catch (e) {
      if (typeof process !== "undefined" && process.env && process.env.TMLOI) throw e;
    }
    return r;
  };
  if (V2 && V2.DH) V2.DH.vodanh = ["Vô Danh Khách", "Đã chết một lần trong mắt thiên hạ", { hp: 2, atk: 2 }, () => !!(L().v8 || {}).an];
})(typeof window !== "undefined" ? window : globalThis);
