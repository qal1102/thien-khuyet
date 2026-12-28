/* Thiên Khuyết: lời thoại tương tác với người quen và tông môn. */
(function (root) {
  const X = root.TKX;
  /* trò chuyện: [câu mở, [[ngươi đáp, hảo cảm, họ phản ứng] x3]] */
  X.TRO = {
    lacbang: [
      ['Lạc Băng Tâm lau kiếm bên bờ suối, không ngẩng lên. "Ngươi luyện kiếm vì cái gì?"', [['"Để đứng cạnh nàng mà không bị nàng chê."', 14, 'Mũi kiếm trượt đi một phân. "Miệng lưỡi." Nhưng nàng ngồi dịch sang, chừa ra một chỗ.'], ['"Để không ai bắt ta quỳ nữa."', 12, 'Nàng nhìn ngươi rất lâu. "Ta cũng vậy." Đó là lần đầu nàng kể về mình.'], ['"Vì kiếm đẹp."', 3, '"Nông cạn." Nàng nghĩ một lát. "Nhưng thật thà."']]],
      ['Tuyết rơi. Nàng hỏi, như hỏi thời tiết: "Nếu ta phải chết để giữ sơn môn, ngươi làm gì?"', [['"Ta đập luôn cái sơn môn đó."', 15, 'Nàng cau mày, định mắng, rồi quay mặt đi. Tuyết trên vai nàng tan mất một mảng.'], ['"Tôn trọng ý nàng."', 4, '"Ừ." Nàng gật đầu, có vẻ hơi thất vọng mà không chịu nói.'], ['"Chết thay nàng."', -4, '"Ngu ngốc!" Nàng giận thật. "Ai cho ngươi chết?"']]],
      ['Nàng đưa ngươi một bát mì. Sợi thô, nước nhạt. "Ta nấu." Rồi im, chờ.', [['Ăn sạch, xin thêm bát nữa', 15, 'Nàng múc thêm, tay hơi vội, đổ cả ra ngoài. Tối đó người ta thấy nàng học nấu ăn.'], ['"Hơi nhạt. Thêm muối là ngon."', 9, 'Nàng nghiêm túc lấy bút ra ghi. "Bao nhiêu hạt?"'], ['"Kiếm của nàng ngon hơn."', -3, 'Nàng thu bát lại. Ngươi vẫn còn đói.']]]
    ],
    linhnhi: [
      ['Linh Nhi chìa ra một con gà nướng, nửa vàng, nửa đen. "Huynh ăn nửa nào?"', [['Ăn nửa cháy', 13, '"Muội biết mà! Huynh tốt nhất!" Nàng ăn nửa vàng, ăn rất nhanh, rồi chia lại cho ngươi cái đùi.'], ['Chia đôi mỗi bên', 10, 'Hai huynh muội ngồi nhai gà cháy, răng đen thui, nhìn nhau cười sặc.'], ['"Muội tập nướng thêm đi."', 2, '"Huynh chê!" Ba ngày sau nàng đem tới mười con, cháy đều cả mười.']]],
      ['"Huynh ơi, mấy sư tỷ bảo muội không có linh lực, sau này chỉ quét sân." Nàng cười, mắt đỏ.', [['"Có ta ở đây, ai dám bắt muội quét."', 13, 'Nàng dụi mắt vào tay áo ngươi. "Vậy huynh phải ở đây lâu lâu nhé."'], ['"Lão quét sân mạnh nhất cái tông này đấy."', 14, 'Nàng tròn mắt, chạy đi tìm Huyền Trần Tử xin chổi. Lão cười suốt cả buổi chiều.'], ['"Thì cố lên."', 1, '"Dạ." Nàng gật, tiếng rất nhỏ.']]],
      ['Nửa đêm nàng gõ cửa, ôm gối. "Muội lại mơ thấy lửa."', [['Ngồi ngoài hiên kể chuyện tới sáng', 14, 'Nàng gật gù bên bậc cửa. Ngươi kể tới đoạn hay nhất thì nàng ngủ mất.'], ['Đốt cho nàng ngọn đèn nhỏ', 11, '"Lửa này hiền ghê." Nàng ôm đèn về phòng, đi hai bước lại ngoái nhìn.'], ['"Ngủ đi, mơ thôi mà."', 2, 'Nàng dạ, rồi ngồi ngoài sân một mình. Sáng ra ngươi thấy cỏ quanh chỗ ấy cháy xém.']]]
    ],
    uyennhi: [
      ['Mộc Uyển Nhi mặt đầy muội than, giơ một viên đan tím ngắt. "Viên này thiếu người thử."', [['Nuốt luôn', 14, 'Tóc ngươi dựng ngược, phun khói một canh giờ. Nàng vừa ghi chép vừa cười tới chảy nước mắt. "Ngươi tin ta thật à?"'], ['"Thử cho con gà trước."', 8, 'Con gà ăn xong bay mất. "Ơ, thành công rồi!" Nàng đuổi theo con gà.'], ['Từ chối', -2, '"Đồ nhát gan." Nàng tự nuốt, rồi nấc ra lửa.']]],
      ['Nàng ngồi giữa đống lò vỡ. "Sư phụ bảo ta không có duyên với đan đạo."', [['"Sư phụ nàng nổ bao nhiêu lò rồi?"', 14, 'Nàng ngẩn ra. "Ba." Nàng nhìn quanh: ba trăm linh bảy cái. "Vậy là ta chăm hơn trăm lần!"'], ['Xắn tay dọn lò cùng nàng', 13, 'Dọn tới tối. Nàng ngủ gục trên vai ngươi, tay vẫn nắm cái quạt lò.'], ['"Hay là đổi nghề?"', -6, 'Một cái nắp lò bay sượt qua tai ngươi.']]],
      ['"Nếu luyện được viên đan làm người ta sống mãi, ngươi có ăn không?"', [['"Có hai viên thì ăn."', 15, 'Nàng quay phắt đi nhóm lửa. Lửa chưa cháy mà mặt nàng đã đỏ.'], ['"Không. Sống mãi chán lắm."', 8, '"Vậy ta luyện viên làm người ta sống vui." Nàng ghi vào sổ, gạch chân hai lần.'], ['"Bán được bao nhiêu?"', 3, '"Ngươi giống Kim Bất Hoán quá." Đó không phải lời khen.']]]
    ],
    hongloan: [
      ['Hồng Loan ngồi vắt chân trên bệ cửa sổ, xoay con dao. "Tiểu lang quân, ngươi có sợ ta không?"', [['"Sợ nàng nhảy xuống trẹo chân thôi."', 14, 'Nàng cười khanh khách, nhảy xuống, cố tình đáp đúng vào tay ngươi. "Đỡ khéo đấy."'], ['"Có. Nhưng vẫn mở cửa sổ."', 15, 'Con dao ngừng xoay. Lần đầu tiên nàng không nghĩ ra câu trêu nào.'], ['"Ma nữ, đừng lại gần!"', -5, '"Chán thật." Nàng biến mất, trên bàn thiếu một bình rượu.']]],
      ['Nàng về muộn, áo dính máu, giọng vẫn lả lơi. "Không phải máu ta. Phần lớn."', [['Im lặng lấy thuốc ra băng cho nàng', 16, 'Nàng để yên, không trêu câu nào. Băng xong mới nói khẽ: "Đừng tốt với ta quá. Ta quen thì khổ."'], ['"Ai làm? Ta đi xử nó."', 13, '"Chết hết rồi." Nàng dựa vào vai ngươi. "Nhưng câu đó ta thích, nói lại đi."'], ['"Nàng giết người à?"', -4, '"Ta là ma nữ, lang quân." Nụ cười tắt mất một nửa.']]],
      ['"Chính đạo các ngươi có trò gì vui không? Dẫn ta đi xem."', [['Dẫn nàng đi thả đèn sông', 14, 'Nàng viết điều ước, giấu không cho xem. Đèn trôi đi rồi ngươi mới thoáng thấy tên mình.'], ['Dẫn nàng đi nghe trưởng lão giảng đạo', 7, 'Nàng ngủ từ câu thứ hai, ngáy rất to. Trưởng lão giảng luôn về ngũ ẩn.'], ['"Không có."', 0, '"Biết ngay." Nàng thở dài, rồi tự bày trò: treo ngược chưởng môn nhà bên lên cây.']]]
    ],
    khuynhthanh: [
      ['Tô Khuynh Thành đứng trước cổng, vờ xem hoa. Mùa này không có hoa. "Ta tiện đường."', [['"Nhà nàng ở hướng kia mà."', 11, '"Ta... đi vòng." Vòng của nàng dài ba trăm dặm.'], ['"Tiện thì vào uống trà."', 14, 'Nàng bước vào nhanh tới mức suýt vấp. Trà nguội ngắt nàng vẫn khen ngon.'], ['Đóng cổng', -8, 'Qua khe cửa, ngươi thấy nàng đứng thêm nửa canh giờ rồi mới đi.']]],
      ['"Năm đó ta ném hôn thư vào mặt ngươi trước ba trăm người." Nàng cúi đầu. "Ngươi còn giận không?"', [['"Giận. Nên phạt nàng đi dạo với ta."', 16, 'Nàng ngẩng lên, mắt ướt mà miệng cười. "Phạt mấy ngày?"'], ['"Nhờ vậy ta mới có hôm nay."', 11, '"Ngươi rộng lượng làm ta càng khó chịu." Nhưng lưng nàng thẳng lên một chút.'], ['"Nàng nghĩ sao?"', 2, 'Nàng gật đầu mấy cái, không nói được câu nào.']]],
      ['Tô gia ép nàng gả cho người khác. Nàng tới, tay nắm chặt tay áo. "Ta từ chối rồi. Cha đuổi ta ra khỏi nhà."', [['"Ở lại đây. Phòng phía đông còn trống."', 17, 'Nàng oà khóc. Người ta đồn đại tiểu thư Tô gia khóc xấu lắm. Đồn đúng.'], ['"Để ta tới nói chuyện với cha nàng."', 13, 'Nghe đâu Tô gia chủ mở cửa thấy ngươi, liền đổi ý ngay, còn mời cơm.'], ['"Nàng nên về xin lỗi."', -7, 'Nàng nhìn ngươi như nhìn người lạ, rồi cúi chào rất đúng lễ.']]]
    ],
    huyentran: [
      ['Lão quét lá, quét hoài không hết. "Tiểu tử, sao ngươi không dùng một kiếm thổi bay cho nhanh?"', [['Cầm chổi quét cùng lão', 14, 'Quét tới chiều. Lúc về, kiếm của ngươi tự nhiên nhẹ hẳn. Lão ngâm nga, không nói gì.'], ['"Vì mai lá lại rơi."', 13, 'Lão dừng chổi. "Khá. Thằng đồ đệ trước của ta mất tám trăm năm mới nói được câu đó."'], ['Thổi bay luôn', 1, 'Lá bay hết. Cả mái ngói của lão cũng bay hết.']]],
      ['Lão chìa bầu rượu rỗng. "Hết rồi."', [['Đi mua đầy, loại ngon nhất', 14, 'Lão uống một ngụm, thở ra, mây trên trời tan. "Rượu dở. Uống tiếp."'], ['Đổ nước vào', 5, 'Lão uống, gật gù. "Nhạt như đời ta. Cũng được."'], ['"Lão bớt uống đi."', 6, '"Ngươi là đứa đầu tiên dám nói câu đó mà còn sống." Lão cười, có vẻ vui.']]],
      ['"Nếu trên trời có người xấu ngồi, ngươi làm gì?" Lão hỏi vu vơ.', [['"Kéo nó xuống."', 14, 'Chổi của lão gãy làm đôi. Lão nhìn cán chổi rất lâu. "Ừ. Ngày xưa ta cũng nói vậy."'], ['"Hỏi xem nó có mệt không."', 13, 'Lão cười tới ho. "Câu này thì ta chưa nghe bao giờ."'], ['"Kệ nó."', 4, '"Thông minh. Người thông minh sống lâu. Sống lâu thì buồn."']]]
    ],
    kimbat: [
      ['Kim Bất Hoán xoa tay. "Đạo hữu, có mối này lời gấp ba! Chỉ hơi rủi ro một tí xíu."', [['"Một tí là bao nhiêu?"', 9, '"Chín phần." Lão không chớp mắt. Rồi hai người cùng phá lên cười.'], ['"Lời thì chia ta bảy."', 13, 'Lão ôm ngực lùi ba bước. "Đạo hữu, ngươi có năng khiếu!" Hai bên chốt sáu bốn.'], ['Ký luôn không đọc', 5, 'Lão lấy lại tờ giấy, thở dài. "Đọc đi. Lừa ngươi thì ta thấy có lỗi. Lạ thật."']]],
      ['Lão ngồi đếm tiền, đếm tới lần thứ tư. "Ngươi biết ta sợ nhất cái gì không?"', [['"Hết tiền."', 5, '"Sai. Sợ có tiền mà không có ai để khoe." Lão đẩy cho ngươi một chén trà đắt.'], ['"Không ai tới đám ma."', 14, 'Lão im bặt. Rồi viết vội lên giấy: "Ngươi. Tới. Hứa đi." Có cả chỗ ký.'], ['"Vợ biết."', 10, '"Ta chưa có vợ!" Lão nghĩ một lát. "Càng đáng sợ."']]],
      ['"Bán cho ta kỷ niệm đẹp nhất của ngươi. Giá tuỳ ngươi ra."', [['"Không bán."', 14, 'Lão gật đầu, có vẻ hài lòng. "Thứ không bán được mới là thứ đắt."'], ['"Một vạn ức."', 9, 'Lão bấm bàn tính thật. "Trả góp được không?"'], ['Kể luôn cho lão nghe, miễn phí', 13, 'Lão nghe xong, lau mắt bằng tờ ngân phiếu. "Lỗ nặng. Ngươi làm ta lỗ nặng."']]]
    ],
    thietmac: [
      ['Thiết Mạc đặt xuống trước mặt ngươi một nồi cơm to như cái chum. "Ăn."', [['Ăn hết nồi', 14, 'Ngươi nằm lăn ra. Hắn gật đầu, lần đầu ngươi thấy hắn cười. "Tốt. Có sức mới đánh được."'], ['"Huynh ăn cùng ta."', 13, 'Hai người ăn không nói câu nào. Hết nồi, hắn bảo: "Lâu rồi không có ai ngồi cùng."'], ['"Ta tích cốc rồi, không cần ăn."', 1, '"Ừ." Hắn bưng nồi về, vai hơi xệ.']]],
      ['Hắn tháo giáp, lưng chằng chịt sẹo. "Cái này đỡ cho lão nhị. Cái này đỡ cho Linh Nhi."', [['"Lần sau để ta đỡ cho huynh."', 16, 'Hắn quay đi rất nhanh. "Bụi." Trong phòng không có bụi.'], ['Lấy thuốc bôi cho hắn', 12, 'Người to như núi mà bôi thuốc thì nhăn mặt như trẻ con.'], ['"Huynh tránh đi thì đỡ đau hơn."', 3, 'Hắn nghĩ nghiêm túc. "Tránh thì người sau lưng trúng."']]],
      ['"Người ta bảo ta ngốc, làm đại sư huynh mà không tranh chức chưởng môn." Hắn nhìn ngươi. "Ta ngốc không?"', [['"Ngốc. Nên ai cũng tin huynh."', 14, 'Hắn gãi đầu, cười. Cả ngày hôm đó hắn đi đâu cũng cười.'], ['"Ta tranh giúp huynh."', 7, '"Đừng. Ngồi ghế đó đau lưng."'], ['"Hơi hơi."', 5, '"Ừ, ta cũng nghĩ vậy." Hắn không giận chút nào.']]]
    ],
    nguong: [
      ['Lão ngồi bên hồ, lưỡi câu thẳng đuột. "Ngươi thấy ta đang câu gì?"', [['"Câu người ngồi xuống cạnh lão."', 15, '"Dính rồi." Lão cười, nhích sang, đưa ngươi cần câu thứ hai đã để sẵn.'], ['"Câu giờ."', 12, 'Lão cười rung cả mặt hồ. Đàn cá giật mình nhảy lên, một con rơi vào giỏ.'], ['"Cá."', 3, '"Ờ." Lão ngáp.']]],
      ['Hai người ngồi từ sáng tới tối, không con nào cắn. "Chán không?"', [['"Không."', 13, '"Vậy hôm nay câu được nhiều đấy." Lão gỡ mồi, xếp cần.'], ['"Chán, nhưng thích."', 14, 'Lão gật gù. "Thành thật. Tu tiên cũng y hệt vậy."'], ['Nhảy xuống hồ bắt cá bằng tay', 6, 'Ngươi bắt được một con. Con đó là bạn lão. Phải thả ra và xin lỗi.']]],
      ['"Trên trời ta có quen một người. Nó đói lắm." Lão nhìn mặt hồ in mây. "Ngươi nghĩ có nên cho nó ăn không?"', [['"Cho cơm thì được, cho người thì không."', 15, 'Lão quay sang nhìn ngươi thật kỹ, lần đầu tiên. "Nhớ lấy câu đó."'], ['"Để nó tự nấu."', 11, '"Khổ nỗi nó quên cách nấu rồi."'], ['"Ai cơ?"', 4, '"Không ai cả. Cá cắn kìa." Chẳng có con cá nào.']]]
    ]
  };
  /* rủ đi chơi: nơi, lời kể chung */
  X.CHOI = {
    cho: ['Dạo chợ đêm', 'tamphu', ['Chợ đêm đông nghẹt. {A} dừng trước quầy tò he, ngắm rất lâu mà không chịu nhận là thích.', '{A} trả giá một món đồ từ mười xuống ba, rồi trả tiền đủ mười. "Trả giá cho vui thôi."']],
    sao: ['Lên mái nhà ngắm sao', 'nhacu', ['Hai người nằm trên mái ngói. {A} chỉ một ngôi sao, đặt cho nó tên ngươi. Ngôi sao tắt. Cả hai cùng im.', 'Gió đêm mát. {A} kể một chuyện hồi nhỏ, kể tới đoạn xấu hổ thì bắt ngươi quên đi.']],
    ruou: ['Ra tửu lâu uống rượu', 'tamphu', ['Rượu quá ba tuần, {A} gõ chén hát một bài. Lệch nhịp, nhưng cả quán vỗ tay, không ai dám không vỗ.', '{A} thách ngươi uống. Người gục trước phải trả tiền. Ngươi trả tiền.']],
    kiem: ['Lên đỉnh núi luận kiếm', 'vankiem', ['Hai người múa kiếm từ hoàng hôn tới lúc trăng lên. Không ai nói thắng thua, chỉ có đỉnh núi thấp đi một đoạn.', '{A} sửa cho ngươi một chiêu, tay đặt lên cổ tay ngươi. "Chỗ này, thả lỏng."']],
    ho: ['Ra hồ chèo thuyền', 'muagat', ['Thuyền trôi giữa sen. {A} hái một gương sen, bóc từng hạt, đưa ngươi một nửa, nửa to hơn.', 'Mưa đổ bất chợt. Hai người chui chung dưới một chiếc lá sen, ướt cả hai, cười cả hai.']],
    ditich: ['Thám hiểm phế tích gần nhà', 'mo', ['Phế tích chẳng có gì ngoài mạng nhện và một con chuột rất tự tin. {A} nhảy lên lưng ngươi, sau đó chối là không có.', 'Dưới viên gạch vỡ có một chiếc hộp. Trong hộp là thư tình của ai đó ba nghìn năm trước. {A} đọc to, đọc tới giữa thì giọng nhỏ dần.']]
  };
  /* sở thích: nơi thích, nơi ghét, món thích, phản ứng khi được món thích */
  X.THICH = {
    lacbang: { di: 'kiem', ghet: 'ruou', qua: ['lien', 'ngoc'], nhan: 'Nàng nhận lấy, tay lạnh mà tai đỏ. "Sao ngươi biết ta thích thứ này?"', goi: 'Thích yên tĩnh, luyện kiếm, thứ gì trắng và lạnh.' },
    linhnhi: { di: 'cho', ghet: 'ditich', qua: ['sam', 'hoixuan'], nhan: '"Oa! Huynh cho muội thật hả? Không đòi lại nha!" Nàng chạy vòng quanh sân ba vòng.', goi: 'Thích chỗ đông vui, thích ăn, sợ ma.' },
    uyennhi: { di: 'ditich', ghet: 'kiem', qua: ['thao', 'dan', 'sam'], nhan: '"Loại này hiếm lắm đó!" Nàng ôm lấy dược liệu trước, rồi mới nhớ ra ôm ngươi.', goi: 'Mê dược liệu, mê đào bới, ghét vận động.' },
    hongloan: { di: 'ruou', ghet: 'ho', qua: ['hon', 'cot'], nhan: '"Người ta tặng hoa, ngươi tặng thứ này." Nàng liếm môi. "Hiểu ta đấy."', goi: 'Thích rượu, thích thứ quái dị, không biết bơi và giấu chuyện đó.' },
    khuynhthanh: { di: 'ho', ghet: 'ditich', qua: ['ngoc', 'lien'], nhan: 'Nàng cài lên tóc ngay, soi bóng xuống chén trà. "Có đẹp không? Không, đừng trả lời. Trả lời đi."', goi: 'Thích trang sức, thích cảnh đẹp, sợ bẩn giày.' },
    huyentran: { di: 'ruou', ghet: 'cho', qua: ['thao', 'sat'], nhan: 'Lão ngửi ngửi. "Ngâm rượu được. Tốt, tốt." Lão vỗ vai ngươi, đất dưới chân ngươi lún xuống.', goi: 'Rượu, và thứ gì ngâm được rượu.' },
    kimbat: { di: 'cho', ghet: 'kiem', qua: ['tinh', 'ngoc'], nhan: 'Lão cắn thử, mắt sáng rực. "Hàng thật! Tặng không? Ngươi có ốm không đấy?"', goi: 'Thứ gì sáng và nặng.' },
    thietmac: { di: 'kiem', ghet: 'cho', qua: ['sat', 'cot', 'hoixuan'], nhan: 'Hắn cầm bằng hai tay, lúng túng. "Ta... ta sẽ dùng cẩn thận." Hắn treo nó lên tường, không dám dùng.', goi: 'Sắt, xương thú, cơm nhiều.' },
    nguong: { di: 'ho', ghet: 'ruou', qua: ['thao', 'hon'], nhan: '"Làm mồi được." Lão móc vào lưỡi câu thẳng, thả xuống, cả hồ sáng lên.', goi: 'Mặt nước, và mồi câu lạ.' }
  };
  /* nhờ giúp: [việc, ghi chú, hiệu quả, lời] */
  X.GIUP = {
    lacbang: ['Nhờ dạy một chiêu', 'Học công pháp', 'sach:r1', 'Lạc Băng Tâm múa đúng một lần. "Nhìn kỹ. Không có lần hai." Rồi nàng múa lại lần hai, chậm hơn.'],
    linhnhi: ['Nhờ đi tìm đồ rơi', 'Nguyên liệu, khí vận', 'nl:thao+3 nl:lien+2 van+1', 'Linh Nhi chạy đi cả buổi, về với giỏ đầy và đầu đầy lá. "Muội vấp ngã đúng chỗ có cái này!"'],
    uyennhi: ['Nhờ luyện một mẻ đan', 'Ba viên đan', 'dan:bothien dan:hoixuan dan:hoixuan', 'Lò không nổ. Mộc Uyển Nhi nhìn cái lò còn nguyên, hoang mang tột độ.'],
    hongloan: ['Nhờ "nói chuyện" với kẻ thù', 'Linh thạch, công kích', 'lt+350 atk+2 acdanh+3', '"Xong rồi." Hồng Loan ném cho ngươi một túi tiền. "Hắn tự nguyện. Lúc sau thì tự nguyện."'],
    khuynhthanh: ['Nhờ Tô gia giúp một khoản', 'Linh thạch', 'lt+700', 'Tô Khuynh Thành đặt rương lên bàn. "Của hồi... ý ta là tiền lẻ. Tiền lẻ thôi."'],
    huyentran: ['Xin chỉ điểm', 'Tu vi, công kích', 'xp+60 atk+2', 'Huyền Trần Tử gõ cán chổi lên đầu ngươi ba cái. Đau. Nhưng nút thắt trong kinh mạch cũng bung ra ba chỗ.'],
    kimbat: ['Hỏi mối hàng tốt', 'Một pháp bảo', 'do:r1', 'Kim Bất Hoán mở gian phòng thứ hai, rồi thứ ba, rồi thứ tư. "Bằng hữu mới được vào đây. Chọn đi. Một món thôi! Một!"'],
    thietmac: ['Nhờ đứng tấn cùng', 'Khí huyết', 'hp+4 hoi+100', 'Đứng tấn ba ngày ba đêm. Thiết Mạc đỡ ngươi về bằng một tay, tay kia bưng nồi cơm.'],
    nguong: ['Xin ngồi câu một hôm', 'Thọ, khí vận', 'tho+4 van+2', 'Ngồi một hôm, đứng dậy thấy râu mình dài ra rồi lại ngắn lại. "Trả ngươi mấy năm," lão nói.']
  };
  /* nhiệm vụ tông môn: [tên, kể, kiểu, tham số, cống hiến, thưởng] */
  X.NVT = [
    ['Dẹp yêu thú sau núi', 'Có con gì đó ăn hết rau của nhà bếp.', 'danh', { ten: 'Yêu Lang trộm rau', anh: 'q_lang', h: 'moc', kho: .8 }, 14, 'nl:dan+1'],
    ['Bắt kẻ trộm Tàng Kinh Các', 'Mất ba quyển, còn để lại giấy khen văn hay.', 'danh', { ten: 'Đạo Tặc Thư Sinh', anh: 'caibang', h: 'ma', kho: .95 }, 20, 'sach:r'],
    ['Hộ tống xe linh thạch', 'Đường núi, trời tối, xe kêu cọt kẹt.', 'danh', { ten: 'Sơn tặc đầu lĩnh', anh: 'tuongquan', h: 'tho', kho: 1 }, 22, 'lt+160'],
    ['Nộp dược liệu cho Đan Đường', 'Đan Đường vừa nổ. Lại vừa nổ.', 'nop', { thao: 2, sam: 1 }, 16, 'dan:hoixuan'],
    ['Nộp khoáng cho Luyện Khí Đường', 'Lò đang nóng, thợ đang cáu.', 'nop', { sat: 3 }, 14, 'lt+90'],
    ['Nộp yêu cốt trấn sơn môn', 'Cái cổng cũ bị ai đó đụng gãy. Không ai nhận.', 'nop', { cot: 2 }, 17, 'nl:tinh+1'],
    ['Trông trẻ cho trưởng lão', 'Cháu trưởng lão ba tuổi, biết phun lửa.', 'may', 70, 12, 'xp+20', ['Đứa bé ngủ. Ngươi mất một bên lông mày.', 'Đứa bé đốt nhà kho. Trưởng lão bảo giống ông hồi nhỏ.']],
    ['Đi xin chữ ký tông bên', 'Tông bên nổi tiếng thả chó.', 'may', 62, 18, 'danhvong+2', ['Ngươi xin được chữ ký, và kết bạn với con chó.', 'Con chó cắn mất tờ giấy, một phần quần, và lòng tự trọng của ngươi.']],
    ['Quét tuyết đỉnh núi', 'Tuyết rơi quanh năm. Quét quanh năm.', 'may', 90, 9, 'xp+24', ['Quét tới nhát thứ một nghìn, ngươi chợt hiểu ra điều gì đó về kiếm.', 'Tuyết lở. Ngươi quét được cả quả núi xuống.']]
  ];
  /* chuyện trong tông: [kể, [[chọn, ghi chú, hiệu quả, lời]]] */
  X.SVT = [
    ['Nhà ăn hôm nay có đùi gà. Còn đúng một cái. Đứng trước ngươi là một nội môn sư huynh, đang ngoái nhìn.', [['Nhanh tay gắp trước', '', 'cong-2 hoi+40', 'Đùi gà rất ngon. Ánh mắt sư huynh rất đau.'], ['Nhường', 'Được lòng người', 'cong+6 mi+1', 'Sư huynh cảm động, kể cho ngươi nghe chỗ giấu đùi gà của đầu bếp.'], ['Bẻ đôi', '', 'cong+3 xp+12', 'Hai người ăn nửa cái đùi gà mà bàn chuyện thiên hạ.']]],
    ['Hai sư đệ cãi nhau xem ai được đứng dưới gốc tùng ngộ đạo. Gốc tùng thì to, đủ chỗ mười người.', [['"Đứng hai bên là xong."', '', 'cong+6', 'Cả hai ngớ ra. Từ đó người ta gọi ngươi là Trí Giả Gốc Tùng.'], ['Tự mình đứng vào giữa', '', 'xp+30', 'Ngươi ngộ đạo. Hai đứa đứng nhìn, học được bài học về nhân sinh.'], ['Chặt luôn cây tùng', '', 'cong-6 nl:thao+4', 'Hết cãi nhau. Trưởng lão bắt ngươi trồng lại, trồng một nghìn cây.']]],
    ['Trưởng lão giảng bài, giảng sai. Cả sảnh đều biết. Không ai nói.', [['Đứng lên sửa', 'Có gan', 'xp+30 cong+4', 'Trưởng lão im lặng rất lâu. "Đúng là ta sai." Tan buổi, lão gọi ngươi ở lại, cho kẹo.'], ['Viết giấy chuyền lên', '', 'cong+9', 'Lão đọc giấy, ho khan, giảng lại từ đầu. Lúc ra cửa lão gật với ngươi một cái.'], ['Ngủ tiếp', '', 'hoi+50', 'Giấc ngủ rất sâu. Trong mơ lão giảng đúng.']]],
    ['Bảng tin treo tranh vẽ xấu ngươi, đề "Phế vật của năm". Người vẽ đang đứng nấp sau cột.', [['Vẽ thêm râu cho đẹp', '', 'mi+1 cong+4', 'Cả tông cười, cười cùng ngươi. Người vẽ bước ra xin lỗi, giờ là bạn.'], ['Đấm', '', 'danhvong+2 cong-3', 'Người vẽ không vẽ được một tháng. Tranh thì được giữ lại làm kỷ niệm.'], ['Mua bức tranh', '', 'lt-60 van+2', 'Nhiều năm sau, bức tranh ấy bán được giá trên trời.']]],
    ['Đêm trực gác, ngươi thấy chưởng môn trèo tường ra ngoài, tay xách giày.', [['Giả vờ không thấy', '', 'cong+10', 'Hôm sau chưởng môn tặng ngươi một túi hạt dưa, không giải thích.'], ['"Chưởng môn đi đâu đấy?"', '', 'lt+120 cong+4', '"Suỵt!" Lão nhét tiền vào tay ngươi. "Đi ăn bún. Phu nhân không cho."'], ['Đi theo', '', 'hoi+60 xp+20', 'Quán bún ngon thật. Hai thầy trò thề giữ bí mật.']]],
    ['Tân đệ tử khóc trong góc: hôm nay mới biết mình linh căn kém nhất khoá.', [['Kể chuyện của mình cho nó nghe', '', 'cong+8 danhvong+2', 'Nó nghe xong, lau mũi, đi luyện kiếm. Nhiều năm sau nó vẫn kể chuyện đó cho người khác.'], ['Cho nó một viên đan', '', 'cong+12 lt-40', 'Nó cất viên đan, không dám ăn, coi như bùa.'], ['Khóc cùng', '', 'mi+1 cong+5', 'Hai người khóc một lúc thì đói, dắt nhau đi ăn.']]]
  ];
  /* chuyện trong phái của ngươi */
  X.SVP = [
    ['Đệ tử tố nhau: có đứa lén bán linh dược của phái ra chợ. Nó cúi gằm: "Mẹ con ốm."', [['Đưa nó tiền chữa bệnh', 'Tốn ít tiền, được lòng cả phái', 'lt-120 dt+3 danhvong+3', 'Tháng sau mẹ nó khoẻ, dắt cả làng tới xin nhập môn.'], ['Phạt quét sân ba năm', '', 'danhvong+1 lt+40', 'Nó quét rất sạch. Sạch tới mức ngươi quên mất nó đang bị phạt.'], ['Đuổi', '', 'dt-2 acdanh+2', 'Nó dập đầu ba cái rồi đi. Hai đứa bạn thân nó đi theo.']]],
    ['Bếp trưởng doạ nghỉ việc vì đệ tử chê cơm. Đệ tử doạ nghỉ học vì cơm.', [['Tự xuống bếp nấu một bữa', '', 'mi+1 dt+2', 'Đệ tử ăn xong, đồng loạt xin lỗi bếp trưởng.'], ['Thuê thêm đầu bếp', '', 'lt-150 dt+4', 'Danh tiếng cơm ngon lan ba châu. Có người nhập môn chỉ để ăn.'], ['"Tích cốc hết đi!"', '', 'xp+30 dt-2', 'Tu vi cả phái tăng vọt. Hai đứa không chịu nổi, xuống núi mở quán phở.']]],
    ['Hai đệ tử yêu nhau, môn quy cấm. Môn quy do chính ngươi chép từ phái khác, chép không để ý.', [['Gạch bỏ điều đó', '', 'danhvong+3 dt+3', 'Hôm sau có bảy đôi ra thú nhận.'], ['Chủ hôn luôn', '', 'mi+1 lt-80 van+2', 'Cưới to. Kim Bất Hoán tới dự, mừng phong bì rỗng.'], ['Giữ nghiêm môn quy', '', 'dt-3 danhvong+2', 'Hai đứa cùng trốn đi, để lại lá thư cảm ơn và một con gà.']]],
    ['Một lão ăn mày xin ngủ nhờ sơn môn. Đêm ấy sao trên trời xếp thành hàng.', [['Mời vào, dọn phòng tốt nhất', '', 'sach:r1', 'Sáng ra lão đi mất. Trên gối là một quyển sách, ghi: "Giường êm."'], ['Cho ngủ ở hiên', '', 'xp+30', 'Lão ngáy, tiếng ngáy hợp với nhịp thổ nạp lạ thường.'], ['Đuổi đi', '', 'van-2', 'Lão cười, chỉ lên trời rồi đi. Hàng sao tản ra.']]],
    ['Trên núi đào được một mạch khoáng nhỏ. Đệ tử hỏi: chia thế nào?', [['Chia đều cho mọi người', '', 'dt+5 danhvong+3', 'Đêm đó cả núi sáng đèn, không ai ngủ.'], ['Nhập hết vào kho', '', 'lt+320', 'Kho đầy. Vài đứa thở dài, nhưng cũng hiểu.'], ['Đúc tượng ngươi', '', 'danhvong+6 dt+1', 'Tượng rất to, mặt không giống lắm, tay cầm nhầm con gà.']]],
    ['Đệ tử trẻ nhất hỏi giữa buổi giảng: "Sư tổ, tu tiên để làm gì ạ?" Cả sảnh nín thở.', [['"Để sau này có người hỏi con câu đó."', '', 'xp+50', 'Không ai hiểu. Ai cũng chép lại. Một nghìn năm sau người ta vẫn tranh luận.'], ['"Ta cũng không biết. Đi tìm chung nhé."', '', 'dt+4 mi+1', 'Đứa bé cười. Nhiều lão tu đứng ngoài nghe, xin vào học.'], ['"Để khỏi bị đánh."', '', 'atk+2', 'Câu trả lời được khắc lên cổng. Lượng người nhập môn tăng gấp đôi.']]]
  ];
  X.TINHDE = { cham: ['Chăm chỉ', 'Dạy một lần, tập mười lần'], lanh: ['Lanh lợi', 'Đi lịch luyện hay có quà'], cung: ['Cứng đầu', 'Hay cãi, nhưng không bỏ chạy'], tham: ['Tham lam', 'Mang về nhiều, giấu bớt một ít'], hien: ['Hiền lành', 'Khó phản bội'], bian: ['Bí ẩn', 'Không ai biết nó từ đâu tới'] };
  X.LANG = [['Bách Thú Môn', 'tuongquan', 'Nuôi thú, người cũng hơi giống thú.'], ['Lạc Hoa Cung', 'sosach', 'Toàn nữ tu, trà ngon, kiếm sắc.'], ['Hắc Phong Trại', 'coma', 'Gọi là tông môn cho lịch sự.'], ['Thái Hư Quan', 'dosi', 'Đạo sĩ, suốt ngày tính quẻ, hay tính sai.']];
})(typeof window !== 'undefined' ? window : globalThis);
