/* Thiên Khuyết: bàn tay vàng "Đi ngược cầu". Trọng sinh về đúng kiếp vừa sống.
   Các hồi không viết sẵn: dựng từ nhật ký thật của kiếp ấy (L.nd.su), gặp lại đúng người, đúng tên.
   {P} người trong hồi ấy, {H} hắn hay nàng, {C} đứa con, {Q} tên kiếp trước, {B} bạn đầu đời, {T} tên ngươi. */
(function (root) {
  "use strict";
  const KB = root.TKKB || require("./bantay.js");
  const H = {}, L = () => { const G = root.TKG, s = G && G.state(); return s && s.L; };
  const thay = (s, o) => String(s).split("{P}").join(o.ten || "người ấy").split("{H}").join(o.gt === "f" ? "nàng" : "hắn").split("{C}").join(o.con || "đứa bé").split("{Q}").join((L() && L().nd && L().nd.ten) || "ngươi");

  /* mỗi loại chuyện cũ là một hồi. Điểm âm: ra tay trước. Điểm dương: cho người ta cơ hội */
  H.HOI = {
    con: { t: "Kẻ sẽ giết con ngươi", o: ["thon", "tran", "duoc", "que"], x: "{C} còn chưa sinh ra. Kẻ sẽ giết nó thì đã có mặt trên đời rồi.\n\n{P} đang trồng khoai ở rìa làng, tay chai, áo vá, chưa từng cầm kiếm. {H} thấy ngươi đứng nhìn, bèn đào lên một củ to nhất, chìa ra. \"Đường xa hả? Ăn đi.\"", l: [
      ["Giết hắn ngay ở luống khoai", "Đứa bé sẽ sống. Tu vi", "Rất nhanh. {P} còn chưa kịp thôi cười. Củ khoai lăn tới chân ngươi, vẫn còn đất ẩm. Ngươi đứng đó tới lúc trời tối, cố nhớ mặt {C}, và nhớ ra được.", "xp+70 acdanh+9", -4],
      ["Ăn củ khoai, rồi dắt hắn tới một võ quán tử tế", "Hắn cần một người thầy khác", "Khoai sượng. Ngươi ăn hết. Mấy năm sau có người kể trong thành có vị giáo đầu họ như thế, dạy trẻ con đứng tấn, ai đánh trẻ con là {H} không để yên.", "van+4 danhvong+5", 4],
      ["Đốt ruộng, đuổi hắn đi thật xa", "Xa tới mức không gặp lại", "{P} đứng nhìn ruộng cháy, không chửi, chỉ hỏi vì sao. Ngươi không trả lời được. {H} vác cuốc đi về hướng bắc, mỗi lúc một nhỏ dần.", "xp+40", -1]] },
    phan: { t: "Người sẽ đâm sau lưng", o: ["quan", "tran", "thanh"], x: "{P} kéo ghế ngồi xuống bàn ngươi, tự rót rượu, tự xưng tên. Kiếp trước câu chào cũng đúng từng chữ như thế.\n\nNgươi còn nhớ mũi kiếm của {H} đi vào từ chỗ nào, lạnh ra sao. Bây giờ {H} đang cười, và trong mắt chưa có gì cả.", l: [
      ["Đứng dậy, đổi sang bàn khác", "Không quen thì không phản", "{P} nhìn cái ghế trống, nhún vai, uống nốt chén rượu một mình. Bóng lưng ấy ngươi thuộc. Có điều chưa bao giờ ngươi là người bỏ đi trước.", "xp+50", -1],
      ["Hỏi {H} đang cần tiền làm gì", "Kiếp trước ngươi không hỏi câu này. Tốn linh thạch", "Im rất lâu. \"Mẹ ta ốm.\" Vậy ra là thế. Kiếp trước {H} cũng từng úp mở một lần, lúc ấy ngươi đang vội. Ngươi đẩy túi tiền qua bàn, không cần giấy vay.", "lt-120 van+4", 4],
      ["Rót lại cho {H} một chén, có pha thêm", "Không ai biết, trừ ngươi", "{P} khen rượu ngon. Đi được nửa con phố thì ngã. Người ta bảo trúng gió. Đêm ấy ngươi ngồi quay lưng vào tường, lần đầu tiên thấy yên tâm, và lần đầu tiên thấy lạnh.", "atk+5 acdanh+8", -5]] },
    lu: { t: "Người đi trước ngươi", o: ["thanh", "chua", "duoc", "kinh"], x: "Mưa. Dưới mái hiên chỉ còn đủ chỗ cho hai người, và người đang đứng sẵn ở đó là {P}.\n\nKiếp trước {H} mất trước ngươi. Ngươi đắp mộ, rồi sống nốt phần đời còn lại, dài hơn cả phần có {H}. Bây giờ {P} nép sang một bên, chừa cho ngươi nửa mái hiên. \"Vào đi, ướt hết rồi.\"", l: [
      ["Bước vào", "Dù biết sẽ mất thêm lần nữa", "Mưa nửa canh giờ thì tạnh. Hai người đứng thêm nửa canh giờ nữa. Lúc chia tay, {P} ngoái lại: \"Hình như ta gặp ngươi rồi.\" Ngươi đáp: chưa, nhưng sẽ.", "van+3 hp+4", 3],
      ["Cởi áo tơi đưa cho {H}, đi luôn trong mưa", "Không gặp thì không phải mất", "Ngươi đi dưới mưa rất lâu mới dám ngoảnh lại. Mái hiên trống. Từ đó {P} sống khoẻ mạnh tới già ở một nơi ngươi cố ý không hỏi tên.", "xp+80", 1],
      ["Hỏi {H} có tin vào mệnh không, rồi nói thẳng ngày {H} chết", "Người biết trước thì tránh được", "{P} nghe hết, mặt trắng dần. Từ hôm ấy {H} đếm từng ngày, không ra khỏi cửa. {H} sống qua ngày đó thật. Nhưng ngươi không chắc như thế có gọi là sống.", "xp+80", -3]] },
    nocu: { t: "Cha của đứa trẻ ở chợ", o: ["nui", "quan", "sao", "tran"], x: "Người chặn đường ngươi hôm nay, kiếp trước chết dưới kiếm ngươi. Bảy năm sau con hắn tới, đứng giữa chợ, học thuộc mặt ngươi.\n\nHắn vẫn nói đúng câu cũ: \"Để túi lại, người đi.\" Tay cầm đao run. Ngày trước ngươi không để ý là nó run.", l: [
      ["Chém. Lần này tìm luôn đứa con", "Nhổ cỏ phải nhổ tận gốc", "Căn nhà cuối xóm sáng đèn, có tiếng trẻ con học bài. Ngươi đứng ngoài cửa tới lúc đèn tắt. Sáng ra, xóm ấy thiếu một căn nhà.", "xp+80 acdanh+14", -5],
      ["Đưa túi, dặn hắn mua bút cho con", "Mất ít linh thạch", "Hắn sững ra. \"Sao ngươi biết ta có con?\" Ngươi bảo đoán thôi. Mười năm sau trên bảng vàng có một cái tên. Ngươi đọc đi đọc lại, thấy rất ưng.", "lt-80 van+4", 4],
      ["Đánh cho hắn ngã, rồi bỏ đi", "Không giết, cũng không cho", "Hắn nằm đó chửi theo. Tiếng chửi khoẻ khoắn, còn sống lâu.", "xp+50", 0]] },
    doatxa: { t: "Ông lão xin đi nhờ", o: ["nui", "co", "quan", "sao"], x: "Ông lão gầy như que củi lại đứng ở đúng khúc đường ấy, lại xin đi nhờ, lại thở khò khè. Kiếp trước, ba tháng sau ngươi tỉnh dậy trong một gia đình lạ, và họ gọi ngươi bằng cái tên của ông ta.\n\n\"Xương cốt tốt,\" ông ta nói. \"Còn trẻ.\"", l: [
      ["\"Ông tìm nhà mới à? Nhà này có người ở rồi.\"", "Cho ông ta biết ngươi biết", "Ông lão nhìn ngươi, ngừng thở khò khè. Rồi cười khan, lần đầu không giả vờ. \"Ngươi từ bên kia cầu về.\" Ông ta cúi chào như chào người ngang hàng, và đi lối khác.", "xp+70 atk+3", 2],
      ["Nhóm lửa trước, mời ông ta ngồi", "Thiêu một tàn hồn không cần lửa to", "Lửa bén rất nhanh, vì ông ta khô lắm rồi. Trong lửa có tiếng thở dài, nghe gần như nhẹ nhõm.", "xp+60 acdanh+3", -3],
      ["Cho ông ta một cái xác vừa chết ven đường", "Ai cũng cần một chỗ để ở", "Sáng hôm sau có một chàng trai lạ ngồi dậy, sờ mặt mình, khóc như mưa. Về sau trong vùng có một thầy lang chữa bệnh không lấy tiền, tính rất già trước tuổi.", "van+4 xp+20", 4]] },
    giamao: { t: "Kẻ sẽ đội tên ngươi", o: ["thanh", "cho", "quan"], x: "Kiếp trước ngươi mang tội mười bảy mạng người không phải mình giết. Kẻ làm việc ấy bây giờ mới là một anh kép hát, đang vẽ mặt sau tấm màn, vẽ rất khéo.\n\nHắn thấy ngươi trong gương, quay lại, ngắm một lúc. \"Mặt ngươi dễ vẽ thật.\"", l: [
      ["Rạch một đường lên mặt mình", "Có sẹo thì khó giả", "Máu chảy xuống cằm. Hắn đánh rơi cây bút. \"Ngươi điên à?\" Từ đó không ai nhầm được ngươi với người khác, kể cả ngươi.", "atk+3 xp+50", 1],
      ["Thuê hắn diễn chính cuộc đời ngươi, trả tiền hậu hĩnh", "Kép hát thì cần vai hay. Tốn linh thạch", "Vở ấy diễn ba năm liền, tối nào cũng kín chỗ. Hắn nổi tiếng nhờ cái mặt của ngươi, và vì thế giữ gìn nó hơn cả ngươi.", "lt-120 danhvong+10 van+2", 4],
      ["Bẻ gãy hai bàn tay hắn", "Không vẽ được nữa", "Hắn không hiểu vì sao. Không ai hiểu. Đoàn hát rời thành ngay trong đêm, bỏ lại tấm màn vẽ dở nửa gương mặt.", "xp+60 acdanh+8", -4]] },
    nui: { t: "Ngọn núi ấy sẽ đổ", o: ["nui", "thon", "sao", "linh"], x: "Còn bốn ngày nữa ngọn núi này đổ. Dưới chân núi có ba chục nóc nhà, khói bếp lên đều, y như ngươi nhớ.\n\nNgười đầu tiên ngươi gặp là bà cụ ôm con gà. Kiếp trước con gà ấy mổ ngươi một cái.", l: [
      ["Đi từng nhà, nói núi sắp đổ", "Người ta sẽ tưởng ngươi điên", "Ngày thứ tư, cả xóm ngồi trên quả đồi đối diện, vừa ăn cơm nắm vừa cười ngươi. Rồi núi đổ. Không ai cười nữa. Con gà mổ ngươi một cái.", "danhvong+12 van+3", 4],
      ["Giả làm quan, dán lệnh trưng thu cả xóm", "Người ta sợ quan hơn sợ núi", "Cả xóm vừa dọn đồ vừa chửi ngươi. Chửi tới tận lúc nghe tiếng núi gầm sau lưng.", "xp+60 danhvong+4", 2],
      ["Đợi núi nứt rồi vào lấy tinh kim", "Ngươi biết đúng chỗ nứt", "Đúng chỗ, đúng giờ. Đầy một túi. Lúc quay ra, dưới chân núi không còn khói bếp nào. Ngươi đã biết trước chuyện đó. Khác với kiếp trước ở chỗ ấy.", "nl:tinh+6 xp+40", -4]] },
    ban: { t: "Người bạn của kiếp trước", o: ["tran", "quan", "ben", "thon"], x: "{P} đang bị ba kẻ đòi nợ vây trong ngõ. Kiếp trước, phải mười năm nữa hai người mới quen nhau, trong một trận mưa, vì tranh nhau một cái ô.\n\nNgươi thuộc hết tính {H}: ghét hành, sợ rắn, thua cờ là lật bàn. Còn {P} thì nhìn ngươi như nhìn người dưng.", l: [
      ["Trả nợ thay, rồi mắng cho một trận", "Đúng kiểu hai người vẫn nói chuyện. Tốn linh thạch", "\"Ngươi là ai mà mắng ta?\" {P} gân cổ lên cãi. Cãi được nửa chừng thì bật cười, tự thấy lạ. Mười năm rút lại còn nửa canh giờ.", "lt-90 van+4", 3],
      ["Đánh đuổi ba kẻ kia, không nói gì, đi", "Để mười năm nữa gặp cho đúng", "Ngươi muốn giữ trận mưa ấy, giữ cả cái ô. Có những thứ biết trước rồi vẫn muốn nó tới đúng cách.", "xp+80", 2],
      ["Đi qua. Kiếp này không cần bạn", "Ai thân với ngươi cũng chết sớm", "Tiếng đấm đá sau lưng nhỏ dần. Ngươi đếm bước. Tới bước thứ một trăm mới nhận ra mình đang nắm chặt hai tay.", "atk+4", -3]] },
    que: { t: "Con đường từng đi", o: ["quan", "nui", "tran", "ben"], x: "Ngã ba này kiếp trước ngươi rẽ trái, vì bên trái có tiếng cười. Đi mãi tới chỗ chết.\n\nBây giờ ngươi đứng ở ngã ba ấy, trẻ hơn, biết nhiều hơn. Bên trái vẫn có tiếng cười. Bên phải là một con đường ngươi chưa biết gì về nó.", l: [
      ["Rẽ phải", "Lần đầu tiên từ lúc sống lại, ngươi không biết trước chuyện gì sắp xảy ra", "Đường vắng, hoa dại, một cây cầu gãy. Ngươi thấy tim mình đập, và hiểu ra đã bao lâu rồi nó không đập như thế.", "van+4 xp+30", 3],
      ["Rẽ trái, đi nhanh hơn kiếp trước", "Thuộc đường thì đi được xa", "Chỗ nào từng vấp thì tránh, kẻ nào từng lừa thì lừa lại trước. Ngươi đi hết ba tháng đường trong hai mươi ngày. Không ngắm được gì cả.", "xp+80", -2],
      ["Ngồi xuống, xem ai đang cười", "Kiếp trước ngươi chưa từng hỏi", "Là đám trẻ con thả diều. Ngươi đi theo tiếng cười ấy cả một đời, mà tới giờ mới biết nó là của ai.", "xp+25 van+2", 2]] },
  };

  /* ngày chết cũ quay lại, tuỳ kiếp trước chết vì gì */
  const NGAY = {
    nguoi: "Hôm nay là ngày ngươi chết.\n\nCũng con đường ấy, cũng cơn mưa ấy. {P} đứng đúng chỗ cũ, tay đặt trên chuôi kiếm, hơi nghiêng đầu nghe tiếng bước chân ngươi tới gần. {H} chưa biết gì hết. Chỉ có ngươi biết câu tiếp theo {H} sẽ nói là gì.",
    loi: "Hôm nay là ngày ngươi chết.\n\nMây kéo tới đúng canh giờ ấy, xoắn đúng chiều ấy. Kiếp trước ngươi đứng ở chỗ này, ngẩng lên, nghĩ rằng mình chịu được. Tia sét thứ nhất đang tìm chỗ rơi. Ngươi biết nó sẽ rơi xuống đâu.",
    tho: "Hôm nay là ngày ngươi chết.\n\nKiếp trước, đêm nay ngươi nằm nghe dầu trong đèn cạn dần, nghĩ xem còn việc gì chưa làm, rồi thôi. Bây giờ dầu cũng sắp cạn, ngươi vẫn ngồi thẳng lưng, tay vẫn ấm. Ngoài cửa có tiếng bước chân tới đón người. Nó tới đúng hẹn.",
    khac: "Hôm nay là ngày ngươi chết.\n\nMọi thứ đều đúng như trong trí nhớ: gió, mùi cỏ, con chó sủa đúng ba tiếng rồi thôi. Thứ đã giết ngươi đang tới, không vội. Nó quen đường.",
  };
  const DICH = { loi: "Đạo lôi mang số cũ", tho: "Kẻ tới đón người", khac: "Cái chết cũ" };

  let nho = null, nhoK = "";
  const dung = () => {
    const l = L(), nd = l && l.nd; if (!nd) return { hoi: [], r: 3, x: NGAY.khac, d: {} };
    const k = nd.uid + "|" + nd.su.length; if (nhoK === k && nho) return nho; nhoK = k;
    const so = Math.max(1, Math.min(3, nd.r || 1)), a = nd.su.slice(0, so); while (a.length < so) a.push({ k: a.some((x) => x.k === "que") ? "ban" : "que", ten: "người bạn cũ", gt: "m" });
    const hoi = a.map((s, i) => { const m = H.HOI[s.k] || H.HOI.que, o = s; return { r: [1, 2, 4][i], t: thay(m.t, o), o: m.o, x: thay(m.x, o).replace(/(^|[.!?]["”]?\s|\n)(hắn|nàng) /g, (z, p, q) => p + q[0].toUpperCase() + q.slice(1) + " "), l: m.l.map((y) => [thay(y[0], o), thay(y[1], o), thay(y[2], o).replace(/(^|[.!?]["”]?\s)(hắn|nàng) /g, (z, p, q) => p + q[0].toUpperCase() + q.slice(1) + " "), y[3], y[4]]) }; });
    const g = nd.ngay || { k: "khac" }; return (nho = { hoi, r: Math.max(hoi[hoi.length - 1].r + 1, Math.min(10, nd.r || 3)), x: thay(NGAY[g.k] || NGAY.khac, g).replace(/(\.\s)(hắn|nàng) /g, (z, p, q) => p + q[0].toUpperCase() + q.slice(1) + " "), d: g });
  };
  H.dung = dung;

  KB.nghichdong = {
    an: 1 /* không rút ngẫu nhiên: chỉ có khi đi ngược cầu */,
    ten: "Trọng sinh về kiếp trước", goi: "Đi ngược cầu", truc: ["Ra tay trước", "Cho cơ hội"],
    luat: "Đây là chính kiếp ngươi vừa sống, từ đầu. Vẫn những người ấy, họ chưa làm gì cả. Ngươi thì nhớ hết.",
    mo: { bg: "kb_nghichdong", x: "Hôm nay {B} sẽ vấp ở bậc thềm thứ ba, làm đổ nửa bát cháo, rồi chửi cái bậc thềm. Ngươi ngồi chờ.\n\n{B} vấp ở bậc thềm thứ ba. Đổ nửa bát cháo. Chửi cái bậc thềm.\n\nVậy là không phải mơ. Ngươi đã chết một lần rồi, và mọi người quanh đây thì chưa." },
    get hoi() { return dung().hoi; },
    cuoi: { get r() { return dung().r; }, t: "Ngày ấy", o: ["nui", "quan", "di", "sao", "mo"], get x() { return dung().x; }, l: [
      ["Ra tay. Lần này người nằm xuống không phải ta", "Thắng thì qua được ngày ấy", "qua", (v) => v <= 2, 1],
      ["Ngồi xuống giữa đường, đợi cho hết ngày", "Cần đã cho người ta cơ hội", "hoa", (v) => v >= 3],
      ["Đi ngược cầu lần nữa, tìm cho ra chỗ sai đầu tiên", "Cần đã ra tay trước quá nhiều", "vong", (v) => v <= -4]] },
    dich: () => { const d = dung().d; return { ten: d.k === "nguoi" ? d.ten : DICH[d.k] || DICH.khac, anh: d.k === "nguoi" ? d.anh : undefined, h: "loi" }; },
    ket: {
      qua: ["Qua được ngày ấy", "Trời sáng. Gà gáy. Ngươi ngồi bệt xuống, sờ ngực, sờ cổ, đếm lại tay chân. Đủ cả. Từ hôm nay trở đi ngươi không biết trước chuyện gì nữa. Mỗi buổi sáng đều là lần đầu. Ngươi khóc, rồi cười, rồi thấy đói.", "Kiếp sau vững dạ hơn, công kích và khí huyết nhỉnh lên"],
      hoa: ["Kẻ chưa từng giết ta", "Ngươi ngồi giữa đường, không rút kiếm. Có người đi tới, chậm lại, nhìn ngươi, rồi nhìn trời. \"Sắp mưa đấy, đạo hữu.\" Người ấy đưa cho ngươi cái nón rồi đi tiếp. Không có gì xảy ra cả. Kiếp trước chỉ vì một câu nói mà rút kiếm, kiếp này câu ấy không được nói ra. Ngươi đội nón về, vừa đi vừa thấy cổ họng nghẹn lại.", "Kiếp sau khí vận dày hơn"],
      vong: ["Người canh cầu", "Ngươi đi ngược cầu lần thứ hai, rồi lần thứ ba. Lần nào cũng tìm ra thêm một chỗ sai. Lần thứ bao nhiêu thì không nhớ nữa. Một hôm có người tới đầu cầu, ngươi quen tay đưa bát canh ra. Người ấy ngẩng lên, và nhìn ngươi bằng đúng đôi mắt của ngươi.", "Kiếp sau quen đường lắm, tu vi khởi đầu cao hơn"],
    },
  };
  H.thay = thay;
  root.TKND = H; if (typeof module !== "undefined") module.exports = H;
})(typeof window !== "undefined" ? window : globalThis);
