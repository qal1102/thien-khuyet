/* Thiên Khuyết: hai mươi quyển. Cốt truyện gốc nằm ở truyen.js (TKX.CH), ở đây là phần nối: mỗi quyển hỏi một câu, thiếu một vật,
   có một kẻ đang giữ nó, và trả lại một lớp sự thật về trời. Chuyện dài của chuyendai.js là đường đi của quyển cùng cảnh giới. */
(function (root) {
  "use strict";
  const Q = [];

  Q[0] = {
    ten: "Mảnh trời rơi", cau: "Thứ vừa rơi từ trên trời xuống là gì?", nen: "nui", tranh: "troi",
    vat: ["Trúc Cơ Đan", "Không có nó, mười người Trúc Cơ thì chín người nát đan điền."],
    mo: [
      ["", "Đêm sau ngày trắc linh, trời nứt thêm một khe nhỏ bằng sợi tóc. Cả thiên hạ đang ngủ, không ai thấy. Trừ ngươi, vì ngươi không ngủ được."],
      ["", "Chỗ thủng trên trời ấy người ta gọi là Thiên Khuyết. Linh khí từ đó rót xuống đã ba nghìn năm, nên ai tu hành cũng quay mặt về phía nó mà lạy. Sách vỡ lòng dạy rằng đó là ơn của trời."],
      ["", "Có thứ gì rơi xuống sân, không một tiếng động. Một mảnh trời, to bằng bàn tay. Bên trong vẫn còn mây bay."],
      ["huyentran", "Lão quét sân vung chổi một cái, gạt nó vào đống lá. \"Đừng nhìn lâu. Ngươi nhìn nó thì nó cũng nhìn ngươi.\""],
      ["T", "\"Cái gì vậy?\""],
      ["huyentran", "\"Rác. Lâu lâu trên kia lại rụng xuống một miếng.\" Lão chống chổi, ngó ngươi từ đầu tới chân. \"Muốn biết thì Trúc Cơ đi đã. Dưới Trúc Cơ mà biết chuyện này, sống không quá ba ngày.\""],
    ],
    moHd: [
      ["", "Đêm sau ngày kiểm tra linh căn, trời nứt thêm một khe nhỏ bằng sợi tóc. Cả thành phố đang lướt điện thoại, không ai thấy. Trừ ngươi, vì ngươi đang nằm trên sân thượng cho mát."],
      ["", "Chỗ thủng trên trời ấy gọi là Thiên Khuyết, có từ trước khi có sách sử. Linh khí từ đó rò xuống. Đài khí tượng bảo hiện tượng tự nhiên, bà bán hoa đầu hẻm bảo ơn trời."],
      ["", "Có thứ gì rơi xuống mái tôn, không một tiếng động. Một mảnh trời, to bằng bàn tay. Bên trong vẫn còn mây bay."],
      ["huyentran", "Bác lao công vung chổi một cái, gạt nó vào túi rác. \"Đừng nhìn lâu. Cháu nhìn nó thì nó cũng nhìn cháu.\""],
      ["T", "\"Cái gì vậy bác?\""],
      ["huyentran", "\"Rác. Lâu lâu trên kia lại rụng xuống một miếng.\" Bác ngó ngươi từ đầu tới chân. \"Muốn biết thì Trúc Cơ đi đã. Dưới Trúc Cơ mà biết chuyện này, sống không quá ba ngày.\""],
    ],
    can: "Muốn Trúc Cơ phải có Trúc Cơ Đan. Mỗi khoá {P} chỉ luyện được đúng một viên, dành cho người đứng đầu đại bỉ. Triệu Khải đã nói với cả khoá rằng viên ấy là của hắn.",
    canTan: "Muốn Trúc Cơ phải có Trúc Cơ Đan, mà đan thì tông môn giữ hết. Viên duy nhất năm nay lọt ra ngoài nằm trong tay Triệu Khải, kẻ vừa đứng đầu ngoại môn của một tông gần đây.",
    tin: { o: ["tran", "thanh"], ai: "kimbat", x: "Kim Bất Hoán nằm dài trên xe hàng, mũ úp lên mặt. \"Hỏi Triệu Khải à? Tin này không rẻ. Đắt vì nó buồn cười.\"", nhuoc: "\"Trận nào hắn cũng mở đầu bằng cùng một cú đấm thẳng. Đấm hụt là đứng ngẩn ra mất một nhịp. Đừng bảo ai là ta bán.\"" },
    trum: { t: "Triệu Khải và viên đan", o: ["tran", "thanh"], muc: "Giành Trúc Cơ Đan từ tay Triệu Khải", lines: [["", "Triệu Khải đứng mặc cả trước cửa tiệm thuốc, trong tay là một cái bình ngọc. Hắn được viên đan đã lâu mà chưa dám nuốt: nuốt hỏng là nát đan điền. Hắn định bán."], ["trieukhai", "\"Lại là ngươi? Muốn thì giành. Thua thì đừng có khóc.\""]] },
    thang: [
      ["", "Triệu Khải nằm dưới đất, nhổ ra một cái răng. Bình ngọc lăn tới chân ngươi."],
      ["cophong", "Trên lầu có người gấp quạt lại. Cố Trường Phong, thiếu chủ Cố gia, nhìn ngươi như nhìn một món hàng đặt sai chỗ. \"{T}. Ta nhớ mặt ngươi rồi.\""],
      ["huyentran", "Đêm ấy lão quét sân moi trong đống lá ra mảnh trời, dúi vào tay ngươi. \"Giữ giùm lão. Cố gia mua thứ này bằng giá một toà thành. Còn họ mua cho ai thì lão không nói.\""],
    ],
    thangNm: [
      ["cophong", "Trên khán đài có người gấp quạt lại. Cố Trường Phong, thiếu chủ Cố gia, nhìn ngươi như nhìn một món hàng đặt sai chỗ. \"{T}. Ta nhớ mặt ngươi rồi.\""],
      ["huyentran", "Đêm ấy lão quét sân moi trong đống lá ra mảnh trời, dúi vào tay ngươi. \"Giữ giùm lão. Cố gia mua thứ này bằng giá một toà thành. Còn họ mua cho ai thì lão không nói.\""],
    ],
    /* nối với cảnh mở đầu của từng xuất thân */
    goc: {
      "Từ hôn": "Đứng cạnh hắn là Tô Khuynh Thành. Nàng nhìn ngươi rồi quay mặt đi, tay vẫn nắm mép tờ hôn thư đã xé.",
      "Diệt môn": "Hắn quay lưng bước xuống cầu thang. Mũi ủng của hắn thêu một chữ Cố. Ngươi đã nhìn chữ ấy một lần rồi, qua khe tay của một người chết.",
      "Rơi vực": "Tên hầu đi sau hắn trông thấy ngươi thì đánh rơi khay trà. Ngươi nhận ra bàn tay ấy. Nó từng đẩy ngươi xuống vực.",
      "Tỉnh mộng": "Trong giấc mơ hôm trắc linh, có kẻ đứng khắc hai chữ Phế Vật lên bia mộ ngươi. Hôm nay ngươi mới thấy rõ mặt kẻ ấy.",
      "Từ hôn, có livestream": "Đứng cạnh hắn là Tô Khuynh Thành. Nàng hạ điện thoại xuống, lần đầu tiên không quay phim.",
      "Tai nạn": "Hắn xoay chìa khoá phi kiếm trên ngón tay. Đầu xe móp một góc, đúng bằng cái vai của ngươi.",
    },
    kyuc: "Đau. Có người xé ta ra. Tay người ấy run, vừa xé vừa xin lỗi.",
    biet: "Mảnh trời nhớ được. Có người đã xé trời, và người ấy vừa xé vừa khóc.",
    tre: "Triệu Khải nhờ người bắn tiếng: hắn đã tìm được khách, vài hôm nữa là giao bình ngọc.",
    cast: { trieukhai: "Ngoại môn đệ nhất, đang giữ viên đan duy nhất", cophong: "Thiếu chủ Cố gia, đi thu mua mảnh trời", huyentran: "Quét sân, quét cả thứ rơi từ trên trời" },
  };

  Q[1] = {
    cau: "Ai đã xé trời, và vì sao?", nen: "mo", tranh: "vancot", cd: "giay",
    vat: ["Cổ Đế Đan Quyết", "Phép kết đan của một vị đế đã chết, chôn cùng xương ông ta trong Vạn Cốt Bí Cảnh."],
    moTan: { 0: ["", "Trúc Cơ thành công. Tán tu mà Trúc Cơ, cả vùng đếm chưa hết một bàn tay. Đúng lúc Vạn Cốt Bí Cảnh trăm năm mở một lần, cửa mở cho bất cứ ai dám vào."] },
    can: "Kim đan kết theo sách bán ngoài chợ chỉ là đan rỗng. Cổ Đế Đan Quyết nằm trong Vạn Cốt Bí Cảnh, và Cố Trường Phong cũng đang nhắm nó.",
    cdMo: "Bí cảnh còn chưa mở. Mà dạo này, đi tới đâu cũng có người nhìn ngươi như gặp ma.",
    cdNoi: [["", "Dưới đáy hòm của lão gấp giấy có một tờ hẹn: \"Thế thân một cái, giao trước ngày bí cảnh mở. Dùng để chịu sét thay lúc kết đan.\" Tên người đặt viết rất đẹp: Cố Trường Phong."], ["T", "\"Thì ra ngươi định kết đan bằng mạng của ta.\""]],
    giua: { t: "Cửa Vạn Cốt Bí Cảnh", o: ["bi", "mo", "di"] },
    tin: { o: ["quan", "thanh", "tran"], ai: "hongloan", x: "Quán rượu chật cứng người chờ bí cảnh. Một cô gái áo đỏ ngồi một mình một bàn, không ai dám ngồi cạnh. \"Hỏi thăm Cố Trường Phong? Tiểu lang quân, gan ngươi để ở nhà rồi à?\"", nhuoc: "\"Sau gáy hắn có một vết bớt hình bàn tay. Lúc hắn đuối sức, bàn tay ấy đánh thay hắn. Đừng cho nó kịp nắm lại.\"" },
    trum: { t: "Cố Trường Phong chờ ở phòng trong cùng", o: ["bi", "mo"] },
    thangThem: [["", "Vị đế đã chết ngồi trên ngai xương, tay phải đặt lên một cuốn sách đá, tay trái nắm chặt. Ngươi gỡ từng ngón tay ra. Bên trong là một mảnh trời."]],
    kyuc: "Người ấy ôm ta nhảy xuống. Dưới này tối lắm, người ta sống trăm năm rồi chết như cỏ. Người ấy bảo: chia cho họ một ít. Phía sau có tám cái bóng đuổi theo.",
    biet: "Kẻ xé trời là Khuyết Đế, một trong chín Thiên Chủ. Ông xé tầng trời của mình để linh khí lọt xuống cho người dưới đất.",
    tre: "Người của Cố gia đã vào bí cảnh trước ngươi. Họ dựng cờ ở từng ngã rẽ, để lại xác ở từng ngã rẽ.",
    cast: { cophong: "Đặt làm một thế thân mang mặt ngươi để chịu sét thay", lacbang: "Cũng vào bí cảnh, dặn ngươi đừng chết", thietmac: "Dặn ngươi đừng tin ai, trừ y", hongloan: "Người Ma môn, biết hơi nhiều về Cố gia" },
  };

  Q[2] = {
    cau: "Ai đã khắc chữ dưới đáy Đế Trì?", nen: "vodai", tranh: "detri", cd: "gieng",
    vat: ["Đế Trì Thuỷ", "Nguyên anh mới kết như trẻ sơ sinh, phải có nước Đế Trì mà tắm. Mỗi kỳ chỉ múc được bảy gáo."],
    moTan: { 0: ["", "Kết Đan. Kim đan của ngươi có chín đường vân. Chẳng có tông chủ nào ra đón, chỉ có con chó đầu xóm sủa ba tiếng rồi nằm xuống."] },
    can: "Nguyên Anh cần Đế Trì Thuỷ, mà cả bảy gáo đều về tay người đứng đầu Thiên Kiêu Hội. Người ai cũng tin sẽ đứng đầu là đế tử Tư Đồ Vấn.",
    cdMo: "Hội còn lâu mới mở. Kim Bất Hoán lại kể một chuyện lạ: có cái giếng quê, nước cũng mùi y như Đế Trì.",
    cdNoi: [["", "Trước khi đi, ngươi soi đuốc xuống giếng lần cuối. Trên vách đá sát mép nước có một chữ khắc tay, nét nghiêng về bên trái: ĐỪNG. Chỉ một chữ. Đá chỗ sau đó đã vỡ mất."], ["T", "Ngươi nhìn nó rất lâu. Nét chữ ấy quen tới mức khó chịu."]],
    giua: { t: "Tửu lâu Trung Châu", o: ["quan", "thanh", "kinh"] },
    tin: { o: ["thanh", "kinh", "cho"], ai: "kimbat", x: "Kim Bất Hoán đang chép tỉ lệ cược lên tường, tay dính mực tới khuỷu. \"Muốn biết về Tư Đồ Vấn? Cả sòng này đang trông vào việc không ai biết đấy.\"", nhuoc: "\"Hắn nói dùng một tay là dùng một tay thật. Tay trái hắn gãy từ bé, nối lại lệch, trời trở gió là đau. Ngày hội hôm ấy, ta xem rồi, gió đông bắc.\"" },
    trum: { t: "Chung kết Thiên Kiêu Hội", o: ["kinh", "thanh"] },
    thangThem: [["", "Ngươi lặn xuống đáy Đế Trì. Ba chữ ấy khắc bằng ngón tay, nét nghiêng về bên trái, giống hệt chữ dưới giếng. Trong nét cuối cùng của chữ TRÊN kẹt một mảnh trời."]],
    kyuc: "Ta nằm dưới nước đã lâu. Có một người lặn xuống, khắc ba chữ, khóc trong nước nên không ai biết. Khắc xong thì người ấy tự chẻ mình làm đôi.",
    biet: "Từng có người lên tới trên cùng rồi quay về, khắc lại lời dặn: ĐỪNG LÊN TRÊN.",
    tre: "Danh sách Thiên Kiêu Hội đã dán. Tên ngươi nằm dòng cuối, bên cạnh có người viết thêm bằng than: cho đủ số.",
    cast: { tudo: "Đế tử Trung Châu, nói đánh ngươi bằng một tay", kimbat: "Mở sòng cược, đặt cả gia sản vào ngươi", hongloan: "Đi đâu cũng gặp, lần nào cũng đang định giết ai đó" },
  };

  Q[3] = {
    cau: "Mùa mà bọn chúng nhắc tới là mùa gì?", nen: "chien", tranh: "huyetnhat", cd: "co",
    vat: ["Dưỡng Hồn Mộc", "Hoá Thần là đưa hồn ra khỏi xác. Không có gỗ này giữ chỗ, hồn đi không biết đường về. Quan tài của Huyết Ma Lão Tổ đóng bằng đúng thứ gỗ ấy."],
    moTan: { 0: ["", "Nguyên Anh xuất khiếu. Từ trên cao, ngươi thấy phía tây có một mặt trời thứ hai, màu máu, đang bay tới đúng thôn ngươi lớn lên."] },
    can: "Muốn Hoá Thần phải có Dưỡng Hồn Mộc. Miếng cuối cùng ở Nhân Giới là cỗ quan tài mà Huyết Ma Lão Tổ đang nằm, và lão thì đang bay về phía ngươi.",
    cdMo: "Mặt trời máu bay rất chậm, như thể có người đang cân nhắc nên đặt nó xuống đâu. Cùng lúc ấy, thành quách bắt đầu đổi chủ chỉ sau một đêm.",
    cdNoi: [["", "Trên bàn cờ còn sót một quân đen, hình cỗ quan tài. Dưới đế khắc hai chữ nhỏ: tới mùa."], ["T", "\"Mùa gì?\" Không ai trả lời. Hai lão đi rồi, dấu giày trên bụi chỉ có chiều đi lên."]],
    giua: { t: "Trận hộ sơn vỡ tầng thứ sáu", o: "nha", tTan: "Đêm trước khi mặt trời máu tới" },
    giuaTan: { 0: ["", "Mặt trời máu đã tới đầu núi. Đường Linh Nhi chạy ra đứng giữa sân, phong ấn trên trán rực lửa."] },
    tin: { o: ["chua", "di", "mo", "thanh"], ai: "uyennhi", x: "Mộc Uyển Nhi đang nếm một ít máu khô trên đầu ngón tay, gật gù. \"Máu của lão ma này năm trăm năm rồi chưa đông. Ngươi có muốn biết vì sao không?\"", nhuoc: "\"Vì lão không dám để nó đông. Lão sợ lạnh. Trận hàn băng, nước giếng đá, gì cũng được. Đánh nhanh lúc lão còn đang run.\"" },
    trum: { t: "Huyết Nhật tới đầu núi", o: "nha" },
    bossTan: [["huyetma", "\"Nguyên Anh mới kết mà dám chắn đường bản tổ? Ngon. Nguyên Anh non là ngon nhất.\""], ["", "Sau lưng ngươi là một cái thôn, vài chục nóc nhà. Không ai chạy. Có người còn đang nấu cơm."], ["T", "\"Lão già, răng ngươi cũng chẳng còn bao nhiêu.\""]],
    thangThem: [["huyentran", "\"Linh khí là cám. Tu sĩ là lứa nuôi. Mùa là lúc trên kia xuống bắt.\" Lão cạy từ nắp quan tài ra một mảnh trời, chùi vào áo rồi đưa ngươi. \"Lão chỉ dám nói tới đây. Nói nữa là nó nghe thấy.\""]],
    kyuc: "Có tiếng chuông. Lần nào chuông điểm đủ chín tiếng thì những người bay cao nhất cũng biến mất. Sau đó phía trên có mùi bếp.",
    biet: "Linh khí rót xuống là để nuôi. Cứ tới mùa, những người tu cao nhất bị bắt đi.",
    tre: "Mặt trời máu đã che mất một góc trời. Trong thôn, trẻ con được dặn không được nhìn về phía tây.",
    cast: { huyetma: "Nằm quan tài năm trăm năm, có người họ Cố mở nắp", linhnhi: "Trong người có thứ gì đó muốn chui ra", cophong: "Đổi phong ấn lấy đầu của ngươi", huyentran: "Bỏ chổi xuống, lần đầu đứng thẳng lưng" },
  };

  Q[4] = {
    cau: "Vì sao người đã lên thì không ai về?", nen: "nui", tranh: "dangthien", cd: "vach",
    vat: ["Phi Thăng Lệnh", "Nhân Giới chỉ có chín tấm. Tám tấm đã theo người ta lên trời, tấm cuối nằm trong tay Thủ Lộ Tôn Giả."],
    can: "Cửa trời chỉ mở cho người cầm Phi Thăng Lệnh. Thủ Lộ Tôn Giả ngồi giữ tấm cuối cùng ở bậc thang cao nhất, tám nghìn năm nay chưa đưa cho ai.",
    cdMo: "Từ hôm lão nói câu ấy, đêm nào ngươi cũng nghe tiếng gõ. Từ phía bên kia bầu trời.",
    cdNoi: [["", "Vách đã lặng. Trên tường còn in một bàn tay, ngón nào cũng mòn trơ xương, ấn từ phía bên kia sang. Bên dưới có người viết vội: \"Bên này không có tiên. Chỉ có mỏ.\""]],
    giua: { t: "Đêm trước khi đi", o: "nha" },
    tin: { o: ["an", "ben", "di"], ai: "nguong", x: "Ngư Ông buông câu xuống một cái ao cạn. \"Suỵt. Hỏi lão gác thang mây hả? Ta quen. Hồi trẻ hai đứa cùng leo. Tới bậc cuối thì ta đi xuống, nó ngồi lại.\"", nhuoc: "\"Nó không muốn thắng ngươi đâu. Nó chỉ muốn chắc là ngươi lên đó không chết ngay. Đánh thật, đừng giữ sức. Giữ sức là nó giận.\"" },
    trum: { t: "Bậc thang mây cuối cùng", o: ["cam", "an", "di"] },
    thangThem: [["thulo", "Ông ta tháo tấm lệnh trên cổ, kẹp thêm một mảnh trời. \"Ba nghìn sáu trăm mười bảy người lên. Chỉ một người xuống. Người ấy đi bộ xuống, cầm theo cái chổi.\""], ["T", "Ngươi quay lại nhìn về phía sơn môn. Có người đang quét lá."]],
    kyuc: "Ta đếm người đi lên: ba nghìn sáu trăm mười bảy. Ta đếm người đi xuống: một. Người ấy đi rất chậm, vừa đi vừa quét bậc thang.",
    biet: "Lão quét sân Huyền Trần Tử là người duy nhất từng từ trên ấy quay về.",
    tre: "Thang mây thấp xuống một bậc. Thủ Lộ Tôn Giả nhìn về phía ngươi, ngáp.",
    cast: { huyentran: "\"Ngươi nuôi heo bao giờ chưa?\"", thulo: "Tám nghìn năm chỉ nói một câu: quay về đi", thietmac: "Tu chậm, nhưng hứa sẽ lên", lacbang: "Không nói gì, chỉ gói cho ngươi một bình đan" },
  };

  Q[5] = {
    cau: "Người ta nộp cống cho ai?", nen: "dong", tranh: "khoang", cd: "moso9", can5: "mach",
    vat: ["Một linh mạch của mình", "Ở Linh Giới linh khí đều có chủ. Không giữ được một linh mạch thì không ai cho ngươi thở mà đột phá."],
    can: "Muốn lên Hợp Thể phải đang giữ một linh mạch. Mạch gần nhất nằm dưới Linh Khoáng, và Hắc Giao Vương coi cả mỏ lẫn người trong mỏ là của nó.",
    cdNoi: [["", "Trong sổ của mỏ, dòng đầu mỗi trang đều ghi cùng một câu: \"Trại số chín, thu đủ.\" Ngươi hỏi trại số chín ở đâu. Người giữ sổ nhìn ngươi, rồi chỉ xuống chân: hạ giới."]],
    giua: { t: "Nửa đêm dưới đáy mỏ", o: ["khoang"] },
    tin: { o: ["quan", "tran", "cho"], ai: "kimbat", x: "Giữa chợ Linh Giới có người rao bán vé về quê. Kim Bất Hoán. \"Huynh đệ! Ta lên đây ba tháng, bị bắt đi đào mỏ hai lần, bán được cho giám công bốn cái cuốc.\"", nhuoc: "\"Con giao ấy cứ rằm là lột da, dưới cằm có một vạt vảy mới, mềm như đậu phụ. Hôm nay mười bốn.\"" },
    trum: { t: "Hắc Giao Vương", o: ["khoang"] },
    thangThem: [["", "Ngươi đọc lại cái tên đầu danh sách ba lần. Lão quét sân của {P}, vạn năm trước, là món cống đầu tiên. Và là món duy nhất trốn được."]],
    biet: "Linh Giới chỉ là cái chuồng to hơn. Người phi thăng bị ghi vào danh sách nộp cống lên Tiên Giới.",
    tre: "Giám công đi điểm danh, gọi tới số của ngươi thì dừng lại, khoanh một vòng đỏ.",
    cast: { hacgiao: "Giám công Linh Khoáng, đóng nô ấn cho người mới lên", kimbat: "Lên Linh Giới bán cuốc", huyentran: "Tên đứng đầu danh sách nộp cống" },
  };

  Q[6] = {
    cau: "Thứ gì đứng sau lưng Cố Trường Phong?", nen: "chien", tranh: "nhapma", can5: "mach",
    vat: ["Giữ được một linh mạch", "Toà thành cho người phi thăng của ngươi đứng trên linh mạch này. Mất mạch là mất thành."],
    can: "Muốn lên Đại Thừa vẫn phải giữ được linh mạch dưới chân. Cố Trường Phong đang ăn dần từng người ngươi quen để tới gần nó.",
    giua: { t: "Người quỳ ngoài cổng thành", o: ["thanh", "kinh"] },
    tin: { o: ["thanh", "duoc", "chua"], ai: "khuynhthanh", x: "Tô Khuynh Thành ngồi trong góc y quán, tự băng lấy vết cắn trên vai. \"Ngươi muốn hỏi về hắn. Ta lớn lên cùng hắn. Hỏi đi.\"", nhuoc: "\"Hắn ăn linh căn của ai thì nhớ luôn nỗi sợ của người đó. Ba trăm người. Ba trăm nỗi sợ. Hắn sợ tiếng trẻ con khóc, sợ mưa, sợ cả gà. Cứ gọi tên từng người ra.\"" },
    trum: { t: "Cố Trường Phong, lần thứ hai", o: ["ma", "cam", "sao"] },
    thangThem: [["", "Trong đám tro còn lại một mảnh trời, vẫn ấm như vừa rời khỏi tay người. Trên mảnh trời ấy in dấu một bàn tay rất lớn."]],
    kyuc: "Có một bàn tay hay thò xuống. Nó xoa đầu những đứa trẻ giỏi nhất, rồi nói thầm: ghét nó đi, càng ghét thì ngươi càng mau lớn.",
    biet: "Có bàn tay từ trên cao nuôi thù hận giữa các thiên tài, để họ lớn nhanh hơn.",
    tre: "Lại thêm một nhà tắt đèn. Trên cửa có người viết tên ngươi bằng máu, nắn nót như tập viết.",
    cast: { cophong: "Ăn linh căn của ba trăm thiên kiêu để đuổi kịp ngươi", khuynhthanh: "Cả nhà bị hắn ăn, quỳ xin một chỗ đứng", linhnhi: "Đêm nào cũng mơ thấy lửa" },
  };

  Q[7] = {
    cau: "Ai bảo hai bên phải đánh nhau?", nen: "chien", tranh: "vantoc", can5: "mach",
    vat: ["Hai linh mạch phương bắc", "Độ Kiếp ngốn linh khí gấp đôi. Hai mạch lớn nhất nằm trong đất của Yêu Hoàng Cửu Dạ."],
    can: "Muốn lên Độ Kiếp phải giữ hai linh mạch. Thắng trận Vạn Tộc thì yêu tộc lui về bắc, để lại cả hai.",
    giua: { t: "Sứ giả tới một mình", o: ["tran", "thanh", "ben"] },
    tin: { o: ["thon", "quan", "thanh"], ai: "hongloan", x: "Hồng Loan ngồi vắt vẻo trên bản đồ quân cơ, chân đung đưa ngay chỗ đại doanh yêu tộc. \"Tỷ tỷ vừa đi dạo ngang nhà lão hồ ly về. Muốn nghe không?\"", nhuoc: "\"Chín cái đuôi là chín cái mạng, đúng. Nhưng mỗi cái mạng chỉ dùng được một chiêu. Đếm đuôi đi, tới cái thứ tám thì hẵng tung hết.\"" },
    trum: { t: "Vạn Tộc Chiến Trường", o: ["cam", "sao"] },
    biet: "Chiến tranh giữa các tộc là do Tiên Giới bày ra. Đánh nhau thì lứa nuôi mau lớn.",
    tre: "Yêu tộc đã dời doanh lên trăm dặm. Đêm nghe tiếng hú, sáng ra mất thêm một trạm gác.",
    cast: { yeuhoang: "Cũng chán bị xem như gà chọi", hongloan: "Đặt trước tấm da hồ ly", thietmac: "Vừa phi thăng, tới nơi đúng bữa cơm" },
  };

  Q[8] = {
    cau: "Thiên kiếp cân cái gì?", nen: "loi", tranh: "dinhtroi",
    vat: ["Chỗ ngồi trên đỉnh Thiên Khuyết", "Cả Linh Giới chỉ còn một chỗ độ kiếp thành tiên được, ngay dưới mép vết nứt."],
    can: "Muốn thành tiên phải ngồi được lên đỉnh Thiên Khuyết. Dưới chân núi có một đám kiếp tu chặn đường thu phí, kẻ cầm đầu nói giọng rất quen.",
    giua: { t: "Vò rượu lúc nửa đêm", o: ["quan", "tran", "an"] },
    tin: { o: ["quan", "tran", "thanh"], ai: "thietmac", x: "Thiết Mạc ngồi ở quán dưới chân núi, trước mặt là chín cái bát không. \"Ăn cơm chưa? Ngồi xuống. Ta ở đây xem bọn chặn đường ba hôm rồi.\"", nhuoc: "\"Tên cầm đầu lúc đánh cứ lấy tay che miệng. Ta không hiểu vì sao. Ngươi nhắm vào chỗ khác là được, hắn chỉ lo giữ răng.\"" },
    trum: { t: "Quán thu phí dưới chân núi", o: ["di", "linh", "an"] },
    thangThem: [["", "Triệu Khải dẫn ngươi lên đỉnh. Từ đây với tay là chạm được mép vết nứt. Mép không lởm chởm như vẫn tưởng, mà in từng dấu ngón tay. Một mảnh trời còn mắc ở đó, chỉ cần gỡ nhẹ."]],
    kyuc: "Sét không phải ta đánh. Sét là quả cân. Họ thả xuống xem ngươi đã đủ nặng chưa.",
    biet: "Thiên kiếp là cái cân. Ai qua được tức là đã đủ lớn để bắt.",
    tre: "Quán thu phí treo bảng giá mới. Dòng cuối cùng là tên ngươi, để trống phần tiền.",
    cast: { trieukhai: "Đầu lĩnh kiếp tu, thiếu hai cái răng cửa", thietmac: "Ngồi chờ ngươi dưới chân núi" },
  };

  Q[9] = {
    cau: "Thiên Đế từng là ai?", nen: "tien", tranh: "tiendinh", cd: "hotich",
    vat: ["Tiên tịch của chính mình", "Người không có tên trong sổ Tiên Đình thì tu tới đâu cũng bị tính là hàng lậu."],
    can: "Muốn lên Huyền Tiên phải có tiên tịch. Nhận sắc phong thì làm lính mười vạn năm. Không nhận thì phải đánh gãy cờ của Tuần Thiên Tiên Tướng rồi tự tay viết tên mình.",
    cdMo: "Chưa kịp đánh nhau với ai, giấy tờ đã tới trước.",
    cdNoi: [["", "Trong kho sổ có một ngăn đã bị đốt. Còn sót đúng một góc giấy: \"...nguyên quán: hạ giới, trại số chín. Nghề cũ: đồ đệ quét sân. Nay đổi tên là: Thiên Đế.\""]],
    giua: { t: "Ông già câu cá trong chậu nước", o: ["di", "tong", "an"] },
    tin: { o: ["thanh", "kinh", "quan"], ai: "lacbang", x: "Lạc Băng Tâm đứng đợi ở cửa nam Tiên Thành, áo trắng dính bụi đường. \"Ngươi lên trễ.\" Nàng đưa cho ngươi một cuộn giấy, quay mặt đi. \"Ta tiện tay điều tra thôi.\"", nhuoc: "\"Mười vạn thiên binh chỉ nhìn cờ mà tiến lui. Cờ gãy là không ai biết phải làm gì. Đừng đánh người, đánh cái cờ.\"" },
    trum: { t: "Cờ của Tuần Thiên Tiên Tướng", o: ["kinh", "thanh"] },
    biet: "Thiên Đế cũng từ hạ giới đi lên. Hắn từng là đồ đệ quét sân, hệt như ngươi.",
    tre: "Tiên Đình gửi thêm một tờ trát. Lần này họ viết đúng tên ngươi.",
    cast: { tientuong: "Đi thu người mới lên làm thiên binh", nguong: "Câu sổ sách trong chậu nước", lacbang: "Đã lên trước, tiện tay điều tra giùm ngươi" },
  };

  Q[10] = {
    cau: "Người phi thăng mất tích đi đâu?", nen: "tien", tranh: "vantienhoi", ghe: 11,
    vat: ["Một ghế Kim Tiên", "Ghế Tiên Giới có số. Muốn ngồi thì phải có người đứng dậy."],
    can: "Muốn lên Kim Tiên phải giành được một ghế. Bạch Vô Hà đang ngồi một ghế, và ba nghìn người phi thăng mất tích đều từng uống rượu với hắn.",
    giua: { t: "Mật thất ba nghìn ngọn đèn", o: ["gia", "thanh", "di"] },
    tin: { o: ["thanh", "kinh", "quan"], ai: "uyennhi", x: "Mộc Uyển Nhi đang ngửi một chén rượu, mặt càng lúc càng nhăn. \"Rượu của Bạch Vô Hà. Ngươi uống chưa? Chưa uống thì tốt. Uống rồi thì đứng yên cho ta xem.\"", nhuoc: "\"Trong rượu có dầu đèn. Mặt hắn cũng dán bằng thứ dầu ấy. Lửa thường không ăn thua, phải dùng lửa của người bị hắn thắp. Mượn một ngọn đi.\"" },
    trum: { t: "Vạn Tiên Hội", o: ["kinh", "thanh"] },
    biet: "Người phi thăng bị luyện thành dầu đèn. Tiên Giới sáng là nhờ đốt họ.",
    tre: "Thêm hai người từ hạ giới lên hôm trước, hôm sau không ai còn nhớ tên.",
    cast: { bachvoha: "Tiên quân ai cũng mến, đích thân rót rượu cho ngươi", hongloan: "Chỉ ngửi mùi đã biết hắn là ai", uyennhi: "Đang tìm cách tắt đèn mà không tắt người" },
  };

  Q[11] = {
    cau: "Có ai chặn được một mùa gặt chưa?", nen: "muagat", tranh: "muagat", ghe: 12,
    vat: ["Một ghế Thái Ất", "Trên Kim Tiên chỉ có bốn ghế. Tiên Đình để dành một ghế cho kẻ gặt giỏi nhất."],
    can: "Muốn lên Thái Ất phải có ghế, và ghế ấy đang để dành cho Người Gặt. Hắn đang trên đường xuống Nhân Giới, xuống chỗ những người ngươi quen.",
    giua: { t: "Trăm năm đường, một ngày đi", o: ["ben", "linh", "di"] },
    tin: { o: ["an", "ben", "di"], ai: "nguong", x: "Ngư Ông thu cần, lần đầu tiên không cười. \"Tới mùa rồi. Ta câu ở đây bao nhiêu năm là để chờ xem có ai dám đứng ra giữa ruộng.\"", nhuoc: "\"Hắn không có mắt. Hắn gặt theo tiếng thở của người biết sợ. Ngươi mà không sợ thì cái liềm không biết chém vào đâu.\"" },
    trum: { t: "Chặn Người Gặt", o: ["linh", "cam", "thon"] },
    biet: "Mùa gặt chặn được. Lần đầu tiên từ khi có trời, không ai bị bắt đi.",
    tre: "Chuông Tiên Đình điểm tiếng thứ bảy. Dưới Nhân Giới, gà gáy giữa đêm.",
    cast: { nguoigat: "Không mặt, không bóng, vác liềm đi xuống", linhnhi: "Nhắn lên: trời ở đây đang thấp xuống", thietmac: "Đứng chắn trước cổng sơn môn cũ" },
  };

  Q[12] = {
    cau: "Nét chữ dưới đáy Đế Trì là của ai?", nen: "co", tranh: "mocu", ghe: 13,
    vat: ["Một ghế Đại La", "Ba ghế, một ghế bỏ trống mười hai nghìn năm. Trên lưng ghế khắc tên ngươi."],
    can: "Muốn lên Đại La phải ngồi được vào cái ghế có khắc tên mình. Muốn ngồi, phải thắng được người đã khắc nó.",
    giua: { t: "Ngôi mộ có tên ngươi", o: ["mo"] },
    tin: { o: ["chua", "di", "an"], ai: "huyentran", x: "Lão quét sân lên tới tận đây, vẫn mang theo cái chổi. Lão ngồi bên vệ đường, lần đầu tiên trông già thật. \"Con tới chỗ ấy rồi à. Lão tưởng còn lâu.\"", nhuoc: "\"Lần trước con thua vì chỉ có một mình. Nó mạnh hơn con, nhưng nó không biết gọi ai. Lúc đánh, nhớ nghĩ tới người khác.\"" },
    trum: { t: "Mở nắp quan tài", o: ["mo"] },
    thangThem: [["", "Trong quan tài chỉ còn một mảnh trời, và một mẩu giấy viết bằng nét nghiêng về bên trái, nét chữ của ngươi: \"Biết ngay là sẽ không nghe.\""]],
    kyuc: "Ta nhớ ngươi. Lần trước ngươi cũng cầm ta thế này, cũng hỏi ta câu ấy. Lần trước ngươi đi một mình.",
    biet: "Người khắc chữ dưới Đế Trì là chính ngươi, kiếp trước. Ngươi đã lên tới đỉnh một lần, rồi tự chẻ mình làm đôi để được làm lại.",
    tre: "Nắp mộ tự xê ra một gang tay. Người Giữ Mộ kê lại, càu nhàu: \"Vội gì.\"",
    cast: { giumo: "Giữ mộ cho ngươi vạn hai nghìn năm, chưa được trả lương", huyentran: "Từng dạy ngươi một lần rồi", kieptruoc: "Nằm trong mộ, chờ" },
  };

  Q[13] = {
    ten: "Con rối đứt dây", cau: "Sợi dây trên lưng mình dẫn về đâu?", nen: "vt2", tranh: "conroi", ghe: 14,
    vat: ["Một ghế Tiên Vương", "Cố Trường Phong đang ngồi đó, áo của Thiên Đế, lưng cắm đầy dây."],
    can: "Muốn lên Tiên Vương phải có ghế. Người đang ngồi là kẻ ngươi đã giết hai lần.",
    giua: { t: "\"Nếu hôm ấy ta không cười\"", o: ["an", "di", "quan"] },
    tin: { o: ["thanh", "chua", "an"], ai: "khuynhthanh", x: "Tô Khuynh Thành ngồi vá một cái áo trẻ con đã cũ. \"Áo này hồi bé của hắn. Nhà họ Cố chọn hắn từ trong bụng mẹ, ngươi biết không? Chọn rồi mới đặt tên.\"", nhuoc: "\"Có một sợi dây khác màu, chỗ xương bả vai trái. Sợi ấy hắn tự buộc, để giữ cho mình khỏi bị kéo đi hết. Đừng chém sợi ấy. Chém hết mấy sợi còn lại.\"" },
    trum: { t: "Lần thứ ba", o: ["di", "cam"] },
    biet: "Cố Trường Phong là con rối của Thiên Đế từ lúc chưa sinh. Mối thù của hai người là do người khác viết.",
    tre: "Dây trên trời căng thêm một chút. Có những người đang đi bỗng quay đầu nhìn ngươi cùng một lúc.",
    cast: { cophong: "Con rối mặc áo Thiên Đế", khuynhthanh: "Biết hắn từ lúc hắn còn biết khóc" },
  };

  Q[14] = {
    cau: "Đánh Thiên Đế bằng cách nào?", nen: "tua", tranh: "hentramnam", ghe: 15,
    vat: ["Ghế Tiên Đế", "Cả Tiên Giới chỉ có một. Thiên Đế treo nó làm thưởng cho kẻ nào giết được ngươi."],
    can: "Muốn lên Tiên Đế phải giành được chiếc ghế duy nhất. Thiên Đế đã hứa ghế ấy, cùng một cánh tay, cho Tư Đồ Vấn.",
    giua: { t: "Tiếng gõ cửa giữa đêm mưa", o: ["quan", "an", "ben"] },
    tin: { o: ["quan", "kinh", "cho"], ai: "kimbat", x: "Kim Bất Hoán bày hàng ngay dưới chân thiên cung, bán bánh nướng. \"Trận này ta không mở sòng.\" Lão im một lúc. \"Hai người ta đều quý. Không ai đáng để cược cả.\"", nhuoc: "\"Vẫn cái tay trái ấy. Mất hẳn rồi thì hết đau, nhưng hắn vẫn hay quên là nó không còn. Mỗi lần quên, sườn trái hở ra chừng một nhịp.\"" },
    trum: { t: "Trận hẹn trăm năm", o: ["an", "ben", "tong"] },
    biet: "Thiên Đế ăn mà không bao giờ no. Lúc hắn đưa bát lên miệng là lúc duy nhất hắn không nhìn ai.",
    tre: "Tư Đồ Vấn nhắn: rượu sắp chua rồi.",
    cast: { tudo: "Trễ hẹn vài vạn năm, cụt một tay, vẫn cười", kimbat: "Trận này lão không nhận cược" },
  };

  Q[15] = {
    cau: "Ngồi vào ghế ấy rồi thì có đói không?", nen: "tien", tranh: "thiende",
    vat: ["Cái bát của Thiên Đế", "Chừng nào hắn còn cầm bát ăn, trên hắn không ai ngồi được."],
    can: "Trên Tiên Đế chỉ còn một người. Muốn đi tiếp, phải làm vỡ cái bát trong tay hắn.",
    giua: { t: "Bữa cơm cuối cùng", o: "nha" },
    tin: { o: ["an", "mo", "chua"], ai: "giumo", x: "Người Giữ Mộ đang đào một cái huyệt rất to. \"Cho hắn đấy. Đào trước, tới lúc khỏi cập rập.\"", nhuoc: "\"Hắn ngồi trên tám cái xác Thiên Chủ, ăn mãi thành ra nặng quá, đứng dậy phải vịn. Bắt hắn đứng dậy nhiều vào.\"" },
    trum: { t: "Ngai trên vết nứt", o: ["cam", "di"] },
    thangThem: [["", "Dưới đáy cái bát vỡ còn dính mảnh trời cuối cùng. Hắn ăn hết tám tầng trời, chỉ chừa lại miếng này, không nhớ vì sao."]],
    kyuc: "Tám cái bóng kia chết lâu rồi, hắn ngồi trên xác họ mà ăn. Còn ta, ta chưa từng ban cho ai thứ gì. Ta chỉ bị thủng, và các ngươi sống nhờ vết thương ấy.",
    biet: "Trời không ban ơn cho ai. Tám Thiên Chủ đã chết, Thiên Đế ngồi trên xác họ. Linh khí là phần xác đang tan ra.",
    tre: "Cả ba giới nghe thấy tiếng thìa chạm vào bát.",
    cast: { thiende: "Đồ đệ đầu tiên của Huyền Trần, sư huynh của ngươi", huyentran: "Vẫn quét sân, vẫn chờ một đứa về ăn cơm", thietmac: "Tu chậm, nhưng đã lên tới" },
  };

  Q[16] = {
    cau: "Ai đang gõ từ phía bên kia bầu trời?", nen: "vt3", tranh: "ngoaichuong",
    vat: ["Cuốn sổ của trại số chín", "Tên mọi thế giới đều nằm trong đó. Còn tên là còn bị nuôi."],
    can: "Có kẻ tới đòi hàng nộp trễ. Muốn lên Hỗn Nguyên phải giật được cuốn sổ trong tay hắn, gạch tên thế giới này đi.",
    giua: { t: "Trang giấy rơi lại", o: ["di", "cam"] },
    tin: { o: ["mo", "an", "chua"], ai: "giumo", x: "Người Giữ Mộ lật đi lật lại cái nón, như tìm thứ gì đã quên. \"Ta cũng từng thấy kẻ ấy một lần. Lâu rồi. Hồi ta còn chưa giữ mộ cho ai.\"", nhuoc: "\"Hắn làm gì cũng phải theo quy trình. Làm việc gì không có trong sổ là hắn khựng lại lật từng trang. Ngươi cứ làm chuyện vô lý vào.\"" },
    trum: { t: "Quản Sự Trại Chín", o: ["cam", "di"] },
    biet: "Cả bầu trời này chỉ là một cái trại, đánh số chín. Bảy trại khác đã bị gạch tên.",
    tre: "Bên kia bầu trời gõ thêm ba tiếng. Lần này mạnh tay hơn.",
    cast: { quansu: "Người làm công, tới thu hàng trễ", giumo: "Vừa mới hiểu ra" },
  };

  Q[17] = {
    cau: "Trong đời có trận nào muốn đánh lại không?", nen: "sonmon", tranh: "baihoccuoi",
    vat: ["Cái gật đầu của sư phụ", "Lão không cản ngươi ra ngoài. Lão chỉ muốn chắc là ngươi về được."],
    can: "Phía trước là chỗ chưa ai từ đó về. Huyền Trần Tử đứng chắn ở cổng, tay cầm kiếm thay cho chổi. Muốn đi thì phải thắng lão một lần.",
    giua: { t: "Lão hỏi một câu", o: "nha" },
    tin: { o: ["quan", "tran", "tong", "thanh"], ai: "linhnhi", x: "Đường Linh Nhi đang nướng gà, cháy có một nửa. \"Lão già dặn muội không được nói gì với huynh hết.\" Con bé nhìn quanh, rồi kéo áo ngươi thấp xuống.", nhuoc: "\"Lão nhường huynh chắc luôn, muội biết. Nhưng lão chỉ nhường nếu thấy huynh không buồn. Huynh cười lên một cái là lão thua.\"" },
    trum: { t: "Trận cuối với sư phụ", o: "nha" },
    biet: "Lão quét sân dạy ba đồ đệ, để mất hai. Lão tới đây là để đứa thứ ba không phải đi một mình.",
    tre: "Lá trước cổng đã dày tới mắt cá. Lão vẫn đứng đó, chưa quét.",
    cast: { huyentran: "Lần đầu rút kiếm với ngươi", linhnhi: "Nướng gà cháy một nửa" },
  };

  Q[18] = {
    cau: "Người nuôi mình có ghét mình không?", nen: "vt1", tranh: "chutrai",
    vat: ["Chìa khoá trong giày", "Chín cái chuồng dùng chung một chìa."],
    can: "Ngoài kia có một cánh đồng, một bếp lửa, và một người ngồi ăn gà. Chìa khoá ở trong giày hắn.",
    giua: { t: "Cái đùi gà cháy một nửa", o: ["cam", "di"] },
    tin: { o: ["an", "ben", "chua"], ai: "nguong", x: "Ngư Ông thả câu xuống khoảng không, dây câu dài mãi không thấy đáy. \"Ta câu được hắn một lần rồi. Hắn cười, tháo lưỡi câu, trả lại cho ta.\"", nhuoc: "\"Hắn không ác. Hắn chưa từng bị ai đánh nên không biết đỡ. Chiêu đầu tiên, cứ đánh thẳng vào mặt.\"" },
    trum: { t: "Người ngồi bên bếp lửa", o: ["cam", "di"] },
    biet: "Trên cùng chẳng có thần thánh nào. Chỉ có một người đói bụng, ngồi nướng gà.",
    tre: "Mùi gà nướng bay tới. Chuồng bên cạnh vừa tắt đèn.",
    cast: { chutrai: "Giọng nói bình thường, mặt mũi bình thường" },
  };

  Q[19] = {
    cau: "Mở cửa rồi thì đi đâu?", nen: "vt3", tranh: "vinhhang",
    can: "Không còn ai chặn đường nữa. Tu tới đại viên mãn, rồi tự mình quyết định.",
    biet: "Cửa đã mở.",
    cast: { giumo: "Không cho lời khuyên. Lão đói rồi", huyentran: "Chờ cơm" },
  };

  /* ---------- việc đã làm thì có người tới tìm: mỗi mục nối từ một dòng trong tiểu sử ---------- */
  /* re: nhận ra dòng ghi; vi: nhắc lại vì sao; x: cảnh; l: [chữ, một dòng, kết quả, phần thưởng, giúp chuẩn bị gì, tính cách] */
  const HQ = [
    {
      k: "chiem", re: /^Chiếm (.+?)\.?$/, sau: [3, 6], bg: "nhacu", nao: "ong",
      vi: (m) => "ngươi chiếm " + m[1],
      x: (m, p) => "Từ hôm " + m[1] + " đổi chủ, có một ông già ngày nào cũng ra ngồi ở đầu mỏ, không làm gì, chỉ ngồi. Hôm nay ông đứng dậy đi về phía ngươi. \"Đời cha ta giữ chỗ này, đời ta làm mất. Ta không tới đòi. Ta chỉ muốn hỏi ngươi định làm gì với nó.\"",
      l: [
        ["Giao lại cho ông trông coi, chia ông một phần", "Có người lo giúp, danh vọng", "Ông già không cảm ơn. Sáng hôm sau, cả họ nhà ông kéo tới, vác theo cuốc, và một chồng sổ ghi tên những người nợ ân tình của họ.", "danhvong+6", "the", { liem: 6, thien: 4 }],
        ["Mời ông một chén rượu, rồi kể thật chuyện mình đang tìm", "Người già nhớ nhiều chuyện", "Ông nghe hết, gõ gõ vào vách đá. \"Cái ngươi tìm, cha ta từng nhắc tới một lần trong lúc sốt.\" Ông kể tới lúc rượu cạn.", "xp+25", "tin", { tin: 4 }],
        ["\"Của ta rồi. Đi đi.\"", "Linh thạch, lòng người lạnh đi", "Ông gật đầu, như thể đó là câu trả lời ông đã đoán. Ba hôm sau mỏ sập một nhánh. Không ai chết, chỉ mất bảy ngày dọn đá, và không ai trong vùng chịu tới dọn thuê.", "lt+120 acdanh+4", "", { thien: -6 }],
      ],
    },
    {
      k: "khoithu", re: /^(?:Khôi thủ Thiên Hạ Đại Hội|Đoạt khôi thủ đại bỉ ở (.+?))\.?$/, sau: [2, 5], bg: "tamphu", nao: "nguoi",
      vi: (m) => (m[1] ? "ngươi đứng đầu đại bỉ ở " + m[1] : "ngươi đứng đầu Thiên Hạ Đại Hội"),
      x: (m, p) => p.ten + " tìm tới, trên trán còn vết sẹo mới. \"Trận ấy ta thua ngươi ở vòng ba. Ngươi không nhớ đâu, ta biết. Nhưng ta nghĩ mãi không ra mình thua ở chiêu nào.\"",
      l: [
        ["Đánh lại cho xem, chậm từng chiêu", "Thêm một người chịu đứng cạnh ngươi", "Tới chiêu thứ mười một thì {p} khựng lại, vỗ trán. Rồi cười phá lên giữa sân. \"Sau này ngươi đánh ai, nhớ gọi ta.\"", "xp+20", "ban", { ngao: -4 }],
        ["\"Ngươi thua từ lúc bước lên đài.\"", "Danh vọng", "{p} đứng im một lúc rồi chắp tay. Câu ấy bay khắp nơi, chép lại thành ba bản khác nhau, bản nào cũng nghe kiêu hơn câu ngươi nói thật.", "danhvong+10", "", { ngao: 8 }],
        ["Nhờ người ấy đi hỏi giúp một chuyện", "Nhiều người, nhiều tai", "\"Dễ thôi. Đám thua ngươi hôm đó đông lắm, tụ lại còn thành được một bang.\" Bảy ngày sau có thư, chữ xấu, nhưng đủ hết.", "", "tin", null],
      ],
    },
    {
      k: "doatbao", re: /^Đoạt (.+?) trong (.+?)\.?$/, sau: [2, 4], bg: "tra", nao: "nguoi",
      vi: (m) => "ngươi đoạt được " + m[1],
      x: (m, p) => "Tin ngươi giữ " + m[1] + " đi nhanh hơn ngươi. Trong quán trà, " + p.ten + " kéo ghế ngồi xuống đối diện, đặt lên bàn một chiếc hộp gấm. \"Đổi. Mở ra xem đi, xem xong rồi hẵng lắc đầu.\"",
      l: [
        ["Mở hộp", "Biết đâu hợp với mình", "Trong hộp là ba viên đan và một lá thư giới thiệu. Ngươi cho {p} mượn món kia ba ngày. Đúng ba ngày, người ấy mang trả, còn lau sạch hơn lúc mượn.", "dan:hoixuan dan:hoixuan dan:tukhi", "dan", { tin: 4 }],
        ["Lắc đầu, uống hết chén trà rồi đi", "Khí vận", "Sau lưng có tiếng hộp đóng lại. \"Tiếc thật.\" Người ấy trả tiền trà cho cả hai.", "van+2", "", null],
        ["Hỏi xem còn những ai đang tìm nó", "Biết trước vẫn hơn", "{p} xoè tay đếm, đếm hết hai bàn tay thì dừng. Có một cái tên ngươi quen, và người ấy hạ giọng khi nhắc tới.", "", "tin", null],
      ],
    },
    {
      k: "daolu", re: /^Kết đạo lữ với (.+?)\.?$/, sau: [2, 5], bg: "nhacu", nao: "lu",
      vi: (m) => "ngươi kết đạo lữ với " + m[1],
      x: (m, p) => "Nhà bên ấy gửi tới một cái rương, trong rương không có của hồi môn, chỉ có một bức thư của người lớn trong nhà. \"" + m[1] + " từ bé đã không biết nhờ ai giúp. Nay có hai người rồi, đừng để nó quên điều ấy.\" " + m[1] + " đọc xong thì gấp thư lại, tai đỏ lên.",
      l: [
        ["Kể hết chuyện mình đang đối mặt", "Hai người vẫn hơn một", m1("{p} nghe xong, xắn tay áo lên. \"Nói sớm thì ta đã đi từ hôm qua.\""), "", "ban", { tin: 5 }],
        ["Giấu đi, chỉ nói là không có gì", "Người kia sẽ biết", m1("\"Ừ.\" {p} không hỏi thêm. Đêm ấy có người lặng lẽ xếp thêm vào túi ngươi mấy bình thuốc."), "dan:hoixuan dan:hoixuan", "dan", { tin: -5 }],
      ],
    },
    {
      k: "sinh", re: /^Sinh (.+?) với (.+?)\.?$/, sau: [3, 6], bg: "nhacu", nao: "than",
      vi: (m) => m[1] + " ra đời",
      x: (m, p) => "Đêm " + m[1] + " đầy tháng, lão quét sân tới, tay không, đứng nhìn vào nôi một lúc lâu. \"Đứa nào sinh ra cũng nhìn lên trời trước tiên. Trên kia cũng đang nhìn nó đấy.\"",
      l: [
        ["\"Vậy phải làm sao?\"", "Lão biết điều gì đó", "\"Thì lớn nhanh hơn nó.\" Lão nhặt cọng rơm, vẽ xuống đất mấy nét. Là chỗ hở của kẻ mà ngươi sắp phải gặp.", "", "tin", { thien: 4 }],
        ["Xin lão đặt cho đứa bé một lá bùa", "Khí vận", "Lão bẻ một cành chổi, buộc chỉ đỏ, treo lên đầu nôi. \"Cái này quét được đấy.\"", "van+3", "", null],
      ],
    },
    {
      k: "giet", re: /^(?:Giết|Kết liễu kẻ thù truyền kiếp) ([^,]+?)(?: (?:ở|trên) .+)?\.?$/, sau: [3, 6], bg: "mo", nao: "nguoi",
      vi: (m) => "ngươi giết " + m[1],
      x: (m, p) => p.ten + " chặn đường, không rút kiếm. \"" + m[1] + " từng cho ta một bữa cơm. Ta tới hỏi một câu thôi. Lúc cuối, người ấy có nói gì không?\"",
      l: [
        ["Kể thật, không thêm không bớt", "Trọng chữ tín", "{p} nghe xong, cúi đầu rất lâu. \"Vậy là đúng người ấy rồi.\" Trước khi đi còn quay lại: \"Ngươi cũng có kẻ thù, phải không? Ta đánh cũng được.\"", "", "ban", { tin: 8 }],
        ["Bịa một câu cho người ta dễ sống", "Nói dối, nhưng vì người khác", "Người ấy khóc, rồi cười, rồi đi. Ngươi đứng lại, không chắc mình vừa làm việc tốt hay việc xấu.", "danhvong+4", "", { tin: -6, thien: 6 }],
        ["\"Hỏi thì xuống dưới mà hỏi.\"", "Ác danh", "{p} lùi một bước, nhìn ngươi như nhìn một thứ sẽ còn gặp lại. Từ hôm đó, mỗi khi ngươi vào quán, bàn bên cạnh đều trống.", "acdanh+8 atk+1", "", { thien: -8 }],
      ],
    },
    {
      k: "lap", re: /^Lập (.+?)\.?$/, sau: [3, 5], bg: "sonmon", nao: "dode",
      vi: (m) => "ngươi lập " + m[1],
      x: (m, p) => "Sáng sớm, trước cổng " + m[1] + " có một đứa bé ngồi ngủ gục trên bậc đá, chân đi đất, giày buộc vào cổ cho khỏi mòn. Tỉnh dậy nó hỏi ngay: \"Ở đây có dạy cách làm cho người ta không bắt nạt mình không?\"",
      l: [
        ["\"Có. Bài đầu tiên là ăn sáng.\"", "Danh vọng, lòng người", "Nó ăn năm bát. Tới bát thứ sáu thì nó khóc. Từ đó cứ nhắc " + "tông môn này, người ta lại kể chuyện năm bát cháo, và người xin vào đứng dài tới chân núi.", "danhvong+10", "the", { thien: 8 }],
        ["\"Có. Nhưng phải tự mình trèo hết bậc đá đã.\"", "Rèn từ đầu", "Chín trăm bậc. Tới nơi đầu gối nó rớm máu, mắt sáng quắc. Các trưởng lão nhìn nhau, không ai nói gì, tối ấy ai cũng dậy sớm luyện công.", "xp+25", "", { ngao: 3 }],
      ],
    },
    {
      k: "khach", re: /^(?:Làm khách khanh của|Kết minh với) (.+?)\.?$/, sau: [2, 5], bg: "sonmon", nao: "nguoi",
      vi: (m) => m[1] + " đã là chỗ quen của ngươi",
      x: (m, p) => "Người của " + m[1] + " mang tới một phong thư đóng dấu sáp. Họ nghe nói ngươi sắp có một trận lớn. \"Chủ nhân bảo hỏi ngài cần người, cần thuốc, hay cần tai mắt. Chỉ được chọn một, vì bọn ta cũng nghèo.\"",
      l: [
        ["Cần người", "Có người đứng sau lưng", "Hôm sau ngoài sân đứng mười hai người, ai cũng cố làm ra vẻ tiện đường ghé qua.", "", "the", null],
        ["Cần thuốc", "Đan dược", "Một hòm đan, bên trên đặt mảnh giấy: \"Dùng không hết thì trả lại. Đừng trả lại.\"", "dan:hoixuan dan:hoixuan dan:hoixuan", "dan", null],
        ["Cần tai mắt", "Tin tức", "Ba ngày sau, thư tới. Người viết chắc đã nằm trên mái nhà kẻ kia ba đêm liền, vì cuối thư có kể luôn hắn ngáy ra sao.", "", "tin", null],
      ],
    },
    {
      k: "dode", re: /^Thu (.+?) làm đồ đệ\.?$/, sau: [3, 6], bg: "tua", nao: "than",
      vi: (m) => "ngươi thu " + m[1] + " làm đồ đệ",
      x: (m, p) => m[1] + " bưng trà vào, đặt xuống, không đi. \"Sư phụ, ngoài kia người ta bảo sư phụ sắp đánh với kẻ mạnh hơn mình. Con đi hỏi hết rồi. Con có chép lại.\" Đứa nhỏ rút trong tay áo ra một xấp giấy, chữ nào cũng viết rất cẩn thận.",
      l: [
        ["Đọc hết từng tờ, ngay trước mặt nó", "Tin tức, tình thầy trò", "Có bốn chỗ sai, hai chỗ thừa, và một chỗ ngươi chưa từng nghĩ tới. Ngươi khoanh tròn chỗ ấy. Đứa nhỏ nhìn vòng mực, cố không cười.", "", "tin", { thien: 5 }],
        ["\"Lần sau đừng đi một mình.\"", "Dạy thêm một chiêu", "Ngươi dạy nó chiêu chạy trước, rồi mới tới chiêu đánh. Dạy xong thì chính ngươi cũng thông thêm một chỗ.", "xp+30", "", { thien: 4 }],
      ],
    },
    {
      k: "giuthanh", re: /^Một mình giữ (.+?)\.?$/, sau: [2, 5], bg: "thanh", nao: "nguoi",
      vi: (m) => "ngươi giữ được " + m[1],
      x: (m, p) => "Dân " + m[1] + " góp tiền đúc tượng ngươi, đúc được nửa người thì hết đồng. Nay họ cử người tới hỏi: đúc nốt, hay để tiền ấy làm việc khác?",
      l: [
        ["\"Để nguyên nửa người. Tiền còn lại đắp thành cho cao.\"", "Cả thành đứng về phía ngươi", "Từ đó thành ấy có pho tượng không chân nổi tiếng nhất thiên hạ. Lính gác nói với nhau: người ấy cần thì gọi, cả thành đi.", "danhvong+8", "the", { liem: 6 }],
        ["\"Đúc cho xong. Nhớ đúc đẹp vào.\"", "Danh vọng", "Tượng xong, ai cũng khen, chỉ có điều mũi hơi cao. Trẻ con trèo lên vai ngồi, sờ mãi thành bóng loáng.", "danhvong+16", "", { ngao: 6 }],
      ],
    },
  ];
  function m1(s) { return s; }

  root.TKQY = { Q, HQ };
  if (typeof module !== "undefined") module.exports = root.TKQY;
})(typeof window !== "undefined" ? window : globalThis);
