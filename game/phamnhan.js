/* Thiên Khuyết: Đường phàm nhân (V11).
   Người tạp/phế linh căn, hoặc người tự bỏ tu, rẽ vào ba đường: làm quan, thương nhân, thần y.
   Mỗi đường có mục tiêu, năm nấc thang, tay nghề riêng (không dùng thanh tu vi), tu sĩ phải tìm tới,
   ba kết cục riêng (bg_kt_12, bg_kt_13, bg_kt_14) và để lại dấu vết mang tên ngươi cho kiếp sau. */
(function (root) {
  "use strict";
  const G = root.TKG || require("./engine.js"),
    D = root.TKD || require("./data.js"),
    X = root.TKX || require("./truyen.js");

  const S = () => G.state && G.state(),
    L = () => (S() && S().L) || null,
    rnd = () => (G.rnd ? G.rnd() : Math.random()),
    ri = (a, b) => a + Math.floor(rnd() * (b - a + 1)),
    pick = (a) => a[Math.floor(rnd() * a.length)],
    kep = (x, a, b) => Math.max(a, Math.min(b, x)),
    so = (x) => (G.so ? G.so(x) : String(Math.round(x))),
    loi = (e) => {
      if (typeof process !== "undefined" && process.env && process.env.TMLOI) throw e;
      else if (root.TKLT && root.TKLT.ghiLoi) root.TKLT.ghiLoi(e, "đường phàm nhân");
    };

  const H = {};

  /* ---------- hằng số 3 đường, nấc thang, kết cục ---------- */
  const DUONG = {
    quan: {
      id: "quan",
      ten: "Làm quan",
      ngan: "Quan đạo",
      mo: "Giữ ấn nha môn, xử án công minh, nuôi lòng dân. Một tờ công văn có thể che chở cả một tông môn.",
      bg: "tamphu",
      ket: "kt_12",
      bgKet: "bg_kt_12",
      bac: ["Lại mục", "Huyện thừa", "Tri huyện", "Tri phủ", "Phụ mẫu thiên hạ"],
      moc: [0, 20, 48, 82, 120],
    },
    thuong: {
      id: "thuong",
      ten: "Thương nhân",
      ngan: "Thương đạo",
      mo: "Chọn tuyến hàng, đọc giá, trả giá. Một chuyến lương thảo có thể lật ngược cả một cuộc chiến.",
      bg: "pho",
      ket: "kt_13",
      bgKet: "bg_kt_13",
      bac: ["Tiểu thương", "Chưởng quầy", "Thương đội chủ", "Hội trưởng", "Phú thương thiên hạ"],
      moc: [0, 20, 48, 82, 120],
    },
    y: {
      id: "y",
      ten: "Thần y",
      ngan: "Y đạo",
      mo: "Đoán bệnh qua dấu hiệu, giữ tủ thuốc còn hạn. Mỗi ngọn đèn trong thung lũng là một người ngươi cứu.",
      bg: "nhacu",
      ket: "kt_14",
      bgKet: "bg_kt_14",
      bac: ["Học việc", "Lang trung", "Đại phu", "Danh y", "Thần y không linh căn"],
      moc: [0, 20, 48, 82, 120],
    },
  };
  H.DUONG = DUONG;

  const KET_PN = {
    kt_12: {
      id: "kt_12",
      nen: "kt_12",
      bg: "bg_kt_12",
      duong: "quan",
      ten: "Làm quan phàm trần",
      mo: "Không linh căn, vẫn cứu được một huyện.",
      chu: "Trên bàn nha môn chỉ còn chiếc ấn gỗ mòn góc, chồng đơn đã đóng dấu đỏ và chiếc áo quan vá vai vắt trên ghế. Ngoài cửa nắng lên, dân làng đặt rổ quả lên thềm rồi lặng lẽ cúi đầu.",
    },
    kt_13: {
      id: "kt_13",
      nen: "kt_13",
      bg: "bg_kt_13",
      duong: "thuong",
      ten: "Phú thương thiên hạ",
      mo: "Tiên nhân bay qua cũng phải ghé mua hàng.",
      chu: "Bến cảng lúc bình minh rợp một màu cờ cam. Cần cẩu, phu khuân vác, rương linh thạch xếp dài tới mép nước. Phía trước quầy, một kiếm tu đặt phi kiếm sang bên, đứng xếp hàng chờ tới lượt mình.",
    },
    kt_14: {
      id: "kt_14",
      nen: "kt_14",
      bg: "bg_kt_14",
      duong: "y",
      ten: "Thần y không linh căn",
      mo: "Mỗi ngọn đèn là một người được chữa khỏi.",
      chu: "Đêm xuống trên thung lũng, hàng trăm ngọn đèn từ khắp ngả đồi chậm rãi đổ về một căn nhà nhỏ còn mở cửa. Dưới hiên phơi đầy thảo dược. Người đứng trong ánh đèn không biết ngự kiếm, chỉ biết giữ người ở lại dương gian.",
    },
  };
  H.KET_PN = KET_PN;

  /* ---------- hàng hoá & tuyến buôn (Thương nhân) ---------- */
  const HANG = {
    muoi: { ten: "Muối", goc: 22 },
    gao: { ten: "Gạo", goc: 18 },
    lua: { ten: "Lụa", goc: 42 },
    quang: { ten: "Thiết khoáng", goc: 58 },
    thao: { ten: "Linh thảo", goc: 76 },
    phu: { ten: "Phù giấy", goc: 95 },
  };
  const HANG_KEYS = Object.keys(HANG);
  const TUYEN = {
    nam: {
      id: "nam",
      ten: "Đường sông Nam Châu",
      mo: "Gió thuận nước xuôi, gạo lụa dồi dào.",
      hs: { muoi: 1.05, gao: 0.72, lua: 0.78, quang: 1.15, thao: 1.1, phu: 1.0 },
      rui: 8,
    },
    bac: {
      id: "bac",
      ten: "Đèo đá Bắc Cương",
      mo: "Chiến sự áp sát biên ải, thiết khoáng và phù giấy đội giá.",
      hs: { muoi: 1.12, gao: 1.25, lua: 1.05, quang: 1.38, thao: 1.15, phu: 1.42 },
      rui: 24,
    },
    dong: {
      id: "dong",
      ten: "Bến cảng Đông Hải",
      mo: "Cảng lớn nhiều thuyền cờ cam, muối rẻ mà dược liệu hút hàng.",
      hs: { muoi: 0.68, gao: 0.95, lua: 1.28, quang: 0.92, thao: 1.32, phu: 1.18 },
      rui: 15,
    },
    tay: {
      id: "tay",
      ten: "Chợ biên Tây Lĩnh",
      mo: "Cửa ngõ rừng núi, linh thảo rẻ nhưng nhiều tán tu lén qua lại.",
      hs: { muoi: 1.2, gao: 1.08, lua: 0.9, quang: 0.76, thao: 0.68, phu: 0.85 },
      rui: 20,
    },
  };
  const TUYEN_KEYS = Object.keys(TUYEN);
  H.HANG = HANG;
  H.TUYEN = TUYEN;

  /* ---------- thuốc có hạn sử dụng & bệnh lâm sàng (Thần y) ---------- */
  const THUOC = {
    gung: { ten: "Gừng gió", han: 3, gia: 18 },
    bacha: { ten: "Bạc hà", han: 3, gia: 20 },
    camthao: { ten: "Cam thảo", han: 4, gia: 24 },
    kimngan: { ten: "Kim ngân", han: 4, gia: 28 },
    huyetsam: { ten: "Huyết sâm", han: 5, gia: 42 },
    lientam: { ten: "Liên tâm", han: 5, gia: 46 },
  };
  const THUOC_KEYS = Object.keys(THUOC);
  const BENH = [
    {
      id: "han",
      ten: "Hàn tà nhập phế",
      dau: ["Môi tím tái, hai tay lạnh toát", "Ho ra đờm trắng từng cơn", "Mạch trầm và chậm"],
      dung: "gung",
      tenDon: ["Thang gừng gió ấm phế", "Bát nước bạc hà giải nhiệt", "Cao huyết sâm đại bổ"],
      luaThuoc: ["gung", "bacha", "huyetsam"],
    },
    {
      id: "nhiet",
      ten: "Nhiệt độc phát hỏa",
      dau: ["Mặt đỏ bừng, da nóng hầm hập", "Khát nước suốt đêm, môi nứt", "Mạch sác, đập dồn"],
      dung: "kimngan",
      tenDon: ["Thang kim ngân thanh độc", "Nước gừng gió phát hãn", "Sâm thang ôn bổ dương khí"],
      luaThuoc: ["kimngan", "gung", "huyetsam"],
    },
    {
      id: "khihu",
      ten: "Khí huyết suy hao",
      dau: ["Sắc mặt vàng bệch, bước đi hụt hơi", "Đêm hay đổ mồ hôi trộm", "Tiếng tim nhỏ và rời rạc"],
      dung: "huyetsam",
      tenDon: ["Thang huyết sâm dưỡng khí", "Lá bạc hà làm mát", "Chén cam thảo đắp ngoài"],
      luaThuoc: ["huyetsam", "bacha", "camthao"],
    },
    {
      id: "doc",
      ten: "Trung độc đan tro",
      dau: ["Cổ tay nổi vân xanh mờ", "Mắt hoa, đầu ngón tê buốt", "Hơi thở có mùi kim loại đắng"],
      dung: "camthao",
      tenDon: ["Nước cam thảo giải độc", "Thang gừng gió giữ ấm", "Trà liên tâm an thần"],
      luaThuoc: ["camthao", "gung", "lientam"],
    },
    {
      id: "tauhoa",
      ten: "Tẩu hỏa kinh mạch",
      dau: ["Đan điền nóng rực như than hồng", "Gân xanh hai bên thái dương giật liên hồi", "Hơi thở tanh mùi khói cháy"],
      dung: "lientam",
      tenDon: ["Thang liên tâm trấn hỏa", "Huyết sâm thúc khí đi nhanh", "Gừng gió nướng tán hàn"],
      luaThuoc: ["lientam", "huyetsam", "gung"],
    },
    {
      id: "handoc",
      ten: "Hàn độc xâm cốt",
      dau: ["Khớp gối đau buốt như kim châm", "Nằm gần bếp lửa vẫn run cầm cập", "Mạch yếu, ngắt quãng từng nhịp"],
      dung: "gung",
      tenDon: ["Cao gừng gió khu hàn", "Lá bạc hà tán phong", "Kim ngân uống lạnh"],
      luaThuoc: ["gung", "bacha", "kimngan"],
    },
    {
      id: "phongnhiet",
      ten: "Phong nhiệt thượng công",
      dau: ["Đầu nhức như búa gõ, cổ họng rát", "Đổ mồ hôi ít, mắt đỏ nhẹ", "Mạch phù và nhanh"],
      dung: "bacha",
      tenDon: ["Nước bạc hà sơ phong", "Huyết sâm bổ mạch", "Liên tâm trấn kinh"],
      luaThuoc: ["bacha", "huyetsam", "lientam"],
    },
    {
      id: "tamtap",
      ten: "Tâm ma loạn thần",
      dau: ["Đêm thức trắng, nghe tiếng thì thầm", "Lòng bàn tay ẩm lạnh, mắt thất thần", "Mạch huyền, căng như dây đàn"],
      dung: "lientam",
      tenDon: ["Trà liên tâm định thần", "Kim ngân hạ nhiệt", "Cam thảo tán thấp"],
      luaThuoc: ["lientam", "kimngan", "camthao"],
    },
  ];
  H.THUOC = THUOC;
  H.BENH = BENH;

  /* ---------- kho 36 cảnh mỗi đường (108 cảnh riêng) ---------- */
  /* Cú pháp lựa chọn: [nhãn, mô tả, eff, kqText]
     eff: { d: điểm nấc thang, bac, dan, cong, uy, danh, cuu, sai, anDung, anSai, tongChe, chuyenChien, nam, tho, thuocThem, hangThem, ketNoi, dauVet } */
  const CANH_QUAN = [
    /* --- Tầng 0: Đầu đời (12 cảnh) --- */
    { id: "q01", tang: 0, bg: "tamphu", anh: "sosach", tieu: "Chồng sổ thuế ẩm mốc",
      txt: "Đêm đầu tiên trực nha môn, ngươi thấy ba quyển sổ thuế cũ bị xé mất trang giữa. Viên lại già cười nhạt: 'Nước dột thôi, chép đại đi.'",
      lua: [
        ["Đối chiếu từng hộ dân", "Chậm mà sạch, tăng công tâm", { d: 10, cong: 8, dan: 6, anDung: 1, nam: 3.5 }, "Ba đêm không ngủ, ngươi tìm ra kẻ ăn chặn bốn trăm thạch gạo. Lão nông đứng ngoài sân cúi đầu thật lâu."],
        ["Niêm phong báo quan trên", "Giữ quy củ, được thưởng nhỏ", { d: 8, cong: 4, bac: 40, nam: 3.5 }, "Quan trên gật đầu khen biết giữ phép. Tên ăn chặn lọt lưới, nhưng tên ngươi có trong sổ tiến cử."],
        ["Ngậm miệng chép lại", "Nhẹ người, có bạc lót tay", { d: 4, bac: 75, cong: -10, dan: -6, anSai: 1, nam: 3.5 }, "Gói bạc nặng tay nằm dưới gối. Đêm đó mái nha môn chẳng dột, chỉ có tiếng gió rít qua kẽ cửa."],
      ] },
    { id: "q02", tang: 0, bg: "pho", anh: "caibang", tieu: "Con bò giữa chợ",
      txt: "Hai lão nông kéo nhau lên cửa nha tranh một con bò vàng. Người bên trái chìa dấu tai cắt lệch, người bên phải khóc kể bò nhà mình sổng chuồng đêm mưa.",
      lua: [
        ["Thả bò tự đi về chuồng", "Khéo xử, dân phục", { d: 10, dan: 9, cong: 6, anDung: 1, nam: 3.5 }, "Con bò ngửi rơm rồi đi thẳng về xóm đông. Cả chợ cười ồ, gọi ngươi là tiểu quan tinh mắt."],
        ["Bắt cả hai đóng tiền án phí", "Kho thêm bạc, lòng dân giảm", { d: 6, bac: 60, dan: -8, cong: -6, nam: 3.5 }, "Hai lão lầm lũi ra về với túi rỗng. Con bò vẫn đứng giữa sân gặm cỏ."],
        ["Chia đôi giá con bò", "Hoà cả làng nhưng chưa rõ trắng đen", { d: 7, dan: 2, cong: -2, nam: 3.5 }, "Không ai mất trắng, cũng chẳng ai thật sự vui. Họ dắt nhau ra quán trà nguội."],
      ] },
    { id: "q03", tang: 0, bg: "lang", anh: "ngugia", tieu: "Mùa giáp hạt",
      txt: "Tháng tư mất mùa, kho gạo của nha môn chỉ đủ phát cho nửa số hộ. Bên ngoài trấn, kho thóc riêng của họ Triệu vẫn khoá kín ba ổ đồng.",
      lua: [
        ["Viết giấy vay thóc họ Triệu", "Lấy uy tín đổi cơm cho dân", { d: 11, dan: 11, cong: 5, bac: -30, nam: 4 }, "Họ Triệu miễn cưỡng mở cửa kho. Mùa gặt sau ngươi hoàn trả đủ từng đấu, tiếng tốt lan ba xã."],
        ["Phát cháo loãng đều mọi nhà", "Tiết kiệm kho, không ai chết đói", { d: 9, dan: 6, bac: 10, nam: 4 }, "Cháo loãng đến độ soi thấy mặt người, nhưng đủ giữ cả trấn qua bốn mươi ngày khó."],
        ["Đóng cổng giữ kho dự trữ", "Giữ bạc kho, dân oán", { d: 5, bac: 55, dan: -12, cong: -4, nam: 4 }, "Cổng gỗ đóng im lìm. Đêm ấy có người viết chữ 'no' bằng than lên tường nha môn."],
      ] },
    { id: "q04", tang: 0, bg: "tamphu", anh: "dosi", tieu: "Bùa giả ở chợ phiên", tuSi: 1,
      txt: "Một đạo sĩ áo vá đứng bán bùa trừ tà bằng giấy vàng nhạt. Dân làng cãi nhau om sòm vì bùa cháy chẳng có khói xanh, còn người bán thì cứ nằng nặc đòi gọi sư phụ.",
      lua: [
        ["Thử bùa trước mặt mọi người", "Phơi bày gian dối, giữ an dân", { d: 10, dan: 8, cong: 7, anDung: 1, nam: 3.5 }, "Tờ bùa gặp lửa cháy đen sì như giấy gói bánh. Đạo sĩ rỏm vái như tế sao, nộp lại tiền trả dân."],
        ["Hỏi kỹ xuất xứ lá bùa", "Phát hiện dấu ấn tông môn nhỏ", { d: 11, cong: 6, bac: 35, nam: 3.5 }, "Hắn đúng là tạp dịch bị đuổi của Thanh Phong Sơn. Ngươi giữ lại tờ bùa cũ làm bằng cớ phòng thân."],
        ["Đuổi nhanh ra khỏi huyện", "Yên chuyện trước mắt", { d: 6, dan: 3, nam: 3.5 }, "Hắn ôm tay nải chạy mất hút qua cầu đá. Chợ phiên lại ồn ào như chưa có chuyện gì."],
      ] },
    { id: "q05", tang: 0, bg: "tra", anh: "thuongnhan", tieu: "Chén trà đầu ngõ",
      txt: "Chủ sạp vải mới tới dâng ngươi hộp trà đắt, cười bảo: 'Mong tiểu quan chiếu cố, giấy phép sang tháng khỏi phải xếp hàng.'",
      lua: [
        ["Trả lại hộp trà", "Thanh liêm, không mang nợ", { d: 9, cong: 10, dan: 5, nam: 3.5 }, "Gã chưởng quầy ngẩn người rồi cúi chào rất nghiêm. Hôm sau hắn xếp hàng sớm nhất sân nha."],
        ["Nhận trà nhưng ghi vào sổ công", "Khéo léo, giữ phép", { d: 8, cong: 5, bac: 25, nam: 3.5 }, "Hộp trà chia cho anh em lính canh trực đêm. Chẳng ai nói ngươi khắt khe, cũng chẳng ai dám hối lộ."],
        ["Nhận rồi ký nhanh giấy phép", "Thêm bạc, giảm công tâm", { d: 5, bac: 70, cong: -9, nam: 3.5 }, "Con dấu đỏ đóng rất tròn. Nửa tháng sau, sạp vải ấy bị tố bán hàng thiếu thước."],
      ] },
    { id: "q06", tang: 0, bg: "nhacu", anh: "quytoc", tieu: "Bức tường lấn ngõ",
      txt: "Nhà họ Chu xây tường gạch lấn ra ngõ chung hai thước, khiến xe nước không lọt qua. Cụ tổ nhà họ Chu từng làm quan trên kinh.",
      lua: [
        ["Cầm thước đo lại trước dân", "Cứng rắn, lòng dân lên cao", { d: 11, cong: 9, dan: 8, anDung: 1, nam: 4 }, "Dây mực căng thẳng băng. Nhà họ Chu tím mặt, nhưng nửa đêm tự cho thợ dỡ tường lùi vào."],
        ["Thương lượng đổi đất cuối ngõ", "Êm thấm cả hai bên", { d: 8, dan: 4, cong: 3, bac: 20, nam: 4 }, "Xe nước đi vòng được đường mới rộng hơn. Lão Chu gửi lời khen ngươi biết điều."],
        ["Nể mặt họ Chu cho qua", "Hại uy tín quan trẻ", { d: 4, dan: -10, cong: -8, bac: 45, nam: 4 }, "Dân xóm từ đó gánh nước sát vách. Ánh mắt họ nhìn qua song cửa nha môn lạnh hơn trước."],
      ] },
    { id: "q07", tang: 0, bg: "tanglam", anh: "kiemtre", tieu: "Đệ tử lạc đường", tuSi: 1,
      txt: "Một kiếm tu trẻ áo rách ngồi thụp bên bờ suối, nói làm rơi lệnh bài môn phái khi đuổi yêu lang. Hắn xin ngủ nhờ kho huyện qua đêm.",
      lua: [
        ["Cho nghỉ, cấp thêm lộ phí", "Gieo duyên với tu sĩ", { d: 10, bac: -20, dan: 4, tongChe: 1, nam: 3.5 }, "Sáng hôm sau hắn biến mất, để lại một tờ giấy gấp hạc và ba chữ: 'Cảm ơn đại nhân.'"],
        ["Kiểm tra kỹ thân phận rồi mới nhận", "Chắc chắn, công tâm tăng", { d: 9, cong: 7, dan: 4, nam: 3.5 }, "Đúng là đệ tử ngoại môn thật. Hắn chịu ngồi chép hộ nửa trang sổ tuần tra để trả ơn cơm nóng."],
        ["Đuổi thẳng vì sợ liên luỵ", "Giữ bình yên nhất thời", { d: 5, cong: 2, dan: -3, nam: 3.5 }, "Hắn gật đầu lặng lẽ ôm kiếm đi vào sương. Ngươi đóng cổng gỗ, thấy lòng hơi nhẹ mà cũng hơi vắng."],
      ] },
    { id: "q08", tang: 0, bg: "pho", anh: "nguoigiumo", tieu: "Ngôi miếu hoang ven đê",
      txt: "Dân xóm định phá ngôi miếu đá cũ ven sông để lấy gạch đắp đê mùa lũ. Ông lão giữ miếu ôm cột đá khóc: 'Phá đi thì sông nổi giận đấy.'",
      lua: [
        ["Giữ miếu, thuê thợ nung gạch mới", "Tốn bạc mà yên lòng người", { d: 10, dan: 10, bac: -35, cong: 4, nam: 4 }, "Con đê đắp cao hơn năm trước hai gang tay. Đêm nước lớn, cả làng kéo tới thắp hương trong miếu."],
        ["Chỉ dỡ vòng tường ngoài mục nát", "Dung hoà được cả đôi bên", { d: 9, dan: 6, cong: 5, nam: 4 }, "Lão giữ miếu gật đầu lau nước mắt. Phần gạch cũ vừa khít vá đoạn đê yếu nhất."],
        ["Cho dỡ sạch lấy đá vá đê", "Hiệu quả nhanh, người già bất bình", { d: 6, bac: 25, dan: -7, cong: 2, nam: 4 }, "Đê chắc lên trông thấy, nhưng từ ấy ông lão chẳng bao giờ bước chân lên phố huyện nữa."],
      ] },
    { id: "q09", tang: 0, bg: "thanh", anh: "tuongquan", tieu: "Quân lính đòi ngựa",
      txt: "Toán kỵ binh triều đình đi ngang xin trưng dụng tám con ngựa thồ của dân đúng vụ gặt. Viên đội trưởng gõ chuôi đao xuống bàn nha môn.",
      lua: [
        ["Góp bạc thuê xe lừa ở trấn bên", "Cứu mùa gặt, giữ mặt quan", { d: 11, dan: 10, bac: -35, cong: 6, nam: 4 }, "Đội trưởng hài lòng lên đường. Bốn mươi mẫu lúa không bị bỏ rơi giữa trời mưa."],
        ["Chỉ cho mượn bốn con kèm giấy hoàn trả", "Giữ phép, cân bằng hai bên", { d: 9, cong: 7, dan: 3, nam: 4 }, "Đúng hẹn hai tháng sau, bốn con ngựa trở về gầy hơn chút nhưng nguyên vẹn."],
        ["Giao đủ tám con theo lệnh", "An thân với binh lính, dân khổ", { d: 5, cong: 2, dan: -11, nam: 4 }, "Cánh đồng năm đó vắng bóng trâu ngựa. Tiếng thở dài vang dọc bờ ruộng suốt thu."],
      ] },
    { id: "q10", tang: 0, bg: "tamphu", anh: "sosach", tieu: "Đêm cháy kho giấy",
      txt: "Nửa đêm lửa bén vào góc kho văn thư. Trong làn khói có hai thứ đáng cứu: chồng hộ tịch cả huyện và tráp bạc lẻ của nha môn.",
      lua: [
        ["Ôm chồng hộ tịch lao ra trước", "Mất bạc, được lòng dân và tiếng thơm", { d: 11, cong: 10, dan: 9, bac: -40, nam: 3.5 }, "Mái tóc ngươi xém một góc, nhưng sổ hộ tịch còn nguyên. Sáng ra cả phố xếp hàng mang xôi tới biếu."],
        ["Cứu tráp bạc trước", "Giữ kho, mất nhiều hồ sơ dân", { d: 6, bac: 60, dan: -10, cong: -6, nam: 3.5 }, "Bạc còn đủ từng đồng, nhưng ngươi mất cả mùa thu để ngồi lập lại từng tờ giấy khai sinh."],
        ["Huy động dân cùng dập lửa", "Tổn thất nhẹ, tăng gắn kết", { d: 10, dan: 7, cong: 5, nam: 3.5 }, "Nước giếng chuyền tay dài nửa con phố. Cả hộ tịch lẫn tráp bạc chỉ cháy sém một góc."],
      ] },
    { id: "q11", tang: 0, bg: "lang", anh: "hoathuong", tieu: "Cây cổ thụ chắn đường",
      txt: "Đội phu sửa đường định chặt cây đa đầu làng vì rễ làm gồ mặt đá. Sư trụ trì chùa nhỏ gần đó ra chắp tay xin chừa lại bóng mát cho người đi chợ.",
      lua: [
        ["Uốn đường vòng qua gốc đa", "Dân thương, tốn thêm ít công", { d: 9, dan: 8, cong: 3, bac: -15, nam: 3.5 }, "Mùa hè năm ấy, gánh hàng nào qua cũng ngồi nghỉ dưới bóng cây, nhắc mãi tên vị lại trẻ."],
        ["Cắt rễ nổi, lót đá phẳng", "Khéo léo, cây sống đường thẳng", { d: 10, dan: 6, cong: 6, nam: 3.5 }, "Con đường phẳng lỳ mà tán đa vẫn xanh um. Sư trụ trì biếu ngươi một chuỗi hạt gỗ trầm."],
        ["Hạ cây xẻ gỗ làm cầu", "Được việc, mất cảnh cũ", { d: 6, bac: 30, dan: -4, nam: 3.5 }, "Cây cầu mới chắc chắn bắc qua mương. Chỉ có người già đứng nhìn gốc cây cụt hồi lâu."],
      ] },
    { id: "q12", tang: 0, bg: "tra", anh: "xanu", tieu: "Thư nặc danh",
      txt: "Sáng mở cửa, trên bậc đá có phong thư nặc danh tố cáo phó nha thông đồng với bọn buôn muối lậu ở bến nước cũ.",
      lua: [
        ["Lặng lẽ đi kiểm tra bến cũ", "Tìm ra sự thật, thăng tiến nhanh", { d: 11, cong: 9, bac: 30, anDung: 1, nam: 3.5 }, "Ba thuyền muối giấu sau rặng lau. Phó nha bị cách chức, ngươi được giao giữ ấn tạm quyền."],
        ["Gọi phó nha ra đối chất thẳng", "Rõ ràng nhưng dễ lộ", { d: 8, cong: 5, dan: 2, nam: 3.5 }, "Hắn tái mặt chối bay, nhưng ngay tối hôm đó đã xin cáo bệnh về quê."],
        ["Đốt phong thư coi như không thấy", "Tránh thù oán, hỏng công tâm", { d: 4, cong: -9, bac: 40, nam: 3.5 }, "Tro giấy bay qua lan can. Từ hôm ấy, muối lậu cập bến mỗi tháng một đông hơn."],
      ] },

    /* --- Tầng 1: Giữa đời (12 cảnh) --- */
    { id: "q13", tang: 1, bg: "thanh", anh: "kiemgia", tieu: "Tông môn lánh nạn", tuSi: 1,
      txt: "Đêm mưa tầm tã, mười hai đệ tử Thanh Hà Tông bị kẻ thù truy sát kéo vào cổng huyện. Trưởng lão tóc bạc đặt lên bàn một mảnh ngọc bội: 'Xin đại nhân ghi họ vào sổ dân làm thợ rèn một năm.'",
      lua: [
        ["Đóng dấu che chở cả tông môn", "Dũng cảm lớn, tu sĩ ghi ơn suốt đời", { d: 14, tongChe: 1, cong: 8, dan: 7, bac: 60, nam: 4.5 }, "Một tờ giấy hộ tịch có dấu đỏ của huyện khiến kẻ truy sát không dám qua cổng thành. Mười hai người sống sót lặng lẽ quét sân cho ngươi suốt mùa đông."],
        ["Cho ở tạm ngoài miếu hoang", "Khéo tránh va chạm trực diện", { d: 10, tongChe: 1, dan: 4, cong: 3, nam: 4.5 }, "Kẻ địch lướt kiếm qua trên trời chẳng thấy ai. Sáng sau tông môn nhỏ để lại một rương dược liệu quý."],
        ["Từ chối vì sợ vạ lây tới dân", "Giữ an toàn tuyệt đối cho huyện", { d: 7, dan: 3, cong: 4, bac: -10, nam: 4.5 }, "Lão trưởng lão thở dài thu ngọc bội lại. Cả huyện đêm đó ngủ yên, không nghe tiếng kiếm va."],
      ] },
    { id: "q14", tang: 1, bg: "tamphu", anh: "quytoc", tieu: "Đệ tử tiên môn gây án", tuSi: 1,
      txt: "Một đệ tử nội môn phóng kiếm làm sập mái nhà dân khiến chủ quán bị thương nặng. Hắn ném túi bạc xuống bàn: 'Bạc đây, ta vội về sơn môn.'",
      lua: [
        ["Giữ lại giữa công đường, bắt bồi tội", "Lòng dân bùng lên, công tâm vững", { d: 13, cong: 11, dan: 11, anDung: 1, bac: 40, nam: 4.5 }, "Hắn rút kiếm rồi lại khựng lại trước hàng trăm ánh mắt dân huyện đứng chật sân. Ba ngày sau, đích thân trưởng lão tới nhận lỗi."],
        ["Bắt nộp gấp năm lần bạc sửa nhà", "Lợi cho dân, khéo giữ hoà khí", { d: 11, dan: 8, cong: 5, bac: 65, nam: 4.5 }, "Mái quán dựng lại ngói mới to hơn cũ. Gã tu sĩ mặt hầm hầm nhưng chẳng dám quay lại."],
        ["Nhận bạc rồi cho hắn đi", "Dân thất vọng, công tâm giảm", { d: 5, bac: 80, dan: -11, cong: -10, anSai: 1, nam: 4.5 }, "Tiếng kiếm vút qua mái ngói trong phút chốc. Đám đông tản ra không ai nói thêm câu nào."],
      ] },
    { id: "q15", tang: 1, bg: "vankiem", anh: "dosi", tieu: "Tranh chấp mỏ linh thạch", tuSi: 1,
      txt: "Hai tông môn nhỏ tranh nhau một mỏ đá ngay sát con đê chính của huyện. Bùa chú bay qua lại khiến đất bờ sông nứt toác.",
      lua: [
        ["Triệu cả hai tới ký ước định giữ đê", "Một huyện điều hoà hai tông môn", { d: 14, tongChe: 1, cong: 10, dan: 10, nam: 4.5 }, "Ngươi đặt bản đồ lũ lụt lên giữa bàn: 'Đê vỡ thì mỏ cũng ngập.' Hai vị chưởng môn im lặng rồi đồng loạt ký tên."],
        ["Cấm đào trong vòng ba dặm", "Cứng rắn giữ an toàn cho dân", { d: 11, cong: 8, dan: 7, bac: -20, nam: 4.5 }, "Cột mốc gỗ đóng sâu xuống đất phù sa. Từ đó không ai dám thử sức với con dấu nha môn."],
        ["Thu thuế hai bên rồi làm ngơ", "Nhiều bạc, rủi ro lũ lụt", { d: 6, bac: 120, dan: -10, cong: -9, nam: 4.5 }, "Rương bạc đầy lên, nhưng mỗi mùa mưa tiếng đá nứt trên sườn núi càng vang rõ."],
      ] },
    { id: "q16", tang: 1, bg: "lang", anh: "tuongquan", tieu: "Cơn vỡ đê năm Tý",
      txt: "Mưa liền chín ngày, nước sông vượt vạch đỏ. Đoạn đê phía bắc rò rỉ nước đục, trong kho huyện không còn bao nhiêu bao cát.",
      lua: [
        ["Đứng ngay trên mặt đê cùng dân chắn nước", "Áo quan dính bùn, lòng dân lên đỉnh", { d: 14, dan: 14, cong: 7, bac: -40, nam: 4.5 }, "Suốt hai đêm không rời đê, áo quan rách vai. Khi nắng ló lên, con đê vẫn đứng vững."],
        ["Mở kho thóc đổi sức trai tráng trấn bên", "Kế hay, giữ được đê", { d: 12, dan: 9, bac: -60, cong: 5, nam: 4.5 }, "Bốn trăm người tới đúng lúc nhất. Đê giữ được, nhưng sổ kho huyện gầy đi một nửa."],
        ["Chuyển dân lên đồi, bỏ vùng bãi", "Bảo toàn người, mất ruộng mùa", { d: 9, dan: 5, cong: 4, bac: -20, nam: 4.5 }, "Không ai thiệt mạng, chỉ có cánh đồng ngập nước thành biển bạc suốt tháng bảy."],
      ] },
    { id: "q17", tang: 1, bg: "pho", anh: "thuongnhan", tieu: "Vụ án gạo mốc",
      txt: "Bảy chục bao gạo cứu tế gửi từ phủ xuống bị tráo bằng gạo ẩm mốc. Người áp giải là em họ của viên phủ doãn.",
      lua: [
        ["Ghi rõ biên bản gửi thẳng lên trên", "Thanh liêm nhưng đối đầu lớn", { d: 13, cong: 12, dan: 9, anDung: 1, nam: 4.5 }, "Bức sớ bay đi giữa đêm. Nửa năm sau phủ doãn bị bãi chức, ngươi được gọi lên nhận ấn mới."],
        ["Bắt hắn tự bỏ bạc mua gạo lành bù vào", "Dân có ăn, xử lý thực tế", { d: 12, dan: 10, cong: 6, bac: 30, nam: 4.5 }, "Gã em họ run tay ký giấy chi bạc. Gạo trắng về kho trước bữa trưa."],
        ["Bán rẻ chỗ gạo cũ lấy tiền mặt", "Mất công tâm, kho thêm bạc", { d: 5, bac: 85, dan: -12, cong: -11, anSai: 1, nam: 4.5 }, "Dân ăn phải gạo hẩm, tiếng oán bay khắp bốn phương chẳng bao lâu."],
      ] },
    { id: "q18", tang: 1, bg: "nhacu", anh: "duocsu", tieu: "Dịch sốt ở thôn ngoại",
      txt: "Nửa thôn ngoại đồng loạt sốt cao, thầy thuốc huyện bó tay. Một tu sĩ Đan Cốc đi ngang nói có thuốc nhưng đòi ba trăm lạng bạc.",
      lua: [
        ["Bán đồ trong nha, góp bạc mua thuốc", "Cứu trọn thôn, danh thơm lưu đời", { d: 14, dan: 13, cong: 8, bac: -50, nam: 4.5 }, "Nồi thuốc sôi suốt bảy đêm. Tu sĩ kia nhìn chiếc áo quan cũ của ngươi, lặng lẽ bớt lại một nửa tiền."],
        ["Phong toả thôn, cấp củi gạo nước sạch", "Khoa học, cứu được phần lớn", { d: 11, dan: 8, cong: 7, bac: -25, nam: 4.5 }, "Mười ngày sau cơn sốt dịu xuống. Cả thôn ghi nhớ từng gánh nước sạch đi qua cổng gỗ."],
        ["Khép cổng huyện không cho vào", "Tránh lan dịch, dân ngoài oán", { d: 6, dan: -9, cong: 2, bac: 20, nam: 4.5 }, "Thành trong bình yên, nhưng tiếng gọi ngoài hàng rào cứ văng vẳng suốt nhiều năm."],
      ] },
    { id: "q19", tang: 1, bg: "tra", anh: "satthu", tieu: "Kẻ mang lệnh truy nã",
      txt: "Một kẻ mặt sẹo ngồi góc quán trà tự xưng là nghĩa tặc, nộp bằng chứng tham ô của quan huyện kế bên rồi nhờ ngươi ký giấy thông hành.",
      lua: [
        ["Cầm chứng cứ báo án, cho hắn rời đi", "Công tâm sáng, thêm vây cánh", { d: 12, cong: 9, dan: 6, anDung: 1, nam: 4 }, "Quan tham bên kia bị tống ngục sau một tháng. Đêm ấy góc quán trà có ai để lại bầu rượu ngon."],
        ["Giữ đúng phép nước, tạm giam điều tra", "Nghiêm minh, không thiên vị", { d: 11, cong: 10, dan: 3, nam: 4 }, "Hắn cười khẩy rồi ngoan ngoãn chìa tay ra. Chứng cứ vẫn tới đúng nơi cần tới."],
        ["Bán tin cho quan huyện kế bên", "Nhận bạc lớn, mang tiếng xấu", { d: 5, bac: 110, cong: -12, dan: -6, anSai: 1, nam: 4 }, "Túi bạc rơi xuống chiếu rất êm. Từ đó về sau, chén trà nào ngươi cũng phải ngửi hai lần."],
      ] },
    { id: "q20", tang: 1, bg: "tamphu", anh: "kiemnu", tieu: "Pháp khí rơi giữa ruộng", tuSi: 1,
      txt: "Một thanh phi kiếm gãy rơi cắm giữa ruộng lúa chín. Hai ngày sau có nữ tu trẻ tuổi tới xin nhận lại, nhưng chủ ruộng đòi đền cả sào lúa cháy.",
      lua: [
        ["Bắt đền sào lúa rồi mới trả kiếm", "Công bằng cả tiên lẫn phàm", { d: 12, cong: 10, dan: 8, bac: 30, nam: 4 }, "Nữ tu đỏ mặt đặt hai viên linh thạch nhỏ xuống bàn rồi cúi chào rất lễ độ."],
        ["Tự xuất bạc nha môn đền dân", "Tốt bụng, gây cảm tình lớn với tu sĩ", { d: 11, dan: 6, tongChe: 1, bac: -30, nam: 4 }, "Nàng nhớ mãi viên quan phàm nhân dám phân xử sòng phẳng. Sau này gặp hoạ, nàng ghé qua trấn ba lần."],
        ["Tịch thu thanh kiếm gãy", "Gây hiềm khích với tông môn", { d: 6, cong: -6, bac: 70, nam: 4 }, "Thanh kiếm nằm kho nha môn chẳng ai nhấc nổi. Cả tháng sau gió thổi quanh mái nghe lạnh buốt."],
      ] },
    { id: "q21", tang: 1, bg: "thanh", anh: "sosach", tieu: "Khám lại án năm cũ",
      txt: "Một bà lão đi bộ ba trăm dặm lên công đường, mang theo tấm áo bông rách để xin xét lại vụ án oan của chồng mười năm trước.",
      lua: [
        ["Lục lại toàn bộ hồ sơ cũ", "Lật lại án oan, vang danh thanh liêm", { d: 14, cong: 12, dan: 10, anDung: 1, nam: 4.5 }, "Chữ ký năm xưa hoá ra bị làm giả. Ngày tuyên bố rửa oan, bà lão quỳ lạy trước sân đến ướt vạt áo."],
        ["Cấp bạc an ủi nhưng không mở lại án", "Giữ hoà khí trên dưới", { d: 7, bac: -20, dan: 2, cong: -4, nam: 4.5 }, "Bà lão lặng lẽ cầm gói bạc nhỏ quay về, không nói thêm nửa lời."],
        ["Khép hồ sơ vì quá thời hiệu", "Nhẹ việc, mất lòng người", { d: 5, cong: -8, dan: -9, anSai: 1, nam: 4.5 }, "Tấm áo bông rách nằm lại trên bậc đá sau khi trời đổ mưa."],
      ] },
    { id: "q22", tang: 1, bg: "pho", anh: "thuongnhan", tieu: "Thuế bến thuyền mới",
      txt: "Thương hội lớn ngoài tỉnh xin bao trọn bến thuyền huyện, hứa nộp thuế gấp đôi mỗi năm nhưng đòi độc quyền không cho dân chài tự bán cá.",
      lua: [
        ["Chỉ cho thuê nửa bến, giữ chỗ cho dân", "Kho ổn, dân no", { d: 12, dan: 9, cong: 8, bac: 55, nam: 4 }, "Tiếng rao cá sớm mai vẫn vang dưới rặng liễu. Bến thuyền phồn thịnh suốt mười mấy mùa."],
        ["Bác bỏ hoàn toàn", "Bảo vệ dân chài tuyệt đối", { d: 11, dan: 11, cong: 9, bac: -10, nam: 4 }, "Đoàn thuyền kia tức tối nhổ neo. Dân chài góp nhau mang rổ cá tươi để đầy bậc thềm nha môn."],
        ["Ký giao độc quyền", "Ngân khố dồi dào, chợ làng điêu đứng", { d: 6, bac: 140, dan: -12, cong: -8, nam: 4 }, "Sổ thuế đẹp như tranh, còn ngoài bến thì giá cá nhảy gấp ba."],
      ] },
    { id: "q23", tang: 1, bg: "mo", anh: "nguoigiumo", tieu: "Kẻ đào mộ cổ", tuSi: 1,
      txt: "Đêm rằm, bắt được ba gã lén đào gò đất cổ sau núi. Trong giỏ có hai mảnh bia đá khắc trận văn cổ của một tiên nhân vô danh.",
      lua: [
        ["Lấp lại mộ, trả bia vào chỗ cũ", "Kính trọng người khuất, dân nể", { d: 11, cong: 8, dan: 8, nam: 4 }, "Mảnh bia im lìm dưới lớp đất mới. Lạ thay, trận sương mù hay phủ ruộng mùa thu bỗng tan hẳn."],
        ["Tặng mảnh bia cho thư viện tông môn", "Thêm mối giao hảo tu sĩ", { d: 12, tongChe: 1, cong: 5, bac: 55, nam: 4 }, "Một vị trưởng lão trao lại bức tranh khắc tên huyện ngươi treo nơi sảnh chính."],
        ["Bán mảnh bia cho lái buôn", "Lợi lớn, mang tiếng xấu", { d: 5, bac: 130, cong: -10, dan: -4, nam: 4 }, "Bạc rơi đầy tráp. Trong huyện từ đó ai đi ngang gò cổ cũng rảo bước nhanh hơn."],
      ] },
    { id: "q24", tang: 1, bg: "tamphu", anh: "tuongquan", tieu: "Mở trường chữ miễn phí",
      txt: "Kho bạc năm nay dư chút đỉnh. Các hương thân bàn nhau sửa cổng nha môn cho uy nghi, còn lão tú tài già xin dựng một lớp học chữ dưới hiên đình.",
      lua: [
        ["Dựng lớp học chữ", "Trồng người trăm năm, lòng dân đầy", { d: 13, dan: 11, cong: 8, bac: -35, nam: 4 }, "Tiếng đọc vỡ lòng vang mỗi buổi sáng. Mười năm sau có hai người thi đỗ quay về cảm tạ."],
        ["Chia đôi sửa cổng và mua giấy bút", "Cả hai đều có phần", { d: 10, dan: 6, cong: 5, bac: -20, nam: 4 }, "Cổng nha môn gọn gàng, còn dưới đình luôn có mực mới và giấy trắng."],
        ["Sửa cổng nha thật lớn", "Uy nghi tăng, dân không mặn mà", { d: 7, bac: -30, dan: -3, cong: 2, nam: 4 }, "Hai cột gỗ sơn son sáng choang, nhưng bước qua cửa vẫn thưa thớt bóng người."],
      ] },

    /* --- Tầng 2: Cuối đời (12 cảnh) --- */
    { id: "q25", tang: 2, bg: "vankiem", anh: "kiemgia", tieu: "Đại chiến sát biên huyện", tuSi: 1,
      txt: "Hai đại tông môn dàn trận ngay trên sườn đồi ngoài huyện. Sấm phép rền trời, dân làng ôm gói hành lý đứng kín quảng trường nhìn ngươi.",
      lua: [
        ["Cầm ấn quan bước thẳng lên đồi hoà giải", "Đỉnh cao uy vọng phàm nhân", { d: 18, tongChe: 1, dan: 14, cong: 14, nam: 4.5 }, "Một người không linh căn mặc áo quan bạc màu đứng giữa hai rừng phi kiếm. Cả hai chưởng môn lặng lẽ lùi trận ra xa năm mươi dặm."],
        ["Mở hào thành che chắn, sơ tán dân", "Giữ trọn mạng dân giữa bão lửa", { d: 15, dan: 12, cong: 9, bac: -60, nam: 4.5 }, "Không một mái nhà trong huyện sụp đổ. Khi sấm tan, trên mặt thành còn nguyên dấu chân của cả đêm trắng."],
        ["Khoá cổng, viết sớ cầu viện triều đình", "Chắc tay, mất ít uy danh", { d: 10, cong: 5, dan: 2, nam: 4.5 }, "Sớ chưa tới kinh thì hai tông đã dời chiến trường. Dân làng vẫn biết ơn vì cổng không bị phá."],
      ] },
    { id: "q26", tang: 2, bg: "thanh", anh: "quytoc", tieu: "Thư triệu về kinh",
      txt: "Triều đình gửi chiếu phong ngươi chức lớn hơn ở kinh đô, lương bổng gấp năm lần. Dân huyện đứng kín con đường đất đỏ tiễn ngươi.",
      lua: [
        ["Từ chối về kinh, ở lại giữ huyện", "Huyện mang tên ngươi mãi mãi", { d: 16, dan: 15, cong: 12, dauVet: 1, nam: 4.5 }, "Ngươi đặt chiếu thư sang bên, quay lại bàn cũ. Tiếng vỗ tay và tiếng khóc mừng vang suốt con dốc dài."],
        ["Nhận chức nửa năm để xin giảm thuế cho huyện", "Khéo léo lo đường dài cho dân", { d: 15, cong: 10, dan: 11, bac: 60, dauVet: 1, nam: 4.5 }, "Bảy năm miễn thuế cho vùng đất nghèo. Khi ngươi trở về, biển đá mới đã khắc tên ngươi."],
        ["Đi nhậm chức không ngoái lại", "Danh vị cao, lòng xa dần", { d: 11, bac: 120, cong: 4, dan: -6, nam: 4.5 }, "Cỗ xe lăn xa khỏi cổng thành. Đường kinh đô rộng thênh thang mà bụi che kín cả bóng cây."],
      ] },
    { id: "q27", tang: 2, bg: "tamphu", anh: "sosach", tieu: "Chép lại bộ huyện chí",
      txt: "Tóc ngươi đã điểm sương. Người giữ thư phòng mang tới xấp giấy dó trắng: 'Xin đại nhân ghi lại những án lệ và chuyện cũ của huyện mình.'",
      lua: [
        ["Tự tay viết rõ từng vụ đúng lẫn sai", "Để lại di sản sáng tỏ", { d: 15, cong: 12, dan: 9, dauVet: 1, nam: 4.5 }, "Cuốn huyện chí chẳng giấu một lỗi nhỏ nào. Đời sau lật trang nào cũng thấy chữ ngay ngắn như người."],
        ["Giao học trò giỏi ghi lại", "Truyền nghề cho thế hệ sau", { d: 13, dan: 8, cong: 8, nam: 4.5 }, "Ba chàng thư sinh trẻ nối bước ngươi giữ ấn nha môn suốt ba thập niên tiếp theo."],
        ["Bỏ qua, nói 'sống tốt là đủ'", "Nhẹ nhàng, chẳng lưu chữ", { d: 9, dan: 4, nam: 4.5 }, "Xấp giấy vẫn trắng tinh. Chỉ có câu chuyện truyền miệng còn sống mãi ở quán trà."],
      ] },
    { id: "q28", tang: 2, bg: "lang", anh: "ngugia", tieu: "Bức bia đá ở đầu cầu",
      txt: "Dân bảy làng rủ nhau góp tiền khắc một tấm bia đá đặt ngay đầu cầu lớn để ghi nhớ năm vỡ đê. Họ mời ngươi tới đọc tên trên bia.",
      lua: [
        ["Đổi tên trên bia thành tên những người đã giữ đê", "Khiêm nhường, lòng dân đỉnh cao", { d: 16, dan: 15, cong: 12, dauVet: 1, nam: 4.5 }, "Dân làng lặng đi hồi lâu, rồi tự khắc thêm tên ngươi ở góc dưới cùng bằng nét rất sâu."],
        ["Cười cảm ơn, không khắc công quá lớn", "Giữ đức khiêm cung", { d: 13, dan: 10, cong: 9, nam: 4.5 }, "Tấm bia đứng đón gió sông qua bao mùa mưa nắng."],
        ["Bảo dời bia sang dựng ngay trước cửa nha", "Phô trương uy quyền", { d: 7, dan: -7, cong: -5, bac: 30, nam: 4.5 }, "Tấm bia sáng đẹp trước cổng, nhưng ít người dừng lại đọc hơn."],
      ] },
    { id: "q29", tang: 2, bg: "nhacu", anh: "hoathuong", tieu: "Lời khuyên cuối đời của lão tăng",
      txt: "Lão tăng ngôi chùa cổ mời ngươi chén trà chiều: 'Cả đời xử chuyện thế gian, có án nào làm đại nhân áy náy nhất không?'",
      lua: [
        ["Kể thẳng lỗi năm trẻ, sai người gửi lời xin lỗi", "Thanh thản, tăng công tâm", { d: 14, cong: 12, dan: 7, tho: 2, nam: 4 }, "Lão tăng mỉm cười rót thêm nước sôi. Đêm ấy ngươi ngủ ngon hơn bao giờ hết."],
        ["Nói 'án nào cũng đã làm hết sức mình'", "Điềm tĩnh, nhẹ lòng", { d: 11, dan: 5, cong: 5, nam: 4 }, "Khói trà tan dần giữa nắng chiều vàng sậm."],
        ["Cười cho qua chuyện", "Lặng lẽ giữ kín", { d: 8, cong: 2, nam: 4 }, "Hai chén trà nguội dần theo tiếng chuông chùa xa."],
      ] },
    { id: "q30", tang: 2, bg: "vankiem", anh: "kiemnu", tieu: "Sứ giả tiên môn tới tạ ơn", tuSi: 1,
      txt: "Một vị nữ tu Kết Đan đáp kiếm trước thềm nha môn, dâng chiếc hộp gỗ thơm: 'Năm xưa ngươi che chở môn phái ta. Nay ta mang đan kéo dài tuổi thọ tới.'",
      lua: [
        ["Từ chối đan trường thọ, xin hộ đê cho dân", "Phàm nhân đích thực, cảm động tiên giới", { d: 18, dan: 14, cong: 12, tongChe: 1, nam: 4.5 }, "Nàng sững người rồi vung tay vẽ một đạo trận văn bảo hộ quanh con đê sông suốt trăm năm."],
        ["Nhận nửa viên để làm nốt việc huyện", "Vừa khéo vừa thêm năm sống", { d: 14, tho: 4, cong: 8, dan: 6, nam: 4 }, "Cơ thể già nua bỗng nhẹ đi như trút được lớp sương lạnh."],
        ["Nhận cả viên cất riêng", "Sống lâu thêm nhưng mất chút khí tiết", { d: 10, tho: 6, cong: -5, dan: -3, nam: 4 }, "Lọ đan ấm nóng trong tay áo. Ngoài sân, nắng chiều bỗng dịu hơn mọi ngày."],
      ] },
    { id: "q31", tang: 2, bg: "pho", anh: "caibang", tieu: "Bữa cơm trưa ở chợ cũ",
      txt: "Giữa buổi đi tuần cuối năm, bà bán bún đầu chợ nhất định không lấy tiền, còn bỏ thêm hai quả trứng: 'Cả đời ngài không lấy một đồng của dân.'",
      lua: [
        ["Đặt đủ tiền dưới bát rồi cười chào", "Trong sạch đến cùng", { d: 14, cong: 10, dan: 10, bac: -5, nam: 4 }, "Bà cụ phát hiện tiền khi ngươi đã khuất ngõ, vừa cười vừa lau khóe mắt."],
        ["Ăn hết bát bún, hẹn hôm sau mời lại", "Ấm áp tình người", { d: 12, dan: 11, cong: 6, nam: 4 }, "Khói bún nóng lan giữa buổi sớm se lạnh. Cả góc chợ rộn tiếng cười hiền."],
        ["Gật đầu cảm ơn, gọi lính thưởng thêm", "Trang trọng, giữ lễ", { d: 10, dan: 7, bac: -15, nam: 4 }, "Lính gác đưa túi tiền nhỏ cho bà cụ rồi cả toán bước tiếp về nha môn."],
      ] },
    { id: "q32", tang: 2, bg: "tamphu", anh: "tuongquan", tieu: "Đoàn cướp cuối cùng",
      txt: "Nhóm sơn tặc cũ kéo tới cửa huyện xin quy thuận: 'Chúng tôi già rồi, chỉ mong mảnh đất hoang làm ruộng khỏi bị con cháu chê cười.'",
      lua: [
        ["Cấp đất hoang, cho hai năm thử thách", "Thu phục lòng người bằng độ lượng", { d: 15, dan: 12, cong: 10, anDung: 1, nam: 4.5 }, "Mảnh đất sỏi đá năm sau xanh rờn màu khoai. Đường đèo từ ấy đêm đi cũng không còn tiếng la hét."],
        ["Yêu cầu nộp hết khí giới, xử phạt nhẹ", "Đúng phép, khoan hồng vừa đủ", { d: 12, cong: 9, dan: 6, nam: 4.5 }, "Chồng đao gỉ chất đầy góc sân nha môn. Cả vùng thở phào."],
        ["Giam hết theo luật cũ", "Nghiêm khắc, không dung thứ", { d: 9, cong: 8, dan: -3, nam: 4.5 }, "Luật pháp không lay chuyển, nhưng con đèo còn một đám trẻ chưa chịu xuống núi."],
      ] },
    { id: "q33", tang: 2, bg: "tra", anh: "thuongnhan", tieu: "Quỹ cứu đói sang đời sau",
      txt: "Ngươi tích góp được ít bạc sạch cả đời làm quan. Con cháu hỏi có nên để lại mua đất hay chuyển vào kho dự trữ của huyện.",
      lua: [
        ["Lập kho thóc nghĩa thương cho cả huyện", "Để lại tiếng thơm nghìn năm", { d: 16, dan: 14, cong: 11, bac: -40, dauVet: 1, nam: 4.5 }, "Mỗi năm giáp hạt, kho thóc mang tên ngươi lại mở cửa. Đời sau không ai quên."],
        ["Chia nửa cho huyện, nửa giữ cho nhà", "Chu toàn công lẫn tư", { d: 13, dan: 8, cong: 7, nam: 4 }, "Cả nhà không giàu sang tột đỉnh, nhưng đêm ngủ yên giấc chẳng hổ thẹn."],
        ["Giữ hết làm gia sản", "Nhà sung túc, huyện thiếu dự phòng", { d: 8, bac: 60, dan: -6, cong: -5, nam: 4 }, "Hòm gỗ nặng đặt kín góc phòng. Ngoài phố, gió thu thổi lùa qua mái ngói."],
      ] },
    { id: "q34", tang: 2, bg: "thanh", anh: "dosi", tieu: "Đạo sĩ hỏi đường thành tiên", tuSi: 1,
      txt: "Một đạo sĩ lão thành dừng bước trước cổng nha môn: 'Ngươi không linh căn mà sống còn sáng hơn nhiều người tu đạo. Nếu có kiếp sau, ngươi còn ngồi ghế này không?'",
      lua: [
        ["'Chỉ cần còn người đợi ngoài cửa nha môn'", "Tâm cảnh trọn vẹn", { d: 15, cong: 11, dan: 11, nam: 4 }, "Đạo sĩ im lặng cúi vái một vái như vái đồng đạo rồi bay vút vào mây trắng."],
        ["'Còn tuỳ lúc ấy trời đất có yên không'", "Điềm đạm, sâu sắc", { d: 12, cong: 8, dan: 7, nam: 4 }, "Lão cười khẽ, để lại một nhánh tùng nhỏ trên bậc thềm."],
        ["'Kiếp sau ta muốn thử cầm kiếm'", "Thật thà, nhẹ nhõm", { d: 10, dan: 5, cong: 5, nam: 4 }, "Đạo sĩ bật cười sảng khoái: 'Đất này nhớ tên ngươi rồi, cầm kiếm cũng không lạc đường đâu.'"],
      ] },
    { id: "q35", tang: 2, bg: "nhacu", anh: "sosach", tieu: "Chiếc áo quan vá vai",
      txt: "Người hầu già định may cho ngươi chiếc áo quan mới để mặc ngày bàn giao ấn. Chiếc áo cũ vai đã vá ba miếng vải xanh.",
      lua: [
        ["Mặc nguyên chiếc áo cũ ngày bàn giao", "Giản dị trọn đời", { d: 14, dan: 11, cong: 10, nam: 4 }, "Ngày bàn giao, không ai nhìn miếng vá. Ai cũng nhìn bàn tay gầy đặt chiếc ấn gỗ ngay ngắn giữa bàn."],
        ["Nhận áo mới, giữ áo cũ treo phòng thư", "Tưởng nhớ chặng đường dài", { d: 12, cong: 8, dan: 7, nam: 4 }, "Áo cũ treo bên khung cửa đón nắng sớm, gió khẽ thổi qua vạt vải."],
        ["Cho đem áo cũ tặng người nghèo", "Thêm một việc lành cuối đời", { d: 13, dan: 10, cong: 8, nam: 4 }, "Gã phu xe nhận chiếc áo ấm cười ngượng ngùng suốt dọc đường."],
      ] },
    { id: "q36", tang: 2, bg: "tamphu", anh: "ngugia", tieu: "Ngày đặt ấn xuống bàn",
      txt: "Người kế nhiệm quỳ trước bàn gỗ tiếp nhận chiếc ấn mòn góc. Ngoài cửa, nắng vàng tràn khắp sân, dân làng lặng lẽ đặt từng rổ trái cây lên bậc đá.",
      lua: [
        ["Dặn đúng một câu: 'Đừng quên tiếng gõ trống oan'", "Kết trọn một đời quan thanh", { d: 18, dan: 12, cong: 12, dauVet: 1, nam: 5 }, "Người kế nhiệm cúi đầu nhận ấn bằng hai tay. Gió sông mang hương lúa chín tràn qua hiên nhà."],
        ["Trao lại quyển sổ tay ghi tên từng thôn", "Cẩn thận tới giây phút cuối", { d: 15, cong: 11, dan: 9, dauVet: 1, nam: 5 }, "Từng trang sổ tay vàng ố mà dòng nào cũng rõ ràng địa hình, mùa lũ, họ tên người khó."],
        ["Cười bảo: 'Giữ sạch bàn này là đủ'", "Buông nhẹ mà sâu xa", { d: 14, dan: 9, cong: 10, nam: 5 }, "Ngươi bước qua ngưỡng cửa gỗ, lắng nghe tiếng cười ngoài chợ lần cuối trong nắng ấm."],
      ] },
  ];

  const CANH_THUONG = [
    /* --- Tầng 0: Đầu đời (12 cảnh) --- */
    { id: "t01", tang: 0, bg: "pho", anh: "thuongnhan", tieu: "Gánh muối đầu tiên",
      txt: "Trời còn tờ mờ sương, chủ lò muối bảo: 'Mua sỉ mười bao thì ta bớt hai phân, nhưng phải trả đủ bạc ngay sáng nay.'",
      lua: [
        ["Trả giá xuống ba phân rồi ôm sỉ", "Mạo hiểm nhưng lãi lớn", { d: 10, bac: 75, uy: 4, nam: 3.5 }, "Chủ lò lắc đầu bật cười trước cái miệng khéo của ngươi. Mẻ muối ấy bán vèo sạch trước trưa."],
        ["Mua năm bao chắc ăn", "An toàn, giữ chữ tín", { d: 8, bac: 45, uy: 7, nam: 3.5 }, "Vốn còn dư phòng mưa bão. Hai bên hẹn tháng sau tiếp tục làm ăn."],
        ["Bán chịu cho bà hàng đầu chợ", "Tạo mối quen lâu dài", { d: 9, uy: 10, bac: 30, nam: 3.5 }, "Ba ngày sau bà trả đủ cả gốc lẫn rổ chanh. Chợ nhỏ này từ nay nhớ mặt ngươi."],
      ] },
    { id: "t02", tang: 0, bg: "tra", anh: "caibang", tieu: "Tin đồn trên bến",
      txt: "Trong quán trà bến sông, hai phu khuân vác thì thầm rằng gió bấc sắp kéo về, chuyến thuyền gạo từ Nam Châu có thể trễ nửa tháng.",
      lua: [
        ["Gom ngay gạo giá rẻ quanh chợ", "Đọc giá nhanh, lãi đậm", { d: 11, bac: 90, uy: 4, nam: 3.5 }, "Nửa tháng sau giá gạo vọt lên gấp rưỡi. Sạp nhỏ của ngươi đông nghẹt khách."],
        ["Bán vừa đủ, chừa lại ít cho xóm nghèo", "Vừa lãi vừa thơm uy tín", { d: 10, bac: 55, uy: 10, nam: 3.5 }, "Không ai kêu ngươi đầu cơ. Mùa đông năm ấy hàng xóm phụ ngươi khuân vác miễn phí."],
        ["Kiểm tra lại bến thuyền trước khi tin", "Cẩn trọng, tránh tin vịt", { d: 8, bac: 40, uy: 8, nam: 3.5 }, "Hoá ra thuyền chỉ trễ ba ngày. Ngươi tránh được một vố ôm hàng quá tay."],
      ] },
    { id: "t03", tang: 0, bg: "pho", anh: "ngugia", tieu: "Cân thiếu một lạng",
      txt: "Khách đã đi xa ba dặm mới thấy gánh vải có một xấp hụt mất nửa thước do thợ cắt nhầm. Trả lại thì lỗ công đi lại.",
      lua: [
        ["Thuê người đuổi theo giao bù", "Uy tín bật tăng mạnh", { d: 11, uy: 14, bac: -15, nam: 3.5 }, "Vị khách sững người rồi đặt luôn đơn hàng cả mùa cưới cho ngươi."],
        ["Ghi sổ nợ lần sau bù thêm", "Hợp tình hợp lý", { d: 8, uy: 6, bac: 20, nam: 3.5 }, "Lần gặp kế tiếp, khách cười vui vẻ nhận xấp vải thêm."],
        ["Im lặng coi như không biết", "Giữ bạc trước mắt, mất khách", { d: 4, bac: 45, uy: -11, nam: 3.5 }, "Lời đồn chạy nhanh hơn gió. Chợ phiên sau, gian bên cạnh đông gấp đôi."],
      ] },
    { id: "t04", tang: 0, bg: "lang", anh: "dosi", tieu: "Túi giấy phù ẩm", tuSi: 1,
      txt: "Một tán tu áo cũ ghé quầy ngươi, bán tháo hai chục lá phù giấy bị ẩm mép để lấy bạc ăn cơm đường.",
      lua: [
        ["Mua giá đúng, tự phơi cẩn thận", "Vừa giúp người vừa gặp mối tiên gia", { d: 11, bac: 55, uy: 9, hangThem: ["phu", 2], nam: 3.5 }, "Lá phù khô ráo lại vàng tươi. Tán tu kia gật đầu ghi nhớ tên quán ngươi."],
        ["Trả giá thật thấp lấy lời dày", "Lãi tiền, giảm uy", { d: 7, bac: 80, uy: -7, nam: 3.5 }, "Hắn cắn môi nhận tiền rồi quay đi không nhìn lại."],
        ["Đổi thẳng bánh bao và nước cho hắn", "Tình nghĩa đi trước", { d: 9, uy: 12, bac: 10, hangThem: ["phu", 1], nam: 3.5 }, "Hắn để lại cho ngươi ba tờ phù vẽ tay sáng nét lạ thường."],
      ] },
    { id: "t05", tang: 0, bg: "pho", anh: "sosach", tieu: "Sổ nợ giấy mỏng",
      txt: "Ba cửa tiệm cùng rủ ngươi hùn vốn mua lụa tận gốc. Khoản lời hứa hẹn gấp đôi nhưng hợp đồng viết rất sơ sài.",
      lua: [
        ["Viết rõ từng dòng điều khoản", "Giữ vốn, trưởng thành nhanh", { d: 10, uy: 9, bac: 65, nam: 3.5 }, "Một tên bỏ ngang giữa đường nhưng không lấy được đồng nào của ngươi. Hai người còn lại nể phục."],
        ["Góp một phần ba nhỏ thử sức", "An toàn, học được đường lụa", { d: 9, bac: 50, uy: 5, nam: 3.5 }, "Chuyến hàng về muộn chút nhưng lãi đủ mua thêm chiếc xe kéo."],
        ["Dốc hết vốn không đọc kỹ", "Đánh cược liều lĩnh", { d: 5, bac: -35, uy: -4, nam: 3.5 }, "Giá lụa hạ đúng tuần đó. Ngươi học được bài học đắt giá bằng tiền mặt."],
      ] },
    { id: "t06", tang: 0, bg: "tanglam", anh: "kiemtre", tieu: "Gói thảo dược ven rừng", tuSi: 1,
      txt: "Đi tắt qua bìa rừng giao hàng, ngươi gặp hai đệ tử hái thuốc đang tìm mua dây gai buộc hàng và lương khô.",
      lua: [
        ["Bán rẻ lương khô, hỏi giá linh thảo", "Mở lối vào hàng tu sĩ", { d: 11, bac: 40, uy: 8, hangThem: ["thao", 2], nam: 3.5 }, "Hai người vui vẻ đổi lại hai bó linh thảo tươi còn dính sương sớm."],
        ["Bán đúng giá cao giữa rừng", "Thu bạc đậm, kém thân tình", { d: 7, bac: 80, uy: -4, nam: 3.5 }, "Họ trả bạc không kỳ kèo, rồi bảo nhau lần sau mang sẵn đồ ăn."],
        ["Tặng không nửa bọc lương khô", "Gieo duyên đẹp", { d: 9, uy: 12, bac: 10, nam: 3.5 }, "Từ đó mỗi tháng hai đệ tử đều ghé sạp ngươi mua giấy bút."],
      ] },
    { id: "t07", tang: 0, bg: "thanh", anh: "tuongquan", tieu: "Cửa ải kiểm hàng",
      txt: "Trời sắp tối, lính canh cửa thành chặn xe gạo đòi đóng thêm lệ phí mới cho qua trước khi sập cổng.",
      lua: [
        ["Chìa giấy thuế đóng đủ, nói lý nhẹ nhàng", "Giữ phép, không mất tiền oan", { d: 10, uy: 8, bac: 45, nam: 4 }, "Viên đội trưởng cau mày rồi khoát tay cho xe lăn qua cổng."],
        ["Chi ít bạc lấy đường gấp", "Nhanh việc, giữ kịp phiên chợ", { d: 8, bac: 30, uy: 2, nam: 4 }, "Xe vào kịp chợ sớm hôm sau, bán sạch trước khi giá giảm."],
        ["Ngủ lại ngoài thành chờ sáng", "Tiết kiệm tiền, có khi mưa ướt", { d: 6, bac: 20, uy: 5, nam: 4 }, "Đêm lạnh sương dày, ngươi phải nhóm lửa canh xe tới rạng đông."],
      ] },
    { id: "t08", tang: 0, bg: "pho", anh: "thuongnhan", tieu: "Lá cờ cam đầu tiên",
      txt: "Sạp hàng nhỏ đã chật. Thợ may bên cạnh gợi ý vẽ một lá cờ vải màu cam dễ nhận từ xa để thuyền nào cập bến cũng thấy quán ngươi.",
      lua: [
        ["May cờ cam treo cao trước cửa", "Khởi đầu thương hiệu", { d: 11, uy: 9, bac: 55, nam: 3.5 }, "Màu cam nổi bật giữa dãy mái xám. Khách xa nhìn một lần là nhớ."],
        ["Dùng tiền ấy mua thêm kiện muối", "Thực dụng, tăng vốn trước", { d: 9, bac: 75, uy: 3, nam: 3.5 }, "Kho hàng đầy thêm một góc, tiền xoay nhanh hơn."],
        ["Thuê thêm một phu khuân vác", "Chuẩn bị đi tuyến dài", { d: 10, bac: 35, uy: 7, nam: 3.5 }, "Chàng phu trẻ thật thà khoẻ mạnh, theo ngươi tới tận lúc già."],
      ] },
    { id: "t09", tang: 0, bg: "lang", anh: "quytoc", tieu: "Đơn hàng lễ hội làng",
      txt: "Làng bên chuẩn bị lễ cầu mùa, muốn đặt bốn mươi xấp lụa và mười cân đèn dầu trong bảy ngày.",
      lua: [
        ["Gom hàng từ ba mối, giao sớm một ngày", "Uy vang xa khắp vùng", { d: 12, bac: 90, uy: 11, nam: 4 }, "Làng bên khen nức nở, năm nào lễ cũng chỉ gọi đúng tên ngươi."],
        ["Báo thẳng chỉ đủ lụa, không nhận đèn", "Thành thật, khỏi thất hẹn", { d: 9, bac: 50, uy: 9, nam: 4 }, "Chủ lễ hài lòng gật đầu, nhờ ngươi tìm giúp mối đèn."],
        ["Nhận bừa rồi tới ngày hẹn thiếu", "Hỏng chữ tín", { d: 4, bac: 25, uy: -12, nam: 4 }, "Bà con giận đỏ mặt, cả mùa thu chẳng ai ghé sạp ngươi."],
      ] },
    { id: "t10", tang: 0, bg: "tra", anh: "xanu", tieu: "Khách hỏi mua sắt cũ",
      txt: "Người đàn bà đội nón lá trả giá cao hơn chợ hai phần để gom hết sắt vụn trong kho, dặn không hỏi dùng làm gì.",
      lua: [
        ["Bán sắt thường, ghi kỹ ngày giao", "Làm ăn sòng phẳng", { d: 9, bac: 85, uy: 4, nam: 3.5 }, "Tiền trao tay sạch sẽ. Sau đó mới biết bà mua về rèn lưỡi cày cho vùng núi."],
        ["Hỏi khéo mối lò rèn để hợp tác dài", "Mở thêm nguồn hàng mới", { d: 11, bac: 60, uy: 8, hangThem: ["quang", 2], nam: 3.5 }, "Hoá ra là thợ rèn khí cụ nổi tiếng. Hai bên ký giao ước cung cấp quanh năm."],
        ["Đẩy giá gấp rưỡi vì thấy khách vội", "Tham lời, mất mối lớn", { d: 5, bac: 30, uy: -8, nam: 3.5 }, "Bà lặng lẽ kéo nón xuống quay đi thẳng."],
      ] },
    { id: "t11", tang: 0, bg: "pho", anh: "duocsu", tieu: "Lô hàng thuốc giả",
      txt: "Thằng nhỏ mới thuê mua nhầm một rổ rễ cây khô lẫn cỏ dại. Đem trả không được, bỏ đi thì lỗ mất nửa tháng công.",
      lua: [
        ["Đốt bỏ ngay trước cửa tiệm", "Mất tiền nhưng mua danh sáng", { d: 11, uy: 14, bac: -30, nam: 3.5 }, "Người đi đường đứng xem gật gù. Từ ấy hàng của ngươi chẳng ai phải kiểm lại."],
        ["Tách kỹ từng cọng bán phần thật", "Tốn công mà an toàn", { d: 9, bac: 35, uy: 8, nam: 3.5 }, "Lỗ chẳng đáng là bao, còn dạy được thằng nhỏ cách nhận biết rễ thuốc."],
        ["Trộn vào bán lẫn cho khách lạ", "Đánh đổi lương tâm lấy bạc", { d: 4, bac: 65, uy: -14, nam: 3.5 }, "Ba hôm sau khách quay lại hất đổ sạp hàng."],
      ] },
    { id: "t12", tang: 0, bg: "thanh", anh: "thuongnhan", tieu: "Ngã rẽ ra bến lớn",
      txt: "Vốn liếng đã đủ thuê một chiếc thuyền gỗ cũ chạy ngược dòng lên Đông Hải. Con sông rộng mà gió đầu mùa cũng dữ.",
      lua: [
        ["Mua bảo kê thuyền trưởng lão luyện", "Bến cảng mở cửa trước mặt", { d: 12, bac: 70, uy: 10, nam: 4 }, "Chuyến đi trót lọt trong ánh nắng vàng. Lần đầu ngươi nghe tiếng sóng biển vỗ mạn gỗ."],
        ["Tự lái thuyền tiết kiệm tiền", "Rèn bản lĩnh, lời đậm hơn", { d: 10, bac: 105, uy: 4, nam: 4 }, "Suýt mắc cạn ở bãi cát giữa sông, nhưng khi cập bến cả đoàn hò reo vang trời."],
        ["Bán thuyền góp vốn đi chung", "Chắc chắn, quen thêm hội bạn", { d: 9, bac: 60, uy: 8, nam: 4 }, "Cùng chung thuyền qua hai cơn gió lớn, sau này đều là chỗ dựa vững."],
      ] },

    /* --- Tầng 1: Giữa đời (12 cảnh) --- */
    { id: "t13", tang: 1, bg: "vankiem", anh: "tuongquan", tieu: "Chuyến hàng giữa hai phe", tuSi: 1,
      txt: "Hai tông môn sắp đánh lớn ở đèo Bắc Cương. Cả hai cùng sai người tới đặt mua gạo và phù giấy của ngươi — bên thắng chắc chắn sẽ nợ ngươi một ân tình.",
      lua: [
        ["Bán lương thảo công bằng, không cấp phù tấn công", "Giữ chữ tín trung lập, lãi đều", { d: 14, bac: 145, uy: 12, chuyenChien: 1, nam: 4.5 }, "Hai bên đều không dám động tới lá cờ cam giữa chiến tuyến. Chuyến hàng của ngươi cứu sống hàng trăm đệ tử bị vây."],
        ["Dồn toàn bộ phù giấy cho phe yếu hơn", "Một chuyến hàng lật ngược cuộc chiến", { d: 15, bac: 165, uy: 9, chuyenChien: 1, nam: 4.5 }, "Phe yếu cầm cự được bảy ngày rồi phản công thắng trận. Cả giang hồ truyền tai câu: 'Đường cờ cam nghiêng về bên nào, bên ấy sống.'"],
        ["Đóng kho chờ trận xong mới bán", "Tránh rủi ro, ít lợi hơn", { d: 8, bac: 55, uy: 4, nam: 4.5 }, "Trận đánh tan tác nhanh. Bạc không tăng bao nhiêu nhưng thuyền ngươi nguyên vẹn."],
      ] },
    { id: "t14", tang: 1, bg: "thanh", anh: "kiemgia", tieu: "Kiếm tu cắm phi kiếm", tuSi: 1,
      txt: "Một kiếm tu trẻ phong trần đặt thanh phi kiếm cũ lên quầy cầm đồ, giọng khàn đặc: 'Ta cần bạc mua đan cứu sư huynh. Một năm sau quay lại chuộc.'",
      lua: [
        ["Đưa đủ bạc, giữ kỹ kiếm không bán", "Tạo một ân nhân cảnh giới cao", { d: 13, bac: -35, uy: 13, chuyenChien: 1, nam: 4 }, "Đúng mười một tháng sau, hắn đáp kiếm trở về trả cả gốc lẫn lãi bằng một rương linh thảo quý."],
        ["Định giá chặt đúng luật tiệm", "An toàn kinh doanh", { d: 10, bac: 70, uy: 5, nam: 4 }, "Mọi thứ sòng phẳng trên giấy trắng mực đen."],
        ["Ép giá một nửa vì thấy hắn gấp", "Lãi lớn, mất nhân tâm", { d: 6, bac: 120, uy: -11, nam: 4 }, "Hắn siết nắm tay rồi quay đi. Sau này kiếm tu quanh vùng ít ai bước vào tiệm ngươi."],
      ] },
    { id: "t15", tang: 1, bg: "pho", anh: "thuongnhan", tieu: "Thương hội đối thủ ép giá",
      txt: "Nhà họ Đặng ở cảng Đông Hải hạ giá muối thấp hơn giá gốc để ép thương đội nhỏ của ngươi phải đóng cửa.",
      lua: [
        ["Chuyển sang bán kèm gạo lụa và linh thảo", "Khéo lách, thắng bằng chiều sâu", { d: 13, bac: 115, uy: 10, nam: 4.5 }, "Nhà họ Đặng lỗ nặng ở mảng muối, còn thuyền ngươi chở hàng đa dạng nên khách kéo sang đông nghịt."],
        ["Họp các chủ sạp nhỏ cùng gom hàng gốc", "Lập nền móng thương hội cờ cam", { d: 14, bac: 95, uy: 13, nam: 4.5 }, "Năm thương đội ký giao ước chung, giương cùng một lá cờ cam dọc bến cảng."],
        ["Gom vay bạc chạy đua hạ giá", "Căng thẳng, dễ hụt vốn", { d: 7, bac: -40, uy: 2, nam: 4.5 }, "Thắng được mấy phiên chợ rồi túi tiền cũng teo đi một khúc."],
      ] },
    { id: "t16", tang: 1, bg: "lang", anh: "satthu", tieu: "Băng cướp đèo đá",
      txt: "Đoàn xe bảy chiếc chở thiết khoáng bị chặn trên đèo Bắc Cương. Tên đầu lĩnh chống đao cười: 'Để lại ba xe, bốn xe kia đi bình an.'",
      lua: [
        ["Đổi tuyến, trả bạc thuê hộ vệ tu sĩ", "Uy tín chuyến hàng nguyên vẹn", { d: 12, bac: 80, uy: 9, nam: 4 }, "Hộ vệ phóng một đạo kiếm quang qua tán thông. Đám cướp tản sạch chẳng dám ngoái đầu."],
        ["Thương lượng nộp phí qua đường định kỳ", "Mất ít, thông đường lâu dài", { d: 10, bac: 50, uy: 4, nam: 4 }, "Từ đó mỗi mùa xe cờ cam qua đèo đều được lặng lẽ nhường lối."],
        ["Bỏ lại ba xe giữa đèo chạy trước", "Bảo toàn người, lỗ nặng", { d: 6, bac: -50, uy: -3, nam: 4 }, "Người không hề hấn gì, nhưng nửa năm công sức tan theo gió núi."],
      ] },
    { id: "t17", tang: 1, bg: "pho", anh: "dosi", tieu: "Hàng lậu sang Ma Cương", tuSi: 1,
      txt: "Một kẻ mặc áo choàng xám trả giá gấp ba để thuê thuyền cờ cam chở lậu quặng sắt qua biên giới vào đêm không trăng.",
      lua: [
        ["Từ chối thẳng thừng", "Giữ cờ cam sạch sẽ, uy tín vững", { d: 12, uy: 13, bac: 20, nam: 4 }, "Các tông môn chính đạo nghe chuyện đều ưu tiên đặt hàng nơi ngươi."],
        ["Báo tin cho trạm canh biên ải", "Nhận thưởng, tăng thế lực", { d: 13, bac: 95, uy: 10, nam: 4 }, "Bắt gọn lô hàng lậu. Quan trấn biếu ngươi tấm thẻ thông hành miễn kiểm qua ba ải."],
        ["Nhận chuyến hàng đêm lấy bạc dày", "Giàu vọt, rủi ro mất uy tín", { d: 7, bac: 190, uy: -14, nam: 4 }, "Sương mù che lấp mạn thuyền. Tiền đầy rương, nhưng từ đó ngươi luôn ngoái sau lưng."],
      ] },
    { id: "t18", tang: 1, bg: "thanh", anh: "quytoc", tieu: "Đoàn thuyền gặp bão lớn",
      txt: "Ba tàu chở lụa bị sóng đánh dạt vào vịnh cạn. Nước tràn hầm giữa, muốn nhẹ thuyền phải thả bớt một nửa kiện hàng.",
      lua: [
        ["Thả kiện hàng, cứu trọn thuỷ thủ", "Người còn thì của còn", { d: 12, uy: 14, bac: -30, nam: 4 }, "Mười hai thuỷ thủ khóc cảm tạ. Năm sau họ gom vốn góp thêm hai chiếc thuyền mới về hội."],
        ["Chịu ướt lụa, cố kéo vào bờ đá", "Liều nhưng giữ được phần lớn", { d: 10, bac: 75, uy: 5, nam: 4 }, "Bảy phần mười kiện hàng khô ráo. Giá lụa sau bão vọt cao bù đủ công."],
        ["Mặc kệ hàng ngập để đòi tiền bảo hiểm cũ", "Hại thanh danh bến cảng", { d: 5, bac: 40, uy: -12, nam: 4 }, "Các hội thuyền từ ấy chẳng ai chịu ký kết với ngươi nữa."],
      ] },
    { id: "t19", tang: 1, bg: "tra", anh: "kiemnu", tieu: "Hàng chờ trước quầy", tuSi: 1,
      txt: "Đợt phù giấy mới cập bến cực hiếm. Trước cửa tiệm, một bà lão mua giấy cúng đứng trước mặt một tu sĩ nóng nảy muốn chen ngang.",
      lua: [
        ["Phục vụ đúng thứ tự, không nể ai", "Công bằng nức tiếng, tu sĩ kính nể", { d: 13, uy: 14, bac: 65, nam: 4 }, "Vị tu sĩ khựng lại rồi lặng lẽ đứng lui sau bà lão. Cảnh ấy truyền khắp bến cảng."],
        ["Bán cho tu sĩ giá gấp đôi, tặng bà lão phần riêng", "Khéo léo, được cả bạc lẫn tiếng", { d: 14, bac: 120, uy: 10, nam: 4 }, "Tu sĩ hài lòng phóng kiếm đi, bà lão ôm gói giấy cười móm mém."],
        ["Ưu tiên tu sĩ trước cho yên thân", "Mất thiện cảm phố chợ", { d: 6, bac: 85, uy: -9, nam: 4 }, "Tiếng xì xào lan sau lưng khi bà lão lặng lẽ bước đi."],
      ] },
    { id: "t20", tang: 1, bg: "pho", anh: "sosach", tieu: "Trưởng quầy biển thủ",
      txt: "Kiểm kê cuối năm phát hiện viên trưởng quầy lâu năm lén rút tiền bán thảo dược suốt ba mùa, nhưng vợ hắn đang ốm nặng.",
      lua: [
        ["Cách chức, trừ nợ dần nhưng cho mượn tiền thuốc", "Vừa nghiêm vừa nhân", { d: 13, uy: 12, bac: -15, nam: 4 }, "Hai năm sau hắn hoàn trả đủ từng xu, trở thành người trung thành nhất hội."],
        ["Đuổi thẳng, thu lại đủ số bạc", "Cứng rắn giữ kỷ luật", { d: 10, bac: 60, uy: 6, nam: 4 }, "Các cửa tiệm khác trong hội từ ấy làm sổ sách ngay ngắn tăm tắp."],
        ["Cho qua coi như thưởng tết", "Dễ loạn kỷ cương", { d: 5, bac: -35, uy: -4, nam: 4 }, "Ba tháng sau lại có thêm một sổ chi mập mờ khác."],
      ] },
    { id: "t21", tang: 1, bg: "nhacu", anh: "duocsu", tieu: "Mua trọn vườn dược",
      txt: "Một lão dược sư nghỉ hưu muốn bán rẻ cả vườn linh thảo năm mươi năm vì không còn sức chăm sóc.",
      lua: [
        ["Mua giá công bằng, mời lão làm cố vấn", "Ổn định nguồn hàng quý dài hạn", { d: 14, bac: 85, uy: 12, hangThem: ["thao", 3], nam: 4.5 }, "Mỗi mùa thu, thảo dược chất lượng thượng hạng từ vườn này đều thẳng bến cờ cam."],
        ["Trả dứt giá hời rồi thuê phu chăm", "Lãi tiền nhanh hơn", { d: 11, bac: 120, uy: 4, hangThem: ["thao", 2], nam: 4.5 }, "Tiền đổ về nhanh, chỉ tiếc vài giống cây quý héo mất vì thiếu tay lão."],
        ["Hùn vốn chia lãi theo năm", "Ít rủi ro vốn ban đầu", { d: 10, bac: 70, uy: 8, nam: 4.5 }, "Cả hai cùng yên tâm ngủ ngon mỗi đêm sương."],
      ] },
    { id: "t22", tang: 1, bg: "thanh", anh: "thuongnhan", tieu: "Kho bạc cho vay",
      txt: "Dân cả vùng hạn hán đến xin thương hội cho vay gạo giống trả vào vụ sau. Chưởng quầy bàn nên lấy lãi nặng để bù rủi ro.",
      lua: [
        ["Cho vay không lãi tới vụ thu", "Đổi lấy cả một vùng đồng tâm", { d: 14, uy: 15, bac: -30, nam: 4 }, "Năm sau mùa bội thu, lúa đổ đầy sân kho cờ cam, không một hộ nào khất nợ."],
        ["Lấy lãi nhẹ vừa đủ bù hao hụt", "Bền vững, hợp đạo buôn", { d: 12, uy: 10, bac: 75, nam: 4 }, "Vừa giữ vốn xoay vòng vừa được bà con khen biết điều."],
        ["Áp lãi cao gấp đôi", "Bạc đầy rương, tiếng xấu đầy đường", { d: 6, bac: 150, uy: -14, nam: 4 }, "Mùa đông sau cửa kho thương hội phải thuê gấp đôi lính gác."],
      ] },
    { id: "t23", tang: 1, bg: "tamphu", anh: "hoathuong", tieu: "Đổi bạc lấy tiếng",
      txt: "Bến đò qua sông hẹp hay lật mùa lũ. Huyện trưởng ngỏ ý nhờ các thương hội góp tiền bắc cây cầu đá.",
      lua: [
        ["Bỏ phần lớn vốn dựng cầu đá lớn", "Xe hàng đi nhanh, uy vọng đỉnh cao", { d: 14, uy: 14, bac: -45, nam: 4.5 }, "Ngày khánh thành cầu, đoàn xe cờ cam đi đầu trong tiếng trống giòn giã."],
        ["Góp vừa phải cùng các hội khác", "Nhẹ vốn mà vẫn có phần", { d: 11, uy: 8, bac: 20, nam: 4.5 }, "Tên hội ngươi được khắc rõ trên mặt đá bên lan can."],
        ["Từ chối vì không thấy lãi ngay", "Giữ bạc, chậm đường mở rộng", { d: 6, bac: 40, uy: -8, nam: 4.5 }, "Lần mưa sau xe ngươi lại phải chờ đò suốt hai ngày."],
      ] },
    { id: "t24", tang: 1, bg: "pho", anh: "ngugia", tieu: "Chợ đêm linh thạch", tuSi: 1,
      txt: "Các tán tu đề nghị ngươi mở thêm gian đổi linh thạch vụn sang bạc và gạo ngay bến cảng khi trời tối.",
      lua: [
        ["Mở quầy đổi sòng phẳng có cân chuẩn", "Bước chân vào tầng kinh doanh tiên giới", { d: 15, bac: 140, uy: 12, chuyenChien: 1, nam: 4.5 }, "Từ đêm đó, ánh đèn lồng cam dưới bến sáng thâu canh. Tu sĩ bay qua đều ghé lại đổi đồ."],
        ["Chỉ đổi số nhỏ để thử thị trường", "Thận trọng, ít sai sót", { d: 11, bac: 85, uy: 7, nam: 4.5 }, "Lợi đều đặn qua từng mùa trăng."],
        ["Khép cửa khi trời tối vì sợ phiền phức", "Yên ổn mà lỡ cơ hội vàng", { d: 7, bac: 30, uy: 3, nam: 4.5 }, "Thương hội bên cạnh mở thay và gom trọn khách đêm."],
      ] },

    /* --- Tầng 2: Cuối đời (12 cảnh) --- */
    { id: "t25", tang: 2, bg: "vankiem", anh: "kiemgia", tieu: "Chuyến tàu định chiến cục", tuSi: 1,
      txt: "Cuộc vây thành lớn nhất trăm năm sắp tới hồi kết. Đại trưởng lão một tông môn đáp xuống trước bến, đặt trước mặt ngươi bản khế ước mua trọn ba tàu lương thảo và phù giấy.",
      lua: [
        ["Ký giao đúng giờ, kéo cờ cam dẫn đường", "Một chuyến hàng định cả cuộc chiến", { d: 18, bac: 220, uy: 15, chuyenChien: 1, dauVet: 1, nam: 4.5 }, "Ba con tàu rẽ sương cập bến đúng canh ba. Tin tức lan khắp châu lục: thương hội của ngươi không bán hàng, mà bán thời cơ."],
        ["Chia làm ba đợt giao để cả hai phe đều nể", "Lão luyện thương trường", { d: 15, bac: 170, uy: 12, chuyenChien: 1, nam: 4.5 }, "Không bên nào dám đốt kho cờ cam. Chiến tranh qua đi, bến cảng của ngươi đứng vững nhất."],
        ["Bán đứt hết hàng với giá cao kỷ lục rồi rút về", "Gom trọn bạc cả đời", { d: 13, bac: 280, uy: -4, nam: 4.5 }, "Rương bạc chất cao hơn mái kho. Lời đồn bàn tán có cả khen lẫn dè chừng."],
      ] },
    { id: "t26", tang: 2, bg: "thanh", anh: "thuongnhan", tieu: "Ngày đóng ấn thương hội",
      txt: "Mười hai bến cảng đều treo cờ cam. Người ta đề nghị khắc tên ngươi lên bảng hiệu gỗ mun treo ngay đầu phố chính.",
      lua: [
        ["Treo bảng hiệu mang tên mình", "Hội mang tên ngươi truyền đời", { d: 16, uy: 14, bac: 90, dauVet: 1, nam: 4.5 }, "Tấm gỗ mun bóng loáng trong nắng sớm. Mỗi con thuyền rời bến đều mang theo cái tên ấy."],
        ["Để cả chữ 'Chữ Tín' cạnh tên mình", "Ghi nhớ cốt lõi nghiệp buôn", { d: 15, uy: 15, bac: 60, dauVet: 1, nam: 4.5 }, "Khách hàng cũ ghé lại nhìn tấm biển mà mỉm cười."],
        ["Bỏ tiền mua tước hiệu nhàn hạ", "Hưởng thụ cuối đời", { d: 10, bac: -40, uy: 4, nam: 4 }, "Yên ấm nhưng bóng dáng ngoài bến cảng mờ dần."],
      ] },
    { id: "t27", tang: 2, bg: "pho", anh: "sosach", tieu: "Quyển sổ giá bốn mùa",
      txt: "Cả đời đọc giá, trả giá, ngươi đã chép kín bảy quyển sổ dày về quy luật gió mùa, thu hoạch và chiến sự.",
      lua: [
        ["In thành sách chia cho lớp trẻ trong hội", "Truyền nghề thương đạo", { d: 15, uy: 13, bac: 40, dauVet: 1, nam: 4.5 }, "Từ đó người nối nghiệp chẳng phải trả giá bằng những cú sập hầm như ngươi năm xưa."],
        ["Chỉ truyền cho ba học trò tâm đắc", "Giữ bí kíp trong nhà", { d: 13, bac: 90, uy: 8, nam: 4.5 }, "Ba thương đội trưởng chia nhau giữ ba hướng đông, tây, bắc."],
        ["Khép sổ, nói 'mỗi thời mỗi giá'", "Khôn ngoan mà không ràng buộc", { d: 10, uy: 6, bac: 50, nam: 4 }, "Gió biển vẫn đổi hướng theo từng mùa."],
      ] },
    { id: "t28", tang: 2, bg: "tra", anh: "kiemnu", tieu: "Tiên nhân xếp hàng chờ trà", tuSi: 1,
      txt: "Buổi sớm ở cảng, một vị nữ tu Kim Đan xếp hàng ngay sau anh thợ rèn để mua chiếc la bàn gió bằng gỗ trầm và hai bó linh thảo.",
      lua: [
        ["Mời chén trà nóng, vẫn giữ đúng lượt", "Khí chất phú thương thiên hạ", { d: 16, uy: 15, bac: 110, nam: 4 }, "Nàng uống cạn chén trà cười khẽ: 'Kiếm của ta nhanh hơn gió, mà hàng của ngươi còn khó gặp hơn kiếm.'"],
        ["Tặng kèm chiếc hộp gỗ tốt cho đường xa", "Gieo thêm một mối quý", { d: 14, uy: 12, bac: 80, nam: 4 }, "Nàng ghi nhớ tấm biển màu cam rồi vút bay vào tầng mây vàng."],
        ["Thu thêm phí 'lấy trước'", "Nhiều bạc, hỏng lệ công bằng", { d: 7, bac: 160, uy: -9, nam: 4 }, "Anh thợ rèn lặng lẽ bước ra ngoài hàng."],
      ] },
    { id: "t29", tang: 2, bg: "thanh", anh: "quytoc", tieu: "Hoả hoạn dãy kho nam",
      txt: "Gió nam khô ráo khiến ngọn lửa bùng lên ở kho lụa. Cạnh đó là kho gạo dự trữ cho cả khu phố nghèo.",
      lua: [
        ["Phá tường kho lụa để cứu kho gạo dân", "Tài lớn mà lòng còn lớn hơn", { d: 16, uy: 16, bac: -50, dauVet: 1, nam: 4.5 }, "Lụa cháy rụi, gạo còn nguyên vẹn. Hàng trăm người dân tự nguyện quyên góp dựng lại kho mới cho hội."],
        ["Huy động thuyền bơm nước cứu cả hai", "Chỉ đạo vững tay", { d: 14, uy: 10, bac: 40, nam: 4.5 }, "Kho gạo an toàn, kho lụa mất một góc nhỏ."],
        ["Dồn hết phu khuân lụa đắt tiền ra trước", "Giữ của riêng, mất lòng người", { d: 7, bac: 110, uy: -12, nam: 4.5 }, "Chồng lụa nằm đầy bờ sông cạnh làn khói đen từ kho gạo."],
      ] },
    { id: "t30", tang: 2, bg: "pho", anh: "dosi", tieu: "Linh thạch đổi lấy yên bình", tuSi: 1,
      txt: "Một môn phái mới nổi tới đề nghị chia cho họ hai phần trăm doanh thu để họ 'trông coi' đường tàu cờ cam.",
      lua: [
        ["Đàm phán thành hợp đồng hộ tống ngang hàng", "Không khuất phục kẻ mạnh", { d: 15, uy: 13, bac: 100, nam: 4.5 }, "Hai bên ký tên ngang nhau. Không còn là tiền bảo kê, mà là giao ước hợp tác."],
        ["Đổi sang tuyến khác để tránh bị kìm kẹp", "Linh hoạt giữ độc lập", { d: 12, uy: 8, bac: 60, nam: 4 }, "Đoàn tàu rẽ về cảng phụ vẫn tấp nập kẻ mua người bán."],
        ["Gật đầu nộp cho xong chuyện", "An toàn mà chịu lép vế", { d: 8, bac: -30, uy: -7, nam: 4 }, "Mỗi chuyến đi đều thấy túi bạc nhẹ hơn một chút."],
      ] },
    { id: "t31", tang: 2, bg: "lang", anh: "caibang", tieu: "Trả công người bạn cũ",
      txt: "Người phu khuân vác theo ngươi từ ngày gánh muối đầu tiên giờ tóc đã bạc, không còn nhấc nổi bao gạo nữa.",
      lua: [
        ["Giao trông coi cổng kho, chia phần lãi năm", "Trọng nghĩa vẹn tròn", { d: 15, uy: 14, bac: -20, nam: 4 }, "Ông lão ngồi chiếc ghế mây dưới cờ cam, ngày ngày kể cho đám trẻ nghe chuyện hai gánh muối thuở nào."],
        ["Biếu đủ bạc dưỡng già ở quê", "Chu đáo, ấm tình", { d: 13, uy: 11, bac: -35, nam: 4 }, "Trước lúc chia tay, ông nắm chặt tay ngươi rất lâu."],
        ["Cho nghỉ theo lệ thường", "Đúng sổ sách, thiếu chút tình", { d: 8, uy: -4, bac: 20, nam: 4 }, "Chuyến xe sau bóng ông không còn đứng vẫy ở đầu cầu."],
      ] },
    { id: "t32", tang: 2, bg: "vankiem", anh: "tuongquan", tieu: "Con tàu gỗ trầm cuối cùng",
      txt: "Xưởng đóng tàu hoàn thành chiếc kỳ hạm lớn nhất bến cảng, mũi tàu chạm hình ngọn sóng, cột buồm treo cờ cam rực rỡ.",
      lua: [
        ["Phóng tàu ra biển cùng đoàn thương trẻ", "Chặng mới cho thương hội", { d: 16, bac: 120, uy: 12, dauVet: 1, nam: 4.5 }, "Cánh buồm phồng gió bình minh. Tên ngươi từ nay đi tới cả những bến đảo chưa từng in trên bản đồ."],
        ["Cho chở đầy hàng cứu trợ chuyến khai hải", "Lấy thiện làm đầu", { d: 15, uy: 15, bac: 30, nam: 4.5 }, "Chuyến đầu tiên chẳng mang về bạc, nhưng mang về lời chúc lành từ năm hòn đảo."],
        ["Bán lại chiếc tàu cho đại tộc kiếm lãi", "Chốt lời gọn gàng", { d: 11, bac: 200, uy: 2, nam: 4.5 }, "Giá bán cao kỷ lục, nhưng bến cảng thoáng trống đi một bóng lớn."],
      ] },
    { id: "t33", tang: 2, bg: "tra", anh: "duocsu", tieu: "Tài sản chia ba",
      txt: "Đêm thu yên tĩnh, ngươi ngồi tính sổ lần cuối cùng. Bạc còn chất đầy kho, chỉ cần một nét bút là định xong tương lai thương hội.",
      lua: [
        ["Mở quỹ giúp thương nhân trẻ khởi nghiệp", "Gieo hạt cho cả bến cảng", { d: 16, uy: 15, bac: -40, dauVet: 1, nam: 4 }, "Sau này hàng trăm gian hàng cờ cam đều bắt đầu từ món vốn nhỏ của ngươi."],
        ["Giao thương hội cho người tài không kể họ hàng", "Chắc tay, hội sống lâu", { d: 15, uy: 13, bac: 40, dauVet: 1, nam: 4 }, "Cơ nghiệp đứng vững suốt trăm năm mà chẳng sinh lục đục."],
        ["Để trọn cho con cháu giữ kho", "Nhà giàu có lâu dài", { d: 10, bac: 70, uy: 4, nam: 4 }, "Kho đóng kín cửa, bình yên theo năm tháng."],
      ] },
    { id: "t34", tang: 2, bg: "pho", anh: "ngugia", tieu: "Chuyến hàng không lấy bạc",
      txt: "Một thị trấn ven sông bị vỡ đê, người dân trắng tay. Chưởng quầy hỏi có cần điều ba thuyền gạo đi ngay không.",
      lua: [
        ["Điều ngay ba thuyền gạo và thuốc ấm", "Tiếng thơm vượt khỏi giới buôn", { d: 16, uy: 16, bac: -50, dauVet: 1, nam: 4.5 }, "Khi thuyền cờ cam cập bờ sương mù, cả bến đồng loạt thắp đèn soi đường."],
        ["Bán giá gốc trả dần sau ba mùa", "Cứu người mà giữ lệ buôn", { d: 13, uy: 11, bac: 20, nam: 4 }, "Không ai chết đói, sổ nợ cũng gọn ghẽ."],
        ["Chỉ gửi một chiếc tàu nhỏ lấy tiếng", "Tính toán chặt chẽ", { d: 8, uy: 3, bac: 30, nam: 4 }, "Thị trấn qua được cơn khó nhờ huyện bên giúp thêm."],
      ] },
    { id: "t35", tang: 2, bg: "tamphu", anh: "thuongnhan", tieu: "Chiếc bàn tính cũ",
      txt: "Các học trò tặng ngươi bàn tính gỗ tử đàn nạm vàng. Bên cạnh vẫn là chiếc bàn tính tre cũ sứt một hạt từ thời bán muối.",
      lua: [
        ["Giữ bàn tính tre đặt trên bàn chủ", "Không quên ngày tay trắng", { d: 14, uy: 12, bac: 40, nam: 4 }, "Mỗi tiếng hạt gỗ va lạch cạch nhắc nhớ cả một đời đi qua sóng gió."],
        ["Tặng bàn tính vàng cho nhà thờ nghề", "Tôn vinh bạn buôn", { d: 13, uy: 13, bac: 20, nam: 4 }, "Ánh vàng ấm áp dưới ngọn nến hương."],
        ["Cất cả hai trong hộp kín", "Nghỉ ngơi trọn vẹn", { d: 10, uy: 8, nam: 4 }, "Lần đầu tiên sau năm mươi năm, ngươi không phải tính sổ qua đêm."],
      ] },
    { id: "t36", tang: 2, bg: "thanh", anh: "kiemgia", tieu: "Bình minh trên bến cờ cam",
      txt: "Gió sớm thổi tung hàng trăm lá cờ cam dọc bến cảng. Người ta gõ tiếng trống khai hàng đầu ngày, chờ ngươi hạ lá cờ hiệu lần cuối.",
      lua: [
        ["Hạ cờ hiệu, mỉm cười nghe sóng vỗ", "Phú thương thiên hạ trọn đời", { d: 18, uy: 14, bac: 80, dauVet: 1, nam: 5 }, "Nắng vàng rót đầy mặt nước. Cả những kẻ bay trên phi kiếm cũng hạ thấp độ cao, ghé vào mua một món hàng rồi mới đi."],
        ["Đứng bên lan can nhìn thuyền trẻ ra khơi", "Thanh thản truyền nghiệp", { d: 16, uy: 12, bac: 50, dauVet: 1, nam: 5 }, "Hàng chục cánh buồm nhỏ nối đuôi nhau hướng ra đường chân trời."],
        ["Đóng cuốn sổ cái cuối cùng", "Trọn vẹn từng đồng từng chữ", { d: 15, uy: 10, bac: 60, nam: 5 }, "Không nợ trời một xu, cũng không nợ người một lời hứa."],
      ] },
  ];

  const CANH_Y = [
    /* --- Tầng 0: Đầu đời (12 cảnh) --- */
    { id: "y01", tang: 0, bg: "nhacu", anh: "duocsu", tieu: "Bó thuốc mốc dưới hiên",
      txt: "Lão lang trung sai ngươi dọn tủ thuốc cuối mùa mưa. Có ba bó gừng gió đã bắt đầu ngả màu sẫm, nhưng khách đang đứng chờ ngoài cửa.",
      lua: [
        ["Vứt bỏ ngay, chạy ra vườn đào củ tươi", "Giữ chữ tâm và hạn thuốc", { d: 10, danh: 10, cuu: 1, bac: -10, nam: 3.5 }, "Lão lang trung gật đầu rất khẽ. Nồi thuốc hôm ấy thơm cay và ấm ngực lạ thường."],
        ["Cắt sạch phần hỏng, phơi kỹ lại", "Tiết kiệm đúng cách", { d: 9, danh: 7, cuu: 1, bac: 15, nam: 3.5 }, "Hơi nước bốc đi hết, phần ruột còn nguyên vị."],
        ["Sắc đại cho kịp trả khách", "Làm ẩu, hỏng uy tín", { d: 4, bac: 35, danh: -10, sai: 1, nam: 3.5 }, "Khách đau bụng thêm suốt đêm. Sáng sau cả xóm chẳng dám ghé lại."],
      ] },
    { id: "y02", tang: 0, bg: "lang", anh: "ngugia", tieu: "Cơn cảm lạnh của bác nông dân",
      txt: "Một bác nông dân run cầm cập, môi tím, ho ra đờm trắng sau đêm dầm mưa vá bờ ruộng. Sạp thuốc ngươi chỉ còn ít gừng gió và lá bạc hà.",
      lua: [
        ["Sắc gừng gió uống nóng, đắp chăn giữ ấm", "Bắt đúng chứng hàn", { d: 11, danh: 10, cuu: 2, bac: 20, nam: 3.5 }, "Qua một đêm mồ hôi toát ra, bác ấy ngồi dậy đòi bát cháo hành."],
        ["Cho uống nước bạc hà mát", "Nhầm hàn thành nhiệt", { d: 5, danh: -8, sai: 1, nam: 3.5 }, "Cơn run càng dữ hơn. Ngươi vội chạy đi sửa đơn, mất trọn một ngày đêm."],
        ["Bắt mạch lại thật kỹ rồi mới kê", "Chậm mà chắc tay", { d: 10, danh: 8, cuu: 1, bac: 15, nam: 3.5 }, "Mạch trầm xác nhận rõ hàn tà. Đơn thuốc phát tác rất êm."],
      ] },
    { id: "y03", tang: 0, bg: "pho", anh: "caibang", tieu: "Người khách không có tiền",
      txt: "Chập tối, gã phu xe khập khiễng chống gậy tới xin băng vết rách ở chân. Hắn lục khắp túi chỉ có hai đồng kẽm mòn.",
      lua: [
        ["Rửa sạch băng kỹ, không lấy đồng nào", "Đức lớn của người cầm chén thuốc", { d: 11, danh: 12, cuu: 1, bac: -10, nam: 3.5 }, "Hắn cúi đầu thật sâu. Suốt mùa sau, cứ có hàng thuốc nặng nào hắn lại giúp kéo về tận hiên."],
        ["Lấy hai đồng kẽm cho hắn khỏi ngại", "Tế nhị giữ lòng tự trọng", { d: 10, danh: 10, cuu: 1, bac: 5, nam: 3.5 }, "Gã phu xe mỉm cười nhẹ nhõm, bước đi vững vàng hơn hẳn."],
        ["Chỉ bán thuốc rửa rồi bảo tự băng", "Khô khan, ít tình", { d: 6, bac: 15, danh: -4, nam: 3.5 }, "Vết thương chậm lành nhưng cũng không trở nặng."],
      ] },
    { id: "y04", tang: 0, bg: "tanglam", anh: "kiemtre", tieu: "Vết kiếm lạ sau lưng", tuSi: 1,
      txt: "Một kiếm tu trẻ tuổi trốn vào sạp thuốc sau cơn mưa, trên vai có vết chém sâu nhưng lại không chịu nói ai gây ra.",
      lua: [
        ["Khâu vết thương sạch, chẳng hỏi gốc gác", "Phàm y được tu sĩ tin cậy", { d: 12, danh: 9, cuu: 1, bac: 55, nam: 3.5 }, "Đêm đó hắn đặt lên bàn một túi hạt thuốc lạ rồi biến mất vào rừng sương."],
        ["Cầm máu rồi khuyên đi trình quan", "Giữ phép an toàn", { d: 8, danh: 5, cuu: 1, bac: 20, nam: 3.5 }, "Hắn cười nhạt gật đầu rồi tự rút lui trước bình minh."],
        ["Từ chối chữa vì sợ rắc rối", "Yên ổn, lỡ duyên nghề", { d: 5, danh: -3, nam: 3.5 }, "Bóng người lảo đảo khuất sau rặng tre ướt sũng."],
      ] },
    { id: "y05", tang: 0, bg: "nhacu", anh: "thuongnhan", tieu: "Chuyến phơi thuốc trên đồi",
      txt: "Nắng thu hiếm hoi rọi khắp thung lũng. Lão chưởng quầy rủ ngươi gom toàn bộ dược liệu lên sân cao phơi để kéo dài hạn dùng.",
      lua: [
        ["Phân từng loại phơi bóng râm và nắng", "Giữ trọn dược tính", { d: 11, danh: 8, thuocThem: ["kimngan", 2], bac: 20, nam: 3.5 }, "Lá giữ màu xanh ngát, mùi thuốc thoang thoảng tận cuối năm."],
        ["Phơi chung một lượt cho nhanh", "Hao mất phần tinh", { d: 6, danh: -2, nam: 3.5 }, "Bạc hà hơi khô giòn quá tay, đành bỏ riêng để nấu nước xông."],
        ["Bán vơi bớt lấy bạc mua sâm tươi", "Xoay vòng kho thuốc tốt", { d: 10, bac: 45, thuocThem: ["huyetsam", 1], danh: 5, nam: 3.5 }, "Tủ thuốc bỗng có thêm vị quý phòng khi gặp ca nặng."],
      ] },
    { id: "y06", tang: 0, bg: "tra", anh: "xanu", tieu: "Mùi khói trong chén thuốc",
      txt: "Một phụ nữ lớn tuổi mang tới chén thuốc bà sắc theo toa chợ đen, hỏi sao uống vào mắt càng hoa và đầu ngón tay tê lạnh.",
      lua: [
        ["Ngửi thấy mùi tro độc, thay bằng nước cam thảo", "Cứu kịp ca trúng độc", { d: 12, danh: 11, cuu: 2, bac: 25, nam: 3.5 }, "Ba ngày sau ngón tay hết tê. Cả xóm truyền nhau về đôi mũi tinh tường của ngươi."],
        ["Khuyên ngưng thuốc và uống nhiều nước", "An toàn nhưng hồi chậm", { d: 9, danh: 6, cuu: 1, bac: 10, nam: 3.5 }, "Tuần sau bà đã tự ra chợ mua rau được."],
        ["Cho thêm thuốc bổ bồi dưỡng", "Chưa giải gốc độc", { d: 5, danh: -7, sai: 1, nam: 3.5 }, "Bà nôn thốc tháo suốt đêm, ngươi phải chạy tới thức canh giải độc."],
      ] },
    { id: "y07", tang: 0, bg: "lang", anh: "hoathuong", tieu: "Nồi cháo gừng trước cổng chùa",
      txt: "Đầu đông gió lạnh cắt da. Nhà chùa góp được ít gạo nếp, nhờ ngươi nấu kèm thảo dược phát cho người già quanh thôn.",
      lua: [
        ["Nấu nồi nước gừng ấm phát suốt bảy sáng", "Lòng dân quy tụ", { d: 11, danh: 12, cuu: 2, bac: -15, nam: 4 }, "Hương gừng thơm khắp con ngõ phủ sương. Không một người già nào ngã bệnh nặng mùa đông ấy."],
        ["Góp thêm ít cam thảo dịu họng", "Giản dị mà hữu hiệu", { d: 9, danh: 8, cuu: 1, bac: -5, nam: 4 }, "Trụ trì tặng ngươi cuốn chép tay những phương lá rừng cổ."],
        ["Chỉ ghé khám riêng khi ai gọi", "Giữ sức, ít tiếng vang", { d: 6, danh: 2, bac: 20, nam: 4 }, "Mùa đông trôi qua êm ả."],
      ] },
    { id: "y08", tang: 0, bg: "pho", anh: "dosi", tieu: "Thầy bùa bán thần dược", tuSi: 1,
      txt: "Trước chợ phiên, một gã rao bán 'nước tiên' chữa bách bệnh với giá cắt cổ. Đã có hai người uống xong mặt nóng đỏ bừng.",
      lua: [
        ["Chặn lại, dùng kim ngân giải nhiệt tại chỗ", "Cứu người và giữ thanh danh y đạo", { d: 12, danh: 11, cuu: 2, bac: 20, nam: 3.5 }, "Hai người tỉnh táo ngay trong buổi chiều. Gã bán dạo ôm hũ vọt qua bụi chuối."],
        ["Đứng ra giải thích vì sao thuốc ấy hại người", "Dân sáng mắt, tránh hoạ sau", { d: 10, danh: 9, bac: 10, nam: 3.5 }, "Cả chợ vỗ tay tán thưởng. Nhiều người rủ nhau sang sạp ngươi hỏi toa đúng."],
        ["Đợi họ tìm tới phòng thuốc rồi mới chữa", "Thực dụng, bỏ qua cơn đau trước mắt", { d: 6, bac: 40, danh: -6, nam: 3.5 }, "Thu thêm chút tiền thuốc, nhưng lòng thấy hơi vướng."],
      ] },
    { id: "y09", tang: 0, bg: "nhacu", anh: "sosach", tieu: "Trang sổ tay đầu tiên",
      txt: "Ngươi đã ghi nhớ hàng chục chứng cảm hàn, trúng gió khác nhau. Chiếc bàn gỗ cạnh đèn dầu đặt sẵn một quyển giấy dó trắng.",
      lua: [
        ["Ghi rõ cả dấu hiệu, hạn thuốc và lỗi từng mắc", "Nền móng của một danh y", { d: 11, danh: 9, cuu: 1, tho: 1, nam: 3.5 }, "Trang đầu tiên còn run nét bút, nhưng sạch sẽ và chân thành lạ."],
        ["Chỉ chép những đơn đã chữa thành công", "Gọn gàng dễ tra", { d: 9, danh: 6, bac: 15, nam: 3.5 }, "Chẳng bao lâu cuốn sổ trở thành vật bất ly thân."],
        ["Học thuộc lòng, không cần ghi giấy", "Tự tin nhưng dễ quên khi già", { d: 6, danh: 3, nam: 3.5 }, "Chuyện hôm nay nhớ kỹ, mười năm sau e hơi mờ đi."],
      ] },
    { id: "y10", tang: 0, bg: "tanglam", anh: "duocsu", tieu: "Đêm hái liên tâm bên đầm",
      txt: "Liên tâm tốt nhất phải hái trước lúc bình minh khi sương chưa tan. Ngồi thuyền nhỏ giữa đầm sương dễ gặp rắn nước và lạnh bụng.",
      lua: [
        ["Dầm sương hái về đúng giờ", "Thu vị thuốc quý làm trấn hỏa", { d: 11, danh: 8, thuocThem: ["lientam", 2], bac: 20, nam: 3.5 }, "Đài sen còn đẫm nước sớm, hương thanh mát thấm tận đầu ngón tay."],
        ["Mua lại từ người hái sen chuyên nghiệp", "An toàn mà tốn bạc", { d: 9, danh: 5, thuocThem: ["lientam", 1], bac: -15, nam: 3.5 }, "Hạt sen tươi đều, khỏi tốn công lặn lội."],
        ["Đổi sang hái lá bạc hà ven bờ", "Nhẹ công, vị thuốc thường", { d: 7, thuocThem: ["bacha", 2], danh: 4, nam: 3.5 }, "An toàn về trước khi trời sáng hẳn."],
      ] },
    { id: "y11", tang: 0, bg: "lang", anh: "quytoc", tieu: "Ông chủ nhà giàu kén thuốc",
      txt: "Phú ông huyện bên bị mất ngủ triền miên, mời ngươi tới và đòi kê ngay vị sâm đắt nhất mới chịu tin là thầy giỏi.",
      lua: [
        ["Kiên quyết kê trà liên tâm nhẹ dịu", "Đúng bệnh hơn chiều khách", { d: 12, danh: 12, cuu: 1, bac: 45, nam: 3.5 }, "Ba đêm sau ông ngủ say tới trưa, mang hẳn xe củi và bạc cảm ơn."],
        ["Chiều theo ý kê huyết sâm liều cao", "Kiếm bạc nhanh nhưng bệnh nóng thêm", { d: 5, bac: 70, danh: -9, sai: 1, nam: 3.5 }, "Ông nóng mặt thao thức tới sáng, sai người tới trách móc ầm ĩ."],
        ["Khuyên bớt trà đặc, giữ đúng giờ ngủ", "Đơn giản mà công hiệu", { d: 10, danh: 9, cuu: 1, bac: 25, nam: 3.5 }, "Ông bật cười tưởng bị trêu, nhưng thử một tuần rồi phải cúi đầu phục."],
      ] },
    { id: "y12", tang: 0, bg: "nhacu", anh: "ngugia", tieu: "Mở căn y quán đầu tiên",
      txt: "Sau nhiều năm ngồi sạp chợ, ngươi đủ bạc thuê một căn nhà gỗ nhỏ ngay cửa thung lũng, mái hiên rộng đủ phơi mười nong thuốc.",
      lua: [
        ["Treo đèn dầu trước hiên thắp suốt đêm", "Dấu hiệu của y quán nổi danh", { d: 12, danh: 11, cuu: 1, bac: -15, nam: 4 }, "Ánh đèn vàng hắt ra con đường đá tối. Người bệnh đi xa tới thấy đèn là thấy còn đường sống."],
        ["Xây thêm kệ gỗ khô ráo chống ẩm thuốc", "Bảo quản hạn thuốc chuẩn mực", { d: 11, danh: 7, thuocThem: ["camthao", 2], bac: 10, nam: 4 }, "Từ mùa mưa năm ấy, hiếm khi nào phải bỏ đi một bó thuốc mốc."],
        ["Đặt biển giá rõ ràng cho người giàu lẫn nghèo", "Sòng phẳng giữ nghiệp dài", { d: 10, danh: 8, bac: 35, nam: 4 }, "Ai tới cũng yên tâm chẳng sợ bị hét giá lúc ngặt nghèo."],
      ] },

    /* --- Tầng 1: Giữa đời (12 cảnh) --- */
    { id: "y13", tang: 1, bg: "nhacu", anh: "kiemgia", tieu: "Trưởng lão giấu mặt đêm khuya", tuSi: 1,
      txt: "Một lão giả áo đen gõ cửa y quán lúc canh ba. Khi ngươi bắt mạch, đầu ngón tay lạnh buốt — kinh mạch lão đóng băng vì hàn độc, thứ đan dược tiên môn không gỡ nổi.",
      lua: [
        ["Dùng cao gừng gió phối thuốc phàm ấm kinh", "Thần y phàm trần cứu được cao nhân", { d: 15, danh: 14, cuu: 1, bac: 90, nam: 4.5 }, "Lão giả mở mắt rực sáng rồi cúi đầu: 'Đan sư cả cốc không chịu thử rễ gừng đất.' Lão để lại một bình nước suối giữ thọ."],
        ["Châm cứu dẫn khí chậm rãi suốt năm đêm", "Chắc tay, giữ trọn mạng sống", { d: 13, danh: 11, cuu: 1, bac: 60, tho: 1, nam: 4.5 }, "Hàn độc lùi từng tấc. Khi đi, lão dặn: 'Cửa thung lũng này từ nay chẳng yêu thú nào dám bén mảng.'"],
        ["Cho rằng mình không đủ sức, chỉ kê thuốc ngủ", "Tránh liều lĩnh, mất cơ hội lớn", { d: 7, danh: -2, bac: 20, nam: 4.5 }, "Lão giả gật đầu lặng lẽ khoác áo rời vào sương đêm."],
      ] },
    { id: "y14", tang: 1, bg: "vankiem", anh: "dosi", tieu: "Đan sư trúng độc chính đan mình", tuSi: 1,
      txt: "Một đan sư mắt đỏ cổ tay nổi vân xanh tìm tới cửa sau y quán, lắp bắp: 'Đừng nói cho tông môn biết. Ta nuốt nhầm mẻ đan lỗi.'",
      lua: [
        ["Sắc cam thảo đậm phối liên tâm giải sạch", "Bí truyền phàm y chữa độc đan", { d: 15, danh: 13, cuu: 1, bac: 85, thuocThem: ["camthao", 2], nam: 4.5 }, "Tới sáng vân xanh tan sạch. Đan sư đỏ mặt tặng ngươi một quyển ghi chép về độc tố khoáng thạch."],
        ["Thay thế dần bằng nước thanh lọc suốt tuần", "Chắc chắn nhưng tốn công", { d: 12, danh: 9, cuu: 1, bac: 55, nam: 4.5 }, "Hắn mệt lả bảy ngày nhưng giữ được cả mạng lẫn thanh danh."],
        ["Đòi giá cao ngất mới chịu chữa", "Kiếm bạc lớn, mất chữ đức", { d: 6, bac: 130, danh: -10, nam: 4.5 }, "Đan sư cắn răng đặt túi linh thạch rồi quay lưng lạnh ngắt."],
      ] },
    { id: "y15", tang: 1, bg: "lang", anh: "tuongquan", tieu: "Cơn dịch sốt mùa lụt",
      txt: "Nước rút để lại bùn đen. Ba làng dưới chân thung lũng cùng phát nhiệt độc, mặt đỏ bừng, khát nước mê sảng. Thuốc trong tủ vơi quá nửa.",
      lua: [
        ["Nấu vạc lớn kim ngân và bạc hà chia ba làng", "Cứu cả trăm người, danh vang xa", { d: 15, danh: 15, cuu: 5, bac: -35, nam: 4.5 }, "Khói nồi thuốc bay trắng cả thung lũng suốt nửa tháng. Đèn từ ba làng nối nhau sáng tới tận cửa y quán."],
        ["Huy động dân đun nước sôi, lau mát, cách ly", "Giữ chắc kho thuốc còn hạn", { d: 13, danh: 11, cuu: 3, nam: 4.5 }, "Cơn dịch lắng dần. Không ai phải dùng phải thuốc cũ hết hạn."],
        ["Chỉ chữa ai còn đủ sức đi tới y quán", "An toàn tủ thuốc, bỏ sót người xa", { d: 7, danh: -6, cuu: 1, bac: 35, nam: 4.5 }, "Vài xóm xa lỡ mất ngày vàng, tiếng khóc vang sau triền đồi."],
      ] },
    { id: "y16", tang: 1, bg: "nhacu", anh: "kiemnu", tieu: "Nữ tu tẩu hỏa nhập ma", tuSi: 1,
      txt: "Một nữ tu bước hụt ngay trên ngưỡng cửa, đan điền nóng rực như lò than, hơi thở tanh khói. Hơi nóng bén xém cả rèm vải.",
      lua: [
        ["Châm huyệt hạ nhiệt, cho uống liên tâm", "Khắc đúng chứng tẩu hỏa", { d: 15, danh: 14, cuu: 1, bac: 80, nam: 4.5 }, "Sức nóng dịu xuống như than gặp mưa đêm. Nàng tỉnh dậy thấy đôi tay phàm nhân vẫn bình tĩnh cầm chén thuốc."],
        ["Đắp khăn lạnh giữ tâm mạch, chờ tu sĩ cứu viện", "Thận trọng, giữ được mạng", { d: 11, danh: 8, cuu: 1, bac: 40, nam: 4.5 }, "Nửa ngày sau đồng môn nàng tới đón đi, cúi đầu cảm ơn rất lễ độ."],
        ["Vội bốc huyết sâm thúc khí", "Sai hướng nhiệt/bổ", { d: 5, danh: -10, sai: 1, nam: 4.5 }, "Cơn nóng bùng dữ hơn, ngươi phải mất cả đêm dập lại bằng nước suối lạnh."],
      ] },
    { id: "y17", tang: 1, bg: "pho", anh: "thuongnhan", tieu: "Lô thuốc quý gần hết hạn",
      txt: "Thương nhân ghé bán lại mười bó huyết sâm giá nửa chợ nhưng nhìn vết cắt là biết chỉ còn dùng tốt trong một mùa nữa.",
      lua: [
        ["Mua ngay, nấu thành cao giữ được lâu", "Sáng tạo nghề y", { d: 13, danh: 9, thuocThem: ["huyetsam", 2], bac: -20, nam: 4 }, "Mẻ cao huyết sâm đen nhánh, thơm đậm, cứu được bao ca khí hư."],
        ["Chỉ mua đủ hai bó dùng trong tháng", "Tỉnh táo quản lý hạn thuốc", { d: 11, danh: 8, thuocThem: ["huyetsam", 1], bac: 20, nam: 4 }, "Không bỏ phí một lát sâm nào."],
        ["Ôm trọn mười bó để bán lại", "Lễ mất hạn thì hại người", { d: 5, danh: -8, sai: 1, nam: 4 }, "Nửa lô ngả mốc trước khi kịp bán hết."],
      ] },
    { id: "y18", tang: 1, bg: "tanglam", anh: "ngugia", tieu: "Đệ tử lạc rừng trúng chướng khí", tuSi: 1,
      txt: "Sương độc từ rừng già tràn xuống xóm núi. Hai đệ tử đi tuần bị chóng mặt, mắt mờ, cổ họng khát rát.",
      lua: [
        ["Sắc cam thảo kèm bạc hà giải chướng khí", "Vững vàng, được môn phái kính nể", { d: 13, danh: 11, cuu: 2, bac: 60, nam: 4 }, "Cả hai đi lại bình thường sau hai canh giờ. Tông môn biếu ngươi ba lọ mật rừng nguyên chất."],
        ["Đốt lá ngải hun khói quanh cửa rồi mới chữa", "Tránh lây chướng sang người khác", { d: 12, danh: 10, cuu: 2, bac: 30, nam: 4 }, "Cả xóm núi yên ổn suốt tuần sương mù."],
        ["Dùng gừng nóng xông thật mạnh", "Lệch chứng chướng nhiệt", { d: 6, danh: -6, sai: 1, nam: 4 }, "Cả hai càng hoa mắt hơn trước khi ngươi đổi lại bài thuốc mát."],
      ] },
    { id: "y19", tang: 1, bg: "nhacu", anh: "duocsu", tieu: "Học trò bốc nhầm đơn",
      txt: "Đứa học trò trưởng thành mới nhận lỡ tay cân nhầm kim ngân vào thang thuốc ôn hàn của một ông lão làng bên. Thuốc mới sắc xong chưa mang ra.",
      lua: [
        ["Đổ bỏ sắc lại ngay, dạy kỹ từng vị", "Nghiêm minh, không che lỗi", { d: 12, danh: 10, cuu: 1, bac: -10, nam: 4 }, "Học trò đỏ mặt cúi nhận lỗi. Từ đó nó cân thuốc không lệch lấy một phân."],
        ["Nhờ học trò tự tới xin lỗi nếu đã phát", "Rèn y đức cho lớp sau", { d: 11, danh: 9, cuu: 1, nam: 4 }, "Ông lão cười hiền xua tay, khen thầy dạy trò có tâm."],
        ["Tặc lưỡi cho qua vì 'uống một chén không sao'", "Mất chuẩn mực nghề y", { d: 4, danh: -11, sai: 1, nam: 4 }, "Ông lão lạnh bụng suốt hai ngày. Tiếng lành gây dựng bấy lâu sứt một mảng."],
      ] },
    { id: "y20", tang: 1, bg: "tra", anh: "quytoc", tieu: "Bữa tiệc mời làm ngự y",
      txt: "Quan phủ mời ngươi vào phủ làm đại phu riêng, lương bổng gấp ba nhưng phải rời căn nhà gỗ giữa thung lũng.",
      lua: [
        ["Từ chối khéo, giữ y quán mở cửa cho dân", "Con đường của thần y thung lũng", { d: 14, danh: 14, cuu: 2, dauVet: 1, nam: 4.5 }, "Ông phủ thở dài rồi xin gửi sẵn bạc phòng khi nhà cần bốc thuốc. Dân quanh vùng mừng rỡ khôn xiết."],
        ["Nhận khám mỗi tháng hai ngày", "Giữ cả đôi đường", { d: 12, danh: 9, bac: 75, nam: 4.5 }, "Quỹ bạc dồi dào giúp ngươi mua thêm nhiều vị thuốc quý cho người nghèo."],
        ["Dọn vào phủ ở hẳn", "Giàu sang nhưng thung lũng tắt đèn", { d: 7, bac: 120, danh: -8, nam: 4.5 }, "Phòng khám rộng rãi thênh thang, nhưng ngoài cửa vắng bóng người đi bộ."],
      ] },
    { id: "y21", tang: 1, bg: "mo", anh: "nguoigiumo", tieu: "Chứng mất ngủ kinh niên",
      txt: "Một kẻ sống cạnh nghĩa địa quanh năm đêm thức trắng, mắt thất thần, lòng bàn tay ẩm lạnh, cứ nghe tiếng gió là giật mình.",
      lua: [
        ["Kê trà liên tâm định thần, ngồi nghe ông kể chuyện", "Chữa cả thân lẫn tâm", { d: 13, danh: 12, cuu: 1, bac: 20, nam: 4 }, "Lần đầu tiên sau năm năm, ông lão ngủ một giấc liền tới sáng giữa tiếng chim ngoài hiên."],
        ["Dùng hương an thần và bảo dọn sang gần phố", "Khéo léo, tận gốc", { d: 12, danh: 10, cuu: 1, nam: 4 }, "Mặt ông hồng hào lại chỉ sau hai tháng."],
        ["Cho uống thuốc ngủ liều nặng", "Chữa ngọn không dứt gốc", { d: 6, danh: -5, sai: 1, nam: 4 }, "Hôm sau ông dậy nặng đầu và còn sợ hơn trước."],
      ] },
    { id: "y22", tang: 1, bg: "pho", anh: "caibang", tieu: "Thầy lang đối thủ gạ đấu",
      txt: "Một đại phu tự xưng 'đệ nhất phương nam' kéo bàn tới trước cổng chợ, thách ngươi cùng đoán bệnh một người khách bị sưng khớp kéo dài.",
      lua: [
        ["Chẩn kỹ hàn thấp, dùng gừng gió cứu dứt", "Thắng bằng thực lực lặng lẽ", { d: 14, danh: 14, cuu: 2, bac: 50, nam: 4 }, "Đối thủ nhìn chằm chằm thang thuốc nóng rồi tự động gập ô cúi chào."],
        ["Từ chối thi thố, chỉ khuyên khách chữa chỗ yên", "Giữ đức khiêm nhường", { d: 11, danh: 10, cuu: 1, nam: 4 }, "Người khách bỏ đi khỏi đám đông ồn ào và gõ cửa y quán ngươi ngay tối ấy."],
        ["Vội bốc thuốc mạnh cho thắng nhanh", "Gây hại, mất uy", { d: 5, danh: -10, sai: 1, nam: 4 }, "Bệnh nhân chóng mặt ngay giữa sân chợ."],
      ] },
    { id: "y23", tang: 1, bg: "thanh", anh: "satthu", tieu: "Sát thủ trọng thương giữa đêm",
      txt: "Gã áo đen rách nát ngã trước bậc thềm, ngực trúng độc châm mờ xanh. Hắn thì thào: 'Cứu ta, mai ta đi ngay.'",
      lua: [
        ["Rút châm giải độc, sáng ra báo cho hắn đừng quay lại", "Giữ trọn y đức không chọn mặt", { d: 12, danh: 9, cuu: 1, bac: 55, nam: 4 }, "Sáng sau chỉ còn túi bạc sạch và lời hẹn: 'Cả đời này nhà này ta không bén mảng.'"],
        ["Cầm máu rồi gọi nha môn giải quyết", "Công minh giữ an toàn", { d: 11, danh: 8, bac: 35, nam: 4 }, "Quan huyện khen ngươi tỉnh táo giữa đêm khuya."],
        ["Đuổi thẳng vào bụi tối", "Tránh hoạ, nặng lòng", { d: 6, danh: -5, nam: 4 }, "Đêm đó tiếng gió rít nghe rất dài."],
      ] },
    { id: "y24", tang: 1, bg: "nhacu", anh: "duocsu", tieu: "Sáng chế bài thuốc mang tên mình",
      txt: "Trải qua mấy chục mùa mưa nắng ghi chép, ngươi phát hiện cách phối cam thảo, liên tâm và gừng gió nướng theo tỉ lệ riêng trị được cả độc đan lẫn hàn tà.",
      lua: [
        ["Viết rõ công thức, khắc tên mình làm tên phương", "Để lại bài thuốc truyền đời", { d: 16, danh: 15, cuu: 2, dauVet: 1, nam: 4.5 }, "Cuốn sổ mở ra dưới ánh đèn dầu vàng ấm. Tên ngươi từ nay đi liền với phương thuốc cứu người."],
        ["Thử kỹ thêm năm ca nữa rồi mới ghi", "Cẩn trọng tuyệt đối", { d: 14, danh: 12, cuu: 3, dauVet: 1, nam: 4.5 }, "Cả năm ca đều hồi phục nhanh hơn hẳn lệ thường."],
        ["Giữ làm bí phương không cho ai xem", "An toàn mà khó lưu truyền", { d: 8, bac: 65, danh: 4, nam: 4 }, "Phương thuốc ấy nằm sâu trong ngăn tủ khoá kín."],
      ] },

    /* --- Tầng 2: Cuối đời (12 cảnh) --- */
    { id: "y25", tang: 2, bg: "nhacu", anh: "ngugia", tieu: "Thung lũng của những ngọn đèn",
      txt: "Gió thu lạnh trở về, cả thung lũng có người đồn ngươi ốm. Khi mở cửa lúc nửa đêm, ngươi sững sờ thấy hàng trăm ngọn đèn lồng dọc các lối đồi đang chậm rãi đi tới trước sân.",
      lua: [
        ["Mời mọi người vào uống chén nước ấm", "Trái tim của thần y không linh căn", { d: 18, danh: 16, cuu: 4, dauVet: 1, nam: 4.5 }, "Không ai mang bạc hay lễ lớn, chỉ từng người đến kể lại đêm năm xưa mình đã sống nhờ một chén thuốc."],
        ["Cười bảo 'ta vẫn khoẻ, mai ai đau cứ tới'", "Bình dị giữa ánh sáng ấm", { d: 15, danh: 13, cuu: 3, tho: 2, nam: 4.5 }, "Tiếng cười rộn cả triền núi, ấm hơn bất kỳ lò luyện đan nào."],
        ["Tắt bớt đèn dặn mọi người về nghỉ kẻo lạnh", "Chu đáo tới giây phút cuối", { d: 14, danh: 12, cuu: 2, nam: 4.5 }, "Từng ngọn đèn chậm rãi quay về nhà, như những vì sao biết đường."],
      ] },
    { id: "y26", tang: 2, bg: "vankiem", anh: "kiemgia", tieu: "Tông môn cầu một phương thuốc", tuSi: 1,
      txt: "Đệ tử một đại tông môn mang theo thư mời, nói nửa nội môn trúng hàn độc trong bí cảnh. Họ hỏi giá phương thuốc mang tên ngươi.",
      lua: [
        ["Trao hẳn công thức miễn phí cho cả thiên hạ", "Y đạo vượt lên ranh giới tiên phàm", { d: 18, danh: 16, cuu: 6, dauVet: 1, nam: 4.5 }, "Sứ giả tiên môn sững sờ quỳ xuống vái ba lạy. Ba ngày sau, phương thuốc mang tên ngươi được chép tại bảy đại tông."],
        ["Chỉ đổi lấy nguồn dược liệu giúp dân nghèo", "Khôn ngoan và nhân hậu", { d: 15, danh: 14, thuocThem: ["lientam", 3], bac: 80, nam: 4.5 }, "Họ gửi về ba xe dược liệu tươi đủ dùng suốt hai mươi năm."],
        ["Bán giá cao rồi tự mở thêm ba y quán", "Gây dựng mạng lưới lớn", { d: 13, bac: 160, danh: 9, cuu: 3, nam: 4.5 }, "Ba mái nhà nhỏ mới sáng đèn ở ba ngã đồi xa."],
      ] },
    { id: "y27", tang: 2, bg: "tanglam", anh: "duocsu", tieu: "Bảy học trò tốt nghiệp",
      txt: "Bảy người học việc ngươi dạy dỗ suốt mười mấy năm nay đã đứng vững. Họ hỏi nên đặt tên nhà thuốc ở quê mới là gì.",
      lua: [
        ["Để họ tự đặt, chỉ dặn đừng bán thuốc quá hạn", "Truyền y đức thay vì danh hão", { d: 15, danh: 14, cuu: 3, nam: 4.5 }, "Cả bảy người rời thung lũng, mỗi người thắp lên một ngọn đèn ở một góc núi khác."],
        ["Cho khắc chung dòng 'Tâm Y Đường'", "Nối liền cả một dòng thầy thuốc", { d: 15, danh: 13, cuu: 3, dauVet: 1, nam: 4.5 }, "Biển gỗ giản dị từ đó xuất hiện ở khắp bảy huyện xa."],
        ["Giữ lại một người phụ ngươi dưỡng già", "Ấm áp chặng cuối đời", { d: 12, danh: 10, tho: 2, nam: 4 }, "Người ở lại lặng lẽ băm thuốc dưới hiên mỗi sáng nắng."],
      ] },
    { id: "y28", tang: 2, bg: "lang", anh: "dosi", tieu: "Lão đan sư tới học nghề", tuSi: 1,
      txt: "Một lão đan sư tóc bạc tìm tới căn nhà nhỏ, không phải để xin thuốc, mà xin ngồi chép lại cách ngươi nhận biết rễ thuốc cũ qua màu lá.",
      lua: [
        ["Pha trà ngồi giảng hết cả buổi chiều", "Tiên nhân cũng cúi đầu học phàm y", { d: 15, danh: 15, cuu: 2, nam: 4 }, "Lão ghi kín mười trang giấy, cảm khái: 'Tu trăm năm lại quên mất mùi cỏ tươi.'"],
        ["Trao hẳn cuốn sổ ghi hạn thuốc", "Sẵn lòng sẻ chia", { d: 14, danh: 13, dauVet: 1, nam: 4 }, "Cuốn sổ nhỏ được lưu giữ tận Tàng Kinh Các của Đan Hà Cốc."],
        ["Chỉ giảng vài điểm chính cho khỏi lộ hết", "Cẩn trọng vừa đủ", { d: 10, danh: 7, bac: 40, nam: 4 }, "Lão vẫn gật gù bái tạ trước lúc ngự hạc rời đi."],
      ] },
    { id: "y29", tang: 2, bg: "nhacu", anh: "hoathuong", tieu: "Vườn thuốc cuối thung lũng",
      txt: "Sau bao năm gom góp, ngươi có một mảnh đồi nhỏ phía sau nhà trồng đủ gừng gió, kim ngân, cam thảo và hồ sen liên tâm.",
      lua: [
        ["Mở cổng cho bất kỳ ai cần hái tự chữa", "Lòng rộng như núi", { d: 16, danh: 15, cuu: 4, dauVet: 1, nam: 4.5 }, "Lạ thay, chẳng ai nhổ quá một bó. Ai lấy xong cũng tự động tưới lại vài gàu nước."],
        ["Giao dân làng cùng chăm và giữ hạt giống", "Gieo nguồn sống dài lâu", { d: 14, danh: 12, cuu: 3, thuocThem: ["kimngan", 2], nam: 4 }, "Mùa hoa nở trắng cả triền đồi."],
        ["Rào lại cất kỹ để dùng riêng cho y quán", "Đủ thuốc sạch quanh năm", { d: 11, danh: 8, thuocThem: ["huyetsam", 2], nam: 4 }, "Tủ thuốc trong nhà luôn đầy ắp hương thơm."],
      ] },
    { id: "y30", tang: 2, bg: "pho", anh: "thuongnhan", tieu: "Lời trả nợ ba mươi năm",
      txt: "Một phú thương giàu có quỳ xuống trước bàn thuốc, nói ba mươi năm trước ngươi từng chữa cho ông mà không lấy tiền.",
      lua: [
        ["Xin ông góp bạc mở kho thuốc miễn phí cho người nghèo", "Chuyển ân tình thành nghìn mạng sống", { d: 16, danh: 15, cuu: 5, bac: 30, dauVet: 1, nam: 4.5 }, "Kho thuốc ấy mở suốt mùa đông suốt bốn mươi năm không bao giờ tắt bếp."],
        ["Chỉ nhận một rổ trái cây mừng thọ", "Trong trẻo trọn đời", { d: 14, danh: 13, cuu: 2, nam: 4 }, "Ông lão vừa cười vừa lau mắt đặt rổ cam lên bệ gỗ."],
        ["Nhận tiền sửa lại mái ngói y quán", "Thiết thực cho bệnh nhân", { d: 13, danh: 10, bac: 90, nam: 4 }, "Mái mới không còn dột khi mưa giông kéo qua thung lũng."],
      ] },
    { id: "y31", tang: 2, bg: "tra", anh: "kiemnu", tieu: "Chén trà thảo mộc", tuSi: 1,
      txt: "Vị nữ tu năm xưa ngươi cứu khỏi tẩu hỏa nay ghé lại thăm, ngồi lặng lẽ nhấp chén trà hoa cúc trên hiên.",
      lua: [
        ["Hỏi chuyện giang hồ, gửi gắm bài thuốc", "Duyên lành nối tiên và phàm", { d: 14, danh: 12, tho: 2, dauVet: 1, nam: 4 }, "Nàng hứa đời sau còn qua thung lũng sẽ mang nước mưa đầu mùa tới thăm."],
        ["Từ chối tiên đan, nói 'sống đủ là vui'", "Điềm đạm trọn kiếp", { d: 15, danh: 14, cuu: 2, nam: 4 }, "Nàng khẽ mỉm cười, trước lúc bay đi gieo lại một nắm hạt hoa quanh hàng rào."],
        ["Nhận một ít linh khí dưỡng lại đôi tay già", "Giữ sức cứu thêm người", { d: 14, tho: 3, cuu: 3, danh: 10, nam: 4 }, "Đôi tay run rẩy lại chắc chắn như thời trung niên."],
      ] },
    { id: "y32", tang: 2, bg: "nhacu", anh: "sosach", tieu: "Đánh dấu từng lọ thuốc cuối cùng",
      txt: "Tuổi cao mắt mờ, ngươi vẫn ngồi cặm cụi dán lại nhãn từng hũ thuốc: ngày hái, ngày hết hạn, chứng nào dùng được.",
      lua: [
        ["Dán rõ cả cảnh báo những lỗi từng gặp", "Chu đáo tới người chưa từng gặp mặt", { d: 15, danh: 14, dauVet: 1, nam: 4 }, "Hàng trăm lọ sành xếp ngay ngắn như đoàn quân im lặng bảo vệ thung lũng."],
        ["Đọc cho học trò viết thay từng dòng", "Nhẹ mắt mà trọn việc", { d: 13, danh: 10, nam: 4 }, "Tiếng bút sột soạt hoà cùng tiếng dế ngoài hiên."],
        ["Loại bỏ sạch toàn bộ hũ đã quá mùa", "Sạch tủ thuốc để bàn giao", { d: 12, danh: 11, bac: -10, nam: 4 }, "Không để lại một lọ thuốc hỏng nào cho người đời sau."],
      ] },
    { id: "y33", tang: 2, bg: "lang", anh: "tuongquan", tieu: "Binh sĩ qua thung lũng",
      txt: "Một toán lính mệt mỏi trở về sau trận chiến biên ải, nhiều người sốt rét và rách chân. Cả toán đứng lặng bên suối không dám làm ồn.",
      lua: [
        ["Mở cổng y quán nấu cháo thuốc cả đêm", "Cứu người bất kể xuất thân", { d: 15, danh: 14, cuu: 4, bac: -20, nam: 4 }, "Sáng sau toán lính đứng nghiêm chào rồi đi, không hái một lá rau nào trong vườn."],
        ["Chia thuốc gọn gói để họ mang về trại", "Thực tế, đủ cứu cả đội", { d: 13, danh: 11, cuu: 3, nam: 4 }, "Họ cảm ơn bằng hai bao muối biển trắng tinh."],
        ["Mời quan huyện tới phối hợp chữa trị", "Đúng trật tự, giữ sức", { d: 11, danh: 9, cuu: 2, nam: 4 }, "Mọi người đều được băng bó tươm tất trước khi trời sẩm tối."],
      ] },
    { id: "y34", tang: 2, bg: "nhacu", anh: "caibang", tieu: "Người bệnh già cuối cùng của mùa đông",
      txt: "Tuyết rơi kín bậc thềm, một lão ăn mày run rẩy gõ cửa. Cả nhà thuốc chỉ còn đúng một gói cam thảo và gừng gió cuối cùng còn hạn.",
      lua: [
        ["Sắc trọn gói cuối cùng cho lão uống", "Chân tâm không phân sang hèn", { d: 15, danh: 15, cuu: 2, nam: 4 }, "Nồi thuốc sôi ấm cả gian nhà. Tuyết ngoài kia ngừng rơi lúc gần sáng."],
        ["Chia nửa giữ ấm, nửa để nấu cháo nóng", "Khéo léo cho cả hai", { d: 13, danh: 11, cuu: 1, nam: 4 }, "Cả thầy lẫn khách cùng ngồi bên bếp lửa tới bình minh."],
        ["Gọi người nhà hàng xóm mang thêm gừng tới", "Cả xóm cùng góp tay", { d: 14, danh: 13, cuu: 2, nam: 4 }, "Chẳng mấy chốc năm người đã ôm từng bó củi gõ cửa."],
      ] },
    { id: "y35", tang: 2, bg: "tra", anh: "quytoc", tieu: "Lời dặn trước khi buông châm",
      txt: "Cây châm bạc cũ đã hơi cong mũi. Ngươi đặt nó xuống đĩa sành, nhìn ánh nắng cuối mùa xuyên qua giàn thuốc khô.",
      lua: [
        ["Ghi lại một câu: 'Đoán đúng trước khi kê thuốc'", "Tâm đắc cả đời thần y", { d: 14, danh: 12, dauVet: 1, nam: 4 }, "Câu chữ mộc mạc mà ai cầm chén thuốc cũng phải nhớ."],
        ["Ghi câu: 'Giữ sạch tủ thuốc như giữ lòng mình'", "Khắc sâu vào cửa y quán", { d: 14, danh: 13, dauVet: 1, nam: 4 }, "Mỗi lần mở tủ, học trò đều kiểm từng lọ thuốc còn hạn."],
        ["Đóng nắp hộp gỗ không nói thêm gì", "Nhẹ nhõm ra đi", { d: 11, danh: 9, nam: 4 }, "Làn hương thảo dược vương mãi trên đầu ngón tay."],
      ] },
    { id: "y36", tang: 2, bg: "nhacu", anh: "duocsu", tieu: "Ngọn đèn còn sáng giữa thung lũng",
      txt: "Cửa y quán vẫn mở, ngọn đèn dầu vàng rực trên bàn. Dưới chân đồi, gió đêm mang mùi gừng khô và lá bạc hà bay rất xa.",
      lua: [
        ["Để lại ngọn đèn cho người học trò trực đêm", "Thần y không linh căn trọn đời", { d: 18, danh: 15, cuu: 2, dauVet: 1, nam: 5 }, "Từ bốn ngả đồi, những ánh đèn nhỏ lặng lẽ nhấp nháy đáp lời, như cả thung lũng cùng nói tiếng cảm ơn."],
        ["Kiểm lại một lượt các lọ thuốc còn hạn", "Chu toàn tới hơi thở cuối", { d: 16, danh: 13, dauVet: 1, nam: 5 }, "Lọ nào cũng ngay ngắn, sạch sẽ và còn thơm nguyên vị cỏ trời."],
        ["Ngồi xuống ghế gỗ ngắm ánh trăng qua hiên", "Thanh thản như cơn gió sớm", { d: 15, danh: 12, nam: 5 }, "Cả một đời chẳng chạm nổi vào linh khí, mà ngươi vẫn giữ hàng trăm sinh mạng ở lại bên nhau."],
      ] },
  ];

  const KHO_CANH = { quan: CANH_QUAN, thuong: CANH_THUONG, y: CANH_Y };
  const MAP_CANH = {};
  for (const d of Object.keys(KHO_CANH)) {
    for (const c of KHO_CANH[d]) {
      MAP_CANH[c.id] = c;
    }
  }
  H.KHO_CANH = KHO_CANH;

  /* ---------- dữ liệu dấu vết qua nhiều kiếp (S.W.pn) ---------- */
  const wPn = (H.wPn = () => {
    const s = S();
    if (!s || !s.W) return { ket: {}, huyen: [], hoi: [], thuoc: [], daGapCu: { quan: [], thuong: [], y: [] } };
    if (!s.W.pn || typeof s.W.pn !== "object") {
      s.W.pn = { ket: {}, huyen: [], hoi: [], thuoc: [], daGapCu: { quan: [], thuong: [], y: [] } };
    }
    const w = s.W.pn;
    if (!w.ket || typeof w.ket !== "object") w.ket = {};
    if (!Array.isArray(w.huyen)) w.huyen = [];
    if (!Array.isArray(w.hoi)) w.hoi = [];
    if (!Array.isArray(w.thuoc)) w.thuoc = [];
    if (!w.daGapCu || typeof w.daGapCu !== "object") w.daGapCu = { quan: [], thuong: [], y: [] };
    for (const k of ["quan", "thuong", "y"]) {
      if (!Array.isArray(w.daGapCu[k])) w.daGapCu[k] = [];
    }
    return w;
  });

  const coDauVet = (H.coDauVet = () => {
    const w = wPn();
    return w.huyen.length + w.hoi.length + w.thuoc.length > 0;
  });

  /* ---------- kiểm tra & khởi tạo đường phàm nhân ---------- */
  H.laTap = () => {
    const l = L();
    return !!(l && (l.lc === "tap" || l.lc === "phe"));
  };
  const pnLa = (H.la = () => {
    const l = L();
    return !!(l && l.pn && typeof l.pn === "object" && DUONG[l.pn.d]);
  });
  H.coTheVao = () => {
    const l = L();
    return !!(l && !l.lyDo && !pnLa());
  };

  const tinhBac = (p) => {
    const d = DUONG[p.d];
    let b = 0;
    for (let i = 0; i < d.moc.length; i++) {
      if (p.bacDiem >= d.moc[i]) b = i;
    }
    return b;
  };
  const tenBac = (p) => DUONG[p.d].bac[kep(p.bac || 0, 0, 4)];
  H.tenBac = (p) => tenBac(p || (L() && L().pn));

  function taoGiaTuyen(tuyenId) {
    const ty = TUYEN[tuyenId] || TUYEN.nam;
    const g = {};
    for (const k of HANG_KEYS) {
      const bien = 0.8 + rnd() * 0.44;
      g[k] = Math.max(8, Math.round(HANG[k].goc * (ty.hs[k] || 1) * bien));
    }
    return g;
  }

  function tongKho(p) {
    if (!p || !p.thuong || !p.thuong.hang) return 0;
    return Object.values(p.thuong.hang).reduce((a, b) => a + (+b || 0), 0);
  }

  function themThuoc(p, loai, sl) {
    if (!p || !p.y || !THUOC[loai] || sl <= 0) return;
    p.y.lo.push({ loai, n: sl, het: p.luot + THUOC[loai].han });
  }

  function donThuocHetHan(p) {
    if (!p || !p.y) return 0;
    let hong = 0;
    p.y.lo = (p.y.lo || []).filter((x) => {
      if (!x || x.n <= 0) return false;
      if (x.het <= p.luot) {
        hong += x.n;
        return false;
      }
      return true;
    });
    return hong;
  }

  function dungMotThuoc(p, loai) {
    if (!p || !p.y) return { ok: false, hetHan: false };
    /* ưu tiên lô còn hạn sắp hết trước */
    const ung = (p.y.lo || []).filter((x) => x && x.loai === loai && x.n > 0).sort((a, b) => a.het - b.het);
    const conHan = ung.find((x) => x.het > p.luot);
    if (conHan) {
      conHan.n--;
      p.y.lo = p.y.lo.filter((x) => x.n > 0);
      return { ok: true, hetHan: false };
    }
    if (ung.length) {
      ung[0].n--;
      p.y.lo = p.y.lo.filter((x) => x.n > 0);
      return { ok: false, hetHan: true };
    }
    return { ok: false, hetHan: false };
  }

  function demThuocCon(p, loai) {
    if (!p || !p.y) return 0;
    return (p.y.lo || []).filter((x) => x && x.loai === loai && x.n > 0 && x.het > p.luot).reduce((a, b) => a + b.n, 0);
  }

  function tenGoc(l) {
    const raw = (l && (l.ten || l.dao)) || "Vô Danh";
    return String(raw).trim();
  }
  function taoTenHieu(l, duong) {
    const t = tenGoc(l);
    if (duong === "quan") return "Huyện " + t;
    if (duong === "thuong") return "Thương hội " + t;
    return "Phương thuốc " + t;
  }

  /* ---------- vào đường phàm nhân ---------- */
  H.moChon = function () {
    const l = L();
    if (!l || l.lyDo) return null;
    S().canh = {
      k: "pn_chon",
      pn: 1,
      boTu: !H.laTap(),
      rCu: l.r || 0,
    };
    return S().canh;
  };

  H.vao = function (duong) {
    const l = L();
    if (!l || !DUONG[duong] || l.lyDo) return null;
    const boTu = !H.laTap() || (l.r || 0) > 0 || !!l.tong;
    const tuoiBat = Math.max(18, Math.round(l.tuoi || 18));
    /* thọ nguyên người thường ngắn: khoảng 68–76 tuổi */
    const hanNam = Math.max(tuoiBat + 28, Math.min(82, tuoiBat + (duong === "y" ? 54 : 50) + ri(-2, 3)));
    const p = {
      d: duong,
      bat: tuoiBat,
      hanNam,
      thoThem: 0,
      boTu,
      rCu: l.r || 0,
      bac: 0,
      bacDiem: 0,
      luot: 0,
      daGap: [],
      daGapTuSi: 0,
      tenHieu: taoTenHieu(l, duong),
      soSu: [],
      dauVet: 0,
      daGhi: 0,
      ket: null,
      quan: { dan: 62, cong: 55, bac: 60, an: 0, anDung: 0, anSai: 0, tongChe: 0 },
      thuong: { bac: 130, uy: 48, hang: {}, maxKho: 6, tuyen: "nam", gia: taoGiaTuyen("nam"), von: {}, chuyen: 0, chuyenChien: 0 },
      y: { bac: 75, danh: 52, cuu: 0, sai: 0, lo: [], benhChinh: "Hàn tà nhập phế" },
    };
    if (duong === "y") {
      themThuoc(p, "gung", 2);
      themThuoc(p, "bacha", 2);
      themThuoc(p, "camthao", 2);
      themThuoc(p, "kimngan", 1);
      themThuoc(p, "lientam", 1);
    }
    l.pn = p;
    l.tong = null;
    l.run = null;
    S().hang = [];
    if (boTu) {
      if (l.r > 0) l.r = 0;
      l.t = 0;
      l.xp = 0;
    }
    const dongGhi = boTu
      ? "Tự bỏ con đường tu tiên, cởi đạo bào bước vào hồng trần theo đường " + DUONG[duong].ten.toLowerCase() + "."
      : "Biết tư chất không hợp tiên môn, rẽ sang đường " + DUONG[duong].ten.toLowerCase() + ".";
    if (G.ghi) G.ghi(dongGhi);
    p.soSu.push([Math.round(l.tuoi), dongGhi]);
    S().canh = { k: "pn", pn: 1 };
    return S().canh;
  };

  H.ve = function () {
    const l = L();
    if (!pnLa()) return null;
    if (l.lyDo) return H.ket();
    S().canh = { k: "pn", pn: 1 };
    return S().canh;
  };

  /* ---------- rút cảnh tiếp theo (chống trùng 2 đời liền) ---------- */
  function tangTheoTuoi(p, l) {
    const t = kep(((l.tuoi || p.bat) - p.bat) / Math.max(1, p.hanNam + (p.thoThem || 0) - p.bat), 0, 1);
    return t < 0.34 ? 0 : t < 0.68 ? 1 : 2;
  }

  function chonCanhMoi(p, l) {
    const pool = KHO_CANH[p.d];
    const w = wPn();
    const cu = w.daGapCu[p.d] || [];
    const tang = tangTheoTuoi(p, l);
    const chuaTrongDoi = (a) => a.filter((c) => !p.daGap.includes(c.id));
    const khongTrungCu = (a) => a.filter((c) => !cu.includes(c.id));

    /* ưu tiên: đúng tầng + chưa gặp đời này + chưa gặp đời trước */
    let cands = khongTrungCu(chuaTrongDoi(pool.filter((c) => c.tang === tang)));
    if (!cands.length) cands = khongTrungCu(chuaTrongDoi(pool));
    if (!cands.length) cands = chuaTrongDoi(pool.filter((c) => c.tang === tang));
    if (!cands.length) cands = chuaTrongDoi(pool);
    if (!cands.length) cands = khongTrungCu(pool);
    if (!cands.length) cands = pool;
    return pick(cands);
  }

  function taoGoiYTuDauVet(duong) {
    const w = wPn();
    if (duong === "quan" && w.huyen.length) {
      const cu = w.huyen[w.huyen.length - 1];
      return "Trước cổng nha môn còn tấm bia mờ khắc tên " + cu.tenHuyen + " của đời trước.";
    }
    if (duong === "thuong" && w.hoi.length) {
      const cu = w.hoi[w.hoi.length - 1];
      return "Ngoài bến vẫn còn một con thuyền cũ kéo lá cờ cam mang tên " + cu.tenHoi + ".";
    }
    if (duong === "y" && w.thuoc.length) {
      const cu = w.thuoc[w.thuoc.length - 1];
      return "Trong ngăn tủ cũ có tờ giấy vàng ghi " + cu.tenThuoc + " trị " + cu.benh + ".";
    }
    return "";
  }

  H.tiepCanh = function () {
    const l = L();
    if (!pnLa()) return null;
    const p = l.pn;
    if (l.lyDo || l.tuoi >= p.hanNam + (p.thoThem || 0) - 0.5) return H.ket();

    /* kiểm thuốc hết hạn đầu lượt cho thần y */
    let hongTxt = "";
    if (p.d === "y") {
      const h = donThuocHetHan(p);
      if (h > 0) hongTxt = " (" + h + " bó thuốc quá hạn đã ẩm mốc, đành bỏ.)";
    }
    const sc = chonCanhMoi(p, l);
    if (!sc) return H.ket();
    const goiY = p.luot === 0 ? taoGoiYTuDauVet(p.d) : "";
    const txt = sc.txt + (goiY ? " " + goiY : "") + hongTxt;
    const lua = sc.lua.map((x, idx) => [x[0], x[1], "pnChonLua", [sc.id, idx]]);
    S().canh = {
      k: "chon",
      pn: 1,
      pnId: sc.id,
      ten: sc.tieu,
      vi: sc.tuSi ? "Tu sĩ tìm tới" : DUONG[p.d].ngan + " · " + tenBac(p),
      txt,
      bg: sc.bg || DUONG[p.d].bg,
      anh: sc.anh || undefined,
      lua,
    };
    return S().canh;
  };

  function apHieuUng(p, l, eff, ch) {
    const e = eff || {};
    const add = (label, tot) => ch.push([label, tot === undefined ? 1 : tot ? 1 : 0]);
    if (e.d) {
      p.bacDiem = Math.max(0, p.bacDiem + e.d);
      const bMoi = tinhBac(p);
      if (bMoi > p.bac) {
        p.bac = bMoi;
        if (p.d === "thuong") p.thuong.maxKho = 6 + p.bac * 3;
        add("Lên bậc: " + tenBac(p), 1);
        p.soSu.push([Math.round(l.tuoi), "Được gọi là " + tenBac(p) + "."]);
      }
    }
    if (p.d === "quan") {
      if (e.bac) { p.quan.bac = Math.max(0, p.quan.bac + e.bac); add("Ngân khố " + (e.bac > 0 ? "+" : "−") + so(Math.abs(e.bac)), e.bac > 0); }
      if (e.dan) { p.quan.dan = kep(p.quan.dan + e.dan, 0, 100); add("Lòng dân " + (e.dan > 0 ? "+" : "−") + Math.abs(e.dan), e.dan > 0); }
      if (e.cong) { p.quan.cong = kep(p.quan.cong + e.cong, 0, 100); add("Công tâm " + (e.cong > 0 ? "+" : "−") + Math.abs(e.cong), e.cong > 0); }
      if (e.anDung) { p.quan.an++; p.quan.anDung++; add("Phá thêm 1 vụ án sáng tỏ", 1); }
      if (e.anSai) { p.quan.an++; p.quan.anSai++; add("Để lọt một vụ án", 0); }
      if (e.tongChe) { p.quan.tongChe++; add("Ghi ân với tu sĩ", 1); }
    } else if (p.d === "thuong") {
      if (e.bac) { p.thuong.bac = Math.max(0, p.thuong.bac + e.bac); add("Bạc " + (e.bac > 0 ? "+" : "−") + so(Math.abs(e.bac)), e.bac > 0); }
      if (e.uy) { p.thuong.uy = kep(p.thuong.uy + e.uy, 0, 100); add("Uy tín " + (e.uy > 0 ? "+" : "−") + Math.abs(e.uy), e.uy > 0); }
      if (e.chuyenChien) { p.thuong.chuyenChien++; p.thuong.chuyen++; add("Chuyến hàng định chiến cuộc", 1); }
      if (e.hangThem) {
        const [mh, sl] = e.hangThem;
        p.thuong.hang[mh] = (p.thuong.hang[mh] || 0) + sl;
        add("Thêm " + sl + " kiện " + HANG[mh].ten, 1);
      }
    } else if (p.d === "y") {
      if (e.bac) { p.y.bac = Math.max(0, p.y.bac + e.bac); add("Bạc " + (e.bac > 0 ? "+" : "−") + so(Math.abs(e.bac)), e.bac > 0); }
      if (e.danh) { p.y.danh = kep(p.y.danh + e.danh, 0, 100); add("Danh tiếng " + (e.danh > 0 ? "+" : "−") + Math.abs(e.danh), e.danh > 0); }
      if (e.cuu) { p.y.cuu += e.cuu; add("Cứu thêm " + e.cuu + " người", 1); }
      if (e.sai) { p.y.sai += e.sai; add("Bốc lệch đơn", 0); }
      if (e.thuocThem) {
        const [mt, sl] = e.thuocThem;
        themThuoc(p, mt, sl);
        add("Thêm " + sl + " bó " + THUOC[mt].ten + " tươi", 1);
      }
    }
    if (e.tho) {
      p.thoThem = (p.thoThem || 0) + e.tho;
      add("Sống khoẻ thêm " + e.tho + " năm", 1);
    }
    if (e.dauVet) p.dauVet = 1;
    const nam = e.nam || 4;
    l.tuoi = Math.round((l.tuoi + nam) * 10) / 10;
    p.luot++;
    if (p.d === "thuong") p.thuong.gia = taoGiaTuyen(p.thuong.tuyen);
  }

  H.chonLua = function (idCanh, idx) {
    const l = L();
    if (!pnLa()) return null;
    const p = l.pn;
    const sc = MAP_CANH[idCanh];
    if (!sc || !sc.lua || !sc.lua[idx]) return null;
    const lua = sc.lua[idx];
    if (!p.daGap.includes(sc.id)) p.daGap.push(sc.id);
    if (sc.tuSi) p.daGapTuSi++;
    const ch = [];
    apHieuUng(p, l, lua[2], ch);
    p.soSu.push([Math.round(l.tuoi), sc.tieu + ": " + lua[0]]);
    if (p.soSu.length > 24) p.soSu.shift();

    const het = l.tuoi >= p.hanNam + (p.thoThem || 0);
    if (het) {
      H.ket();
      S().canh = {
        k: "kq",
        pn: 1,
        ten: sc.tieu,
        vi: "Năm cuối đời · " + Math.round(l.tuoi) + " tuổi",
        txt: lua[3] + " Ngọn đèn dầu trong lòng ngực đã cháy tới giọt cuối cùng.",
        bg: sc.bg || DUONG[p.d].bg,
        anh: sc.anh || undefined,
        ch,
      };
      /* gắn cảnh het ngay sau khi người chơi đọc xong dòng kết quả */
      const cHet = taoCanhHet();
      S().hang.unshift(cHet);
      return S().canh;
    }
    S().canh = {
      k: "kq",
      pn: 1,
      ten: sc.tieu,
      vi: DUONG[p.d].ngan + " · " + tenBac(p),
      txt: lua[3],
      bg: sc.bg || DUONG[p.d].bg,
      anh: sc.anh || undefined,
      ch,
    };
    return S().canh;
  };

  /* ---------- tay nghề 1: Làm quan — mở phiên xử án trực tiếp ---------- */
  const VU_AN = [
    {
      tieu: "Vụ chia ruộng bãi bồi",
      txt: "Anh cả bảo mảnh bãi do mình đắp đê nên hưởng trọn. Em út chìa giấy đóng thuế chung mười năm qua, nói cùng gánh bão lũ.",
      lua: [
        ["Xử chia theo công đắp đê và thuế", "Công minh, cả hai phục", { d: 5, cong: 7, dan: 6, anDung: 1, nam: 1.5 }, "Cọc tre chia rạch ròi theo sổ thuế. Hai anh em gật đầu cúi lạy rời công đường."],
        ["Xử hết cho anh cả cho xong", "Sai bằng chứng, lòng dân hụt", { d: 2, cong: -6, dan: -5, anSai: 1, nam: 1.5 }, "Người em siết chặt mảnh giấy cũ bước đi không ngoái lại."],
      ],
    },
    {
      tieu: "Vụ quán rượu bán thiếu rượu",
      txt: "Khách tố chủ quán pha nước giếng vào hũ rượu. Chủ quán cãi do người giao hàng lừa, nhưng chính người gác kho thấy chủ quán ra giếng lúc nửa đêm.",
      lua: [
        ["Phạt chủ quán, niêm phong rượu pha", "Giữ phép chợ sạch", { d: 5, cong: 8, dan: 5, anDung: 1, bac: 20, nam: 1.5 }, "Ba vò rượu loãng bị đổ xuống rãnh. Phố chợ từ nay không ai dám gian."],
        ["Tin lời chủ quán, phạt nhẹ người giao", "Xử vội, oan người nghèo", { d: 2, cong: -5, dan: -6, anSai: 1, nam: 1.5 }, "Gã giao hàng lặng lẽ gánh hai thúng rỗng ra khỏi cổng."],
      ],
    },
    {
      tieu: "Vụ đệ tử tiên môn phóng kiếm lệch",
      txt: "Một đệ tử luyện khí làm cháy sào rơm của xóm tây. Hắn bảo 'rơm rẻ bèo', xóm tây đòi phải bồi thường đủ để lợp lại chuồng trâu.",
      lua: [
        ["Bắt đền đủ theo giá lợp chuồng", "Tiên phàm đều theo luật huyện", { d: 6, cong: 8, dan: 8, anDung: 1, tongChe: 1, nam: 1.5 }, "Tên đệ tử đỏ mặt đặt đủ bạc. Sư huynh hắn đi sau chắp tay xin lỗi cả xóm."],
        ["Bỏ tiền kho huyện đền giúp cho êm", "Dân vui, kho vơi", { d: 4, dan: 5, bac: -25, nam: 1.5 }, "Xóm tây có mái rơm mới, nhưng sổ bạc huyện hụt mất một dòng."],
      ],
    },
    {
      tieu: "Vụ mất chiếc vòng bạc",
      txt: "Bà chủ hiệu mất vòng, nghi người làm mới. Nhưng lục hòm người làm không thấy, lại thấy dấu vết trèo cửa ở phía sau sân giáp nhà thằng cháu lười.",
      lua: [
        ["Lần dấu chân sau sân, minh oan người làm", "Phá đúng án, dân nể", { d: 6, cong: 9, dan: 6, anDung: 1, nam: 1.5 }, "Chiếc vòng nằm dưới đống gạch cũ. Bà chủ quỳ xin lỗi người làm giữa công đường."],
        ["Bắt người làm bồi nửa giá vòng", "An ủi nhà giàu, xử oan", { d: 2, cong: -7, dan: -7, anSai: 1, bac: 15, nam: 1.5 }, "Người làm khóc lặng lẽ rời trấn ngay chiều hôm đó."],
      ],
    },
  ];

  H.moAn = function () {
    const l = L();
    if (!pnLa() || l.pn.d !== "quan") return null;
    const i = pIdxVuAn(l.pn);
    const v = VU_AN[i];
    S().canh = {
      k: "chon",
      pn: 1,
      ten: v.tieu,
      vi: "Phiên xử án · Công tâm " + l.pn.quan.cong + "%",
      txt: v.txt,
      bg: "tamphu",
      anh: "sosach",
      lua: v.lua.map((x, j) => [x[0], x[1], "pnXuAn", [i, j]]),
    };
    return S().canh;
  };
  const pIdxVuAn = (p) => Math.floor(rnd() * VU_AN.length);
  H.xuAn = function (i, j) {
    const l = L();
    if (!pnLa() || l.pn.d !== "quan") return null;
    const v = VU_AN[i], lua = v && v.lua[j];
    if (!lua) return null;
    const ch = [];
    apHieuUng(l.pn, l, lua[2], ch);
    if (l.tuoi >= l.pn.hanNam + (l.pn.thoThem || 0)) {
      H.ket();
      S().canh = { k: "kq", pn: 1, ten: v.tieu, txt: lua[3] + " Công đường lặng gió, một đời giữ ấn đã tới lúc nghỉ.", bg: "tamphu", ch };
      S().hang.unshift(taoCanhHet());
      return S().canh;
    }
    S().canh = { k: "kq", pn: 1, ten: v.tieu, vi: "Đã tuyên án", txt: lua[3], bg: "tamphu", ch };
    return S().canh;
  };

  /* ---------- tay nghề 2: Thương nhân — tuyến hàng, đọc giá, trả giá ---------- */
  H.doiTuyen = function (tuyenId) {
    const l = L();
    if (!pnLa() || l.pn.d !== "thuong" || !TUYEN[tuyenId]) return null;
    const p = l.pn, ty = TUYEN[tuyenId];
    if (p.thuong.tuyen === tuyenId) return "Đang ở tuyến này rồi.";
    p.thuong.tuyen = tuyenId;
    p.thuong.gia = taoGiaTuyen(tuyenId);
    p.thuong.chuyen++;
    p.bacDiem += 3;
    const bMoi = tinhBac(p);
    if (bMoi > p.bac) { p.bac = bMoi; p.thuong.maxKho = 6 + p.bac * 3; }
    l.tuoi = Math.round((l.tuoi + 1) * 10) / 10;
    p.luot++;
    let bao = "Tới " + ty.ten + ".";
    if (rnd() * 100 < ty.rui && p.thuong.bac > 25) {
      const mat = Math.min(25, Math.round(p.thuong.bac * 0.08));
      p.thuong.bac -= mat;
      bao += " Dọc đường gặp sương mù và phí qua ải, tốn " + so(mat) + " bạc.";
    }
    if (l.tuoi >= p.hanNam + (p.thoThem || 0)) {
      H.ket();
    }
    return bao;
  };

  H.muaHang = function (ma, epGia) {
    const l = L();
    if (!pnLa() || l.pn.d !== "thuong" || !HANG[ma]) return null;
    const p = l.pn, th = p.thuong;
    if (tongKho(p) >= th.maxKho) return "Kho đã đầy.";
    const gGoc = th.gia[ma] || HANG[ma].goc;
    if (epGia) {
      const tiLe = kep(52 + th.uy * 0.35, 35, 85);
      if (rnd() * 100 >= tiLe) {
        th.gia[ma] = Math.round(gGoc * 1.12);
        th.uy = kep(th.uy - 2, 0, 100);
        return "Chủ hàng nhăn mặt: trả ép quá tay, giá tăng lên " + so(th.gia[ma]) + " bạc.";
      }
      const gMoi = Math.max(5, Math.round(gGoc * 0.85));
      if (th.bac < gMoi) return "Không đủ bạc.";
      th.bac -= gMoi;
      th.hang[ma] = (th.hang[ma] || 0) + 1;
      th.von[ma] = gMoi;
      p.bacDiem += 2;
      return "Trả giá thành công! Mua " + HANG[ma].ten + " giá " + so(gMoi) + " bạc.";
    }
    if (th.bac < gGoc) return "Không đủ bạc.";
    th.bac -= gGoc;
    th.hang[ma] = (th.hang[ma] || 0) + 1;
    th.von[ma] = gGoc;
    p.bacDiem += 1;
    return "Mua 1 kiện " + HANG[ma].ten + " giá " + so(gGoc) + " bạc.";
  };

  H.banHang = function (ma, hetGia) {
    const l = L();
    if (!pnLa() || l.pn.d !== "thuong" || !HANG[ma]) return null;
    const p = l.pn, th = p.thuong;
    if (!(th.hang[ma] > 0)) return "Không có kiện hàng này.";
    const gGoc = th.gia[ma] || HANG[ma].goc;
    let gBan = gGoc;
    if (hetGia) {
      const dat = gGoc >= HANG[ma].goc * 1.05;
      const tiLe = kep((dat ? 62 : 38) + th.uy * 0.25, 25, 88);
      if (rnd() * 100 >= tiLe) {
        th.uy = kep(th.uy - 2, 0, 100);
        return "Khách lắc đầu bỏ qua sạp bên cạnh, chưa bán được.";
      }
      gBan = Math.round(gGoc * 1.22);
    }
    th.hang[ma]--;
    th.bac += gBan;
    const lai = gBan - (th.von[ma] || HANG[ma].goc);
    if (lai > 0) th.uy = kep(th.uy + 1, 0, 100);
    p.bacDiem += lai > 0 ? 3 : 1;
    const bMoi = tinhBac(p);
    if (bMoi > p.bac) { p.bac = bMoi; th.maxKho = 6 + p.bac * 3; }
    return "Bán " + HANG[ma].ten + " thu " + so(gBan) + " bạc" + (lai > 0 ? " (lãi " + so(lai) + ")." : ".");
  };

  /* ---------- tay nghề 3: Thần y — đoán bệnh qua dấu hiệu, thuốc có hạn ---------- */
  H.moKham = function () {
    const l = L();
    if (!pnLa() || l.pn.d !== "y") return null;
    const p = l.pn;
    donThuocHetHan(p);
    const bi = Math.floor(rnd() * BENH.length);
    const b = BENH[bi];
    const txt = "Bệnh nhân ngồi trước bàn đèn dầu.\n• " + b.dau[0] + "\n• " + b.dau[1] + "\n• " + b.dau[2];
    const lua = b.tenDon.map((td, j) => {
      const mt = b.luaThuoc[j];
      const sl = demThuocCon(p, mt);
      return [td, sl > 0 ? "Tủ còn " + sl + " bó " + THUOC[mt].ten + " tươi" : "Hết thuốc tươi (dùng tạm trà thay, giảm hiệu quả)", "pnChonDon", [bi, j]];
    });
    S().canh = {
      k: "chon",
      pn: 1,
      ten: "Bắt mạch kê đơn",
      vi: "Phòng mạch · Danh tiếng " + p.y.danh,
      txt,
      bg: "nhacu",
      anh: "duocsu",
      lua,
    };
    return S().canh;
  };

  H.chonDon = function (bi, j) {
    const l = L();
    if (!pnLa() || l.pn.d !== "y") return null;
    const p = l.pn, b = BENH[bi];
    if (!b || !b.luaThuoc[j]) return null;
    const mt = b.luaThuoc[j];
    const dung = mt === b.dung;
    const lay = dungMotThuoc(p, mt);
    const ch = [];
    let txt = "";
    if (dung && lay.ok) {
      apHieuUng(p, l, { d: 7, danh: 8, cuu: 1, bac: 32, nam: 1.5 }, ch);
      p.y.benhChinh = b.ten;
      txt = "Ngươi bắt đúng chứng " + b.ten + " và bốc đúng " + THUOC[mt].ten + " còn hạn. Qua một đêm, người bệnh khoẻ hẳn, đặt lại bó củi thơm trước hiên.";
    } else if (dung && !lay.ok) {
      apHieuUng(p, l, { d: 4, danh: 3, cuu: 1, bac: 15, nam: 1.5 }, ch);
      txt = "Đúng chứng " + b.ten + ", nhưng tủ thuốc hết " + THUOC[mt].ten + " tươi. Ngươi đành dùng tạm nước sắc phụ, bệnh đỡ chậm hơn nhưng vẫn qua khỏi.";
    } else {
      apHieuUng(p, l, { d: 1, danh: -6, sai: 1, nam: 1.5 }, ch);
      txt = "Bệnh này thật ra là " + b.ten + ", không hợp " + THUOC[mt].ten + ". Người bệnh mệt hơn, ngươi phải thức trắng đêm đổi lại thang thuốc đúng.";
    }
    if (l.tuoi >= p.hanNam + (p.thoThem || 0)) {
      H.ket();
      S().canh = { k: "kq", pn: 1, ten: "Bắt mạch kê đơn", txt: txt + " Đèn dầu trước y quán đã cháy tới bấc.", bg: "nhacu", ch };
      S().hang.unshift(taoCanhHet());
      return S().canh;
    }
    S().canh = { k: "kq", pn: 1, ten: b.ten, vi: dung ? "Chữa trúng bệnh" : "Cần cẩn thận hơn", txt, bg: "nhacu", ch };
    return S().canh;
  };

  H.muaThuoc = function (loai) {
    const l = L();
    if (!pnLa() || l.pn.d !== "y" || !THUOC[loai]) return null;
    const p = l.pn, g = THUOC[loai].gia;
    if (p.y.bac < g) return "Không đủ bạc.";
    p.y.bac -= g;
    themThuoc(p, loai, 2);
    return "Nhập thêm 2 bó " + THUOC[loai].ten + " (hạn " + THUOC[loai].han + " lượt).";
  };

  H.donThuoc = function () {
    const l = L();
    if (!pnLa() || l.pn.d !== "y") return null;
    const n = donThuocHetHan(l.pn);
    return n > 0 ? "Đã bỏ " + n + " bó thuốc quá hạn." : "Mọi lọ thuốc đều còn hạn.";
  };

  /* ---------- kết cục & ghi dấu vết sang kiếp sau ---------- */
  function taoCanhHet() {
    const l = L();
    const c = { k: "het", do: [] };
    if (l && l.tui) {
      c.do = l.tui.filter((m) => m.ph >= 2).sort((a, b) => b.ph - a.ph).slice(0, 6);
    }
    return c;
  }

  function tinhDiemPn(p, l) {
    let diem = 36 + p.bac * 16 + Math.min(24, p.luot * 2) + Math.min(18, p.daGapTuSi * 5);
    if (p.d === "quan") diem += Math.round(p.quan.dan * 0.25 + p.quan.cong * 0.25 + p.quan.anDung * 3 + p.quan.tongChe * 5);
    else if (p.d === "thuong") diem += Math.round(p.thuong.uy * 0.3 + Math.min(40, p.thuong.bac / 20) + p.thuong.chuyenChien * 8);
    else if (p.d === "y") diem += Math.round(p.y.danh * 0.3 + p.y.cuu * 2.5);
    return Math.round(diem);
  }

  function ghiDauVet(p, l) {
    if (p.daGhi) return;
    p.daGhi = 1;
    const w = wPn();
    const ketId = DUONG[p.d].ket;
    const info = KET_PN[ketId];
    w.ket[ketId] = (w.ket[ketId] || 0) + 1;
    w.daGapCu[p.d] = p.daGap.slice(-24);
    const kiepSo = (S().W.kiep ? S().W.kiep.length : 0) + 1;
    const ten = tenGoc(l);
    if (p.d === "quan") {
      w.huyen.push({
        ten,
        tenHuyen: p.tenHieu,
        bac: tenBac(p),
        dan: p.quan.dan,
        anDung: p.quan.anDung,
        tongChe: p.quan.tongChe,
        kiep: kiepSo,
      });
      if (w.huyen.length > 6) w.huyen.shift();
    } else if (p.d === "thuong") {
      w.hoi.push({
        ten,
        tenHoi: p.tenHieu,
        bac: tenBac(p),
        bacTien: p.thuong.bac,
        chuyenChien: p.thuong.chuyenChien,
        kiep: kiepSo,
      });
      if (w.hoi.length > 6) w.hoi.shift();
    } else if (p.d === "y") {
      w.thuoc.push({
        ten,
        tenThuoc: p.tenHieu,
        bac: tenBac(p),
        benh: p.y.benhChinh || "Hàn tà nhập phế",
        cuu: p.y.cuu,
        kiep: kiepSo,
      });
      if (w.thuoc.length > 6) w.thuoc.shift();
    }
    p.ket = {
      id: ketId,
      nen: info.nen,
      bg: info.bg,
      duong: p.d,
      ten: info.ten,
      mo: info.mo,
      chu: info.chu,
      dauVet: p.tenHieu,
      bac: tenBac(p),
    };
  }

  H.ket = function () {
    const l = L();
    if (!pnLa()) return null;
    const p = l.pn;
    ghiDauVet(p, l);
    const info = KET_PN[DUONG[p.d].ket];
    l.ket = info.ten;
    l.lyDo = "hết thọ phàm nhân";
    S().hang = [];
    if (G.khep) G.khep();
    return S().canh;
  };

  /* ---------- kiếp sau gặp lại dấu vết ---------- */
  H.taoCanhDauVet = function () {
    const l = L();
    if (!l || l.pnDaNhacDauVet || !coDauVet()) return null;
    const w = wPn();
    const ds = [];
    if (w.huyen.length) ds.push({ k: "huyen", x: w.huyen[w.huyen.length - 1] });
    if (w.hoi.length) ds.push({ k: "hoi", x: w.hoi[w.hoi.length - 1] });
    if (w.thuoc.length) ds.push({ k: "thuoc", x: w.thuoc[w.thuoc.length - 1] });
    if (!ds.length) return null;
    const chon = pick(ds);
    l.pnDaNhacDauVet = 1;
    if (chon.k === "huyen") {
      const h = chon.x;
      return {
        k: "chon",
        pn: 1,
        ten: h.tenHuyen,
        vi: "Dấu vết kiếp trước",
        bg: "tamphu",
        txt: "Đi ngang một vùng đất yên ả, ngươi thấy tấm biển đá cũ khắc tên \"" + h.tenHuyen + "\". Người giữ miếu kể xưa có vị " + h.bac.toLowerCase() + " không linh căn từng giữ trọn lòng dân" + (h.tongChe ? ", lại còn che chở cả một tông môn qua đêm nạn lớn." : "."),
        lua: [
          ["Thắp một nén nhang trước miếu cũ", "Khí vận +2, danh vọng +3", "pnNhanDauVet", ["huyen", 0]],
          ["Lặng lẽ rời đi", "Khí vận +1", "pnNhanDauVet", ["huyen", 1]],
        ],
      };
    }
    if (chon.k === "hoi") {
      const h = chon.x;
      return {
        k: "chon",
        pn: 1,
        ten: h.tenHoi,
        vi: "Dấu vết kiếp trước",
        bg: "pho",
        txt: "Trên bến sông lúc bình minh, đoàn thuyền chở đầy lương thảo kéo cùng một lá cờ cam mang tên \"" + h.tenHoi + "\". Một kiếm tu đứng xếp hàng sau bà bán rau, không dám chen.",
        lua: [
          ["Ghé mua ít đồ đi đường", "Thêm bạc hoặc linh thạch", "pnNhanDauVet", ["hoi", 0]],
          ["Đứng nhìn lá cờ cam một lát", "Khí vận +2", "pnNhanDauVet", ["hoi", 1]],
        ],
      };
    }
    const h = chon.x;
    return {
      k: "chon",
      pn: 1,
      ten: h.tenThuoc,
      vi: "Dấu vết kiếp trước",
      bg: "nhacu",
      txt: "Trước hiệu thuốc sáng đèn giữa thung lũng, tiểu đồng gói một thang ghi rõ \"" + h.tenThuoc + "\". Lão chưởng quầy bảo phương ấy chuyên trị " + h.benh.toLowerCase() + ", do một vị thần y không linh căn năm xưa lưu lại.",
      lua: [
        ["Xin mua một thang giữ bên mình", "Nhận đan hồi máu hoặc thuốc tươi", "pnNhanDauVet", ["thuoc", 0]],
        ["Đứng chép lại câu dặn trên vách gỗ", "Khí vận +2", "pnNhanDauVet", ["thuoc", 1]],
      ],
    };
  };

  H.nhanDauVet = function (loai, cach) {
    const l = L();
    if (!l) return null;
    if (l.pn) {
      const p = l.pn;
      const ch = [];
      if (loai === "huyen") {
        apHieuUng(p, l, cach === 0 ? { d: 4, dan: 4, cong: 4, nam: 0 } : { d: 2, nam: 0 }, ch);
      } else if (loai === "hoi") {
        apHieuUng(p, l, cach === 0 ? { d: 4, bac: 40, nam: 0 } : { d: 2, uy: 4, nam: 0 }, ch);
      } else {
        apHieuUng(p, l, cach === 0 ? { d: 4, thuocThem: ["camthao", 1], danh: 4, nam: 0 } : { d: 2, danh: 3, nam: 0 }, ch);
      }
      return G.kq("Ngươi thấy tên cũ của một người xa lạ mà quen thuộc đến kỳ. Gió thổi qua hiên nhà nghe ấm áp lạ thường.", ch, { pn: 1, vi: "Dấu vết kiếp trước" });
    }
    const eff = loai === "hoi" && cach === 0 ? "lt+120" : loai === "thuoc" && cach === 0 ? "dan:hoixuan" : cach === 0 ? "van+2 danhvong+3" : "van+1";
    return G.kq("Lòng bỗng khẽ rung như nhớ lại một đời đã qua mà chẳng có lấy một tia linh khí. Dẫu vậy, tên ấy vẫn còn sống giữa nhân gian.", G.ap(eff), { pn: 1, vi: "Dấu vết kiếp trước" });
  };

  /* ---------- gắn hàm vào G để engine / data-a / bot đều gọi được ---------- */
  G.pnLa = pnLa;
  G.pnLaTap = H.laTap;
  G.pnMoChon = H.moChon;
  G.pnVao = H.vao;
  G.pnVe = H.ve;
  G.pnTiep = H.tiepCanh;
  G.pnChonLua = H.chonLua;
  G.pnMoAn = H.moAn;
  G.pnXuAn = H.xuAn;
  G.pnDoiTuyen = H.doiTuyen;
  G.pnMuaHang = H.muaHang;
  G.pnBanHang = H.banHang;
  G.pnMoKham = H.moKham;
  G.pnChonDon = H.chonDon;
  G.pnMuaThuoc = H.muaThuoc;
  G.pnDonThuoc = H.donThuoc;
  G.pnKet = H.ket;
  G.pnNhanDauVet = H.nhanDauVet;

  /* bọc G.thoMax: người thường thọ nguyên ngắn */
  const thoMax0 = G.thoMax;
  G.thoMax = function () {
    const l = L();
    if (l && l.pn && !(G.gm && G.gm("batTu")) && !(G.btv && G.btv("vodich"))) {
      return Math.max(l.pn.bat + 20, l.pn.hanNam + (l.pn.thoThem || 0));
    }
    return thoMax0.apply(this, arguments);
  };

  /* bọc G.nap: bảo đảm bản lưu cũ không lỗi */
  const nap0 = G.nap;
  if (nap0) {
    G.nap = function () {
      const r = nap0.apply(this, arguments);
      try {
        wPn();
      } catch (e) {
        loi(e);
      }
      return r;
    };
  }

  /* bọc G.khep: chốt kết cục phàm nhân, điểm luân hồi & dấu vết */
  const khep0 = G.khep;
  if (khep0) {
    G.khep = function () {
      const l = L();
      if (l && l.pn) {
        ghiDauVet(l.pn, l);
        l.ket = l.pn.ket.ten;
        l.lyDo = l.lyDo || "hết thọ phàm nhân";
      }
      const r = khep0.apply(this, arguments);
      try {
        if (l && l.pn && S().W && S().W.kiep && S().W.kiep.length) {
          const k = S().W.kiep[S().W.kiep.length - 1];
          const diemMoi = tinhDiemPn(l.pn, l);
          const chenh = diemMoi - (k.diem || 0);
          if (chenh > 0) {
            S().W.diem += chenh;
            k.diem = diemMoi;
            l.diem = diemMoi;
          }
          k.ket = l.pn.ket.ten;
          k.ketPn = Object.assign({}, l.pn.ket);
          k.pn = l.pn.d;
          if (l.pn.soSu && l.pn.soSu.length) k.su = l.pn.soSu.slice(-10);
        }
      } catch (e) {
        loi(e);
      }
      return r;
    };
  }

  /* bọc G.tiep: giữ màn phàm nhân + thả 1 cảnh gặp dấu vết kiếp trước */
  const tiep0 = G.tiep;
  G.tiep = function () {
    const l = L();
    if (l && l.pn && !l.lyDo && (!S().hang || !S().hang.length)) {
      if (l.tuoi >= l.pn.hanNam + (l.pn.thoThem || 0)) return H.ket();
      S().canh = { k: "pn", pn: 1 };
      return S().canh;
    }
    const r = tiep0.apply(this, arguments);
    try {
      const l2 = L();
      if (l2 && !l2.lyDo && !l2.pn && !l2.pnDaNhacDauVet && coDauVet() && l2.tgs && S().canh && S().canh.k !== "het") {
        const dv = H.taoCanhDauVet();
        if (dv) S().hang.push(dv);
      }
    } catch (e) {
      loi(e);
    }
    return r;
  };

  /* ---------- giao diện (TKMOD) ---------- */
  (root.TKMOD = root.TKMOD || []).push((U) => {
    const { MAN, TO, HD, esc, nut, nho, nhac, dat, datNen, datHinh, hinhTa, dinh, moTo, dong, luu, ve, veTo, co } = U;

    const nenAnToan = (k, macDinh) => (k && co && co("bg_" + k) ? k : macDinh || "tamphu");

    /* Màn chọn một trong ba đường phàm nhân */
    MAN.pn_chon = function (c) {
      datNen("tamphu");
      hinhTa("lech");
      const laBoTu = c && c.boTu;
      const html =
        dinh(laBoTu ? "Tự bỏ tu hành" : "Đường phàm nhân", laBoTu ? "Cởi đạo bào, bước xuống hồng trần" : "Không cần linh căn, vẫn đổi được thiên hạ") +
        '<div class="khung pn-khung">' +
        '<p class="ke">' +
        (laBoTu
          ? "Ngươi quay nhìn bầu trời rạn nứt lần cuối, rồi phủi bụi trên tay áo. Thế gian dưới núi cũng rộng chẳng kém tiên giới."
          : "Người ta cười kẻ tạp linh căn chậm như rùa. Nhưng chẳng ai bắt ngươi phải leo cùng một ngọn núi với họ.") +
        "</p>" +
        '<div class="luas">' +
        ["quan", "thuong", "y"]
          .map((k) => {
            const d = DUONG[k];
            return (
              '<button class="lua pn-lua pn-lua-' +
              k +
              '" data-a="pnVao|' +
              k +
              '">' +
              esc(d.ten) +
              "<em>" +
              esc(d.mo) +
              "</em></button>"
            );
          })
          .join("") +
        "</div>" +
        '<button class="nut nhat" style="margin-top:10px" data-a="pnHuyChon">Quay lại</button>' +
        "</div>";
      dat(html, "pn_chon");
    };

    /* Màn chính đường phàm nhân (không dùng thanh tu vi!) */
    MAN.pn = function () {
      const l = L();
      if (!pnLa()) {
        S().canh = null;
        return ve();
      }
      const p = l.pn;
      const d = DUONG[p.d];
      datNen(nenAnToan(d.bg, "tamphu"));
      hinhTa("lech");
      const tuoiMax = p.hanNam + (p.thoThem || 0);
      const mocTiep = d.moc[Math.min(4, p.bac + 1)];
      const mocHien = d.moc[p.bac];
      const tiLeBac = p.bac >= 4 ? 1 : kep((p.bacDiem - mocHien) / Math.max(1, mocTiep - mocHien), 0, 1);

      let cs3 = "";
      let nutNghe = "";
      if (p.d === "quan") {
        cs3 =
          "<div><b>" + p.quan.dan + "</b><span>Lòng dân</span></div>" +
          "<div><b>" + p.quan.cong + "</b><span>Công tâm</span></div>" +
          "<div><b>" + so(p.quan.bac) + "</b><span>Ngân khố</span></div>";
        nutNghe = nut("pnMoAn", "Mở phiên xử án", "Phá án, giữ công tâm", { cl: "nut nhat" });
      } else if (p.d === "thuong") {
        cs3 =
          "<div><b>" + so(p.thuong.bac) + "</b><span>Bạc</span></div>" +
          "<div><b>" + p.thuong.uy + "</b><span>Uy tín</span></div>" +
          "<div><b>" + tongKho(p) + "/" + p.thuong.maxKho + "</b><span>Kho hàng</span></div>";
        nutNghe = nut("moTo|pn_cho", "Bến hàng & trả giá", esc(TUYEN[p.thuong.tuyen].ten), { cl: "nut nhat" });
      } else {
        const tongThuoc = (p.y.lo || []).reduce((a, b) => a + (b.het > p.luot ? b.n : 0), 0);
        cs3 =
          "<div><b>" + p.y.danh + "</b><span>Danh tiếng</span></div>" +
          "<div><b>" + so(p.y.bac) + "</b><span>Bạc</span></div>" +
          "<div><b>" + p.y.cuu + "</b><span>Đã cứu</span></div>";
        nutNghe =
          '<div class="hang pn-hang2">' +
          nut("pnMoKham", "Bắt mạch kê đơn", "Đoán bệnh qua dấu hiệu", { cl: "nut nhat" }) +
          nut("moTo|pn_thuoc", "Tủ thuốc (" + tongThuoc + ")", "Xem hạn sử dụng", { cl: "nut nhat" }) +
          "</div>";
      }

      const dauSu = p.soSu.slice(-3).reverse();
      const html =
        dinh(esc(tenGoc(l)), esc(tenBac(p)) + " · " + Math.round(l.tuoi) + "/" + tuoiMax + " tuổi") +
        '<div class="khung pn-khung">' +
        '<div class="pn-bac">' +
        '<div class="pn-bac-dau"><b>' +
        esc(d.ten) +
        " · " +
        esc(tenBac(p)) +
        "</b><span>" +
        (p.bac >= 4 ? "Đỉnh đường" : "Nấc " + (p.bac + 1) + "/5") +
        "</span></div>" +
        '<u class="pn-thanh pn-thanh-' +
        p.d +
        '"><i style="transform:scaleX(' +
        tiLeBac.toFixed(3) +
        ')"></i></u>' +
        '<small>' +
        (p.bac >= 4
          ? "Tên tuổi đã vững vàng: " + esc(p.tenHieu)
          : "Hướng tới: " + esc(d.bac[p.bac + 1])) +
        "</small>" +
        "</div>" +
        '<div class="cs3 pn-cs3">' +
        cs3 +
        "</div>" +
        (p.daGapTuSi
          ? '<p class="pn-tusi">Tu sĩ đã tìm tới ngươi <b>' + p.daGapTuSi + "</b> lần.</p>"
          : "") +
        '<div class="pn-viec">' +
        nut("pnTiep", "Đi tiếp đời này", "Bước sang biến cố mới", { cl: "nut" }) +
        nutNghe +
        "</div>" +
        (dauSu.length
          ? '<ul class="su pn-su">' +
            dauSu.map((x) => "<li><b>" + x[0] + "</b>" + esc(x[1]) + "</li>").join("") +
            "</ul>"
          : "") +
        '<div class="hang pn-phu">' +
        nut("moTo|pn_so", "Sổ tay nghề", "Xem dấu ấn", { cl: "nho" }) +
        nut("pnKetSom", "Khép lại đời này", "", { cl: "nho" }) +
        "</div>" +
        "</div>";
      dat(html, "pn");
    };

    /* Tờ bến hàng & trả giá (Thương nhân) */
    TO.pn_cho = function () {
      const l = L();
      if (!pnLa() || l.pn.d !== "thuong") return ["Bến hàng", "<p>Ngươi không theo đường buôn.</p>"];
      const p = l.pn, th = p.thuong, ty = TUYEN[th.tuyen];
      const tuyenHtml =
        '<div class="pn-tuyens">' +
        TUYEN_KEYS.map((k) => {
          const t = TUYEN[k];
          return nut("pnTuyen|" + k, esc(t.ten), t.id === th.tuyen ? "Đang dừng" : "Rủi ro " + t.rui + "%", {
            cl: "chip" + (k === th.tuyen ? " pn-dang" : ""),
            p: k === th.tuyen,
          });
        }).join("") +
        "</div>";
      const hangHtml = HANG_KEYS.map((k) => {
        const h = HANG[k], g = th.gia[k] || h.goc, coN = th.hang[k] || 0;
        const r = g / h.goc;
        const nhan = r < 0.88 ? "Đang rẻ" : r > 1.15 ? "Đang đắt" : "Giá thường";
        const cls = r < 0.88 ? "pn-re" : r > 1.15 ? "pn-dat" : "";
        return (
          '<div class="pn-hang">' +
          '<div><b>' + esc(h.ten) + (coN ? " <em>×" + coN + "</em>" : "") + "</b>" +
          '<small class="' + cls + '">' + so(g) + " bạc · " + nhan + "</small></div>" +
          '<div class="pn-hang-nut">' +
          nho("pnMua|" + k + "|0", "Mua", { tat: th.bac < g || tongKho(p) >= th.maxKho }) +
          nho("pnMua|" + k + "|1", "Trả −15%", { tat: th.bac < Math.round(g * 0.85) || tongKho(p) >= th.maxKho }) +
          nho("pnBan|" + k + "|0", "Bán", { tat: !coN }) +
          nho("pnBan|" + k + "|1", "Hét +22%", { tat: !coN }) +
          "</div></div>"
        );
      }).join("");
      return [
        "Bến hàng · " + esc(ty.ten),
        "<p>" + esc(ty.mo) + "</p>" +
          '<p class="gt">Bạc <b>' + so(th.bac) + "</b> · Uy tín <b>" + th.uy + "</b> · Kho <b>" + tongKho(p) + "/" + th.maxKho + "</b></p>" +
          "<h3>Đổi tuyến buôn</h3>" + tuyenHtml +
          "<h3>Giá hàng hôm nay</h3><div class=\"ds\">" + hangHtml + "</div>",
      ];
    };

    /* Tờ tủ thuốc có hạn sử dụng (Thần y) */
    TO.pn_thuoc = function () {
      const l = L();
      if (!pnLa() || l.pn.d !== "y") return ["Tủ thuốc", "<p>Ngươi không mở phòng mạch.</p>"];
      const p = l.pn;
      const loHtml = (p.y.lo || []).length
        ? p.y.lo
            .map((x) => {
              const con = x.het - p.luot;
              const cl = con <= 0 ? "pn-hong" : con === 1 ? "pn-sap" : "";
              return (
                '<div class="kh ' + cl + '"><span>' +
                esc(THUOC[x.loai].ten) + " ×" + x.n +
                "<small>" + (con <= 0 ? "Đã quá hạn" : "Còn " + con + " lượt") + "</small></span></div>"
              );
            })
            .join("")
        : '<p class="gt">Tủ thuốc đang trống.</p>';
      const muaHtml = THUOC_KEYS.map((k) => {
        const t = THUOC[k];
        return (
          '<div class="kh"><span>' + esc(t.ten) + "<small>2 bó · hạn " + t.han + " lượt</small></span>" +
          nho("pnMuaThuoc|" + k, so(t.gia) + " bạc", { tat: p.y.bac < t.gia }) +
          "</div>"
        );
      }).join("");
      return [
        "Tủ thuốc & hạn dùng",
        '<p class="gt">Bạc <b>' + so(p.y.bac) + "</b> · Đã cứu <b>" + p.y.cuu + "</b> người · Bốc lệch <b>" + p.y.sai + "</b> lần</p>" +
          "<h3>Đang có trong tủ</h3><div class=\"ds\">" + loHtml + "</div>" +
          nut("pnDonThuoc", "Loại bỏ thuốc quá hạn", "", { cl: "nut nhat" }) +
          "<h3>Nhập thuốc tươi</h3><div class=\"ds\">" + muaHtml + "</div>",
      ];
    };

    /* Tờ sổ tay nghề & dấu vết */
    TO.pn_so = function () {
      const l = L();
      if (!pnLa()) return ["Sổ tay", "<p>Chưa bước vào đường phàm nhân.</p>"];
      const p = l.pn, d = DUONG[p.d];
      const chiTiet =
        p.d === "quan"
          ? "<p>Án xử sáng tỏ: <b>" + p.quan.anDung + "</b> · Án sót: <b>" + p.quan.anSai + "</b> · Che tông môn: <b>" + p.quan.tongChe + "</b></p>"
          : p.d === "thuong"
            ? "<p>Số chuyến: <b>" + p.thuong.chuyen + "</b> · Chuyến định chiến cục: <b>" + p.thuong.chuyenChien + "</b></p>"
            : "<p>Đã cứu: <b>" + p.y.cuu + "</b> · Bốc lệch: <b>" + p.y.sai + "</b> · Bài thuốc: <b>" + esc(p.y.benhChinh) + "</b></p>";
      return [
        d.ten + " · " + esc(p.tenHieu),
        "<p><b>" + esc(tenBac(p)) + "</b> · " + Math.round(l.tuoi) + "/" + (p.hanNam + (p.thoThem || 0)) + " tuổi</p>" +
          chiTiet +
          "<p>Tu sĩ từng tìm tới: <b>" + p.daGapTuSi + "</b> lần · Cảnh đã qua: <b>" + p.daGap.length + "/" + KHO_CANH[p.d].length + "</b></p>" +
          '<h3>Nhật ký đời phàm</h3><ul class="su">' +
          p.soSu.slice().reverse().map((x) => "<li><b>" + x[0] + "</b>" + esc(x[1]) + "</li>").join("") +
          "</ul>",
      ];
    };

    /* Gắn thêm các hành động data-a */
    Object.assign(HD, {
      pnMoChon() {
        dong();
        H.moChon();
        ve();
      },
      pnHuyChon() {
        const l = L();
        if (l && l.tgs) S().canh = null;
        else if (l && !l.tong) S().canh = { k: "thi" };
        else S().canh = null;
        ve();
      },
      pnVao(d) {
        dong();
        H.vao(d);
        luu();
        ve();
      },
      pnTiep() {
        H.tiepCanh();
        luu();
        ve();
      },
      pnChonLua(id, idx) {
        H.chonLua(id, +idx);
        luu();
        ve();
      },
      pnMoAn() {
        H.moAn();
        luu();
        ve();
      },
      pnXuAn(i, j) {
        H.xuAn(+i, +j);
        luu();
        ve();
      },
      pnTuyen(k) {
        const m = H.doiTuyen(k);
        if (m) nhac(m);
        luu();
        if (S().canh && S().canh.k === "het") { dong(); ve(); } else veTo();
      },
      pnMua(k, ep) {
        const m = H.muaHang(k, ep === "1");
        if (m) nhac(m);
        luu();
        veTo();
      },
      pnBan(k, het) {
        const m = H.banHang(k, het === "1");
        if (m) nhac(m);
        luu();
        veTo();
      },
      pnMoKham() {
        H.moKham();
        luu();
        ve();
      },
      pnChonDon(bi, j) {
        H.chonDon(+bi, +j);
        luu();
        ve();
      },
      pnMuaThuoc(k) {
        const m = H.muaThuoc(k);
        if (m) nhac(m);
        luu();
        veTo();
      },
      pnDonThuoc() {
        const m = H.donThuoc();
        if (m) nhac(m);
        luu();
        veTo();
      },
      pnKetSom() {
        H.ket();
        luu();
        ve();
      },
      pnNhanDauVet(loai, cach) {
        H.nhanDauVet(loai, +cach);
        luu();
        ve();
      },
    });

    /* Tờ Bản thân & Thêm: cho phép tự bỏ tu bất kỳ lúc nào */
    const than0 = TO.than;
    if (than0) {
      TO.than = function () {
        const r = than0.apply(this, arguments);
        try {
          if (Array.isArray(r) && typeof r[1] === "string" && H.coTheVao()) {
            r[1] +=
              '<div class="pn-box"><h3>Đường phàm nhân</h3><p class="gt">' +
              (H.laTap()
                ? "Tư chất tạp loạn chẳng hợp tiên môn. Ngươi có thể bước xuống hồng trần làm quan, đi buôn, hoặc chữa bệnh."
                : "Không muốn tranh giành linh khí nữa, ngươi vẫn có thể tự bỏ tu để làm quan, đi buôn hoặc hành y.") +
              "</p>" +
              nut("pnMoChon", H.laTap() ? "Rẽ sang đường phàm nhân" : "Tự bỏ tu, bước đường phàm", "", { cl: "nut nhat" }) +
              "</div>";
          }
        } catch (e) {
          loi(e);
        }
        return r;
      };
    }

    const them0 = TO.them;
    if (them0) {
      TO.them = function () {
        const r = them0.apply(this, arguments);
        try {
          if (Array.isArray(r) && typeof r[1] === "string" && H.coTheVao()) {
            r[1] = r[1].replace(
              "</div>",
              nut("pnMoChon", "Đường phàm nhân", H.laTap() ? "Hợp với tư chất" : "Tự bỏ tu") + "</div>",
            );
          }
        } catch (e) {
          loi(e);
        }
        return r;
      };
    }

    /* Tờ Thiên hạ: hiển thị dấu vết kiếp trước (huyện, thương hội, bài thuốc) */
    const tin0 = TO.tin;
    if (tin0) {
      TO.tin = function () {
        const r = tin0.apply(this, arguments);
        try {
          if (!Array.isArray(r) || typeof r[1] !== "string") return r;
          const w = wPn();
          const dong = [];
          w.huyen.forEach((h) => dong.push("<p><b>" + esc(h.tenHuyen) + "</b> — " + esc(h.bac) + ", lòng dân " + h.dan + (h.tongChe ? ", từng che chở tông môn" : "") + ".</p>"));
          w.hoi.forEach((h) => dong.push("<p><b>" + esc(h.tenHoi) + "</b> — cờ cam rợp bến, " + (h.chuyenChien ? "từng định chiến cuộc" : so(h.bacTien) + " bạc vốn") + ".</p>"));
          w.thuoc.forEach((h) => dong.push("<p><b>" + esc(h.tenThuoc) + "</b> — trị " + esc(h.benh.toLowerCase()) + ", cứu " + h.cuu + " người.</p>"));
          if (dong.length) r[1] += "<h3>Dấu vết phàm trần kiếp trước</h3>" + dong.join("");
        } catch (e) {
          loi(e);
        }
        return r;
      };
    }

    /* Tờ Kết cục: liệt kê 3 kết cục Đường phàm nhân */
    const ketcuc0 = TO.ketcuc;
    if (ketcuc0) {
      TO.ketcuc = function () {
        const r = ketcuc0.apply(this, arguments);
        try {
          if (!Array.isArray(r) || typeof r[1] !== "string") return r;
          const wk = wPn().ket || {};
          const keys = ["kt_12", "kt_13", "kt_14"];
          const da = keys.filter((k) => wk[k]).length;
          r[1] +=
            "<h3>Đường phàm nhân " + da + "/3</h3>" +
            '<div class="chips">' +
            keys
              .map(
                (k) =>
                  '<span class="chip' +
                  (wk[k] ? "" : " chua") +
                  '">' +
                  (wk[k] ? esc(KET_PN[k].ten) + (wk[k] > 1 ? " ×" + wk[k] : "") : "???") +
                  "</span>",
              )
              .join("") +
            "</div>";
        } catch (e) {
          loi(e);
        }
        return r;
      };
    }

    /* Tương thích: sửa nhãn phụ đề khi đang ở cảnh chọn/kq đường phàm nhân để không lộ cảnh giới tu vi */
    if (typeof MutationObserver !== "undefined") {
      const man = document.getElementById("man");
      if (man) {
        new MutationObserver(() => {
          const c = S() && S().canh;
          const l = L();
          if (!c || !l || !l.pn) return;
          if (c.k === "chon" || c.k === "kq") {
            const sm = man.querySelector(".dinh small");
            if (sm && /Luyện Khí|Trúc Cơ|Kết Đan|Nguyên Anh/.test(sm.textContent)) {
              sm.textContent = tenBac(l.pn) + " · " + Math.round(l.tuoi) + "/" + (l.pn.hanNam + (l.pn.thoThem || 0)) + " tuổi";
            }
          }
        }).observe(man, { childList: true });
      }
    }
  });

  root.TKPN = H;
  if (typeof module !== "undefined") module.exports = H;
})(typeof window !== "undefined" ? window : globalThis);
