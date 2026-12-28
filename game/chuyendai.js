/* Thiên Khuyết: chuyện dài. Mỗi đại cảnh giới một chuyện nhiều hồi, dẫn đi qua các nơi có thật trên bản đồ.
   Lựa chọn hồi trước đổi hồi sau. Thua trận thì hồi ấy còn đó, quay lại lúc nào cũng được. */
(function (root) {
  "use strict";
  const G = root.TKG || require("./engine.js"), W = root.TKW || G.W, D = root.TKD || require("./data.js"), C = root.TKC || require("./chuyen.js"), Q = root.TKNQ || require("./nhanqua.js");
  const S = () => G.state(), L = () => S().L, T = () => W.T(), so = (x) => G.so(x), lv = () => G.lv();
  const rnd = () => G.rnd(), ri = G.ri, pick = G.pick, may = (p) => G.gm("luon") || rnd() * 100 < p;
  const H = {};
  const cd = () => L() && L().cd, noi = (id) => W.noiId(id) || { ten: "nơi ấy", k: "di" }, phe = (id) => W.pheId(id) || { ten: "một thế lực đã tàn", luc: 0, qh: 0 };
  const han = () => (L().gt === "f" ? "nàng" : "hắn");
  const db = (l, kho) => G.duBao({ lv: l, kho, h: "kim", ten: "" }), vua = (l, m) => { const lan = Math.min(3, (cd() && cd().lan) || 0), p = Math.min(0.92, (m >= 3 ? 0.86 : m >= 2 ? (L().r < 4 ? 0.8 : 0.7) : 0.5) + lan * 0.08); for (let k = 1.6; k > 0.3; k -= 0.05) if (G.coThang({ lv: l, kho: k, h: "kim", ten: "", tay: 1 }) >= p) return Math.round(k * 100) / 100; return 0.3; };
  const uoc = (l, m) => "Đánh: " + db(l, vua(l, m))[0].toLowerCase();
  /* kết quả một lựa chọn: chữ, phần thưởng, thêm gì */
  const R = (x, a, o) => Object.assign({ x, a: a || "" }, o);
  const nguoiThan = () => { const l = L(), t = T(); let p = l.lu.map((i) => W.ngId(i) || (G.nv(i) ? { ten: G.nv(i).ten, q: i } : null)).find((x) => x && !x.chet); if (!p) p = t.ng.filter((q) => !q.chet && !q.q && W.qh(q) >= 30).sort((a, b) => W.qh(b) - W.qh(a))[0]; return p || null; };

  /* ================= các chuyện ================= */
  const A = (H.A = {});

  A.giay = {
    r: [1, 1], ten: "Kẻ mang cùng tên", mo: "Có người ở nơi ngươi chưa từng đặt chân tới, vừa nhìn thấy ngươi đã bỏ chạy. Chạy được mấy bước thì quay lại, quỳ xuống, dập đầu cảm ơn, rồi chạy tiếp.",
    hoi: [
      {
        t: "Tờ truy nã có mặt ngươi", o: ["tran", "thanh"],
        x: (d, n) => "Cổng " + n.ten + " dán một tờ truy nã còn ướt hồ. Tên ngươi, mặt ngươi, cả nốt ruồi sau tai cũng vẽ đúng. Tội trạng: ăn quỵt mười hai quán, làm sập một cây cầu, cứu một đứa bé khỏi đám cháy rồi bỏ đi không nhận thưởng. Ngươi chưa từng tới đây.",
        l: [
          ["Trả tiền cho mấy quán bị quỵt, rồi hỏi chuyện", "Tốn chút linh thạch", () => R('Chủ quán đếm tiền, nhìn ngươi, nhìn tờ giấy. "Hôm đó ngài ăn tám bát. Tới bát thứ chín thì khóc, bảo chưa bao giờ được ăn no." Lão chỉ về phía ngôi thôn bên kia đồi.', "lt-20 danhvong+2")],
          ["Bóc tờ giấy, xem vết bùn dính trên mép", "Lần theo dấu", () => R("Bùn đỏ, lẫn tro rơm. Quanh đây chỉ một thôn có đất ấy.", "xp+20")],
          ["Tự ra nha môn đầu thú, xem ai tới nhận", "Có gan thì thử", () => R('Nha dịch sợ tới mức mời ngươi ngồi, rót trà bằng hai tay. "Ngài... ngài vừa bị bắt hôm qua rồi ạ. Nửa đêm ngài đi xuyên tường ra mất."', "danhvong+4")],
        ],
      },
      {
        t: "Ân nhân của cả thôn", o: ["thon"],
        x: (d, n) => "Cả " + n.ten + ' chạy ùa ra. Một bà lão nắm tay ngươi không buông: "Ân nhân về rồi!" Đứa bé từng được cứu khỏi đám cháy ngó ngươi một lúc, rồi lùi ra sau lưng mẹ. "Không phải chú ấy. Chú ấy không có bóng."',
        l: [
          ["Nhận đại, ngồi xuống ăn bữa cơm", "Máu hồi, trọng chữ tín giảm", () => R("Cơm ngon, canh nóng. Bà lão gói thêm cho ngươi hai cái bánh nếp. Đứa bé ngồi nhìn ngươi ăn từ đầu tới cuối, không nói gì. Chưa bao giờ ngươi nuốt miếng nào khó như thế.", "hoi+100 lt+30", { tc: { tin: -8 }, d: { nhan: 1 } })],
          ['"Ta không phải người ấy."', "Danh vọng, trọng chữ tín", () => R('Bà lão im lặng hồi lâu, rồi vẫn xới cơm cho ngươi. "Vậy cậu ấy là ai? Cậu ấy bảo cậu ấy tên như thế mà."', "danhvong+4", { tc: { tin: 8 } })],
          ["Ngồi xổm xuống, hỏi riêng đứa bé", "Trẻ con nhớ kỹ hơn người lớn", () => R('Đứa bé lấy que vẽ một hình người, rồi xoá mất hai bàn chân. "Chú ấy bảo chú ấy làm bằng giấy. Chú ấy sợ mưa."', "van+2", { d: { giay: 1 }, ch: [["Biết nó sợ nước", 1]], anh: "tre_be", ten: "Đứa bé trong thôn" })],
        ],
      },
      {
        t: "Căn phòng giống hệt", o: ["di", "mo", "an"], bg: "co",
        x: (d, n) => "Dưới " + n.ten + ", sau một vách đá giả, có một gian phòng. Cái giường ngươi nằm hồi năm tuổi. Con ngựa gỗ gãy một chân. Trên tường dán kín những mảnh giấy ghi thói quen của ngươi: cầm đũa tay nào, nói dối thì nhìn đi đâu. Giữa phòng dựng một khung tre, trên khung còn vương vài sợi tóc. Tóc của ngươi.",
        l: [
          ["Đốt sạch gian phòng", "Tu vi", () => R("Lửa bén nhanh như thể giấy đã đợi được cháy từ lâu. Trong tiếng lách tách, có ai đó kêu lên một tiếng, ở rất xa.", "xp+40", { d: { dot: 1 } })],
          ["Đọc hết những mảnh giấy", "Mất một buổi", () => R('Mảnh cuối cùng nét chữ khác hẳn, run run: "Hôm nay ta tự chọn ăn bánh nếp. Người ấy không thích bánh nếp. Vậy là ta thích."', "van+1 xp+15", { d: { doc: 1 }, ch: [["Hiểu nó thêm một chút", 1]] })],
          ["Gom lại từng sợi tóc của mình", "Cắt mối dây", () => R("Bảy sợi, ngươi đếm đủ bảy sợi. Trên khung tre khắc một dòng nhỏ: thế thân chịu kiếp, giao trước rằm. Kẻ nào đó định cho nó ăn sét thay một người khác, bằng mạng của ngươi.", "van+2", { d: { toc: 1 }, ch: [["Kẻ gấp giấy yếu đi", 1]] })],
        ],
      },
      {
        t: "Người ngồi ném đá bên suối", o: ["linh", "duoc", "ben", "nui"],
        x: (d) => 'Nó ngồi bên bờ nước, lưng quay về phía ngươi, tập ném đá cho nảy ba lần, đúng kiểu ngươi vẫn ném. "Ta biết thể nào ngươi cũng tới. Nếu là ta thì ta cũng tới." Nó có mặt ngươi, giọng ngươi, chỉ không có bóng. "Hắn làm ra ta để ăn sét thay người ta. Ta mới sống được bảy tháng."' + (d.doc ? ' Bên cạnh nó còn nửa cái bánh nếp bọc lá, để dành.' : ""),
        l: [
          ["Đặt cho nó một cái tên khác", "Nó sẽ sống như một người khác", (d) => { const l = L(), ho = l.ten.split(" ")[0], ten = ho + " Vô Ảnh"; const n = W.noiDay(); const p = W.taoNg({ o: (n || T().noi[0]).id, tam: "nghia", lv: Math.max(0, lv() - 1), gt: l.gt, anh: l.anh }); p.ten = ten; p.qh = 70; p.tu = Math.round(l.tuoi); p.gapT = 0; d.ban = p.id; return R('Ngươi nghĩ một lúc rồi nói: "' + ten + '." Nó đọc đi đọc lại, như nhai một thứ gì ngon. "Vậy từ giờ ngươi là ngươi, ta là ta." Dưới chân nó, một vệt bóng rất nhạt bắt đầu hiện ra.', "van+3", { tc: { thien: 12 }, d: { ket: "ban" }, ch: [[ten + " thành bằng hữu", 1]], ai: "ng:" + p.id }); }],
          ["Nuốt nó, lấy lại phần của mình", "Công kích, khí huyết vĩnh viễn. Tà đạo", () => R("Giấy tan trên lưỡi, mặn như nước mắt. Công lực dâng lên từng đợt. Đêm ấy ngươi thèm bánh nếp tới không ngủ được. Ngươi vốn không thích bánh nếp.", "atk+6 hp+6 acdanh+6", { tc: { thien: -16 }, d: { ket: "nuot" } })],
          ['Rút kiếm. "Trên đời chỉ cần một ngươi."', () => uoc(lv(), 2), (d) => ({ danh: { ten: L().ten + " bằng giấy", ta: 1, lv: lv(), h: "phong", loai: "nguoi" }, m: 2, thang: () => R('Nó xẹp xuống, thành một tờ giấy vàng gấp làm tư. Mở ra, bên trong có một dòng chữ: "Còn nửa cái bánh, để ở gốc cây."', "do:r1 xp+40", { d: { ket: "giet" }, tc: { thien: -6 } }) })],
        ],
      },
      {
        t: "Kẻ gấp giấy", o: ["ma", "sao", "mo", "di"], bg: "mo",
        x: (d, n) => "Giữa " + n.ten + ', một lão già ngồi giữa hàng trăm người giấy đang phơi. Lão ngẩng lên, không lấy làm lạ. "Thế thân của ngươi hỏng rồi à? Không sao, ' + (d.toc ? "tóc thì ta xin lại được." : 'ta còn giữ một ít tóc.') + '" Trên bàn lão có một danh sách những kẻ sắp độ kiếp, cạnh mỗi cái tên ghi một cái giá.',
        ten: "Chỉ Trát Lão Nhân", anh: "lm135",
        l: [
          ["Dẹp sạch chỗ này", (d) => uoc(lv() + 2, d.giay || d.toc ? 3 : 2), (d) => ({ danh: { ten: "Chỉ Trát Lão Nhân", anh: "lm135", lv: lv() + 2, h: "ma", loai: "nguoi" }, m: d.giay || d.toc ? 3 : 2, thang: () => R("Hàng trăm người giấy cùng đứng dậy, rồi cùng ngồi xuống. Không còn ai sai khiến chúng nữa. Gió lùa vào, chúng bay ra cửa, như một đàn chim trắng." + (d.ket === "ban" ? " Có một bóng người đứng ngoài cửa, giơ tay đỡ từng tờ một." : ""), "do:r1 lt+300 danhvong+10 tp", { het: 1 }) })],
          ["Hắt nguyên một vò nước lên giàn phơi", "Không cần đánh", () => R("Giấy nhũn ra. Lão gào lên, lao vào cứu từng đứa, gọi mỗi đứa bằng một cái tên riêng. Ngươi đứng nhìn, chợt hiểu lão cũng chẳng phải ma đầu gì, chỉ là một người cô đơn đã quá lâu.", "danhvong+6 tp", { tc: { thien: 5 }, het: 1, anh: "lm135", ten: "Chỉ Trát Lão Nhân" }), (d) => d.giay],
          ["Mua lại cả danh sách, thả hết người giấy", "Tốn nhiều linh thạch", () => R('Lão đếm tiền rất lâu, đếm xong lại đẩy trả một nửa. "Đứa của ngươi, ta làm khéo nhất. Nó có hỏi ta: làm người thì phải làm những gì. Ta không trả lời được."', "lt-250 danhvong+12 van+4 tp", { tc: { liem: 10, thien: 8 }, het: 1, anh: "lm135", ten: "Chỉ Trát Lão Nhân" }), () => L().lt >= 250 * G.giaTri()],
        ],
      },
    ],
  };

  A.gieng = {
    r: [2, 2], ten: "Cái giếng cho điều ước", mo: "Trong quán trọ, người ta kháo nhau về một cái thôn giàu lên chỉ sau một năm. Người kể thì hào hứng. Người từ thôn ấy ra thì cúi mặt, trả tiền rồi đi.",
    hoi: [
      {
        t: "Dải lụa đỏ trên miệng giếng", o: ["thon", "tran"], nho: "g",
        x: (d, n) => n.ten + ' nhà nào cũng ngói mới, mà không ai cười. Giữa làng có một cái giếng khô, miệng giếng buộc kín lụa đỏ. Một ông bố ghé tai ngươi: "Xin gì được nấy. Nhưng nó lấy ở chỗ khác bù vào, mà nó không nói lấy ở đâu."',
        l: [
          ["Ước thử một điều nhỏ: ít linh thạch", "Linh thạch +150", () => R("Linh thạch rơi lộp bộp, từ dưới giếng rơi ngược lên. Ba ngày sau ngươi nghe chuyện một người bán đậu ở trấn bên mất sạch vốn. Không thiếu một viên nào.", "lt+150", { d: { uoc: 1 }, tc: { liem: -6 } })],
          ["Thả một hòn đá xuống, rồi đếm", "Tu vi", () => R("Ngươi đếm tới bảy trăm thì thôi. Không có tiếng chạm đáy. Chỉ có ai đó ở dưới đếm theo ngươi, chậm hơn một nhịp.", "xp+25", { d: { dem: 1 } })],
          ["Hỏi chuyện người duy nhất không treo lụa", "Một bà goá", () => R('"Con tôi mất năm lên chín. Ngày nào tôi cũng ra đây đứng, rồi lại về. Tôi sợ nó lấy con nhà khác bù cho tôi." Bà nói xong thì đi vo gạo, như vừa kể chuyện thời tiết.', "van+2", { d: { goa: 1 } })],
        ],
      },
      {
        t: "Dãy nhà của những người bị lấy mất", o: ["thanh", "tran", "kinh"],
        x: (d, n) => "Ở " + n.ten + " có cả một dãy nhà toàn người xui: kẻ mất giọng nói, kẻ quên tên mình, một cô đào hát không cười được nữa. Thầy lang chép vào sổ ngày từng người mất. Ngươi nhẩm lại, ngày nào cũng trùng với một dải lụa đỏ.",
        l: [
          ["Tìm người bán đậu, trả lại tiền", "Mất chỗ linh thạch đã ước", () => R("Người bán đậu cầm tiền, tay run run, múc cho ngươi một bát thật đầy. Ngươi ăn hết, dù bát ấy hơi mặn.", "lt-150 danhvong+5 van+3", { tc: { liem: 14 } }), (d) => d.uoc],
          ["Mượn cuốn sổ, chép lại một bản", "Lần về người đầu tiên", () => R('Dòng đầu tiên trong sổ đã bị gạch đi, soi lên đèn mới đọc được: "Sáu mươi năm trước. Một đứa bé ước có người chơi cùng."', "xp+25", { d: { so: 1 } })],
          ["Ở lại một đêm, độ chút linh khí cho họ", "Danh vọng", () => R("Không chữa được. Nhưng sáng ra cô đào hát kể rằng đêm qua cô mơ thấy mình cười, và nhớ được tiếng cười ấy nghe ra sao.", "danhvong+8", { tc: { thien: 8 } })],
        ],
      },
      {
        t: "Người đào giếng", o: ["an", "di", "mo", "chua"],
        x: (d, n) => "Kẻ đào cái giếng vẫn còn sống, ở " + n.ten + ', già tới mức râu chấm đất. "Ta có đào giếng đâu. Ta đào hầm cho con ta trốn giặc. Nó rơi xuống chỗ sâu hơn chỗ ta đào. Rồi có thứ gì ở dưới ấy nhận nuôi nó."',
        ten: "Lão đào giếng", anh: "lm132",
        l: [
          ["Hỏi tên đứa bé", "Tên thật có sức nặng", () => R('"A Viên." Nói xong lão khóc, như thể đã ngậm hai chữ ấy trong miệng suốt sáu mươi năm.', "van+2", { d: { ten: 1 }, ch: [["Biết tên đứa bé dưới giếng", 1]], anh: "lm132", ten: "Lão đào giếng" })],
          ["Xin lão một món đồ của nó", "Vật cũ gọi được người", () => R("Lão lục mãi, đưa ra một cái chong chóng tre, cánh đã mòn vẹt. Trời lặng gió mà nó vẫn khẽ quay.", "xp+20", { d: { chong: 1 }, ch: [["Chong chóng tre", 1]], anh: "lm132", ten: "Lão đào giếng" })],
          ["Mắng lão một trận", "Có người cần được mắng", () => R('Lão nghe hết, gật đầu. "Ta tự mắng mình sáu mươi năm rồi. Ngươi mắng còn nhẹ." Rồi lão kể cho ngươi nghe đứa bé tên là A Viên, thích thắng, và rất hay ăn gian.', "hoi+100", { d: { ten: 1, gian: 1 }, anh: "lm132", ten: "Lão đào giếng" })],
        ],
      },
      {
        t: "Xuống giếng", o: "g", bg: "mo",
        x: () => "Ngươi buộc dây vào thành giếng rồi tụt xuống. Không có đáy, chỉ có một khoảng tối, và một đứa bé ngồi giữa. Quanh nó xếp ngay ngắn những thứ người ta đánh mất: giọng nói, cái tên, tiếng cười, như một dãy đồ chơi. \"Ai cũng xin. Chẳng ai ở lại chơi.\"",
        ten: "Đứa bé dưới giếng", anh: "tre_be",
        l: [
          ['"A Viên."', "Gọi đúng tên nó", () => R('Đứa bé ngẩng phắt lên. "Có người còn nhớ hả?" Bóng tối quanh nó co lại, như một con thú bị gọi sai tên chủ.', "van+3", { d: { mem: 1 }, anh: "tre_be", ten: "A Viên" }), (d) => d.ten],
          ["Đưa cho nó cái chong chóng", "Vật cũ", () => R("Nó thổi một cái, cánh tre quay tít. Rồi nó thổi nữa, thổi mãi, tới lúc nước mắt rơi vào giữa cánh. Thứ gì đó ở dưới sâu thở dài, rút đi.", "van+3", { d: { mem: 1 }, anh: "tre_be", ten: "Đứa bé dưới giếng" }), (d) => d.chong],
          ["Ngồi xuống, chơi với nó một ván ô ăn quan", "Mất ba tháng", (d) => { W.qua(3, 1); return R("Ngươi thua bảy ván liền. " + (d.gian ? "Nó ăn gian cả bảy, ngươi thấy hết, ngươi im. " : "") + "Tới ván thứ tám thì nó nhường. Trên kia đã sang mùa khác.", "xp+40", { d: { mem: 1 }, anh: "tre_be", ten: "Đứa bé dưới giếng" }); }],
          ["Đánh thứ đang nuôi nó", () => uoc(lv() + 2, 2), () => ({ danh: { ten: "Thứ Dưới Đáy", anh: "q_quy", lv: lv() + 2, h: "ma", loai: "yeu" }, m: 2, thang: () => R("Bóng tối vỡ ra, chảy đi như nước. Đứa bé ngồi trơ trọi giữa khoảng sáng, tay che mắt. \"Chói quá.\"", "do:r1 xp+30", { d: { mem: 1, danh: 1 }, anh: "tre_be", ten: "Đứa bé dưới giếng" }) })],
        ],
      },
      {
        t: "Điều ước cuối cùng", o: "g", bg: "mo",
        x: () => 'Dưới đáy giếng, đứa bé đứng nhìn lên. "Ta trả hết cho họ cũng được. Nhưng ta chỉ còn làm nổi một điều ước nữa thôi. Ngươi ước đi. Ước xong là ta hết đồ chơi."',
        ten: "Đứa bé dưới giếng", anh: "tre_be",
        l: [
          ["Ước cho nó được về nhà", "Danh vọng, khí vận, một thiên phú", () => R("Sáng hôm sau, trước cửa nhà lão đào giếng có một đứa bé ngồi quay chong chóng. Lão mở cửa, đứng im rất lâu, sợ chớp mắt thì mất. Cái giếng bắt đầu có nước, nước ngọt.", "danhvong+15 van+5 tp", { tc: { thien: 16 }, het: 1, ghi: "Đưa đứa bé dưới giếng về nhà." })],
          ["Ước cho bà goá", "Danh vọng, một thiên phú", () => R("Bà goá không nói gì với ngươi. Bà bưng ra một mâm cơm, đặt thêm một đôi đũa nhỏ. Trong nhà có tiếng trẻ con hỏi: \"Mẹ ơi, ai thế?\"", "danhvong+12 van+3 tp", { tc: { thien: 14 }, het: 1, ghi: "Nhường điều ước cho một bà goá." }), (d) => d.goa],
          ["Ước cho mình mạnh hơn", "Công kích, khí huyết vĩnh viễn. Không ai biết lấy ở đâu", () => R("Ngươi không hỏi nó lấy ở đâu. Nó cũng không nói. Lúc leo lên, sợi dây nhẹ hơn lúc xuống, như thể ngươi vừa để lại thứ gì. Ngươi nghĩ mãi không ra là thứ gì.", "atk+7 hp+7 xp+60 acdanh+4", { tc: { liem: -16 }, het: 1, ghi: "Dùng điều ước cuối của cái giếng cho riêng mình." })],
          ["Không ước gì. Lấp giếng lại", "Pháp bảo", () => R("Ngươi xúc đất cả buổi. Tới xẻng cuối, dưới ấy vọng lên một câu, nghe như trẻ con đi ngủ: \"Mai chơi tiếp nhé.\" Ngươi đứng đó, mãi không bỏ xẻng xuống được.", "do:r1 danhvong+6", { tc: { tinh: -8 }, het: 1, ghi: "Lấp cái giếng cho điều ước." })],
        ],
      },
    ],
  };

  A.co = {
    r: [3, 3], ten: "Ván cờ của hai lão già", mo: "Đất rung ba lần trong một buổi sáng, mà không có động đất. Thầy phong thuỷ lắc đầu: lần nào rung xong cũng có một toà thành đổi chủ.",
    vao: (d) => { const t = T(), a = t.phe.filter((f) => f.id !== L().phe && f.luc > 25 && f.nha && W.noiId(f.nha) && !W.noiId(f.nha).mat && !(L().tong && W.noiId(f.nha).tk === L().tong)).sort((x, y) => y.luc - x.luc); if (a.length < 2) return false; d.fa = a[0].id; d.fb = (a.find((f) => f.id !== a[0].id && (f.thu === a[0].id || a[0].thu === f.id)) || a[1]).id; return true; },
    hoi: [
      {
        t: "Bàn cờ trên vách đá", o: ["an", "linh", "di", "cam"], nho: "g",
        x: (d, n) => "Trên " + n.ten + " có hai lão già đánh cờ. Mỗi lần một quân đặt xuống, đất dưới chân ngươi rung lên. Nhìn kỹ, quân nào cũng khắc tên: " + phe(d.fa).ten + ", " + phe(d.fb).ten + ". Lão áo xám vừa ăn một quân. Phía chân trời bốc lên một cột khói.",
        ten: "Hai lão đánh cờ", anh: "lm131",
        l: [
          ["Đứng xem hết ván, không nói một lời", "Tu vi", () => R('Ba ngày ba đêm. Lão áo trắng liếc ngươi: "Được, biết im." Rồi ném cho ngươi một quân cờ thừa, nặng như một ngọn đồi.', "xp+45", { d: { im: 1 }, anh: "lm131", ten: "Lão áo trắng" })],
          ["Thò tay nhấc một quân ra khỏi bàn", (d) => "Quân của " + phe(d.fb).ten, (d) => { const f = W.pheId(d.fb); if (f) { f.luc = Math.min(100, f.luc + 6); f.qh = Math.min(100, (f.qh || 0) + 15); } return R("Cả hai lão ngẩng lên cùng lúc. Lâu lắm rồi chưa có ai thò tay vào bàn của họ. \"Đứa này vui.\" Xa xa, " + phe(d.fb).ten + " vừa thoát một trận vây mà không hiểu vì sao.", "danhvong+4", { ch: [[phe(d.fb).ten + " +15", 1]], anh: "lm131", ten: "Hai lão đánh cờ" }); }],
          ["Lật bàn", "Chắc không lật nổi", () => R('Bàn không lật. Cổ tay ngươi thì suýt gãy. Lão áo xám cười tới sặc trà: "Ba trăm năm trước ta cũng làm thế với sư phụ ta."', "mau-30 danhvong+5 hp+3", { d: { lat: 1 }, anh: "lm135", ten: "Lão áo xám" })],
        ],
      },
      {
        t: "Quân cờ không biết mình là quân cờ", o: (d) => phe(d.fa).nha,
        x: (d, n) => n.ten + " đang mổ trâu tế cờ. Ngày mai họ đánh " + phe(d.fb).ten + ". Hỏi vì sao, người trẻ nói vì thù, người già nói quên rồi. Kẻ đứng đầu kéo ngươi ra một góc: \"Đêm qua ta mơ thấy một bàn tay thò xuống, nhấc ta lên.\"",
        l: [
          ["Kể cho họ nghe về bàn cờ", "Tin hay không tuỳ họ", (d) => (may(60) ? R("Cả sảnh im lặng. Rồi có người bật khóc, không vì sợ, mà vì hoá ra anh mình chết trong một nước cờ. Họ hoãn quân lại ba tháng.", "danhvong+8", { d: { tin: 1 }, tc: { tin: 8 } }) : R("Cả sảnh cười ầm. Một ông lão ngồi cuối bàn thì không cười. Ông đổ chén rượu của mình xuống đất.", "danhvong+2"))],
          ["Ở lại, đánh cùng họ một trận", "Kết thân", (d) => { const f = W.pheId(d.fa); if (f) f.qh = Math.min(100, (f.qh || 0) + 20); return R("Ngươi đứng ở hàng đầu. Tới khi tan trận, không ai nhớ ai đánh trước. Người ta gọi ngươi là huynh đệ, và nói thật lòng.", "xp+40 lt+150", { ch: [[phe(d.fa).ten + " +20", 1]] }); }],
          [(d) => "Chạy đi báo cho " + phe(d.fb).ten, "Bên này sẽ ghét ngươi", (d) => { const f = W.pheId(d.fa), g = W.pheId(d.fb); if (f) f.qh = Math.max(-100, (f.qh || 0) - 15); if (g) g.qh = Math.min(100, (g.qh || 0) + 20); return R("Ngươi chạy hai đêm. Bên kia nghe xong, khoá cổng thành, thắp đuốc. Sáng ra hai đạo quân đứng nhìn nhau qua một cánh đồng, chưa ai chịu đi trước.", "lt+200", { ch: [[phe(d.fb).ten + " +20", 1], [phe(d.fa).ten + " −15", 0]] }); }],
        ],
      },
      {
        t: "Bên kia bàn cờ", o: (d) => phe(d.fb).nha,
        x: (d, n) => "Ở " + n.ten + " người ta cũng mổ trâu, cũng có người mơ thấy bàn tay. Hai bên giống nhau tới mức ngươi phải nhìn cờ hiệu mới nhớ ra mình đang đứng ở đâu.",
        l: [
          ["Nửa đêm đi tráo cờ hiệu của hai bên", "Cơ hội 70%", () => (may(70) ? R("Sáng ra hai đạo quân gặp nhau giữa đồng, cùng một màu cờ. Không ai dám đánh trước. Đứng tới trưa thì đói, rủ nhau về.", "danhvong+8", { d: { hoa: 1 }, tc: { thien: 6 } }) : R("Ngươi bị lính gác tóm khi đang ôm bó cờ thứ mười hai. Họ hỏi ngươi bán bao nhiêu một lá.", "mau-20 lt+60"))],
          ["Thách tướng tiên phong đánh thay hai quân", () => uoc(lv() + 1, 2), () => ({ danh: { ten: "Tiên phong đại tướng", anh: "tuongquan", lv: lv() + 1, h: "kim", loai: "nguoi" }, m: 2, thang: () => R("Gã ngã ngồi xuống đất, nhìn thanh đao gãy, rồi quay lại quát cả vạn quân: \"Còn đứng đó làm gì? Về cấy lúa!\"", "danhvong+14 xp+30", { d: { hoa: 1 }, anh: "tuongquan", ten: "Tiên phong đại tướng" }) })],
          ["Mặc họ. Đi nhặt chiến lợi phẩm", "Linh thạch, pháp bảo, ác danh", () => R("Trận ấy đánh từ sáng tới tối. Ngươi đi sau cùng, túi nặng trĩu. Có một người lính còn sống nhìn ngươi. Ngươi cúi xuống, vuốt mắt cho người nằm cạnh.", "do:r1 lt+400 acdanh+6", { tc: { thien: -12, liem: -8 }, d: { mau: 1 } })],
        ],
      },
      {
        t: "Ngồi xuống bàn cờ", o: "g",
        x: () => 'Hai lão dịch ra, chừa một chỗ. "Ván này thiếu một tay. Ngươi cầm quân nào?"',
        ten: "Hai lão đánh cờ", anh: "lm131",
        l: [
          ['"Quân Dân."', "Không có quân ấy", () => R('"Làm gì có quân ấy." "Giờ thì có." Ngươi bẻ một mẩu đá, khắc một chữ, đặt xuống giữa bàn. Hai lão nhìn nó rất lâu. Lần đầu tiên trong ba trăm năm, lão áo xám không biết đi nước nào.', "danhvong+6 van+2", { d: { dan: 1 }, tc: { thien: 8 }, anh: "lm135", ten: "Lão áo xám" })],
          ['"Quân mang tên ta."', "Nó nằm sẵn trong hộp", () => R('Quân mang tên ngươi đã mòn cả cạnh. "Bọn ta dùng nó từ lúc ngươi mới sinh. Mười bảy lần suýt mất, lần nào cũng tự nó lăn trở lại bàn." Lão áo trắng đẩy nó về phía ngươi. "Cầm về đi."', "atk+4 xp+60", { d: { biet: 1 }, anh: "lm131", ten: "Lão áo trắng" })],
          ["Nhân lúc hai lão cãi nhau, giấu bớt một quân", "Cơ hội 50%", () => (may(50) ? R("Cãi nhau xong, hai lão đếm lại quân, đếm đi đếm lại ba lần. Không ai nghi ngươi. Quân cờ trong tay áo ngươi nóng lên, thành một món đồ khác.", "do:r1", { d: { im: 1 }, tc: { tin: -8 } }) : R('"Đặt xuống." Lão áo trắng không ngẩng đầu. Ngươi đặt xuống. Tay áo ngươi cháy mất một nửa.', "mau-25", { d: { im: 1 } }))],
        ],
      },
      {
        t: "Nước cờ cuối", o: "g",
        x: (d) => "Trời tối. Bàn cờ còn đúng một nước. Lão áo xám chống cằm: \"Đi bên này thì " + phe(d.fa).ten + " còn, " + phe(d.fb).ten + ' tàn. Đi bên kia thì ngược lại. Không đi thì hai nhà cứ thế đánh thêm trăm năm. Đi đi."',
        ten: "Hai lão đánh cờ", anh: "lm131",
        l: [
          ["Đẩy hai quân tướng lại ngồi cạnh nhau", "Hai nhà thôi thù. Một thiên phú", (d) => { const a = W.pheId(d.fa), b = W.pheId(d.fb), t = T(); if (a && a.thu === d.fb) a.thu = null; if (b && b.thu === d.fa) b.thu = null; if (t.dc && [t.dc.a, t.dc.b].includes(d.fa) && [t.dc.a, t.dc.b].includes(d.fb)) delete t.dc; [a, b].forEach((f) => { if (f) f.qh = Math.min(100, (f.qh || 0) + 15); }); return R('"Nước này không có trong sách." "Thì chép vào." Hai lão nhìn nhau, rồi lão áo trắng mở sách ra, chép thật. Dưới núi, hai đạo quân đang đi thì dừng, quay về.', "danhvong+22 van+4 tp", { tc: { thien: 10 }, het: 1, ghi: "Đi một nước cờ, hai nhà " + phe(d.fa).ten + " và " + phe(d.fb).ten + " thôi thù.", tin: phe(d.fa).ten + " và " + phe(d.fb).ten + " bãi binh, không ai rõ vì sao." }); }, (d) => d.hoa || d.dan || d.tin],
          [(d) => "Cho " + phe(d.fa).ten + " thắng", "Thế lực đổi hẳn, họ mang ơn ngươi", (d) => H.thang(d.fa, d.fb)],
          [(d) => "Cho " + phe(d.fb).ten + " thắng", "Thế lực đổi hẳn, họ mang ơn ngươi", (d) => H.thang(d.fb, d.fa)],
          ["Gấp bàn cờ lại, nhét vào túi, đi về", "Pháp bảo, danh vọng, một thiên phú", () => R('Hai lão ngồi nhìn chỗ trống trước mặt. "Giờ làm gì?" "Hay là... đi dạo?" Từ đó thiên hạ yên được ít lâu, và trên đường hay gặp hai ông già thích chỉ sai lối cho người ta.', "do:r1 danhvong+10 tp", { het: 1, ghi: "Lấy mất bàn cờ của hai lão già." }), (d) => d.im || d.lat],
        ],
      },
    ],
  };
  H.thang = (w, l) => { const a = W.pheId(w), b = W.pheId(l); if (a) { a.luc = Math.min(100, a.luc + 18); a.qh = Math.min(100, (a.qh || 0) + 35); } if (b) { b.luc = Math.max(5, b.luc - 35); b.qh = Math.max(-100, (b.qh || 0) - 30); } return R("Ngươi đặt quân xuống. Đất rung một cái thật dài. Đêm ấy " + phe(l).ten + " cháy đỏ một góc trời, còn " + phe(w).ten + " treo đèn kết hoa. Lão áo xám dọn quân, thở ra: \"Ngươi đánh giống bọn ta rồi đấy.\" Ngươi không chắc đó là lời khen.", "lt+500 do:r1 tp", { ch: [[phe(w).ten + " +35", 1], [phe(l).ten + " −30", 0]], tc: { thien: -8 }, het: 1, ghi: "Đi một nước cờ, " + phe(w).ten + " thắng, " + phe(l).ten + " tàn.", tin: phe(l).ten + " đại bại dưới tay " + phe(w).ten + " chỉ trong một đêm." }); };

  A.vach = {
    r: [4, 4], ten: "Tiếng gõ bên kia giới bích", mo: "Từ lúc vào Hoá Thần, đêm nào ngươi cũng nghe ba tiếng gõ. Không phải cửa nhà ngươi. Xa hơn thế, cao hơn thế.",
    hoi: [
      {
        t: "Ba tiếng gõ", o: ["cam", "di", "ma", "mo"], nho: "g", bg: "loi",
        x: (d, n) => "Giới bích ở " + n.ten + ' mỏng tới mức thấy cả bóng người phía sau, như nhìn qua giấy dán cửa. Cộc, cộc, cộc. "Dưới đó có ai không? Ta làm mối. Lên trên này mà không có người đón thì xuống mỏ hết, biết chưa?"',
        l: [
          ["Hỏi giá", "Đặt cọc một nửa", () => R('"Rẻ thôi. Trả trước một nửa, nửa kia lên tới nơi thì trả bằng ba trăm năm làm công." Hắn nói câu sau nhanh hơn câu trước rất nhiều.', "lt-150", { d: { gia: 1 } })],
          ["Gõ lại bốn tiếng", "Thử xem", () => R('Bên kia im bặt. Một lúc sau có tiếng thì thầm: "Bốn tiếng là ám hiệu người nhà. Ngươi là người nhà ai?" Ngươi không đáp. Hắn bắt đầu xin lỗi.', "danhvong+5", { d: { am: 1 } })],
          ["Áp tai vào vách, nghe cho kỹ", "Khí vận", () => R("Sau lưng gã làm mối có tiếng xích sắt, có tiếng ai đó đếm: ba trăm mười hai, ba trăm mười ba. Đếm người, giọng y như đếm trâu.", "van+2 xp+30", { d: { nghe: 1 } })],
        ],
      },
      {
        t: "Kẻ từng bay lên rồi rơi xuống", o: ["thanh", "kinh", "tran", "quan"],
        x: (d, n) => "Ở " + n.ten + " có một gã say suốt ngày ngồi vẽ bậc thang lên tường. Người ta kể gã từng phi thăng, ba năm sau rơi xuống giữa chợ, gãy cả hai chân, trên lưng có một dấu sắt nung.",
        ten: "Gã say vẽ bậc thang", anh: "lm133",
        l: [
          ["Mua rượu, ngồi xuống nghe", "Lời khuyên cho kiếp sau và kiếp này", () => R('"Trên đó, Hoá Thần là đứa bưng nước. Nhớ ba điều. Đừng nói tên thật. Đừng ký gì hết. Và nếu có ai chia cho ngươi nửa cái bánh, thì đi theo người đó."', "xp+40", { d: { khuyen: 1 }, anh: "lm133", ten: "Gã say vẽ bậc thang" })],
          ["Xin xem cái dấu trên lưng", "Chép lại nét khắc", () => R("Dấu nung không phải chữ, mà là một cái khoá. Ngươi chép lại từng nét. Gã say nhìn bản chép, tỉnh rượu hẳn: \"Ngươi vẽ ngược một nét. Vẽ ngược... thì nó mở ra.\"", "van+2", { d: { an: 1 }, ch: [["Biết cách mở nô ấn", 1]], anh: "lm133", ten: "Gã say vẽ bậc thang" })],
          ["Chữa hai cái chân cho gã", "Tốn thuốc, danh vọng", () => R("Mất nửa tháng. Ngày bỏ nạng, gã đi một vòng quanh chợ, rồi xoá sạch những bậc thang trên tường, chỉ chừa lại bậc thấp nhất.", "lt-100 danhvong+10", { d: { on: 1 }, tc: { thien: 12 }, anh: "lm133", ten: "Gã say vẽ bậc thang" })],
        ],
      },
      {
        t: "Thứ neo mình lại", o: ["linh", "duoc", "khoang", "chua"],
        x: () => "Sách cổ dặn: qua giới bích mà muốn còn nguyên là mình thì phải có một thứ neo lại. Người xưa neo bằng thân thể, bằng tên tuổi, hoặc bằng một người. Ngươi ngồi giữa linh khí, nghĩ rất lâu.",
        l: [
          ["Neo bằng thân thể", "Khí huyết +8% vĩnh viễn", () => R("Ngươi rèn xương trong linh tuyền bốn mươi chín ngày. Ngày cuối, đứng trên mặt nước mà nước không lún, vì nước cũng ngại.", "hp+8", { d: { neo: "than" } })],
          ["Neo bằng tên tuổi", "Danh vọng +25", () => R("Ngươi khắc tên mình lên vách đá cao nhất vùng. Sớm hôm sau, có người trèo lên khắc bên dưới: \"Đã đọc.\"", "danhvong+25", { d: { neo: "ten" } })],
          [() => { const p = nguoiThan(); return "Neo bằng một người: " + (p ? p.ten : "chưa có ai"); }, "Hảo cảm, khí vận", (d) => { const p = nguoiThan(); if (p.q) G.than(p.q, 20); else W.themQh(p, 25); d.neoAi = p.ten; return R(p.ten + ' nghe ngươi nói xong, không hỏi gì, chỉ tháo sợi dây buộc tóc đưa cho ngươi. "Vậy thì nhớ mà quay về trả."', "van+4", { d: { neo: "nguoi" }, tc: { tinh: 10 }, ai: p.q || "ng:" + p.id }); }, () => !!nguoiThan()],
        ],
      },
      {
        t: "Cánh tay thò qua vách", o: "g", bg: "loi",
        x: (d) => 'Đêm nay vách mỏng nhất. Một cánh tay thò hẳn qua, trên tay cầm sẵn một cái vòng sắt. "Ngoan, lên đây ăn cơm no."' + (d.gia ? ' Tay kia chìa tờ khế ước, chỗ ký tên đã điền sẵn tên ngươi.' : ""),
        l: [
          ["Đeo cái vòng vào chính tay hắn", "Dùng nét khắc vẽ ngược", () => R("Nét vẽ ngược sáng lên. Vòng sắt mở ra, rồi khép lại, vừa khít cổ tay chủ nó. Bên kia vách có người bật cười, rồi nhiều người, tiếng cười lẫn với tiếng xích.", "danhvong+12 xp+50", { d: { bat: 1 } }), (d) => d.an],
          ["Nắm lấy cánh tay ấy, kéo tuột xuống", () => uoc(lv() + 3, 2), () => ({ danh: { ten: "Lái Nô Linh Giới", anh: "coma", lv: lv() + 3, h: "ma", loai: "nguoi" }, m: 2, thang: () => R('Hắn nằm sấp trên đất, hít một hơi linh khí hạ giới rồi ho sặc sụa. "Loãng thế này... các ngươi sống kiểu gì?" "Sống quen rồi." Trong túi hắn có cả một chùm chìa khoá.', "do:r1 lt+400 xp+40", { d: { bat: 1, chia: 1 }, ch: [["Chùm chìa khoá của lái nô", 1]], anh: "coma", ten: "Lái Nô Linh Giới" }) })],
          ["Chém đứt cánh tay", "Công kích +4%, kết thù trên ấy", () => R("Cánh tay rơi xuống, vẫn nắm chặt cái vòng. Tiếng thét bên kia vách kéo dài rất lâu. Có kẻ sẽ nhớ mặt ngươi, dù chưa từng thấy mặt.", "atk+4 acdanh+3", { d: { thu: 1 } })],
        ],
      },
      {
        t: "Một câu gửi lên trên", o: "g", bg: "loi",
        x: () => "Giới bích sắp lành lại. Còn đúng một khe nhỏ bằng bàn tay. Ngươi kịp gửi lên đó một câu.",
        l: [
          ['"Ta sẽ lên. Dọn sẵn chỗ đi."', "Danh vọng, một thiên phú", () => R("Bên kia im phăng phắc. Rồi nghe tiếng ghế xô, tiếng ai đó chạy đi báo. Khe nứt khép lại, ngươi thấy mình đang cười.", "danhvong+18 tp", { tc: { ngao: 14 }, het: 1, d: { loi: "ngao" }, ghi: "Gửi lên Linh Giới một câu: dọn sẵn chỗ đi." })],
          ['"Có ai từ dưới này lên mà còn sống không?"', "Khí vận, một thiên phú", () => R("Rất lâu sau có một tiếng gõ đáp lại. Rồi hai. Rồi hàng trăm tiếng, loạn cả nhịp, như mưa rơi trên mái ngói cũ.", "van+6 danhvong+6 tp", { tc: { thien: 10 }, het: 1, d: { loi: "hoi" }, ghi: "Gõ hỏi thăm những người đã phi thăng. Có hàng trăm tiếng đáp." })],
          ["Không nói gì. Trét kín khe nứt lại", "Khí huyết, tu vi. Hạ giới yên thêm một đời", () => R("Ngươi trét bằng đất, bằng máu, bằng chút tu vi còn thừa. Từ đó về sau đêm nào cũng yên. Có điều thỉnh thoảng ngươi vẫn tỉnh giấc, chờ ba tiếng gõ.", "hp+5 xp+90 tp", { tc: { thien: 6 }, het: 1, d: { loi: "kin" }, ghi: "Trét kín khe nứt trên giới bích." })],
        ],
      },
    ],
  };

  A.moso9 = {
    r: [5, 7], ten: "Mỏ số chín", mo: "Vừa đứng vững ở Linh Giới đã có người dúi vào tay ngươi một cái cuốc. \"Mỏ số chín. Đi thẳng, thấy ai khóc thì rẽ trái.\"",
    hoi: [
      {
        t: "Phu mỏ hạ giới", o: ["khoang"], nho: "g",
        x: (d, n) => "Mỏ ở " + n.ten + " đánh số chứ không đặt tên. Phu mỏ toàn người phi thăng: một vị Hoá Thần đội nón rách, một vị Hoá Thần đẩy xe đất. " + (d.cu && d.cu.loi === "hoi" ? 'Có người thấy ngươi thì sững lại, gõ ba tiếng lên cán cuốc. Ngươi nhận ra nhịp ấy. ' : "") + 'Cai mỏ hất hàm: "Mới lên à? Giấy bảo lãnh đâu?"',
        ten: "Cai mỏ", anh: "lm134",
        l: [
          ["Khai một cái tên giả, vào làm phu", "Mất ba tháng, biết nhiều chuyện", (d) => { W.qua(3, 1); return R((d.cu && d.cu.khuyen ? "Ngươi nhớ lời gã say năm nào: đừng nói tên thật. " : "") + "Ba tháng cuốc đất. Tay chai, lưng mỏi, và thuộc tên tất cả mọi người. Tối nào cũng có người bẻ cho ngươi nửa cái bánh.", "hp+4 xp+40", { d: { phu: 1 } }); }],
          ["Tát cho một cái", () => uoc(lv() + 1, 3), () => ({ danh: { ten: "Cai mỏ", anh: "lm134", lv: lv() + 1, h: "tho", loai: "nguoi" }, m: 3, thang: () => R("Cai mỏ lăn ba vòng, đứng dậy, chỉnh lại mũ, đổi giọng: \"Dạ, mời đại nhân vào xem mỏ.\" Phu mỏ cúi đầu cuốc tiếp, nhưng vai người nào cũng rung.", "danhvong+8 lt+120", { d: { danh: 1 } }) })],
          ["Mở được vòng của họ, thử một người trước", "Dùng chìa khoá của lái nô", () => R("Chìa thứ bảy thì vừa. Vòng rơi xuống đất, tiếng keng rất nhỏ mà cả mỏ dừng cuốc. Ông lão xoa cổ tay, xoa mãi, như xoa một thứ của ai khác.", "danhvong+10 van+3", { d: { phu: 1, y: 1 } }), (d) => d.cu && (d.cu.chia || d.cu.an)],
        ],
      },
      {
        t: "Đêm dưới hầm", o: "g", bg: "mo",
        x: () => "Đêm xuống, phu mỏ gõ vào vách đá nói chuyện với nhau bằng nhịp. Một vị lão tổ từng có ba vạn đệ tử đang bẻ bánh chia cho đứa mới lên, bẻ rất đều.",
        l: [
          ["Học cách gõ nhịp", "Tu vi", () => R("Gõ dài là có cai tới. Gõ ngắn là còn thở. Gõ ba tiếng rồi ngừng là: ta nhớ nhà. Đêm nào cũng nghe ba tiếng nhiều nhất.", "xp+60", { d: { nhip: 1 } })],
          ['"Ai muốn ra khỏi đây?"', "Nói to lên", () => R("Không ai trả lời. Rồi có một tiếng gõ. Rồi hai. Tới lúc cả vách đá rung lên thì cai mỏ chạy xuống, tưởng sập hầm.", "danhvong+10", { d: { y: 1 }, tc: { ngao: 6 } })],
          ["Lấy đan dược ra chia", "Danh vọng, nhân hậu", () => R("Chia hết sạch, không chừa viên nào. Vị lão tổ cầm viên đan, ngửi, rồi cất vào ngực áo. \"Mùi này giống lò đan của đồ đệ ta. Để ta giữ.\"", "lt-120 danhvong+12", { d: { no: 1, y: 1 }, tc: { thien: 12 } })],
        ],
      },
      {
        t: "Toà nhà chứa khế ước", o: ["thanh", "kinh", "tran"],
        x: (d, n) => "Ở " + n.ten + ' có một toà nhà bảy tầng chỉ để chứa khế ước bán thân. Giữ kho là một cô gái, trước mắt đeo hai mảnh thuỷ tinh tròn. "Khế nào cũng có một dòng rất nhỏ dưới cùng. Chẳng ai đọc cả."',
        ten: "Cô thủ khế", anh: "sosach",
        l: [
          ["Đọc dòng nhỏ ấy", "Mất một ngày", () => R('"Khế này bỏ, nếu chủ mỏ thua cược trước mặt ba người làm chứng." Cô gái đẩy hai mảnh thuỷ tinh lên sống mũi, cười. "Ta viết dòng ấy đấy. Chờ người đọc ba trăm năm rồi."', "van+3", { d: { doc: 1 }, anh: "sosach", ten: "Cô thủ khế" })],
          ["Đốt kho", "Cơ hội 60%", () => (may(60) ? R("Bảy tầng giấy cháy, sáng cả một góc trời. Cô gái ôm hai mảnh thuỷ tinh đứng nhìn. \"Đẹp nhỉ.\" Rồi cô chỉ cho ngươi lối cửa sau.", "danhvong+14 acdanh+6", { d: { chay: 1 }, tc: { ngao: 8 } }) : R("Mực viết khế trộn bột chống lửa. Ngươi cháy, còn giấy thì không.", "mau-35 acdanh+4"))],
          ["Lấy trộm con dấu", "Cơ hội 65%", () => (may(65) ? R("Con dấu nặng, lạnh, khắc hai chữ Sở Hữu. Ngươi bỏ vào túi, chợt thấy cả cái túi cũng muốn thuộc về nó.", "xp+30", { d: { dau: 1 }, ch: [["Con dấu Sở Hữu", 1]] }) : R("Cô gái đặt tay lên con dấu trước ngươi một nhịp. \"Cái này thì không được. Cái kia thì được.\" Cô đưa cho ngươi một bản khế ghi cách bỏ khế.", "van+2", { d: { doc: 1 }, anh: "sosach", ten: "Cô thủ khế" }))],
        ],
      },
      {
        t: "Giờ ngọ, cả mỏ dừng cuốc", o: "g",
        x: () => "Đúng giờ ngọ, tiếng cuốc ngừng. Im tới mức nghe được mồ hôi rơi xuống đất. Chủ mỏ Kim Vạn Lượng bay tới trên một cái ghế dựa. \"Đứa nào bày ra trò này?\"",
        ten: "Kim Vạn Lượng", anh: "thuongnhan",
        l: [
          ['"Cược một ván đi, trước mặt mọi người."', "Cơ hội 80%. Thắng thì bỏ hết khế", (d) => (may(80) ? R("Cược xem ai nhớ được nhiều tên phu mỏ hơn. " + (d.phu ? "Ngươi đọc một hơi ba trăm mười ba cái tên. " : "Phu mỏ gõ nhịp nhắc cho ngươi từng cái tên. ") + "Kim Vạn Lượng nhớ được đúng một, là tên con chó của hắn.", "danhvong+16 xp+50", { anh: "thuongnhan", ten: "Kim Vạn Lượng" }) : { x: "Hắn xoè ra một cuốn sổ, trong đó ghi tên từng người, kèm giá. Hắn đọc không sai một chữ. Ngươi thua, nhưng cả mỏ đã nghe hắn đọc giá của từng người. Không ai cầm cuốc lên nữa.", a: "mau-15 danhvong+6", anh: "thuongnhan", ten: "Kim Vạn Lượng" }), (d) => d.doc],
          ["Đóng con dấu lên trán hắn", "Thử xem luật có nhận không", () => R("Hai chữ Sở Hữu hằn đỏ giữa trán. Cái ghế lập tức hất hắn xuống, đi vòng sang đứng sau lưng ngươi. Luật ở đây hoá ra rất công bằng, chỉ là chưa ai thử.", "danhvong+14 do:r1", { anh: "thuongnhan", ten: "Kim Vạn Lượng" }), (d) => d.dau],
          ["Ngồi xuống. Cả mỏ ngồi xuống theo", "Không đánh, không nói", () => R("Kim Vạn Lượng quát tới khản giọng. Không ai đứng lên. Quát tới chiều thì chính cái ghế của hắn cũng mỏi, hạ hắn xuống đất. Hắn ngồi đó, giữa mấy trăm người đang ngồi, lần đầu thấy mình nhỏ như vậy.", "danhvong+10 xp+40", { tc: { thien: 6 }, anh: "thuongnhan", ten: "Kim Vạn Lượng" })],
          ["Đánh", (d) => uoc(lv() + 2, d.y || d.nhip ? 3 : 2), (d) => ({ danh: { ten: "Kim Vạn Lượng", anh: "thuongnhan", lv: lv() + 2, h: "kim", loai: "nguoi" }, m: d.y || d.nhip ? 3 : 2, thang: () => R("Hắn ngã, linh thạch trong tay áo đổ ra lăn khắp sân. Không ai cúi nhặt. Vị lão tổ già bước tới, đặt cái cuốc của mình vào tay hắn: \"Ca chiều.\"", "do:r1 lt+400 danhvong+12", {}) })],
        ],
      },
      {
        t: "Cái mỏ không còn chủ", o: "g",
        x: () => "Không ai biết phải làm gì với tự do, khi nó tới vào đúng giữa giờ làm. Mấy trăm người đứng nhìn ngươi.",
        l: [
          ["Trả mỏ cho phu mỏ", "Danh vọng, khí vận, một thiên phú", () => R("Họ bàn nhau tới khuya. Việc đầu tiên họ quyết là nghỉ một ngày. Việc thứ hai là đổi tên mỏ. Cãi nhau chán chê, cuối cùng vẫn để số chín, vì đã quen gõ chín tiếng.", "danhvong+30 van+5 tp", { tc: { thien: 14, liem: 10 }, het: 1, ghi: "Trả mỏ số chín cho phu mỏ." })],
          ["Giữ mỏ, trả lương cho tử tế", "Nơi này thành của ngươi, mỗi quý có thu", (d) => { const n = W.noiId(d.g); if (n) { n.cua = "ta"; n.phe = null; } return R("Ngày phát lương đầu tiên, có người cầm tiền mà không biết cất vào đâu, vì quần áo phu mỏ không có túi. Ngươi cho may lại hết, áo nào cũng hai túi.", "danhvong+12 tp", { ch: [["Mỏ này là của ngươi", 1]], tc: { quyen: 1 }, het: 1, ghi: "Làm chủ mỏ số chín." }); }],
          ["Đánh sập mỏ, dẫn họ đi", "Pháp bảo, danh vọng, một thiên phú", () => R("Mỏ sập, bụi bay ba ngày. Đoàn người đi về phía có tiếng nước. Đêm đầu tiên ngủ giữa trời, có người gõ vào hòn đá: một dài, hai ngắn. Ngươi chưa học nhịp ấy. Người bên cạnh dịch cho: \"Tới nơi rồi.\"", "danhvong+24 do:r1 tp", { tc: { ngao: 8 }, het: 1, ghi: "Đánh sập mỏ số chín, dẫn phu mỏ đi." })],
        ],
      },
    ],
  };

  A.hotich = {
    r: [9, 12], ten: "Hộ tịch Tiên Giới", mo: "Thành tiên được ba tháng thì có người gõ cửa động phủ, đưa một tờ giấy: ngươi đang cư trú trái phép ở Tiên Giới.",
    hoi: [
      {
        t: "Cửa số bảy", o: ["thanh", "kinh", "tran"], nho: "g",
        x: (d, n) => "Ở " + n.ten + ', hàng người xin hộ tịch dài tới mức có vị đã hoá đá ngay trong hàng, và vẫn giữ được chỗ. Tới lượt ngươi, tiên lại không ngẩng đầu: "Giấy chứng tử đâu? Phi thăng là phải chết một lần. Chưa có giấy chứng tử thì ngươi vẫn đang sống ở dưới kia."',
        ten: "Tiên lại cửa số bảy", anh: "lf127",
        l: [
          ["Đi xin giấy chứng tử", "Thì đi", () => R('Tiên lại chỉ ra phía nghĩa địa, tay vẫn viết. "Người tiếp theo." Người tiếp theo là pho tượng đá. Nó nhích lên một bước.', "xp+40", { anh: "lf127", ten: "Tiên lại cửa số bảy" })],
          ['"Ta đứng đây, ta chính là giấy."', "Danh vọng", () => R("Lần đầu tiên trong ba nghìn năm, tiên lại ngẩng đầu lên. Nhìn ngươi. Rồi cúi xuống. \"Thiếu dấu giáp lai.\"", "danhvong+10", { tc: { ngao: 8 }, anh: "lf127", ten: "Tiên lại cửa số bảy" })],
          ["Kẹp linh thạch vào hồ sơ", "Tốn tiền, đi nhanh hơn", () => R("Tiên lại rút linh thạch ra, ghi biên nhận, đóng dấu, đưa lại cho ngươi biên nhận. \"Lệ phí. Còn giấy chứng tử thì vẫn thiếu.\"", "lt-300", { d: { lot: 1 }, anh: "lf127", ten: "Tiên lại cửa số bảy" })],
        ],
      },
      {
        t: "Xin giấy chứng tử", o: ["mo", "di", "chua"], bg: "mo",
        x: (d, n) => "Người quản mộ ở " + n.ten + ' lật sổ. "Muốn có giấy thì phải có mộ. Muốn có mộ thì phải có người khóc. Luật là thế."',
        ten: "Người quản mộ", anh: "lm132",
        l: [
          ["Thuê người khóc", "Tốn linh thạch", () => R("Họ khóc hay tới mức chính ngươi cũng rưng rưng thương cho mình. Khóc xong họ đưa bảng giá: khóc có lăn lộn tính thêm hai phần.", "lt-200 van+2")],
          ["Tự khóc", "Tu vi", () => R("Ngươi nghĩ tới những người không lên được tới đây. Hoá ra không khó. Người quản mộ quay mặt đi, đợi ngươi khóc xong mới đóng dấu.", "xp+90", { tc: { tinh: 10 } })],
          [() => { const p = nguoiThan(); return "Nhờ " + (p ? p.ten : "ai đó") + " khóc giùm"; }, "Hảo cảm", () => { const p = nguoiThan(); if (p.q) G.than(p.q, 15); else W.themQh(p, 15); return R(p.ten + " đứng trước ngôi mộ trống có tên ngươi, định cười, rồi không cười được. Trên đường về, người ấy nắm tay áo ngươi rất chặt.", "van+3", { ai: p.q || "ng:" + p.id }); }, () => !!nguoiThan()],
        ],
      },
      {
        t: "Cửa số tám", o: "g",
        x: () => '"Đủ giấy rồi. Thiếu dấu của cửa số tám." Cửa số tám đóng từ đời Tiên Đế trước. Sau cánh cửa có tiếng ngáy.',
        ten: "Tiên lại cửa số bảy", anh: "lf127",
        l: [
          ["Gõ cửa", "Lịch sự", () => R('Một ông lão râu quấn quanh con dấu ngẩng lên. "Hết giờ làm chưa?" "Hết lâu rồi ạ." "Thế thì ta về." Ông đưa con dấu cho ngươi giữ giùm, rồi về thật.', "van+4 xp+40", { d: { dau: 1 }, anh: "lm131", ten: "Tiên quan ngủ quên" })],
          ["Phá cửa", () => uoc(lv() + 2, 2), () => ({ danh: { ten: "Tiên Tướng Giữ Cửa", anh: "tuongquan", lv: lv() + 2, h: "kim", loai: "nguoi" }, m: 2, thang: () => R("Cửa đổ. Tiên tướng ngồi dưới đất, thở dài: \"Ta giữ cửa này tám nghìn năm, chưa ai bảo ta là bên trong chỉ có một ông già ngủ.\"", "do:r1 danhvong+12", { d: { dau: 1 }, anh: "tuongquan", ten: "Tiên Tướng Giữ Cửa" }) })],
          ["Vào ngồi luôn sau cửa số tám, đóng dấu cho cả hàng", "Danh vọng lớn", () => R("Hàng người ba nghìn năm tan trong một buổi chiều. Pho tượng đá nhận giấy xong thì nứt ra, bước đi, vươn vai. Sáng hôm sau người ta tới xin ngươi làm tiếp.", "danhvong+28 van+3", { d: { dau: 1 }, tc: { thien: 10 } })],
        ],
      },
      {
        t: "Ô cuối cùng trong tờ khai", o: "g",
        x: () => "Còn đúng một ô trống. Lý do thành tiên. Tiên lại đợi, bút chấm sẵn mực, và lần này thì có ngẩng đầu.",
        ten: "Tiên lại cửa số bảy", anh: "lf127",
        l: [
          ['"Vì tò mò."', "Khí vận, một thiên phú", () => R("Tiên lại viết xuống, nét chữ mềm hẳn đi. \"Ta cũng thế.\"", "van+6 tp", { het: 1, ghi: "Có hộ tịch Tiên Giới. Lý do thành tiên: vì tò mò.", anh: "lf127", ten: "Tiên lại cửa số bảy" })],
          ['"Để không ai bắt nạt được nữa."', "Công kích, một thiên phú", () => R("Tiên lại nhìn ngươi một lúc, đóng dấu thật mạnh. \"Ghi rồi. Từ giờ ai bắt nạt ngươi là phạm luật.\"", "atk+6 tp", { het: 1, ghi: "Có hộ tịch Tiên Giới. Lý do thành tiên: để không ai bắt nạt được nữa.", anh: "lf127", ten: "Tiên lại cửa số bảy" })],
          ['"Quên rồi."', "Tu vi, một thiên phú", () => R("Tiên lại đóng dấu rất nhẹ tay. \"Ai lên được tới đây rồi cũng ghi câu này.\"", "xp+120 tp", { het: 1, ghi: "Có hộ tịch Tiên Giới. Lý do thành tiên: quên rồi.", anh: "lf127", ten: "Tiên lại cửa số bảy" })],
        ],
      },
    ],
  };

  /* ================= máy chạy ================= */
  const goi = (f, d, n) => (typeof f === "function" ? f(d, n) : f);
  /* tìm nơi cho một hồi: đúng loại, gần, và khác nơi vừa đứng */
  function timNoi(o, d) {
    if (typeof o === "function") o = o(d);
    if (typeof o === "string") return W.noiId(d[o] || o) && !W.noiId(d[o] || o).mat ? d[o] || o : null;
    const t = T(), cu = d.noi;
    for (const lan of [1, 0]) {
      const a = t.noi.filter((n) => o.includes(n.k) && !n.mat && n.id !== cu && (!lan || n.lv <= lv() + 6)).sort((x, y) => W.xa(x, t) - W.xa(y, t));
      if (a.length) return a[Math.min(a.length - 1, ri(0, 2))].id;
    }
    const b = t.noi.filter((n) => !n.mat && n.id !== cu).sort((x, y) => W.xa(x, t) - W.xa(y, t));
    return b.length ? b[ri(0, Math.min(3, b.length - 1))].id : null;
  }
  function datNoi() {
    const d = cd(), h = A[d.id].hoi[d.b];
    d.noi = timNoi(h.o, d);
    if (!d.noi) return false;
    if (h.nho) d[h.nho] = d.noi;
    const n = W.noiId(d.noi);
    if (n) n.an = 0;
    return true;
  }
  const xongId = () => (L().cdX = L().cdX || {});
  H.duoc = (k) => { const l = L(), a = A[k], t = T(); return l.r >= a.r[0] && l.r <= a.r[1] && !xongId()[k] && !(l.bc === "hd" && t.g === 0); };
  H.mo = function (ep) {
    const l = L(), t = T && T(); if (!l || !t || t.bc || l.lyDo || l.cd || (l.nm && !l.nm.xong)) return null;
    const k = ep || Object.keys(A).find(H.duoc); if (!k) return null;
    if (!ep) { l.cdT = l.cdT || {}; if (l.cdT[k] === undefined) l.cdT[k] = l.luot; if (l.luot - l.cdT[k] < 3 || S().canh || S().hang.length) return null; }
    const d = { id: k, b: 0, g0: t.g };
    if (A[k].vao && A[k].vao(d) === false) { xongId()[k] = "bo"; return null; }
    d.cu = l.cdK || null; l.cd = d;
    if (!datNoi()) { l.cd = null; xongId()[k] = "bo"; return null; }
    S().hang.push({ k: "kq", txt: A[k].mo, ch: [["Chuyện dài: " + A[k].ten, 1], ["Dòng viền vàng trên cùng chỉ chỗ đi tiếp", 1]], bg: "nui", ok: undefined });
    return d;
  };
  function dong(ly) { const l = L(), d = l.cd; xongId()[d.id] = ly || "xong"; l.cdK = Object.assign({}, l.cdK, d, { cu: null }); l.cd = null; }
  G.cdViec = () => {
    const l = S() && L(), d = l && l.cd, t = d && W.T(); if (!t) return null;
    if (d.g0 !== t.g && !t.bc) { dong("dut"); return null; }
    const n = W.noiId(d.noi); if (!t.bc && (!n || n.mat)) { if (!datNoi()) { dong("dut"); return null; } }
    const a = A[d.id]; return { ten: a.hoi[d.b].t, chuyen: a.ten, i: d.b + 1, n: a.hoi.length, noi: d.noi };
  };
  function canh() {
    const d = cd(), h = A[d.id].hoi[d.b], n = noi(d.noi); if (n.id) { n.th = 1; }
    const lua = h.l.map((x, i) => (x[3] && !x[3](d) ? null : [goi(x[0], d, n), goi(x[1], d, n) || "", "cdChon", [d.b, i], 0])).filter(Boolean);
    const o = { k: "chon", bg: h.bg || (C.LOAI[n.k] || [])[3] || "vankiem", txt: (d.lan ? "Ngươi quay lại, vết thương cũ còn nhói. " : "") + goi(h.x, d, n), lua, ten: h.ten || n.ten };
    if (h.anh) o.anh = h.anh;
    return (S().canh = o);
  }
  function ket(r, them) {
    const d = cd(), h = A[d.id].hoi[d.b], n = noi(d.noi);
    if (r.d) Object.assign(d, r.d);
    if (r.tc) for (const k in r.tc) if (Q.TRUC[k]) Q.tc(k, r.tc[k]);
    const ch = (them || []).concat(r.ch || [], G.ap(r.a || ""));
    if (r.ghi) G.ghi(r.ghi);
    if (r.tin) W.tin(r.tin, 1);
    const o = { bg: h.bg || (C.LOAI[n.k] || [])[3] || "vankiem" };
    if (r.ai) o.ai = r.ai;
    if (r.anh) { o.anh = r.anh; o.ten = r.ten; }
    d.lan = 0;
    if (r.het) { ch.push(["Hết chuyện: " + A[d.id].ten, 1]); dong(); }
    else { d.b++; if (d.b >= A[d.id].hoi.length) dong(); else if (!datNoi()) dong("dut"); }
    return G.kq(r.x, ch, o);
  }
  G.cdChon = function (b, i) {
    const d = cd(); if (!d || d.b !== b) return G.tiep();
    const x = A[d.id].hoi[b].l[i]; W.qua(ri(1, 2) / 2, 1);
    if (!cd()) return S().canh || G.tiep();
    const r = x[2](d, noi(d.noi));
    if (r.danh) { const c = W.danh(Object.assign({ tay: 1 }, r.danh, { kho: vua(r.danh.lv, r.m || 2) }), "cd", [b, i]); if (r.danh.ta && c && c.k === "tran" && c.T && c.T.d) c.T.d.ta = 1; return c; }
    return ket(r);
  };
  W.sau.cd = (q, ch, b, i) => { const d = cd(); if (!d) return G.kq("Xong.", ch); const r = A[d.id].hoi[b].l[i][2](d, noi(d.noi)); return ket(r.thang(d), ch); };
  W.thuaRoi.cd = () => { const d = cd(); if (d) d.lan = (d.lan || 0) + 1; };
  W.chayRoi.cd = () => { const d = cd(); if (d) d.lan = (d.lan || 0) + 1; };
  W.f.cd = () => (G.cdViec() ? canh() : null);
  const l0 = G.luot;
  G.luot = function () { const r = l0.apply(this, arguments); try { H.mo(); } catch (e) { if (root.TMLOI || (typeof process !== "undefined" && process.env && process.env.TMLOI)) throw e; } return r; };
  const vt0 = W.viecTai;
  W.viecTai = function (n) { const r = vt0.apply(this, arguments), v = G.cdViec(); if (v && n && n.id === v.noi) r.A.unshift([v.ten, "Chuyện dài, hồi " + v.i + "/" + v.n, "cd", [], 0]); return r; };

  (root.TKMOD = root.TKMOD || []).push((U) => {
    const NQ = root.TKNQ; if (NQ && NQ.dongMuc) {
      const d0 = NQ.dongMuc;
      NQ.dongMuc = function (esc) {
        const h = d0.apply(this, arguments), t = W.T(); if (!t || t.bc || (G.nmViec && G.nmViec()) || /class="hmuc nong"/.test(h)) return h;
        const v = G.cdViec(); if (!v) return h;
        const n = W.noiDay(), o = n && n.id === v.noi;
        return '<button class="hmuc nm1" data-a="' + (o ? "viecm|cd" : "dichM|n:" + v.noi) + '"><small>' + esc(v.chuyen) + ", hồi " + v.i + "/" + v.n + "</small>" + esc(o ? v.ten : "Tới " + noi(v.noi).ten + ": " + v.ten) + "</button>";
      };
    }
    const sv = U.TO.soviec;
    U.TO.soviec = function () {
      const r = sv.apply(this, arguments), v = G.cdViec(); if (!v || !Array.isArray(r)) return r;
      const n = W.noiDay(), o = n && n.id === v.noi;
      r[1] = "<h3>Chuyện dài</h3><div class=\"ds\">" + U.kh(U.esc(v.chuyen), "Hồi " + v.i + "/" + v.n + ": " + U.esc(v.ten) + ", ở " + U.esc(noi(v.noi).ten) + ".", U.nho(o ? "viecm|cd" : "dichM|n:" + v.noi, o ? "Vào chuyện" : "Chỉ đường")) + "</div>" + (r[1] || "").replace("<p>Chưa nhận việc nào. Ở mỗi", "<p>Chưa nhận thêm việc nào. Ở mỗi");
      return r;
    };
  });
  root.TKCHD = H;
  if (typeof module !== "undefined") module.exports = H;
})(typeof window !== "undefined" ? window : globalThis);
