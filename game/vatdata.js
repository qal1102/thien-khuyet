/* Thiên Khuyết: vật trên đường. Mỗi thứ có lời tả, việc riêng của nó và các thẻ chất liệu sinh ra việc chung.
   Kết quả: [trọng số, chữ, hiệu ứng, thêm]. thêm: het (vật mất), qui (hiếm, khí vận cao thì dễ gặp hơn), d (có kẻ địch), lo (thấy nơi khuất), nang (đòi hỏi), ng (gặp người) */
(function (root) {
  "use strict";
  const O = {
    cay: { ten: "Cây cổ thụ", ic: "willow-tree", dat: "rung dong", w: 9, the: "go song dat", mo: ["Gốc cây to ba người ôm. Vỏ cây có những vết sẹo rất cũ, vết nào cũng đã thành da.", "Cành cây oằn xuống một bên, như đang nghiêng tai nghe chuyện dưới gốc."], viec: [
      { t: "Ngồi dựa gốc cây", m: 1, g: "Nghỉ, nghĩ vẩn vơ", k: [[5, "Ngươi ngồi tới lúc bóng cây đi hết một vòng. Không nghĩ ra gì. Nhưng người nhẹ hẳn.", "hoi+40"], [3, "Có hai con kiến khiêng một cái cánh ve, đi mãi không tới tổ. Ngươi ngồi xem hết cả tháng. Lúc đứng dậy, một chỗ tắc trong kinh mạch đã tự thông.", "xp+14"], [1, "Nửa đêm, cây thở dài. Rất khẽ. Ngươi không dám quay lại nhìn, chỉ chắp tay ra sau lưng một cái.", "van+1", { qui: 1 }]] },
      { t: "Buộc một dải vải đỏ", m: 0.1, g: "Tục ở vùng này", k: [[6, "Dải vải bay phần phật. Trên cành đã có mấy chục dải khác, bạc màu theo từng năm.", "van+1"], [2, "Một bà lão đi ngang, dừng lại nhìn dải vải của ngươi. \"Buộc cho ai thế?\" Ngươi không biết trả lời sao.", "danhvong+1"]], lan: 1 },
    ] },
    cayset: { ten: "Cây bị sét đánh", ic: "lightning-tree", dat: "nui rung ma", w: 4, the: "go", mo: ["Cây cháy đen từ ngọn xuống gốc, chỉ còn đúng một cành xanh."], viec: [
      { t: "Lấy lõi gỗ cháy", m: 0.5, g: "Lôi kích mộc, đồ luyện khí", k: [[5, "Lõi gỗ nặng như sắt, sờ vào tê tê đầu ngón tay.", "nl:tinh+2", { het: 1 }], [2, "Vừa chạm tay, một tia điện sót lại nhảy ra. Tóc ngươi dựng lên cả buổi.", "mau-18"], [1, "Trong lõi gỗ có một viên ngọc tím, còn kêu lách tách.", "do:r1", { qui: 1, het: 1 }]] },
      { t: "Ngồi dưới cành xanh chờ mưa", m: 3, g: "Cây này sét nhớ mặt", k: [[4, "Ba tháng, bốn trận dông. Sét đánh cách ngươi hai trượng, ba trượng, rồi một trượng. Ngươi không né nữa.", "loikiep", { f: "quenset" }], [3, "Ba tháng không một giọt mưa. Dân trong vùng nhìn ngươi với ánh mắt trách móc.", "xp+8"], [2, "Sét đánh trúng cành xanh cuối cùng, tiện thể trúng luôn ngươi.", "mau-45 thuongnhe", { het: 1 }]] },
    ] },
    cayqua: { ten: "Cây trĩu quả", ic: "fruit-tree", dat: "rung dong", w: 5, the: "go song", hoi: 10, mo: ["Quả chín đỏ, thơm lừng, mà dưới gốc không có quả nào rụng. Chim cũng không đậu."], viec: [
      { t: "Hái ăn thử", m: 0.1, g: "Quả lạ, chưa biết độc hay lành", k: [[5, "Ngọt. Ngọt tới mức ngươi nghi ngờ. Nhưng không có chuyện gì xảy ra cả.", "hoi+25"], [3, "Vừa nuốt xong, lưỡi ngươi tím ngắt. Nằm bẹp hai ngày, mơ thấy mình là một cái cây.", "mau-30 dandoc"], [2, "Dược lực chạy thẳng xuống đan điền.", "xp+22"], [0.5, "Quả này ba trăm năm mới chín một lần, và ngươi vừa ăn nó như ăn ổi.", "tho+6 van+1", { qui: 1, het: 1 }]], lan: 2 },
      { t: "Hái đem bán", m: 0.3, g: "Kệ người mua", k: [[5, "Bán được giá. Ngươi rời khỏi chợ hơi nhanh hơn bình thường.", "lt+45", { n: "liem-2" }], [2, "Có người ăn xong nằm lăn ra. Cả chợ nhìn về phía ngươi.", "acdanh+4 lt+20", { n: "liem-3" }]], lan: 1 },
    ] },
    toong: { ten: "Tổ ong rừng", ic: "tree-beehive", dat: "rung", w: 4, the: "go", hoi: 14, mo: ["Tổ ong to bằng cái chum, treo lơ lửng. Tiếng ong nghe như có người tụng kinh."], viec: [
      { t: "Hun khói lấy mật", m: 0.3, g: "Cần gan, và chân chạy nhanh", k: [[4, "Mật vàng sánh, ngọt gắt. Ngươi ăn một nửa, bán một nửa.", "lt+30 hoi+30"], [4, "Khói bay ngược. Ong thì không ngược chút nào.", "mau-25 lt+15"], [1, "Giữa tổ là một miếng sáp ong chúa, thứ Đan Các vẫn treo giá cao.", "nl:lien+3", { qui: 1 }]], lan: 1 },
      { t: "Đứng nghe", m: 1, g: "Tiếng vo ve có nhịp", k: [[3, "Vạn con ong, một nhịp. Ngươi thử thở theo nhịp ấy. Được một lúc thì ong thở theo ngươi.", "xp+16"], [3, "Chỉ là tiếng ong. Ngươi đứng nghe cả tháng mới chịu thừa nhận điều đó.", "ll+3"]] },
    ] },
    riu: { ten: "Rìu cắm trên gốc", ic: "axe-in-stump", dat: "rung", w: 4, the: "go", mo: ["Một cái rìu cắm ngập vào gốc cây. Cán rìu còn mới. Không thấy người đâu."], viec: [
      { t: "Nhổ rìu mang đi", m: 0.1, g: "Rìu vô chủ, chắc vậy", k: [[4, "Rìu tốt. Đi được nửa dặm thì nghe sau lưng có tiếng gọi rất to, rất tục.", "lt+18", { het: 1, n: "liem-2" }], [3, "Nhổ mãi không ra. Ngươi, một người tu tiên, thua một cái rìu.", ""], [1, "Dưới lưỡi rìu kẹp một mảnh giấy: \"Ai rút được thì cứ lấy. Ta mỏi tay rồi.\" Đây là một thanh pháp khí bị dùng để bổ củi.", "do:r1", { qui: 1, het: 1 }]] },
      { t: "Ngồi chờ chủ nó về", m: 0.3, g: "Trả lại tận tay", k: [[5, "Bác tiều phu quay lại, trên tay là cái bánh. Bẻ cho ngươi một nửa. \"Tưởng mất rồi.\"", "danhvong+2 hoi+20", { n: "thien+2", lo: 1 }], [2, "Chờ hai ngày không ai tới. Trên cán rìu có vết máu khô ngươi chưa để ý.", "ll+2", { lo: 1 }]], lan: 1 },
    ] },
    gieng: { ten: "Giếng cũ", ic: "well", dat: "dong sa rung", w: 6, the: "nuoc", mo: ["Thành giếng mòn vẹt một bên. Dây gàu còn mới.", "Giếng sâu. Thả một viên sỏi xuống, đếm tới mười bảy mới nghe tiếng nước."], viec: [
      { t: "Gọi tên mình xuống giếng", m: 0.1, g: "Trẻ con vẫn làm thế", k: [[5, "Giếng gọi lại tên ngươi. Đúng giọng ngươi, chậm hơn nửa nhịp.", ""], [2, "Giếng gọi lại một cái tên khác.", "van-1 ll+3"], [1, "Giếng im một lúc, rồi hỏi: \"Kiếp này hay kiếp trước?\"", "xp+30", { qui: 1 }]], lan: 1 },
      { t: "Leo xuống đáy", m: 0.3, g: "Tối, trơn, không biết có gì", k: [[4, "Đáy giếng có ba đồng tiền cổ và một con ếch rất bực mình.", "lt+25"], [3, "Trượt tay. Nước lạnh, đá cứng.", "mau-28"], [2, "Có một ngách ngang. Trong ngách là chỗ ai đó từng trốn rất lâu, còn để lại nửa quyển sách.", "sach:r"], [1, "Thứ nằm dưới đáy mở mắt trước ngươi.", "", { d: ["Thuỷ quỷ đáy giếng", "n_quy", 1.05, "do:r1"] }]], lan: 1 },
    ] },
    sen: { ten: "Ao sen", ic: "lotus", dat: "dam dong rung", w: 5, the: "nuoc song", hoi: 12, mo: ["Ao nhỏ, nước đen, sen thì trắng. Một bông nở lệch hẳn sang bên, như đang tránh các bông khác."], viec: [
      { t: "Hái bông sen lệch", m: 0.1, g: "Nó khác những bông kia", k: [[4, "Sen Tuyết. Người ta hay tìm nó trên núi băng, chẳng ai tìm trong ao làng.", "nl:lien+2", { het: 1 }], [3, "Cuống sen có gai, gai có độc.", "mau-15 nl:lien+1", { het: 1 }]] },
      { t: "Ngồi ngắm tới lúc sen tàn", m: 4, g: "Bốn tháng, không làm gì khác", k: [[4, "Cánh cuối cùng rơi lúc ngươi đang ngủ gật. Tỉnh dậy, ngươi thấy mình hiểu thêm một chữ \"thôi\".", "xp+34", { f: "ngo" }], [2, "Sen tàn, ao cạn, lộ ra dưới bùn một bàn tay đá đang nắm chặt thứ gì đó.", "do:r1"]], lan: 1 },
    ] },
    da: { ten: "Tảng đá lớn", ic: "rock", dat: "nui dong sa tuyet ma", w: 8, the: "da", mo: ["Tảng đá nằm giữa đường, ai đi qua cũng phải vòng. Cỏ hai bên bị giẫm thành hai lối.", "Trên mặt đá có một chỗ lõm vừa khít một người ngồi."], viec: [
      { t: "Vác đi chỗ khác cho gọn đường", m: 1, g: "Nặng. Nhưng ai cũng phải vòng", k: [[5, "Mất một tháng, xê được ba trượng. Có người đi ngang cảm ơn, có người trách ngươi làm mất chỗ ngồi nghỉ của họ.", "hp+1 danhvong+1", { het: 1, n: "thien+2" }], [2, "Dưới tảng đá là một cái hố, trong hố có người từng giấu của.", "lt+70", { het: 1 }]], nang: 0 },
      { t: "Ngồi vào chỗ lõm", m: 2, g: "Ai ngồi mà mòn được đá", k: [[4, "Chỗ lõm vừa y người ngươi. Ngồi hai tháng, ngươi biết người ngồi trước mình thấp hơn một chút, và rất buồn.", "xp+20"], [1, "Đá nhớ. Nó trả lại cho ngươi một đoạn khẩu quyết mà người kia đã niệm ba trăm năm.", "sach:r1", { qui: 1 }]], lan: 1 },
    ] },
    bia: { ten: "Bia đá", ic: "stone-tablet", dat: "dong nui ma sa", w: 5, the: "da", mo: ["Bia nứt làm đôi. Nửa trên ghi công đức, nửa dưới ghi tên người góp tiền. Nửa dưới dài hơn.", "Chữ trên bia bị ai đó đục đi, rất kỹ, chỉ sót lại một nét phẩy."], viec: [
      { t: "Đọc chữ", m: 0.2, g: "Phải cạo rêu", k: [[4, "Bia kể chuyện một người đã cứu cả vùng này. Tên người ấy là chỗ duy nhất bị rêu ăn mất.", "ll+3"], [3, "Chữ cổ chỉ hướng tới một nơi. Người khắc còn dặn: đừng tới.", "ll+2", { lo: 1 }], [1, "Từng nét chữ là từng nhát kiếm. Người viết bia không phải thợ đá.", "xp+30", { qui: 1, f: "ngo" }]], lan: 1 },
      { t: "Dựng lại cho ngay", m: 0.5, g: "Chẳng ai trả công", k: [[5, "Bia đứng thẳng, cỏ được phát quang. Đêm ấy ngươi ngủ rất ngon, không rõ vì sao.", "van+1 hoi+30", { n: "thien+2" }], [2, "Bia vừa đứng lên thì đổ sang phía bên kia. Nó đã quen nằm.", ""]], lan: 1 },
    ] },
    phuvan: { ten: "Đá khắc phù văn", ic: "rune-stone", dat: "ma nui sa tuyet", w: 3, the: "da", mo: ["Phù văn sáng lên khi ngươi lại gần, tắt đi khi ngươi quay lưng. Quay lại, nó sáng tiếp."], viec: [
      { t: "Rót linh lực vào", m: 0.3, g: "Không ai biết nó làm gì", k: [[3, "Phù văn sáng rực rồi vỡ. Linh lực tích trong đá nghìn năm tràn ngược sang ngươi.", "xp+36", { het: 1 }], [3, "Đây là nửa cái trận. Nửa kia đang ở chỗ nào đó, và vừa thức dậy.", "", { d: ["Trận linh giữ đá", "n_kiem", 1.1, "do:r1"] }], [2, "Trời đất xoay một vòng. Ngươi đứng ở một nơi hoàn toàn khác, giày còn dính bùn chỗ cũ.", "", { f: "dichxa" }]], lan: 1 },
      { t: "Chép lại từng nét", m: 2, g: "Hai tháng, mỏi mắt", k: [[4, "Chép xong, ngươi không hiểu gì, nhưng tay ngươi thì hiểu. Vẽ bùa bỗng trôi chảy hẳn.", "xp+24 atk+1"], [2, "Chép tới nét cuối thì bút gãy. Ngươi nghĩ đó là lời nhắn.", "ll+5"]], lan: 1 },
    ] },
    chongda: { ten: "Chồng đá", ic: "stone-stack", dat: "nui sa tuyet", w: 4, the: "da", mo: ["Bảy viên đá xếp chồng, viên nào cũng chênh vênh. Gió to mấy cũng không đổ."], viec: [
      { t: "Xếp thêm một viên", m: 0.1, g: "Người qua đường ai cũng xếp", k: [[5, "Viên thứ tám nằm yên. Ngươi nín thở đi giật lùi ba bước.", "van+1"], [3, "Đổ. Đổ hết. Ngươi nhìn quanh, không có ai, rồi xếp lại từ đầu.", "ll+2"]], lan: 1 },
      { t: "Rút viên dưới cùng", m: 0.1, g: "Tay ngứa", k: [[4, "Chồng đá đứng yên thêm một nhịp, đủ để ngươi thấy có lỗi, rồi mới đổ.", "van-1", { het: 1 }], [2, "Viên dưới cùng không phải đá. Là linh ngọc, bị bụi phủ kín.", "nl:ngoc+3 van-1", { het: 1 }]] },
    ] },
    hang: { ten: "Cửa hang", ic: "cave-entrance", dat: "nui rung tuyet", w: 6, the: "", mo: ["Hang thấp, phải cúi mới vào được. Gió từ trong thổi ra, ấm và hôi.", "Trước cửa hang có dấu chân đi vào. Không có dấu đi ra."], viec: [
      { t: "Chui vào xem", m: 0.5, g: "Không biết sâu bao nhiêu", k: [[3, "Hang cụt. Cuối hang có người từng ở, còn để lại cái nồi và một câu khắc trên vách: \"Hôm nay không ai tới.\"", "ll+4 lt+20"], [3, "Có thứ đang ngủ. Giờ thì hết ngủ rồi.", "", { d: ["Thứ ngủ trong hang", "q_gau", 1.05, "nl:cot+2 nl:dan+1"] }], [2, "Vách hang lấm tấm sáng. Khoáng lộ thiên, không ai biết.", "nl:sat+3 nl:ngoc+1"], [1, "Một bộ xương ngồi thiền, trong lòng ôm cái hộp. Ngươi lạy ba lạy rồi mới dám mở.", "do:r1 sach:r", { qui: 1 }], [1, "Trần hang sập. Ngươi mất nửa tháng mới bới được đường ra.", "mau-40 thuongnhe", { het: 1 }]], lan: 2 },
      { t: "Trú lại một mùa", m: 3, g: "Kín gió, yên tĩnh", k: [[5, "Ba tháng không nói với ai câu nào. Tới lúc ra ngoài, giọng ngươi khàn đi, còn đầu thì trong hẳn.", "xp+26 hoi+100"], [1, "Đêm nào cũng có tiếng gõ từ phía sau vách. Tới đêm cuối, ngươi gõ lại. Bên kia im bặt.", "xp+20 ll+8"]], lan: 1 },
    ] },
    trai: { ten: "Trại bỏ hoang", ic: "camping-tent", dat: "dong rung sa tuyet dam", w: 5, the: "nha", hoi: 16, mo: ["Lều vẫn căng, chăn vẫn gấp, cơm trong bát đã mốc. Người ở đây đi rất vội.", "Ba cái lều, bốn đôi giày."], viec: [
      { t: "Xem dấu vết quanh trại", m: 0.2, g: "Chuyện gì đã xảy ra", k: [[4, "Dấu chân tản ra ba hướng, một hướng có vết kéo lê. Ngươi ghi nhớ hướng ấy.", "ll+4", { lo: 1 }], [2, "Không có dấu vết nào cả. Người ở đây không đi, họ chỉ không còn ở đây nữa.", "ll+3 van-1"], [2, "Vết chân thú, to bằng cái mâm, còn ướt.", "", { d: ["Con thú quay lại trại", "q_ho", 1, "nl:cot+2"] }]], lan: 1 },
    ] },
    lua: { ten: "Đống lửa còn ấm", ic: "campfire", dat: "dong rung nui tuyet sa", w: 4, the: "", hoi: 5, mo: ["Than còn đỏ. Người đốt lửa mới đi chưa lâu, hoặc chưa đi."], viec: [
      { t: "Thêm củi, ngồi chờ", m: 0.1, g: "Xem ai quay lại", k: [[3, "Một người lữ hành quay lại với hai con cá. Nhìn thấy ngươi, ông ta thở dài, rồi nướng cả hai.", "hoi+35", { lo: 1, n: "thien+1" }], [2, "Người quay lại không chỉ có một, và không ai cầm cá.", "", { d: ["Bọn cướp đường", "caibang", 0.95, "lt+80"] }], [3, "Không ai về. Ngươi ngủ một giấc bên lửa của người lạ.", "hoi+30"]], lan: 1 },
      { t: "Bới tro", m: 0.1, g: "Biết đâu", k: [[4, "Khoai nướng. Còn nóng.", "hoi+15"], [2, "Một mảnh thư chưa cháy hết: \"...đừng tin người cầm đèn...\"", "ll+4", { f: "canhbao" }]], lan: 1 },
    ] },
    tuong: { ten: "Tượng mất đầu", ic: "stone-bust", dat: "ma sa dong nui", w: 4, the: "da tho", mo: ["Tượng một vị tiên nhân, đầu bị ai lấy mất. Dưới chân vẫn có người đặt hoa, hoa còn tươi."], viec: [
      { t: "Đi tìm cái đầu", m: 1.5, g: "Chắc lăn đâu đó quanh đây", k: [[4, "Cái đầu nằm dưới ruộng, trẻ con dùng làm ghế. Ngươi đổi nó bằng một túi kẹo.", "danhvong+4 van+1", { n: "thien+3" }], [3, "Tìm ra ba cái đầu, không cái nào vừa.", "ll+4"], [1, "Đặt đầu lên. Tượng mở mắt, nói đúng một câu: \"Cổ ta mỏi quá.\" Rồi ánh sáng từ mắt tượng đi thẳng vào mắt ngươi.", "tp", { qui: 1 }]], lan: 1 },
    ] },
    mieu: { ten: "Miếu nhỏ ven đường", ic: "shinto-shrine", dat: "dong rung nui dam", w: 5, the: "nha tho", mo: ["Miếu bé bằng cái tủ. Không biết thờ ai, bài vị để trống.", "Trong miếu có một con mèo đang ngủ đúng chỗ đặt tượng."], viec: [
      { t: "Thề một điều trước miếu", m: 0.1, g: "Thề rồi thì phải nhớ", k: [[5, "Ngươi thề. Gió ngừng một nhịp. Có những lời nói ra rồi mới thấy nặng.", "atk+1", { f: "the" }]], lan: 1 },
      { t: "Quét dọn miếu", m: 0.5, g: "Bụi dày cả đốt ngón tay", k: [[5, "Quét xong, miếu vẫn bé như cũ, nhưng con mèo chịu cho ngươi sờ đầu.", "van+1 hoi+20", { n: "thien+2" }], [2, "Dưới gầm bài vị có một túi thơm, trong túi là lời cầu xin của ai đó từ rất lâu, chưa ai đáp.", "ll+4", { lo: 1 }]], lan: 1 },
    ] },
    mo: { ten: "Nấm mồ lẻ loi", ic: "hasty-grave", dat: "dong ma nui rung sa", w: 5, the: "dat tho", mo: ["Mồ không bia, đất còn mới. Người đắp đã đi vội, xẻng vẫn cắm bên cạnh.", "Trên mồ mọc đúng một bông hoa, không giống giống nào quanh đây."], viec: [
      { t: "Khấn mấy câu", m: 0.1, g: "Người chết cũng cần người nói chuyện", k: [[5, "Ngươi kể chuyện của mình cho người dưới mồ nghe. Người ấy nghe rất chăm chú.", "van+1", { n: "thien+1" }], [2, "Ngươi khấn xong, đứng dậy, thấy trên vai áo có một bàn tay bằng bụi, in rất nhẹ.", "van+2 ll+3"]], lan: 1 },
      { t: "Đào mồ", m: 0.5, g: "Thất đức. Nhưng đất còn mới", k: [[3, "Quan tài rỗng. Có người đã giả chết, và người ấy sẽ không vui khi biết ngươi biết.", "ll+5 acdanh+3", { het: 1, n: "thien-4", f: "bilo" }], [3, "Chút vàng bạc tuỳ táng. Ngươi không nhìn vào mặt người ta.", "lt+90 acdanh+4 van-1", { het: 1, n: "thien-5" }], [2, "Thi thể ngồi dậy, trông không ngạc nhiên lắm.", "acdanh+3", { d: ["Hành thi", "n_quy", 1.1, "nl:hon+3"], n: "thien-4" }]] },
    ] },
    xac: { ten: "Bộ xương bên đường", ic: "skeleton", dat: "sa ma tuyet nui dam rung", w: 5, the: "xac", mo: ["Xương trắng, tay vẫn ôm bọc vải. Quần áo cho biết đây là người tu tiên, và là người nghèo.", "Bộ xương ngồi tựa lưng vào đá, đầu ngửa lên, như đang chờ sao."], viec: [] },
    trung: { ten: "Ổ trứng", ic: "nest-eggs", dat: "rung nui dam sa", w: 4, the: "song", hoi: 20, mo: ["Ba quả trứng to như quả bưởi, còn ấm. Con mẹ không có ở đây. Chưa có ở đây."], viec: [
      { t: "Lấy một quả", m: 0.1, g: "Nhanh tay", k: [[4, "Chạy được nửa dặm mới nghe tiếng gầm. Trứng bán được giá, tiếng gầm thì ngươi nhớ cả đời.", "lt+85", { het: 1, n: "thien-2" }], [3, "Con mẹ về đúng lúc.", "", { d: ["Con mẹ giữ ổ", "q_xa", 1.12, "nl:dan+2 nl:cot+1"], n: "thien-1" }], [1, "Trứng nứt ngay trên tay ngươi. Thứ bên trong nhìn ngươi, và gọi ngươi là mẹ.", "thu", { qui: 1, het: 1 }]] },
      { t: "Lấy lá phủ lên cho ấm", m: 0.2, g: "Trời sắp lạnh", k: [[5, "Phủ xong, ngươi lùi ra xa. Con mẹ về, ngửi ngửi, nhìn về phía ngươi rất lâu, rồi nằm xuống ấp tiếp.", "van+1", { n: "thien+3", f: "thuon" }]], lan: 1 },
    ] },
    nam: { ten: "Đám nấm lạ", ic: "mushrooms-cluster", dat: "rung dam ma", w: 5, the: "song", hoi: 8, mo: ["Nấm mọc thành vòng tròn, giữa vòng cỏ không mọc. Người già bảo đừng bước vào."], viec: [
      { t: "Bước vào giữa vòng", m: 0, g: "Người già bảo đừng", k: [[3, "Ngươi đứng một lát, bước ra. Râu đã dài. Trời đã đổi mùa.", "xp+24", { f: "mat3nam" }], [3, "Chẳng có gì. Người già hay lo.", "ll+2"], [2, "Đất dưới chân mềm đi. Thứ mọc nấm không phải đất.", "", { d: ["Nấm mẹ nghìn năm", "q_cay", 1.1, "nl:sam+3"] }]], lan: 1 },
      { t: "Hái về nấu canh", m: 0.1, g: "Trông cũng ngon", k: [[4, "Ngon. Rồi ngươi nói chuyện với cái bát suốt ba canh giờ, và cái bát trả lời rất có lý.", "xp+12 ll+4"], [3, "Nôn thốc nôn tháo.", "mau-22 dandoc"], [2, "Huyết Sâm Cô, loại nấm bổ máu. May là nhận ra trước khi cho hành.", "nl:sam+2 hoi+30"]], lan: 1 },
    ] },
    ruong: { ten: "Rương chôn dở", ic: "locked-chest", dat: "sa dong nui dam", w: 2, the: "", mo: ["Một góc rương lòi lên khỏi đất. Ổ khoá sáng bóng, như có người ngày nào cũng lau."], viec: [
      { t: "Bẻ khoá", m: 0.2, g: "Khoá tốt thì đồ mới quý", k: [[3, "Bên trong là một cái rương nhỏ hơn. Bên trong nữa là linh thạch.", "lt+140", { het: 1 }], [3, "Rương có răng.", "mau-15", { d: ["Rương yêu", "q_ruong", 1.05, "do:r1 lt+80"], het: 1 }], [2, "Mồi nhử. Tiếng còi vang lên từ ba phía.", "", { d: ["Bọn đặt bẫy", "caibang", 1.05, "lt+120"], het: 1 }], [1, "Trong rương là một món đồ được bọc bảy lớp lụa. Người bọc nó hẳn đã rất sợ.", "do:3", { qui: 1, het: 1, f: "hoaibich" }]] },
      { t: "Lấp đất lại, đi tiếp", m: 0.1, g: "Của người ta", k: [[5, "Lấp kỹ, còn rắc thêm lá. Người chôn chắc sẽ biết ơn, nếu còn sống.", "van+2", { het: 1, n: "liem+4" }]] },
    ] },
    den: { ten: "Đèn lồng giữa đường", ic: "paper-lantern", dat: "ma dam rung dong", w: 3, the: "", mo: ["Đèn lồng treo lơ lửng giữa không trung, không dây, không cột. Ngươi đi thì nó đi."], viec: [
      { t: "Đi theo đèn", m: 1, g: "Nó có vẻ biết đường", k: [[3, "Đèn dẫn ngươi tới một nơi không có trên bản đồ nào, rồi tắt.", "ll+4", { lo: 2, het: 1 }], [3, "Đèn dẫn ngươi đi vòng tròn cả tháng. Lúc nó tắt, ngươi nghe có tiếng trẻ con cười.", "ll+3 van-1", { het: 1 }], [2, "Cuối đường có người cầm đèn. Người ấy không có mặt.", "", { d: ["Người cầm đèn", "n_quy", 1.15, "nl:hon+3 do:r1"], het: 1 }]] },
      { t: "Thổi tắt", m: 0, g: "Cho nó nghỉ", k: [[4, "Phụt. Tối om. Rồi có tiếng ai đó thở phào.", "van+1", { het: 1 }], [2, "Thổi mãi không tắt. Đèn thổi lại ngươi.", "mau-12", { het: 1 }]] },
    ] },
    hoa: { ten: "Đoá hoa lạ", ic: "vanilla-flower", dat: "tuyet nui rung dam", w: 4, the: "song", hoi: 24, mo: ["Hoa chỉ có một cánh. Cánh ấy quay theo người, không quay theo mặt trời."], viec: [
      { t: "Ngắt cánh hoa", m: 0, g: "Chỉ có một cánh thôi", k: [[4, "Cánh hoa tan trong tay thành một ngụm hơi ấm.", "xp+18 hoi+20", { het: 1 }], [2, "Cuống hoa rỉ máu. Ngươi chùi tay vào áo, chùi mãi không sạch.", "van-1 xp+20", { het: 1, n: "thien-1" }]] },
      { t: "Tưới nước, che gió", m: 2, g: "Hai tháng chăm một bông hoa", k: [[4, "Hoa ra thêm cánh thứ hai. Nó quay về phía ngươi, rồi lần đầu tiên, quay về phía mặt trời.", "van+1 xp+16", { n: "thien+2" }], [1, "Đêm cuối cùng, hoa kết hạt. Hạt rơi vào tay ngươi, nặng như một viên đan.", "tho+8", { qui: 1, het: 1 }]], lan: 1 },
    ] },
    bunhin: { ten: "Bù nhìn rơm", ic: "scarecrow", dat: "dong", w: 4, the: "go", mo: ["Bù nhìn đội nón rách, tay dang ra. Hôm qua, theo dấu trên đất, nó đứng ở phía bên kia ruộng."], viec: [
      { t: "Chào nó một tiếng", m: 0, g: "Lễ phép thì không thiệt", k: [[5, "Bù nhìn không đáp. Nhưng lúc ngươi đi, cái nón nghiêng đi một chút.", "van+1"], [2, "\"Ừ.\"", "ll+5 van+1"]], lan: 1 },
      { t: "Đấu tập với bù nhìn", m: 1, g: "Đánh nó thì không ai kiện", k: [[4, "Đánh một tháng, bù nhìn không ngã. Ngươi thì ngã bốn lần.", "atk+1 mau-10"], [2, "Rơm bung ra, bên trong là một bộ giáp cũ. Có người từng trốn trong này tới lúc hết chiến tranh.", "do:r", { het: 1 }]], lan: 1 },
    ] },
    coixay: { ten: "Cối xay", ic: "windmill", dat: "dong", w: 3, the: "nha go", mo: ["Cối xay vẫn quay, dù trời lặng gió và không có ai bỏ thóc."], viec: [
      { t: "Bỏ một nắm linh thạch vào", m: 0.1, g: "Xem nó xay ra gì", c: "lt", k: [[3, "Ra bột linh thạch. Vô dụng. Nhưng lấp lánh.", "lt-20"], [3, "Ra nhiều hơn chỗ bỏ vào. Ngươi định bỏ thêm, nhưng thôi.", "lt+60"], [1, "Cối nghiến kêu ken két, nhả ra một viên đan tròn vo.", "dan:tukhi", { qui: 1 }]], lan: 1 },
      { t: "Xay giúp thóc cho làng", m: 1, g: "Bao thóc xếp sẵn đầy cửa", k: [[5, "Một tháng bụi cám. Dân làng để trước cửa cối một rổ trứng, không ai nói gì.", "danhvong+4 hoi+30", { n: "thien+2" }]], lan: 1 },
    ] },
    kiem: { ten: "Kiếm cắm trong đá", ic: "sword-in-stone", dat: "nui ma sa tuyet", w: 2, the: "da", mo: ["Kiếm cắm ngập nửa lưỡi. Quanh đó đất lõm xuống từng hố nhỏ, vết chân của những người từng gắng sức."], viec: [
      { t: "Rút kiếm", m: 0.1, g: "Ai cũng thử", nang: 1, k: [[5, "Không nhúc nhích. Ngươi thêm một hố nhỏ vào hàng hố ở đó.", "ll+2"], [2, "Kiếm rung lên, nhích ra một tấc, rồi tự thụt vào. Nó đang cân nhắc.", "atk+1"], [1, "Kiếm trượt ra nhẹ như rút khỏi bao. Nó chờ lâu tới mức quên mất mình đang chờ ai.", "do:3", { qui: 1, het: 1, f: "hoaibich" }]], lan: 2 },
      { t: "Ngồi đối diện thanh kiếm", m: 3, g: "Ba tháng, nhìn nó", k: [[4, "Ba tháng nhìn một thanh kiếm không động. Tới ngày cuối, ngươi thấy nó động suốt từ đầu, chỉ là rất chậm.", "xp+30 atk+1", { f: "ngo" }]], lan: 1 },
    ] },
    cau: { ten: "Cầu treo mục", ic: "rope-bridge", dat: "nui rung dam", w: 3, the: "nha go", mo: ["Dây đã sờn, ván thiếu ba tấm. Bên kia không có gì đặc biệt, trừ việc nó ở bên kia."], viec: [
      { t: "Đi qua", m: 0.1, g: "Chắc vẫn chịu được", k: [[4, "Qua được. Ngoái lại, cây cầu đung đưa như đang cười.", "ll+3", { lo: 1 }], [2, "Tấm ván thứ tư là tấm thiếu thứ tư.", "mau-30 ll+3"]], lan: 1 },
      { t: "Ở lại sửa cầu", m: 2, g: "Hai tháng bện dây, thay ván", k: [[5, "Người đầu tiên đi qua là một bà cụ dắt bò. Bà không biết ngươi là ai. Con bò hình như biết.", "danhvong+5 van+1 hp+1", { n: "thien+3" }]], lan: 1 },
    ] },
    bien: { ten: "Biển chỉ đường", ic: "direction-signs", dat: "dong sa rung", w: 5, the: "go", mo: ["Bốn tấm biển chỉ bốn hướng. Có tấm ghi tên, có tấm ghi \"Đừng\"."], viec: [
      { t: "Đọc kỹ từng tấm", m: 0, g: "Xem có gì mới", k: [[5, "Trên tấm biển thứ ba, ai đó lấy than vẽ thêm một nơi.", "ll+1", { lo: 1 }], [2, "Chữ đã phai hết. Ngươi tô lại theo trí nhớ, có thể không đúng lắm.", "danhvong+1"]], lan: 1 },
      { t: "Xoay biển sang hướng khác", m: 0, g: "Nghịch", k: [[4, "Xoay xong, ngươi đi một đoạn rồi quay lại xoay về. Rồi lại xoay đi. Lương tâm là thứ rất tốn thời gian.", "acdanh+1", { n: "thien-1" }], [2, "Nửa tháng sau, ngươi gặp một đoàn buôn lạc đường, đang chửi người xoay biển. Ngươi chửi cùng.", "ll+3"]], lan: 1 },
    ] },
    lo: { ten: "Lò rèn nguội", ic: "anvil", dat: "nui dong sa", w: 3, the: "nha", mo: ["Đe còn đó, búa còn đó, lửa tắt từ lâu. Trên đe là một miếng sắt rèn dở, đủ thấy thợ rất giỏi."], viec: [
      { t: "Nhóm lửa, rèn nốt miếng sắt", m: 1.5, g: "Tay nghề không bằng người ta", k: [[4, "Ngươi rèn ra một thứ vừa giống dao vừa giống thìa. Dùng được cả hai việc, việc nào cũng dở.", "do:0 ll+3", { het: 1 }], [3, "Theo đúng nhịp búa còn in trên sắt mà rèn tiếp. Tới nhát cuối, sắt kêu một tiếng rất trong.", "do:r1", { het: 1 }]] },
      { t: "Gom sắt vụn", m: 0.3, g: "Huyền thiết đầy đất", k: [[5, "Nặng tay, nhưng đáng.", "nl:sat+3"]], lan: 1 },
    ] },
    nhen: { ten: "Mạng nhện lớn", ic: "spider-web", dat: "rung dam ma", w: 4, the: "", hoi: 10, mo: ["Mạng giăng kín giữa hai thân cây. Trên mạng có một cái bọc, cái bọc đang cựa quậy."], viec: [
      { t: "Cắt cái bọc xuống", m: 0.1, g: "Còn sống", k: [[3, "Một người hái thuốc, mặt tái mét. Ông ta dúi cả gùi thuốc vào tay ngươi rồi chạy.", "nl:thao+4 danhvong+2", { n: "thien+3" }], [2, "Trong bọc là một con hươu. Nó nhìn ngươi như thể lỗi tại ngươi.", "van+1", { n: "thien+2" }], [3, "Chủ nhân của cái mạng không đồng ý.", "", { d: ["Nhện chúa", "q_nhen", 1.08, "nl:dan+2"] }]], lan: 1 },
      { t: "Lấy tơ nhện", m: 0.3, g: "Dai hơn thép", k: [[4, "Tơ quấn đầy tay, gỡ mất nửa ngày.", "lt+40"], [2, "Con nhện ngồi xem ngươi lấy tơ, rất bình tĩnh. Bình tĩnh quá mức.", "mau-20 lt+40"]], lan: 1 },
    ] },
    xuongrong: { ten: "Xương rồng", ic: "cactus", dat: "sa", w: 7, the: "song", hoi: 6, mo: ["Xương rồng cao quá đầu người, gai dài một gang. Giữa sa mạc, nó là thứ duy nhất trông béo tốt."], viec: [
      { t: "Khoét lấy nước", m: 0.1, g: "Khát", k: [[5, "Nước hơi đắng, hơi nhớt, và là thứ ngon nhất ngươi từng uống.", "hoi+35"], [2, "Gai xuyên qua găng tay. Găng tay này bán hàng nói là đao kiếm không thủng.", "mau-12 hoi+15"]], lan: 1 },
    ] },
    tinhthe: { ten: "Cụm tinh thể", ic: "crystal-cluster", dat: "nui tuyet ma", w: 3, the: "da", hoi: 40, mo: ["Tinh thể mọc từ vách đá, trong suốt. Nhìn vào thấy mình, nhưng già hơn."], viec: [
      { t: "Đập lấy mang về", m: 0.5, g: "Linh ngọc thô", k: [[5, "Vỡ thành mấy mảnh to. Hình ngươi trong mỗi mảnh già đi một kiểu.", "nl:ngoc+3 nl:tinh+1", { het: 1 }], [1, "Lõi tinh thể còn nguyên, bên trong có một giọt nước chưa bao giờ rơi.", "nl:ngoc+4 xp+30", { qui: 1, het: 1 }]] },
      { t: "Nhìn thật lâu vào trong", m: 1, g: "Người già trong ấy là ngươi", k: [[4, "Người trong tinh thể mấp máy môi. Ngươi đọc được: \"Đừng vội.\"", "xp+18", { f: "canhbao" }], [2, "Người trong tinh thể quay lưng bỏ đi.", "van-1 ll+5"]], lan: 1 },
    ] },
    quan: { ten: "Quan tài treo", ic: "coffin", dat: "ma tuyet nui", w: 2, the: "go", mo: ["Quan tài treo lưng chừng vách, xích sắt cỡ cổ tay. Xích quấn từ bên trong ra."], viec: [
      { t: "Mở nắp", m: 0.2, g: "Xích quấn từ bên trong", k: [[3, "\"Đóng lại giùm, gió lùa.\" Ngươi đóng lại, rất nhanh, rất lễ phép.", "ll+8 van+1"], [3, "Thứ bên trong ngủ đủ rồi.", "", { d: ["Kẻ trong quan tài", "n_quy", 1.25, "do:r1 nl:hon+4"], het: 1 }], [1, "Không có ai. Chỉ có một bộ y phục gấp ngay ngắn và một quyển sổ, trang cuối ghi tên ngươi.", "sach:r1 xp+30", { qui: 1, het: 1 }]], lan: 1 },
    ] },
    cot: { ten: "Hàng cột đá", ic: "ancient-columns", dat: "sa ma dong", w: 4, the: "da", mo: ["Mười hai cây cột, đỡ một khoảng trời. Mái nhà chắc đã đi đâu từ rất lâu."], viec: [
      { t: "Đi hết mười hai cột", m: 0.3, g: "Mỗi cột khắc một chuyện", k: [[4, "Mười một cột kể chuyện dựng nước, một cột kể chuyện mất nước. Cột cuối khắc nông nhất.", "ll+6"], [2, "Đứng đúng chỗ giữa, ngươi nghe được tiếng người họp chợ từ hai nghìn năm trước.", "xp+20 ll+3"]], lan: 1 },
    ] },
    be: { ten: "Bè tre", ic: "raft", dat: "dam", w: 4, the: "nha go", mo: ["Bè tre buộc vào cọc, trên bè có một bộ ấm chén, trà còn ấm."], viec: [
      { t: "Lên bè, thả trôi", m: 1, g: "Trôi tới đâu thì tới", k: [[4, "Một tháng trên nước. Bè dừng ở một nơi ngươi chưa từng thấy.", "ll+5 hoi+40", { lo: 2 }], [2, "Trôi một vòng rồi về đúng chỗ cũ. Trà vẫn ấm.", "xp+18"], [2, "Có thứ đẩy bè từ bên dưới.", "", { d: ["Thứ dưới đáy đầm", "q_giao", 1.12, "nl:dan+3"] }]], lan: 1 },
    ] },
    rua: { ten: "Con rùa già", ic: "turtle", dat: "dam dong", w: 3, the: "thu", mo: ["Rùa to bằng cái bàn, trên mai mọc rêu, trên rêu mọc cây, trên cây có tổ chim. Nó đang đi. Từ sáng tới giờ được hai thước."], viec: [
      { t: "Đi cùng nó", m: 6, g: "Nửa năm, theo tốc độ của rùa", k: [[5, "Nửa năm, hai người đi được một dặm. Rùa không vội lần nào. Ngươi thì vội một trăm hai mươi lần, và đếm được hết.", "tho+4 xp+20", { f: "ngo" }], [1, "Tới bờ nước, rùa quay đầu lại nhìn ngươi, nhả ra một viên châu, rồi lặn mất.", "tho+12 do:r1", { qui: 1, het: 1 }]], lan: 1 },
      { t: "Hỏi rùa một câu", m: 0, g: "Nó sống lâu, chắc biết nhiều", k: [[4, "Ngươi hỏi. Rùa nghĩ. Ngươi đi mất rồi nó mới bắt đầu trả lời.", ""], [2, "\"Đừng... hỏi... đường... ngắn...\" Mất nửa ngày để nghe hết câu.", "van+1 ll+4"]], lan: 1 },
    ] },
    qua: { ten: "Bầy quạ", ic: "raven", dat: "ma dong", w: 4, the: "thu", hoi: 3, mo: ["Quạ đậu kín một cành khô, con nào cũng nhìn về cùng một phía. Phía ấy là phía ngươi."], viec: [
      { t: "Ném cho chúng ít lương khô", m: 0, g: "Quạ nhớ dai", k: [[5, "Quạ ăn xong, con già nhất đặt trước chân ngươi một cái cúc áo. Lễ thượng vãng lai.", "van+1 lt+8", { f: "quabao" }]], lan: 1 },
      { t: "Đi về phía chúng vừa bay tới", m: 0.5, g: "Quạ chỉ tới từ một chỗ", k: [[4, "Một bãi đánh nhau. Người thắng đã đi, người thua không đi đâu nữa.", "lt+60 ll+3", { lo: 1 }], [2, "Người thắng chưa đi.", "", { d: ["Kẻ sống sót cuối cùng", "tuongquan", 1.1, "do:r1"] }]], lan: 1 },
    ] },
    chuong: { ten: "Chuông đồng", ic: "ringing-bell", dat: "nui tuyet", w: 3, the: "tho", mo: ["Chuông treo trên cành thông, không có chùa nào gần đây. Dùi chuông buộc chặt bằng dây, như sợ ai gõ."], viec: [
      { t: "Gõ một tiếng", m: 0, g: "Có người đã buộc dùi lại", k: [[4, "Tiếng chuông đi qua ba ngọn núi rồi quay về. Trong lúc nó đi, đầu ngươi trống không, rất dễ chịu.", "xp+14"], [2, "Tiếng chuông gọi tới một thứ không nên gọi.", "", { d: ["Sơn quỷ nghe chuông", "q_vuon", 1.15, "nl:hon+2 nl:cot+2"] }], [1, "Từ trong núi có tiếng chuông khác đáp lại.", "xp+20", { lo: 2, qui: 1 }]], lan: 1 },
    ] },
    sach: { ten: "Quyển sách giữa đường", ic: "open-book", dat: "dong rung sa", w: 2, the: "", mo: ["Quyển sách mở sẵn, gió lật từng trang, trang nào cũng trắng. Tới khi ngươi cúi xuống."], viec: [
      { t: "Nhặt lên đọc", m: 0.3, g: "Trang trắng, trừ khi có người nhìn", k: [[4, "Sách chép lại đúng một ngày của ngươi, hôm qua, không thiếu chi tiết nào. Cả đoạn ngươi vấp chân.", "ll+4", { het: 1 }], [3, "Là một bộ công pháp, viết bằng nét chữ rất vội.", "sach:r", { het: 1 }], [1, "Trang cuối viết trước ngày mai của ngươi.", "van+2 xp+20", { qui: 1, het: 1, f: "canhbao" }]] },
      { t: "Viết vào đó một dòng", m: 0, g: "Có bút kẹp sẵn", k: [[5, "Chữ vừa khô thì biến mất. Sách gập lại, nghe như đang nhai.", "van+1", { het: 1 }]] },
    ] },
    guong: { ten: "Gương đồng cũ", ic: "mirror-mirror", dat: "ma sa", w: 2, the: "", mo: ["Gương dựng giữa đồng trống. Trong gương, trời đang mưa."], viec: [
      { t: "Soi", m: 0, g: "Trong ấy trời mưa", k: [[3, "Người trong gương giống hệt ngươi, chỉ khác là đang mỉm cười.", "ll+3"], [3, "Người trong gương bước ra trước.", "", { d: ["Bóng trong gương", null, 1, "atk+2 hp+2"], het: 1 }], [2, "Trong gương ngươi thấy một người đang tới gần từ phía sau. Quay lại thì không có ai. Chưa có ai.", "van+1", { f: "canhbao" }]], lan: 1 },
      { t: "Đập vỡ", m: 0, g: "Bảy năm xui, người ta nói thế", k: [[4, "Vỡ. Trời ở phía ngươi bắt đầu mưa.", "van-1 nl:tinh+2", { het: 1 }]] },
    ] },
  };

  /* việc chung theo chất liệu */
  const THE = {
    go: [
      { id: "chat", t: "Chặt lấy gỗ", m: 0.5, g: "Bán được, hơi tiếc", k: [[5, "Gỗ tốt, thớ thẳng. Ngươi đếm vòng: già hơn ngươi nhiều.", "lt+28", { het: 1, n: "thien-1" }], [2, "Nhát thứ ba, cây rên một tiếng. Ngươi bổ thêm nhát thứ tư, và ước gì mình đừng làm thế.", "van-2 lt+30", { het: 1, n: "thien-2" }], [1, "Trong thân cây có một khoang rỗng, và người giấu đồ trong ấy chưa từng quay lại.", "do:r", { het: 1 }]] },
      { id: "dot", t: "Châm lửa đốt", m: 0.1, g: "Không vì lý do gì cả", k: [[4, "Lửa cháy hết một đêm. Sáng ra chỉ còn tro, và ngươi, không rõ mình được gì.", "acdanh+1", { het: 1, n: "thien-2" }], [2, "Lửa lan sang đồng cỏ. Có người từ làng chạy ra, mang theo xô và gậy. Gậy là cho ngươi.", "acdanh+5 mau-10", { het: 1, n: "thien-3" }], [1, "Trong đống tro còn lại một thứ lửa không đốt được.", "nl:tinh+3", { het: 1 }]] },
    ],
    song: [],
    da: [
      { id: "lat", t: "Lật lên xem bên dưới", m: 0.2, g: "Ai mà chẳng tò mò", k: [[5, "Giun. Rất nhiều giun. Chúng cũng ngạc nhiên như ngươi.", "ll+1"], [3, "Một túi vải mục, trong có vài viên linh thạch.", "lt+30"], [2, "Rắn.", "mau-14"], [1, "Một thẻ ngọc, ghi lại vài câu khẩu quyết của người vô danh.", "xp+22", { qui: 1 }]], lan: 1 },
      { id: "dam", t: "Đấm cho vỡ", m: 0.5, g: "Luyện tay", k: [[4, "Đá nứt. Tay cũng nứt. Hoà.", "hp+1 mau-15"], [3, "Vỡ đôi. Người đi đường vỗ tay, rồi hỏi đấm như thế để làm gì.", "atk+1", { het: 1 }], [2, "Không suy suyển. Ngươi giấu tay ra sau lưng.", "mau-20 ll+2"]], lan: 2 },
    ],
    nuoc: [
      { id: "uong", t: "Uống một ngụm", m: 0, g: "Trông sạch", k: [[5, "Mát tới tận gót chân.", "hoi+25"], [2, "Bụng sôi sùng sục cả đêm.", "mau-12"], [1, "Nước ngọt lạ. Uống xong, ngươi nghe rõ từng nhịp tim mình.", "xp+16 hoi+40", { qui: 1 }]], lan: 1 },
      { id: "cau", t: "Ngồi câu", m: 1, g: "Một tháng, một cần trúc", k: [[4, "Cá cắn câu lúc ngươi đang nghĩ chuyện khác. Hoá ra bí quyết là thế.", "hoi+30 ll+3"], [3, "Không có cá. Nhưng trong lúc chờ, ngươi nghĩ thông một câu khẩu quyết.", "xp+16"], [2, "Kéo lên một chiếc giày. Nửa tháng sau, chiếc còn lại.", "ll+4"], [1, "Kéo lên một cái hộp sắt gỉ. Bên trong khô ráo.", "do:r", { qui: 1 }]], lan: 2 },
      { id: "lan", t: "Lặn xuống", m: 0.2, g: "Không thấy đáy", k: [[4, "Dưới đáy có mấy đồng tiền, và lời ước của mấy người.", "lt+22"], [2, "Rong quấn chân. Lúc thoát được, ngươi đã uống no.", "mau-26"], [1, "Có một cánh cửa đá dưới đáy. Đóng. Ngươi gõ, có tiếng gõ lại.", "ll+8 xp+14", { qui: 1, lo: 1 }]], lan: 1 },
    ],
    dat: [
      { id: "dao", t: "Đào quanh đây", m: 0.5, g: "Nửa tháng cuốc đất", k: [[5, "Đào được một cái hố. Rất sâu. Rất đẹp. Rất trống.", "ll+2"], [3, "Mấy củ sâm dại, mập như ngón tay cái.", "nl:sam+2"], [2, "Một hũ sành, trong có tiền của ai đó để dành cho ngày cưới. Không ai cưới cả.", "lt+75 van-1"], [1, "Xẻng chạm vào thứ gì đó cứng, và ấm.", "do:r1", { qui: 1 }]], lan: 1 },
    ],
    thu: [
      { id: "choan", t: "Cho ăn", m: 0, g: "Chia nửa phần lương khô", k: [[5, "Nó ăn rất từ tốn, ăn xong nhìn ngươi, như ghi nhớ.", "van+1", { n: "thien+1" }]], lan: 1 },
      { id: "giet", t: "Giết lấy da thịt", m: 0.2, g: "Bán được", k: [[5, "Nhanh gọn. Lúc rửa tay, nước suối đỏ lâu hơn ngươi nghĩ.", "nl:cot+2 lt+20", { het: 1, n: "thien-3" }], [2, "Nó không phải thú thường.", "", { d: ["Linh thú nổi giận", "q_linh", 1.2, "nl:dan+3"], het: 1, n: "thien-3" }]] },
    ],
    nha: [
      { id: "ngu", t: "Ngủ nhờ một đêm", m: 0.05, g: "Có mái che là tốt rồi", k: [[5, "Ngủ một mạch tới trưa.", "hoi+40"], [2, "Nửa đêm có người vào, nằm xuống cạnh ngươi, thở dài, sáng ra đã đi mất. Để lại nửa cái bánh.", "hoi+30 van+1"], [1, "Nửa đêm nghe tiếng rì rầm bàn chuyện, vách mỏng, ngươi nghe được hết.", "ll+4", { lo: 1 }]], lan: 1 },
      { id: "luc", t: "Lục đồ", m: 0.1, g: "Không ai trông", k: [[5, "Ít đồ lặt vặt, vài viên linh thạch.", "lt+24", { n: "liem-2" }], [2, "Chủ nhà về. Hai bên nhìn nhau, bên nào cũng thấy bên kia có lỗi.", "acdanh+2", { d: ["Chủ nhà", "caibang", 0.95, "lt+30"], n: "liem-2" }]], lan: 1 },
    ],
    tho: [
      { id: "cung", t: "Thắp một nén hương", m: 0, g: "Tâm thành là được", c: "lt5", k: [[5, "Khói đi thẳng một đường, tới ngang mày thì rẽ về phía ngươi.", "lt-5 van+1"], [3, "Hương tắt ba lần. Lần thứ tư mới cháy.", "lt-5"]], lan: 1 },
      { id: "trom", t: "Lấy đồ cúng", m: 0, g: "Thần tiên không ăn", k: [[4, "Bánh hơi cứng, nhưng vẫn là bánh.", "hoi+20 van-1", { n: "liem-3" }], [2, "Bánh vừa đưa lên miệng thì có tiếng hắng giọng. Quanh đó không có ai.", "van-2", { n: "liem-2" }]], lan: 1 },
    ],
    xac: [
      { id: "chon", t: "Chôn cất tử tế", m: 0.5, g: "Đào sâu một chút", k: [[4, "Đắp xong, ngươi cắm một cành cây thay bia. Gió thổi, cành cây gật gật.", "van+2 danhvong+1", { het: 1, n: "thien+4" }], [2, "Đêm ấy có người về trong mơ, chỉ cho ngươi một chỗ.", "van+1", { het: 1, n: "thien+4", lo: 1 }], [1, "Người chết nắm tay ngươi. Rất nhẹ, như cảm ơn, rồi để lại trong lòng bàn tay ngươi nửa đời tu vi.", "xp+60", { het: 1, qui: 1, n: "thien+4" }]] },
      { id: "lucxac", t: "Lục bọc hành lý", m: 0.1, g: "Người ta không cần nữa", k: [[4, "Mấy viên linh thạch, một lá thư chưa gửi.", "lt+45", { het: 1, n: "liem-2" }], [2, "Trong bọc có bẫy. Người này chết vì nó, và chưa phải người cuối.", "mau-35 lt+30", { het: 1 }], [2, "Một quyển công pháp, trang nào cũng ghi chú rất chăm.", "sach:r", { het: 1 }]] },
      { id: "vichet", t: "Xem vì sao người này chết", m: 0.1, g: "Biết để mà tránh", k: [[4, "Một vết thương duy nhất, từ sau lưng. Người này chết vì tin nhầm người đi cùng.", "ll+5", { f: "canhbao" }], [3, "Chết đói, cách làng gần nhất nửa ngày đường. Ông ta đi nhầm hướng.", "ll+3", { lo: 1 }], [2, "Chết già. Ngồi thiền tới hết thọ nguyên, mặt vẫn còn hy vọng.", "ll+6", { f: "ngo" }]], lan: 1 },
    ],
  };
  root.TKVAT = { O, THE };
  if (typeof module !== "undefined") module.exports = root.TKVAT;
})(typeof window !== "undefined" ? window : globalThis);
