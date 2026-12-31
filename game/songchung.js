/* Thiên Khuyết: sống chung và mười tán tu mới (V13).
   Giữ nguyên khuôn dữ liệu của langdata.js: mỗi người một nghề, một giọng, một bí mật, một món nợ, ba hồi và nhiều kết.
   Mười tán tu cũ thêm ba cảnh sống chung mỗi người (gồm cãi nhau và cứu hoặc bỏ ngươi).
   Người sống chung có quan hệ với nhau: hợp nhau, ghét nhau, ghen nhau. Mỗi lượt tối đa một chuyện, luôn cho phép để sau. */
(function (root) {
  "use strict";
  const G = root.TKG || require("./engine.js");
  const W = root.TKW || require("./gioi.js");
  const DL = root.TKLD || require("./langdata.js");
  const H = root.TKLKH || require("./langkhach.js");

  const S = () => G.state();
  const L = () => S() && S().L;
  const T = () => W.T && W.T();
  const rnd = () => G.rnd();
  const ri = G.ri;
  const pick = G.pick;
  const kep = (x, a, b) => Math.max(a, Math.min(b, x));
  const may = (p) => rnd() * 100 < p;
  const so = (x) => G.so(x);
  const kq = (...a) => G.kq(...a);
  const gia = () => G.giaTri();
  const f = W.f;
  const chu = H.chu;
  const song = (p) => p && !p.chet && !p.q;
  const loi = (e) => (H.loi ? H.loi(e) : (typeof process !== "undefined" && process.env && process.env.TMLOI ? (() => { throw e; })() : null));

  const scState = () => {
    const s = H.lk();
    if (!s.sc) s.sc = { da: {}, cap: {}, qhCap: {}, ghen: {}, treo: [] };
    if (!s.sc.da) s.sc.da = {};
    if (!s.sc.cap) s.sc.cap = {};
    if (!s.sc.qhCap) s.sc.qhCap = {};
    if (!s.sc.ghen) s.sc.ghen = {};
    if (!Array.isArray(s.sc.treo)) s.sc.treo = [];
    return s.sc;
  };
  const keyCap = (a, b) => (a < b ? a + "|" + b : b + "|" + a);
  const themQhCap = (a, b, d) => {
    if (!a || !b || a === b || !d) return;
    const sc = scState(), k = keyCap(a, b);
    sc.qhCap[k] = kep((sc.qhCap[k] || 0) + d, -100, 100);
  };
  const qhCap = (a, b) => scState().qhCap[keyCap(a, b)] || 0;
  const tien = (e) => { const m = /(?:^|\s)lt-(\d+)/.exec(e || ""); return m ? Math.round(+m[1] * gia()) : 0; };

  /* ---------- hai mươi nghề riêng, hai mươi giọng riêng ---------- */
  const NGHE_DOI = { bac: "soso", thanh: "quet", ho: "sanmoi", ve: "hoa", quantai: "moc" };
  Object.keys(NGHE_DOI).forEach((k) => { if (DL.LK[k]) DL.LK[k].nghe = NGHE_DOI[k]; });
  if (H.NGHE.thuong) H.NGHE.thuong.ten = "Quán nước";

  const NGHE_MOI = {
    soso: { ten: "Sới cược", mo: "Đoán vận may, hay mang tiền lẻ về", lam: (p) => { const g = Math.round(ri(14, 42) * gia()); L().lt += g; return p.ten + " thắng ba ván cờ ở chợ, góp " + so(g) + " linh thạch"; } },
    quet: { ten: "Giữ sân", mo: "Quét dọn sạch sẽ, tâm cảnh yên hơn", lam: (p) => { const l = L(); l.ma = Math.max(0, (l.ma || 0) - 3); W.ap("ll+3"); return p.ten + " quét sạch ba trăm bậc đá, lòng người ở nhà nhẹ hẳn"; } },
    sanmoi: { ten: "Hái lượm", mo: "Tìm quả dại và thảo dược trong rừng sâu", lam: (p) => { const l = L(); l.nl.thao = (l.nl.thao || 0) + 1; l.mau = Math.min(1, l.mau + 0.08); return p.ten + " mang về bó lá rừng và ba quả chín đỏ"; } },
    hoa: { ten: "Vẽ tranh", mo: "Nhìn thấu khí sắc, vẽ bùa hộ thân nhỏ", lam: (p) => { W.ap("van+1 ll+1"); return p.ten + " vẽ xong một bức bình phong mới, treo ở cửa gió đỡ lạnh"; } },
    moc: { ten: "Thợ mộc", mo: "Đóng đồ, sửa cửa, ghé vai gánh việc nặng", lam: (p) => { W.ap("hoi+15 xp+4"); return p.ten + " bào lại cánh cửa và dựng thêm giá gỗ ngoài sân"; } },
    muoi: { ten: "Buôn muối", mo: "Đổi muối rừng lấy vật tư và tiền đi đường", lam: (p) => { const g = Math.round(ri(16, 30) * gia()); L().lt += g; L().nl.thao = (L().nl.thao || 0) + 1; return p.ten + " đổi được bao muối cũ lấy " + so(g) + " linh thạch và một nắm lá"; } },
    duc: { ten: "Đúc chuông", mo: "Sửa đồ đồng sắt, thỉnh thoảng kiếm khoáng", lam: (p) => { L().nl.sat = (L().nl.sat || 0) + 2; return p.ten + " ngồi gò lại nồi đồng rồi để dành hai thỏi Huyền Thiết"; } },
    sach: { ten: "Vá sách", mo: "Chữa sách mục, chắt ra được kinh nghiệm tu hành", lam: (p) => { W.ap("ll+4 xp+4"); return p.ten + " dán xong một quyển sách rách, đọc ra được đôi dòng hữu ích"; } },
    do: { ten: "Chèo đò", mo: "Đưa khách qua bến, kiếm ít lộ phí và chuyện lạ", lam: (p) => { const g = Math.round(ri(12, 26) * gia()); L().lt += g; W.ap("ll+2"); return p.ten + " chèo ba chuyến đò sương, về kể chuyện lạ kèm " + so(g) + " linh thạch"; } },
    det: { ten: "Dệt vải", mo: "May vá áo choàng, đỡ hao linh thạch", lam: (p) => { const g = Math.round(ri(15, 28) * gia()); L().lt += g; return p.ten + " bán hết sấp vải chàm mới dệt, thu " + so(g) + " linh thạch"; } },
    bep: { ten: "Nấu ăn", mo: "Nấu cơm canh nóng, khí huyết hồi nhanh", lam: (p) => { W.ap("hoi+25 xp+3"); return p.ten + " hầm một nồi canh xương từ sáng, cả nhà ăn xong khoẻ hẳn"; } },
    xem: { ten: "Xem mệnh", mo: "Bấm quẻ tránh xui, khí vận nhích lên", lam: (p) => { W.ap("van+1"); return p.ten + " gieo ba đồng tiền rỉ ngoài thềm, dặn ngươi hôm nay nên tránh cổng tây"; } },
    ong: { ten: "Nuôi ong", mo: "Thu mật rừng ngọt lịm, bồi bổ nguyên khí", lam: (p) => { const l = L(); l.mau = Math.min(1, l.mau + 0.14); l.nl.sam = (l.nl.sam || 0) + (may(35) ? 1 : 0); return p.ten + " cắt được miếng sáp mật vàng, ngọt tới tận cổ"; } },
    canh: { ten: "Canh đêm", mo: "Gác cửa suốt đêm, tâm ma khó lọt vào nhà", lam: (p) => { const l = L(); l.ma = Math.max(0, (l.ma || 0) - 5); l.canhBao = 1; return p.ten + " gõ mõ đều từ canh một tới canh năm, cả nhà ngủ không mộng mị"; } },
    bando: { ten: "Vẽ bản đồ", mo: "Dò lối cũ, mở ra những nơi chưa ai tới", lam: (p) => { W.ap("lo:1"); return p.ten + " chấm thêm một nét mực đỏ lên giấy da, chỉ ra góc núi chưa có tên"; } },
  };
  Object.assign(H.NGHE, NGHE_MOI);

  const GIONG = {
    tron: "Nhanh nhảu, bướng bỉnh, hay cười trừ để giấu nỗi sợ bị bỏ lại.",
    kiem: "Lạnh, cộc lốc, câu ngắn và thẳng như mũi kiếm.",
    dan: "Khoan thai, trầm ấm, hay bỏ lửng câu như một nốt đàn chưa tắt.",
    san: "Tỉnh bơ, thực dụng, chuyện gì cũng quy ra giá tiền rồi mới cười.",
    thuoc: "Hay càu nhàu kiểu thầy thuốc, miệng trách mà tay vẫn bắt mạch dặn dò.",
    bac: "Lươn lẹo, vui vẻ, hay ví mọi chuyện đời với một ván cược.",
    thanh: "Phô trương giọng tông chủ tự phong, lộ sơ hở lại đỏ mặt nói lắp.",
    ho: "Gắt gỏng ngoài miệng, nhưng đôi tai luôn phản chủ trước tiên.",
    ve: "Tĩnh lặng, nhìn thẳng ít chớp mắt, nói như thể đang chép lại một bức tranh.",
    quantai: "Nặng trĩu, chậm rãi, thỉnh thoảng lại nói chuyện với người không còn ở đây.",
    muoi: "Cụt ngủn, nặng giọng miền núi, hay lấy mặn nhạt làm thước đo.",
    chudao: "Gần như không nói, ra hiệu bằng ngón tay hoặc tiếng gõ sắt cang ngắn.",
    giay: "Lễ phép hơi cổ, hay mở đầu bằng chữ sách cũ và đợi dán xong trang rách.",
    cheo: "Dềnh dàng, lửng lơ kiểu dân sông nước, hay kết câu bằng chuyện nước chảy.",
    chamtam: "Dịu nhẹ mà lạnh, hay đo người bằng phân tấc và màu vải.",
    bep: "To tiếng, hào sảng, nóng nảy, ví mọi việc với lửa, nồi và mắm.",
    cuoi: "Nửa cười nửa giễu, láu lỉnh, hay lặp câu cảm thán rồi bấm đốt ngón tay.",
    chuoi: "Nhỏ nhẹ, thì thào như sợ đánh thức đàn ong sau lưng.",
    doi: "Trầm, đều nhịp như tiếng mõ canh, hay điểm giờ và chốt một lời dặn.",
    bando: "Sắc sảo, kiêu nhẹ, thích cãi bừa rằng núi tự dời chỗ chứ bản đồ không sai.",
  };

  /* ---------- mười tán tu mới ---------- */
  const LK_MOI = {
    muoi: {
      ten: "Người bán muối đường rừng", tam: "nghia", nghe: "muoi", giong: GIONG.muoi,
      biMat: "Muối gánh trên vai đào từ mỏ cũ từng chôn trận dịch, sợ quan phủ lần ra dấu.",
      monNo: "Còn nợ một làng chài ven biển ba bao muối từ mùa lũ năm năm trước.",
      a: {
        x: "Mưa quất xéo qua đèo. {P} chống đòn gánh, vai đỏ hằn dưới hai bao muối bọc vải dầu. Đoàn lái buôn trả giá gấp ba, {H} chỉ lắc đầu.\n\n\"Nhạt. Mấy người kia mua về ém giá. Để dành dưới chân núi.\"",
        l: [
          ["Cởi áo mưa phủ hộ gánh muối", "", "{P} nhìn tấm áo hồi lâu, đặt vào tay ngươi một nắm muối hột. \"Mặn. Đủ ăn ba ngày. Đi chung tới hết đèo không?\"", "van+1 hoi+15", 24],
          ["Trả giá cao hơn lái buôn để mua giúp", "Có thể giữ đường", "\"Không bán.\" {P} gắt đúng một tiếng, rồi nhìn lại ngươi, giọng dịu hơn. \"Tiền dày cũng không đổi. Nhưng... lòng thì nhớ.\"", "ll+5", 16],
          ["Chép lại dấu mỏ cũ trên bao tải rồi báo phủ", "Được thưởng tiền", "Lính tuần chặn đèo lúc chạng vạng. {P} hất cả hai bao muối xuống vực, nhìn ngươi một cái không nói gì rồi lẩn vào mưa.", "lt+140 acdanh+4", -60, { het: 1 }],
        ],
      },
      b: {
        x: "Chủ mỏ cũ dẫn bốn tên đao thủ chặn ở quán trọ ven đường. Hắn đòi lại sổ đường muối, buột miệng nhắc trận dịch cổ bị chôn dưới hang sâu.\n\n{P} đứng che trước ba bao muối buộc kín. \"Làng chài chờ năm năm rồi. Mất mùa lũ, ta nợ họ.\"",
        l: [
          ["Đứng cạnh {H}, giữ chặt lối cửa", "", "Đánh chưa đầy mười nhịp, đám đao thủ thấy khó nhằn liền rút. {P} thở hắt ra, cúi đầu. \"Mỏ ấy bị phong lâu rồi. Ta chỉ lấy phần sạch. Lỡ tay nói thật... ngươi đừng sợ.\"", "xp+25 danhvong+4", 38],
          ["Trả tiền chuộc lại cuốn sổ đường muối", "Tốn linh thạch", "Chủ mỏ đếm bạc rồi quăng sổ xuống bàn. {P} nhét sổ vào bếp lửa, khói bốc mùi mặn. \"Từ nay hết dấu. Nợ kia trả xong rồi, ta nhẹ vai.\"", "lt-160 van+2", 42],
          ["Khoanh tay nhìn bọn họ lôi {H} đi", "", "Nửa đêm {P} tự phá chốt trốn ra, mất sạch một bao muối. Gặp lại, {H} gật đầu rất xa. \"Đời nhạt thế thôi.\"", "", -18],
        ],
      },
      c: {
        x: "Ba bao muối cuối cùng đã đặt ngay cửa đình làng chài. Mấy bà lão mang cá khô ra đổi, {P} chỉ nhận hai con nhỏ.\n\nĐòn gánh tựa vào vách đá, trơn bóng. \"Xong nợ rồi,\" {H} nói. \"Vai nhẹ quá, đi cứ muốn ngã.\"",
        moi: "\"Nhà ngươi ăn mặn hay nhạt?\" {P} hỏi, chẳng đợi đáp đã gác đòn gánh sát hiên. \"Nhạt thì để ta lo.\"",
        long: "{P} lấy một hạt muối đặt lên lòng bàn tay ngươi. \"Hạt này không bán, không trả nợ. Chỉ cho một người.\" Rồi quay mặt đi, tai đỏ bừng.",
        di: "{P} gật đầu, buộc hai con cá khô vào tay nải ngươi. \"Giữ mà ăn đường xa. Nhạt quá thì quay lại tìm ta.\"",
      },
    },

    chudao: {
      ten: "Thợ đúc chuông câm", tam: "lanh", nghe: "duc", giong: GIONG.chudao,
      biMat: "Không hề câm, tự nguyện khoá giọng sau lần đúc hỏng chuông trấn hồn làm điếc sư đệ.",
      monNo: "Nợ sư đệ năm xưa một tiếng chuông chuẩn tông để người ấy thôi giật mình giữa đêm.",
      a: {
        x: "Lò rèn giữa sườn đồi cháy đỏ. {P} không ngẩng lên, cầm que sắt gõ nhẹ xuống mặt đất ba chữ: \"Đừng đứng gần.\"\n\nBên cạnh là chiếc chuông đồng nứt một đường dọc. {H1} vẫn đều tay nung lại nó.",
        l: [
          ["Cầm ống thổi lửa phụ {H} tới tối", "", "*Cang.* {P} gõ hai tiếng vào thành sắt — dấu cảm ơn. Rồi viết vào tro: \"Ngươi kiên nhẫn.\"", "ll+5 nl:sat+2", 24],
          ["Nhẹ nhàng hỏi vì sao không nói", "", "Bàn tay cầm kìm khựng lại. {P} vạch một nét gạch ngang lên cổ họng mình, rồi nhìn chiếc chuông nứt. Lửa trong lò reo ù ù.", "ll+4", 18],
          ["Gõ thử một tiếng vào chỗ nứt", "Phá việc", "Tiếng rít chói tai bật ra, vách lò rạn thêm. {P} che tai, sắc mặt trắng bệch, rồi khoát tay đuổi ngươi ra ngoài sương.", "", -45, { het: 1 }],
        ],
      },
      b: {
        x: "Nước đồng sắp đổ thì khuôn chuông rạn đúng vết cũ. Nếu bỏ, sư đệ đang bệnh ở am dưới núi lại mất một năm.\n\nLần đầu tiên, {P} bật ra tiếng nói khàn đặc như gỗ cháy: \"Tránh ra!\" Rồi {H} sững lại, chính mình cũng kinh ngạc.",
        l: [
          ["Đứng kẹp giữ khuôn sắt cùng {H}", "", "Nước đồng tràn qua khe tay nóng rát, khuôn vẫn đứng vững. Khi chuông nguội, {P} khàn giọng nói tiếp: \"Ta không câm. Năm xưa làm điếc đệ ấy, ta tự khoá miệng. Giờ nói được câu này... vì ngươi.\"", "xp+28 hp-10", 44],
          ["Tìm mảnh Huyền Thiết thay chỗ khuôn nứt", "Tốn linh thạch", "Đủ sắt kịp lúc, vết rạn liền kín. {P} chạm ngón tay lên môi, thử gọi tên ngươi — khẽ thôi mà nghe rõ cả đồi.", "lt-140 van+2", 42],
          ["Bỏ đi vì sợ lò nổ", "", "Chiếc chuông đổ lệch, tiếng lại đục. {P} im bặt như cũ, quay lưng vào bóng tối sau lò rèn.", "", -16],
        ],
      },
      c: {
        x: "Sáng sớm sương tan, một tiếng chuông tròn vành vạnh ngân dài xuống thung lũng. Dưới am nhỏ, sư đệ của {P} mở cửa đứng mỉm cười thật lâu.\n\n{P} thu dọn búa kìm, giọng vẫn khàn mà chậm: \"Trả nợ rồi. Búa còn, lò chưa nguội.\"",
        moi: "*Cang.* {P} gõ nhẹ vào khung cửa nhà ngươi. \"Sân kia đặt được lò nhỏ,\" {H} viết thêm trong lòng bàn tay. \"Không ồn đâu.\"",
        long: "{P} đứng sát bên ngươi, nói rất khẽ nhưng rõ từng chữ: \"Tiếng đầu tiên ta giữ lại. Cho ngươi nghe hết.\"",
        di: "{P} đưa ngươi một miếng đồng nhỏ khắc hình chuông. Gõ nhẹ vào đá, tiếng vẫn ngân rất dịu.",
      },
    },

    giay: {
      ten: "Thợ vá sách cổ", tam: "hien", nghe: "sach", giong: GIONG.giay,
      biMat: "Từng tự tay viết giả một tờ di chúc trưởng lão để cứu học trò ông ta khỏi bị đuổi.",
      monNo: "Còn nợ tiệm giấy ven sông một trăm xấp giấy dó từ thuở làm thư đồng.",
      a: {
        x: "Dưới mái hiên ẩm, {P} cẩn thận dùng cơm nguội dán lại góc một quyển sách rách. Thấy bóng ngươi, {H} vội lấy tay áo che một tờ giấy ố vàng.\n\n\"Trong sách chép, người qua đường đừng giẫm lên giấy mục. Đợi ta dán lại đã.\"",
        l: [
          ["Ngồi xuống giúp phơi mấy tờ sách ẩm", "", "Trang sách phẳng dần dưới nắng nhạt. {P} mỉm cười, nhét vào tay ngươi mảnh ghi chú cũ. \"Chữ cổ thôi, nhưng đọc kỹ cũng sáng mắt.\"", "ll+6 xp+10", 24],
          ["Hỏi tờ giấy {H} vừa giấu là gì", "", "{P} hơi giật mình rồi cúi đầu. \"Giấy hỏng thôi... Trong sách chép, có những trang càng sạch lại càng khó giữ.\"", "van+1", 16],
          ["Đòi xem tờ giấy bằng vũ lực", "Gây hiềm khích", "Giấy rách một góc, mực loang trên ngón tay. {P} ôm chặt chồng sách lùi vào ngõ tối, từ đó đóng cửa sạp ba tháng.", "acdanh+2", -50, { het: 1 }],
        ],
      },
      b: {
        x: "Người nhà vị trưởng lão đã khuất ập tới lật tung sạp sách, lớn tiếng đòi tờ di chúc thật. Dưới đáy hòm rơi ra đúng mảnh giấy {P} từng chép giả để cứu người học trò năm xưa.\n\nĐứng bên cạnh còn có ông chủ tiệm giấy ven sông, thở dài: \"Con còn nợ ta trăm xấp giấy dó đấy.\"",
        l: [
          ["Trả nợ giấy dó và đứng ra hoà giải", "Tốn linh thạch", "Chủ tiệm gật đầu, thôi đòi. Đám người kia lúng túng trước đám đông hàng xóm. {P} rưng rưng: \"Chữ giả, nhưng tấm lòng cứu người là thật. Nợ giấy trả xong rồi.\"", "lt-150 danhvong+5", 46],
          ["Thẳng thắn nói chuyện di chúc đã cũ, giữ lấy học trò", "", "Ngươi đặt lý trước cả ngõ, không ai phản bác nổi. {P} cúi rạp xuống cảm ơn, rồi vội cất nghiên mực. \"Trong sách chép, nợ ân mới là nợ lớn nhất.\"", "ll+8 van+2", 42],
          ["Bán đứng {H} cho người nhà trưởng lão", "Được thưởng", "Bạc nặng trong tay áo. {P} nhìn xuống đống giấy vụn bị giẫm nát, giọng bình tĩnh lạ thường: \"Cảm ơn đạo hữu đã chép nốt đoạn kết.\"", "lt+180 acdanh+5", -70, { het: 1 }],
        ],
      },
      c: {
        x: "Sạp sách cũ đã dọn sạch. Ông chủ tiệm giấy gửi tới một lá thư tha nợ, còn tặng thêm hai xấp giấy tốt.\n\n{P} vuốt phẳng bìa cuốn sách cuối, ngước nhìn ngươi: \"Trong sách chép, sách lành rồi phải tìm kệ để đặt.\"",
        moi: "\"Cho ta một góc nắng trong nhà nhé?\" {P} ôm hộp hồ dán, cười hiền. \"Sách cũ không kén giường, miễn khô ráo.\"",
        long: "{P} lấy ra một tờ giấy mới, viết thật nắn nót tên hai người rồi gấp lại đưa ngươi. \"Trong sách chép... trang này không được xé.\"",
        di: "{P} tặng ngươi một quyển sổ trắng khâu chỉ xanh. \"Đường xa còn nhiều chuyện. Ngươi viết tiếp thay ta.\"",
      },
    },

    cheo: {
      ten: "Người lái đò đêm", tam: "ngao", nghe: "do", giong: GIONG.cheo,
      biMat: "Mười năm trước từng chở một kẻ phản tông chạy trốn, nên mãi không dám sang bờ bắc.",
      monNo: "Nợ bà lão giữ đèn bờ bắc lời hứa mỗi năm chèo chuyến giỗ con trai bà miễn phí.",
      a: {
        x: "Sương phủ kín bến sông. Con đò gỗ không treo đèn, chỉ có {P} ngồi vắt chân nơi mũi thuyền, gõ mái chèo xuống nước.\n\n\"Qua sông không lấy tiền. Kể một chuyện chưa ai biết đi... mà thôi, nước chảy rồi.\"",
        l: [
          ["Ngồi kể một nỗi sợ thật lòng của mình", "", "{P} lắng nghe hết, không cười, nhấc sào đẩy thuyền ra giữa dòng. \"Ngươi kể thật đấy. Trên sông này hiếm người nói thật... mà thôi, nước chảy rồi.\"", "ll+6", 26],
          ["Tặng {H} một chiếc đèn dầu nhỏ", "", "{P} ngẩn người nhìn ngọn lửa vàng, cất gọn vào khoang. \"Ta không dám treo đèn từ lâu. Nhưng đèn ngươi cho... để dành đã.\"", "van+2", 22],
          ["Lục khoang thuyền xem giấu thứ gì", "Mạo phạm", "Chân sào gạt mạnh, ngươi suýt ngã xuống sông. {P} đẩy thuyền rời bến trong sương, bóng khuất dần sau đám lau.", "", -45, { het: 1 }],
        ],
      },
      b: {
        x: "Đêm giỗ trên sông. Ngọn đèn của bà lão bờ bắc lập loè phía xa. Dưới gốc liễu bờ nam bỗng xuất hiện hai bóng áo đen từng truy sát kẻ phản tông năm xưa.\n\n{P} nắm chặt mái chèo, giọng chùng xuống: \"Năm ấy ta ham vài đồng bạc chở người ta trốn. Nay bà lão chờ ở bên kia... ta nợ bà ấy một chuyến.\"",
        l: [
          ["Lên đò cùng {H}, chặn hai kẻ áo đen giữa sông", "", "Một cú quét sào, hai kẻ kia rơi tõm xuống dòng xiết. Đò cập bến bờ bắc trước canh ba. Bà lão khóc, {P} cúi chào thật sâu. \"Nước chảy rồi... nợ cũ cũng trôi đi rồi.\"", "xp+28 danhvong+4", 44],
          ["Đứng trên bờ cầm đèn dụ bọn áo đen đi hướng khác", "", "Hai tên đuổi hụt vào rừng lau. Chiếc đò âm thầm lướt qua tới bờ bắc an toàn. Quay về, {P} rót cho ngươi chén rượu ấm.", "van+2 ll+4", 40],
          ["Khuyên {H} huỷ chuyến giỗ để giữ mạng", "", "{P} nhìn sang bờ bắc xa xa, buông một tiếng cười nhạt. \"Còn nợ người già một chuyến, trốn cả đời sao yên.\"", "", -16],
        ],
      },
      c: {
        x: "Chiếc đèn dầu vàng đã treo ngay mũi đò. {P} chèo một vòng giữa sông rộng rồi ghé sát bến nơi ngươi đứng.\n\n\"Qua tới bờ bắc rồi,\" {H} nói khẽ. \"Thấy gió ở đó cũng mát... mà thôi, nước chảy rồi, giờ chèo đi đâu đây?\"",
        moi: "{P} buộc dây đò vào cọc trúc trước sân. \"Ở trên cạn cũng được, miễn gần tiếng nước. Đêm nào mất ngủ ta kể chuyện bến sông.\"",
        long: "{P} tháo sợi dây buộc đèn đưa ngươi giữ một đầu. \"Từ nay chuyến nào cũng chở chung một người. Khỏi lo lạc bến.\"",
        di: "{P} đẩy thuyền xa dần, ánh đèn nhỏ như ngôi sao rớt xuống nước. \"Bến này còn đó. Khi nào mệt thì gọi.\"",
      },
    },

    chamtam: {
      ten: "Người dệt áo tang", tam: "hien", nghe: "det", giong: GIONG.chamtam,
      biMat: "Trong lớp lót chiếc áo tang cất kín có mảnh khăn máu của cha mẹ bị sát hại hồi nhỏ.",
      monNo: "Còn nợ chủ phường vải cũ một cuộn lụa trắng từng định may áo cưới nhưng lại cắt làm áo tang.",
      a: {
        x: "Chiều muộn cuối chợ, {P} khâu những đường chỉ trắng thẳng tắp, mắt chẳng cần thước đo. Ngươi dừng lại, {H} ngước nhìn.\n\n\"Vai ngươi lệch hai phân. Hỏi thật nhé: người ta may áo cưới trước, hay áo tang trước?\"",
        l: [
          ["\"May áo mặc đi đường trước.\"", "", "Kim khâu dừng giữa không trung. {P} bật cười hiếm hoi, dịu hẳn. \"Câu này hay. Đỡ lạnh hơn hai loại kia.\"", "ll+5 hoi+15", 24],
          ["Nhờ {H} vá lại vạt áo rách", "", "Ba mũi kim, vết rách biến mất như chưa từng có. \"Vai ngươi không còn lệch nữa,\" {P} khẽ nói, giọng ấm bất ngờ.", "van+1", 22],
          ["Chê nghề tang xui xẻo, phẩy tay bỏ đi", "", "{P} cúi xuống cắn đứt sợi chỉ trắng. \"Màu nào cũng là vải. Người không hiểu thì đừng đứng chắn sáng.\"", "", -40, { het: 1 }],
        ],
      },
      b: {
        x: "Một gã thương gia giàu có bước vào, trên lưng áo thêu đúng mẫu hoa năm xưa phường vải của cha mẹ {P} bị đốt cháy. Tay {P} siết mảnh lót dính vết máu cũ.\n\nNgoài cửa, chủ phường vải cũng tới, ngại ngùng nhắc món nợ một cuộn lụa trắng cũ.",
        l: [
          ["Trả nợ cuộn lụa và dò hỏi tung tích gã thương gia", "Tốn linh thạch", "Hoá ra gã chỉ mua áo cũ ở chợ đen, kẻ thật sự ra tay đã chết từ lâu. {P} ngồi lặng trước khung cửi, nước mắt thấm xuống lụa trắng. \"Nợ cũ trả xong... cừu hận cũng thôi mang nữa.\"", "lt-130 ll+8", 46],
          ["Cản {P} trước khi lưỡi kéo hạ xuống oan người", "", "Gã khách sợ hãi khai ra nguồn gốc chiếc áo. {P} buông kéo, thở dài rất dài. \"Suýt nữa thì ta làm bẩn màu vải. Cảm ơn ngươi kéo ta lại.\"", "van+3", 42],
          ["Thúc {H} trả thù ngay lập tức", "", "Lưỡi kéo chệch hướng, máu nhuộm cả sấp vải trắng. Gã khách hoảng loạn chạy mất, còn {P} nhìn tay mình thật lâu, xa cách ngươi dần.", "acdanh+3", -22],
        ],
      },
      c: {
        x: "Chiếc áo tang cũ được gấp gọn cất vào rương gỗ. Trên khung cửi bây giờ là tấm vải nhuộm màu chàm mới, rất sáng.\n\n\"Đo xong cho ngươi rồi,\" {P} nói, ánh mắt dịu hẳn. \"Màu này hợp sống. Hợp cả đi đường dài.\"",
        moi: "{P} khiêng khung cửi đặt ngay sát cửa sổ. \"Để ta may vá cho cả nhà. Chẳng lấy công đâu, nhớ mua thêm ít thuốc nhuộm chàm.\"",
        long: "{P} khoác tấm áo chàm vừa khâu xong lên vai ngươi, ngón tay chậm lại nơi cổ áo. \"Đo cả đời rồi. Cuối cùng chỉ muốn đo cho một người.\"",
        di: "{P} gói lại chiếc khăn tay thêu đường chỉ xanh nhỏ. \"Vải bền lắm. Khi nào rách, mang về ta vá tiếp.\"",
      },
    },

    bep: {
      ten: "Đầu bếp không nếm mặn", tam: "cuong", nghe: "bep", giong: GIONG.bep,
      biMat: "Từng bị đầu độc trên bàn tiệc tông môn nên mất hẳn vị giác, nấu ngon nhờ nhớ lửa.",
      monNo: "Nợ bà chủ quán cơm nghèo một nồi nước dùng từng nuôi cả xóm qua mùa mất mùa.",
      a: {
        x: "Khói thơm bốc ngút khỏi quán nhỏ ven thành. {P} đập cái muôi sắt lên mặt bàn gỗ cái *cốp*.\n\n\"Lửa nhỏ thế thì hầm tới kiếp sau à! Này, ăn thử bát canh này rồi tả lại đi. Tả dở ta đuổi ra sân!\"",
        l: [
          ["Húp một ngụm, nói thật là hơi nhạt", "", "{P} sững lại, mắt sáng rực lên. \"Hơi nhạt thật à? Cả buổi chẳng ai dám nói! Nào, ngồi đây, mai ta mời ăn bù!\"", "hoi+30 ll+4", 26],
          ["Khen lấy khen để cho xong chuyện", "", "{P} nheo mắt nhìn thẳng mặt ngươi, giật lại cái muôi. \"Mắt ngươi chớp rồi. Nói dối!\"", "hoi+10", 8],
          ["Hất đổ bát canh vì thấy quá ồn", "", "Tiếng bát vỡ vang khắp ngõ. {P} gầm lên, vung muôi chỉ thẳng cửa. Cả quán nín thở nhìn ngươi đi ra.", "", -55, { het: 1 }],
        ],
      },
      b: {
        x: "Giữa sảnh đông người, gã thực khách quyền quý thách nấu lại đúng bát canh trúc năm xưa — chính hắn từng bỏ độc khiến lưỡi {P} mất hẳn vị giác.\n\nDưới bếp còn bà chủ quán cơm nghèo chờ {P} hầm xong nồi nước dùng trả nợ cũ.",
        l: [
          ["Nếm phụ từng muỗng cho {H} ngay cạnh bếp", "", "Bằng mũi ngửi lửa của {H} và lưỡi thật của ngươi, bát canh ra lò thơm ngát. Gã kia nuốt một ngụm, mặt tái đi vì chột dạ. \"Ta mất vị rồi,\" {P} cười to, \"nhưng còn ngươi làm lưỡi!\"", "xp+26 danhvong+4", 46],
          ["Giúp {H} chuyển nồi nước dùng lớn về xóm nghèo trước", "", "Bà chủ quán bật khóc chia cho đám trẻ từng bát nóng. Gã quyền quý ngồi đợi tới chiều rồi tức tối bỏ về. \"Đấy!\" {P} vỗ vai ngươi. \"Trả nợ người nghèo mới ngon!\"", "van+3 hoi+40", 44],
          ["Lẻn bỏ thêm gia vị đắng phá món của gã kia", "", "Cả bàn phun phì phì, nhưng {P} chẳng cười. \"Bếp sạch thì không chơi bẩn. Ta ghét hắn, chứ không ghét cái nồi.\"", "acdanh+2", -18],
        ],
      },
      c: {
        x: "Nồi nước dùng cuối cùng đã chia hết cho xóm cũ. {P} lau sạch con dao bếp, gác gọn lên giá gỗ, tiếng cười vẫn vang rền cả ngõ.\n\n\"Xong nợ! Không thèm cãi với lửa nữa. Mà... bụng ngươi đang đói đúng không?\"",
        moi: "\"Nhà ngươi bếp rộng không?\" {P} vác cả chảo gang lẫn hũ mắm tới cửa. \"Hẹp ta tự xây thêm! Cơm ngày ba bữa không thiếu!\"",
        long: "{P} gãi đầu, giọng nhỏ hẳn lại hiếm thấy: \"Lưỡi ta chẳng biết mặn ngọt nữa. Nhưng nhìn ngươi ăn... ta biết ngon.\"",
        di: "{P} nhét vào túi ngươi gói muối tiêu rang cháy cạnh. \"Lúc nào nhớ thì rắc vào bát cơm. Nấu dở quá ta quay lại mắng đấy.\"",
      },
    },

    cuoi: {
      ten: "Thầy xem ngày mất", tam: "gian", nghe: "xem", giong: GIONG.cuoi,
      biMat: "Tờ lịch bấm quẻ thật ra viết ngược ngày của chính mình, sắp tới hạn đại kiếp.",
      monNo: "Nợ một nhà buôn hương ba nén trầm vì xem sai ngày động thổ làm sập mái hiên.",
      a: {
        x: "Giữa nghĩa địa nhỏ ven đồi, {P} kê chiếc bàn gỗ ọp ẹp, treo tấm biển: \"Xem ngày tốt: ba đồng. Xem ngày xấu: trả tiền trước rồi chạy.\"\n\nThấy ngươi, {H} cười khì: \"Trời ơi! Tính ra ngươi sắp gặp một người rất hay cười.\"",
        l: [
          ["Trả ba đồng hỏi thử ngày tốt của {H}", "", "Nụ cười tắt một nhịp rất khẽ. {P} bấm đốt ngón tay. \"Trời ơi... ngày ta còn ngồi đây cười được là tốt rồi.\"", "van+2 ll+4", 24],
          ["Nhờ xem hộ một quẻ đường đi", "", "{P} gieo ba đồng tiền rỉ, bảo đi hướng nào cũng được miễn đừng ngoái lại. Ngươi bước ba bước, nghe sau lưng tiếng cười rũ rượi.", "ll+5", 20],
          ["Đạp đổ cái bàn gỗ vì tưởng thầy lừa đảo", "", "Cuốn lịch rách toạc, lộ dòng chữ đỏ ghi tên chính {P}. {H1} lặng lẽ nhặt từng tờ giấy, không cười nữa.", "", -50, { het: 1 }],
        ],
      },
      b: {
        x: "Mây đen kéo kín trời. Nhà buôn hương mang theo hai gã đòi nợ tới chặn bàn gỗ, bắt đền ba nén trầm vì mái hiên sập năm ngoái.\n\nCơn gió hất tung tờ lịch ngược của {P}: hạn đại kiếp của chính {H} rơi đúng vào đêm nay.",
        l: [
          ["Bỏ tiền mua ba nén trầm trả thay, rồi thức canh cùng {H}", "Tốn linh thạch", "Trầm cháy thơm khắp sân nhỏ. Sấm nổ sạt mái cây bên cạnh mà người vẫn bình an. \"Trời ơi...\" {P} dụi mắt, giọng run hẳn. \"Tính ra ngươi phá mất quẻ xấu của ta rồi.\"", "lt-140 van+3", 48],
          ["Cười xoà đổi cách đọc lá quẻ, giữ vững tâm trí cho {H}", "", "{P} cười tới ra nước mắt, lấy bút gạch phăng dòng chữ đỏ. Sáng hôm sau trời nắng ráo, cả nhà buôn hương cũng bật cười tha nợ.", "ll+9 van+2", 42],
          ["Bỏ mặc {H} tự chịu lấy cơn giông", "", "Sáng sau nghe tin {P} bị sét đánh sém nửa tay áo, may giữ được mạng. Từ đó {H} vẫn cười, nhưng ánh mắt né ngươi.", "", -20],
        ],
      },
      c: {
        x: "Ngày hạn đã trôi qua sau lưng. {P} gấp gọn cuốn lịch cũ, nhét xuống đáy tay nải, không còn bấm đốt ngón tay suốt buổi nữa.\n\n\"Trời ơi... tính ra sống thêm được một mùa cũng lạ lắm,\" {H} cười hiền.",
        moi: "\"Cho ta kê cái bàn nhỏ ngoài hiên nhé?\" {P} ló đầu qua cửa. \"Không xem ngày xấu nữa. Chỉ nhắc khi trời sắp mưa.\"",
        long: "{P} tung đồng tiền đồng lên cao, chẳng thèm bắt, để nó rơi xuống cỏ. \"Quẻ này khỏi xem. Tính ra... ta muốn đi cạnh ngươi tới hết lịch.\"",
        di: "{P} dúi vào tay ngươi ba đồng tiền cũ bóng loáng. \"Khi nào phân vân thì gieo. Đừng hỏi ngày mất, hỏi ngày nào gặp lại thôi.\"",
      },
    },

    chuoi: {
      ten: "Kẻ nuôi ong rừng", tam: "si", nghe: "ong", giong: GIONG.chuoi,
      biMat: "Đàn ong ấy từng hút mật trên gốc linh thảo chết, giữ lại mùi hương của người cũ đã đi xa.",
      monNo: "Nợ một thôn núi năm hũ mật sạch vì mùa xuân trước đàn ong lỡ đốt sưng mặt bảy người.",
      a: {
        x: "Rừng sương tĩnh lặng. {P} đội chiếc lưới thưa, khẽ thì thào với hốc cây cổ thụ đầy ong mật vàng.\n\n\"Đừng vung tay nhé,\" {H} nhắc rất nhỏ. \"Bọn nó giận đấy.\"",
        l: [
          ["Ngồi im nín thở nghe {H} dỗ đàn ong", "", "Một con ong đậu ngay mu bàn tay ngươi rồi bay đi, chẳng đốt. {P} mỉm cười sau lớp lưới. \"Bọn nó thích ngươi rồi.\"", "ll+5 hoi+15", 24],
          ["Hỏi vì sao không rời đi chỗ nhiều hoa hơn", "", "{P} khựng lại, giọng nhỏ dần. \"Hoa cũ hết rồi... nhưng bọn nó vẫn còn nhớ mùi người ấy. Nên ta chưa đi được.\"", "van+1", 20],
          ["Cầm bó đuốc hun khói cướp mật", "Tàn nhẫn", "Cả đàn ong vỡ tổ bay mù mịt. {P} đứng che hốc cây chịu hàng chục vết đốt, chẳng rên tiếng nào, chỉ nhìn ngươi đầy thất vọng.", "hoi+40 acdanh+3", -65, { het: 1 }],
        ],
      },
      b: {
        x: "Gã buôn dược liệu quý dẫn người tới gạ mua cả đàn ong ép lấy mật cổ. Đúng lúc ấy, trưởng thôn núi cũng bước lên đòi năm hũ mật sạch {P} còn nợ vụ ong đốt hồi xuân.",
        l: [
          ["Đứng ra chặn gã buôn, phụ {H} chiết đủ năm hũ mật trả thôn", "", "Đàn ong hiền ngoan bay quanh sân thôn. Trưởng thôn cười xoà nhận mật, còn {P} thở phào. \"Mùi người cũ nhạt rồi... nhưng mùi mật mới còn ngọt hơn.\"", "nl:sam+1 danhvong+4", 46],
          ["Trả tiền đền thuốc men cho dân thôn thay {H}", "Tốn linh thạch", "Trưởng thôn gật đầu xoá nợ, gã buôn cụt hứng bỏ đi. {P} tháo tấm lưới thưa, lần đầu nhìn thẳng vào mắt ngươi không tránh.", "lt-130 van+2", 44],
          ["Khuyên {H} bán đàn ong đi cho rảnh nợ", "", "{P} lắc đầu thật khẽ. \"Bán kỷ niệm rồi lấy gì nuôi ngày mai?\" Rồi lặng lẽ ôm hũ mật lùi sâu vào rừng.", "", -18],
        ],
      },
      c: {
        x: "Hũ mật thứ năm đặt ngay cổng thôn núi. Đàn ong không còn quanh quẩn ở hốc cây chết nữa mà kéo nhau bay tới vạt hoa mới ven suối.\n\n\"Bọn nó quên rồi,\" {P} thì thào, nghe nhẹ nhõm. \"Còn ta... hình như vừa nhớ ra một mùi hương mới.\"",
        moi: "\"Ta mang theo một tổ nhỏ được không?\" {P} hỏi khẽ ngoài ngõ. \"Bọn nó ngoan lắm, không đốt người nhà đâu.\"",
        long: "Giữa vạt hoa, {P} đặt giọt mật ấm lên ngón tay ngươi. \"Hôm nay bọn nó bay quanh mỗi ngươi. Ta cũng vậy.\"",
        di: "{P} buộc hai lọ mật sáp vào dây đeo của ngươi. \"Đau họng thì uống. Khi nào nghe tiếng ong vo ve, là ta đang gần đó.\"",
      },
    },

    doi: {
      ten: "Người gõ mõ giữ đêm", tam: "nghia", nghe: "canh", giong: GIONG.doi,
      biMat: "Từng giữ cổng cho băng cướp khét tiếng, bỏ trốn sau khi nghe tiếng trẻ khóc trong hòm hàng.",
      monNo: "Nợ ông đánh xe già cổng đông một cái chân khoẻ, vẫn lén gửi tiền thuốc mỗi tháng.",
      a: {
        x: "Canh ba phố vắng. Tiếng mõ *cốc, cốc* đều như nhịp thở. Tới trước một căn nhà tối đèn ở cổng đông, {P} dừng lại, gõ thêm hai nhịp chậm.\n\n\"Canh ba rồi. Cài then đi.\"",
        l: [
          ["Đi cùng {H} hết vòng tuần đêm", "", "Tới sáng sương ướt cả vai áo. {P} gõ mõ chốt canh năm, gật đầu. \"Ngươi bước êm đấy. Hợp đi đêm.\"", "ll+6", 24],
          ["Hỏi vì sao đứng lâu trước căn nhà tối đèn kia", "", "Bàn tay cầm dùi mõ hơi run. \"Chỗ ấy có một món nợ. Đèn tắt rồi mà ta chưa trả xong. Đi tiếp thôi.\"", "van+1", 18],
          ["Tranh chiếc mõ ném xuống mương", "Gây sự", "{P} lặng lẽ lội xuống nhặt lại, lau sạch bằng vạt áo. \"Mất mõ thì mất nhịp. Đường đêm ai đi nấy giữ.\"", "", -45, { het: 1 }],
        ],
      },
      b: {
        x: "Ba tên cướp cũ tìm tới đầu ngõ cổng đông, gọi to biệt hiệu xưa của {P} ngay trước cửa nhà ông đánh xe già bị tật chân năm ấy.\n\n{P} đứng chắn trước cánh cửa gỗ mục. \"Năm xưa ta đánh gãy chân ông ta. Nay đêm nào ta cũng gõ mõ để canh giấc ngủ cho ông.\"",
        l: [
          ["Đứng cùng {H} đánh đuổi cả ba tên cướp", "", "Chiếc mõ gỗ nứt một vệt, lũ cướp chạy tán loạn. Trong cửa, ông đánh xe già thắp đèn gọi nhỏ: \"Vào uống chén trà nóng đi.\" {P} đứng chết lặng ngoài thềm, mắt cay xè.", "xp+28 danhvong+5", 46],
          ["Lặng lẽ nộp túi bạc giữ yên cho cả ngõ", "Tốn linh thạch", "Đám cướp cầm tiền lẩn vào bóng đêm. {P} cúi chào ngươi rất lâu. \"Món nợ ấy ta không trả hết được... nhưng đêm nay ngươi giữ cho ông ngủ yên.\"", "lt-160 van+2", 42],
          ["Mặc kệ cho chúng kéo {H} đi tính sổ cũ", "", "{P} tự thoát được sau trận đòn nặng, để lại cái mõ gãy trước ngõ. Khi gặp lại, {H} gõ hai tiếng rất nhạt rồi đi thẳng.", "", -24],
        ],
      },
      c: {
        x: "Ông đánh xe già đã chịu nhận thuốc mới và còn cho {P} một chiếc dùi mõ bằng gỗ lim. Tiếng canh đêm nay không còn nặng như trước.\n\n\"Canh một rồi,\" {P} khẽ nói. \"Phố này yên. Ta đổi vòng đi nhé?\"",
        moi: "\"Cho ta giữ cửa sân nhà ngươi nhé,\" {P} gõ nhẹ một tiếng. \"Đêm gió lớn, có người gác ngủ ngon hơn.\"",
        long: "{P} đặt chiếc mõ lên bậu cửa, nắm chặt bàn tay ngươi. \"Trước giờ ta chỉ biết canh giấc cho người khác. Giờ muốn ở gần một người thức cùng.\"",
        di: "{P} gõ ba tiếng chào đường. \"Canh năm nhớ dậy sớm. Có đi xa cũng đừng quên cài then cửa.\"",
      },
    },

    bando: {
      ten: "Người vẽ bản đồ lạc đường", tam: "ngao", nghe: "bando", giong: GIONG.bando,
      biMat: "Mọi tấm bản đồ đều cố tình vẽ thiếu một con đường — lối về ngôi làng đã chìm xuống đầm.",
      monNo: "Nợ một đội thương nhân phí dẫn đường vì năm ngoái vẽ nhầm hướng khiến họ lạc ba ngày.",
      a: {
        x: "Giữa ngã ba đường, {P} trải tấm giấy da lên tảng đá mốc, cau mày cãi lý với chính hòn đá.\n\n\"Bắc ở bên kia! Bản đồ ta không sai. Cái núi tự dời đi đấy!\"",
        l: [
          ["Chỉ đúng hướng bắc theo rêu trên đá", "", "{P} liếc nhìn rêu, đỏ mặt giấu góc giấy da. \"Ờ thì... có thể cây mốc này cũng tự xoay. Ngươi mắt tinh đấy.\"", "lo:1 ll+4", 24],
          ["Hỏi về khoảng trống bỏ ngỏ giữa bản đồ", "", "Ngón tay vẽ chợt dừng lại. \"Chỗ đó không có gì đâu. Nước đầm thôi. Đừng hỏi thêm.\"", "van+1", 18],
          ["Giễu cợt rồi xé góc bản đồ", "Làm mất mặt", "{P} giật phắt cuộn giấy lại, mặt tối sầm. \"Đường ai nấy đi. Lạc rừng đừng kêu ta!\"", "", -50, { het: 1 }],
        ],
      },
      b: {
        x: "Đội thương nhân cũ chặn đường đòi lại phí dẫn đường vì vụ lạc rừng ba ngày năm ngoái. Người cầm đầu chỉ thẳng vào khoảng trống trên cuộn giấy: \"Cả vùng đầm lầy kia rõ ràng có lối, sao ngươi chừa trắng?\"\n\n{P} siết chặt cây bút mực đỏ. \"Làng ta chìm dưới đó rồi. Vẽ vào... chỉ làm người lạ giẫm lên.\"",
        l: [
          ["Trả bù tiền đường thay {H}, rồi vẽ lại lối tránh đầm", "Tốn linh thạch", "Thương nhân hài lòng nhận tiền và hứa không vào vùng đầm. {P} lặng lẽ nhìn nét mực đỏ vừa khép kín. \"Nợ cũ xoá rồi... cảm ơn ngươi giữ yên chỗ ấy.\"", "lt-150 van+2", 46],
          ["Đứng ra dẫn đoàn thương nhân vòng đường mới cùng {H}", "", "Một ngày băng rừng, ai cũng tới thành sớm hơn hẹn. {P} bật cười kiêu hãnh lại như cũ. \"Thấy chưa, ta nói rồi mà, núi nó quay lại đúng chỗ!\"", "xp+24 lo:1", 44],
          ["Bắt {H} vẽ cả lối sâu giữa đầm cho thương nhân đi tắt", "", "{P} vẽ xong, ném bút xuống đất. \"Đường ấy ta trả lại cho thiên hạ. Chỉ không đi chung với ngươi nữa.\"", "lt+100 acdanh+2", -25],
        ],
      },
      c: {
        x: "Tấm bản đồ cuối cùng đã khép đủ mọi nét, kể cả con đường nhỏ bên mép đầm được khoanh vòng mực đỏ dịu dàng.\n\n\"Đủ cả thiên hạ rồi,\" {P} cuộn giấy da lại. \"Giờ chẳng còn lạc nữa... mà ngươi tính đi đâu tiếp đây?\"",
        moi: "\"Cho ta treo bản đồ lên vách nhà ngươi nhé,\" {P} chống nạnh. \"Mai mốt ra cửa không sợ rẽ nhầm nữa.\"",
        long: "{P} chấm một chấm mực đỏ ngay sát tên nơi ngươi ở. \"Khỏi vẽ thêm đâu nữa. Đường đúng nhất là về chỗ ngươi.\"",
        di: "{P} tặng ngươi một tấm bản đồ nhỏ chỉ vẽ đúng đường quay lại ngã ba này. \"Nếu lạc... nhớ cái núi tự dời đấy.\"",
      },
    },
  };
  const NEN_MOI = { muoi: "lang", chudao: "nui", giay: "thuvien", cheo: "dong", chamtam: "thanh", bep: "pho", cuoi: "mo", chuoi: "rung", doi: "thanh", bando: "nui" };
  Object.assign(DL.LK, LK_MOI);
  if (H.NEN) Object.assign(H.NEN, NEN_MOI);
  Object.keys(DL.LK).forEach((k) => { if (GIONG[k] && !DL.LK[k].giong) DL.LK[k].giong = GIONG[k]; });

  /* ---------- ba mươi cảnh sống chung cho mười tán tu hiện có ----------
     Mỗi người: 1 lần cãi nhau (cai), 1 lần cứu hoặc bỏ (cuu / bo), 1 lát cắt đời thường (doi). */
  const SC = {
    tron: [
      { id: "tron_cai", loai: "cai", bg: "tra", txt: "Một lá thư đóng dấu sáp đỏ của nhà cũ {P} nằm dưới gầm tủ. Ngươi nhặt lên hỏi sao không đốt.\n\n{P} giật lại, mặt đỏ bừng: \"Ta không nói là ta muốn về! Ngươi lục đồ ta làm gì?\"", l: [
        ["\"Ta lo thôi, sợ ngươi đi không nói một lời.\"", "Làm dịu", "{P} khựng lại, rồi tự tay ném lá thư vào bếp lửa. \"Ta không về đâu. Lần sau nhớ hỏi trước khi mở tủ.\"", "ll+4", 16],
        ["Cãi lại: \"Chuyện tới cửa nhà thì ai chẳng phải biết!\"", "Căng thẳng", "Hai người quay lưng vào nhau suốt buổi chiều. Tới tối, {P} đặt một bát nước nóng trước cửa phòng ngươi, không gõ.", "xp+10", -10],
      ] },
      { id: "tron_bo", loai: "bo", bg: "muagat", txt: "Người nhà {P} đánh xe tới tận đầu ngõ, doạ nếu không về sẽ phá cả xóm. Nửa đêm mưa, ngươi bắt gặp {P} ôm tay nải đứng ngay cửa sau.\n\n\"Ta quen chạy rồi,\" {H} cười gượng. \"Để ta đi, đỡ liên luỵ ngươi.\"", l: [
        ["Giữ chặt tay nải: \"Ở lại. Sợ gì cái kiệu ấy.\"", "Giữ người", "{P} đứng im rất lâu dưới mưa rồi buông tay nải xuống. \"...Nói trước, nhà sập ngươi tự sửa đấy.\" Khoé mắt {H} đỏ hoe.", "van+2 danhvong+2", 26],
        ["Mở cửa cho {H} đi: \"Nếu mệt quá, cứ rời trước.\"", "Họ rời đi", "{P} bước ra khỏi ngõ, đi ba bước lại ngoái nhìn ánh đèn hiên rồi khuất dần trong mưa.", "", -18, { roi: 1 }],
      ] },
      { id: "tron_doi", loai: "doi", bg: "nhacu", txt: "{P} lần đầu tự nấu nồi canh chua, mồ hôi lấm tấm trên trán. Bát bưng ra thì đen sì như mực.\n\n\"Tại củi ướt,\" {H} chống chế, mắt len lén nhìn ngươi.", l: [
        ["Ăn hết một bát không nhăn mặt", "", "{P} há hốc miệng rồi cười tới gập người. \"Giả dối! Đưa ta nếm thử... ối trời!\" Cả sân vang tiếng cười.", "hoi+20", 14],
        ["Cùng {H} ra nhóm lại bếp, nấu nồi trứng đơn giản", "", "Lần này canh vàng ươm. {P} tự hào khoe khắp sân là tài nhóm lửa của mình.", "ll+3", 12],
      ] },
    ],

    kiem: [
      { id: "kiem_cai", loai: "cai", bg: "vankiem", txt: "Ngươi về sân với vạt áo rách đầy vết chém ẩu. {P} liếc một cái, thẳng tay ném cành liễu xuống đất.\n\n\"Chân trụ lỏng, mắt ham đòn. Ngươi muốn chết ngoài đường à?\"", l: [
        ["\"Ta biết rồi, ngày mai đứng tấn lại từ đầu.\"", "Chịu nghe", "{P} nhặt cành liễu lên, chỉnh nhẹ vai ngươi. \"Sống được thì mới đánh tiếp được.\"", "xp+14", 16],
        ["Gắt lại: \"Ta tự lo được, đừng quản ta như đồ đệ!\"", "Cãi nhau", "Cả sân im phăng phắc. {P} quay vào phòng đóng cửa. Sáng hôm sau cành liễu vẫn để ngay ngắn sát bậu thềm.", "ll+3", -12],
      ] },
      { id: "kiem_cuu", loai: "cuu", bg: "vankiem", txt: "Kẻ thù cũ bất ngờ phục kích ngay ngoài cổng sân. Ngươi còn đang hụt hơi chưa kịp rút kiếm thì {P} đã bước lên trước, tay chỉ cầm đúng thanh gỗ chẻ củi.\n\n\"Đứng sau ta. Cửa này không cho kẻ bẩn bước vào.\"", l: [
        ["Đứng dậy kề vai cùng {H} đẩy lui địch", "", "Thanh gỗ gãy đôi, địch cũng bỏ chạy. {P} thở hổn hển, lần đầu mỉm cười thật lòng. \"Phối hợp tạm được.\"", "xp+24 danhvong+3", 26],
        ["Băng bó vai xước cho {H} ngay trên bậc cửa", "", "{P} cứng người khi ngón tay ngươi chạm vết rách. \"Chẳng đau mấy...\" Nhưng tai đã đỏ dần lên.", "hoi+30", 22],
      ] },
      { id: "kiem_doi", loai: "doi", bg: "nhacu", txt: "{P} nhận mài hộ con dao bếp rỉ. Nửa canh giờ sau ngươi thái thử hành, lưỡi dao chém đứt ngọt cả cái thớt gỗ lim.", l: [
        ["Đứng ngẩn nhìn hai nửa cái thớt", "", "{P} nhìn xuống, rất nghiêm túc: \"Dao tốt. Thớt yếu.\"", "ll+4", 10],
        ["Mời {H} đi mua cái thớt mới ngoài chợ", "", "Cả buổi {P} gõ thử từng tấm gỗ như thử kiếm, cuối cùng chọn một cái nặng như đá.", "van+1", 12],
      ] },
    ],

    dan: [
      { id: "dan_cai", loai: "cai", bg: "pho", txt: "Ngươi mất ngủ vì {P} cứ ôm đàn gảy tới gần sáng, lại còn lén gom nửa số tiền chợ chia cho người hành khất ngoài ngõ.\n\n\"Đời người khổ lắm,\" {H} ngẩng lên. \"Ngươi tiếc mấy đồng ấy sao?\"", l: [
        ["\"Ta không tiếc tiền, ta chỉ lo ngươi thức khuya mòn sức.\"", "Nhượng bộ", "{P} sững lại rồi hạ tay khỏi phím đàn. \"Ừ... ta quên mất ngươi cũng cần ngủ.\"", "ll+4", 18],
        ["\"Nhà còn phải ăn chứ, lần sau bàn với ta trước!\"", "Cãi nhau", "{P} khẽ gật, ôm đàn ra ngoài góc sân ngồi lặng im. Sáng sau trong bát có thêm bát cháo trắng nguội.", "", -10],
      ] },
      { id: "dan_cuu", loai: "cuu", bg: "nhacu", txt: "Đêm bế quan giữa sân, linh lực trong ngươi bỗng ngược dòng, tâm ma rít ầm bên tai. Khi mắt đã hoa đen, một chuỗi tiếng đàn trong vắt bất ngờ vang sát bên cửa, kéo thần trí ngươi giật ngược lại.\n\nSáng mở mắt, đầu ngón tay {P} rớm máu trên bảy sợi dây.", l: [
        ["Giữ lấy bàn tay {H}, rửa vết máu rồi quấn vải", "", "\"Có mất đâu mà lo,\" {P} cười nhạt, giọng khàn hẳn. \"Mất ngươi mới không có ai nghe nữa.\"", "hoi+45", 28],
        ["Ngồi tựa bên hiên nghe {H} nghỉ tay", "", "Không ai nói gì nữa, chỉ có tiếng chim sẻ sớm đậu trên đầu đàn.", "ll+8 van+1", 24],
      ] },
      { id: "dan_doi", loai: "doi", bg: "pho", txt: "Mấy đứa trẻ xóm bên trèo rào vào ngồi nghe {P} dạy gõ phách bằng đôi đũa gỗ. Bát đũa cả nhà vang *cạch cạch* suốt chiều.", l: [
        ["Ngồi nghe và vỗ tay theo nhịp", "", "Lũ trẻ cười ầm ĩ, còn {P} gảy nhanh hẳn một đoạn vui tai.", "ll+4", 12],
        ["Đưa thêm mấy cái đĩa sành cũ làm nhạc khí", "", "Cái đĩa đầu tiên vỡ ngay nhịp ba. {P} nghiêm mặt bảo đó là âm trầm.", "hoi+15", 10],
      ] },
    ],

    san: [
      { id: "san_cai", loai: "cai", bg: "tra", txt: "Ngươi tình cờ thấy cuốn sổ tay của {P} ghi chi chít từng bữa cơm, thậm chí ghi cả giá treo đầu cũ của ngươi từ ngày mới gặp.\n\n\"Thói quen nghề cũ thôi,\" {H} nhún vai. \"Biết giá còn hơn không biết.\"", l: [
        ["\"Sống chung một nhà mà vẫn tính sổ thế à?\"", "Nổi nóng", "{P} sầm mặt gấp sổ lại. \"Không tính thì ai lo cho?\" Bữa tối hôm ấy chỉ có tiếng bát đũa chạm nhau rất khẽ.", "", -14],
        ["Cười xoà, ghi thêm dòng 'công rửa bát' bên cạnh", "", "{P} nhìn nét chữ nguệch ngoạc, phì cười. \"Thế thì ngươi nợ ta nhiều lắm đấy.\"", "lt+40 ll+3", 16],
      ] },
      { id: "san_bo", loai: "bo", bg: "pho", txt: "Hôm nay có kẻ dán lệnh truy nã ngươi mới tinh, tiền thưởng gấp ba lần xưa. {P} xé một tờ mang về, đặt lên bàn ăn.\n\n\"Họ trả cao thật,\" {H} nhìn thẳng vào mắt ngươi. \"Nếu là ngươi... ngươi trả ta bao nhiêu để ta đừng đi?\"", l: [
        ["\"Ta không mua người. Ngươi muốn đi thì ta mở cổng.\"", "Thẳng thắn", "{P} ngẩn người rồi xé tờ lệnh làm tư. \"Chán thật. Chơi bài này ngươi thắng rồi. Ta không bán rẻ mình đâu.\"", "van+2 xp+16", 24],
        ["\"Tiền thì chẳng có, chỉ có nửa nồi cơm này thôi.\"", "Ấm áp", "{P} bấm đốt ngón tay tính mãi rồi thở dài: \"Lỗ nặng... thôi kệ, ăn đi kẻo nguội.\"", "hoi+25", 26],
        ["Ném túi bạc xuống bàn: \"Đây, cầm rồi cút.\"", "Đẩy người đi", "{P} nhìn túi bạc không hề chạm vào, gật đầu một cái rất tỉnh táo rồi gom đao bước khỏi cổng.", "", -28, { roi: 1 }],
      ] },
      { id: "san_doi", loai: "doi", bg: "pho", txt: "{P} hớn hở đi chợ về, khoe vừa trả giá thắng bà hàng rau được hai mớ hành. Mà trong túi thịt vẫn bị tính đắt gấp đôi.", l: [
        ["Không nỡ vạch trần, khen {H} khéo mồm", "", "{P} vênh mặt lên tận trời, hôm sau lại hăng hái đi chợ tiếp.", "hoi+15", 12],
        ["Chỉ ra chỗ bị hớ", "", "{P} đứng hình mất nửa khắc rồi xách rổ chạy ngược ra chợ đòi lại tiền lẻ.", "lt+35", 10],
      ] },
    ],

    thuoc: [
      { id: "thuoc_cai", loai: "cai", bg: "lang", txt: "{P} bắt mạch xong liền vứt mạnh lọ đan dược trong tay ngươi xuống nền cỏ.\n\n\"Đan độc đầy tới cổ còn nuốt tiếp! Ta tốn ba đêm châm cứu cho ngươi để ngươi tự phá à?\"", l: [
        ["Cúi đầu nhận lỗi, xin {H} bốc lại thuốc mát", "", "Mặt {P} vẫn còn cau nhưng giọng dịu đi. \"Ngoan thế từ đầu có phải đỡ hao bạc hà không.\"", "hoi+40", 16],
        ["Cãi lại: \"Không uống đan sao theo kịp thiên hạ!\"", "", "{P} lườm ngươi một cái rất sâu, xoay lưng giã thuốc *cộp cộp* cả buổi chiều.", "xp+10", -12],
      ] },
      { id: "thuoc_cuu", loai: "cuu", bg: "nhacu", txt: "Trúng độc khí từ vùng hoang trở về, ngươi sốt li bì tới bất tỉnh. Tỉnh dậy lúc gà gáy, mùi thuốc đắng ngập nhà; {P} ngủ gục ngay cạnh mép giường, đầu ngón tay quấn mảnh vải thấm máu.\n\nHoá ra {H} đã thức ba canh giờ, lấy máu đầu ngón dẫn hết độc khí khỏi mạch ngươi.", l: [
        ["Đắp vội tấm chăn lên vai {H}", "", "{P} giật mình tỉnh dậy, mắt còn đỏ ngầu nhưng vẫn quờ tay đặt lên trán ngươi. \"Hết sốt rồi... nằm yên đấy.\"", "hoi+60 ll+5", 28],
        ["Bắt {H} uống lại bát cháo nóng trước khi nghỉ", "", "\"Ai là thầy lang ở đây?\" {P} càu nhàu mà vẫn húp sạch một hơi.", "van+2", 24],
      ] },
      { id: "thuoc_doi", loai: "doi", bg: "lang", txt: "Sân nhà phơi kín sáu mươi cái nia thuốc đắng. Áo ngươi phơi bên cạnh cũng thơm lừng mùi cam thảo với gừng khô.", l: [
        ["Phụ {H} trở mặt thuốc trước khi mưa tới", "", "Mưa đổ đúng lúc cái nia cuối cùng vào hiên. {P} dúi vào tay ngươi hai nắm thảo dược.", "nl:thao+2", 14],
        ["Nhăn mặt kêu đi đâu cũng bị hỏi có ốm không", "", "{P} cười hì hì: \"Thế càng tốt, đỡ bị ma quỷ tới gần!\"", "ll+3", 10],
      ] },
    ],

    bac: [
      { id: "bac_cai", loai: "cai", bg: "pho", txt: "Ngươi phát hiện cái ấm trà cũ ngoài sân biến mất. {P} cười trừ, thừa nhận lén đem đi đặt cược một ván nhỏ nhưng lại thua.\n\n\"Đặt cho vui thôi mà, mai ta chuộc về!\"", l: [
        ["Gắt lên: \"Ở chung thì đừng tự tiện lấy đồ trong nhà!\"", "Cãi thẳng", "{P} tắt hẳn nụ cười, gật đầu nhận sai. \"Ừ... lần này ta dại.\" Chiều ấy {H} tự đóng tạm cái ấm đất xấu xí.", "", -14],
        ["Bắt {H} thề bóc mặt gian trên sới ra khỏi nhà", "", "{P} giơ tay thề đủ ba ngón. \"Ta còn nói dối nữa thì trời phạt ta đổ toàn một nút!\"", "ll+4", 12],
      ] },
      { id: "bac_bo", loai: "bo", bg: "pho", txt: "Nhà cái sới lớn gửi giấy đòi món nợ cũ ghi đúng tên thật của {P}. Chiều muộn, {P} thu dọn tay nải gọn gàng, đặt lại hai đồng xu lên bàn trà.\n\n\"Họ biết tên thật ta rồi. Ta chuồn trước kẻo họ kéo tới đốt nhà ngươi.\"", l: [
        ["\"Nợ cùng trả. Nhà này không bỏ người trốn nợ.\"", "Giữ lại", "{P} đứng sững ở cửa, xúc xắc trong tay lăn nhẹ. \"Ngươi điên thật rồi... nhưng mà ván này ta theo ngươi.\"", "lt-100 van+2", 26],
        ["Đứng tránh sang bên: \"Giữ lấy mạng rồi hãy quay lại.\"", "Họ rời đi", "{P} cúi chào thật sâu, tung một đồng xu lên trời không đợi rơi xuống rồi lẩn mất vào ngõ tối.", "", -18, { roi: 1 }],
      ] },
      { id: "bac_doi", loai: "doi", bg: "nhacu", txt: "Tối mưa, {P} rủ ngươi đánh một ván cờ vặt cược xem ai phải rửa đống bát đầy bồn.", l: [
        ["Nhận lời và thắng ván cờ", "", "{P} kêu trời kêu đất rồi vẫn xắn tay áo đi rửa bát. Rửa xong còn lén giấu lại một cái đĩa chưa chùi.", "ll+3", 12],
        ["Giả vờ thua để đổi lấy {H} kể chuyện sòng cũ", "", "{P} mắt sáng lên kể liền một mạch tới canh hai, quên mất cả đống bát ngoài hiên.", "ll+6", 14],
      ] },
    ],

    thanh: [
      { id: "thanh_cai", loai: "cai", bg: "mo", txt: "{P} trịnh trọng dán tờ \"Môn quy Thái Hư Cung\" lên cột hiên, điều một ghi: sáng dậy giờ Mão quét ba trăm lần quanh giếng.\n\nNgươi còn ngái ngủ đã bị gọi dậy đánh trống.", l: [
        ["Gỡ tờ giấy xuống, cãi một trận cho tỉnh ngủ", "", "{P} đỏ mặt chống chế rồi ỉu xìu rút lui. \"Thôi... điều một đổi thành giờ Tỵ cũng được.\"", "ll+3", -8],
        ["Chịu khó dậy sớm cầm chổi quét cùng {H}", "", "{P} cảm động tới mức suýt rơi nước mắt, phong cho ngươi chức Đại Trưởng Lão thêm một lần nữa.", "xp+12 van+1", 18],
      ] },
      { id: "thanh_cuu", loai: "cuu", bg: "nhacu", txt: "Đêm khuya có kẻ gian lẻn qua tường sân cầm dao sáng loáng. Trước khi ngươi kịp bật đèn, {P} đã run cầm cập bước ra chắn ngang cửa phòng ngươi, hai tay nắm chặt cán chổi tre.\n\n\"Đứng lại! Trước mặt ngươi là... Thái Hư Cung!\"", l: [
        ["Bước ra hạ gọn kẻ gian, vỗ vai cảm ơn {H}", "", "Kẻ gian chạy trối chết. Lúc ấy chân {P} mới khuỵu xuống bậc thềm. \"Ta... có sợ đâu, ta giữ cổng mà.\"", "xp+20 danhvong+3", 28],
        ["Dìu {H} vào nhà uống chén nước ấm cho đỡ run", "", "{P} uống hết một hơi, ngẩng lên cười ngượng. \"Lần sau ngươi đừng ngủ say thế, bản cung mỏi tay.\"", "hoi+25", 24],
      ] },
      { id: "thanh_doi", loai: "doi", bg: "mo", txt: "{P} hí hoáy dùng than viết bốn chữ \"Thái Hư Sơn Môn\" lên vách bếp. Chữ \"Hư\" hơi lệch như sắp ngã sang bên trái.", l: [
        ["Cười xoà không chê, khen nét chữ có khí thế", "", "{P} phồng mũi tự hào, đòi viết thêm tấm nữa ở cửa chuồng gà.", "van+1", 12],
        ["Cầm viên than sửa nhẹ giúp nét cuối", "", "{P} đứng sát bên xem ngươi viết, gật gù công nhận chữ trưởng lão cũng khá.", "ll+3", 14],
      ] },
    ],

    ho: [
      { id: "ho_cai", loai: "cai", bg: "rung", txt: "Ngươi dọn nhà, vô tình cất cái nón hai lỗ của {P} lên nóc tủ. {P} về thấy không có nón, hai cái tai nhọn cụp sát đầu rồi quát ầm lên.\n\n\"Ai cho ngươi đụng đồ của ta!\"", l: [
        ["Vội lấy xuống đưa lại, xin lỗi thật lòng", "", "{P} giật nón đội sụp xuống trán, hừ một tiếng nhưng đuôi tai đã hết rung giận. \"Lần sau... đừng cất cao thế.\"", "van+1", 16],
        ["Cãi lại: \"Trong nhà có mỗi mình ta, giấu ai nữa chứ!\"", "", "{P} im bặt một hồi lâu, quay lưng bỏ ra góc vườn. \"Quen bị đuổi rồi... quên mất ở đây không ai đuổi.\"", "", -12],
      ] },
      { id: "ho_bo", loai: "bo", bg: "rung", txt: "Chiều nay có hai đạo sĩ đi qua đầu ngõ, tay cầm la bàn tìm yêu khí. Đêm mưa, {P} lặng lẽ xếp ba quả dại ngay bậc cửa, định trèo tường đi mất.", l: [
        ["Chặn ngay dưới mái hiên: \"Vào nhà đi, ta đóng cửa rồi.\"", "Bảo vệ {H}", "Hai cái tai nhọn run bần bật dưới mưa. {P} bước lùi vào sân, giọng nhỏ xíu. \"Ta sống dai lắm đấy... giữ ta thật à?\"", "van+2 ll+5", 28],
        ["Đưa {H} chiếc áo mưa cũ: \"Nếu thấy bất an, cứ tránh tạm.\"", "Họ rời đi", "{P} nhận áo mưa, dúi lại quả dại thứ ba vào tay ngươi rồi nhảy vọt qua bờ tường biến mất vào màn mưa.", "", -18, { roi: 1 }],
      ] },
      { id: "ho_doi", loai: "doi", bg: "nhacu", txt: "Sân chỉ có một vạt nắng ấm nhất. {P} nằm khoanh tròn ở đó ngủ gật, cạnh bên là con mèo hoang xóm dưới cùng giành chỗ.", l: [
        ["Lặng lẽ đặt thêm tấm chiếu nhỏ cho cả hai", "", "{P} hé mắt liếc ngươi một cái rồi giả vờ ngủ tiếp. Đuôi tai khẽ lay.", "hoi+15", 14],
        ["Nhặt sợi rơm khô cù nhẹ chóp tai", "", "{P} bật dậy nhe răng doạ nhưng mắt còn ngái ngủ, cuối cùng lại nằm lăn ra cười.", "ll+3", 12],
      ] },
    ],

    ve: [
      { id: "ve_cai", loai: "cai", bg: "tra", txt: "Ngươi bắt gặp trên bàn {P} một bức phác mới vẽ bóng ngươi đứng trong sương mù, phía sau lưng có một vệt đen rất lạnh.\n\n\"Sao lại vẽ ta như thế?\" ngươi bực mình hỏi. {P} không rời mắt: \"Ta chỉ vẽ cái ta thấy.\"", l: [
        ["Nổi nóng xé góc giấy, trách {H} nói gở", "", "{P} lặng lẽ gom mảnh giấy rách. \"Lần trước ngươi không xé. Ta tưởng ngươi khác.\"", "", -14],
        ["Bình tĩnh ngồi xuống hỏi bóng đen ấy là gì", "", "Mắt {P} dịu đi đôi chút. \"Chỉ là nét mệt thôi... ngươi đừng cố quá sức nữa.\"", "ll+6 hoi+15", 16],
      ] },
      { id: "ve_cuu", loai: "cuu", bg: "co", txt: "Sáng nay ngươi suýt gặp tai nạn lớn trên đèo vì một mảng đá sạt. Tối về, ngươi thấy góc phòng cháy âm ỉ — {P} đã tự tay đốt bức vẽ có nét chết thoáng qua trên vai ngươi rồi thức trắng canh suốt đêm.\n\n\"Chẳng biết đốt đi có ích không,\" {H} khẽ nói. \"Nhưng ta không muốn nhìn nữa.\"", l: [
        ["Nắm nhẹ cổ tay dính tro của {H}", "", "Bàn tay {P} lạnh ngắt. \"Lần đầu tiên ta muốn sửa một bức tranh.\"", "van+3 ll+5", 28],
        ["Nấu cho {H} một bát cháo nóng, bắt đi ngủ bù", "", "{P} gật đầu ngoan ngoãn, khép mắt lại trong khi ngươi ngồi canh.", "hoi+35", 24],
      ] },
      { id: "ve_doi", loai: "doi", bg: "nhacu", txt: "{P} cặm cụi vẽ chân dung cả nhà lên cánh cửa gỗ cũ. Riêng người que méo mó ngày xưa vẫn được vẽ cạnh bức mới nhất.", l: [
        ["Khen bức vẽ sinh động, treo thêm dải lụa đỏ", "", "{P} nhìn chăm chăm cánh cửa rất lâu rồi mỉm cười thật khẽ.", "van+1", 12],
        ["Lấy bút vẽ thêm một con ngỗng ở góc dưới", "", "Con ngỗng xấu tới mức {P} phải quay mặt đi cười rung cả vai.", "ll+4", 14],
      ] },
    ],

    quantai: [
      { id: "quantai_cai", loai: "cai", bg: "co", txt: "Bát canh hôm nay vẫn mặn chát như nước biển, mà trên bàn {P} lại bày đủ ba đôi đũa ngay ngắn.\n\nNgươi buột miệng gắt: \"Người đi rồi, đừng bày nữa được không?\"", l: [
        ["Vội xin lỗi khi thấy vai {H} khựng lại", "", "{P} đặt đôi đũa thứ ba vào tay nải thật chậm. \"Xin lỗi... ta quen rồi. Từ mai bớt muối lại.\"", "ll+5", 16],
        ["Giữ nguyên ý: \"Ta chỉ muốn ngươi sống cho hôm nay.\"", "", "Im lặng kéo dài tới hết bữa. Rồi {P} gật đầu, lần đầu tự cất bớt một cái bát.", "xp+12", -6],
      ] },
      { id: "quantai_cuu", loai: "cuu", bg: "co", txt: "Có kẻ truy sát phóng độc tiêu từ bóng tối ngoài ngõ thẳng vào lưng ngươi. {P} không kịp rút vũ khí, xoay cả thân người lấy bờ vai mang vết dây thừng ra hứng trọn đòn rồi húc cửa đóng sập.\n\nMáu thấm ướt vạt áo, {H} vẫn cười khàn: \"Lần này tới lượt ta đỡ.\"", l: [
        ["Chạy tới đỡ {H} xuống, băng vết thương ngay", "", "\"Đừng khóc,\" {P} khẽ dỗ. \"Huynh ấy bảo ngươi nấu canh đừng mặn... giờ ta thấy đau thật rồi.\"", "hoi+45 danhvong+2", 30],
        ["Trả đòn đuổi kẻ đánh lén rồi quay về canh giường {H}", "", "Tới sáng {P} tỉnh, khẽ nắm lấy cổ tay ngươi. \"May quá, ngươi không sao.\"", "xp+22", 26],
      ] },
      { id: "quantai_doi", loai: "doi", bg: "nhacu", txt: "{P} tháo sợi dây thừng kéo quan tài cũ, bện lại thành chiếc võng mắc giữa hai cây xoan ngoài hiên.", l: [
        ["Nằm thử lên võng, đung đưa nghe gió", "", "Võng chắc nịch. {P} ngồi cạnh bậc cửa bào thanh gỗ nhỏ, cười nhẹ nhõm.", "hoi+20", 14],
        ["Nhờ {H} mắc thêm sợi dây phơi áo cho đỡ trống", "", "Áo gió bay phấp phới, cả sân nhà trông vui mắt hơn hẳn.", "ll+3", 12],
      ] },
    ],
  };

  /* ---------- quan hệ giữa người trong nhà: hợp, ghét, ghen ---------- */
  const HOP = [
    { a: "dan", b: "ve", ten: "hợp nhau", mo: "Một người gảy không dây, một người vẽ lặng im.", canh: [
      { txt: "Chiều muộn ngoài hiên, {A} gảy khúc không dây, còn {B2} cặm cụi vẽ lại tiếng gió trên giấy. Không ai nói câu nào mà cả sân dịu hẳn.", l: [
        ["Bưng khay trà nóng đặt giữa hai người", "", "{A} gật đầu mỉm cười, {B2} vẽ thêm chiếc ấm bốc khói lên góc giấy.", "ll+6 hoi+15", 10, 10, 18],
        ["Ngồi xuống nghe và ngắm cho hết chiều", "", "Tâm ma lắng xuống, đầu óc nhẹ bẫng.", "ll+8", 8, 8, 16],
      ] },
      { txt: "{A} và {B2} đang tranh nhau treo bức tranh mới sao cho vang tiếng gió tốt nhất. Nhìn hai người im ắng bàn bạc thật buồn cười.", l: [
        ["Chỉnh giúp ngay giữa cửa sổ", "", "Cả hai đều gật đầu hài lòng. Nhà ấm lên rõ rệt.", "van+1", 9, 9, 15],
        ["Kể cho hai người nghe một chuyện đường xa", "", "{B2} lấy bút ghi lại ngay, {A} nhè nhẹ đánh nhịp theo lời kể.", "xp+14", 8, 8, 14],
      ] },
    ] },
    { a: "thuoc", b: "quantai", ten: "hợp nhau", mo: "Kẻ giữ người sống, kẻ tiễn người đi, hiểu nhau từ ánh mắt.", canh: [
      { txt: "Ngoài sân, {A} phơi thuốc, {B2} cặm cụi đóng lại mấy ngăn tủ đựng thảo dược cho chắc. Hai người ít khi nói chuyện lớn tiếng nhưng phối hợp ăn ý lạ thường.", l: [
        ["Phụ bê gỗ và chia nia thuốc", "", "Xong việc nhanh gấp đôi. {A} chia cho ngươi hai bó thảo dược sạch.", "nl:thao+2 hoi+15", 10, 10, 18],
        ["Nấu nồi nước gừng mời cả hai", "", "{B2} nếm thử bảo hơi nhạt, {A} cười kêu thế mới khoẻ người.", "ll+5", 9, 9, 16],
      ] },
      { txt: "{B2} bỗng đưa cánh tay mang vết chai cũ cho {A} bắt mạch. {A} không trách, chỉ lặng lẽ bốc thêm thang thuốc bổ xương.", l: [
        ["Trả thêm ít linh thạch mua vị thuốc tốt", "Tốn linh thạch", "{A} vui hẳn, còn {B2} khẽ cúi đầu cảm ơn hai người.", "lt-60 van+2", 12, 12, 20],
        ["Ngồi nghe hai người bàn chuyện sinh tử nhẹ tênh", "", "Nghe xong thấy lòng bớt sợ nhiều thứ.", "ll+7", 8, 8, 16],
      ] },
    ] },
    { a: "muoi", b: "bep", ten: "hợp nhau", mo: "Đầu bếp mất vị giác, người bán muối thuộc từng hạt mặn.", canh: [
      { txt: "Từ sáng sớm trong bếp đã ồn ào tiếng cười. {B2} hô lửa lớn, {A} thản nhiên rắc đúng một nhúm muối. Bát canh thơm vang cả dãy phố.", l: [
        ["Kéo ghế xin ăn bát đầu tiên", "", "Vị vừa vặn tới khó tin! {B2} vỗ bàn đắc ý, {A} gật đầu: \"Không mặn, không nhạt.\"", "hoi+35 xp+10", 12, 12, 20],
        ["Rủ cả hai nấu dư mang cho hàng xóm", "", "Cả ngõ khen nức nở, danh vọng nhỏ tăng lên.", "danhvong+3", 10, 10, 18],
      ] },
      { txt: "{A} mang về ba loại muối rừng khác nhau, {B2} thử rang từng chảo suốt buổi chiều. Cả sân sặc mùi thơm mặn.", l: [
        ["Phụ giã muối tiêu bỏ lọ", "", "Chia nhau ba hũ cất dành đi đường.", "hoi+20 van+1", 9, 9, 16],
        ["Ngồi chê nhẹ một mẻ rang cháy", "", "{B2} cười vang đòi nấu lại, {A} nghiêm túc ghi lại tỉ lệ lửa.", "ll+5", 8, 8, 14],
      ] },
    ] },
  ];

  const GHET = [
    { a: "san", b: "ho", ten: "khắc nhau", mo: "Quá khứ truy nã yêu tộc khiến hai người liếc mắt là căng dây.", canh: [
      { txt: "Ngoài sân gió lạnh. {A} mài đao *soạt soạt*, {B2} đội chặt cái nón hai lỗ ngồi nhìn chằm chằm từ đầu hiên. Chỉ còn thiếu một câu là lao vào nhau.", l: [
        ["Đứng giữa giảng hoà: \"Trong nhà này không có lệnh truy nã.\"", "Dàn xếp", "Cả hai đều hừ một tiếng rồi thu mắt lại. Bầu không khí dịu bớt đôi phần.", "ll+5", 10, 10, 16],
        ["Đứng về phía {B2}, bắt {A} cất đao", "Thiên vị", "{A} nhún vai cắm đao vào bao, mặt hơi lạnh. {B2} thở phào, tai khẽ nhúc nhích.", "", -12, 16, -14],
        ["Đứng về phía {A}, bảo {B2} đừng nhạy cảm quá", "Thiên vị", "{B2} đứng bật dậy bước vào phòng, đóng sầm cửa.", "", 14, -14, -18],
      ] },
      { txt: "{B2} cáo buộc {A} lén xem lại tờ truy nã yêu tộc cũ. {A} cười khẩy bảo chỉ là thói quen giữ giấy tờ.", l: [
        ["Đem xấp giấy cũ đốt sạch trước mặt cả hai", "", "Tro bay khắp sân. Cả hai nhìn ngọn lửa rồi không nói nữa.", "van+2", 12, 12, 22],
        ["Bảo cả hai tự giải quyết ngoài cổng", "", "Cả hai hằm hè tới chiều, không ai chịu mở lời trước.", "", -8, -8, -16],
      ] },
    ] },
    { a: "bac", b: "doi", ten: "khắc nhau", mo: "Kẻ thích gian lận đêm hôm, người gác đêm ghét nhất bóng mờ.", canh: [
      { txt: "Canh ba, {B2} bắt gặp {A} rón rén ra ngõ cầm theo ba con xúc xắc. Tiếng mõ gõ *cốc* ngay sát tai làm {A} giật bắn người.", l: [
        ["Bảo {A} quay vào ngủ, cảm ơn {B2} đã gác", "", "{B2} gật đầu chốt nhịp mõ. {A} lầm bầm rồi cũng chịu về phòng.", "ll+4", 6, 12, 10],
        ["Ngồi xuống giảng hoà: \"Đêm nào cũng thế thì mất vui.\"", "", "{A} cười trừ cất xúc xắc, {B2} thở dài buông lỏng dùi mõ.", "van+1", 10, 10, 18],
      ] },
      { txt: "{A} trêu {B2} lúc nào cũng mặt nghiêm như đá, rồi lén giấu cái dùi mõ xuống gầm bàn. {B2} tức tới mức giọng trầm hẳn xuống.", l: [
        ["Bắt {A} trả lại và xin lỗi ngay", "", "{A} ngoan ngoãn trả dùi mõ, hai người còn gượng gạo nhưng đỡ căng hơn.", "ll+3", -6, 14, 8],
        ["Phạt cả hai tự đi tuần cùng nhau một đêm", "", "Đêm ấy về sớm, hai người vẫn không thân nhưng hết giấu đồ nhau.", "xp+14", 8, 8, 16],
      ] },
    ] },
    { a: "kiem", b: "bando", ten: "khắc nhau", mo: "Một kẻ đi thẳng một đường, một kẻ suốt ngày chỉ sai hướng.", canh: [
      { txt: "{A} vừa đi mua đồ về, mặt đen sì vì làm theo tấm bản đồ mới của {B2} và lạc tận ra ruộng sen. {B2} vẫn khoanh tay cãi: \"Đường tắt nó tự dời!\"", l: [
        ["Phì cười kéo cả hai vào ăn bát cháo nóng", "", "{A} không nín nổi đành bật cười theo, {B2} lén vẽ sửa lại cái ngã ba.", "hoi+20", 10, 10, 18],
        ["Lấy kiếm vạch thẳng lối trên đất làm hoà", "", "{B2} trầm trồ công nhận đường ấy dễ nhìn hơn hẳn.", "xp+12", 8, 12, 16],
      ] },
      { txt: "{A} chê giấy bản đồ vướng đầy sân luyện kiếm. {B2} thì bĩu môi bảo kiếm sĩ chỉ biết đi thẳng có bao giờ chịu xem hướng.", l: [
        ["Chia sân làm hai nửa, một bên tập kiếm một bên vẽ", "", "Chẳng ai đụng ai nữa, lâu dần lại lén nhìn bên kia.", "ll+4", 8, 8, 14],
        ["Để họ tự cãi xong xem ai thua", "", "Cãi tới trưa không xong, hai người hậm hực bỏ bữa.", "", -8, -8, -14],
      ] },
    ] },
  ];

  const GHEN = [
    { ai: "tron", ten: "dễ ghen", mo: "Sợ bị bỏ lại lần nữa nên hay hờn khi ngươi thân với người khác trong nhà.", canh: [
      { txt: "Ngươi vừa cười nói với {B2} ngoài hiên thì {A} bỗng bước qua, đặt mạnh cái ấm trà xuống bàn rồi quay mặt đi.\n\n\"Uống đi. Đỡ khát mà nói chuyện tiếp.\"", l: [
        ["Dỗ {A} trước: \"Ngươi vẫn là người ta lo nhất mà.\"", "Dỗ dành", "{A} hừ một tiếng nhưng tai đã đỏ rực, lén rót thêm cho ngươi chén đầy.", "van+1", 18, 0, 8],
        ["Rủ cả ba cùng ngồi uống trà cho vui", "Hoà đồng", "{A} còn bĩu môi một chút nhưng cũng chịu kéo ghế ngồi xuống cạnh ngươi.", "ll+4", 8, 8, 14],
        ["Bảo {A} đừng trẻ con nữa", "Lạnh nhạt", "{A} cười gượng, buông một câu nhạt rồi vào phòng đóng cửa.", "", -16, 4, -10],
      ] },
      { txt: "{A} thấy {B2} vá lại vạt áo cho ngươi, bèn cầm cái chổi quét đúng ngay chỗ hai người đang ngồi, bụi bay mù trời.\n\n\"Ôi, không thấy. Sân hẹp quá.\"", l: [
        ["Nhận lấy chổi, bảo {A} nghỉ tay ngồi sát đây", "", "{A} giật mình làm rơi cán chổi, mặt đỏ ửng lên.", "hoi+15", 16, 0, 6],
        ["Cười xoà khen cả hai đều quan tâm tới nhà này", "", "{A} ngượng nghịu thôi quét, {B2} cũng mỉm cười cho qua.", "ll+4", 10, 10, 12],
      ] },
    ] },
    { ai: "chuoi", ten: "ghen thầm", mo: "Từng bị bỏ lại một lần nên lặng lẽ buồn khi ngươi thân thiết với người khác.", canh: [
      { txt: "Tối nay bọn ong vo ve suốt trước cửa phòng ngươi. Ra sân mới thấy {A} ngồi thu lu ở góc hiên nhìn sang chỗ {B2} vừa bước đi.\n\n\"Không có gì đâu... bọn nó thấy ngươi cười nhiều hơn mọi khi thôi.\"", l: [
        ["Ngồi xuống cạnh {A}, cầm lấy bàn tay lạnh của {H}", "Trấn an", "Đàn ong lặng dần. {A} khẽ tựa vai vào cạnh cửa, thở phào: \"Đừng đi mà không nói tiếng nào nhé.\"", "ll+5 hoi+15", 20, 0, 6],
        ["Nhờ {B2} gửi lời thân thiện, chia đều mật rừng cho cả nhà", "Hoà nhã", "{A} gật đầu rất khẽ, ánh mắt dịu hẳn lại.", "van+1", 10, 10, 12],
        ["Nói thẳng là ngươi bận, không rảnh dỗ ong", "Lạnh nhạt", "{A} lặng lẽ đứng dậy gọi đàn ong quay vào góc tối.", "", -18, 0, -10],
      ] },
      { txt: "{A} lén để hũ mật nhỏ nhất trước cửa phòng ngươi, còn hũ lớn đưa hết cho góc hiên không người. Thấy ngươi hỏi, {H} đáp thật nhỏ: \"Tưởng ngươi thích ở bên {B2} hơn.\"", l: [
        ["Lấy hũ mật nhỏ nếm thử: \"Hũ này ngọt nhất nhà rồi.\"", "", "{A} bật cười sau lớp lưới, gò má đỏ hồng.", "hoi+20", 18, 0, 8],
        ["Rủ cả hai cùng pha nước mật ấm tối nay", "", "Cả nhà cùng uống ấm bụng, {A} thôi buồn tủi.", "ll+4", 10, 10, 14],
      ] },
    ] },
  ];

  /* ---------- chọn & dựng cảnh sống chung / quan hệ ---------- */
  const timCap = (ds, danhSach) => {
    const out = [];
    for (const c of danhSach) {
      const p = ds.find((x) => x.lk0 === c.a);
      const q = ds.find((x) => x.lk0 === c.b);
      if (p && q) out.push({ c, p, q });
    }
    return out;
  };
  const timGhen = (ds) => {
    const out = [], lu = L().lu || [];
    for (const g of GHEN) {
      const p = ds.find((x) => x.lk0 === g.ai);
      if (!p) continue;
      const khac = ds.filter((x) => x !== p).sort((x, y) => ((lu.includes(y.id) ? 100 : 0) + W.qh(y)) - ((lu.includes(x.id) ? 100 : 0) + W.qh(x)));
      if (khac.length) out.push({ g, p, q: khac[0] });
    }
    return out;
  };

  const dungLuaSc = (lua, meta) => lua.map((x, j) => {
    const g = tien(x[3]);
    return [chu(x[0], meta.p, meta.them), chu(x[1], meta.p, meta.them) + (g ? (x[1] ? ", " : "") + "mất " + so(g) : ""), "scChon", [meta.kind, meta.key, meta.idx, meta.pId, meta.qId || "", j], g && L().lt < g ? 1 : 0];
  }).concat([["Để sau", "Lúc khác nói tiếp", "scChon", [meta.kind, meta.key, meta.idx, meta.pId, meta.qId || "", 9], 0]]);

  const taoCanhSc = (kind, key, idx, p, q) => {
    let d, bg = "nhacu", them = { A: p.ten, B2: q ? q.ten : "" };
    if (kind === "sc") { d = SC[key] && SC[key][idx]; bg = (d && d.bg) || "nhacu"; }
    else if (kind === "hop") { const c = HOP.find((x) => x.a + "_" + x.b === key); d = c && c.canh[idx]; bg = "tra"; }
    else if (kind === "ghet") { const c = GHET.find((x) => x.a + "_" + x.b === key); d = c && c.canh[idx]; bg = "nhacu"; }
    else if (kind === "ghen") { const g = GHEN.find((x) => x.ai === key); d = g && g.canh[idx]; bg = "nhacu"; }
    if (!d) return null;
    return {
      k: "chon",
      vi: "Trong nhà",
      ai: "ng:" + p.id,
      bg,
      txt: chu(d.txt, p, them),
      lua: dungLuaSc(d.l, { kind, key, idx, p, pId: p.id, qId: q ? q.id : "", them }),
      _sc: { kind, key, idx, pId: p.id, qId: q ? q.id : "" },
    };
  };

  function chonCanhNha(chiCho) {
    const a = H.trongNha ? H.trongNha() : H.nha();
    if (!a.length) return null;
    const sc = scState();
    const ungVien = [];
    // 1. Cảnh hoãn lại nếu người chơi tự bấm mở
    if (chiCho) {
      const tr = sc.treo.find((x) => x.pId === chiCho && song(W.ngId(x.pId)) && (!x.qId || song(W.ngId(x.qId))));
      if (tr) return taoCanhSc(tr.kind, tr.key, tr.idx, W.ngId(tr.pId), tr.qId ? W.ngId(tr.qId) : null);
    }
    // 2. Cảnh sống chung chưa xem của 10 tán tu cũ
    for (const p of a) {
      if (chiCho && p.id !== chiCho) continue;
      if (!p.lk0 || !SC[p.lk0]) continue;
      const ds = SC[p.lk0];
      ds.forEach((d, idx) => { if (!sc.da[d.id]) ungVien.push({ kind: "sc", key: p.lk0, idx, p, q: null, uu: d.loai === "cai" ? 3 : d.loai === "cuu" || d.loai === "bo" ? 2 : 1 }); });
    }
    // 3. Quan hệ giữa người trong nhà: hợp, ghét, ghen
    if (a.length >= 2) {
      for (const { c, p, q } of timCap(a, HOP)) {
        if (chiCho && p.id !== chiCho && q.id !== chiCho) continue;
        const k = c.a + "_" + c.b;
        c.canh.forEach((_, idx) => { const id = "hop_" + k + "_" + idx; if (!sc.da[id]) ungVien.push({ kind: "hop", key: k, idx, p, q, uu: 4 }); });
      }
      for (const { c, p, q } of timCap(a, GHET)) {
        if (chiCho && p.id !== chiCho && q.id !== chiCho) continue;
        const k = c.a + "_" + c.b;
        c.canh.forEach((_, idx) => { const id = "ghet_" + k + "_" + idx; if (!sc.da[id]) ungVien.push({ kind: "ghet", key: k, idx, p, q, uu: 4 }); });
      }
      for (const { g, p, q } of timGhen(a)) {
        if (chiCho && p.id !== chiCho && q.id !== chiCho) continue;
        const l = L(), last = sc.ghen[p.id] || -99;
        if (!chiCho && l.luot - last < 10) continue;
        g.canh.forEach((_, idx) => { const id = "ghen_" + g.ai + "_" + idx; if (!sc.da[id]) ungVien.push({ kind: "ghen", key: g.ai, idx, p, q, uu: 5 }); });
      }
    }
    if (!ungVien.length) return null;
    // ưu tiên có quan hệ đặc biệt hoặc cảnh chưa xem
    const maxUu = Math.max(...ungVien.map((x) => x.uu));
    const nhom = ungVien.filter((x) => x.uu >= Math.max(1, maxUu - 2));
    const chon = pick(nhom);
    return taoCanhSc(chon.kind, chon.key, chon.idx, chon.p, chon.q);
  }

  function chuyenNha() {
    const a = H.trongNha ? H.trongNha() : H.nha();
    if (!a.length) return false;
    const c = chonCanhNha(null);
    if (!c) return false;
    const s = H.lk();
    s.nhaL = L().luot + ri(12, 20);
    S().hang.push(c);
    return true;
  }

  G.scChon = (kind, key, idx, pId, qId, j) => {
    const p = W.ngId(pId), q = qId ? W.ngId(qId) : null, l = L(), s = H.lk(), sc = scState();
    if (!p) return G.tiep();
    const idMuc = kind === "sc" ? (SC[key] && SC[key][idx] && SC[key][idx].id) : kind + "_" + key + "_" + idx;
    if (j === 9) {
      if (!sc.treo.some((x) => x.kind === kind && x.key === key && x.idx === idx && x.pId === pId)) {
        sc.treo.push({ kind, key, idx, pId, qId: qId || "" });
      }
      s.nhaL = l.luot + ri(6, 10);
      return kq(chu("Chuyện với {P} tạm gác lại. Không ai giục ngươi quyết ngay.", p), [["Để sau", 1]], { ai: "ng:" + pId });
    }
    let d;
    if (kind === "sc") d = SC[key] && SC[key][idx];
    else if (kind === "hop") d = (HOP.find((x) => x.a + "_" + x.b === key) || {}).canh?.[idx];
    else if (kind === "ghet") d = (GHET.find((x) => x.a + "_" + x.b === key) || {}).canh?.[idx];
    else if (kind === "ghen") d = (GHEN.find((x) => x.ai === key) || {}).canh?.[idx];
    const x = d && d.l && d.l[j];
    if (!x) return G.tiep();
    const g = tien(x[3]);
    if (g && l.lt < g) return G.tiep();
    sc.treo = sc.treo.filter((t) => !(t.kind === kind && t.key === key && t.idx === idx && t.pId === pId));
    if (idMuc) sc.da[idMuc] = l.luot || 1;
    if (kind === "ghen") sc.ghen[pId] = l.luot || 1;
    W.ctx().ng = p.id;
    const ch = x[3] ? W.ap(x[3]) : [];
    const qh0 = W.qh(p);
    if (x[4]) W.themQh(p, x[4]);
    const dp = W.qh(p) - qh0;
    if (dp) ch.push([p.ten + (dp > 0 ? " thân hơn" : " xa cách hơn"), dp > 0 ? 1 : 0]);
    if (q) {
      const qh1 = W.qh(q);
      if (x[5]) W.themQh(q, x[5]);
      const dq = W.qh(q) - qh1;
      if (dq) ch.push([q.ten + (dq > 0 ? " thân hơn" : " xa cách hơn"), dq > 0 ? 1 : 0]);
      if (x[6]) {
        themQhCap(p.id, q.id, x[6]);
        ch.push([p.ten + " và " + q.ten + (x[6] > 0 ? " hoà hợp hơn" : " căng thẳng hơn"), x[6] > 0 ? 1 : 0]);
      }
    }
    const o = kind === "sc" ? x[5] : null;
    if (o && o.roi) {
      H.ra(p);
      ch.push([p.ten + " dọn đi", 0]);
    }
    return kq(chu(x[2], p, { A: p.ten, B2: q ? q.ten : "" }), ch, { ai: "ng:" + pId });
  };

  function gopThem(a) {
    if (!a || a.length < 2) return "";
    const capHop = timCap(a, HOP);
    if (capHop.length && may(40)) {
      const { p, q } = pick(capHop);
      if (qhCap(p.id, q.id) >= 0) {
        W.ap("ll+1 hoi+8");
        return ". " + p.ten + " và " + q.ten + " hợp ý nhau, sân nhà êm ấm hẳn";
      }
    }
    const capGhet = timCap(a, GHET);
    if (capGhet.length && may(25)) {
      const { p, q } = pick(capGhet);
      if (qhCap(p.id, q.id) <= -15) return ". " + p.ten + " và " + q.ten + " vẫn lạnh mặt với nhau";
    }
    return "";
  }

  /* ---------- xem quan hệ trong nhà ---------- */
  const qhTrongNha = (p) => {
    const a = H.trongNha ? H.trongNha() : H.nha(), ds = [];
    if (!p || !p.lk0) return ds;
    for (const q of a) {
      if (q.id === p.id || !q.lk0) continue;
      if (HOP.some((c) => (c.a === p.lk0 && c.b === q.lk0) || (c.b === p.lk0 && c.a === q.lk0))) ds.push("hợp với " + q.ten);
      else if (GHET.some((c) => (c.a === p.lk0 && c.b === q.lk0) || (c.b === p.lk0 && c.a === q.lk0))) ds.push("không hợp với " + q.ten);
    }
    if (a.length >= 2 && GHEN.some((g) => g.ai === p.lk0)) ds.push("dễ ghen khi nhà đông người");
    return ds;
  };
  const coChuyenNha = (id) => {
    const p = W.ngId(id);
    if (!song(p) || !H.oCung(id)) return false;
    const sc = scState();
    if (sc.treo.some((x) => x.pId === id)) return true;
    if (p.lk0 && SC[p.lk0] && SC[p.lk0].some((d) => !sc.da[d.id])) return true;
    const a = H.trongNha ? H.trongNha() : H.nha();
    if (a.length >= 2) {
      for (const { c, p: x, q: y } of timCap(a, HOP)) if ((x.id === id || y.id === id) && c.canh.some((_, idx) => !sc.da["hop_" + c.a + "_" + c.b + "_" + idx])) return true;
      for (const { c, p: x, q: y } of timCap(a, GHET)) if ((x.id === id || y.id === id) && c.canh.some((_, idx) => !sc.da["ghet_" + c.a + "_" + c.b + "_" + idx])) return true;
      for (const { g, p: x } of timGhen(a)) if (x.id === id && g.canh.some((_, idx) => !sc.da["ghen_" + g.ai + "_" + idx])) return true;
    }
    return false;
  };

  f.scMo = (id) => {
    if (S().canh) return null;
    const c = chonCanhNha(id);
    if (!c) return null;
    S().canh = c;
    return c;
  };

  /* ---------- giao diện nhỏ gọn ---------- */
  (root.TKMOD = root.TKMOD || []).push((U) => {
    const { TO, nut, esc } = U, ng0 = TO.ng, nguoi0 = TO.nguoi;
    if (ng0) TO.ng = function (id) {
      const r = ng0.apply(this, arguments);
      try {
        const p = W.ngId(id);
        if (!song(p) || !Array.isArray(r)) return r;
        const d = p.lk0 && DL.LK[p.lk0];
        let info = "";
        if (d) {
          const q = H.lk().p[id];
          const lo = H.oCung(id) || (q && q.h >= 2);
          if (lo && d.biMat) info += '<p class="gt"><b>Bí mật:</b> ' + esc(d.biMat) + "</p>";
          if (lo && d.monNo) info += '<p class="gt"><b>Món nợ:</b> ' + esc(d.monNo) + "</p>";
        }
        if (H.oCung(id)) {
          const qhs = qhTrongNha(p);
          if (qhs.length) info += '<p class="gt"><b>Trong nhà:</b> ' + esc(qhs.join(" · ")) + ".</p>";
          if (coChuyenNha(id)) {
            const b = nut("viecm|scMo|" + id, "Chuyện trong nhà", "Nói chuyện cùng " + esc(p.ten));
            const i = r[1].indexOf('<div class="viec">');
            if (i >= 0) r[1] = r[1].slice(0, i + 18) + b + r[1].slice(i + 18);
          }
        }
        if (info) {
          const j = r[1].indexOf('<div class="viec">');
          r[1] = j >= 0 ? r[1].slice(0, j) + info + r[1].slice(j) : r[1] + info;
        }
      } catch (e) { loi(e); }
      return r;
    };
    if (nguoi0) TO.nguoi = function () {
      const r = nguoi0.apply(this, arguments);
      try {
        const a = H.trongNha ? H.trongNha() : H.nha();
        if (a.length < 2 || !Array.isArray(r)) return r;
        const ghi = [];
        for (const { c, p, q } of timCap(a, HOP)) ghi.push(p.ten + " hợp " + q.ten);
        for (const { c, p, q } of timCap(a, GHET)) ghi.push(p.ten + " khắc " + q.ten);
        for (const { g, p } of timGhen(a)) ghi.push(p.ten + " dễ ghen");
        if (ghi.length) {
          const dong = '<p class="gt">' + esc(ghi.slice(0, 3).join(" · ")) + ".</p>";
          r[1] = r[1].replace('</div><div class="nmo">', dong + '</div><div class="nmo">');
        }
      } catch (e) { loi(e); }
      return r;
    };
  });

  const K = {
    LK_MOI,
    NGHE_MOI,
    NGHE_DOI,
    GIONG,
    SC,
    HOP,
    GHET,
    GHEN,
    scState,
    qhCap,
    chuyenNha,
    chonCanhNha,
    taoCanhSc,
    gopThem,
    qhTrongNha,
    coChuyenNha,
  };
  root.TKSC = K;
  if (typeof module !== "undefined") module.exports = K;
})(typeof window !== "undefined" ? window : globalThis);
