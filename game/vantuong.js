/* Thiên Khuyết: Vạn Tượng Cảnh.
   Một chuyến đi vào nơi mọi thứ đều đổi hình: chọn ngã rẽ, đánh, nhặt ấn, nhặt dị bảo, rồi quyết xem nên đi tiếp hay mang của về.
   Địch tính theo sức của ngươi lúc bước vào, nên thắng thua nằm ở cách ghép ấn và cách đánh, không nằm ở cảnh giới. */
(function (root) {
  const G = root.TKG || require("./engine.js"),
    W = root.TKW || require("./gioi.js"),
    D = root.TKD || require("./data.js"),
    DA = root.TKDA || require("./daoan.js");
  const H = {}, A = DA.A;
  const S = () => G.state(),
    L = () => S().L,
    V = () => L().vtc,
    ri = G.ri,
    pick = G.pick,
    may = (p) => G.rnd() * 100 < p,
    kep = (x, a, b) => Math.max(a, Math.min(b, x)),
    so = G.so,
    gia = () => G.giaTri();
  const loi = (e) => { if (typeof process !== "undefined" && process.env && process.env.TMLOI) throw e; else if (root.TKLT) root.TKLT.ghiLoi(e, "vạn tượng"); };

  /* ---------- Thiên Uy: độ khó cộng dồn ---------- */
  const UY = ["Địch máu +12%", "Địch công +10%", "Nghỉ chân hồi ít hơn một phần ba", "Tinh anh có thêm một dị năng", "Chợ đắt hơn 25%", "Địch máu +12%", "Vào cảnh chỉ còn 85% máu", "Quái thường cũng có dị năng", "Địch công +12%", "Trùm có thêm một dị năng", "Sau trận không tự hồi máu", "Địch máu +15%", "Mỗi lần chỉ hiện hai ấn", "Địch công +14%", "Trùm cuối đứng dậy lần nữa"];
  H.UY = UY;
  const uy = (n) => V().uy >= n;
  const heMau = (u) => 1 + (u >= 1 ? 0.12 : 0) + (u >= 6 ? 0.12 : 0) + (u >= 12 ? 0.15 : 0),
    heCong = (u) => 1 + (u >= 2 ? 0.1 : 0) + (u >= 9 ? 0.12 : 0) + (u >= 14 ? 0.14 : 0);

  /* ---------- dị bảo: chạy chung móc với ấn ---------- */
  const BAO = {
    b1: { ten: "Hồ Lô Rỗng", mo: "Thắng trận nào cũng hồi thêm 7% máu." },
    b2: { ten: "Đèn Dẫn Hồn", mo: "Vào trận có thêm 2 hồn.", dau: (c) => c.hon(2) },
    b3: { ten: "Đá Mài Cũ", mo: "Bạo kích +12%.", st: () => ({ bao: 12 }) },
    b4: { ten: "Chuông Nứt", mo: "Lượt đầu mỗi trận, địch đứng yên.", dau: (c) => { c.d.choang = 1; } },
    b5: { ten: "Vỏ Kiếm Không Kiếm", mo: "Vào trận có sẵn 4 kiếm ý, mỗi chiêu thêm 1.", dau: (c) => c.kiem(4), danh: (c) => c.kiem(1) },
    b6: { ten: "Bình Dầu Hoả", mo: "Vào trận, địch dính 8 Cháy.", dau: (c) => c.chay(8) },
    b7: { ten: "Bùa Rắn Khô", mo: "Vào trận, địch dính 5 Độc.", dau: (c) => c.doc(5) },
    b8: { ten: "Gương Đồng Vỡ", mo: "Phản lại 25% sát thương.", st: () => ({ phan: 25 }) },
    b9: { ten: "Áo Tơi Rách", mo: "Vào trận có khiên 14% máu.", dau: (c) => c.khien(0.14) },
    b10: { ten: "Đồng Xu Hai Mặt", mo: "Mỗi trận tung một lần: sấp thì sát thương +45%, ngửa thì −10%.", dau: (c) => { const o = may(50); c.T.a.cong += o ? 0.45 : -0.1; c.nhan(o ? "Sấp" : "Ngửa", "#e6c35c"); } },
    b11: { ten: "Xúc Xắc Xương", mo: "Được đổi ấn thêm 3 lần.", nhat: () => { V().doi += 3; } },
    b12: { ten: "Sổ Nợ", mo: "Được ngay 150 vụn, nhưng chợ bán đắt hơn 30%.", nhat: () => { V().vun += 150; } },
    b13: { ten: "Tim Đá", mo: "Khí huyết +22%.", st: () => ({ hp: 22 }) },
    b14: { ten: "Cờ Rách", mo: "Hạ tinh anh thì được chọn ấn hai lần." },
    b15: { ten: "Tẩu Thuốc Của Lão", mo: "Mỗi lượt hồi thêm 7 linh lực.", st: () => ({ lkh: 7 }) },
    b16: { ten: "Nanh Sói Bạc", mo: "Bạo kích đau hơn 50%.", st: () => ({ bst: 50 }) },
    b17: { ten: "Ngọc Ấm", mo: "Mỗi lượt hồi 2,5% máu.", st: () => ({ hoi: 2.5 }) },
    b18: { ten: "Dây Thừng Đứt", mo: "Lần đầu ngã xuống trong chuyến này thì được kéo lên với 45% máu.", chet: () => { if (V().day) return 0; V().day = 1; return 0.45; } },
    b19: { ten: "Chiếu Cói", mo: "Nghỉ chân hồi gấp rưỡi." },
    b20: { ten: "Trống Trận", mo: "Mỗi trận đã thắng thêm 4% sát thương, tối đa 60%.", nhan: () => 1 + Math.min(0.6, V() ? V().thang * 0.04 : 0) },
    b21: { ten: "Túi Thủng", mo: "Sát thương +30%, nhưng thắng trận chỉ nhặt được nửa số vụn.", nhan: () => 1.3 },
    b22: { ten: "Mắt Thứ Ba", mo: "Sát thương +28% với tinh anh và trùm.", nhan: (T) => (T.d.trum || T.d.tinh ? 1.28 : 1) },
    b23: { ten: "Vảy Ngược", mo: "Dưới nửa máu, mỗi lần bị đánh thì hồi 5% máu.", dinh: (c) => c.T.hp < c.T.max * 0.5 && c.hoi(0.05) },
    b24: { ten: "Kinh Thiếu Trang", mo: "Mỗi ấn Hiếm trở lên đang có thêm 5% sát thương.", nhan: () => 1 + Object.keys(DA.co()).filter((i) => A[i].h >= 1 && A[i].p !== "bao").length * 0.05 },
  };
  for (const k in BAO) A[k] = Object.assign({ p: "bao", h: 1, x: [0, 0, 0], max: 1 }, BAO[k]);
  H.BAO = BAO;
  const coBao = (k) => !!(V() && V().an[k]);
  const conBao = () => Object.keys(BAO).filter((k) => !V().an[k]);
  const nhatBao = (k) => {
    k = k || pick(conBao());
    if (!k) { V().vun += 60; return ["Dị bảo nào ở đây ngươi cũng có rồi, đổi lấy 60 vụn", 1]; }
    V().an[k] = 1;
    if (BAO[k].nhat) BAO[k].nhat();
    return ["Dị bảo " + BAO[k].ten + ": " + BAO[k].mo, 1];
  };

  /* ---------- dị năng của địch ---------- */
  const manhThem = (T, v) => { const d = T.d, t = 1 + d.manh; d.manh += v; if (d.y && d.y.st) d.y.st = Math.round((d.y.st * (1 + d.manh)) / t); };
  const matMau = (T, v) => { T.hp -= Math.round(Math.min(v, Math.max(0, T.hp - 1))); };
  const NANG = {
    giap: ["Giáp dày", "Cứ ba lượt lại phủ khiên 12% máu", { luot: (T) => { if (T.a.n % 3 === 0) T.d.khien += Math.round(T.d.max * 0.12); } }],
    gai: ["Gai ngược", "Ngươi đánh trúng thì tự mất 2,5% máu", { luot: (T, k) => { if (k.sat > 0) { matMau(T, T.max * 0.025); k.nhan("Gai ngược", "#ff8a6e"); } } }],
    cuong: ["Cuồng nộ", "Mỗi lượt đánh mạnh thêm 7%", { luot: (T) => manhThem(T, 0.07) }],
    noc: ["Nọc", "Mỗi lượt độc ngấm thêm vào người ngươi", { luot: (T, k) => { T.a.nocTa = (T.a.nocTa || 0) + 1; matMau(T, T.max * 0.006 * T.a.nocTa); k.nhan("Nọc " + T.a.nocTa, "#c08cf5"); } }],
    hut: ["Hút linh", "Mỗi lượt rút 9 linh lực", { luot: (T) => { T.lk = Math.max(0, T.lk - 9); } }],
    tai: ["Tái sinh", "Mỗi lượt hồi 3% máu, đang Cháy thì không", { luot: (T) => { if (!T.a.chay) T.d.hp = Math.min(T.d.max, T.d.hp + Math.round(T.d.max * 0.03)); } }],
    song: ["Hai mạng", "Ngã xuống thì đứng dậy một lần với 35% máu", { chet: (T, k) => { if (T.a.dayD) return false; T.a.dayD = 1; T.d.hp = Math.round(T.d.max * 0.35); k.nhan("Đứng dậy", "#e0b46a", 1); return true; } }],
    khoa: ["Phong ấn", "Chiêu ngươi vừa dùng phải chờ thêm hai lượt", { luot: (T, k, id) => { const c = G.ct(id); if (c && c.lk > 0) T.cd[id] = (T.cd[id] || 0) + 2; } }],
    no: ["Đồng quy", "Chết thì nổ, ngươi mất 12% máu", { chet: (T, k) => { matMau(T, T.max * 0.12); k.nhan("Đồng quy", "#ff8a6e", 1); return false; } }],
    tinh: ["Tâm tĩnh", "Không gì làm nó đứng yên được", { mienTe: 1, luot: (T) => { T.d.choang = 0; } }],
    khat: ["Khát máu", "Đánh trúng ngươi thì hồi lại một nửa", { luot: (T) => { if (T.a.mat) T.d.hp = Math.min(T.d.max, T.d.hp + Math.round(T.a.mat * 0.5 * (T.d.max / T.max) * 0.5)); } }],
    vo: ["Vỏ rỗng", "Xuống dưới nửa máu thì phủ khiên 25%", { luot: (T) => { if (!T.a.voD && T.d.hp < T.d.max * 0.5) { T.a.voD = 1; T.d.khien += Math.round(T.d.max * 0.25); } } }],
    soi: ["Soi bóng", "Dùng lại chiêu vừa rồi thì chỉ còn nửa sức", { soi: 1 }],
    kinh: ["Tụng kinh", "Cứ năm lượt hồi 15% máu, trừ khi lượt đó ngươi đánh mất của nó hơn 10%", { luot: (T, k) => { const m = T.a.mauT === undefined ? T.d.max : T.a.mauT; if (T.a.n % 5 === 0 && m - T.d.hp < T.d.max * 0.1) { T.d.hp = Math.min(T.d.max, T.d.hp + Math.round(T.d.max * 0.15)); k.nhan("Tiếng kinh vang lên", "#e6c35c", 1); } T.a.mauT = T.d.hp; } }],
    thoi: ["Bẻ thời gian", "Cứ bốn lượt, mọi chiêu của ngươi phải chờ thêm một lượt", { luot: (T, k) => { if (T.a.n % 4 === 0) { L().mang.forEach((i) => { T.cd[i] = (T.cd[i] || 0) + 1; }); k.nhan("Thời gian gãy", "#b69cff", 1); } } }],
  };
  H.NANG = NANG;
  const gan = (T, ds) => {
    const o = { ten: ds.map((k) => [NANG[k][0], NANG[k][1]]) }, m = ds.map((k) => NANG[k][2]);
    if (m.some((x) => x.luot)) o.luot = (T1, k, id) => m.forEach((x) => x.luot && T1.d.hp > 0 && x.luot(T1, k, id));
    if (m.some((x) => x.chet)) o.chet = (T1, k) => m.map((x) => (x.chet ? x.chet(T1, k) : false)).some(Boolean);
    o.mienTe = m.some((x) => x.mienTe);
    o.soi = m.some((x) => x.soi);
    o.f = () => 1;
    T.d.nang = ds.slice();
    T.d.diNang = o;
  };
  const uoc0 = G.uocSat;
  G.uocSat = function (id, T) {
    const v = uoc0.apply(this, arguments);
    return T && T.d && T.d.diNang && T.d.diNang.soi && T.a && T.a.vuaRoi === id && id !== "phocong" ? v * 0.5 : v;
  };
  /* tải lại giữa trận thì hàm trong dị năng không còn, gắn lại theo tên */
  const noiLai = (T) => { if (T && T.d && T.d.nang && !(T.d.diNang && typeof T.d.diNang.f === "function")) gan(T, T.d.nang.filter((k) => NANG[k])); };
  const ra0 = G.ra;
  G.ra = function (id) {
    noiLai(S().canh && S().canh.T);
    const c = S().canh, T = c && c.T, r = ra0.apply(this, arguments);
    if (T && T.a && G.ct(id) && r.length) T.a.vuaRoi = id;
    return r;
  };

  /* ngoài đời, từ Kết Đan trở lên kẻ địch cũng bắt đầu có dị năng riêng */
  const HOPHE = { kim: ["giap", "gai", "tinh"], moc: ["noc", "tai", "hut"], thuy: ["soi", "vo", "tai"], hoa: ["cuong", "no", "gai"], tho: ["giap", "vo", "song"], loi: ["khoa", "cuong", "hut"], ma: ["khat", "noc", "song"] };
  const vao0 = G.vaoTran;
  G.vaoTran = function (o, ngu) {
    const c = vao0.apply(this, arguments);
    try {
      const l = L(), T = c && c.T, d = T && T.d;
      if (d && !l.vtc && !d.diNang && !d.ta && l.r >= 2 && T.a && !(o && o.sach)) {
        const n = d.trum ? (l.r >= 12 ? 2 : 1) : d.tinh ? 1 : may(Math.min(55, 14 + l.r * 3)) ? 1 : 0;
        if (n) { const a = (HOPHE[d.h] || HOPHE.kim).slice().sort(() => G.rnd() - 0.5).slice(0, n); gan(T, a); }
      }
      /* ấn càng nhiều thì kẻ cùng cảnh giới cũng dày dạn theo, nhẹ thôi */
      if (d && !l.vtc && !d.ta) { const k = 1 + Math.max(0, l.r - 7) * 0.035 * Math.min(1, DA.tong() / (l.r * 3 + 1)); if (k > 1) { d.max = Math.round(d.max * k); d.hp = Math.round(d.hp * k); } }
    } catch (e) { loi(e); }
    return c;
  };
  H.gan = gan;

  /* ---------- quái theo tầng ---------- */
  const QUAI = [
    [["Ảnh Lang", "q_lang", "kim", ["cuong"]], ["Độc Nhãn Xà", "q_xa", "moc", ["noc"]], ["Ngân Giáp Hổ Yêu", "y_ho", "kim", ["giap"]], ["Cốt Binh", "q_cot", "ma", ["no"]], ["Mộc Khôi", "q_cay", "moc", ["tai"]], ["Kính Yêu", "y_kinh", "thuy", ["gai"]], ["Đăng Lung Quỷ", "y_den", "hoa", ["no"]]],
    [["Huyết Nhện", "q_nhen", "ma", ["noc"]], ["Lệ Quỷ", "q_quy", "ma", ["khat"]], ["Giao Long Con", "q_giao", "thuy", ["vo"]], ["Hắc Giáp Tướng", "y_tuong", "kim", ["giap"]], ["Lôi Bằng", "y_bang", "loi", ["hut"]], ["Hoả Giáp Ma", "y_trung", "hoa", ["gai"]], ["Hí Tử Mặt Trắng", "y_hi", "thuy", ["khoa"]]],
    [["Tinh Hài Ma Nhân", "y_tinh", "tho", ["vo"]], ["Huyết Nhãn Ảnh Ma", "y_nhan", "ma", ["khoa"]], ["Kim Giáp Thần Tướng", "tuongquan", "kim", ["giap"]], ["Thiên Ma Nữ", "xanu", "ma", ["khat"]], ["Thâm Uyên Ngư Nhân", "y_ngu", "thuy", ["hut"]], ["Phần Tịch Đại Ma", "coma", "hoa", ["cuong"]]],
  ];
  const TRUM = [
    [["Thủ Kính Nhân", "y_kinhnhan", "thuy", ["soi", "vo"], "Người giữ gương không có mặt. Trong gương thì có, và đó là mặt ngươi."], ["Thanh Lân Xà Mẫu", "y_xamau", "moc", ["noc", "tai"], "Con rắn cuộn quanh cả căn phòng. Ngươi đi một lúc mới nhận ra bức tường đang thở."]],
    [["Kim Diện Tà Tượng", "y_phat", "kim", ["kinh", "tinh"], "Pho tượng dát vàng cao bằng ba tầng tháp mở mắt. Trong hốc mắt nó là một căn phòng y hệt căn phòng này, có cả ngươi."], ["Thiết Giáp Cự Nhân", "y_cunhan", "tho", ["giap", "cuong"], "Mặt đất đứng dậy. Hoá ra từ nãy tới giờ ngươi đi trên lưng nó."]],
    [["Huyết Y Hầu", "y_huyethau", "ma", ["khat", "cuong"], "Hắn cởi áo choàng đỏ, bên trong là một chiếc áo đỏ nữa. \"Chiếc ngoài là của người tới trước ngươi.\""], ["Thời Không Nghiệt Long", "y_long", "loi", ["thoi", "hut"], "Con rồng bay lùi. Vết thương trên mình nó khép lại trước khi ngươi kịp chém."]],
  ];
  H.QUAI = QUAI;
  H.TRUM = TRUM;

  /* ---------- bản đồ ngã rẽ ---------- */
  const HANG = 9, COT = 4;
  const prng = (s) => () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  function veMap(hat) {
    const r = prng(hat), m = [], k = (a) => a[Math.floor(r() * a.length)];
    const loaiO = (h) => {
      if (h === 0) return "tran";
      if (h === 4) return "bau";
      if (h === HANG - 1) return "nghi";
      const x = r() * 100;
      if (h >= 3 && x < 17) return "tinh";
      if (x < 42) return "ngo";
      if (h >= 2 && x < 53) return "cho";
      if (h >= 5 && x < 60) return "nghi";
      return "tran";
    };
    for (let h = 0; h < HANG; h++) m.push(Array.from({ length: COT }, () => null));
    let cot = [0, 1, 2, 3].sort(() => r() - 0.5).slice(0, 3);
    cot.forEach((c0, i) => {
      let c = c0;
      for (let h = 0; h < HANG; h++) {
        m[h][c] = m[h][c] || { k: loaiO(h), n: [] };
        if (h < HANG - 1) {
          let c2 = kep(c + k([-1, 0, 0, 1]), 0, COT - 1);
          if (!m[h][c].n.includes(c2)) m[h][c].n.push(c2);
          c = c2;
        }
      }
    });
    /* thêm vài lối ngang để lúc nào cũng có cái để chọn */
    for (let h = 0; h < HANG - 1; h++) for (let c = 0; c < COT; c++) if (m[h][c] && m[h][c].n.length < 2 && r() < 0.55) { const o = [c - 1, c, c + 1].filter((q) => m[h + 1][q] && !m[h][c].n.includes(q)); if (o.length) m[h][c].n.push(k(o)); }
    /* hai ô cùng loại đặc biệt không nằm liền nhau trên một lối */
    for (let h = 1; h < HANG - 1; h++) for (let c = 0; c < COT; c++) { const o = m[h][c]; if (o && ["cho", "nghi", "tinh"].includes(o.k) && m[h - 1].some((q) => q && q.k === o.k && q.n.includes(c))) o.k = h === 4 ? "bau" : r() < 0.6 ? "tran" : "ngo"; }
    return m;
  }
  H.veMap = veMap;

  /* ---------- vào, ra ---------- */
  const ngayNay = () => { const d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };
  H.ngayNay = ngayNay;
  const WV = () => (S().W.vt = S().W.vt || { uyMax: 0, chuyen: 0, sau: 0, thang: 0, ngay: 0, ngayD: 0 });
  H.WV = WV;
  H.duocVao = () => { const l = L(), t = l && l.tgs && W.T(), c = S().canh; return !!t && !t.bc && !l.vtc && !l.lyDo && !(c && !(c.k === "chon" && c.bg === "vt1")); };
  function vao(u, ngay) {
    if (!H.duocVao()) return null;
    const l = L();
    const hat = ngay ? ngayNay() : Math.floor(G.rnd() * 1e9);
    l.vtc = { uy: ngay ? 5 : kep(+u || 0, 0, UY.length), ngay: ngay ? ngayNay() : 0, tang: 0, hat, map: veMap(hat), h: -1, c: -1, an: {}, doi: 1, vun: 40, thang: 0, o: 0, tinhN: 0, goc: {}, mau0: l.mau, thuong0: l.thuong || 0, tr: 0 };
    l.thuong = 0;
    /* đo sức ngươi lúc bước vào: công, bạo kích, và chiêu đang mang mạnh cỡ nào */
    const a = G.st(), kn = l.mang.map((i) => { const c = G.ct(i); return c ? (c.uy * (c.lan || 1) * (1 + ((l.sk[i] || 1) - 1) * 0.12)) / (1 + c.hc * 0.3) : 0; }).sort((p, q) => q - p);
    l.vtc.goc = { C: a.CONG * (1 + (Math.min(100, a.bao) * a.bst) / 1e4) * Math.pow(kep(((kn[0] || 1) + (kn[1] || kn[0] || 1)) / 2, 1, 6) / 1.7, 0.75), M: a.MAU, g: a.giam };
    l.mau = l.vtc.uy >= 7 ? 0.85 : 1;
    WV().chuyen++;
    const cua1 = Object.keys(DA.da().co).filter((i) => A[i] && A[i].p !== "hop").sort(() => G.rnd() - 0.5).slice(0, 2);
    const o = DA.moChon({ vtc: 1, hiem: 1, loi: cua1.length ? "Cánh cửa khép lại, mọi ấn trong người ngươi lặng xuống. Nó chỉ cho mang theo một." : "Cánh cửa chỉ mở về một phía. Trước khi khép lại, nó cho ngươi chọn một thứ mang theo." });
    cua1.forEach((i, j) => { if (!o.ds.includes(i)) o.ds[j] = i; });
    if (uy(13) && o.ds.length > 2) o.ds.length = 2;
    S().canh = o;
    return o;
  }
  G.vtVao = (u) => vao(u, 0);
  G.vtNgay = () => vao(0, 1);
  const oNay = () => (V().h >= 0 ? V().map[V().h][V().c] : null);
  H.toiDuoc = () => {
    const v = V();
    if (v.trumXong) return [];
    if (v.h < 0) return v.map[0].map((q, c) => (q ? c : -1)).filter((c) => c >= 0);
    if (v.h === HANG - 1) return ["trum"];
    return oNay().n;
  };
  const cauVao = { tran: ["Bóng tối trước mặt có hình.", "Có thứ gì đó đứng dậy từ mặt sàn.", "Ngươi nghe tiếng thở không phải của mình."], tinh: ["Con này đứng canh, và biết mình đứng canh cái gì.", "Xung quanh nó, sàn đá trắng vì xương.", "Nó không vội. Người tới trước ngươi cũng không làm nó vội."] };

  function dungDich(loai) {
    const v = V(), t = Math.min(2, v.tang), vt = Math.max(0, v.tang - 2);
    const hang = v.h < 0 ? 0 : v.h;
    let q, ds;
    if (loai === "trum") {
      q = TRUM[t][(v.hat + v.tang) % 2];
      ds = q[3].slice();
      if (uy(10)) ds.push(pick(["gai", "noc", "hut", "vo"].filter((k) => !ds.includes(k))));
      if (uy(15) && v.tang >= 2) ds.push("song");
    } else {
      q = pick(QUAI[t].filter((x) => x[0] !== v.qt));
      v.qt = q[0];
      ds = loai === "tinh" || uy(8) || (v.tang > 0 && may(35)) ? q[3].slice() : [];
      if (loai === "tinh") { const them = ["cuong", "giap", "noc", "hut", "tai", "song", "khoa", "gai", "tinh"].filter((k) => !ds.includes(k)); ds.push(pick(them)); if (uy(4)) ds.push(pick(them.filter((k) => !ds.includes(k)))); }
    }
    /* sức địch: máu tính theo số lượt cần để hạ, công tính theo phần máu mỗi lượt lấy đi */
    const B = H.CAN, buoc = v.tang * HANG + hang, hM = Math.pow(B.gM, buoc) * Math.pow(1.35, vt), hC = Math.pow(B.gC, buoc) * Math.pow(1.22, vt);
    const kM = { tran: B.m1, tinh: B.m2, trum: B.m3 * [0.82, 1, 1.12][t] }[loai], kC = { tran: B.c1, tinh: B.c2, trum: B.c3 * [0.88, 1, 1.05][t] }[loai];
    return { ten: q[0], anh: q[1], h: q[2], ds, noi: q[4], mau: v.goc.C * kM * hM * heMau(v.uy), cong: ((v.goc.M * kC) / (1 - Math.min(0.7, v.goc.g / 100))) * hC * heCong(v.uy), loai };
  }
  /* số cân bằng, chỉnh bằng máy chơi thử */
  H.CAN = { m1: 7, m2: 11.5, m3: 18, c1: 0.05, c2: 0.062, c3: 0.062, gM: 1.066, gC: 1.022 };
  function danhVt(loai) {
    const q = dungDich(loai), l = L();
    const c = G.vaoTran({ ten: q.ten, anh: q.anh, h: q.h, lv: G.lv(), loai: "yeu", trum: loai === "trum" ? 1 : 0, tinh: loai === "tinh" ? 1 : 0 }, { k: "vtc", loai });
    const T = c.T, d = T.d, mat = d.max - d.hp;
    d.max = Math.round(q.mau);
    d.cong = q.cong * (V().nguyen ? 1.25 : 1);
    V().nguyen = 0;
    d.khien = 0;
    d.y.st = Math.round(d.cong * d.y.he * (1 + d.manh) * (1 - G.st().giam / 100));
    d.hp = Math.max(1, d.max - Math.round(Math.min(mat, d.max * 0.5)));
    d.pha2 = loai === "trum" ? 0 : 1;
    if (q.ds.length) gan(T, q.ds);
    c.nen = NEN[Math.min(2, V().tang)];
    c.vt = 1;
    if (q.noi) c.loiVao = q.noi;
    if (l.mau < 0.05) l.mau = 0.05;
    return c;
  }
  const NEN = ["vt1", "vt2", "vt3"];

  G.vtDi = (c) => {
    const v = V();
    if (!v || !H.toiDuoc().map(String).includes(String(c))) return null;
    if (c === "trum") { const c1 = danhVt("trum"); v.oTrum = 1; return c1; }
    v.h++;
    v.c = +c;
    v.o++;
    const o = oNay();
    o.qua = 1;
    if (o.k === "tran" || o.k === "tinh") { const c1 = danhVt(o.k); c1.loiVao = pick(cauVao[o.k]); return c1; }
    if (o.k === "bau") return moBau();
    if (o.k === "nghi") return moNghi();
    if (o.k === "cho") return moCho();
    return moNgo();
  };
  const chon = (txt, lua, o) => { S().canh = Object.assign({ k: "chon", vt: 1, bg: NEN[Math.min(2, V().tang)], txt, lua }, o); return S().canh; };
  const kq = (txt, ch, o) => G.kq(txt, ch || [], Object.assign({ bg: NEN[Math.min(2, (V() || { tang: 0 }).tang)], vt: 1 }, o));
  const hoi = (p) => { const l = L(), m = l.mau; l.mau = Math.min(1, l.mau + p); return Math.round((l.mau - m) * 100); };
  const daoan = (o) => { const c = DA.moChon(Object.assign({ vtc: 1 }, o)); if (!c) return null; if (uy(13) && c.ds.length > 2) c.ds.length = 2; return c; };

  /* ---------- báu, nghỉ, chợ ---------- */
  function moBau() {
    const a = conBao().sort(() => G.rnd() - 0.5).slice(0, 2);
    return chon("Căn phòng này không có quái, chỉ có một bệ đá và " + (a.length > 1 ? "hai món đồ. Ngươi vừa chạm tay vào món này thì món kia mờ đi." : "một món đồ."), a.map((k) => [BAO[k].ten, BAO[k].mo, "vtBau", [k]]).concat([["Lấy vụn tượng thay vào", "Được 90 vụn", "vtBau", [""]]]), { bau: 1 });
  }
  G.vtBau = (k) => { if (!V()) return null; if (!k) { V().vun += 90; return kq("Ngươi gạt món đồ sang bên, cạo lớp vụn sáng dưới đáy bệ.", [["Được 90 vụn", 1]]); } return kq("Món đồ nằm vào tay ngươi, ấm như vừa có người buông ra.", [nhatBao(k)]); };
  const phanNghi = () => (uy(3) ? 0.24 : 0.36) * (coBao("b19") ? 1.5 : 1);
  const nangDuoc = () => Object.keys(V().an).filter((i) => A[i].p !== "bao" && (DA.co()[i] || 0) < (A[i].max || 3));
  function moNghi() {
    const a = nangDuoc();
    return chon("Một đống lửa còn cháy. Cạnh lửa có chỗ ngồi vừa đúng một người.", [["Ngủ một giấc", "Hồi " + Math.round(phanNghi() * 100) + "% máu", "vtNghi", ["ngu"]], ["Ngồi mài một ấn", a.length ? "Chọn một ấn trong chuyến này, lên một cấp" : "Chưa có ấn nào để mài", "vtNghi", ["mai"], !a.length], ["Lục đống tro", "Được 55 vụn", "vtNghi", ["tro"]]], { nghi: 1 });
  }
  G.vtNghi = (k, i) => {
    const v = V();
    if (!v) return null;
    if (k === "ngu") return kq("Ngươi ngủ mà không mơ. Ở nơi này, thế là may.", [["Hồi " + hoi(phanNghi()) + "% máu", 1]]);
    if (k === "tro") { v.vun += 55; return kq("Trong tro có mấy mảnh sáng. Người ngồi đây trước ngươi đã không kịp mang theo.", [["Được 55 vụn", 1]]); }
    if (i === undefined) return chon("Mài ấn nào?", nangDuoc().slice(0, 8).map((q) => [A[q].ten + ", lên cấp " + ((DA.co()[q] || 0) + 1), DA.loiAn(q, (DA.co()[q] || 0) + 1), "vtNghi", ["mai", q]]).concat([["Thôi, đi ngủ", "Hồi " + Math.round(phanNghi() * 100) + "% máu", "vtNghi", ["ngu"]]]), { nghi: 1 });
    v.an[i]++;
    return kq("Lửa liếm quanh dấu ấn, nét khắc sâu thêm một phân.", [[A[i].ten + " lên cấp " + DA.co()[i], 1]]);
  };
  const giaCho = (g) => Math.round(g * (uy(5) ? 1.25 : 1) * (coBao("b12") ? 1.3 : 1));
  function moCho() {
    const v = V(), a = DA.rut(3, { van: 8 }), b = conBao().sort(() => G.rnd() - 0.5).slice(0, 2);
    v.cho = { an: a.map((i) => [i, giaCho([55, 95, 160, 150][A[i].h])]), bao: b.map((i) => [i, giaCho(120)]), hoi: giaCho(50), mai: giaCho(80) };
    a.forEach((i) => (DA.WD().thay[i] = 1));
    return (S().canh = { k: "vtcho", vt: 1 });
  }
  G.vtMua = (k, i) => {
    const v = V(), c = v && v.cho;
    if (!c) return null;
    const tra = (g) => { if (v.vun < g) return false; v.vun -= g; return true; };
    if (k === "an" || k === "bao") {
      const m = c[k].find((q) => q[0] === i);
      if (!m || m[2] || !tra(m[1])) return null;
      m[2] = 1;
      if (k === "an") v.an[i] = (v.an[i] || 0) + 1; else nhatBao(i);
      return A[i].ten;
    }
    if (k === "hoi") { if (c.hoiX || L().mau >= 0.995 || !tra(c.hoi)) return null; c.hoiX = 1; return "Hồi " + hoi(0.3) + "% máu"; }
    if (k === "mai") { const a = nangDuoc(); if (c.maiX || !a.length || !tra(c.mai)) return null; c.maiX = 1; const q = pick(a); v.an[q]++; return A[q].ten + " lên cấp " + DA.co()[q]; }
    return null;
  };
  G.vtRoiCho = () => { if (V()) V().cho = null; S().canh = null; return true; };

  /* ---------- kỳ ngộ trong cảnh ---------- */
  const NGO = [
    () => ["Một cái giếng. Nước trong giếng soi mặt ngươi, nhưng mặt ấy cười trước ngươi một nhịp.", [["Uống một ngụm", "Nửa phần hồi 40% máu, nửa phần mất 18%", () => (may(50) ? ["Nước ngọt. Người trong giếng gật đầu.", [["Hồi " + hoi(0.4) + "% máu", 1]]] : (matL(0.18), ["Nước đắng. Người trong giếng ngừng cười.", [["Mất 18% máu", 0]]]))], ["Thả 60 vụn xuống", "Đổi lấy một ấn Hiếm", () => ((V().vun -= 60), { an: 1 }), V().vun < 60], ["Đậy nắp giếng lại", "Đi tiếp", () => ["Từ dưới nắp giếng có tiếng gõ, rất lịch sự.", []]]]],
    () => ["Có người ngồi bán bóng. Không phải bóng chơi, mà bóng người. \"Bán cho ta một phần, ta đưa ngươi thứ khác.\"", [["Bán", "Mất 22% máu, được một dị bảo", () => (matL(0.22), ["Bóng ngươi ngắn đi một đoạn. Người bán cuộn nó lại, cất vào tay áo.", [["Mất 22% máu", 0], nhatBao()]])], ["Hỏi mua bóng của người khác", "Mất 80 vụn, được một ấn Hiếm trở lên", () => ((V().vun -= 80), { an: 1 }), V().vun < 80], ["Không bán", "Đi tiếp", () => ["\"Vậy lần sau.\" Người ấy nói, như đã biết có lần sau.", []]]]],
    () => ["Tượng đá không đầu đứng giữa phòng, hai tay chắp lại, chừa đúng một khoảng trống.", [["Cúi lạy", "Một ấn ngẫu nhiên lên cấp", () => { const q = pick(nangDuoc()); V().an[q]++; return ["Trong lồng ngực tượng có tiếng gì đó khớp vào nhau.", [[A[q].ten + " lên cấp " + DA.co()[q], 1]]]; }, !nangDuoc().length], ["Đập tượng", "Được dị bảo, trận sau địch mạnh hơn 25%", () => ((V().nguyen = 1), ["Bên trong tượng rỗng, chỉ có một món đồ và một tiếng thở dài.", [nhatBao(), ["Trận sau địch mạnh hơn", 0]]])], ["Đi vòng qua", "Đi tiếp", () => ["Ngươi đi vòng. Tượng xoay theo, chậm rãi, cho tới khi ngươi khuất.", []]]]],
    () => ["Bàn cờ còn dở. Quân trắng chỉ thiếu một nước là thắng. Phía bên kia không có ai, nhưng chén trà còn bốc khói.", [["Ngồi vào bên quân đen", "Bốn phần thắng: ấn Tuyệt. Thua mất 20% máu", () => (may(40) ? { an: 2 } : (matL(0.2), ["Ngươi thua sau ba nước. Có tiếng vỗ tay rất nhẹ.", [["Mất 20% máu", 0]]]))], ["Đi giúp quân trắng nước cuối", "Được 70 vụn", () => ((V().vun += 70), ["Quân trắng thắng. Chén trà cạn dần, dù không ai uống.", [["Được 70 vụn", 1]]])], ["Uống chén trà", "Hồi 15% máu", () => ["Trà ngon. Từ phía bên kia có tiếng tặc lưỡi.", [["Hồi " + hoi(0.15) + "% máu", 1]]]]]],
    () => ["Ba người đứng ở ngã ba, cả ba đều là ngươi: một người già, một người trẻ, một người không có mắt.", [["Đi theo người già", "Đổi một ấn thường lấy một ấn cao hơn", () => { const q = pick(Object.keys(V().an).filter((i) => A[i].h === 0)); delete V().an[q]; return { an: 1, mat: A[q].ten }; }, !Object.keys(V().an).some((i) => A[i].h === 0 && A[i].p !== "bao")], ["Đi theo người trẻ", "Hồi 25% máu", () => ["Người trẻ đi nhanh quá, ngươi phải chạy theo. Chạy một lúc thì thấy mình khoẻ ra.", [["Hồi " + hoi(0.25) + "% máu", 1]]]], ["Đi theo người không có mắt", "Không biết trước chuyện gì", () => (may(50) ? ["Người ấy dắt ngươi tới một hốc tường, chỉ vào trong, rồi biến mất.", [nhatBao()]] : { danh: "tinh" })]]],
    () => ["Lò đan nguội từ lâu, dưới đáy còn ba viên đan không nhãn.", [["Nuốt viên đỏ", "Sát thương +20% tới hết chuyến, máu −12%", () => ((V().an.x1 = 1), matL(0.12), ["Viên đan nóng như nuốt than. Than cháy mãi không tắt.", [["Sát thương +20% trong chuyến này", 1], ["Mất 12% máu", 0]]])], ["Nuốt viên trắng", "Khí huyết +15% tới hết chuyến", () => ((V().an.x2 = 1), ["Viên đan không vị. Nhưng xương ngươi nghe chắc hơn.", [["Khí huyết +15% trong chuyến này", 1]]])], ["Nuốt cả ba", "Tham thì có khi được, có khi không", () => (may(45) ? ((V().an.x1 = 1), (V().an.x2 = 1), ["Ngươi đứng yên đợi chết. Đợi mãi không thấy chết.", [["Sát thương +20%, khí huyết +15% trong chuyến này", 1]]]) : (matL(0.35), ["Ngươi nằm sàn một lúc lâu, nghe lò đan cười.", [["Mất 35% máu", 0]]]))]]],
    () => ["Cánh cửa có hai ổ khoá. Bên trái chạm hình con mắt, bên phải chạm hình bàn tay.", [["Mở ổ con mắt", "Sau cửa có tinh anh, thắng được thêm dị bảo", () => ({ danh: "tinh", them: 1 })], ["Mở ổ bàn tay", "Một kho nhỏ, không có ai canh", () => ((V().vun += 75), ["Kho nhỏ thật. Nhưng của người chết để lại thì không nên chê.", [["Được 75 vụn", 1]]])]]],
    () => ["Tấm bia khắc tên ngươi, ngày mất để trống. Dưới chân bia có hoa mới.", [["Khắc ngày hôm nay vào", "Được ấn Tuyệt, từ giờ mỗi trận vào chỉ còn tối đa 85% máu", () => ((V().tran = 0.85), { an: 2 })], ["Lấy bó hoa", "Hồi 20% máu", () => ["Hoa thơm mùi của một người ngươi từng quen.", [["Hồi " + hoi(0.2) + "% máu", 1]]]], ["Lau bia cho sạch", "Được đổi ấn thêm 2 lần", () => ((V().doi += 2), ["Chữ hiện rõ hơn. Tên ngươi, và một dòng nhỏ: người này hay đổi ý.", [["Đổi ấn thêm 2 lần", 1]]])]]],
    () => ["Ông lão trải chiếu giữa hành lang, trên chiếu bày toàn dấu ấn. \"Ta không bán. Ta đổi.\"", [["Đổi hai ấn lấy một", "Mất hai ấn ngẫu nhiên, được một ấn Tuyệt", () => { const a = Object.keys(V().an).filter((i) => A[i].p !== "bao" && A[i].p !== "x" && A[i].h < 2).sort(() => G.rnd() - 0.5).slice(0, 2); a.forEach((i) => delete V().an[i]); return { an: 2, mat: a.map((i) => A[i].ten).join(", ") }; }, Object.keys(V().an).filter((i) => A[i].p !== "bao" && A[i].p !== "x" && A[i].h < 2).length < 2], ["Hỏi đường", "Được 40 vụn", () => ((V().vun += 40), ["\"Đường nào cũng tới. Chỉ là tới cái gì.\" Lão cho ngươi ít vụn làm lộ phí.", [["Được 40 vụn", 1]]])]]],
    () => ["Đàn đom đóm bay thành hình mũi tên. Mũi tên đổi hướng mỗi khi ngươi chớp mắt.", [["Đi theo", "Được vụn và hồi ít máu", () => ((V().vun += 45), ["Chúng dẫn ngươi tới một chỗ sáng, rồi tắt cùng lúc.", [["Được 45 vụn", 1], ["Hồi " + hoi(0.12) + "% máu", 1]]])], ["Nhắm mắt mà đi", "Bảy phần được ấn, ba phần va vào tinh anh", () => (may(70) ? { an: 0 } : { danh: "tinh" })]]],
  ];
  const matL = (p) => { L().mau = Math.max(0.05, L().mau - p); };
  A.x1 = { p: "x", h: 0, max: 1, x: [0, 0, 0], ten: "Than trong ngực", mo: "Sát thương +20%.", nhan: () => 1.2 };
  A.x2 = { p: "x", h: 0, max: 1, x: [0, 0, 0], ten: "Xương trắng", mo: "Khí huyết +15%.", st: () => ({ hp: 15 }) };
  function moNgo() {
    const v = V();
    v.ngoDa = v.ngoDa || [];
    let i = ri(0, NGO.length - 1), n = 0;
    while (v.ngoDa.includes(i) && n++ < 30) i = ri(0, NGO.length - 1);
    v.ngoDa = v.ngoDa.concat(i).slice(-7);
    v.ngoI = i;
    const [t, lua] = NGO[i]();
    return chon(t, lua.map((q, j) => [q[0], q[1], "vtNgo", [j], q[3] ? 1 : 0]));
  }
  G.vtNgo = (j) => {
    const v = V();
    if (!v || v.ngoI === undefined) return null;
    const lua = NGO[v.ngoI]()[1][+j];
    if (!lua || lua[3]) return null;
    v.ngoI = undefined;
    const r = lua[2]();
    if (Array.isArray(r)) return kq(r[0], r[1]);
    if (r.danh) { v.themBao = r.them || 0; return danhVt(r.danh); }
    const o = daoan({ hiem: r.an, loi: r.mat ? r.mat + " tan đi. Chỗ trống ấy, ba dấu ấn khác chen vào." : "Ba dấu ấn hiện ra, như thể vẫn ở đó từ đầu." });
    if (!o) { v.vun += 60; return kq("Không có ấn nào hợp với ngươi nữa.", [["Được 60 vụn", 1]]); }
    S().canh = o;
    return o;
  };

  /* ---------- sau trận ---------- */
  const xong0 = G.xongTran;
  G.xongTran = function () {
    const c = S().canh, T = c && c.T;
    if (!T || !T.ngu || T.ngu.k !== "vtc") return xong0.apply(this, arguments);
    const l = L(), v = V(), loai = T.ngu.loai;
    if (!v) { S().canh = null; return null; }
    l.mau = kep(T.hp / T.max, 0.01, v.tran || 1);
    if (T.xong === "chay") { l.mau = Math.max(0.05, l.mau - 0.1); return ketChuyen("chay"); }
    if (T.xong !== "thang") return ketChuyen("thua", T.d.ten);
    v.thang++;
    v.tr++;
    const ch = [], vun = Math.round({ tran: ri(18, 26), tinh: ri(42, 56), trum: 110 }[loai] * (coBao("b21") ? 0.5 : 1));
    v.vun += vun;
    ch.push(["Được " + vun + " vụn", 1]);
    const h = (uy(11) ? 0 : 0.05) + (coBao("b1") ? 0.07 : 0);
    if (h && l.mau < (v.tran || 1)) { const n = hoi(h); if (n) ch.push(["Hồi " + n + "% máu", 1]); }
    if (loai === "tinh") { v.tinhN++; if (v.themBao || may(45)) ch.push(nhatBao()); v.themBao = 0; }
    if (loai === "trum") {
      v.trumXong = 1;
      ch.push(nhatBao());
      ch.push(["Hồi " + hoi(0.4) + "% máu", 1]);
    }
    xetMoc({ k: loai, n: T.a ? T.a.n : 99, hp: Math.max(0, T.hp) / T.max }, ch);
    if (loai === "trum" && v.tang === 2) xetMoc({ k: "het", n: 99, hp: 1 }, ch);
    const lan = loai === "trum" ? 1 : loai === "tinh" && coBao("b14") ? 2 : 1;
    for (let i = 0; i < lan; i++) S().hang.push({ k: "daoan", vtc: 1, hiemVt: loai === "trum" ? 2 : loai === "tinh" ? 1 : undefined, moi: 1 });
    const cau = { tran: [T.d.ten + " tan ra thành vụn sáng, không để lại xác.", "Chỗ " + T.d.ten + " vừa đứng giờ chỉ còn một vết ướt.", T.d.ten + " ngã xuống mà không có tiếng động."], tinh: [T.d.ten + " quỳ xuống trước khi ngã. Có lẽ nó đã đợi điều này từ lâu.", "Căn phòng sáng lên một chút khi " + T.d.ten + " tắt thở."], trum: [T.d.ten + " vỡ ra. Phía sau, một cánh cửa nữa, và dưới chân cửa có ánh sáng của thế giới bên ngoài."] }[loai];
    return kq(pick(cau), ch);
  };
  /* lần đầu nghe về cảnh này: một cánh cửa đứng chờ bên đường */
  const luot0 = G.luot;
  G.luot = function () {
    const r = luot0.apply(this, arguments), l = L();
    try { if (l && l.tgs && !l.vtc && !l.lyDo && (l.luot || 0) >= 4 && !WV().gioi && !WV().chuyen) { WV().gioi = 1; S().hang.push({ k: "chon", bg: "vt1", txt: "Bên đường có một cánh cửa. Không tường, không mái, chỉ có cửa. Bản lề còn mới, như thể vừa có người lắp vào sáng nay.\n\nNgươi đi một vòng ra sau, thấy lưng cánh cửa. Áp tai vào thì nghe tiếng nước nhỏ, tiếng gươm, và tiếng ai đó gọi tên ngươi.", lua: [["Đẩy cửa bước vào", "Vạn Tượng Cảnh: ngã xuống không mất mệnh", "vtVao", [0]], ["Để lần khác", "Cửa vẫn ở đó, bấm biểu tượng cánh cửa trên bản đồ", "vtSau", []]] }); } } catch (e) { loi(e); }
    return r;
  };
  G.vtSau = () => G.kq("Ngươi đi tiếp. Đi được trăm bước ngoái lại, cánh cửa đã quay mặt về phía ngươi.", []);
  const tiep0 = G.tiep;
  G.tiep = function () {
    const l = L();
    if (l && l.vtc) {
      const c = S().hang.findIndex((q) => q && q.vtc);
      if (c >= 0) {
        const q = S().hang.splice(c, 1)[0], o = daoan({ hiem: q.hiemVt, loi: q.hiemVt === 2 ? "Trùm ngã, ba dấu ấn cũ kỹ rơi ra từ ngực nó." : pick(["Vụn sáng kết lại thành ba dấu ấn.", "Trên sàn hiện ba nét khắc.", "Ba dấu ấn trôi lơ lửng, chờ ngươi."]) });
        if (o) { S().canh = o; return o; }
      }
      if (V().trumXong) { V().trumXong = 0; V().tang++; return moCuaRa(); }
      S().canh = null;
      return true;
    }
    return tiep0.apply(this, arguments);
  };
  H.sauAn = () => G.tiep();
  const veAn = () => Object.keys(V().an).filter((i) => A[i].p !== "bao" && A[i].p !== "x");
  function moCuaRa() {
    const v = V(), w = WV();
    w.sau = Math.max(w.sau, v.tang);
    return chon((v.tang < 3 ? "Hai cánh cửa. Một cánh về nhà, một cánh đi xuống nữa. Tầng dưới tối hơn, và thơm mùi của báu." : v.tang === 3 ? "Ngươi đã đi hết ba tầng. Phía dưới vẫn còn, và chưa ai kể lại dưới đó có gì." : "Càng xuống sâu, mọi thứ càng giống nhau. Chỉ có ngươi là khác dần.") + " Của mang theo lúc này: " + chuCua() + ".",
      [["Xuống tầng " + (v.tang + 1), v.tang >= 3 ? "Vô tận, địch mạnh dần không ngừng" : "Của gấp rưỡi, ngã thì rơi hơn nửa", "vtXuong", []], ["Mang của về", "Kết thúc chuyến đi, giữ một ấn", "vtVe", []]], { cuaRa: 1 });
  }
  G.vtXuong = () => {
    const v = V();
    if (!v) return null;
    v.hat = (v.hat * 31 + 7) % 1e9;
    v.map = veMap(v.hat);
    v.h = v.c = -1;
    S().canh = null;
    return kq("Bậc thang xuống dài hơn ngươi tưởng. Đếm tới một trăm thì ngươi thôi đếm.", [["Tầng " + (v.tang + 1), 1]]);
  };
  const cua = () => {
    const v = V(), h = (v.tang + (v.h + 1) / HANG) * (1 + v.uy * 0.08), g = Math.pow(1.5, v.tang);
    return { lt: Math.round(60 * h * g * gia()), do: Math.floor(v.tang * 1.5 + v.tinhN * 0.5), xp: Math.round(18 * h + v.tang * 14), ngo: Math.round(v.o * 0.6 + v.tang * 8 + v.uy * v.tang * 1.2) };
  };
  const chuCua = () => { const c = cua(); return so(c.lt) + " linh thạch, " + c.do + " món đồ, " + c.ngo + " ngộ"; };
  H.cua = cua;
  H.chuCua = chuCua;
  G.vtVe = () => ketChuyen("ve");
  G.vtBo = () => ketChuyen("bo");
  function ketChuyen(k, ai) {
    const l = L(), v = V(), w = WV(), c = cua(), ch = [], phan = k === "ve" ? 1 : k === "bo" ? 0.6 : k === "chay" ? 0.5 : 0.4;
    const an = veAn(), het = v.tang >= 3;
    const lt = Math.round(c.lt * phan), dn = Math.floor(c.do * phan), ngo = Math.round(c.ngo * (k === "ve" ? 1 : 0.7));
    l.vtc = null;
    S().hang = S().hang.filter((q) => !q.vtc);
    l.mau = k === "ve" ? Math.max(0.6, l.mau) : 0.45;
    l.thuong = k === "thua" ? 1 : v.thuong0;
    l.lt += lt;
    ch.push(["Được " + so(lt) + " linh thạch", 1]);
    ch.push(...G.ap("xp+" + Math.round(c.xp * phan)));
    for (let i = 0; i < dn; i++) ch.push(...G.ap("do:r" + (v.tang >= 2 ? 1 : "")));
    if (v.tang) ch.push(...G.ap("danhvong+" + v.tang * 3));
    DA.WD().ngo += ngo;
    ch.push(["Ngộ +" + ngo + ", dùng trong Đạo Tàng", 1]);
    w.sau = Math.max(w.sau, v.tang);
    if (v.ngay) { const d = v.o * 10 + v.tang * 60 + v.tinhN * 15; if (w.ngay !== v.ngay || d > w.ngayD) { w.ngay = v.ngay; w.ngayD = d; ch.push(["Kỷ lục hôm nay: " + d + " điểm", 1]); } else ch.push(["Hôm nay: " + d + " điểm, kỷ lục " + w.ngayD, 0]); }
    if (het) {
      w.thang++;
      if (!v.ngay && v.uy >= w.uyMax && w.uyMax < UY.length) { w.uyMax = v.uy + 1; ch.push(["Mở Thiên Uy " + w.uyMax + ": " + UY[w.uyMax - 1].toLowerCase(), 1]); }
      G.ghi && G.ghi("Đi hết ba tầng Vạn Tượng Cảnh, Thiên Uy " + v.uy + ".");
    }
    G.luot(undefined, { im: 1 });
    const txt = { ve: het ? "Ánh sáng bên ngoài chói tới mức ngươi phải che mắt. Người canh cửa đứng dậy, chắp tay. Đã rất lâu không có ai đi ra bằng cửa này." : "Cánh cửa khép lại sau lưng. Bên ngoài vẫn là buổi sáng hôm ấy, chén trà ngươi để lại còn ấm.", thua: "Ngươi ngã xuống. " + (ai || "Nó") + " cúi nhìn, rồi nhường đường cho cảnh vật nuốt ngươi. Tỉnh lại thì đã nằm ngoài cửa, túi nhẹ đi quá nửa.", chay: "Ngươi quay lưng chạy qua đúng những căn phòng đã đi. Căn nào cũng trống, trừ tiếng cười.", bo: "Ngươi bẻ gãy ngọc truyền tống. Cảnh vật gập lại như một tờ giấy." }[k];
    if (an.length && (k === "ve" || v.tang >= 1)) { S().hang.unshift({ k: "vtgiu", ds: an, uu: 1 }); }
    return G.kq(txt, ch, { bg: k === "ve" ? "vankiem" : "muagat", thua: k === "thua" ? 1 : 0, vtHet: 1 });
  }
  /* ---------- cột mốc: việc để nhắm tới, thưởng Ngộ ---------- */
  const duongCo = () => Object.keys(DA.DUONG).filter((p) => DA.tang(p) > 0);
  const MOCV = [
    ["m1", "Bước qua cửa", "Hạ trùm tầng một", 12, (e) => e.k === "trum"],
    ["m2", "Đi tới cùng", "Đi hết ba tầng", 30, (e) => e.k === "het"],
    ["m3", "Vô tận", "Hạ trùm tầng năm", 45, (e) => e.k === "trum" && V().tang >= 4],
    ["m4", "Không một vết xước", "Hạ trùm mà máu còn trên 90%", 25, (e) => e.k === "trum" && L().mau > 0.9],
    ["m5", "Suýt nữa thì", "Hạ trùm khi máu còn dưới 10%", 20, (e) => e.k === "trum" && e.hp < 0.1],
    ["m6", "Chớp nhoáng", "Hạ trùm trong sáu lượt", 30, (e) => e.k === "trum" && e.n <= 6],
    ["m7", "Một lòng một dạ", "Hạ trùm mà chỉ mang ấn của đúng một đường", 35, (e) => e.k === "trum" && duongCo().length === 1],
    ["m8", "Tạp gia", "Mang ấn của đủ tám đường cùng lúc", 30, (e) => duongCo().length === 8],
    ["m9", "Tay trắng", "Hạ trùm tầng một với không quá ba ấn", 40, (e) => e.k === "trum" && V().tang === 0 && veAn().length <= 3],
    ["m10", "Hợp nhất", "Có hai Hợp Đạo trong một chuyến", 35, () => veAn().filter((i) => A[i].p === "hop").length >= 2],
    ["m11", "Của nả", "Mang cùng lúc bảy dị bảo", 25, () => Object.keys(V().an).filter((i) => A[i].p === "bao").length >= 7],
    ["m12", "Thợ săn", "Hạ bốn tinh anh trong một chuyến", 25, () => V().tinhN >= 4],
    ["m13", "Một đòn", "Hạ tinh anh ngay lượt đầu", 25, (e) => e.k === "tinh" && e.n <= 1],
    ["m14", "Thiên Uy năm", "Đi hết ba tầng ở Thiên Uy 5", 50, (e) => e.k === "het" && V().uy >= 5],
    ["m15", "Thiên Uy mười", "Đi hết ba tầng ở Thiên Uy 10", 80, (e) => e.k === "het" && V().uy >= 10],
    ["m16", "Trời cũng phải nhường", "Đi hết ba tầng ở Thiên Uy 15", 150, (e) => e.k === "het" && V().uy >= 15],
  ];
  Object.keys(DA.DUONG).forEach((p, i) => MOCV.push(["d" + i, DA.DUONG[p][0] + " viên mãn", "Đi hết ba tầng với " + DA.DUONG[p][0] + " từ mười tầng", 35, (e) => e.k === "het" && DA.tang(p) >= 10]));
  H.MOCV = MOCV;
  function xetMoc(e, ch) {
    const w = WV();
    w.moc = w.moc || {};
    for (const m of MOCV) if (!w.moc[m[0]]) { let o = false; try { o = m[4](e); } catch (x) { loi(x); } if (o) { w.moc[m[0]] = 1; DA.WD().ngo += m[3]; ch.push(["Cột mốc " + m[1] + ", Ngộ +" + m[3], 1]); } }
  }
  /* mang một ấn về đời thật */
  G.vtGiu = (i) => {
    const c = S().canh;
    if (!c || c.k !== "vtgiu" || !c.ds.includes(i)) return null;
    const o = DA.da().co;
    if ((o[i] || 0) >= (A[i].max || 3)) { G.ap("xp+40"); return G.tiep(); }
    o[i] = (o[i] || 0) + 1;
    return G.tiep();
  };
  /* mở ấn khoá trong Đạo Tàng */
  H.GIAMO = 45;
  G.datMo = (i) => {
    const w = DA.WD(), g = H.GIAMO + Object.keys(w.mo).length * 15;
    if (!A[i] || !A[i].kh || w.mo[i] || w.ngo < g) return null;
    w.ngo -= g;
    w.mo[i] = 1;
    return "Đã mở " + A[i].ten + ", từ nay ấn này có thể hiện ra ở mọi kiếp.";
  };
  H.HANG = HANG;
  H.COT = COT;
  root.TKVT = H;
  if (typeof module !== "undefined") module.exports = H;
})(typeof window !== "undefined" ? window : globalThis);
