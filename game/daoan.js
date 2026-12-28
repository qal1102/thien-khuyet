/* Thiên Khuyết: Đạo Ấn.
   Mỗi lần lên một bậc thì chọn một trong ba ấn. Tám đường đạo, đi chung thì cộng hưởng, đi chéo thì ra Hợp Đạo.
   Ấn đổi cách đánh: cháy, độc, tê, kiếm ý, hồn. Trong trận, mọi thứ chạy quanh G.ra của engine, không sửa luật cũ. */
(function (root) {
  const G = root.TKG || require("./engine.js"),
    W = root.TKW || require("./gioi.js"),
    D = root.TKD || require("./data.js");
  const H = {};
  const S = () => G.state(),
    L = () => S().L,
    rnd = () => G.rnd(),
    ri = G.ri,
    pick = G.pick,
    may = (p) => rnd() * 100 < p,
    kep = (x, a, b) => Math.max(a, Math.min(b, x)),
    so = G.so;
  const c3 = (a, b, c) => (l) => [a, b, c][kep(l, 1, 3) - 1];

  /* ---------- tám đường ---------- */
  const DUONG = {
    kiem: ["Kiếm Đạo", "#e8dcae", "Tích kiếm ý, đủ thì bộc phát", "kim"],
    loi: ["Lôi Đạo", "#b69cff", "Làm địch tê liệt, sét đánh dồn", "loi"],
    hoa: ["Hoả Đạo", "#ff7a45", "Đốt chồng tầng, cháy tới nổ", "hoa"],
    huyet: ["Huyết Đạo", "#e0405e", "Càng ít máu càng mạnh, đánh để sống", "ma"],
    doc: ["Độc Đạo", "#8fd06a", "Độc ngấm dần, không bao giờ tan", "moc"],
    the: ["Thể Đạo", "#d3a05c", "Khiên dày, phản đòn, lấy thịt đè người", "tho"],
    hon: ["Hồn Đạo", "#9fb4d8", "Gọi vong hồn ra đánh thay", "thuy"],
    co: ["Thiên Cơ Đạo", "#e6c35c", "Linh lực, thời gian, vận số", null],
  };
  const HIEM = ["Thường", "Hiếm", "Tuyệt"];
  /* p: đường, h: độ hiếm, x: ba mức, mo: lời. Các móc: st, dau, nhan, danh, luot, dinh, ha, chet, bpt (kiếm ý bộc phát), tl (địch tê liệt) */
  const A = {
    /* kiếm */
    k1: { p: "kiem", h: 0, ten: "Dưỡng Kiếm", x: [1, 2, 3], mo: "Mỗi chiêu trúng đích được {x} kiếm ý. Đủ 10 thì tự bộc phát 260% công kích.", danh: (c, x) => c.kiem(x) },
    k2: { p: "kiem", h: 0, ten: "Mài Phong", x: [6, 10, 14], mo: "Bạo kích +{x}%.", st: (x) => ({ bao: x }) },
    k3: { p: "kiem", h: 0, ten: "Tam Điệp Lãng", x: [35, 50, 65], mo: "Phổ công chém thêm một nhát {x}%, cũng tính kiếm ý.", danh: (c, x) => c.id === "phocong" && (c.danh(x / 100, "kim", "Tam Điệp Lãng"), c.kiem(1)) },
    k4: { p: "kiem", h: 0, ten: "Kiếm Minh", x: [2, 3, 4], mo: "Mỗi kiếm ý đang có thêm {x}% sát thương.", nhan: (T, x) => 1 + (T.a.kiem * x) / 100 },
    k5: { p: "kiem", h: 1, ten: "Vô Phong", x: [45, 65, 85], mo: "Bạo kích thì chém bồi một nhát {x}%.", danh: (c, x) => c.bao && c.danh(x / 100, "kim", "Vô Phong") },
    k6: { p: "kiem", h: 1, ten: "Nhất Tự Kiếm", x: [70, 110, 150], mo: "Chiêu đầu tiên của trận mạnh thêm {x}%.", nhan: (T, x) => (T.a.chieu ? 1 : 1 + x / 100) },
    k7: { p: "kiem", h: 1, ten: "Kiếm Vực", x: [8, 7, 6], mo: "Kiếm ý chỉ cần {x} là bộc phát." },
    k8: { p: "kiem", h: 2, ten: "Vạn Kiếm Triều Tông", x: [60, 90, 120], mo: "Kiếm ý bộc phát mạnh thêm {x}%, xong giữ lại nửa số kiếm ý." },
    k9: { p: "kiem", h: 2, ten: "Nhân Kiếm Hợp Nhất", x: [80, 115, 150], kh: 1, mo: "Ba chiêu liền không lặp thì chiêu thứ tư mạnh thêm {x}%.", nhan: (T, x) => (T.a.khac >= 3 ? 1 + x / 100 : 1) },
    /* lôi */
    l1: { p: "loi", h: 0, ten: "Tĩnh Điện", x: [1, 2, 3], mo: "Mỗi chiêu trúng gây {x} Tê. Mỗi Tê bớt 4% sức địch, đủ 5 thì tê liệt một lượt.", danh: (c, x) => c.te(x) },
    l2: { p: "loi", h: 0, ten: "Thiểm Lôi", x: [28, 38, 48], mo: "Đánh trúng có {x}% dẫn thêm một tia sét 80%.", danh: (c, x) => may(x) && c.danh(0.8, "loi", "Thiểm Lôi") },
    l3: { p: "loi", h: 0, ten: "Lôi Thể", x: [3, 5, 7], mo: "Mỗi lượt hồi thêm {x} linh lực.", st: (x) => ({ lkh: x }) },
    l4: { p: "loi", h: 0, ten: "Kinh Trập", x: [90, 130, 170], mo: "Vào trận, sét đánh trước một tia {x}%.", dau: (c, x) => c.danh(x / 100, "loi", "Kinh Trập") },
    l5: { p: "loi", h: 1, ten: "Dẫn Lôi Châm", x: [6, 9, 12], mo: "Địch nhận thêm {x}% sát thương với mỗi tầng Tê.", nhan: (T, x) => 1 + (T.a.te * x) / 100 },
    l6: { p: "loi", h: 1, ten: "Lôi Phạt", x: [150, 210, 270], mo: "Địch vừa tê liệt thì ăn ngay một đạo sét {x}%.", tl: (c, x) => c.danh(x / 100, "loi", "Lôi Phạt") },
    l7: { p: "loi", h: 1, ten: "Hồi Lôi", x: [40, 55, 70], mo: "Chiêu hệ Lôi nổ thêm lần nữa với {x}% sức.", danh: (c, x) => c.h === "loi" && c.sat && c.nga((c.sat * x) / 100, "loi", "Hồi Lôi") },
    l8: { p: "loi", h: 2, ten: "Lôi Trì", x: [4, 3, 2], mo: "Tê chỉ cần {x} tầng là tê liệt." },
    l9: { p: "loi", h: 2, ten: "Thiên Kiếp Chi Thể", x: [200, 280, 360], kh: 1, mo: "Cứ lượt thứ ba, thiên lôi giáng {x}%.", luot: (c, x) => c.T.a.n % 3 === 0 && c.danh(x / 100, "loi", "Thiên lôi", 1) },
    /* hoả */
    h1: { p: "hoa", h: 0, ten: "Hoả Chủng", x: [2, 3, 4], mo: "Mỗi chiêu trúng gây {x} Cháy. Mỗi tầng đốt 6% công kích mỗi lượt, tắt dần.", danh: (c, x) => c.chay(x) },
    h2: { p: "hoa", h: 0, ten: "Dầu Sôi", x: [25, 45, 65], mo: "Cháy đau hơn {x}%." },
    h3: { p: "hoa", h: 0, ten: "Tro Nóng", x: [8, 12, 16], mo: "Hạ địch đang Cháy thì hồi {x}% máu.", ha: (c, x) => c.T.a.chay && c.hoi(x / 100) },
    h4: { p: "hoa", h: 0, ten: "Hoả Giáp", x: [2, 4, 6], mo: "Ai đánh trúng ngươi thì dính {x} Cháy.", dinh: (c, x) => c.chay(x) },
    h5: { p: "hoa", h: 1, ten: "Phong Trợ Hoả", x: [50, 70, 90], mo: "Cháy tắt chậm hơn {x}%." },
    h6: { p: "hoa", h: 1, ten: "Bạo Viêm", x: [12, 10, 8], mo: "Cháy đủ {x} tầng thì nổ, mỗi tầng 24% công kích, cháy lại từ nửa." },
    h7: { p: "hoa", h: 1, ten: "Dục Hoả", x: [30, 45, 60], mo: "Máu dưới nửa, mọi sát thương +{x}%.", nhan: (T, x) => (T.hp < T.max * 0.5 ? 1 + x / 100 : 1) },
    h8: { p: "hoa", h: 2, ten: "Niết Bàn", x: [35, 50, 65], mo: "Mỗi trận một lần, chết thì sống lại với {x}% máu, địch dính 10 Cháy.", chet: (c, x) => (c.T.a.nb ? 0 : ((c.T.a.nb = 1), c.chay(10), x / 100)) },
    h9: { p: "hoa", h: 2, ten: "Phần Thiên", x: [2, 3, 4], kh: 1, mo: "Địch từ 6 Cháy trở lên thì mỗi lượt mất thêm {x}% máu tối đa.", luot: (c, x) => c.T.a.chay >= 6 && c.nga((c.d.max * x * (c.d.trum ? 0.6 : 1)) / 100, "hoa", "Phần Thiên", 1) },
    /* huyết */
    u1: { p: "huyet", h: 0, ten: "Khát Máu", x: [9, 14, 19], mo: "Hút máu +{x}%.", st: (x) => ({ hut: x }) },
    u2: { p: "huyet", h: 0, ten: "Huyết Nộ", x: [3, 4.5, 6], mo: "Cứ mất 10% máu thì sát thương +{x}%.", nhan: (T, x) => 1 + (Math.floor((1 - T.hp / T.max) * 10) * x) / 100 },
    u3: { p: "huyet", h: 0, ten: "Thích Huyết", x: [18, 26, 34], mo: "Mỗi chiêu tự mất 3% máu, sát thương +{x}%.", nhan: (T, x) => 1 + x / 100, danh: (c) => { c.T.hp = Math.max(1, c.T.hp - Math.round(c.T.max * 0.03)); } },
    u4: { p: "huyet", h: 0, ten: "Huyết Thực", x: [10, 15, 20], mo: "Hạ địch thì hồi {x}% máu.", ha: (c, x) => c.hoi(x / 100) },
    u5: { p: "huyet", h: 1, ten: "Cuồng Huyết", x: [30, 45, 60], mo: "Dưới 40% máu, sát thương +{x}% và chiêu nào cũng hồi 6% máu.", nhan: (T, x) => (T.hp < T.max * 0.4 ? 1 + x / 100 : 1), danh: (c) => c.T.hp < c.T.max * 0.4 && c.hoi(0.06) },
    u6: { p: "huyet", h: 1, ten: "Huyết Khế", x: [70, 100, 130], mo: "Mất bao nhiêu máu ở lượt trước thì chiêu này cộng thêm {x}% số ấy.", danh: (c, x) => c.T.a.mat && c.nga((c.T.a.mat * x) / 100, "ma", "Huyết Khế") },
    u7: { p: "huyet", h: 1, ten: "Nghịch Huyết", x: [20, 30, 40], mo: "Máu hồi dư thành khiên, tối đa {x}% máu." },
    u8: { p: "huyet", h: 2, ten: "Bất Tử Huyết Thân", x: [25, 35, 45], mo: "Mỗi trận một lần, đòn chí mạng chỉ để lại vết sẹo: còn {x}% máu, chiêu sau gấp đôi.", nhan: (T) => (T.a.bt === 1 ? 2 : 1), chet: (c, x) => (c.T.a.bt ? 0 : ((c.T.a.bt = 1), x / 100)), danh: (c) => { if (c.T.a.bt === 1) c.T.a.bt = 2; } },
    u9: { p: "huyet", h: 2, ten: "Huyết Hải", x: [2, 3, 4], kh: 1, mo: "Mỗi lượt địch mất {x}% máu tối đa, ngươi hồi một nửa số đó.", luot: (c, x) => { const n = c.nga((c.d.max * x * (c.d.trum ? 0.6 : 1)) / 100, "ma", "Huyết Hải", 1); c.hoiSo(Math.min(n / 2, c.T.max * 0.06)); } },
    /* độc */
    d1: { p: "doc", h: 0, ten: "Độc Thủ", x: [1, 2, 3], mo: "Mỗi chiêu trúng gây {x} Độc. Mỗi tầng gây 4% công kích mỗi lượt, không tan.", danh: (c, x) => c.doc(x) },
    d2: { p: "doc", h: 0, ten: "Thấm Cốt", x: [20, 35, 50], mo: "Độc đau hơn {x}%." },
    d3: { p: "doc", h: 0, ten: "Độc Vụ", x: [3, 5, 7], mo: "Vào trận, địch dính sẵn {x} Độc.", dau: (c, x) => c.doc(x) },
    d4: { p: "doc", h: 0, ten: "Hủ Thực", x: [4, 6, 8], mo: "Cứ 5 Độc thì địch nhận thêm {x}% sát thương.", nhan: (T, x) => 1 + (Math.min(8, Math.floor(T.a.doc / 5)) * x) / 100 },
    d5: { p: "doc", h: 1, ten: "Dẫn Độc", x: [60, 85, 110], mo: "Phổ công làm Độc phát tác ngay {x}% một lần.", danh: (c, x) => c.id === "phocong" && c.T.a.doc && c.nga((c.satDoc() * x) / 100, "moc", "Dẫn Độc") },
    d6: { p: "doc", h: 1, ten: "Độc Nhân", x: [3, 5, 7], mo: "Ai đánh trúng ngươi thì dính {x} Độc.", dinh: (c, x) => c.doc(x) },
    d7: { p: "doc", h: 1, ten: "Cổ Vương", x: [1, 2, 3], mo: "Mỗi lượt Độc tự sinh thêm {x} tầng.", luot: (c, x) => c.T.a.doc && c.doc(x) },
    d8: { p: "doc", h: 2, ten: "Nhất Kích Đoạn Trường", x: [15, 20, 25], mo: "Địch từ 15 Độc, máu dưới {x}% thì chết ngay.", luot: (c, x) => c.T.a.doc >= 15 && c.d.hp < (c.d.max * x) / 100 && c.nga(c.d.hp + 1, "moc", "Đoạn Trường", 1) },
    d9: { p: "doc", h: 2, ten: "Dĩ Độc Dưỡng Thân", x: [14, 20, 26], kh: 1, mo: "Hồi máu bằng {x}% sát thương Độc." },
    /* thể */
    t1: { p: "the", h: 0, ten: "Thiết Bì", x: [9, 14, 19], mo: "Khí huyết +{x}%.", st: (x) => ({ hp: x }) },
    t2: { p: "the", h: 0, ten: "Kim Thân", x: [10, 16, 22], mo: "Vào trận có khiên {x}% máu.", dau: (c, x) => c.khien(x / 100) },
    t3: { p: "the", h: 0, ten: "Phản Chấn", x: [14, 22, 30], mo: "Phản lại {x}% sát thương phải chịu.", st: (x) => ({ phan: x }) },
    t4: { p: "the", h: 0, ten: "Cương Khí", x: [9, 13, 17], mo: "Hộ thể thì thêm khiên {x}% máu.", danh: (c, x) => c.id === "thu" && c.khien(x / 100) },
    t5: { p: "the", h: 1, ten: "Dĩ Thể Vi Khí", x: [3, 4.5, 6], mo: "Mỗi chiêu trúng cộng thêm {x}% khí huyết tối đa.", danh: (c, x) => c.sat && c.nga((c.T.max * x) / 100, "tho", "Dĩ Thể Vi Khí") },
    t6: { p: "the", h: 1, ten: "Bất Động Như Sơn", x: [20, 30, 40], mo: "Đang có khiên thì sát thương +{x}%.", nhan: (T, x) => (T.khien > 0 ? 1 + x / 100 : 1) },
    t7: { p: "the", h: 1, ten: "Bách Luyện", x: [4, 6, 8], mo: "Mỗi lần bị đánh, sát thương +{x}% tới hết trận, tối đa 10 lần.", nhan: (T, x) => 1 + (Math.min(10, T.a.dinhN) * x) / 100 },
    t8: { p: "the", h: 2, ten: "Kim Cang Bất Hoại", x: [24, 20, 16], mo: "Không đòn nào làm ngươi mất quá {x}% máu." },
    t9: { p: "the", h: 2, ten: "Chấn Sơn Hà", x: [70, 100, 130], kh: 1, mo: "Khiên đỡ bao nhiêu thì trả lại địch {x}% bấy nhiêu.", luot: (c, x) => c.T.a.khM > 0 && c.nga((c.T.a.khM * x) / 100, "tho", "Chấn Sơn Hà", 1) },
    /* hồn */
    n1: { p: "hon", h: 0, ten: "Câu Hồn", x: [1, 2, 3], mo: "Vào trận có sẵn {x} hồn. Mỗi hồn đánh 18% công kích mỗi lượt.", dau: (c, x) => c.hon(x) },
    n2: { p: "hon", h: 0, ten: "Chiêu Hồn Khúc", x: [4, 3, 2], mo: "Cứ {x} lượt gọi thêm một hồn.", luot: (c, x) => c.T.a.n % x === 0 && c.hon(1) },
    n3: { p: "hon", h: 0, ten: "Quỷ Hoả", x: [25, 45, 65], mo: "Hồn đánh đau hơn {x}%." },
    n4: { p: "hon", h: 0, ten: "Hồn Thuẫn", x: [2, 3, 4], mo: "Mỗi hồn đỡ thay ngươi {x}% sát thương." },
    n5: { p: "hon", h: 1, ten: "Tế Hồn", x: [65, 90, 115], mo: "Hộ thể thì mọi hồn lao ra nổ, mỗi hồn {x}%, còn lại một.", danh: (c, x) => { const n = c.T.a.hon; if (c.id === "thu" && n > 1) { c.danh((n * x) / 100, "ma", "Tế Hồn", 1); c.T.a.hon = 1; } } },
    n6: { p: "hon", h: 1, ten: "Vạn Hồn Phiên", x: [7, 8, 10], mo: "Giữ được tới {x} hồn thay vì 5." },
    n7: { p: "hon", h: 1, ten: "Đoạt Phách", x: [5, 7, 9], mo: "Mỗi hồn có {x}% làm địch đứng sững một lượt.", luot: (c, x) => !c.d.choang && may(Math.min(45, c.T.a.hon * x)) && c.sung("Đoạt Phách") },
    n8: { p: "hon", h: 2, ten: "Quỷ Vương Giáng Thế", x: [120, 170, 220], mo: "Đủ số hồn tối đa thì Quỷ Vương đánh mỗi lượt {x}%.", luot: (c, x) => c.T.a.hon >= c.honMax() && c.danh(x / 100, "ma", "Quỷ Vương", 1) },
    n9: { p: "hon", h: 2, ten: "Thế Mệnh", x: [9, 12, 15], kh: 1, mo: "Chết thì mọi hồn chết thay, mỗi hồn trả lại {x}% máu.", chet: (c, x) => { const n = c.T.a.hon; if (n < 2) return 0; c.T.a.hon = 0; return Math.min(0.9, (n * x) / 100); } },
    /* thiên cơ */
    c1: { p: "co", h: 0, ten: "Tụ Linh", x: [20, 32, 45], mo: "Vào trận thêm {x} linh lực.", dau: (c, x) => { c.T.lk = Math.min(120, c.T.lk + x); } },
    c2: { p: "co", h: 0, ten: "Ngộ Tính", x: [8, 13, 18], mo: "Tu luyện nhanh hơn {x}%.", st: (x) => ({ xp: x }) },
    c3: { p: "co", h: 0, ten: "Khí Vận Hậu Thuẫn", x: [5, 8, 11], mo: "Khí vận +{x}, linh thạch kiếm được +15%.", st: (x) => ({ van: x, lt: 15 }) },
    c4: { p: "co", h: 0, ten: "Xảo Thủ", x: [12, 18, 24], mo: "Ra chiêu xong được trả lại {x}% linh lực.", danh: (c, x) => { if (c.lkTon > 0) c.T.lk = Math.min(120, c.T.lk + (c.lkTon * x) / 100); } },
    c5: { p: "co", h: 1, ten: "Hồi Quang", x: [20, 28, 36], mo: "{x}% chiêu vừa ra không phải chờ.", danh: (c, x) => c.T.cd[c.id] > 0 && may(x) && ((c.T.cd[c.id] = 0), c.nhan("Hồi Quang", "#e6c35c")) },
    c6: { p: "co", h: 1, ten: "Thiên Nhãn", x: [28, 40, 52], mo: "Địch đang tụ lực hoặc sắp trọng kích thì sát thương +{x}%.", nhan: (T, x) => (T.d.y && (T.d.y.k === "nang" || T.d.y.k === "tu") ? 1 + x / 100 : 1) },
    c7: { p: "co", h: 1, ten: "Liên Hoàn Kế", x: [25, 40, 55], mo: "Liên chiêu đúng hệ mạnh thêm {x}% và hồi 12 linh lực.", danh: (c, x) => { if (c.combo) { c.nga((c.sat * x) / 100, c.h, "Liên Hoàn Kế"); c.T.lk = Math.min(120, c.T.lk + 12); } } },
    c8: { p: "co", h: 2, ten: "Nghịch Thời", x: [65, 80, 100], mo: "Mỗi trận một lần, máu xuống dưới 30% thì quay về mốc {x}%.", luot: (c, x) => { if (!c.T.a.nt && c.T.hp < c.T.max * 0.3) { c.T.a.nt = 1; c.T.hp = Math.max(c.T.hp, Math.round((c.T.max * x) / 100)); c.nhan("Nghịch Thời", "#e6c35c", 1); } } },
    c9: { p: "co", h: 2, ten: "Trộm Một Khắc", x: [5, 4, 3], kh: 1, mo: "Cứ lượt thứ {x}, địch đứng yên nhìn ngươi đánh." },
  };
  /* Hợp Đạo: cần ba tầng ở cả hai đường */
  const HOP = {
    y1: { q: ["kiem", "loi"], ten: "Lôi Kiếm Hợp Bích", mo: "Kiếm ý bộc phát mạnh thêm 60% và gây 3 Tê.", bpt: (c) => c.te(3) },
    y2: { q: ["kiem", "huyet"], ten: "Huyết Ẩm Kiếm", mo: "Kiếm ý bộc phát hồi 12% máu.", bpt: (c) => c.hoi(0.12) },
    y3: { q: ["hoa", "doc"], ten: "Độc Viêm", mo: "Cháy và Độc cùng có mặt thì cả hai đau gấp rưỡi." },
    y4: { q: ["hoa", "loi"], ten: "Thiên Hoả", mo: "Địch tê liệt thì dính ngay 8 Cháy.", tl: (c) => c.chay(8) },
    y5: { q: ["the", "huyet"], ten: "Huyết Ngọc Kim Thân", mo: "Hồi bao nhiêu máu thì được thêm nửa số ấy làm khiên." },
    y6: { q: ["hon", "doc"], ten: "Thi Độc", mo: "Mỗi hồn đánh trúng gây thêm 1 Độc." },
    y7: { q: ["hon", "huyet"], ten: "Huyết Tế Vạn Hồn", mo: "Hồn đánh được bao nhiêu, ngươi hồi 30% bấy nhiêu." },
    y8: { q: ["co", "loi"], ten: "Lôi Toán", mo: "Cứ dùng hết 100 linh lực thì sét giáng 180%.", danh: (c) => { c.T.a.lkD = (c.T.a.lkD || 0) + Math.max(0, c.lkTon); if (c.T.a.lkD >= 100) { c.T.a.lkD -= 100; c.danh(1.8, "loi", "Lôi Toán", 1); } } },
    y9: { q: ["co", "kiem"], ten: "Kiếm Toán", mo: "Bạo kích thì hồi 10 linh lực và thêm 1 kiếm ý.", danh: (c) => { if (c.bao) { c.T.lk = Math.min(120, c.T.lk + 10); c.kiem(1); } } },
    y10: { q: ["the", "hoa"], ten: "Dung Nham Thể", mo: "Đang có khiên mà bị đánh thì kẻ đánh dính 8 Cháy.", dinh: (c) => c.T.a.khT && c.chay(8) },
    y11: { q: ["co", "hon"], ten: "Thông Linh", mo: "Vào trận là đủ hồn.", dau: (c) => c.hon(99) },
    y12: { q: ["the", "doc"], ten: "Độc Giáp", mo: "Đang có khiên thì mỗi lượt địch dính 4 Độc.", luot: (c) => c.T.khien > 0 && c.doc(4) },
  };
  for (const k in HOP) A[k] = Object.assign({ p: "hop", h: 3, x: [0, 0, 0], max: 1 }, HOP[k]);
  /* mốc của từng đường, tính theo tổng cấp ấn */
  const MOC = [3, 6, 10];
  const CONG = {
    kiem: ["Mỗi chiêu thêm 1 kiếm ý", "Kiếm ý bộc phát +80%", "Mỗi lần bộc phát, sát thương +12% tới hết trận"],
    loi: ["Mỗi chiêu thêm 1 Tê", "Địch vừa tê liệt nhận thêm 35% sát thương", "Chiêu nào cũng kèm một tia sét 60%"],
    hoa: ["Mỗi chiêu thêm 2 Cháy", "Cháy đau hơn 40%", "Cháy không bao giờ tắt"],
    huyet: ["Hút máu +12%", "Dưới nửa máu, sát thương +35%", "Hạ địch là đầy máu"],
    doc: ["Mỗi chiêu thêm 1 Độc", "Độc đau hơn 40%", "Cứ bốn lượt, Độc nhân đôi"],
    the: ["Vào trận có khiên 12%", "Giảm 12% sát thương", "Phản đòn +45%, khí huyết +20%"],
    hon: ["Vào trận có thêm 2 hồn", "Hồn đánh đau hơn 50%", "Hồn đánh hai lần mỗi lượt"],
    co: ["Mỗi lượt thêm 5 linh lực, cứ 10 linh lực đang có thì sát thương +3%", "Chờ chiêu ngắn hơn một lượt", "Một phần tư số lượt, địch đứng yên"],
  };
  Object.assign(H, { DUONG, HIEM, A, HOP, MOC, CONG });

  /* ---------- sổ ấn ---------- */
  const da = () => (L().da = L().da || { co: {}, doi: 2 });
  H.da = da;
  /* ấn trong chuyến Vạn Tượng Cảnh chỉ sống trong chuyến đó */
  const tam = () => (L().vtc && L().vtc.an) || null;
  let nhoK = "", nhoV = null, nhoDa = null, nhoT = {}, trongDo = 0;
  const co = () => {
    const l = L();
    if (!l || !l.da) return {};
    if (trongDo && nhoDa === l.da && nhoV) return nhoV;
    const t = tam(), k = JSON.stringify([l.da.co, t]);
    if (k === nhoK) { nhoDa = l.da; return nhoV; }
    /* trong Vạn Tượng Cảnh, ấn của đời thật lặng xuống, chuyến nào cũng ghép lại từ đầu */
    const o = {}, g = t || l.da.co;
    for (const i in g) if (A[i]) o[i] = Math.min(A[i].max || 3, g[i]);
    nhoK = k; nhoDa = l.da; nhoT = {};
    return (nhoV = o);
  };
  H.co = co;
  const cap = (id) => co()[id] || 0;
  const x = (id) => A[id].x[kep(cap(id), 1, 3) - 1];
  const tang = (p) => { let n = 0; const o = co(); if (o === nhoV && nhoT[p] !== undefined) return nhoT[p]; for (const i in o) if (A[i] && A[i].p === p) n += o[i]; if (o === nhoV) nhoT[p] = n; return n; };
  const moc = (p, i) => tang(p) >= MOC[i];
  Object.assign(H, { cap, tang, moc });
  H.tong = () => Object.values(co()).reduce((a, b) => a + b, 0);
  H.boNho = () => { nhoK = ""; nhoDa = null; };
  const lap = (moCua, fn) => { const o = co(); for (const i in o) if (A[i] && A[i][moCua]) fn(A[i], i); };
  const loi = (e) => { if (typeof process !== "undefined" && process.env && process.env.TMLOI) throw e; else if (root.TKLT) root.TKLT.ghiLoi(e, "đạo ấn"); };

  /* chỉ số ngoài trận, engine gọi vào trước lúc chốt trần */
  G.anSt = (cong) => {
    if (!L().da) return;
    lap("st", (a, i) => cong(a.st(x(i))));
    if (moc("huyet", 0)) cong({ hut: 12 });
    if (moc("the", 1)) cong({ giam: 12 });
    if (moc("the", 2)) cong({ phan: 45, hp: 20 });
    if (moc("co", 0)) cong({ lkh: 5 });
  };
  /* sức mạnh của ấn đổi ra con số để người chơi thấy mình lên */
  const heSo = () => { let s = 0; const o = co(); for (const i in o) if (A[i] && !A[i].st) s += o[i] * [3, 5, 8, 9][A[i].h]; for (const p in DUONG) s += [0, 1, 2].filter((k) => moc(p, k)).length * 7; return 1 + s / 100; };
  H.heSo = heSo;
  const luc0 = G.luc;
  G.luc = function () { return Math.round(luc0.apply(this, arguments) * heSo()); };
  /* từ lúc có ấn, địch cũng không còn là người thường: sức địch đi theo bộ ấn của người chơi, trùm nặng tay hơn hẳn */
  const EV = (k, d) => (typeof process !== "undefined" && process.env && process.env[k] !== undefined ? +process.env[k] : d);
  const td0 = G.taoDich;
  G.taoDich = function (o) {
    const d = td0.apply(this, arguments), l = L();
    try {
      if (!l || !l.da || l.vtc || l.luot < 12 || (o && (o.ta || o.tamma))) return d;
      const h = heSo() - 1, a = (EV("DA0", 1.5) + h * EV("DA1", 2.4)) * (d.trum ? 1 : d.tinh ? 0.8 : EV("DAT", 0.55)), m = d.trum ? 1.1 + h * EV("DH", 0.6) : 1 + h * 0.2;
      d.cong *= Math.min(14, Math.max(1, a)); d.hp = Math.round(d.hp * m); d.max = Math.round(d.max * m);
      /* đạo vận hộ thân: ấn càng nhiều thì kẻ địch cùng tầm càng biết chống */
      d.kan = 1 / (1 + h * EV("DAK", 0.9) * (d.trum ? 1 : 0.6)); d.hoan = 1 / (1 + h * EV("DAR", 0.6) * (d.trum ? 1 : 0.6));
    } catch (e) { loi(e); }
    return d;
  };
  const db0 = G.duBao;
  /* đánh thử trong đầu: chạy trước vài trận trên bản sao để biết cơ hội thật, không động vào người chơi */
  const st0 = G.st; let stL = null, stV = null, stD = 0;
  G.st = function () {
    if (!trongDo) return st0.apply(this, arguments);
    const l = L(), d = l.danDoc > 60 ? 1 : 0; if (stL !== l || stD !== d) { stV = st0(); stL = l; stD = d; } return Object.assign({}, stV);
  };
  G.thuTran = (o, n, ngu) => {
    if (trongDo) return null;
    const s = G.state(), l0 = s.L, c0 = s.canh, h0 = s.hang, nho = {}; let w = 0;
    /* nhật ký, sổ dài thì trận đấu không đụng tới, dùng chung cho nhẹ máy */
    for (const k in l0) if (k !== "da" && l0[k] && typeof l0[k] === "object") { const t = JSON.stringify(l0[k]); if (t.length < 4000) nho[k] = t; }
    const sao = () => { const o1 = Object.assign({}, l0); for (const k in nho) o1[k] = JSON.parse(nho[k]); return o1; };
    trongDo = 1;
    try { for (let i = 0; i < n; i++) { s.L = sao(); s.hang = []; s.canh = null; G.vaoTran(Object.assign({}, o), ngu || { k: "tg", sau: "", args: [] }); G.tuDanh(); if (s.canh.T.xong === "thang") w++; } }
    catch (e) { loi(e); w = -1; } finally { trongDo = 0; stL = stV = null; s.L = l0; s.canh = c0; s.hang = h0; }
    return w < 0 ? null : (w + 0.5) / (n + 1);
  };
  /* mỗi bộ chiêu, bộ ấn mạnh một kiểu: đo riêng cho từng người rồi mới dự báo */
  const sucDich = (o) => { const a = G.st(), d = G.taoDich(o), l = L(); return Math.log(Math.max(1e-9, (a.CONG * (1.7 + l.r * 0.07) * (1 + (a.bao * a.bst) / 1e4) * a.MAU) / Math.max(1e-9, d.cong * d.max * 0.92))); };
  const khoaDo = () => { const l = L(), da = l.da || {}; return [l.r, l.t >> 1, (l.mang || []).map((k) => k + (l.sk[k] || 0)).join(""), Object.keys(da.co || {}).length, Math.round(Math.log(heSo()) * 8)].join("|"); };
  let dangDo = null;
  const doRieng = (tung) => {
    if (trongDo) return; const l = L(), k = khoaDo(); if (l.vtc || (l.doR && l.doR.k === k) || (dangDo && dangDo.k === k && dangDo.l === l)) return;
    const v = (dangDo = { k, l, i: 0, r: { k } }), l0 = l.doR;
    /* dò mức địch mà mình thắng một nửa: mỗi bước tám trận, thường rồi tới trùm */
    const buoc = () => {
      if (dangDo !== v || L() !== l || l.vtc) return false;
      const tr = v.i >= 5 ? 1 : 0, ten = tr ? "t" : "n"; if (v.i % 5 === 0) { v.kho = 1.2; v.b = 1.9; }
      const m0 = l.mau; l.mau = 1; let p, x; try { const o = { ten: "", lv: G.lv(), kho: v.kho, h: "kim", loai: "nguoi", trum: tr }; x = sucDich(o); p = G.thuTran(o, 8); } finally { l.mau = m0; }
      if (p === null) { dangDo = null; return false; }
      v.kho *= p > 0.5 ? v.b : 1 / v.b; v.b = 1 + (v.b - 1) * 0.62; v.r[ten] = Math.round((v.i % 5 ? (v.r[ten] - x) / 2 : -x) * 1000) / 1000;
      if (++v.i >= 10) { l.doR = v.r; dangDo = null; return false; } return true;
    };
    if (tung || typeof document === "undefined") { while (buoc()); return; }
    const chay = () => { if (S().canh && S().canh.k === "tran") return setTimeout(chay, 800); if (buoc()) setTimeout(chay, 40); }; setTimeout(chay, l0 ? 300 : 30);
  };
  G.coThang = function (o) {
    const l = L(), tr = o.trum ? 1 : 0; if (!l.vtc && l.luot >= 12) doRieng();
    const f = l.doR && l.doR[tr ? "t" : "n"], y = sucDich(o) + Math.log(Math.max(0.05, l.mau));
    if (f !== undefined && f !== null) return 1 / (1 + Math.exp(-(tr ? 2.6 * (y + f) : 3.2 * (y + f) + 0.8)));
    const z = l.vtc ? 0 : Math.log(heSo()); return 1 / (1 + Math.exp(-(tr ? 2 * y + 6.9 * z : 1.7 + 2.8 * y + 9 * z)));
  };
  G.duBao = function (o) {
    if (G.gm("motDon") || G.gm("batTu") || L().vtc) return db0.apply(this, arguments);
    const p = G.coThang(o); return p >= 0.93 ? ["Dễ như trở bàn tay", 4, p] : p >= 0.78 ? ["Nắm chắc phần thắng", 3, p] : p >= 0.5 ? ["Ngang sức", 2, p] : p >= 0.22 ? ["Nguy hiểm", 1, p] : ["Chín phần chết", 0, p];
  };

  /* ---------- trong trận ---------- */
  const moiA = () => ({ kiem: 0, te: 0, chay: 0, doc: 0, hon: 0, n: 0, chieu: 0, khac: 0, ba: [], dinhN: 0, mat: 0, cong: 0, teBu: 0, tlN: 0 });
  const honMax = () => (cap("n6") ? x("n6") : 5);
  const tePhai = () => (cap("l8") ? x("l8") : 5);
  function ngu(T, id, fx) {
    const d = T.d, a = G.st(), c = id ? G.ct(id) : null, ds = [];
    const k = {
      T, d, id, h: c && c.h, a, ds,
      nga(v, h, ten, to) {
        v = Math.round(ten === "Đoạn Trường" ? v : v * (d.kan || 1));
        if (!(v > 0) || d.hp <= 0) return 0;
        let y = v;
        if (d.khien > 0) { const q = Math.min(d.khien, y); d.khien -= q; y -= q; }
        if (d.diNang && d.diNang.loc) y = d.diNang.loc(T, y, h);
        d.hp = Math.max(0, d.hp - y);
        ds.push({ t: "sat", v, ten, h, to });
        return y;
      },
      danh(m, h, ten, to) { return k.nga(a.CONG * m * nhanChung(T) * (0.94 + rnd() * 0.12), h, ten, to); },
      nhan(ten, m, to) { ds.push({ t: "chu", ten, m, to }); },
      hoiSo(v) {
        v = Math.round(v * (d.hoan || 1));
        if (!(v > 0) || T.hp <= 0) return;
        const du = T.hp + v - T.max;
        T.hp = Math.min(T.max, T.hp + v);
        ds.push({ t: "hoi", v });
        if (du > 0 && cap("u7")) T.khien = Math.max(T.khien, Math.min(Math.round((T.max * x("u7")) / 100), T.khien + du));
        if (cap("y5")) T.khien += Math.round(v / 2);
      },
      hoi(p) { k.hoiSo(T.max * p); },
      khien(p) { const v = Math.round(T.max * p); T.khien += v; ds.push({ t: "khien", v }); },
      kiem(n) {
        T.a.kiem += n;
        const can = cap("k7") ? x("k7") : 10;
        let lan = 0;
        while (T.a.kiem >= can && d.hp > 0 && lan++ < 3) {
          const co1 = T.a.kiem;
          T.a.kiem = cap("k8") ? Math.floor(co1 / 2) : co1 - can;
          if (T.a.kiem >= can) T.a.kiem = can - 1;
          k.danh(2.6 * (1 + (cap("k8") ? x("k8") / 100 : 0) + (moc("kiem", 1) ? 0.8 : 0) + (cap("y1") ? 0.6 : 0)), "kim", "Kiếm ý bộc phát", 1);
          if (moc("kiem", 2)) T.a.cong += 0.12;
          lap("bpt", (q) => q.bpt(k));
        }
      },
      te(n) {
        if (d.diNang && d.diNang.mienTe) return;
        T.a.te += n;
        if (T.a.te >= tePhai() && !d.choang) {
          T.a.te = 0;
          d.choang = 1;
          T.a.tlN = T.a.n + 1;
          k.nhan("Tê liệt", "#b69cff", 1);
          lap("tl", (q, i) => q.tl(k, x(i)));
        }
      },
      sung(ten) { d.choang = 1; k.nhan(ten, "#9fb4d8", 1); },
      chay(n) {
        T.a.chay = Math.min(60, T.a.chay + n);
        if (cap("h6") && T.a.chay >= x("h6")) { const s = T.a.chay; T.a.chay = Math.floor(s / 2); k.danh(s * 0.24, "hoa", "Bạo Viêm", 1); }
      },
      doc(n) { T.a.doc = Math.min(99, T.a.doc + n); },
      satDoc() { return a.CONG * T.a.doc * 0.04 * (1 + (cap("d2") ? x("d2") / 100 : 0) + (moc("doc", 1) ? 0.4 : 0)) * (cap("y3") && T.a.chay ? 1.5 : 1); },
      satChay() { return a.CONG * T.a.chay * 0.06 * (1 + (cap("h2") ? x("h2") / 100 : 0) + (moc("hoa", 1) ? 0.4 : 0)) * (cap("y3") && T.a.doc ? 1.5 : 1); },
      hon(n) { T.a.hon = Math.min(honMax(), T.a.hon + n); },
      honMax,
    };
    return k;
  }
  H.ngu = ngu;
  const nhanChung = (T) => (1 + (T.a.cong || 0)) * (moc("co", 0) ? 1 + Math.floor(T.lk / 10) * 0.03 : 1) * (moc("huyet", 1) && T.hp < T.max * 0.5 ? 1.35 : 1) * (moc("loi", 1) && T.a.tlN && T.a.n <= T.a.tlN ? 1.35 : 1);
  const day = (fx, T, k) => {
    if (!k.ds.length) return;
    fx.push({ ai: "an", ds: k.ds.splice(0), hp: T.hp, dhp: T.d.hp, kh: T.khien, dkh: T.d.khien, lk: T.lk });
  };
  const l0Vtc = () => !!L().vtc;
  const yeuTe = (T) => {
    /* Tê làm địch yếu tay: nhét vào hệ số mạnh của địch rồi rút ra khi tan */
    const d = T.d, m = -Math.min(d.trum ? 0.4 : 0.5, 1 - (1 - Math.min(0.4, T.a.te * 0.04)) * (1 - (cap("n4") ? Math.min(0.45, (T.a.hon * x("n4")) / 100) : 0))), lech = m - T.a.teBu;
    if (Math.abs(lech) > 1e-6) {
      const truoc = 1 + d.manh;
      d.manh += lech;
      T.a.teBu = m;
      if (d.y && d.y.st) d.y.st = Math.round((d.y.st * Math.max(0.1, 1 + d.manh)) / Math.max(0.1, truoc));
    }
  };

  const vao0 = G.vaoTran;
  G.vaoTran = function () {
    const c = vao0.apply(this, arguments), T = c && c.T;
    if (!T || !L().da) return c;
    try {
      T.a = moiA();
      const k = ngu(T, null);
      if (moc("the", 0)) k.khien(0.12);
      if (moc("hon", 0)) k.hon(2);
      lap("dau", (a, i) => a.dau(k, x(i)));
      T.moDau = k.ds.splice(0);
      if (T.d.hp <= 0) T.d.hp = 1;
      yeuTe(T);
    } catch (e) { loi(e); }
    return c;
  };
  const uoc0 = G.uocSat;
  G.uocSat = function (id, T) {
    let v = uoc0.apply(this, arguments);
    if (!v || !T || !T.a) return v;
    lap("nhan", (a, i) => { v *= a.nhan(T, x(i)); });
    return v * nhanChung(T);
  };
  const ra0 = G.ra;
  G.ra = function (id) {
    const cv = S().canh, T = cv && cv.T;
    if (!T || !T.a || T.xong) return ra0.apply(this, arguments);
    const d = T.d, ct = G.ct(id), laChieu = !!ct && G.dungDuoc(id);
    const a0 = { dhp: d.hp, hp: T.hp, kh: T.khien, cuoi: T.cuoi, lk: T.lk };
    T.a.khT = T.khien > 0;
    /* trộm một khắc: địch bỏ lượt */
    /* trùm vừa đứng sững thì tỉnh táo hai lượt, không khống chế liên miên được */
    d.mienCh = d.trum && T.a.tinh > 0 ? 1 : 0;
    if (d.mienCh) d.choang = 0;
    if (laChieu && !d.choang && !d.mienCh) {
      const n = T.a.n + 1;
      if ((cap("c9") && n % x("c9") === 0) || (moc("co", 2) && may(25))) { d.choang = 1; T.a.trom = 1; }
    }
    const fx = ra0.apply(this, arguments);
    if (!laChieu || !fx.length) return fx;
    try {
      const ta = fx.find((f) => f.ai === "ta"), dich = fx.filter((f) => f.ai === "dich" && f.sat > 0);
      if (T.a.tinh > 0) T.a.tinh--;
      if (d.trum && fx.some((f) => f.ai === "dich" && f.mien)) T.a.tinh = 2;
      if (T.a.trom) { T.a.trom = 0; const m = fx.find((f) => f.ai === "dich" && f.mien); if (m) m.ten = "Đứng yên một khắc"; }
      T.a.n++;
      const k = ngu(T, id);
      Object.assign(k, { sat: (ta && ta.sat) || 0, bao: ta && ta.bao, lan: (ct && ct.lan) || 1, combo: ta && ta.combo, lkTon: ct.lk > 0 ? ct.lk : 0 });
      let xong = T.xong;
      if (xong) fx.splice(fx.findIndex((f) => f.ai === "xong"), 1);
      /* trần sát thương mỗi đòn, và hồn đỡ thay */
      let mat = dich.reduce((s, f) => s + f.sat, 0);
      if (cap("t8") && mat) {
        const tran = (T.max * x("t8")) / 100;
        for (const f of dich) if (f.sat > tran) { const bot = Math.round(f.sat - tran); f.sat -= bot; f.hp = (f.hp || 0) + bot; mat -= bot; T.hp = Math.min(T.max, T.hp + bot); k.nhan("Kim Cang", "#d3a05c"); }
        if (xong === "thua" && T.hp > 0) { xong = null; T.xong = null; }
      }
      T.a.khM = Math.max(0, a0.kh - T.khien);
      if (d.hp > 0 || xong === "thang") {
        /* trúng đòn thì các ấn tấn công chạy */
        if (k.sat > 0 && d.hp > 0) {
          if (moc("kiem", 0)) k.kiem(1);
          if (moc("loi", 0)) k.te(1);
          if (moc("loi", 2)) k.danh(0.6, "loi", "Lôi ấn");
          if (moc("hoa", 0)) k.chay(2);
          if (moc("doc", 0)) k.doc(1);
          lap("danh", (a, i) => d.hp > 0 && a.danh(k, x(i)));
        } else if (d.hp > 0) lap("danh", (a, i) => /^(t4|n5|c4|c5|y8)$/.test(i) && a.danh(k, x(i)));
      }
      T.a.mat = mat;
      if (mat > 0) { T.a.dinhN++; lap("dinh", (a, i) => a.dinh(k, x(i))); }
      T.a.chieu++;
      if (T.a.ba[T.a.ba.length - 1] === undefined || !T.a.ba.includes(id)) T.a.ba.push(id); else T.a.ba = [id];
      if (T.a.khac >= 3) T.a.ba = [id];
      T.a.khac = T.a.ba.length;
      day(fx, T, k);
      /* chết mà có ấn giữ mạng */
      if (xong === "thua" || T.hp <= 0) {
        let p = 0;
        lap("chet", (a, i) => { if (!p) { p = a.chet(k, x(i)); if (p) k.nhan(a.ten, "#ffd76a", 1); } });
        if (p) {
          T.hp = Math.max(1, Math.round(T.max * p));
          T.xong = xong = null;
          T.luot++;
          T.lk = Math.min(120, T.lk + 9);
          for (const q in T.cd) if (T.cd[q] > 0) T.cd[q]--;
          day(fx, T, k);
        } else xong = "thua";
      }
      /* cuối lượt: hồn, cháy, độc */
      if (!xong && d.hp > 0) {
        if (T.a.hon > 0) {
          const v = 0.18 * (1 + (cap("n3") ? x("n3") / 100 : 0) + (moc("hon", 1) ? 0.5 : 0)) * T.a.hon * (moc("hon", 2) ? 2 : 1), s = k.danh(v, "ma", T.a.hon + " hồn");
          if (cap("y6")) k.doc(T.a.hon);
          if (cap("y7")) k.hoiSo(Math.min(T.max * 0.08, s * 0.3));
        }
        if (T.a.chay > 0) { k.nga(k.satChay(), "hoa", "Cháy"); if (!moc("hoa", 2)) T.a.chay = Math.max(0, T.a.chay - Math.max(1, Math.round(T.a.chay * 0.3 * (1 - (cap("h5") ? x("h5") / 100 : 0))))); }
        if (T.a.doc > 0) { const s = k.nga(k.satDoc(), "moc", "Độc"); if (cap("d9")) k.hoiSo(Math.min(T.max * 0.1, (s * x("d9")) / 100)); if (moc("doc", 2) && T.a.n % 4 === 0) T.a.doc = Math.min(99, T.a.doc * 2); }
        lap("luot", (a, i) => d.hp > 0 && a.luot(k, x(i)));
        if (moc("co", 1)) for (const q in T.cd) if (T.cd[q] > 0 && q !== id) T.cd[q]--;
      }
      if (T.hp > 0 && d.hp <= 0) {
        if (xong !== "thang" && d.diNang && d.diNang.chet && d.diNang.chet(T, k)) xong = null;
        else { xong = "thang"; if (moc("huyet", 2)) k.hoi(1); lap("ha", (a, i) => a.ha(k, x(i))); }
      }
      if (!xong && d.diNang && d.diNang.luot) { d.diNang.luot(T, k, id); if (T.hp <= 0) { let p = 0; lap("chet", (a, i) => { if (!p) p = a.chet(k, x(i)); }); if (p) T.hp = Math.round(T.max * p); else xong = "thua"; } if (d.hp <= 0) xong = "thang"; }
      /* trùm đánh lâu thì nổi điên: kéo dài trận không phải là một cách thắng */
      if (!xong && d.trum && !l0Vtc() && T.a.n > 8) { d.manh += 0.1; T.a.dien = (T.a.dien || 0) + 10; }
      yeuTe(T);
      day(fx, T, k);
      if (xong) { T.xong = xong; T.hp = Math.max(0, T.hp); fx.push({ ai: "xong", x: xong, hp: T.hp, dhp: d.hp, kh: T.khien, dkh: d.khien, lk: T.lk }); }
    } catch (e) { loi(e); }
    return fx;
  };

  /* chữ trạng thái cho màn đánh: [chữ, màu, lời giải thích] */
  H.thai = (T) => {
    if (!T.a) return { dich: [], ta: [] };
    const a = T.a, dich = [], ta = [];
    if (a.chay) dich.push(["Cháy " + a.chay, "#ff7a45", "Mỗi lượt đốt máu, tắt dần"]);
    if (a.doc) dich.push(["Độc " + a.doc, "#8fd06a", "Mỗi lượt mất máu, không tan"]);
    if (a.te) dich.push(["Tê " + a.te + "/" + tePhai(), "#b69cff", "Yếu tay, đủ tầng thì tê liệt"]);
    if (T.d.kan && T.d.kan < 0.9) dich.push(["Đạo vận −" + Math.round((1 - T.d.kan) * 100) + "%", "#c9b8ff", "Đạo vận hộ thân của địch chặn bớt sát thương do ấn gây ra"]);
    if (a.dien) dich.push(["Cuồng nộ +" + a.dien + "%", "#ff8a6b", "Trận kéo dài, địch đánh mỗi lúc một mạnh"]);
    if (T.d.trum && a.tinh > 0) dich.push(["Tỉnh táo " + a.tinh, "#e6c35c", "Vừa bị khống chế, chưa đứng sững lại được"]);
    if (T.d.diNang) (T.d.diNang.ten || []).forEach((q) => dich.push([q[0], "#e0b46a", q[1]]));
    if (cap("k1") || cap("k3") || moc("kiem", 0)) ta.push(["Kiếm ý " + a.kiem + "/" + (cap("k7") ? x("k7") : 10), "#e8dcae", "Đủ thì tự bộc phát"]);
    if (a.hon) ta.push(["Hồn " + a.hon + "/" + honMax(), "#9fb4d8", "Đánh thay ngươi mỗi lượt"]);
    if (cap("k9")) ta.push(["Khác chiêu " + Math.min(3, a.khac) + "/3", "#e8dcae", "Đủ ba thì chiêu sau mạnh hẳn"]);
    if (a.cong > 0.005) ta.push(["Sát thương +" + Math.round(a.cong * 100) + "%", "#ffd76a", ""]);
    return { dich, ta };
  };
  /* tự đánh biết dùng Hộ thể để nổ hồn */
  const gy0 = G.goiYDon;
  G.goiYDon = function () {
    const T = S().canh.T;
    if (T && T.a && cap("n5") && T.a.hon >= honMax() - 1 && G.dungDuoc("thu")) return "thu";
    return gy0.apply(this, arguments);
  };

  /* ---------- phát ấn ---------- */
  const WD = () => (S().W.da = S().W.da || { thay: {}, mo: {}, ngo: 0 });
  H.WD = WD;
  const moDuoc = (i) => !A[i].kh || WD().mo[i];
  H.moDuoc = moDuoc;
  function rut(n, o) {
    o = o || {};
    const c0 = co(), van = Math.min(30, G.st().van * 0.4) + (o.van || 0), ra = [];
    const con = (i) => (c0[i] || 0) < (A[i].max || 3) && moDuoc(i) && !ra.includes(i);
    const hop = Object.keys(HOP).filter((i) => con(i) && HOP[i].q.every((p) => tang(p) >= 3));
    if (hop.length && may(o.hop || 40)) ra.push(pick(hop));
    const quen = Object.keys(DUONG).filter((p) => tang(p) > 0).sort((p, q) => tang(q) - tang(p));
    let lan = 0;
    while (ra.length < n && lan++ < 300) {
      const v = rnd() * 100, h = o.hiem !== undefined && !ra.length ? o.hiem : v < 5 + van * 0.35 ? 2 : v < 32 + van * 0.8 ? 1 : 0;
      const p = quen.length && may(ra.length === 0 ? 72 : 42) ? (may(65) ? quen[0] : pick(quen)) : pick(Object.keys(DUONG));
      const ds = Object.keys(A).filter((i) => A[i].p === p && A[i].h === h && con(i));
      if (ds.length) ra.push(pick(ds));
    }
    return ra;
  }
  H.rut = rut;
  H.moChon = (o) => {
    const ds = rut(3, o);
    if (!ds.length) return null;
    ds.forEach((i) => (WD().thay[i] = 1));
    return Object.assign({ k: "daoan", ds, loi: "Trong thức hải nổi lên ba dấu ấn." }, o || {});
  };
  const LOI = ["Trong thức hải nổi lên ba dấu ấn, chờ ngươi đặt tay lên.", "Linh khí lặng xuống. Ba con đường mở ra cùng một lúc.", "Ngươi nghe ba giọng nói, giọng nào cũng là của ngươi.", "Trên vách đá hiện ra ba nét khắc còn nóng.", "Ba vì sao rơi xuống lòng bàn tay, chỉ giữ được một."];
  /* mỗi bậc một lần chọn; bản lưu cũ được bù vài lần cho đoạn đường đã đi */
  function xet() {
    const l = L();
    if (!l || l.lyDo || !l.tgs) return;
    const n = l.r * 4 + l.t, d = da();
    if (d.lv === undefined) {
      d.lv = 0;
      if (n === 0) S().hang.push({ k: "daoan", dau: 1, uu: 1 });
    }
    if (n < d.lv) d.lv = n;
    if (n > d.lv) {
      const bu = Math.min(n - d.lv > 4 ? 12 : 4, n - d.lv);
      for (let i = 0; i < bu; i++) S().hang.push({ k: "daoan", hiemTot: (d.lv + i + 1) % 4 === 0 ? 1 : 0 });
      d.doi = Math.min(6, (d.doi || 0) + (Math.floor(n / 4) > Math.floor(d.lv / 4) ? 2 : 0));
      d.lv = n;
    }
  }
  H.xet = xet;
  for (const ten of ["dotPha", "tiep"]) {
    const g = G[ten];
    G[ten] = function () {
      if (ten === "tiep") try { xet(); } catch (e) { loi(e); }
      const r = g.apply(this, arguments);
      try { if (ten === "dotPha") xet(); } catch (e) { loi(e); }
      const c = S().canh;
      if (c && c.k === "daoan" && !c.ds) {
        const o = H.moChon({ hiem: c.hiemTot ? 1 : c.dau ? 0 : undefined, loi: c.dau ? "Ngày đầu nhập đạo, ngươi đã phải chọn: đời này đi đường nào." : pick(LOI) });
        if (o) Object.assign(c, o); else { S().canh = null; return G.tiep(); }
      }
      return r;
    };
  }
  G.anChon = (i) => {
    const c = S().canh;
    if (!c || c.k !== "daoan" || !c.ds.includes(i)) return null;
    if (c.vtc && L().vtc) { const t = L().vtc.an; t[i] = (t[i] || 0) + 1; }
    else { const o = da().co; o[i] = Math.min(A[i].max || 3, (o[i] || 0) + 1); }
    nhoK = "";
    if (c.vtc && root.TKVT) return root.TKVT.sauAn(i);
    return G.tiep();
  };
  G.anDoi = () => {
    const c = S().canh, d = c && c.vtc ? L().vtc : da();
    if (!c || c.k !== "daoan" || !(d.doi > 0)) return null;
    d.doi--;
    const o = H.moChon({ hiem: c.hiem, vtc: c.vtc, loi: "Ngươi khép mắt rồi mở ra. Ba dấu ấn đã khác." });
    if (o) S().canh = Object.assign({}, c, o);
    return S().canh;
  };
  G.anBo = () => {
    const c = S().canh;
    if (!c || c.k !== "daoan") return null;
    if (c.vtc && root.TKVT) return root.TKVT.sauAn(null);
    G.ap("xp+20");
    return G.tiep();
  };
  H.loiAn = (i, l) => A[i].mo.replace(/\{x\}/g, String(A[i].x[kep(l || 1, 1, 3) - 1]).replace(".", ","));
  /* ghi đường đạo vào mộ chí và để kiếp sau nhớ lại */
  H.tenDao = () => {
    const a = Object.keys(DUONG).map((p) => [p, tang(p)]).sort((p, q) => q[1] - p[1]);
    if (!a[0][1]) return "";
    if (a[0][1] >= 10) return DUONG[a[0][0]][0] + " viên mãn";
    const h = Object.keys(HOP).find((i) => cap(i));
    if (h) return HOP[h].ten;
    return DUONG[a[0][0]][0] + (a[0][1] >= 6 ? " đại thành" : a[0][1] >= 3 ? " tiểu thành" : " nhập môn");
  };

  root.TKDA = H;
  if (typeof module !== "undefined") module.exports = H;
})(typeof window !== "undefined" ? window : globalThis);
