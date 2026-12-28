/* Thiên Khuyết: đoạt xá khi thân chết mà nguyên anh còn, và phân thân đi làm việc thay ngươi. */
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
    canh = (lv) => G.canh(Math.floor(kep(lv, 0, 79) / 4), kep(lv, 0, 79) % 4),
    hang = (c) => S().hang.push(c),
    lua = (t, m, a) => [t, m, "v9Chon", a],
    nq = () => Q.nq(),
    tc = (k, v) => Q.tc && Q.tc(k, v),
    ma = (v) => root.TKV4 && root.TKV4.doiMa && root.TKV4.doiMa(v);
  const cn = (c) => hang(Object.assign({ k: "chon", bg: "nhacu" }, c));
  const v9 = () => (L().v9 = L().v9 || {});
  const rMin = () => {
    const t = T();
    return t ? [0, 5, 9][t.g] || 0 : 0;
  };

  /* ---------- đoạt xá ---------- */
  const tiep0 = G.tiep;
  G.tiep = function () {
    const st = S(),
      l = st.L;
    try {
      if (l && l.lyDo && !st.hang.length && !(st.canh && (st.canh.k === "chon" || st.canh.k === "het")) && l.r >= 3 && !l.ket && !/viên mãn/.test(l.lyDo) && !v9().dx && l.nq) {
        const v = v9();
        v.cho = l.lyDo;
        l.lyDo = null;
        const ls = [
          lua("Đoạt xá một thiếu niên thiên tư tốt", "Sống lại trong thân trẻ, tu vi rơi một cảnh giới. Đây là tội ác", ["dx", "tre"]),
          lua("Nhập vào thân một kẻ vừa chết", "Thân già yếu, tu vi rơi một cảnh giới, không hại ai", ["dx", "xac"]),
          lua("Buông tay", "Để kiếp này khép lại", ["dx", "buong"]),
        ];
        st.canh = {
          k: "chon",
          bg: "loi",
          txt: "Thân xác ngươi vỡ vụn, " + v.cho + ". Nhưng nguyên anh vẫn còn, nhỏ bằng nắm tay, run rẩy giữa gió. Nó còn đủ sức cho một lần cuối.",
          lua: ls,
        };
        return st.canh;
      }
    } catch (e) {
      if (typeof process !== "undefined" && process.env && process.env.TMLOI) throw e;
    }
    return tiep0.apply(this, arguments);
  };
  function songLai(tuoi) {
    const l = L(),
      v = v9();
    v.dx = (v.dx || 0) + 1;
    v.cho = null;
    l.r = Math.max(rMin(), l.r - 1);
    l.t = 0;
    l.xp = 0;
    l.tuoi = tuoi;
    l.thoThem = 0;
    l.menh = 1;
    l.mau = 1;
    l.tat = 0;
  }

  /* ---------- phân thân ---------- */
  const pt = () => v9().pt;
  const VIEC = {
    thao: ["Đi hái linh thảo ở vùng hoang", "Mang về linh thạch và nguyên liệu", 2, 10],
    luyen: ["Đi lịch luyện", "Phân thân mạnh lên, hợp lại thì tu vi tăng", 3, 22],
    tham: ["Đi dò la tin tức thiên hạ", "Biết trước bí cảnh và kẻ thù", 2, 8],
  };
  function hoiViec() {
    const p = pt();
    p.hoi = nq().nam;
    cn({
      bg: "nhacu",
      txt: "Phân thân của ngươi ngồi đối diện, giống ngươi như đúc, chỉ có ánh mắt hơi khác. \"Ta đi làm gì đây?\"",
      lua: Object.keys(VIEC)
        .map((k) => lua(VIEC[k][0], VIEC[k][1] + ". Đi " + VIEC[k][2] + " năm, có thể không về", ["pt", k]))
        .concat([lua("Thu phân thân về", "Hợp lại, lấy hết những gì nó học được", ["pt", "thu"])]),
    });
  }
  function veViec() {
    const l = L(),
      p = pt(),
      k = p.viec;
    p.viec = null;
    p.hoi = nq().nam;
    if (may(VIEC[k][3] + Math.max(0, lvTa() - p.lv) * -2 + 4)) {
      delete v9().pt;
      l.xp = Math.round((l.xp || 0) * 0.85);
      l.mau = Math.min(l.mau, 0.5);
      ma(10);
      hang({ k: "kq", bg: "loi", txt: "Giữa đêm, ngực ngươi nhói lên như bị dao đâm. Ở một nơi rất xa, phân thân của ngươi vừa bị giết. Ngươi biết, vì ngươi thấy được khoảnh khắc cuối cùng của nó.", ch: [["Mất phân thân, tu vi −15%", 0], ["Tâm ma +10", 0]] });
      return;
    }
    if (k === "thao") hang({ k: "kq", bg: "nhacu", txt: "Phân thân về, áo rách, giỏ đầy linh thảo.", ch: G.ap("lt+" + 350 + " xp+15") });
    else if (k === "luyen") {
      p.lv = Math.min(lvTa(), p.lv + 2);
      p.xp = (p.xp || 0) + 1;
      hang({ k: "kq", bg: "vankiem", txt: "Phân thân về, người đầy sẹo mới, ánh mắt sắc hơn. Nó đã " + canh(p.lv) + ".", ch: [["Phân thân mạnh lên", 1]] });
    } else {
      const t = T();
      if (!t.bc4 || t.bc4.het < nq().nam) t.bc4n = nq().nam;
      const kt = l.v4 && l.v4.kt;
      hang({ k: "kq", bg: "nhacu", txt: "Phân thân kể lại những gì nó nghe được: một bí cảnh sắp mở" + (kt ? ", và " + kt.ten + " đang ở đâu, làm gì" : "") + ".", ch: [["Bí cảnh sẽ sớm mở", 1]].concat(kt ? [["Biết tung tích " + kt.ten, 1]] : []) });
      if (kt) kt.nam = Math.max(kt.nam || 0, nq().nam);
    }
  }

  G.v9Chon = function (k, a) {
    const l = L(),
      kq = G.kq,
      v = v9();
    if (k === "dx") {
      if (a === "buong" || !v.cho) {
        l.lyDo = v.cho || l.lyDo || "nguyên anh tan biến";
        v.cho = null;
        v.dx = 9;
        S().canh = null;
        S().hang = [];
        return G.tiep();
      }
      if (a === "tre") {
        songLai(16);
        tc("thien", -35);
        l.acdanh = (l.acdanh || 0) + 25;
        ma(35);
        G.ghi && G.ghi("Đoạt xá thân một thiếu niên, sống lại");
        W.tin("Ở một trấn nhỏ, một thiếu niên thiên tài bỗng đổi tính sau một đêm sốt cao.", 1);
        return kq("Nguyên anh lao vào thân thể đang ngủ của một thiếu niên. Một tiếng hét rất ngắn, rồi im. Sáng ra, ngươi mở mắt bằng đôi mắt mười sáu tuổi. Chủ cũ của nó, ngươi vẫn nghe tiếng khóc đâu đó rất sâu.", [["Sống lại, tu vi " + canh(lvTa()), 1], ["Ác danh +25", 0], ["Tâm ma +35", 0]]);
      }
      songLai(52);
      tc("thien", -4);
      ma(12);
      G.ghi && G.ghi("Nhập vào xác một người vừa chết, sống lại");
      return kq("Một tiều phu vừa trút hơi thở cuối bên đường. Nguyên anh chui vào, lay động trái tim đã ngừng. Thân này già, gân cốt cứng, nhưng là của ngươi.", [["Sống lại, tu vi " + canh(lvTa()), 1], ["Tâm ma +12", 0]]);
    }
    if (k === "ptmo") {
      if (a === "khong") return kq("Ngươi gạt ý nghĩ ấy đi. Một mình cũng tốt.", []);
      const y = Math.round(D.THO[l.r] * 0.03);
      l.thoThem = (l.thoThem || 0) - y;
      v.pt = { lv: Math.max(0, lvTa() - 4), viec: null, hoi: nq().nam, xp: 0 };
      G.ghi && G.ghi("Tách ra phân thân");
      return kq("Ngươi xé một phần thần thức ra khỏi mình. Đau như bị lột da. Trước mặt ngươi, một kẻ giống hệt ngươi mở mắt.", [["Có phân thân, " + canh(v.pt.lv), 1], ["Thọ −" + so(y) + " năm", 0]]);
    }
    if (k === "pt") {
      const p = pt();
      if (!p) return kq("Phân thân không còn.", []);
      if (a === "thu") {
        delete v.pt;
        const g = 30 + p.lv * 2 + (p.xp || 0) * 25;
        return kq("Phân thân bước vào người ngươi như bước qua một cánh cửa. Những gì nó thấy, nó học, giờ là của ngươi.", G.ap("xp+" + g));
      }
      p.viec = a;
      p.ve = nq().nam + VIEC[a][2];
      return kq("Phân thân gật đầu, xoay người đi không nói thêm câu nào. Ngươi chợt hiểu vì sao người khác thấy ngươi khó gần.", []);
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
        const v = v9(),
          n = nq(),
          y = Math.min(3, k || 1),
          p = v.pt;
        if (p && p.viec && n.nam >= p.ve) veViec();
        if (S().hang.length <= 5 && !(n.lan && n.nam - n.lan < 1)) {
          let xong = false;
          if (!p && !v.ptHoi && l.r >= 4 && may(30 * y)) {
            v.ptHoi = 1;
            cn({
              bg: "loi",
              txt: "Bước vào Hoá Thần, ngươi thấy thần thức của mình đủ dày để tách làm hai. Một phân thân có thể đi những nơi ngươi không có thời gian đi.",
              lua: [lua("Tách phân thân", "Mất ít thọ nguyên. Phân thân yếu hơn ngươi một cảnh giới", ["ptmo", "co"]), lua("Không cần", "", ["ptmo", "khong"])],
            });
            xong = true;
          } else if (p && !p.viec && (p.hoi || -99) <= n.nam - 3 && may(25 * y)) {
            hoiViec();
            xong = true;
          }
          if (xong) n.lan = n.nam;
        }
        if (p && !p.viec && p.lv < lvTa() - 4) p.lv = lvTa() - 4;
      }
    } catch (e) {
      if (typeof process !== "undefined" && process.env && process.env.TMLOI) throw e;
    }
    return r;
  };
  if (V2 && V2.DH) V2.DH.doatxa = ["Lão Quái Đoạt Xá", "Đã từng chết một lần và không chịu nằm xuống", { atk: 3 }, () => (L().v9 || {}).dx >= 1 && (L().v9 || {}).dx < 9];
})(typeof window !== "undefined" ? window : globalThis);
