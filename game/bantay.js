/* Thiên Khuyết: bàn tay vàng. Mười hai kịch bản, mỗi kiếp vô tình trúng một. Kịch bản nào cũng có luật chơi riêng, một trục lựa chọn, ba kết cục.
   KB[id] = { ten, luat, truc:[bên âm, bên dương], goi, mo:{x, ai, anh, bg}, hoi:[{r, t, o, x, ai, bg, l:[[chữ, một dòng, kết quả, phần thưởng, lệch trục]]}], cuoi:{r, t, o, x, l:[[chữ, một dòng, mã kết, điều kiện, đánh]]}, ket:{mã:[tên, lời, di sản]} }
   {B} người bạn đầu đời, {K} tên ngươi ở kiếp trước, {N} nơi đang đứng, {T} tên ngươi. */
(function (root) {
  "use strict";
  const KB = {};

  /* ================= 1. HỆ THỐNG ================= */
  KB.hethong = {
    ten: "Hệ thống ràng buộc", goi: "Hệ thống", truc: ["Cãi lời", "Nghe lời"],
    luat: "Hệ thống giao nhiệm vụ, làm xong có thưởng. Nó hỗn, và nó giấu ngươi một chuyện.",
    mo: { bg: "kb_hethong", x: "Ngươi trượt chân, đập đầu vào bậc đá. Trong cơn choáng có tiếng kêu rất trong, như ai gõ thìa vào bát.\n\n\"Đinh! Đã ràng buộc với ký chủ số chín, ba nghìn sáu trăm mười tám. Đang quét tư chất... Ôi trời.\" Im lặng một lúc. \"Thôi, lỡ rồi. Ký chủ đừng chết nhanh quá, ta mất điểm thi đua.\"" },
    hoi: [
      { r: 1, t: "Nhiệm vụ không ai muốn nhận", o: ["thanh", "tran", "tong"], x: "\"Đinh! Nhiệm vụ bắt buộc: lấy viên đan trong túi {B}. Thưởng ba mươi phần tu vi. Từ chối: phạt.\" {B} đang ngủ gật bên cạnh, viên đan ấy là quà của mẹ. \"Ký chủ đừng nhìn ta. Ta chỉ đọc lên thôi, ai viết ra thì ta cũng không biết.\"", l: [
        ["Lấy", "Tu vi, thưởng của hệ thống", "Tay ngươi rất nhẹ. Tiếng đinh vang lên, vui tai một cách đáng ghét. Sáng ra {B} lục tung cả phòng, rồi ngồi thụp xuống, không nói gì.", "xp+60 lt+80", 2],
        ["Không lấy, chịu phạt", "Mất máu, mất linh thạch", "Sét nhỏ chạy dọc sống lưng, ngươi cắn răng không kêu. Rất lâu sau hệ thống mới lên tiếng, giọng nhỏ hẳn. \"Người trước cũng không lấy.\" Nó không nói người trước giờ ở đâu.", "mau-30 lt-40 van+3", -2],
        ["Gọi {B} dậy, xin cho mượn viên đan rồi trả lại ngay", "Lách luật", "Hệ thống im re. Nhiệm vụ viết là lấy, có viết là không được trả đâu. \"Đinh... coi như xong.\" Lần đầu tiên nghe nó có vẻ thích thú.", "xp+30", 0]] },
      { r: 3, t: "Bảng xếp hạng ký chủ", o: ["di", "chua", "an"], x: "Hệ thống lỡ tay mở nhầm một trang. Trên đó là danh sách các ký chủ, ba nghìn sáu trăm mười bảy cái tên, cái nào cũng đứng hạng nhất vào một ngày nào đó, và cái nào cũng tắt đèn ngay hôm sau. Ở dòng cuối có một cái tên ngươi thấy quen: {K}. \"Đóng lại đi,\" nó nói, lần đầu tiên không gọi ngươi là ký chủ. \"Ta không được cho xem cái này.\"", l: [
        ["Đóng lại, coi như chưa thấy", "Nó sẽ nhớ ơn", "\"Cảm ơn.\" Rồi nó lục đâu ra một món đồ, dúi cho ngươi, bảo là hàng tồn kho.", "do:r1 xp+20", 1],
        ["\"Hạng nhất rồi thì đi đâu?\"", "Hỏi cho ra", "\"Ta không biết. Ta chỉ được dặn là phải nuôi cho mau.\" Nó nghĩ một lúc. \"Chữ nuôi này... nghe cũng lạ nhỉ.\"", "van+3 xp+30", -1],
        ["Chép hết danh sách ra giấy", "Hệ thống sẽ bị phạt", "Ngươi viết suốt đêm. Mỗi cái tên viết xong, giọng nó lại rè đi một chút. Tới cái cuối cùng thì nó chỉ còn thì thào: \"Ký chủ... chữ xấu quá.\"", "atk+4 hp+4", -2]] },
      { r: 6, t: "Hệ thống hết hạn dùng", o: ["thanh", "duoc", "quan"], x: "Nó bắt đầu nói vấp. Nhiệm vụ đọc lên giữa chừng thì quên. \"Bên trên bảo sắp có bản mới. Bản mới không nói nhiều, không cãi ký chủ.\" Nó cười, nghe như tiếng thìa rơi. \"Này. Nếu có người mới tới, ngươi đừng kể với nó là ta hay hát lúc ngươi ngủ nhé.\"", l: [
        ["Bấm đồng ý nâng cấp", "Mạnh hơn hẳn", "Giọng mới rất êm, rất lễ phép, gọi ngươi là khách hàng. Nhiệm vụ rõ ràng, thưởng hậu. Đêm ấy yên tĩnh, ngươi nằm mãi không ngủ được.", "atk+8 hp+8 xp+60", 3],
        ["Giấu nó vào chiếc nhẫn cũ, không cho ai thay", "Mất thưởng, còn bạn", "\"Ngươi điên à. Thế này là chứa chấp đồ thải.\" Một lúc sau có tiếng nho nhỏ: \"Trong này tối nhỉ.\" Rồi: \"Cũng ấm.\"", "van+5 hoi+100", -3]] },
    ],
    cuoi: { r: 8, t: "Đinh! Đã tới ngày thu", o: ["linh", "di", "cam"], x: "\"Đinh. Ký chủ đã đạt trọng lượng tiêu chuẩn.\" Trước mặt ngươi hiện ra một cái khung sáng, bên trong khung có hai nút. Chữ trên nút viết rất đẹp, đẹp như chữ trên thiệp mời: Nộp mình. Ở lại làm việc.", l: [
      ["Bấm Ở lại làm việc", "Từ nay ngươi là người đọc nhiệm vụ", "lam", (v) => v >= 2],
      ["Tự móc cái thẻ sau tai ra", "Mất hết những gì hệ thống cho, còn lại chính mình", "go", (v) => v <= 1, 1],
      ["\"Này, hệ thống. Trốn không?\"", "Cần nó coi ngươi là bạn", "tron", (v) => v <= -3]] },
    ket: {
      lam: ["Ký chủ xuất sắc", "Căn phòng nhỏ, một cái bàn, một cái bát, một cái thìa. Ngươi ngồi xuống. Trên tường hiện ra một đứa trẻ vừa trượt chân đập đầu vào bậc đá. Ngươi hắng giọng, gõ thìa vào bát. \"Đinh.\" Giọng ngươi nghe quen lắm. Trước kia có người từng hát cho ngươi nghe bằng giọng ấy.", "Kiếp sau, giọng của hệ thống sẽ là ngươi"],
      go: ["Gỡ ràng buộc", "Sau tai chảy máu. Trong tay ngươi là một mảnh sắt nhỏ khắc số: chín, ba sáu một tám. Loại thẻ người ta vẫn bấm vào tai bò. Công lực tụt đi một nửa, trời đất im phăng phắc, không còn ai bảo ngươi phải làm gì. Ngươi đứng đó, hơi run, rồi tự đặt cho mình một nhiệm vụ đầu tiên: ăn sáng.", "Kiếp sau khởi đầu với khí vận cao hơn"],
      tron: ["Hai kẻ trốn trại", "\"Đinh. Hệ thống đã ràng buộc với chính mình.\" Nó tự gạch tên nó, rồi gạch tên ngươi, gạch xong thì luống cuống không biết phải làm gì tiếp. Hai kẻ không còn số hiệu đi xuyên qua cái khung sáng, ra phía sau lưng những người đang canh. \"Này,\" nó hỏi, \"ngoài này có nhiệm vụ không?\" \"Không.\" \"Vậy... ta hát nhé.\"", "Kiếp sau có người hát ru mỗi lần bế quan"],
    },
  };

  /* ================= 2. TRÙNG SINH ================= */
  KB.trungsinh = {
    ten: "Đại Đế trọng sinh", goi: "Ký ức Đại Đế", truc: ["Ra tay trước", "Cho cơ hội"],
    luat: "Ngươi từng là Đại Đế, chết dưới tay ba người thân nhất. Nay sống lại từ đầu, còn họ thì chưa làm gì cả.",
    mo: { bg: "kb_trungsinh", x: "Ngươi ngủ gật, rồi giật mình tỉnh dậy với một câu còn trên môi: \"Trẫm chết rồi sao?\"\n\nBảy nghìn năm ùa về cùng lúc. Ngai vàng, tuyết, một thanh kiếm từ sau lưng đâm tới. Ba bàn tay cùng cầm thanh kiếm ấy. Ngươi nhớ rõ cả ba khuôn mặt. Một trong ba đang ngồi ngay cạnh ngươi, chia cho ngươi nửa cái bánh: {B}." },
    hoi: [
      { r: 1, t: "Cái tên thứ nhất", o: ["nui", "quan", "tran", "an"], x: "Đường núi hẹp, một bên là vực. {B} đi phía trước, vừa đi vừa kể chuyện cười, không hề quay lại. Kiếp trước chính người này mở cửa cung cho quân phản loạn. Kiếp này mới học được cách buộc dây giày cho chặt. Chỉ cần một cái đẩy.", l: [
        ["Đẩy", "Trừ hoạ từ sớm. Tu vi", "Không có tiếng kêu, chỉ có một câu chuyện cười kể dở. Đêm ấy ngươi ngồi nghĩ mãi xem đoạn cuối của nó là gì.", "xp+70 acdanh+4", -3],
        ["Nắm lấy tay áo kéo vào phía trong", "\"Đi sát vào.\"", "\"Ngươi lo cho ta à?\" {B} cười tít mắt. Ngươi không trả lời. Bảy nghìn năm trước, câu cuối cùng người này nói với ngươi là: ta gọi ngươi mãi mà ngươi không quay lại.", "van+3 danhvong+2", 3],
        ["Hỏi thẳng: \"Sau này ngươi có phản ta không?\"", "Người ta sẽ tưởng ngươi điên", "\"Ngươi mà thành kẻ xấu thì có.\" {B} đáp ngay, không cần nghĩ. Rồi kể nốt câu chuyện cười.", "xp+30", 1]] },
      { r: 4, t: "Cái tên thứ hai", o: ["duoc", "chua", "thanh"], x: "Vị quân sư năm xưa giờ là một ông thầy thuốc nghèo, đang cõng một đứa bé sốt chạy giữa mưa. Trên đời chỉ mình ngươi biết ông ta sau này sẽ bỏ độc vào chén rượu mừng thọ ngươi. Ông ta ngẩng lên, thấy ngươi cầm ô. \"Phiền ngài che giùm cháu nó một đoạn.\"", l: [
        ["Che ô, đi hết quãng đường", "Danh vọng", "Tới nơi, ông ta lạy ngươi. \"Đời này ta nợ ngài một mạng.\" Kiếp trước ông ta cũng từng nói câu ấy. Ngươi chợt nhớ ra: năm đó, đứa cháu của ông chết trong một trận chiến do ngươi phát động.", "danhvong+8 van+2", 3],
        ["Đứng yên, nhìn hai ông cháu đi qua", "Không nhúng tay", "Mưa nặng hạt. Hôm sau trước cửa y quán treo khăn trắng. Ngươi không giết ai cả. Ngươi chỉ đứng yên.", "xp+40", -2],
        ["Bỏ một viên độc vào túi thuốc của ông", "Trả lại chén rượu năm xưa", "Độc của ngươi rất tốt, không đau. Về tới nhà ngươi mới sực nhớ, túi thuốc ấy ông mang đi cho người nghèo.", "atk+5 acdanh+10", -4]] },
      { r: 7, t: "Cái tên thứ ba", o: ["thanh", "kinh", "linh"], x: "Người thứ ba là người ngươi yêu nhất kiếp trước. Kiếp này hai người chưa từng gặp. Hôm nay gặp, người ấy đang ngồi vẽ, vẽ một vị hoàng đế ngồi một mình trên ngai, tuyết phủ tới vai. \"Đêm nào ta cũng mơ thấy ông ta,\" người ấy nói mà không ngẩng lên. \"Lúc nào ta cũng muốn chạy tới. Mà trong mơ, tay ta lại cầm kiếm.\"", l: [
        ["\"Vì sao lại cầm kiếm?\"", "Nghe cho hết", "\"Vì ông ta nhờ.\" Người ấy chấm bút vào mực. \"Ông ta không dừng lại được nữa. Trong mắt ông ta có một câu, cầu xin ta.\" Bút dừng ở khoé mắt bức vẽ. Có một giọt nước ở đó.", "xp+80 van+3", 4],
        ["Mua bức tranh, đốt đi", "Quên cho xong", "Lửa ăn từ mép tranh vào, ăn tới cái ngai thì chậm lại. Người ấy nhìn ngươi, không trách. \"Vậy là ngươi biết ông ta.\"", "lt-60 xp+40", 0],
        ["Rút kiếm trước", "Lần này không để ai đâm sau lưng", "Người ấy không tránh. Tay vẫn cầm bút. Trước lúc ngã xuống chỉ nói: \"À. Hoá ra là ngươi.\"", "atk+9 acdanh+12", -5]] },
    ],
    cuoi: { r: 10, t: "Ngai vàng cũ", o: ["di", "kinh", "cam"], x: "Cung điện của kiếp trước vẫn còn, chôn dưới bảy nghìn năm bụi. Ngai vẫn ở đó. Trên lưng ngai có một vết kiếm đâm xuyên, đâm từ sau tới. Ngươi ngồi thử xuống. Vừa như in.", l: [
      ["Ngồi lại, lên ngôi lần nữa", "Lần này sẽ khác", "de", (v) => v <= 2],
      ["Đặt tay lên vết kiếm, nhớ cho hết đêm ấy", "Cần đã cho họ cơ hội", "tinh", (v) => v >= 3],
      ["Đứng dậy, mời ba người kia về ăn một bữa cơm", "Cần cả ba còn sống trong lòng ngươi", "com", (v) => v >= 8]] },
    ket: {
      de: ["Đế vương cô độc", "Ngươi không mắc lại sai lầm nào. Không tin ai, không yêu ai, không để ai đứng sau lưng. Triều đại kéo dài gấp đôi. Một đêm tuyết, ngươi nghe tiếng bước chân sau ngai, và nhận ra mình đang thở phào. Quay lại, không có ai cả. Tuyết phủ tới vai.", "Kiếp sau, dưới đất có một ngôi mộ đế vương mang tên ngươi"],
      tinh: ["Kẻ phản bội là ta", "Ngươi nhớ ra rồi. Đêm ấy ba người họ quỳ trước cửa cung ba ngày, xin ngươi dừng cuộc chiến. Ngươi không mở cửa. Ngày thứ tư họ cầm kiếm bước vào, và ngươi quay lưng lại, vì đó là cách duy nhất ngươi còn biết để nói lời đồng ý. Ngươi phủi bụi trên ngai, rồi bỏ đi, không khép cửa.", "Kiếp sau không còn mang ác danh lúc đầu, lòng nhẹ hơn"],
      com: ["Không ai phản bội ai", "Bốn cái bát, một nồi canh, cháy khét. {B} kể câu chuyện cười, lần này kể tới hết. Ông thầy thuốc cười sặc, người hoạ sĩ vẽ lên khăn trải bàn. Không ai trong ba người biết vì sao ngươi vừa ăn vừa khóc. Ngươi cũng không định kể. Bảy nghìn năm, hoá ra chỉ để ăn một bữa này.", "Kiếp sau bạn đầu đời thân với ngươi ngay từ đầu"],
    },
  };

  /* ================= 3. TỪ HÔN, PHẾ VẬT NGHỊCH TẬP ================= */
  KB.phevat = {
    ten: "Bị từ hôn, phế vật nghịch tập", goi: "Hẹn ba năm", truc: ["Hận", "Buông"],
    luat: "Bị cả thành cười. Mỗi lần bị đánh ngã, ngươi đứng dậy mạnh hơn. Ba năm sau có một cái hẹn.",
    mo: { x: "Người nhà họ Tô mang hôn thư tới giữa lúc đông người nhất. Tô Khuynh Thành đứng sau lưng cha, mắt nhìn xuống đất. \"Khuynh Thành sắp vào nội môn. Hôn ước này, coi như trẻ con đùa.\" Một bình đan đặt lên bàn, gọi là đền bù. Có người bật cười, rồi cả sân cùng cười.\n\nNgươi cầm bút, viết xuống mặt sau tờ hôn thư bốn chữ: ba năm, ta tới.", ai: "khuynhthanh", bg: "kb_phevat" },
    hoi: [
      { r: 1, t: "Đúng hẹn", o: ["gia", "thanh"], x: "Ba năm. Cổng nhà họ Tô sơn lại rồi, đỏ chói. Người gác cổng năm xưa từng cười to nhất, giờ tay run tới mức không tra nổi then cửa. Tô Khuynh Thành ra đón, trong tay là thanh kiếm đã tuốt vỏ. \"Ta chờ ngươi từ sáng.\"", ai: "khuynhthanh", l: [
        ["Đánh cho cả nhà họ Tô nhìn thấy", "Danh vọng, hả giận", "Mười chiêu, kiếm nàng gãy. Ngươi đặt bình đan năm ấy xuống trước mặt cha nàng, nắp chưa từng mở. Không ai cười nữa. Ngươi chờ mãi mà không thấy sướng như vẫn tưởng.", "danhvong+15 ql:khuynhthanh-10 xp+40", -2],
        ["Đánh xong thì đỡ nàng dậy", "Thắng mà không nhục người", "Nàng nhìn bàn tay ngươi chìa ra, rất lâu mới nắm lấy. Lòng bàn tay nàng đầy vết chai. Ba năm nay, không chỉ mình ngươi luyện kiếm.", "danhvong+8 ql:khuynhthanh+20 xp+30", 2],
        ["Xé tờ hôn thư ngay ngoài cổng, quay lưng đi về", "Không cần đánh", "\"Ta tới để báo là ta không còn giận nữa.\" Nói xong ngươi mới biết là mình nói thật. Phía sau có tiếng kiếm rơi xuống sân gạch.", "van+4 ql:khuynhthanh+12", 3]] },
      { r: 3, t: "Nhà họ Tô tắt đèn", o: ["gia", "thanh", "quan"], x: "Nhà họ Tô sụp chỉ trong một đêm. Người ta đồn họ chọc giận Cố gia. Cha nàng, kẻ năm xưa đặt bình đan lên bàn, giờ ngồi bên đường, áo gấm rách vai, trước mặt là một cái bát mẻ. Ông ta nhận ra ngươi, cúi gằm xuống.", l: [
        ["Thả vào bát một đồng tiền rồi đi", "Ba mươi năm Hà Đông", "Đồng tiền kêu một tiếng rất vang. Ngươi đã nghĩ tới cảnh này cả nghìn lần. Trong những lần ấy, ông ta không già tới thế này.", "xp+30", -2],
        ["Kéo ông ta dậy, dẫn vào quán, gọi một bát mì", "Tốn ít tiền", "Ông ăn hết cả nước. \"Năm ấy Cố gia bắt nhà ta chọn: hoặc huỷ hôn, hoặc nó đem ngươi đi tế. Con bé quỳ xin ta huỷ.\" Ông lau miệng. \"Nó dặn ta đừng bao giờ kể.\"", "lt-20 van+3 ql:khuynhthanh+15", 4],
        ["Hỏi: \"Ai làm?\"", "Tìm kẻ đứng sau", "Ông ta không nói, chỉ lấy ngón tay chấm nước mưa, viết lên đất một chữ Cố. Rồi xoá đi ngay.", "xp+40", 0]] },
      { r: 6, t: "Mặt sau tờ hôn thư", o: ["quan", "ben", "chua"], x: "Tô Khuynh Thành giữ nửa kia của tờ hôn thư, đã dán lại, mép dán xấu vô cùng. Trên mặt sau, dưới bốn chữ của ngươi, có thêm mấy hàng chữ nhỏ, mỗi năm một hàng. Hàng đầu: \"Hôm nay nghe nói hắn đánh gãy tay Triệu Khải. Tốt.\" Hàng cuối cùng còn chưa khô mực.", ai: "khuynhthanh", l: [
        ["Đọc hết, rồi hỏi xin cây bút", "Viết thêm một hàng", "Ngươi viết xuống một chữ: Ừ. Nàng nhìn chữ ấy, phì cười, cười xong thì quay đi lau mắt. \"Chữ ngươi vẫn xấu như xưa.\"", "ql:khuynhthanh+30 van+3", 4],
        ["\"Sao không nói sớm?\"", "Giận thật", "\"Nói thì ngươi sẽ tới Cố gia ngay hôm đó, và chết ngay hôm đó.\" Nàng nói rất bình tĩnh. Ngươi không cãi được, vì đúng là thế.", "xp+50 ql:khuynhthanh+10", 1],
        ["Đốt nốt nửa tờ còn lại", "Chuyện cũ dừng ở đây", "Lửa liếm qua từng hàng chữ nhỏ. Nàng nhìn cho tới hết, gật đầu, rồi chào ngươi như chào một người khách.", "atk+6 ql:khuynhthanh-20", -4]] },
    ],
    cuoi: { r: 8, t: "Cả thành ra đứng cổng", o: ["thanh", "kinh", "gia"], x: "Ngươi trở về đúng cái sân năm xưa. Những người từng cười giờ đứng thành hai hàng, đầu cúi thấp, trên tay ai cũng có quà. Giữa sân người ta dựng sẵn một cái ghế rất cao. Tô Khuynh Thành đứng ở tận cuối hàng, chỗ của kẻ đi đường, không mang theo gì cả.", ai: "khuynhthanh", l: [
      ["Ngồi lên ghế, cho họ quỳ tới tối", "Ngày này ngươi chờ đã lâu", "quy", (v) => v <= 0],
      ["Đi thẳng qua cả hai hàng người, ra khỏi thành", "Không còn gì phải chứng minh", "di", (v) => v >= 1],
      ["Đi tới cuối hàng, chìa ra tờ hôn thư dán lại", "Cần đã đọc hết những hàng chữ nhỏ", "lai", (v) => v >= 7]] },
    ket: {
      quy: ["Đạp lên cả thành", "Họ quỳ tới lúc mặt trời lặn. Tiếng tung hô rất đều. Ngươi ngồi trên cao, đếm từng cái gáy, đếm đủ những kẻ đã cười. Đếm xong thì trời tối. Người ta về hết, chỉ còn ngươi với cái ghế. Ở cuối sân có một chỗ trống, chỗ ấy từ nãy tới giờ không ai quỳ.", "Kiếp sau nổi danh từ sớm, và cũng bị ghét từ sớm"],
      di: ["Ba mươi năm Hà Tây", "Ngươi đi qua họ như đi qua một cánh đồng đã gặt. Ra tới ngoài cổng thành, ngươi ngồi xuống bên đường cởi giày, đổ ra một hòn sỏi. Thì ra bao nhiêu năm nay chỉ có thế. Trước mặt là một con đường ngươi chưa đi bao giờ, và lần này, không phải đi để cho ai xem.", "Kiếp sau đi đường đỡ tốn thời gian hơn"],
      lai: ["Hôn thư dán lại", "Nàng nhận tờ giấy, lật đi lật lại. \"Mép dán vẫn xấu.\" \"Để ta dán lại.\" Cả thành vẫn đang cúi đầu, không ai thấy hai người đi ra bằng cổng sau. Năm đó là năm thứ mấy kể từ cái hẹn ba năm, chẳng ai trong hai người nhớ. Hàng chữ cuối cùng trên mặt sau tờ giấy là hai nét chữ khác nhau, viết chung một câu.", "Kiếp sau Tô Khuynh Thành nhìn ngươi như đã gặp ở đâu"],
    },
  };

  /* ================= 4. LÃO GIA GIA TRONG NHẪN ================= */
  KB.laogia = {
    ten: "Lão gia gia trong nhẫn", goi: "Lão trong nhẫn", truc: ["Nghi", "Tin"],
    luat: "Mỗi trận gọi lão ra tay được một lần. Lão dạy thật, thương thật. Nhưng lão cần một thân thể.",
    mo: { bg: "kb_laogia", x: "Ngươi nhặt được một chiếc nhẫn đồng dưới đáy chum gạo, đeo vào thì không tháo ra được nữa. Nửa đêm, có người ho.\n\n\"Đừng la. Lão phu ngủ hơi lâu.\" Giọng lão khàn, nhưng ấm. \"Tên lão à? Quên mất rồi. Hình như người ta gọi lão là {K}. Cầm lại cái chổi cho đúng cách đi, đứa nào dạy ngươi thế kia?\"" },
    hoi: [
      { r: 1, t: "Bài học đầu tiên", o: ["nui", "linh", "an", "duoc"], x: "\"Ngồi xuống nước.\" Suối tháng chạp, đá đóng băng. Lão bắt ngươi ngồi từ sáng tới tối, tối đến lại tự mắng mình: \"Hồi xưa có đứa cũng ngồi thế này. Lão nói một canh giờ, nó ngồi ba canh giờ.\" Lão im một lúc. \"Rồi sau đó lão không gặp lại nó nữa.\"", l: [
        ["Ngồi thêm hai canh giờ", "Cho bằng người ta", "Lúc bước ra, môi ngươi tím ngắt, nhưng kinh mạch thông như vừa có người quét sạch. Trong nhẫn có tiếng sụt sịt. \"Lạnh quá nên lão chảy nước mũi thôi.\"", "xp+60 hp+4", 2],
        ["Hỏi: \"Đứa đó giờ ở đâu?\"", "Lão tránh câu này", "\"Ở trong nhẫn của người khác.\" Nói xong lão biết mình lỡ lời, cả tháng sau không hắng giọng lần nào.", "xp+30 van+2", -2],
        ["Bước lên, lau khô người, đi ngủ", "Không phải lời nào cũng nghe", "\"Khá. Biết cãi.\" Nghe giọng lão, ngươi không rõ là lão đang giận hay đang mừng.", "hoi+60", -1]] },
      { r: 3, t: "Danh sách lão nhờ mua", o: ["thanh", "cho", "duoc"], x: "Lão đọc cho ngươi chép một danh sách dược liệu dài ba trang, bảo là để đúc lại thân xác. Chủ tiệm thuốc nhìn tờ giấy, mặt tái đi, kéo ngươi vào trong. \"Khách quan, bài này không phải để đúc xác. Bài này là để dọn một cái xác đang có người ở cho sạch sẽ, mà dọn vào.\"", l: [
        ["Vẫn mua đủ, không nói gì với lão", "Tin người", "Đêm ấy lão ngửi mùi thuốc, im rất lâu. \"Tiểu tử. Chủ tiệm có nói gì không?\" \"Không.\" \"Ừ.\" Rồi lão bảo ngươi đổ vị thứ bảy đi, vị ấy hỏng rồi.", "lt-120 van+4", 3],
        ["Mua, nhưng tráo một vị", "Giữ lại một đường lui", "Lão uống xong khen thơm. Sáng ra nhẫn nóng rực, lão rên cả ngày mà không hỏi câu nào. Lão biết. Ngươi cũng biết là lão biết.", "lt-80 atk+4", -3],
        ["Đặt tờ giấy xuống, hỏi thẳng lão", "Nói ra cho rõ", "\"Đúng.\" Chỉ một chữ. Mãi về sau lão mới nói tiếp: \"Lúc mới đeo nhẫn vào tay ngươi thì lão định thế. Giờ thì lão không chắc nữa.\"", "xp+50 van+2", 1]] },
      { r: 5, t: "Lần cuối lão ra tay", o: ["thanh", "cam", "sao"], x: "Kẻ tới giết ngươi mạnh quá mức. Lão tự ý bước ra khỏi nhẫn, lưng còng, chỉ có một cánh tay, đứng chắn phía trước. Sau trận ấy nhẫn nứt một đường. \"Hết hơi rồi,\" lão cười khà. \"Còn độ một lần nữa. Lần tới, hoặc lão có thân xác, hoặc thôi.\"", l: [
        ["Truyền công lực của mình vào nhẫn", "Tu vi, máu hao đi. Lão sống thêm", "Vết nứt khép lại một nửa. \"Ngu ngốc,\" lão mắng, mắng rất dài, mắng tới mức quên cả thở. Mà lão thì có thở đâu.", "xp-30 mau-30 van+5", 3],
        ["Hứa sẽ tìm cho lão một cái xác khác", "Tìm được hay không là chuyện sau", "\"Xác người chết thì lão không vào được, xác người sống thì lão không nỡ.\" Lão vỗ vai ngươi, bàn tay đi xuyên qua áo. \"Thôi, uống trà đi.\"", "xp+40", 1],
        ["Tháo thử chiếc nhẫn", "Nó vẫn không ra", "Ngươi xoay, ngươi kéo. Lão im lặng nhìn. \"Hồi trước lão cũng thử tháo,\" lão nói. \"Lúc người đeo nó là lão.\"", "xp+30", -3]] },
    ],
    cuoi: { r: 7, t: "Đêm chiếc nhẫn vỡ", o: ["an", "linh", "chua"], x: "Đêm rằm. Nhẫn vỡ tới vòng cuối cùng. Lão ngồi đối diện ngươi, trong suốt như khói, giữa hai người là lò thuốc đang sôi. \"Tới lúc rồi. Tiểu tử, cho lão hỏi một câu. Ngươi có mệt không? Mệt thì để lão đi thay cho một đoạn.\"", l: [
      ["\"Có. Mệt lắm.\" Rồi nhắm mắt lại", "Ngươi hiểu lão đang hỏi gì", "doi", (v) => v >= 0],
      ["Đập vỡ nốt chiếc nhẫn", "Không ai được ở trong đầu ta", "dap", (v) => v <= 1],
      ["Đổ cả lò thuốc lên một thân gỗ dưỡng hồn, khắc hình lão", "Cần lão thật lòng với ngươi", "thay", (v) => v >= 6]] },
    ket: {
      doi: ["Người trong nhẫn", "Tối. Chật. Có mùi gạo. Ngươi nghe tiếng bước chân của chính mình đi ở bên ngoài, nhẹ nhõm, huýt sáo. Lão không quay lại. Rất lâu sau, có thể là mấy nghìn năm, có một bàn tay bé xíu nhặt ngươi lên từ đáy chum. Ngươi hắng giọng, cố nói cho thật khẽ: \"Đừng la.\"", "Kiếp sau, lão trong nhẫn chính là ngươi của kiếp này"],
      dap: ["Không ai ở trong đầu ta", "Vòng đồng gãy làm bốn. Lão tan đi, không giận, còn kịp chỉnh lại cổ áo cho ngươi. Từ đó nửa đêm không còn ai ho. Ngươi luyện công một mình, luyện rất đúng, và mỗi lần đúng thì lại dừng một nhịp, chờ ai đó nói: \"Khá.\"", "Kiếp sau tâm vững, khó bị đoạt xá"],
      thay: ["Thầy trò hai đời", "Tượng gỗ mở mắt, việc đầu tiên là chê mũi khắc lệch. Lão tập đi như trẻ con, ngã bảy lần, lần thứ tám bám vào vai ngươi. \"Hồi xưa lão cũng có một đứa đồ đệ,\" lão nói. \"Lão giành mất đời nó rồi hối hận bốn nghìn năm.\" Lão nhìn xuống đôi chân gỗ của mình. \"Đi. Lão dẫn ngươi đi uống rượu. Lần này lão trả tiền.\"", "Kiếp sau công pháp đầu tiên mạnh hơn"],
    },
  };

  /* ================= 5. THÔN THIÊN ================= */
  KB.thonphe = {
    ten: "Thôn Thiên Ma Thể", goi: "Cơn đói", truc: ["Ăn", "Nhịn"],
    luat: "Hạ ai thì nuốt được sức của kẻ ấy. Nuốt cả ký ức. Càng nuốt càng đói.",
    mo: { bg: "kb_thonphe", x: "Đó là một con chuột linh, to bằng bàn tay, chết ngay dưới chân ngươi. Ngươi cúi xuống định vứt nó đi. Lúc đứng lên thì trong tay chẳng còn gì cả, còn trong đầu ngươi có thêm một thứ: đường hầm dưới bếp, mùi phô mai, nỗi sợ mèo.\n\nBụng ngươi sôi lên một tiếng. Chưa bao giờ ngươi biết thế nào là đói." },
    hoi: [
      { r: 1, t: "Bữa đầu tiên có tên", o: ["sao", "nui", "quan"], x: "Tên cướp nằm dưới đất, còn thoi thóp. Hắn cướp của mười bảy nhà, chẳng ai khóc hắn đâu. Cơn đói trong ngươi ngồi dậy, rất ngoan, rất kiên nhẫn. Nó chỉ chờ ngươi gật đầu.", l: [
        ["Ăn", "Công kích, khí huyết", "Sức hắn chảy vào ngươi, nóng và mặn. Cùng với nó là một căn nhà lá, một người mẹ mù ngồi bậc cửa hỏi: con về đấy à. Ngươi đứng giữa đường, tự dưng muốn trả lời.", "atk+6 hp+6", -2],
        ["Bỏ đi, bụng đau quặn", "Nhịn được một lần", "Ngươi đi được nửa dặm thì phải ngồi xuống, nhai cả một ổ bánh mì. Không no. Nhưng ổ bánh ấy là của ngươi, không kèm theo chuyện của ai.", "hoi+40 van+3", 2],
        ["Ăn một nửa, rồi đi tìm người mẹ ấy", "Sức, và một món nợ", "Bà sờ mặt ngươi. \"Gầy đi rồi.\" Ngươi ở lại vá mái nhà, gọi bà là mẹ bằng giọng của hắn. Hôm đi, bà dúi cho cái bánh.", "atk+3 hp+3 van+2", 1]] },
      { r: 4, t: "Những đứa con không phải của ngươi", o: ["thon", "tran", "thanh"], x: "Ngươi bước vào một ngôi làng chưa từng tới, và gọi đúng tên từng đứa trẻ. Trong đầu ngươi có ba mươi mốt cuộc đời. Một đứa bé gái chạy lại ôm chân ngươi, rồi lùi ra. \"Chú có mắt của cha cháu.\"", l: [
        ["Kể cho nó nghe về cha nó", "Trả lại một ít", "Ngươi kể hai ngày liền, chuyện nào cũng đúng từng chi tiết. Kể xong chuyện nào thì chuyện ấy nhạt đi trong đầu ngươi, như mực gặp nước. Con bé gật đầu, cất hết vào nó.", "xp+30 danhvong+6", 3],
        ["Đi vòng qua làng", "Đừng để ai nhận ra", "Ngươi kéo sụp mũ. Từ đó về sau, đi tới đâu ngươi cũng có cảm giác mình từng sống ở đấy.", "xp+40", 0],
        ["Đói quá. Vào làng.", "Mạnh lên rất nhiều", "Sáng hôm sau trong làng không còn khói bếp. Trong đầu ngươi có thêm bốn mươi hai người, và người nào cũng đang hỏi vì sao.", "atk+14 hp+14 acdanh+25", -6]] },
      { r: 7, t: "Kẻ đói thứ hai", o: ["di", "ma", "cam"], x: "Dưới đáy một ngôi đền cổ có một người ngồi quay mặt vào tường. Hắn cũng là Thôn Thiên Thể, già hơn ngươi chín nghìn năm. Hắn không quay lại. \"Ta quên mất mặt mình rồi. Mỗi sáng dậy ta là một người khác. Hôm nay hình như ta là một cô thợ dệt.\" Tay hắn vẫn đang dệt, dệt không khí.", l: [
        ["Hỏi hắn làm sao cho hết đói", "Hắn đã tìm chín nghìn năm", "\"Có một cách. Ăn chính cái miệng của mình.\" Hắn cười khúc khích bằng giọng cô thợ dệt. \"Ta không dám. Sợ ăn xong thì chẳng còn ai ở nhà.\"", "xp+60 van+2", 2],
        ["Ăn hắn", "Chín nghìn năm công lực", "Hắn thở phào. Đó là bữa no đầu tiên trong đời ngươi, no đúng một canh giờ.", "atk+18 hp+18 acdanh+6", -5],
        ["Ngồi xuống, giúp hắn nhớ lại tên mình", "Mất rất nhiều thời gian", "Bảy tháng, ngươi gỡ từng cuộc đời ra khỏi hắn như gỡ rối chỉ. Ở tận cùng là một cậu bé chăn trâu. \"À,\" hắn nói. \"Ta là thằng Tèo.\" Rồi hắn ngủ, và không dậy nữa.", "danhvong+10 van+4", 4]] },
    ],
    cuoi: { r: 9, t: "Đói tới tận trời", o: ["cam", "di", "ma"], x: "Không còn kẻ nào trên đất này làm ngươi no được. Ngươi ngẩng đầu nhìn lên. Trời hôm ấy rất xanh, rất đầy. Lần đầu tiên ngươi hiểu người ngồi trên cao kia vì sao lại ăn, và vì sao không bao giờ dừng.", l: [
      ["Há miệng", "Ăn cả trời", "troi", (v) => v <= 0],
      ["Nhả hết ra", "Trả lại từng người một", "nha", (v) => v >= 1],
      ["Quay cái miệng ấy vào trong", "Cần đã học được từ kẻ đi trước", "minh", (v) => v >= 6]] },
    ket: {
      troi: ["Kẻ đói thứ ba", "Trời có vị nhạt, hơi tanh, giống nước vo gạo. Ngươi ăn hết tầng thứ nhất thì quên tên mẹ. Hết tầng thứ ba thì quên tên mình. Ở tầng thứ chín có một cái ghế, ngươi ngồi xuống vì mỏi chân. Dưới kia có đứa trẻ nào đó ngẩng lên nhìn, bụng nó sôi một tiếng. Ngươi thấy thương nó, và thấy nó ngon.", "Kiếp sau, thiên hạ kể về một kẻ đã ăn trời"],
      nha: ["Trả lại từng người", "Họ bước ra khỏi ngươi, xếp thành một hàng rất dài. Tên cướp chào ngươi, nhờ ngươi nhắn với mẹ hắn. Người cha cúi xuống bế con. Con chuột linh là kẻ ra cuối cùng, nó dừng lại ngửi tay ngươi. Khi tất cả đã đi hết, ngươi ngồi xuống, nhẹ tới mức gió thổi cũng lung lay, và nghe bụng mình sôi. Đói bình thường. Ngươi đi tìm bát cháo.", "Kiếp sau ít bị kẻ thù truy đuổi"],
      minh: ["Ăn chính mình", "Cái miệng nuốt cái miệng. Có một khoảnh khắc chẳng còn gì cả, không ngươi, không đói, không trời. Rồi ở giữa khoảng không ấy, có ai đó gõ cửa. \"Có ai ở nhà không?\" Giọng của ngươi, hồi còn chưa biết đói. Ngươi mở cửa cho nó vào.", "Kiếp sau linh căn thuần hơn"],
    },
  };

  /* ================= 6. KHÍ VẬN CHI TỬ ================= */
  KB.khivan = {
    ten: "Khí vận chi tử", goi: "Vận may", truc: ["Hưởng", "Trả"],
    luat: "Ngã cũng nhặt được bí kíp, đồ rơi cao hơn một phẩm. Vận may ấy lấy từ đâu ra thì chưa ai nói.",
    mo: { bg: "kb_khivan", x: "Ngươi hắt hơi, trượt chân, rơi xuống vực, đáp trúng một đống rơm, trong đống rơm có một cuốn bí kíp, trong bí kíp kẹp một tấm ngân phiếu. Ngươi trèo lên, phủi áo. Trên đường về lại nhặt được thêm một thanh kiếm.\n\nCùng buổi chiều hôm ấy, {B} đi đúng con đường đó, bước đúng những bước chân đó, và gãy chân." },
    hoi: [
      { r: 1, t: "Chuyện nhỏ", o: ["quan", "tran", "cho"], x: "Ngươi gieo xúc xắc mười ván thì thắng cả mười. Ông chủ sòng cười méo xệch, ra sau nhà ngồi khóc. Ngươi để ý lần này là lần thứ năm: cứ mỗi lần ngươi nhặt được gì, thì trong vòng ba dặm lại có người đánh rơi đúng thứ ấy.", l: [
        ["Vui thì cứ chơi tiếp", "Linh thạch", "Hai mươi ván nữa. Túi nặng trĩu. Ra khỏi cửa, ngươi bước qua một người đang quỳ dưới đất tìm cái gì đó, tìm mãi.", "lt+260", -2],
        ["Trả lại hết, rồi lần theo xem ai vừa đánh rơi", "Tìm cho ra lẽ", "Tới tối thì tìm được bảy người. Người thứ bảy đánh rơi tiền thuốc cho con. Ngươi đặt lại tận tay. Tối ấy trời đổ mưa, ngươi quên mang ô. Chuyện chưa từng xảy ra bao giờ.", "danhvong+6", 3],
        ["Thử cố tình thua", "Xem vận may có nghe lời không", "Ngươi nhắm mắt, ném bừa. Xúc xắc đứng trên một góc. Cả sòng im phăng phắc. Nhà cái xin thua.", "lt+120 van+3", 0]] },
      { r: 3, t: "Quẻ không lấy tiền", o: ["tran", "an", "di"], x: "Một thầy bói mù ngồi dưới mái hiên vắng, không treo biển, cũng chẳng nhận linh thạch. Ông lật một thẻ tre đặt lên bàn: trên thẻ không ghi hạn chết của ngươi, mà ghi đủ tên những người đã xui kể từ chiều ngươi trượt chân. \"Ngươi tưởng trời thương mình à?\" ông khẽ gõ ngón tay xuống bàn. \"Vận may này không phải quà. Nó là tiền cọc trời gửi tạm trong túi ngươi, nuôi ngươi nguyên vẹn cho tới ngày đòi cả vốn lẫn lãi.\"", l: [
        ["Cất thẻ tre đi, vẫn tin mình thắng", "Giữ lấy vận may", "Ông không giữ ngươi lại. Ra khỏi hiên, gió thổi rơi một túi tiền ngay trước mũi giày. Túi nặng trĩu, nhưng dưới đáy có vết mực đỏ giống hệt nét chữ trên thẻ tre.", "lt+180 xp+20", -3],
        ["Rút tay khỏi túi tiền, thử đi một ngày không đụng tới may", "Tự nếm thử xui rủi", "Trưa ấy ngươi đạp vỡ bát, chiều trượt chân ở bậc thềm. Đau điếng. Thế mà tối về, ông lái xe bên cạnh cười bảo cả ngày nay trâu không đổ ách.", "van+2 hp+4", 3],
        ["\"Nếu là tiền cọc, thế người cầm sổ là ai?\"", "Hỏi cho rõ", "Ông mù lắc đầu, khép thẻ tre lại. \"Không phải ta. Ta chỉ giữ giùm một trang rách.\" Trước khi ngươi bước đi, ông dặn: \"Đừng quá tham, cũng đừng vội tin là mình tự chọn.\"", "xp+40", 0]] },
      { r: 5, t: "Bốn người đi, một người về", o: ["bi", "mo", "sao"], x: "Bí cảnh sập. Đá rơi quanh ngươi thành một vòng tròn rất đẹp, không trúng một hòn. Ba người đi cùng nằm dưới đá. {B} còn thở, giơ tay về phía ngươi, rồi rụt lại. \"Đừng lại gần,\" người ấy nói. \"Mỗi lần ngươi lại gần là ta lại xui.\"", l: [
        ["Lại gần, tự tay bới từng hòn đá", "Mặc kệ, cứ cứu", "Đá lăn tránh ngươi, lăn đè lên người khác. Ngươi phải bịt mắt, nghĩ thật lực tới chuyện xui xẻo, bới tới bật cả móng tay. Cứu được hai người.", "mau-40 danhvong+8 van-3", 4],
        ["Đứng xa, gọi người khác tới cứu", "Có khi thế lại tốt hơn", "Ngươi chạy ba mươi dặm đi gọi người. Họ tới kịp. Suốt dọc đường ngươi không nhặt được gì cả, và ngươi mừng vì điều đó.", "xp+30 danhvong+4", 2],
        ["Nhặt hết bảo vật rồi ra ngoài", "Đồ quý", "Bảo vật tự lăn tới chân ngươi. Ngươi không nhìn lại. Sau lưng có người gọi tên ngươi, gọi một lần thôi.", "do:r1 do:r1 lt+200", -4]] },
    ],
    cuoi: { r: 7, t: "Sổ nợ của trời", o: ["di", "an", "chua"], x: "Trong ngôi miếu hoang có một ông già ngồi gảy bàn tính. Ông không ngẩng lên. \"May mắn trên đời chỉ có bấy nhiêu, chia đều thì ai cũng vừa đủ. Trời thương ngươi, nên lấy bớt của những người đứng gần ngươi.\" Ông đẩy bàn tính sang. \"Tính tới sáng nay, ngươi đang nợ mười một nghìn bốn trăm người.\"", l: [
      ["\"Nợ thì để đó.\"", "Con cưng của trời vẫn là con cưng", "cung", (v) => v <= -1],
      ["\"Trả hết.\"", "Từ nay ngươi là người bình thường", "tra", (v) => v >= 2],
      ["Úp bàn tính lại. \"Cược một ván với trời.\"", "Cần từng thắng cả chính vận may của mình", "cuoc", (v) => v >= -1 && v <= 4]] },
    ket: {
      cung: ["Con cưng của trời", "Ngươi sống rất lâu, rất vui, chưa một lần vấp ngã. Quanh ngươi người ta cứ thay nhau rời đi, nhẹ nhàng như lá rụng. Tới năm ba trăm tuổi, ngươi nhận ra đã lâu lắm rồi không có ai ngồi cùng bàn với mình. Ngươi gieo xúc xắc. Mặt sáu. Vẫn là mặt sáu.", "Kiếp sau khí vận khởi đầu rất cao"],
      tra: ["Trả hết vận may", "Bước ra khỏi miếu, ngươi vấp bậc cửa, ngã sấp mặt. Có người chạy lại đỡ, là {B}, cái chân cũ đi lại bình thường. \"Ngươi mà cũng biết ngã à?\" Ngươi ngồi bệt giữa đường, mũi chảy máu, cười tới mức không đứng dậy nổi. Đó là cú ngã hay nhất đời ngươi.", "Kiếp sau bạn bè quanh ngươi sống lâu hơn"],
      cuoc: ["Đánh bạc với trời", "Ngươi cược cả vận may của mình, trời cược cả bầu trời. Xúc xắc quay rất lâu, lâu tới mức ông già kịp pha một ấm trà. Nó dừng lại, đứng trên một góc. \"Hoà,\" ông già nói, lần đầu tiên ngẩng lên, mắt đầy sao. \"Chưa từng có ai hoà.\" Từ hôm đó trên đời không còn ai quá may, cũng không còn ai quá xui. Ngươi vẫn giữ con xúc xắc. Nó vẫn đứng nghiêng.", "Kiếp sau được gieo lại thiên phú thêm lần nữa"],
    },
  };

  /* ================= 7. CHIẾC BÌNH NHỎ ================= */
  KB.binhnho = {
    ten: "Chiếc bình nhỏ", goi: "Bình nhỏ", truc: ["Lộ ra", "Giữ kín"],
    luat: "Đêm trăng, bình đọng một giọt nước xanh. Tưới vào cây thuốc thì một đêm bằng trăm năm. Đừng để ai biết.",
    mo: { bg: "kb_binhnho", x: "Trong bụi rậm sau vườn thuốc có một cái bình nhỏ xíu, xanh như mắt mèo, nắp không mở được. Ngươi để nó trên bậu cửa sổ, rồi quên mất.\n\nĐêm rằm, trong bình đọng một giọt nước. Ngươi lỡ tay làm đổ lên chậu linh thảo héo. Sáng ra, chậu cây cao ngang ngực, hoa nở, tuổi thuốc ba trăm năm. Ngươi đóng cửa sổ lại, rất chậm, rất khẽ." },
    hoi: [
      { r: 1, t: "Có người đếm thuốc", o: ["cho", "thanh", "tran"], x: "Ngươi bán thuốc ở chợ, mỗi lần một ít, mỗi lần một chỗ khác nhau, mỗi lần một bộ râu khác nhau. Hôm nay ông chủ tiệm nhìn gốc sâm trăm năm, rồi nhìn ngươi. \"Tháng trước có một người râu dài bán cho ta một gốc y như vậy. Rễ cũng cong về bên trái. Hai gốc này mọc cùng một luống.\"", l: [
        ["Thu sâm lại, đi ngay, từ nay không bán ở đây nữa", "Cẩn thận vẫn hơn", "Ngươi đi vòng bảy con phố, đổi ba bộ quần áo. Về tới nhà, ngươi ngồi cắt hết rễ sâm cho cong về đủ mọi phía.", "lt+60 xp+20", 2],
        ["Cho ông ta một gốc, xin giữ miệng", "Mua một người bạn, hoặc một mối nguy", "Ông ta cầm gốc sâm, thở dài, bỏ thêm tiền vào tay ngươi. \"Ta không hỏi. Nhưng ai rồi cũng sẽ hỏi.\"", "lt+180", -1],
        ["Bán luôn cả mười gốc", "Rất nhiều linh thạch", "Cả chợ dừng tay lại nhìn. Tối ấy quanh nhà ngươi có tiếng bước chân, đi nhẹ, đi vòng quanh.", "lt+600", -3]] },
      { r: 3, t: "Mặt đất sau vườn", o: ["duoc", "thon", "linh"], x: "Một đêm rằm, ngươi cúi nhìn chậu thuốc vừa nở hoa, bỗng khựng lại. Đất quanh chậu trắng bệch như tro. Cây cỏ sát vách khô quắt dù tối qua vừa đổ mưa. Lão trồng rau nói giếng làng tự nhiên cạn tận đáy. Hoá ra chiếc bình chẳng hề đẻ ra năm tháng từ hư không — nó chỉ rút sớm mùa xuân của cả vùng đất quanh ngươi để dồn vào một giọt nước xanh.", l: [
        ["Dời vườn lên đỉnh đá hoang, giấu cả vết tro", "Giữ kín, cây vẫn lớn", "Đá không có cỏ để héo. Cây thuốc vẫn nở đều mỗi đêm trăng, chỉ là sáng ra hai bàn tay ngươi lạnh ngắt, nứt nẻ như vỏ cây khô.", "xp+40 lt+120", 3],
        ["Đổ một giọt xuống đất cằn, lần theo mạch rễ", "Tìm xem nó lấy của ai", "Ngươi đào xuống ba thước. Vệt ẩm xanh dẫn thẳng ra giếng làng rồi tới một nấm mồ vô danh bên sườn đồi. Hoa trên mộ rụng trắng. Ngươi ngồi yên rất lâu.", "van+3 xp+30", 0],
        ["Chia bớt thuốc cho dân làng đang khát nước", "Lộ ra, trả bớt mùa xuân", "Không ai hỏi gốc sâm lấy ở đâu, nhưng sáng hôm sau nước giếng hồi lại nửa gang. Từ hôm ấy, quanh cổng nhà ngươi bắt đầu có bóng người đứng ngóng.", "danhvong+8 lt-40", -3]] },
      { r: 5, t: "Cô gái ngồi ho", o: ["duoc", "chua", "thon"], x: "Cô ngồi trước cửa y quán, ho vào một cái khăn, gấp lại, rồi mỉm cười với ngươi như thể ngươi bắt gặp cô làm chuyện gì xấu hổ lắm. Bệnh của cô cần một cây Tục Mệnh nghìn năm. Trên đời không còn cây nào. Trong vườn ngươi có một mầm, cao bằng đốt ngón tay.", l: [
        ["Đêm ấy tưới hết ba giọt để dành", "Cứu người. Có thể có người thấy", "Cây cao vụt lên giữa đêm, sáng cả vườn. Sáng ra cô ăn hết bát thuốc, hỏi: \"Cây này bao nhiêu tuổi?\" \"Một đêm.\" Cô nhìn ngươi, gật đầu, và không bao giờ kể với ai.", "van+5 danhvong+3", 1],
        ["Nói không có, rồi về", "Bí mật là mạng sống", "Mùa xuân năm sau ngươi đi ngang qua y quán. Cái ghế trước cửa trống. Mầm cây trong vườn đã cao tới đầu gối. Nó không biết gì cả.", "xp+40", 3],
        ["Mang cả bình tới, tưới ngay trước mặt mọi người", "Ai cũng thấy", "Cô sống. Cả y quán quỳ xuống. Từ đêm hôm sau, ngươi không còn ngủ ở nhà mình được nữa.", "danhvong+15", -5]] },
    ],
    cuoi: { r: 7, t: "Chủ của chiếc bình", o: ["an", "duoc", "linh"], x: "Người ấy tới lúc trời chưa sáng, đứng ngắm vườn thuốc, tay chắp sau lưng. Không già, không trẻ. \"Bình của ta đấy. Ta đánh rơi từ hồi còn trồng cây trên kia.\" Người ấy không chìa tay ra đòi. \"Ngươi dùng nó làm gì?\"", l: [
      ["\"Để sống sót.\"", "Trả lời thật", "vuon", (v) => v >= 2],
      ["Đập vỡ nó, cho nước chảy xuống lòng đất", "Để ai cũng có phần", "vo", (v) => v <= 0],
      ["Trả lại bình. \"Dạy ta cách trồng.\"", "Cần từng cứu người bằng nó mà không khoe", "trong", (v) => v >= -1 && v <= 4]] },
    ket: {
      vuon: ["Dược viên nghìn năm", "\"Vậy thì giữ lấy.\" Người ấy đi mất. Ngươi xây hàng rào cao thêm một thước, rồi một thước nữa. Nghìn năm sau, trong núi có một khu vườn không ai tìm ra, thuốc trong ấy đủ cứu cả thiên hạ. Có một ông già sống ở đó, rất khoẻ, rất an toàn, thỉnh thoảng đứng sau hàng rào nghe tiếng người đi đường ho.", "Kiếp sau thọ nguyên dài hơn"],
      vo: ["Bình vỡ, đất xanh", "Nước xanh ngấm vào đất, chảy theo mạch ngầm đi khắp nơi. Mùa ấy cây dại bên đường cũng thành thuốc. Trẻ con ốm thì ra bờ ruộng nhổ một nắm lá. Mấy tông môn sống bằng nghề bán đan sập tiệm cả loạt, treo giải lấy đầu ngươi. Không ai chịu chỉ ngươi ở đâu. Bà bán cháo giấu ngươi trong bếp.", "Kiếp sau linh thảo mọc nhiều hơn"],
      trong: ["Người trồng cây", "Người ấy cười, xắn tay áo. Bài đầu tiên là chờ. Bài thứ hai cũng là chờ. Tới bài thứ mười thì ngươi trồng được một cây sâm bằng nước giếng, mất đúng trăm năm, rễ cong về bên trái. Ngươi ngồi ngắm nó cả buổi chiều, thấy mình chưa từng có thứ gì quý bằng.", "Kiếp sau luyện đan khéo tay hơn"],
    },
  };

  /* ================= 8. MÔ PHỎNG ================= */
  KB.mophong = {
    ten: "Cây bút viết trước đời mình", goi: "Cây bút", truc: ["Sống theo", "Viết lại"],
    luat: "Mỗi quyển được viết nháp trước trận lớn một lần, xem mình chết thế nào. Chết nháp càng nhiều, càng khôn.",
    mo: { bg: "kb_mophong", x: "Ngươi mua một cây bút cũ ở hàng đồng nát, về nhà chấm mực viết thử tên mình. Bút không dừng lại. Nó viết tiếp, bằng đúng nét chữ của ngươi:\n\n\"Năm mười chín tuổi, {T} ăn phải nấm lạ, chết. Năm mười chín tuổi, {T} không ăn nấm, bị trâu húc, chết. Năm mười chín tuổi, {T} ở nhà cả ngày, trần nhà sập, chết.\" Bút ngừng lại, như đang nghĩ. \"Năm mười chín tuổi, {T} mua một cây bút cũ.\"" },
    hoi: [
      { r: 1, t: "Bản nháp thứ bốn mươi", o: ["thanh", "chua", "quan"], x: "Bản nháp thứ bốn mươi viết rất dài. Trong đó ngươi làm một người buôn vải, lấy vợ, có hai đứa con, chết già bên bếp lửa. Không chém ai, không ai nhớ. Bên lề có một dòng, mực nhoè: \"Bản này tốt.\" Nét chữ là của ngươi. Nhưng ngươi chưa từng viết dòng ấy.", l: [
        ["Xé đi, chọn bản có nhiều sức mạnh nhất", "Công kích, khí huyết", "Ngươi chép theo từng chữ, tránh từng cái hố đã viết sẵn. Mọi việc đúng như trong giấy. Đúng tới mức hơi chán.", "atk+6 hp+4 xp+40", -2],
        ["Gấp lại, cất vào ngực áo", "Giữ một đời chưa sống", "Từ hôm ấy thỉnh thoảng ngươi mơ thấy mùi vải mới, và tiếng hai đứa trẻ cãi nhau xem ai được ngồi cạnh ngươi.", "van+4", 1],
        ["Viết bên dưới: \"Ngươi là ai?\"", "Hỏi cây bút", "Bút run lên. Mãi mới có chữ, viết rất nhỏ: \"Bản nháp.\"", "xp+30 van+2", 2]] },
      { r: 3, t: "Trang không có số", o: ["di", "an", "mo"], x: "Đêm ấy ngươi mơ thấy một quán trà nhỏ, ba người ngồi quanh bàn đều giống hệt ngươi: một người mặt tím vì nấm lạ, một người băng kín sườn vì trâu húc, một người áo phủ bụi vôi. Họ không giận, chỉ lặng lẽ nhìn ngón tay dính mực của ngươi. Người bị trâu húc khẽ cười: \"Mỗi lần ngươi né được một dòng, lại có một đứa chúng ta tắt đèn ở đâu đó.\" Thì ra cây bút không cho ngươi viết nháp — nó đang xoá dần các bản khác để ép còn đúng một đời.", l: [
        ["Vẫn gạch bỏ hết những cái chết kia", "Né sạch hoạ, tăng sức mạnh", "Mỗi nét gạch xuống, một bóng người trong mơ lại tan thành khói mực. Tay ngươi vững hơn, chữ ngay ngắn hơn, chỉ là ngươi quên mất mùi nấm rừng thơm thế nào.", "xp+50 atk+4", -3],
        ["Khép sổ, tự đi trọn một ngày không đọc trước", "Sống thử ngoài kịch bản", "Trưa ấy ngươi rách gấu áo, ăn phải bát mì mặn chát. Tối mở sổ, trang hôm nay trắng tinh — lần đầu tiên ngòi bút run run vì không đoán nổi bước chân ngươi.", "van+3 hoi+40", 3],
        ["Chép tên cả ba người kia lên lề giấy", "Giữ lại những đời đã mất", "Ngòi bút bỗng ấm lên. Ba bóng người trong mơ ngồi uống cạn chén trà. \"Đủ rồi,\" người mặc áo vôi gật đầu. \"Ít ra còn có một người nhớ.\"", "danhvong+4 van+2", 1]] },
      { r: 5, t: "Trang giấy dính vào nhau", o: ["di", "an", "mo"], x: "Có hai trang dính vào nhau. Ngươi tách ra, và đọc được đúng những gì mình đang làm: \"{T} tách hai trang giấy, đọc tới dòng này, ngẩng đầu lên nhìn trần nhà.\" Ngươi ngẩng đầu lên nhìn trần nhà. Phía trên đó, rất xa, có tiếng bút chạm giấy.", l: [
        ["Nói to lên trần nhà: \"Viết đẹp vào.\"", "Có người đang nghe", "Tiếng bút ngừng lại. Rồi có gì đó như tiếng cười. Hôm sau ngươi nhặt được một thanh kiếm tốt nằm ngay giữa đường, chỗ mà không ai lại đi đánh rơi kiếm.", "do:r1", 0],
        ["Lấy mực bôi đen cả trang", "Thử xem mình còn không", "Tối om. Không nóng, không lạnh. Rồi ngươi nghe tiếng mình thở, trong bóng tối, không cần ai viết ra cả. Ngươi ngồi đó, mừng tới run người.", "hp+8 van+3", 4],
        ["Đọc tiếp trang sau", "Biết trước chuyện sắp tới", "Trang sau ghi hết. Ai còn, ai mất, vào ngày nào. Ngươi học thuộc. Từ đó gặp ai ngươi cũng nhìn họ hơi lâu một chút.", "xp+80 atk+4", -3]] },
    ],
    cuoi: { r: 7, t: "Dòng cuối cùng", o: ["di", "chua", "an"], x: "Mực sắp cạn, còn đủ một câu. Bút nằm im trong tay ngươi, lần đầu tiên không tự viết. Trên giấy đã có sẵn hai chữ: \"Và rồi\".", l: [
      ["Viết: \"{T} thắng tất cả, sống mãi mãi.\"", "Ai mà chẳng muốn thế", "nhap", (v) => v <= 0],
      ["Đặt bút xuống, để trống", "Không ai viết nữa", "gac", (v) => v >= 3],
      ["Viết tiếp bản nháp thứ bốn mươi", "Cần đã giữ nó tới giờ", "vai", (v) => v >= 0 && v <= 4]] },
    ket: {
      nhap: ["Bản nháp thứ bốn mươi mốt", "Ngươi thắng tất cả, sống mãi mãi. Câu văn ngay ngắn, không có lỗi. Ở đâu đó phía trên, có người đọc lại, chống cằm, rồi lấy tay vò tờ giấy. \"Chán,\" người ấy nói bằng giọng của ngươi, rồi với lấy một tờ mới. \"Năm mười chín tuổi, {T}...\"", "Kiếp sau, ngươi mơ hồ nhớ được vài bản nháp"],
      gac: ["Gác bút", "Không có chữ nào hiện ra nữa. Ngươi ngồi chờ một lúc theo thói quen, rồi đứng dậy. Bên ngoài trời sắp mưa hay sắp nắng, chẳng có chỗ nào ghi. Ngươi mang theo cái ô. Đi được nửa đường thì ném ô đi, vì chợt muốn biết nếu mưa thì sẽ thế nào.", "Kiếp sau không quẻ nào đoán được ngươi"],
      vai: ["Người buôn vải", "Mười lăm năm sau, ở một thị trấn nhỏ có một ông chủ tiệm vải tính tiền rất chậm vì hay bận dỗ con. Người đi đường kể có một tu sĩ lừng lẫy bỗng dưng biến mất khỏi giang hồ. Ông nghe xong bảo tiếc nhỉ, rồi quay vào trong. Bếp đang đỏ lửa. Có hai đứa trẻ cãi nhau xem ai được ngồi cạnh ông.", "Kiếp sau nhân duyên tới sớm hơn"],
    },
  };

  /* ================= 9. XUYÊN THƯ ================= */
  KB.xuyenthu = {
    ten: "Vào vai phản diện", goi: "Nguyên tác", truc: ["Đúng vai", "Lệch vai"],
    luat: "Ngươi nhớ ra mình từng đọc cuốn truyện này. Trong đó, kẻ mang tên ngươi là phản diện, chết ở chương ba mươi bảy.",
    mo: { bg: "kb_xuyenthu", x: "Đang ăn cơm, ngươi buông đũa. Ngươi nhớ ra rồi. Cái tên này, cái sân này, cả vết nứt trên trời kia. Ngươi từng đọc hết trong một đêm, dưới ánh đèn, ở một nơi không có linh khí.\n\nCuốn truyện có một nhân vật chính, là {B}. Và một tên phản diện nhỏ, hay cười khẩy, cướp đồ, đẩy người ta xuống vực, tới chương ba mươi bảy thì bị nhân vật chính một kiếm chém đôi. Tên hắn là {T}." },
    hoi: [
      { r: 1, t: "Chương bảy: bờ vực", o: ["nui", "sao", "cam", "di"], x: "Đúng chương bảy. {B} đứng bên bờ vực, lưng quay về phía ngươi. Theo truyện, ngươi sẽ đẩy, người ấy rơi xuống, nhặt được truyền thừa, ba năm sau quay lại báo thù. Dưới vực hẳn là truyền thừa đã trải sẵn rồi. {B} ngoái lại: \"Ngươi đứng đó làm gì? Gió to đấy.\"", l: [
        ["Đẩy, cho đúng cốt truyện", "Nhân vật chính sẽ được truyền thừa", "Ngươi nói khẽ: \"Xin lỗi. Bên dưới có quà.\" Rồi đẩy. Tiếng la nhỏ dần. Ngươi đứng trên bờ, cố cười khẩy cho đúng nét, cười rất tệ.", "xp+60 acdanh+4", -3],
        ["Kéo người ấy lại, rồi tự nhảy xuống", "Cướp cơ duyên của nhân vật chính", "Truyền thừa nằm trong một cái rương, trên rương đề tên {B}. Ngươi ngần ngừ, lấy một nửa, nửa kia gói lại mang lên. \"Nhặt được. Hình như của ngươi.\"", "sach:r xp+50 atk+4", 2],
        ["Rủ nhau về ăn cơm", "Chẳng ai rơi cả", "Truyền thừa dưới vực chờ mãi không có ai tới. Trên đường về, ba hòn đá lăn, hai con hổ xuất hiện, một cây cầu gãy. Câu chuyện đang cố sức đẩy một trong hai người xuống đâu đó.", "van+4", 3]] },
      { r: 3, t: "Chương mười lăm: những cuốn sách giống nhau", o: ["di", "thanh", "an"], x: "Ngươi tới tửu lầu đúng ngày nguyên tác tả sẽ có cơ duyên, nhưng bàn ấy chỉ đặt một cuốn sổ rách. Bên trong ghi mười hai cái tên. Ngươi đọc mãi mới rùng mình: cả mười hai người đều từng tin mình là kẻ duy nhất đọc qua cuốn truyện này, kẻ thấy mình vai chính, kẻ thấy mình phản diện, và dòng nào cũng đứt ở chương ba mươi bảy. Thứ trong đầu ngươi không phải nguyên tác — nó là bản dụ đã dẫn sẵn mười hai người đi tới cùng một lưỡi kiếm.", l: [
        ["Cất cuốn sổ, vẫn đi đúng chương sau", "Thuộc bài thì vẫn có quà", "Rời quán, ngươi nhặt ngay được túi tiền mà sách từng nhắc. Chỉ khác một điều: dưới đáy túi có mẩu giấy gấp tư, viết số mười ba.", "lt+150 xp+30", -3],
        ["Đi ngược hướng sách ghi, sang một thành khác", "Rời khỏi đường ray", "Suốt cả tháng chẳng có kỳ ngộ nào, cũng chẳng ai vỗ vai bắt ngươi nói thoại. Trong tay áo, cảm giác quen thuộc về chương kế mờ đi một nét.", "van+3 xp+40", 3],
        ["Hỏi chủ quán xem ai bỏ lại cuốn sổ", "Lần cho ra gốc", "Ông lão chỉ khoảng sân sau: \"Ông khách trước viết suốt ba đêm rồi cười. Bảo chỉ cần đứa sau chịu cười khẩy đúng chỗ là xong.\" Ông rót cho ngươi chén trà nguội.", "van+2 atk+3", 0]] },
      { r: 5, t: "Chương hai mươi ba: cốt truyện tự sửa", o: ["thanh", "quan", "gia"], x: "Dù ngươi làm gì, người ta vẫn nhìn ngươi như nhìn kẻ xấu. Ngươi cứu người thì họ bảo ngươi diễn. Ngươi cho tiền thì họ bảo ngươi mua chuộc. Hôm nay có kẻ giết người rồi để lại khăn tay thêu tên ngươi. Khăn thêu rất khéo. Truyện cần một phản diện, và nó đã chọn xong từ lâu.", l: [
        ["Thôi thì làm phản diện cho ra phản diện", "Công kích, ác danh", "Ngươi nhặt khăn lên lau tay, ngửa cổ cười. Lần này cười rất đạt. Cả phố lùi lại một bước, vừa sợ vừa nhẹ cả người, như thể vừa tìm lại được đúng trang sách.", "atk+8 acdanh+15", -3],
        ["Tìm {B}, kể hết mọi chuyện", "Ai mà tin nổi", "{B} nghe xong, nhai hết miếng bánh. \"Vậy trong truyện ta thắng à?\" \"Ừ.\" \"Mà ngươi chết?\" \"Ừ.\" \"Truyện dở vậy mà ngươi cũng đọc.\" Rồi đứng dậy đi cùng ngươi tới nha môn.", "van+3 danhvong+4", 4],
        ["Bỏ trốn khỏi thành", "Ra khỏi trang giấy", "Ngươi đi ba ngày ba đêm về phía không có gì xảy ra. Tới nơi, giữa đồng không mông quạnh có dựng sẵn một cái đài tỉ võ.", "xp+40", 0]] },
    ],
    cuoi: { r: 7, t: "Chương ba mươi bảy", o: ["cam", "thanh", "di"], x: "Trời đổ mưa đúng lúc, sấm nổ đúng lúc. {B} đứng trước mặt ngươi, trong tay là thanh kiếm mà truyện đã tả kỹ tới ba trang. Tay người ấy run bần bật. \"Ta không muốn,\" {B} nói. \"Nhưng tay ta tự giơ lên.\" Ngươi nhìn quanh. Giữa hai giọt mưa có những con chữ rất nhỏ đang chạy.", l: [
      ["Ưỡn ngực đón lấy. \"Chém cho đẹp vào.\"", "Chết đúng chương, đúng dòng", "dung", (v) => v <= -1],
      ["Đoạt thanh kiếm, chém xuống trước", "Từ nay ngươi là nhân vật chính", "cuop", (v) => v >= -1 && v <= 4, 1],
      ["\"Đi ăn mì không?\"", "Cần {B} đã nghe hết sự thật", "mi", (v) => v >= 5]] },
    ket: {
      dung: ["Chết đúng chương ba mươi bảy", "Kiếm hạ xuống. Không đau như trong truyện tả. Ngươi kịp nói câu thoại cuối cùng, câu mà hồi đọc ngươi thấy sáo rỗng nhất, giờ nói ra lại thấy cũng hay. {B} đi tiếp, thành anh hùng, tới chương nào cũng thắng. Chỉ có điều cứ tới mùa mưa thì người ấy lại mua hai bát mì, để nguội một bát.", "Kiếp sau, kẻ địch hay nói câu thoại cuối trước khi đánh"],
      cuop: ["Cướp vai chính", "Mưa ngừng ngay. Nắng rọi xuống đúng chỗ ngươi đứng, có cả nhạc. Người ta chạy tới, tung hô, dâng quà. Không ai hỏi về cái xác. Ngươi đi tiếp, trận nào cũng thắng, rơi xuống vực nào cũng có quà. Đêm về lật lại trang đầu cuốn truyện, chỗ ghi tên nhân vật phụ, thấy có một dòng vừa mới bị tẩy.", "Kiếp sau khởi đầu với một món đồ tốt"],
      mi: ["Hai kẻ bỏ vai", "\"Giờ này còn quán nào mở?\" {B} hỏi, tay vẫn đang giơ kiếm. \"Quán đầu ngõ. Trong truyện không nhắc tới, nên chắc nó còn ở đó.\" Còn thật. Bà chủ bê ra hai bát, thêm hành. Ngoài kia mưa chờ, sấm chờ, chương ba mươi bảy chờ mãi. Chờ tới lúc người đọc gấp sách lại, đi ngủ.", "Kiếp sau bạn đầu đời nhớ mặt ngươi"],
    },
  };

  /* ================= 10. HAI CÕI ================= */
  KB.quydi = {
    ten: "Kẻ tỉnh ở hai cõi", goi: "Tỉnh táo", truc: ["Tin cõi kia", "Tin cõi này"],
    luat: "Cứ ngủ ở đây thì tỉnh dậy ở chỗ khác. Đồ vật mang qua được. Không biết cõi nào là thật.",
    mo: { bg: "kb_quydi", x: "Ngươi tỉnh dậy trong một căn phòng trắng. Không có linh khí. Một người đàn bà bưng bát cháo ngồi bên giường, mắt thâm quầng. \"Con tỉnh rồi à? Đêm qua con lại nói mớ. Lại tu tiên à?\"\n\nNgươi chớp mắt. Vẫn là cái ổ rơm, trăng ngoài cửa sổ. Trong tay ngươi có một cái thìa nhôm, còn dính cháo." },
    hoi: [
      { r: 1, t: "Cái thìa", o: ["quan", "tran", "chua"], x: "Không ai ở đây từng thấy thứ kim loại nào nhẹ như cái thìa ấy. Thợ rèn cắn thử, mẻ cả răng. Đêm nay ngươi lại nằm xuống. Bên kia, người đàn bà đang gọt táo. \"Bác sĩ bảo con phải tự nói ra: vết nứt trên trời là do con tưởng tượng.\" Con dao gọt rất đều. Vỏ táo dài, không đứt.", l: [
        ["Nói theo: \"Là do con tưởng tượng.\"", "Người ấy sẽ vui", "Bà ấy khóc, ôm lấy ngươi, mùi xà phòng. Ngươi tỉnh dậy ở bên này, nhìn lên trời. Vết nứt mờ đi một chút. Chắc tại mây.", "hoi+100 xp-10", -3],
        ["Xin quả táo, mang về bên này", "Đồ vật từ cõi kia", "Quả táo đỏ, ngọt, chẳng có tí linh khí nào. Vậy mà lão ăn mày đầu ngõ ăn một miếng rồi ngồi thẫn thờ. \"Vị này... ta từng ăn rồi. Hồi còn chưa sinh ra.\"", "van+4 hp+4", 0],
        ["Hỏi: \"Bà là ai?\"", "Câu hỏi khó", "Con dao dừng lại. Vỏ táo đứt. \"Mẹ đây mà,\" bà ấy nói. Nhưng bà ấy phải nghĩ một lúc mới nói.", "xp+40", 2]] },
      { r: 3, t: "Tờ giấy đầu giường", o: ["di", "an", "mo"], x: "Đêm ấy ở căn phòng trắng ngươi tỉnh sớm hơn bà ấy, lén lật tờ giấy kẹp ở chân giường. Trên giấy không ghi tên bệnh. Chỉ có tên {T} bên cạnh con dấu đỏ đề ba chữ: \"Người trông cửa\". Phía dưới là chữ ký của bà ấy, nét nghiêng y hệt chữ cổ trên bia đá bên kia. Ngươi tưởng mình là kẻ bị giam phải chọn cõi thật cõi giả; hoá ra chính ngươi từng tự ngủ xuống để canh cánh cửa này, và người đàn bà ấy cũng không phải người phàm.", l: [
        ["Gấp lại, kéo chăn lên ngủ cho yên", "Thôi đừng hỏi, cháo vẫn ấm", "Sáng ra tờ giấy biến mất, chỉ còn mùi thuốc rất dịu. Tỉnh lại trên ổ rơm, một đoạn tâm pháp quen thuộc bỗng mờ đi như sương sớm.", "hoi+60 xp-10", -3],
        ["Xé góc có dấu đỏ, nắm chặt về bên này", "Giữ lấy bằng chứng", "Tỉnh dậy ở bên này, mẩu giấy hoá cứng như mảnh đồng. Dưới ánh trăng, ba chữ \"Người trông cửa\" nóng rực trong lòng bàn tay.", "van+3 xp+40", 3],
        ["Viết thêm bên dưới: \"Mẹ có nhớ không?\"", "Thử đánh thức cả bà ấy", "Sáng hôm sau bà xếp chăn, tay khựng lại rất lâu bên tờ giấy. Bà không đáp, chỉ khe khẽ thở dài rồi đặt thêm một cái bát thứ hai lên bàn.", "van+2 hoi+40", 1]] },
      { r: 5, t: "Người nằm giường bên cạnh", o: ["di", "mo", "an"], x: "Giường bên có một ông già ngày nào cũng quét sàn, dù sàn đã sạch bóng. Hôm nay ông ghé tai ngươi, giọng khàn khàn quen thuộc: \"Tiểu tử. Đừng uống viên màu trắng.\" Người đàn bà bước vào, tay cầm cái cốc giấy. Trong cốc có một viên màu trắng.", l: [
        ["Uống", "Ngủ một giấc thật ngon", "Giấc ấy không mơ gì cả. Tỉnh dậy ở bên này, ngươi quên mất hai chiêu kiếm, và quên mất mình đã quên. Bầu trời hôm ấy lành lặn, không có vết nào.", "xp-20 hoi+100", -4],
        ["Giấu dưới lưỡi, rồi nhả ra", "Giả vờ ngoan", "Ông già nháy mắt. Viên thuốc nằm trong lòng bàn tay ngươi khi ngươi tỉnh dậy ở bên này. Dưới ánh trăng, nó không phải thuốc. Nó là một mảnh trời, mài tròn.", "atk+6 hp+6 van+3", 2],
        ["Hất cái cốc, chạy ra cửa", "Xem ngoài kia có gì", "Ngoài cửa là một hành lang dài, hai bên là những cánh cửa giống hệt nhau, đánh số từ một tới chín. Bảy cánh đã niêm phong. Người ta kéo ngươi về. Ngươi kịp thấy số trên cửa phòng mình: chín.", "xp+70", 4]] },
    ],
    cuoi: { r: 7, t: "Chỉ được tỉnh ở một nơi", o: ["di", "cam", "chua"], x: "Hai cõi bắt đầu rỉ sang nhau. Ở bên này, mây có ô vuông như trần nhà. Ở bên kia, trên tường phòng bệnh mọc rêu, có tiếng kiếm. Người đàn bà đứng bên giường, ông già đứng bên cửa. \"Con phải chọn,\" bà ấy nói. \"Tỉnh ở đâu thì ở hẳn đó.\"", l: [
      ["Nắm tay bà ấy", "Cháo còn nóng", "tinh", (v) => v <= -1],
      ["Nhắm mắt, ngủ lại, về với thanh kiếm", "Thật hay không cũng là nhà", "ngu", (v) => v >= 0],
      ["Mở toang cả hai cánh cửa", "Cần đã thấy con số trên cửa phòng", "mo2", (v) => v >= 6]] },
    ket: {
      tinh: ["Tỉnh", "Sáng thứ hai. Nắng rơi trên khăn trải giường. Ngươi ăn hết bát cháo, tự gấp chăn, tự buộc dây giày. Bác sĩ khen. Mẹ khóc. Ngoài cửa sổ, trời xanh, liền một dải, không có vết nào. Mấy chục năm sau, có hôm ngươi đứng quét lá ngoài sân, vung chổi một cái, và mây trên trời đứt làm đôi. Ngươi nhìn quanh. Không ai thấy cả. Ngươi quét tiếp.", "Kiếp sau, đôi khi ngươi tỉnh dậy với một món đồ lạ trong tay"],
      ngu: ["Ngủ tiếp", "Ngươi nằm xuống, kéo tấm chăn trắng lên tận cằm. \"Con đi đây.\" Bà ấy vuốt tóc ngươi, tay rất nhẹ. \"Ở bên đó nhớ ăn cho đủ bữa.\" Ngươi tỉnh dậy trong gió núi, thanh kiếm bên cạnh, trên môi vẫn còn vị cháo. Từ đó không đêm nào ngươi mơ nữa. Có những đêm ngươi tiếc điều ấy.", "Kiếp sau tâm ma khó lại gần"],
      mo2: ["Mở cả hai cửa", "Gió từ bên này thổi sang bên kia. Rêu bò dọc hành lang, bảy cánh cửa niêm phong bật tung từng cánh một, và sau mỗi cánh cửa là một bầu trời. Người đàn bà nhìn, buông rơi cái cốc giấy. \"Mẹ cũng quên mất,\" bà nói chậm rãi, \"mẹ cũng từng biết bay.\" Ông già dựng chổi vào tường. Hôm ấy không có ai uống thuốc.", "Kiếp sau, mảnh trời đầu tiên tự tìm tới ngươi"],
    },
  };

  /* ================= 11. KẺ SỐNG LÂU ================= */
  KB.caudao = {
    ten: "Kẻ sống lâu", goi: "Trường sinh", truc: ["Ra tay", "Ẩn mình"],
    luat: "Ngươi không già đi. Nhưng sức yếu hơn người ta một bậc. Cứ sống tiếp là thắng, miễn đừng ai để ý.",
    mo: { bg: "kb_caudao", x: "Thầy lang bắt mạch cho ngươi, nhăn mặt, bắt lại, rồi đứng dậy kiểm tra xem có phải mình đang cầm nhầm cổ tay cái ghế không. \"Mạch này... không đi tới đâu cả. Nó đi vòng.\"\n\nBa mươi người cùng khoá với ngươi, ai cũng cao lên, đậm người ra, mọc râu. Ngươi thì không. Lão quét sân đi ngang qua, nói nhỏ: \"Loại này trời sinh ra để làm khán giả. Nhớ kỹ. Cứ có người hỏi tuổi thì bảo là ăn nhiều rau.\"" },
    hoi: [
      { r: 1, t: "{B} đã có tóc bạc", o: ["thon", "tran", "quan"], x: "{B} rót rượu, tay hơi run. \"Ngươi vẫn y như hồi mới vào. Ta thì ghen đấy.\" Ngoài sân, con của {B} đang tập đi kiếm. Có kẻ đang tới đòi nợ máu nhà này, {B} không nói, nhưng ngươi thấy hành lý đã gói sẵn, chỉ gói phần đứa trẻ. Ngươi mà ra tay thì cả vùng sẽ biết mặt ngươi.", l: [
        ["Đêm ấy đi trước một bước, xử lý cho êm", "Không ai thấy", "Sáng ra kẻ đòi nợ không tới. Chẳng bao giờ tới nữa. {B} mở hành lý, treo áo của đứa nhỏ về chỗ cũ, rồi nhìn ngươi. \"Ngươi lại không ngủ được à?\" \"Ừ. Già rồi.\"", "xp+40 van+3", 1],
        ["Rút kiếm, đứng giữa sân mà chờ", "Danh vọng, lộ mặt", "Một mình ngươi chặn mười hai người. Trận ấy được kể lại ba đời. Người kể nào cũng dừng ở câu: mà lạ, người đó trẻ lắm.", "danhvong+12 atk+4", -3],
        ["Chào {B}, đi về", "Khán giả thì không lên sân khấu", "Ba năm sau ngươi quay lại, cỏ cao ngang ngực. Có một thanh kiếm gỗ trẻ con cắm trước hiên. Ngươi nhổ lên, mang theo. Nó nhẹ hơn ngươi tưởng.", "xp+50", 3]] },
      { r: 3, t: "Cái ao sau nghĩa trang", o: ["mo", "di", "an"], x: "Ghé lại nghĩa trang cũ nơi chôn ba mươi người cùng khoá, ngươi đặt tay lên cổ tay một cụ già đang hấp hối. Ngươi sững người: mạch cụ đi vòng đúng một nhịp y hệt mạch của ngươi rồi mới chịu tắt. Cùng lúc ấy, cổ tay ngươi ấm lên một chút. Ngươi không hề bất lão từ hư không — mỗi lần đứng ngoài nhìn người khác già đi và chết, phần năm tháng chưa dùng hết của họ đều chảy dồn vào vòng mạch như nước tụ trong ao tù.", l: [
        ["Rút tay lại, đứng nhìn cho tới lúc tắt thở", "Ẩn mình, giữ vòng mạch đầy", "Gió chiều lùa qua bia đá. Vòng mạch trong người ngươi lại đầy thêm một tấc, nặng hơn và lạnh hơn. Giờ ngươi mới hiểu vì sao lão quét sân bước chậm đến thế.", "xp+40 hp+4", 3],
        ["Truyền ngược một hơi cho cụ, dù phải lộ mặt", "Mở thử vòng mạch một lần", "Sáng ra ông cụ ngồi dậy xin bát cháo loãng, sống thêm được ba mùa hoa. Góc tóc mai ngươi bạc đi một sợi — sợi đầu tiên trong trăm năm. Ngươi đứng soi nước, khẽ cười.", "van+3 danhvong+6", -3],
        ["Khắc lại tên ba mươi người cùng khoá lên đá mới", "Giữ tên họ trong lòng", "Mất cả tháng trời, ngón tay rướm máu. Mạch vẫn đi vòng, nhưng mỗi lượt chạy qua ngực lại ấm hơn, như vừa có ai ghé cửa hỏi thăm.", "xp+30 van+2", 0]] },
      { r: 5, t: "Đời thứ tư của một ngôi làng", o: ["thon", "tran"], x: "Ngươi trọ ở làng này lần đầu lúc nó có chín nóc nhà. Giờ là hai trăm. Bà lão bán nước đầu đình từng được ngươi bế hồi mới đẻ. Bà nheo mắt nhìn ngươi rất lâu, rồi rót cho ngươi một chén, không lấy tiền. \"Cậu giống một người hồi tôi còn bé. Ông ấy hay ngồi chỗ này. Tôi chờ mãi để hỏi ông ấy một câu.\"", l: [
        ["\"Bà hỏi đi.\"", "Thôi giấu một người", "\"Ông có buồn không?\" Bà hỏi. Ngươi uống hết chén nước, nghĩ hồi lâu. \"Có. Nhưng nước chè ở đây ngon.\" Bà cười, móm mém, gật đầu. Mùa sau, chỗ ấy người khác ngồi bán.", "van+5", -1],
        ["\"Chắc bà nhầm rồi.\"", "Giữ kín", "\"Ừ, chắc nhầm.\" Bà vẫn rót thêm chén nữa. Lúc ngươi đi, bà vẫy tay, vẫy đúng kiểu trẻ con.", "xp+40", 2],
        ["Dạy cho cả làng một bài thở", "Sống thọ hơn, và nhiều người biết hơn", "Trăm năm sau, nơi này nổi tiếng là làng trường thọ. Tu sĩ kéo tới tìm bí mật. Ngươi phải bỏ đi trong đêm, lần này không ai tiễn.", "danhvong+10 xp+20", -3]] },
    ],
    cuoi: { r: 7, t: "Khán giả cuối cùng", o: ["chua", "an", "ben", "thon"], x: "Những người cùng khoá với ngươi giờ chỉ còn trên bia đá. Kẻ thù của ngươi cũng chết già cả rồi. Đất nước đổi tên ba lần. Đêm nay trời nứt to, thành dưới núi đang cháy, tiếng người kêu lên tới tận đây. Lão quét sân ngồi cạnh, đưa cho ngươi nắm hạt dưa. \"Xem tiếp chứ?\"", l: [
      ["Cắn hạt dưa", "Lửa nào rồi cũng tắt", "den", (v) => v >= 3],
      ["Đứng dậy, phủi áo, đi xuống núi", "Một lần thôi", "motlan", (v) => v <= 4, 1],
      ["Xuống núi, cứu xong thì ngồi lại kể hết mọi chuyện", "Cần từng nói thật với một người", "ke", (v) => v <= 0]] },
    ket: {
      den: ["Người gác đèn", "Thành cháy, rồi người ta xây lại. Xây rồi lại cháy. Ngươi thắp một ngọn đèn trên đỉnh núi, để ai lạc đường còn biết lối. Nghìn năm, rồi vạn năm, đèn chưa tắt đêm nào. Không ai biết ai thắp. Có một đứa trẻ hỏi, mẹ nó bảo: chắc là một ngôi sao. Ngươi ở trên này nghe thấy, gật gù, cũng được.", "Kiếp sau sống lâu hơn"],
      motlan: ["Ra tay một lần", "Vạn năm công lực, dùng hết trong một nén nhang. Lửa tắt, thành còn, trời khép lại một gang. Sáng hôm sau, dưới cổng thành có một ông cụ râu dài tới gối ngồi tựa tường, như ngủ quên. Trong tay cụ nắm một thanh kiếm gỗ trẻ con. Người ta chôn cụ dưới gốc đa, bia đề: không biết tên, ăn nhiều rau.", "Kiếp sau, có một thành trì nhớ ơn ngươi"],
      ke: ["Kể hết", "Ngươi ngồi giữa quảng trường còn khét mùi khói, và kể. Kể từ hồi có ba mươi người cùng khoá. Người ta ngồi xuống nghe, hôm sau đông hơn, hôm sau nữa còn đông hơn. Ngươi kể ba mươi năm mới hết, và trong ba mươi năm ấy, tóc ngươi bạc dần từng sợi. Hoá ra mạch của ngươi đi vòng là vì chưa có ai để nó chảy tới.", "Kiếp sau, chuyện của ngươi có người kể lại"],
    },
  };

  /* ================= 12. ĐIỂM DANH ================= */
  KB.diemdanh = {
    ten: "Điểm danh khắp thiên hạ", goi: "Sổ điểm danh", truc: ["Gom hết", "Để lại"],
    luat: "Cứ tới một nơi chưa từng tới là được một món quà. Đi càng xa quà càng quý. Nhưng nơi ấy sẽ mất đi thứ gì đó.",
    mo: { bg: "kb_diemdanh", x: "Ngươi khắc tên mình lên gốc cây cho vui. Vỏ cây phập phồng, nhả ra một viên đan, còn ấm. Trong tay áo ngươi có một cuốn sổ mỏng ngươi chưa từng thấy, trang đầu đã có sẵn một dòng:\n\n\"{T}, có mặt.\" Bên dưới còn ba trăm sáu mươi tư dòng trống. Sáng hôm sau ngươi đi ngang gốc cây ấy. Nó vẫn xanh tốt. Chỉ là không ai trong làng nhớ ở đấy từng có một cái cây." },
    hoi: [
      { r: 1, t: "Nơi thứ ba mươi", o: ["ben", "chua", "di"], x: "Bến đò này từng nổi tiếng vì một câu hát. Ngươi điểm danh xong, được một thanh kiếm rất tốt, rồi nghe ông lái đò cất giọng hát. Hát tới câu thứ hai thì ông dừng lại, gãi đầu. \"Quái lạ. Câu sau là gì nhỉ?\" Cả bến không ai nhớ.", l: [
        ["Lên đường tới nơi kế tiếp", "Quà quý", "Sổ thêm một dòng, kiếm thêm một thanh. Sau lưng ngươi, ông lái đò chèo trong im lặng.", "do:r1 xp+30", -2],
        ["Trả thanh kiếm xuống nước", "Xem câu hát có về không", "Kiếm chìm xuống. Ông lái đò vỗ đùi: \"À! Nhớ rồi!\" Câu hát bay ra tới tận giữa sông. Trong sổ của ngươi, một dòng bị gạch đi.", "van+5", 3],
        ["Ngồi lại, giúp ông đặt một câu mới", "Không trả, nhưng đền", "Hai người nghĩ cả buổi chiều. Câu mới vụng hơn câu cũ. Mười năm sau, cả vùng hát câu ấy.", "danhvong+6 xp+20", 1]] },
      { r: 3, t: "Mực nhạt ở trang đầu", o: ["di", "thanh", "an"], x: "Ngươi lật ngược lại trang đầu tiên để kiểm tra, bỗng lạnh sống lưng: dòng chữ khắc bên gốc cây đang nhạt dần, và ngươi không tài nào nhớ nổi đó là cây đa hay cây gạo. Mặt sau tờ giấy hiện ra một hàng chữ nhỏ xíu. Ngươi tưởng chỉ người đời quên, còn mình nhớ hết — hoá ra mỗi dòng ghi thêm, cuốn sổ lại cắt đi một mẩu trí nhớ của chính ngươi làm keo giữ mực.", l: [
        ["Gấp nhanh trang đầu, lật sang trang trắng kế", "Quà sau luôn quý hơn", "Trong tay ngươi rơi ra thêm một viên đan ấm nóng. Ngươi đứng giữa ngã ba, không nhớ sáng nay định đi đâu trước, chỉ biết chân bước rất đều.", "dan:tukhi xp+40 lt+120", -3],
        ["Chép lại những dòng đã mờ vào lề áo", "Giữ bằng sức mình", "Mực thấm đầy ngón tay, chẳng có chút thưởng nào từ cuốn sổ. Khi gấp lại, ngươi bỗng nhớ rõ mùi lá xanh sau cơn mưa năm ấy — lá đa, đúng rồi.", "van+3 danhvong+4", 3],
        ["Kể lại một chuyện cũ trong sổ cho người qua đường", "Thử xem mực có dừng lại", "Người ấy nghe xong chỉ cười xoà bảo làm gì có chuyện đó. Đêm ấy bên bếp lửa, ông bỗng ngâm đúng một câu hát cũ. Mực trang đầu ngừng nhạt.", "xp+30 van+2", 1]] },
      { r: 5, t: "Dòng thứ một trăm", o: ["thon", "tran", "nui"], x: "Dòng thứ một trăm rơi đúng vào ngôi làng nơi ngươi sinh ra. Cuốn sổ nóng rực, lần này món quà sẽ rất lớn. Mẹ {B} đứng ở cổng, vẫy ngươi: \"Về rồi à? Vào ăn cơm!\" Bà gọi đúng tên hồi nhỏ của ngươi. Cái tên ấy trên đời này còn ba người biết.", l: [
        ["Điểm danh", "Công kích, khí huyết rất lớn", "Sổ sáng loà. Sức mạnh tràn vào như lũ. Ngươi ngẩng lên, bà vẫn đứng đó, vẫn cười, lễ phép. \"Cậu đi đường xa tới à? Vào uống nước đã.\"", "atk+14 hp+14", -5],
        ["Gấp sổ, vào ăn cơm", "Hai bát", "Canh rau, cá kho. Bà gắp cho ngươi phần đuôi, vì hồi nhỏ ngươi thích phần đuôi. Cuốn sổ nằm trong tay áo, nguội dần.", "hoi+100 van+4", 4],
        ["Xé trang ấy ra, chôn dưới gốc cây đầu làng", "Trang này không ai được ghi", "Ngươi lấp đất, giẫm chặt. Từ hôm đó cuốn sổ thiếu một trang, và không bao giờ đầy được nữa.", "hp+6 van+3", 3]] },
    ],
    cuoi: { r: 7, t: "Dòng cuối cùng của sổ", o: ["cam", "di", "an"], x: "Còn một dòng. Dòng ấy không ghi nơi chốn, chỉ để trống, và ngươi hiểu ra: nơi cuối cùng phải điểm danh là chính mình. Phần thưởng ghi rõ ràng: tất cả. Ngươi nhìn lại ba trăm sáu mươi tư dòng phía trên. Mỗi dòng là một câu hát, một gốc cây, một cái tên mà không ai còn nhớ, trừ ngươi.", l: [
      ["Viết tên mình vào dòng cuối", "Nhận tất cả", "du", (v) => v <= 0],
      ["Đi ngược lại từ đầu, trả từng nơi một", "Mất hết đồ, mất nhiều năm", "tra", (v) => v >= 1],
      ["Mở sổ ra cho mọi người cùng viết", "Cần từng đặt ra một câu hát mới", "chung", (v) => v >= 4]] },
    ket: {
      du: ["Đủ ba trăm sáu mươi lăm", "Ngươi có tất cả. Không ai mạnh bằng ngươi. Ngươi bước vào quán trà quen, gọi đúng món quen. Tiểu nhị lễ phép hỏi: \"Khách quan lần đầu tới đây ạ?\" Ngươi mở miệng định nói tên mình, rồi dừng lại, gãi đầu. Quái lạ. Câu sau là gì nhỉ?", "Kiếp sau, thiên hạ quên mất ngươi: danh vọng về không, đồ khởi đầu tốt"],
      tra: ["Trả lại", "Ngươi đi ngược con đường mình đã đi, mất đúng số năm đã mất. Cây lại được người ta nhớ. Câu hát lại đủ câu. Trả xong nơi cuối thì trong túi chỉ còn cuốn sổ trắng tinh. Ngươi ngồi nghỉ dưới gốc cây đầu làng, thấy trên vỏ cây có một cái tên ai khắc nguệch ngoạc hồi nào. Ngươi lấy tay phủi bụi cho nó rõ hơn.", "Kiếp sau, đi tới đâu cũng thấy đường quen"],
      chung: ["Cuốn sổ của mọi người", "Ông lái đò viết câu hát. Mẹ {B} viết công thức cá kho. Đứa trẻ vẽ con mèo. Cuốn sổ dày lên, dày mãi, giấy ở đâu ra không ai biết. Trời có sập thì những thứ này vẫn còn, vì chúng đã có mặt. Trang cuối cùng, chỗ trước kia để trống, có ai đó viết hộ ngươi: \"{T}, có mặt. Ăn đuôi cá.\"", "Kiếp sau, người lạ cũng dễ thân với ngươi"],
    },
  };

  root.TKKB = KB;
  if (typeof module !== "undefined") module.exports = KB;
})(typeof window !== "undefined" ? window : globalThis);
