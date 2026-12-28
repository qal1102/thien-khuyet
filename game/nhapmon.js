/* Thiên Khuyết: năm đầu. Vào tông môn thì ở trong tông tới kỳ đại bỉ, tán tu thì sống qua mùa đầu ở quê.
   Mỗi bước một cảnh ngắn, muốn bỏ đi lúc nào cũng được, để quá ba năm thì coi như lỡ. */
(function (root) {
  "use strict";
  const G = root.TKG || require("./engine.js"), W = root.TKW || G.W, D = root.TKD || require("./data.js"), X = root.TKX || require("./truyen.js"), C = root.TKC || require("./chuyen.js");
  const S = () => G.state(), L = () => S().L, T = () => W.T(), so = (x) => G.so(x), day = (c) => S().hang.push(c), lv = () => G.lv();
  const rnd = () => G.rnd ? G.rnd() : Math.random(), ri = (a, b) => a + Math.floor(rnd() * (b - a + 1)), pick = (a) => a[Math.floor(rnd() * a.length)], may = (p) => G.gm("luon") || rnd() * 100 < p;
  const kq = (t, ch, o) => G.kq(t, ch || [], Object.assign({ bg: "vankiem" }, o)), lua = (t, m, ...a) => [t, m || "", "nmChon", a, 0], cn = (txt, l, o) => (S().canh = Object.assign({ k: "chon", bg: "vankiem", txt, lua: l }, o));
  const ng = (id) => W.ngId(id) || { ten: "người cũ", gt: "m" }, ban = () => ng(L().nm.ban), ke = () => ng(L().nm.ke), bac = () => D.LC[L().lc].bac, han = (p) => (p.gt === "f" ? "nàng" : "hắn");
  const than = (id, v) => { const p = W.ngId(id); if (p) W.themQh(p, v); }, bot = (n) => (L().lt = Math.max(0, L().lt - n));
  const nm = () => L().nm;

  /* ---------- vào đời ---------- */
  G.nmMo = function () {
    const l = L(), t = T(); if (!t || l.r > 0 || l.nm) return null;
    const n = l.tong ? t.noi.find((x) => x.tk === l.tong) : t.noi.find((x) => x.que); if (!n) return null;
    t.x = n.x; t.y = n.y; n.an = 0; n.th = 1; W.nhin(); l.nm = { b: 0, noi: n.id, tuoi: l.tuoi, tan: l.tong ? 0 : 1, vong: 0, hang: 0 };
    const nguoi = (o) => { const p = W.taoNg(Object.assign({ o: n.id, phe: n.phe }, o)); p.tu = ri(18, 20); p.gapT = 0; p.muc = W.taoMuc(p); return p; };
    const b = nguoi({ tam: pick(["hien", "nghia"]), lv: 0, gt: l.gt }), k = nguoi({ tam: "ngao", lv: 1, gt: "m" }); b.qh = 12; k.qh = -8; k.tai = 5; k.cot = "trieukhai"; k.ten = X.NV.trieukhai.ten; k.anh = X.NV.trieukhai.anh; k.hinh = 1; l.nm.ban = b.id; l.nm.ke = k.id;
    return canh();
  };

  const TEN = ["Nhận chỗ ở", "Tàng Kinh Các mở một nén nhang", "Cuối tháng, có người gõ cửa", "Nhiệm vụ đầu tiên", "Ngày nghỉ duy nhất trong tháng", "Đêm trước đại bỉ", "Ngoại môn đại bỉ", "Xuống núi"], TENT = ["Đêm đầu làm tán tu", "Học lỏm ở chợ tán tu", "Có người giành chỗ", "Đài cược bến sông", "Mảnh tàn đồ"];
  const ten = () => (nm().tan ? TENT : TEN);
  G.nmViec = () => { const l = S() && L(); return l && l.nm && !l.nm.xong ? { ten: ten()[l.nm.b] || "", i: l.nm.b + 1, n: ten().length, noi: l.nm.noi, tan: l.nm.tan } : null; };
  /* kết quả có người khác trong đó thì hiện mặt người ấy, không hiện mãi mặt mình */
  const aiTrong = (t) => { for (const k of ["linhnhi", "thietmac", "huyentran"]) if (G.nv(k) && t.includes(G.nv(k).ten)) return k; if (/^Lão quét/.test(t)) return "huyentran"; for (const p of [ke(), ban()]) if (p && t.includes(p.ten)) return "ng:" + p.id; return ""; };
  const xong = (t, ch, o) => { const ai = aiTrong(t); nm().b++; return kq(t, ch, Object.assign(ai ? { ai } : {}, o)); };
  const troi = (m) => W.qua(m, 1);

  /* ---------- từng cảnh ---------- */
  function canh() { const f = (nm().tan ? TAN : TONG)[nm().b]; return f ? f() : null; }
  const chonSach = () => { const l = L(), a = Object.keys(D.C).filter((k) => D.C[k].h && D.C[k].ph <= 2 && !l.sk[k]).map((k) => [k, (l.hes.includes(D.C[k].h) ? 3 : 0) + rnd()]).sort((x, y) => y[1] - x[1]).slice(0, 3).map((x) => x[0]); return a.map((k) => lua(D.C[k].ten, D.PH[D.C[k].ph] + " phẩm, hệ " + D.H[D.C[k].h] + (l.hes.includes(D.C[k].h) ? ", hợp linh căn" : "") + ". " + D.C[k].mo, "sach", k)); };
  const viecRieng = (id, t) => { const p = X.NV[id]; return p ? t : null; };
  const db = (o) => G.duBao(Object.assign({ kho: 0.9, h: "kim", ten: "" }, o));

  /* trận trong năm đầu luôn tự tay đánh, đối thủ vừa sức: m = 3 là nắm chắc phần thắng, 2 là ngang sức */
  const vua = (l, m) => { for (let k = 1.95; k > 0.5; k -= 0.05) if (db({ lv: l, kho: k })[1] >= m) return Math.round(k * 100) / 100; return 0.5; };
  const danh = (o, m, sau, a) => { const c = W.danh(Object.assign({ tay: 1 }, o, { kho: vua(o.lv, m) }), sau, a); if (c && c.k === "tran" && (sau === "nmDai" || sau === "nmBen")) c.nen = "vodai"; return c; }, uoc = (l, m) => db({ lv: l, kho: vua(l, m) })[0].toLowerCase();

  const TONG = [
    () => {
      const b = ban(), k = bac(), cau = k >= 5 ? 'Ba vị trưởng lão đứng chắn trước cửa sơn môn, không ai chịu nhìn ai. "Ta thấy trước." "Ta già nhất." "Ta có động phủ trống." Cuối cùng cả ba quay sang ngươi, cười hiền tới mức đáng ngờ. Ngươi được một động phủ, quản sự xếp thêm ' + b.ten + " vào ở cùng cho có người bầu bạn. Trong động có đúng một cái giường."
        : k >= 3 ? 'Chấp sự gõ bút lên tên ngươi hai lần. "Dự bị nội môn. Phòng hai người, cửa sổ nhìn ra thác." Trong phòng đã có ' + b.ten + ", đang đứng nhìn cái giường duy nhất không bị dột."
        : k === 2 ? "Ngoại môn, dãy nhà phía tây, phòng sáu người. Bốn kẻ tới trước đã chiếm hết chỗ khô ráo. Còn đúng một cái giường, và hai người tới sau cùng: ngươi với " + b.ten + "."
        : 'Chấp sự không ngẩng đầu. "Tạp dịch. Ở kho củi. Sáng quét sân, chiều gánh nước." Trong kho củi có một ổ rơm ấm, ' + b.ten + " vừa đặt tay nải lên đó, ngó ngươi dò ý. Góc kia một lão già ngủ đứng, hai tay chống chổi.";
      return cn(cau, [lua("Nhường chỗ tốt cho " + b.ten, "Người ta sẽ nhớ", "phong", "nhuong"), lua("Bốc thăm cho công bằng", "Ai cũng vui, khí vận +1", "phong", "tham"), lua('"Ai mạnh người đó nằm."', "Tỉ thí với bạn cùng phòng: " + uoc(b.lv, 3), "phong", "danh")], { ai: "ng:" + b.id });
    },
    () => cn("Tầng một Tàng Kinh Các mở cho người mới đúng một nén nhang. Lão giữ sách châm nhang xong thì ngủ luôn. Ngươi chen giữa ba chục người, tay chạm được vào ba cuốn.", chonSach(), { bg: "thuvien", ten: "Tàng Kinh Các" }),
    () => cn('Cuối tháng. Ba sư huynh khoá trên đi dọc dãy phòng, xách theo một cái bao. "Phí chỉ điểm, mỗi đứa hai mươi linh thạch. Không đóng thì bọn ta chỉ điểm bằng nắm đấm."', [lua("Đóng cho yên", "Mất 20 linh thạch, còn " + so(Math.max(0, L().lt - 20)), "bao", "dong"), lua("Nắm đấm thì nắm đấm", "Đánh: " + uoc(lv() + 1, 3), "bao", "danh"), lua("Rủ cả dãy cùng ra cửa đứng", "Cơ hội " + coRu() + "%, bạn cùng phòng càng thân càng dễ", "bao", "ru"), lua("Đi báo chấp sự", "Đúng luật. Có người sẽ nói ngươi mách lẻo", "bao", "bao")], { ai: "ng:" + ban().id }),
    () => cn("Bảng nhiệm vụ ngoại môn cao hơn đầu người, việc dễ đã bị giật hết từ gà gáy. Còn lại ba tờ giấy." + (W.qh(ban()) >= 20 ? " " + ban().ten + " đứng sau lưng ngươi: \"Đi đâu ta đi đó.\"" : ""), [lua("Hái Linh Thảo sau núi", "Cơ hội " + coHai() + "%, được nguyên liệu", "viec", "hai"), lua("Đuổi bầy lang quấy thôn dưới núi", "Đánh: " + uoc(lv(), 3) + ". Có đồ rơi", "viec", "lang"), lua("Đưa một lá thư không ghi tên người nhận", "Trên thư chỉ vẽ một cái mái chèo", "viec", "thu")]),
    () => { const a = [viecRieng("linhnhi", lua("Ra suối bắt cá với Đường Linh Nhi", "Tiểu sư muội, đã nhận ngươi làm sư huynh từ hôm qua", "nghi", "linhnhi")), viecRieng("thietmac", lua("Nhờ đại sư huynh Thiết Mạc chỉnh thế đứng", "Đau, nhưng có ích. Công +2%", "nghi", "thietmac")), viecRieng("huyentran", lua("Quét lá cùng lão nhân quét sân", "Lão quét một đời chưa xong cái sân", "nghi", "huyentran")), lua("Ngủ một giấc cho đã", "Máu đầy, lịch luyện +4", "nghi", "ngu")].filter(Boolean); return cn("Mỗi tháng có một ngày không ai gọi tên ngươi. Nắng xuống tới bậc đá thứ chín thì dừng lại, như cũng đang nghỉ.", a, { bg: "tanglam" }); },
    () => { const k = ke(); return cn("Đêm trước đại bỉ. " + k.ten + " đứng ở cửa, không gõ. " + (bac() >= 5 ? '"Cả tông chỉ nói về linh căn của ngươi. Ta tới xem nó dày bao nhiêu."' : '"Khoá này một chỗ chân truyền, ta cần chỗ đó. Ngươi thì cần tiền."') + " Trên tay " + han(k) + " là một túi linh thạch, đặt xuống ngưỡng cửa nghe rất đầm.", [lua("Cầm túi, hứa sẽ thua", "Được 150 linh thạch. Lời hứa thì tính sau", "dem", "cam"), lua("Đá cái túi ra sân, đi ngủ", "Sáng mai máu đầy, danh vọng +2", "dem", "da"), lua("Luyện tới sáng", "Công +3% vĩnh viễn, vào trận hơi mệt", "dem", "luyen"), lua("Lên Tàng Kinh Các lục sổ đấu của " + han(k), "Biết trước đường kiếm, chung kết dễ hơn", "dem", "so")], { ai: "ng:" + k.id, bg: "nhacu" }); },
    () => {
      const v = nm().vong, k = ke(), b = ban(); if (v === 0) return cn("Đại bỉ. Sân đá rắc vôi trắng, sáu mươi tư người, ai cũng giả vờ không nhìn ai. Tên ngươi được gọi thứ ba. Phía đối diện là một kẻ ngươi chưa từng nói chuyện, tay đang run.", [lua("Bước lên đài", "Vòng một: " + uoc(lv(), 3), "dai", 0)], { bg: "vodai" });
      if (v === 1) return cn("Vòng hai. Trọng tài đọc tên, rồi đọc lại lần nữa vì tưởng mình nhầm. Đối thủ của ngươi là " + b.ten + ". Cả hai đứng nhìn nhau một lúc lâu.", [lua('"Đánh hết sức đi. Nhường là khinh nhau."', "Vòng hai: " + uoc(b.lv, 3), "dai", 1), lua("Oẳn tù tì, ai thua thì xuống", "Cơ hội 60%. Cả sân sẽ cười", "dai", 2)], { ai: "ng:" + b.id, bg: "vodai" });
      return cn("Chung kết. " + k.ten + " cởi áo khoác gấm, gấp lại, đặt gọn ở mép đài. Đó là lần đầu ngươi thấy " + han(k) + " làm gì cẩn thận." + (nm().cam ? ' Lúc đi ngang, ' + han(k) + ' nói rất khẽ: "Nhớ lời ngươi."' : ""), [lua("Rút kiếm", "Chung kết: " + uoc(k.lv, mucKe()) + (nm().cam ? ". Nuốt lời hứa" : ""), "dai", 3)].concat(nm().cam ? [lua("Giữ lời, đánh ba chiêu rồi ngã", "Thêm 150 linh thạch, về nhì", "dai", 4)] : []), { ai: "ng:" + k.id, bg: "vodai" });
    },
    () => xuongNui("Trưởng lão trải tấm bản đồ ra bàn, lấy cái chén chặn một góc. \"Người giỏi không ai lớn lên trong sân nhà. Đi đi, có chỗ để về là được.\" Lão chỉ ba chỗ, chỗ nào cũng dặn đừng tới."),
  ];
  const TAN = [
    () => cn("Đêm đầu tiên không có tông môn nào. Ngươi ngồi bên bếp nhà " + ban().ten + ", người duy nhất trong thôn không hỏi vì sao. " + '"Mai kiếm gì mà ăn đã. Thành tiên tính sau."', [lua("Vác hàng cho đoàn buôn", "Được 90 linh thạch, lưng đau", "tan0", "vac"), lua("Theo thợ săn vào rừng", "Đánh thú: " + uoc(lv(), 3), "tan0", "san"), lua("Ngồi học thở với lão ăn mày đầu thôn", "Tu vi +25, không ai tin lão", "tan0", "tho")], { ai: "ng:" + ban().id, bg: "nhacu" }),
    () => cn("Chợ tán tu họp lúc nửa đêm, giữa hai ngọn đồi. Người ta bán bí kíp theo cân, thiếu trang thì bớt tiền. Ngươi không có tiền, nên đứng đọc ké.", chonSach(), { bg: "tamphu" }),
    () => { const k = ke(); return cn(k.ten + " của tông môn gần đó dẫn hai người tới, cắm một lá cờ xuống đúng chỗ ngươi vẫn ngồi thiền. \"Mạch này nay là của bọn ta. Tán tu các ngươi ngồi chỗ khác mà mơ.\"", [lua("Nhổ cờ lên", "Đánh: " + uoc(k.lv, 3), "tan2", "danh"), lua("Đợi tối, đổi chỗ cây cờ", "Cơ hội 65%. Cắm sang chuồng trâu", "tan2", "doi"), lua("Dọn đi chỗ khác", "Lịch luyện +8. Ngươi nhớ mặt " + han(k), "tan2", "di")], { ai: "ng:" + k.id }); },
    () => cn("Bến sông dựng một cái đài bằng ván thuyền cũ. Tán tu bốn phương tới đánh cược, luật chỉ có một: ai rơi xuống nước là thua. " + ban().ten + " đã lỡ đặt cả tiền nhà vào ngươi.", [lua("Lên đài", "Đánh: " + uoc(lv() + 1, 2) + ". Thắng được 220 linh thạch", "tan3", "danh"), lua("Nhận cầm cái, không đánh", "Cơ hội 70%, lời 120 linh thạch", "tan3", "cai")], { ai: "ng:" + ban().id, bg: "vodai" }),
    () => xuongNui("Lão ăn mày đầu thôn đi mất, để lại cho ngươi cái bát mẻ. Dưới đáy bát dán một mảnh da dê vẽ ba dấu chéo, bên cạnh ghi: \"Ta già rồi, không đi nổi nữa. Ngươi đi thay.\""),
  ];

  const coRu = () => Math.min(92, 40 + Math.max(0, W.qh(ban())) + Math.round(L().mi)), coHai = () => (W.qh(ban()) >= 20 ? 84 : 72), mucKe = () => (nm().so ? 3 : 2);
  const HUONG = (n) => { const t = T(), a = Math.atan2(n.y - t.y, n.x - t.x), h = ["Đông", "Đông Nam", "Nam", "Tây Nam", "Tây", "Tây Bắc", "Bắc", "Đông Bắc"]; return h[(Math.round((a * 4) / Math.PI) + 8) % 8]; };
  function xuongNui(txt) {
    const t = T(), LOI = { bi: "Bên trong có thứ chín theo mùa, và người chờ nó chín", mo: "Chủ mộ chưa chắc đã chịu nằm yên", di: "Người trước để lại đồ, và để lại cả người", an: "Có người ở ẩn, tính khí thất thường", linh: "Linh khí dày, ngồi một năm bằng ba năm ở đây", duoc: "Cây thuốc mọc hoang, chủ vườn không hoang", sao: "Tiếng gầm từ xa đã nghe", khoang: "Đất ở đó gõ nghe tiếng kim" };
    const a = t.noi.filter((n) => LOI[n.k] && !n.th && !n.mat && n.lv <= lv() + 4).sort((x, y) => (y.an ? 1 : 0) - (x.an ? 1 : 0) || W.xa(x, t) - W.xa(y, t)), ra = []; for (const n of a) if (ra.length < 3 && !ra.some((x) => x.k === n.k)) ra.push(n);
    return cn(txt, ra.map((n) => lua(n.ten, C.LOAI[n.k][0] + ", phía " + HUONG(n) + ". " + LOI[n.k], "nui", n.id)).concat([lua(nm().tan ? "Cất tấm bản đồ, chưa đi vội" : "Chưa đi, ở lại trong tông", nm().tan ? "Khí vận +2" : "Cống hiến +20", "nui", "")]), { bg: "nui" });
  }

  /* ---------- chọn xong thì sao ---------- */
  const XL = {
    phong(c) {
      const b = ban(), k = ke(), gt = " Lúc cả bọn đang khiêng chăn chiếu, một người áo gấm bước ngang, giẫm lên gối của ngươi, không cúi xuống. " + k.ten + ", " + (bac() >= 5 ? "Địa Linh Căn, người đứng đầu khoá này cho tới sáng nay." : "Thiên Linh Căn, cả khoá chỉ có một.");
      if (c === "danh") return danh({ ten: b.ten, anh: b.anh, bienId: b.id, lv: b.lv, loai: "ban" }, 3, "nmPhong", [b.id]);
      than(b.id, c === "nhuong" ? 25 : 12); if (c === "tham") L().van++; troi(0.5);
      return xong((c === "nhuong" ? b.ten + " nhìn ngươi, nhìn cái giường, rồi đem nửa cái bánh giấu dưới gối ra chia." : "Que ngắn vào tay ngươi, que dài vào tay " + b.ten + ". Hai đứa cười, rồi đổi que cho nhau, vì thật ra chẳng ai nhớ que nào là được nằm.") + gt, [["Thân hơn với " + b.ten, 1]].concat(c === "tham" ? [["Khí vận +1", 1]] : []));
    },
    sach(k) { if (!D.C[k]) return null; const t = G.hocSach(k); troi(1); return xong(nm().tan ? 'Ngươi đọc nhẩm tới trang cuối thì người bán giật lại. "Đọc nữa là phải trả tiền." Muộn rồi, chữ nào ngươi cũng đã nhớ.' : "Ngươi ôm sách chạy ra khi nhang vừa tắt. Lão giữ sách đếm lại giá: thiếu một cuốn, thừa một con mọt.", [[t, 1]]); },
    bao(c) {
      const b = ban(); if (c === "danh") return danh({ ten: "Sư huynh khoá trên " + G.tenNg("m"), anh: "caibang", lv: lv() + 1, loai: "ban" }, 3, "nmBao", []);
      troi(1); if (c === "dong") { bot(20); return xong("Cái bao nặng thêm một chút. Người cầm bao vỗ vai ngươi: \"Biết điều.\" Đêm ấy " + b.ten + " không nói gì, chỉ thở dài.", [["Mất 20 linh thạch", 0], ["Khiêm nhường", 1]]); }
      if (c === "ru") { if (may(coRu())) { L().danhvong += 6; than(b.id, 12); return xong("Bốn mươi cánh cửa cùng mở. Không ai nói câu nào, chỉ đứng. Ba sư huynh nhìn dãy hành lang, chợt nhớ ra mình còn việc ở chỗ khác.", [["Danh vọng +6", 1], ["Cả dãy phòng nhớ tên ngươi", 1]]); } L().mau = 0.7; than(b.id, 8); return xong("Có đúng hai cánh cửa mở ra: của ngươi, và của " + b.ten + ". Hai đứa bầm mặt, nhưng nằm cười tới sáng.", [["Máu còn 70%", 0], ["Thân hơn với " + b.ten, 1]]); }
      L().cong += 5; L().danhvong = Math.max(0, L().danhvong - 1); return xong("Chấp sự nghe xong, gật đầu, lấy luôn cái bao. Hôm sau ba sư huynh đi quét nhà xí. Hôm sau nữa, chỗ ngồi quanh ngươi ở nhà ăn rộng ra hẳn.", [["Cống hiến +5", 1], ["Danh vọng −1", 0]]);
    },
    viec(c) {
      const b = ban(); if (c === "lang") return danh({ ten: "Đầu Đàn Tai Sứt", anh: "q_lang", h: "moc", lv: lv(), loai: "yeu" }, 3, "nmLang", []);
      if (c === "hai") { const ok = may(coHai()); troi(1); return ok ? xong("Linh Thảo mọc ở mé vực, chỗ người lười không tới. Ngươi buộc dây vào lưng, hái được một ôm, còn vớt được cái giỏ của ai đánh rơi từ năm ngoái.", G.ap("nl:thao+3 nl:lien+1 lt+40").concat([["Cống hiến +8", 1]], cong(8))) : xong("Trên cây có tổ ong. Ngươi biết điều đó sau con ong đầu tiên. Về tới cổng, chấp sự nhìn mặt ngươi, trả công gấp rưỡi vì thương.", G.ap("nl:thao+1 lt+60").concat([["Cống hiến +4", 1]], cong(4))); }
      troi(1); nm().thu = 1; L().van += 2; return xong("Ngươi đi hỏi khắp bến sông, tới lúc trời tối mới thấy một ông già ngồi câu, mái chèo gác ngang gối. Ông đọc thư, cười, thả nó xuống nước. \"Người viết nhắn ta: đứa mang thư tới là đứa đi được đường dài.\"", [["Khí vận +2", 1], ["Cống hiến +8", 1]].concat(cong(8)));
    },
    nghi(c) {
      troi(1); if (c === "linhnhi") { G.than("linhnhi", 15); return xong("Cá không bắt được con nào, giày thì trôi mất một chiếc. Đường Linh Nhi cười tới nấc cụt, bắt ngươi hứa tháng sau quay lại tìm chiếc giày.", [["Đường Linh Nhi quý ngươi thêm", 1], ["Lịch luyện +2", 1]].concat(ll(2))); }
      if (c === "thietmac") { G.than("thietmac", 12); L().vv.atk = (L().vv.atk || 0) + 2; return xong("Thiết Mạc đi quanh ngươi ba vòng, đá vào gót chân ngươi bảy lần, rồi gật đầu một lần. Cả buổi y nói đúng hai chữ: \"Đứng lại.\"", [["Công kích +2% vĩnh viễn", 1], ["Thiết Mạc để ý tới ngươi", 1]]); }
      if (c === "huyentran") { G.than("huyentran", 14); return xong("Lão quét từ đông sang tây, gió thổi từ tây sang đông. Ngươi hỏi quét thế bao giờ sạch. Lão đưa chổi cho ngươi: \"Sạch để làm gì?\" Ngươi quét tới chiều, chợt thấy hơi thở mình đều lạ thường.", G.ap("xp+22").concat([["Huyền Trần Tử quý ngươi thêm", 1]])); }
      L().mau = 1; L().thuong = 0; return xong("Ngươi ngủ từ sáng tới sáng. Tỉnh dậy thấy bên gối có phần cơm " + ban().ten + " để lại, và ba con kiến đang khiêng đi một hạt.", [["Máu đầy", 1], ["Lịch luyện +4", 1]].concat(ll(4)));
    },
    dem(c) {
      const k = ke(), n = nm(); if (c === "cam") { L().lt += 150; n.cam = 1; return xong("Ngươi cầm cái túi lên, ước lượng, gật đầu. " + k.ten + " cười nửa miệng rồi đi. Ngoài sân, có tiếng ai đó quay lưng bước nhanh. Tiếng bước chân nhỏ, quen quen.", [["Linh thạch +150", 1], ["Đã hứa thua ở chung kết", 0]]); }
      if (c === "da") { L().mau = 1; L().danhvong += 2; than(k.id, -6); return xong("Linh thạch lăn khắp sân, sáng lấp lánh như một bầu trời rẻ tiền. " + ban().ten + " thức tới khuya để nhặt, bảo là dọn rác.", [["Danh vọng +2", 1], ["Máu đầy", 1]]); }
      if (c === "luyen") { L().vv.atk = (L().vv.atk || 0) + 3; L().mau = Math.min(L().mau, 0.85); return xong("Chiêu thứ chín trăm, tay ngươi tự đi, đầu không còn kịp nghĩ. Trời sáng lúc nào không biết.", [["Công kích +3% vĩnh viễn", 1], ["Vào trận còn 85% máu", 0]]); }
      n.so = 1; return xong("Sổ đấu của " + k.ten + " dày ba tập, trận nào cũng thắng, và trận nào cũng mở đầu bằng cùng một chiêu. Ngươi đọc lại dòng ấy năm lần.", [["Biết trước đường kiếm của " + k.ten, 1]]);
    },
    dai(v) {
      const b = ban(), k = ke(), n = nm(); L().mau = Math.max(L().mau, 0.7);
      if (v === 0) { const gt = pick(["m", "f"]); return danh({ ten: "Đồng khoá " + G.tenNg(gt), anh: pick(C.MAT[gt]), lv: lv(), loai: "ban" }, 3, "nmDai", [0]); }
      if (v === 1) return danh({ ten: b.ten, anh: b.anh, bienId: b.id, lv: b.lv, loai: "ban" }, 3, "nmDai", [1]);
      if (v === 2) { if (may(60)) { n.vong = 2; than(b.id, 10); return kq("Bao. Búa. Cả sân im lặng nhìn hai kẻ ngốc. " + b.ten + " thua, vỗ tay to nhất. Trọng tài ghi vào sổ: \"Thắng, bằng cách riêng.\"", [["Vào chung kết", 1], ["Thân hơn với " + b.ten, 1]], { bg: "vodai" }); } n.hang = 3; than(b.id, 14); n.b++; return ketDai("Ngươi ra kéo. " + b.ten + " ra búa, rồi ngẩn ra vì mình thắng. Hai đứa ôm nhau giữa đài, trọng tài phải tới tách ra."); }
      if (v === 4) { L().lt += 150; n.hang = 2; n.b++; G.than("linhnhi", -12); than(k.id, 10); return ketDai("Ngươi ngã ở chiêu thứ ba, ngã rất khéo. " + k.ten + " giơ kiếm nhận tiếng hoan hô. Dưới đài, Đường Linh Nhi không vỗ tay. Con bé nhìn ngươi, rồi bỏ đi.", [["Linh thạch +150", 1], ["Đường Linh Nhi buồn vì ngươi", 0]]); }
      return danh({ ten: k.ten, anh: k.anh, bienId: k.id, lv: k.lv, loai: "ban", tinh: 1 }, mucKe(), "nmDai", [3]);
    },
    nui(id) {
      const n = nm(); n.xong = 1; if (!id) { if (n.tan) { L().van += 2; return kq("Ngươi gấp mảnh da dê, nhét vào trong áo. Đường còn đó, chân ngươi cũng còn đó.", [["Khí vận +2", 1], ["Từ giờ muốn đi đâu tuỳ ngươi", 1]]); } cong(20); return kq("Trưởng lão nhún vai, cuộn bản đồ lại. \"Ở lại cũng được. Sân còn nhiều lá.\"", [["Cống hiến +20", 1], ["Từ giờ muốn đi đâu tuỳ ngươi", 1]]); }
      const p = W.noiId(id); if (p) p.an = 0; n.toi = id; const v = p ? p.ten : "nơi ấy";
      return kq((n.tan ? "Ngươi khoác túi lên vai. " + ban().ten + " đứng ở đầu thôn, không vẫy tay, chỉ đứng." : ban().ten + " tiễn ngươi tới bậc đá cuối cùng, dúi cho ba viên đan và một câu: \"Đừng chết. Ta còn nợ ngươi một trận.\"") + " Đường tới " + v + " bắt đầu từ chỗ hết bóng cây.", [["Biết chỗ: " + v, 1], ["Từ giờ muốn đi đâu tuỳ ngươi", 1]].concat(n.tan ? [] : G.ap("dan:hoixuan dan:tukhi")), { ai: "ng:" + n.ban });
    },
    tan0(c) { const b = ban(); if (c === "san") return danh({ ten: "Lợn Lòi Răng Vàng", anh: "q_lang", h: "tho", lv: lv(), loai: "yeu" }, 3, "nmLang", []); troi(1); than(b.id, 10); return c === "vac" ? xong("Hai mươi bao muối, bốn mươi dặm. Tới nơi ngươi vẫn đứng thẳng, chủ hàng nhìn ngươi lâu hơn nhìn hàng. \"Lần sau cần người, ta gọi.\"", G.ap("lt+90").concat([["Lịch luyện +5", 1]], ll(5))) : xong("Lão dạy ngươi thở vào bằng mũi trái, thở ra bằng... lão quên mất. Nhưng đêm đó nằm xuống, bụng ngươi ấm như có ai nhóm một đốm lửa nhỏ.", G.ap("xp+25").concat([["Lịch luyện +3", 1]], ll(3))); },
    tan2(c) { const k = ke(); if (c === "danh") return danh({ ten: k.ten, anh: k.anh, bienId: k.id, lv: k.lv, loai: "ban" }, 3, "nmCo", []); troi(1); if (c === "di") return xong("Ngươi cuốn chiếu, đi ngược lên thượng nguồn. Chỗ mới gió hơn, yên hơn, và không có cờ.", [["Lịch luyện +8", 1]].concat(ll(8))); return may(65) ? xong("Sáng hôm sau cả tông môn ấy ngồi thiền quanh một cái chuồng trâu, thấy linh khí có mùi lạ mà không ai dám nói ra.", G.ap("danhvong+3 van+1").concat([["Chỗ cũ lại là của ngươi", 1]])) : xong("Con trâu ăn mất lá cờ. Bọn họ tìm ra ngươi nhờ con trâu.", [["Máu còn 60%", 0]].concat(mau(0.6))); },
    tan3(c) { if (c === "danh") return danh({ ten: "Tay đấm bến sông " + G.tenNg("m"), anh: "caibang", lv: lv() + 1, loai: "ban" }, 2, "nmBen", []); troi(0.5); return may(70) ? xong("Người thắng vui, người thua vui vì được xem đánh nhau, còn ngươi đếm tiền. Trên đời có những nghề lành như vậy.", G.ap("lt+120")) : xong("Có người đặt hết vào kẻ yếu nhất, và kẻ yếu nhất thắng. Ngươi trả tiền, học được một bài đắt.", [["Mất 60 linh thạch", 0], ["Lịch luyện +6", 1]].concat(ll(6), (bot(60), []))); },
  };
  const ll = (x) => { L().ll = (L().ll || 0) + x; return []; }, cong = (x) => { L().cong += x; return []; }, mau = (x) => { L().mau = Math.min(L().mau, x); return []; };
  G.nmChon = (b, c) => (nm() && !nm().xong && XL[b] ? XL[b](c) : G.tiep());

  function ketDai(txt, them) {
    const n = nm(), h = n.hang, b = ban(), k = ke(), ch = (them || []).slice(); troi(1); L().mau = 1; L().thuong = 0;
    if (h === 1) { cong(60); ch.push(["Khôi thủ ngoại môn, cống hiến +60", 1], ...G.ap("do:r1 danhvong+12 lt+200")); k.qh = Math.min(k.qh, -15); if (!T().ng.some((p) => p.dt === 1)) k.dt = 1; ch.push([k.ten + " ghi thù trận này", 0]); G.ghi("Khôi thủ ngoại môn đại bỉ, hạ " + k.ten + "."); W.tin(L().ten + " đoạt khôi thủ ngoại môn đại bỉ.", 1); G.ap("tp"); }
    else if (h === 2) { cong(30); ch.push(["Á khôi, cống hiến +30", 1], ...G.ap("do:r danhvong+5 lt+120")); G.ghi("Về nhì ở ngoại môn đại bỉ, sau " + k.ten + "."); if (!n.cam) { k.thangTa = 1; ch.push([k.ten + " sẽ còn nhắc trận này", 0]); } }
    else if (h === 3) { cong(15); ch.push(["Hạng ba, cống hiến +15", 1], ...G.ap("danhvong+3 lt+80")); G.ghi("Hạng ba ngoại môn đại bỉ."); }
    else { cong(6); ch.push(["Dừng ở vòng một, cống hiến +6", 1], ["Lịch luyện +10", 1]); ll(10); G.ghi("Thua ngay vòng một đại bỉ. " + b.ten + " bao một bữa rượu."); }
    return kq(txt, ch, Object.assign({ bg: "vodai", to: h === 1 ? 1 : 0 }, h === 1 ? {} : aiTrong(txt) ? { ai: aiTrong(txt) } : {}));
  }
  /* kết quả trận */
  const sau = W.sau, thua = W.thuaRoi, chay = W.chayRoi;
  sau.nmPhong = (d, ch, id) => { than(id, 6); nm().b++; L().danhvong++; return kq("Ngươi nằm giường, " + d.ten + " nằm đất. Nửa đêm nghe " + (ban().gt === "f" ? "nàng" : "hắn") + ' lầm bầm: "Mai đánh lại." Ngươi ném xuống cho một cái chăn. Sáng ra có một người áo gấm giẫm ngang gối ngươi mà đi: ' + ke().ten + ", kẻ cả khoá đang gọi là thiên tài.", ch.concat([["Danh vọng +1", 1]])); };
  thua.nmPhong = (d, id) => { than(id, 8); nm().b++; };
  sau.nmBao = (d, ch) => { nm().b++; than(ban().id, 12); return kq("Cái bao rơi xuống, linh thạch của cả dãy đổ ra sàn. Ngươi trả lại từng người, giữ phần của ba sư huynh. Từ hôm ấy cuối tháng không ai gõ cửa nữa.", ch.concat(G.ap("lt+60 danhvong+4"))); };
  thua.nmBao = () => { nm().b++; than(ban().id, 10); bot(20); };
  sau.nmLang = (d, ch) => { nm().b++; cong(nm().tan ? 0 : 10); return kq(nm().tan ? d.ten + " ngã xuống, đất rung một cái. Cả thôn ăn thịt ba ngày, ngày nào cũng mời ngươi ngồi chỗ đầu." : "Bầy lang tan vào rừng. Trưởng thôn dúi cho ngươi một rổ trứng, đứa cháu lão dúi thêm một món đồ nhặt được dưới giếng.", ch.concat(G.ap("do:r lt+80 danhvong+3"), nm().tan ? [] : [["Cống hiến +10", 1]])); };
  thua.nmLang = () => { nm().b++; }; chay.nmLang = () => { nm().b++; };
  sau.nmDai = (d, ch, v) => {
    const n = nm(); if (v === 0) { n.vong = 1; return kq("Đối thủ ngã ra khỏi vạch vôi, thở phào như vừa được tha. Ngươi nghe có người ở dưới đọc tên ngươi, đọc sai một chữ.", ch.concat([["Qua vòng một", 1]]), { bg: "vodai" }); }
    if (v === 1) { n.vong = 2; than(ban().id, 8); return kq(ban().ten + " chống tay ngồi dậy, cười, răng dính máu. \"Vào chung kết thì thắng luôn đi, để ta còn khoe là thua người giỏi nhất.\"", ch.concat([["Vào chung kết", 1]]), { bg: "vodai" }); }
    n.hang = 1; n.b++; if (n.cam) L().acdanh += 3; return ketDai(d.ten + " quỳ một gối, tay vẫn nắm kiếm. Cả sân im bặt, rồi vỡ ra như nồi nước sôi. " + (n.cam ? '"Ngươi nuốt lời." "Ừ."' : "Trên khán đài, một vị trưởng lão đánh rơi chén trà."), ch);
  };
  thua.nmDai = (d, v) => { const n = nm(); n.hang = v === 0 ? 4 : v === 1 ? 3 : 2; n.b++; n.thuaDai = 1; };
  chay.nmDai = (v) => thua.nmDai({}, v);
  sau.nmCo = (d, ch) => { nm().b++; ke().qh = Math.min(ke().qh, -15); return kq("Lá cờ gãy làm đôi. " + d.ten + " lùi một bước, rồi hai bước, rồi quay đầu. \"Ngươi tên gì?\" Đó là lần đầu có người tông môn hỏi tên ngươi.", ch.concat(G.ap("danhvong+5"))); };
  thua.nmCo = () => { nm().b++; };
  sau.nmBen = (d, ch) => { nm().b++; than(ban().id, 15); return kq("Hắn rơi xuống nước, bắn ướt ba hàng đầu. " + ban().ten + " ôm chân ngươi khóc, vừa khóc vừa đếm tiền.", ch.concat(G.ap("lt+220 danhvong+4"))); };
  thua.nmBen = () => { nm().b++; bot(40); than(ban().id, 6); };

  /* ---------- nối vào thế giới ---------- */
  W.f.nm = () => {
    const l = L(), n = l.nm; if (!n || n.xong) return null;
    if (l.tuoi - n.tuoi > 3.2) { n.xong = 1; return kq(n.tan ? "Mấy năm trôi qua, chuyện mùa đầu đã nguội. Người trong thôn vẫn gật đầu với ngươi, như gật với bất cứ ai đi đường." : "Khoá nhập môn của ngươi đã tan từ lâu. Kẻ xuống núi, kẻ lấy vợ, kẻ nằm lại. Trên bảng đại bỉ năm ấy, tên đầu tiên là " + ke().ten + ".", [["Từ giờ muốn đi đâu tuỳ ngươi", 1]]); }
    if (n.thuaDai) { delete n.thuaDai; const b = ban(); return ketDai(n.hang === 2 ? ke().ten + " không cười. " + (ke().gt === "f" ? "Nàng" : "Hắn") + " cúi xuống, nói đủ cho mình ngươi nghe: \"Suýt nữa.\" Ngươi nằm nhìn trời, thấy trời hôm ấy rất cao." : n.hang === 3 ? b.ten + " kéo ngươi dậy, xin lỗi ba lần. Cả sân thấy lạ: chưa ai xin lỗi khi thắng." : "Ngươi xuống đài sau mười hai chiêu. Không ai cười, vì nửa số người ở đây cũng vừa xuống như vậy."); }
    return canh();
  };
  const vt0 = W.viecTai;
  W.viecTai = function (n) { const r = vt0.apply(this, arguments), v = G.nmViec(); if (v && n && n.id === v.noi) r.A.unshift([v.ten, "Năm đầu, " + v.i + "/" + v.n, "nm", [], 0]); return r; };
  root.TKNMON = { canh };
  if (typeof module !== "undefined") module.exports = root.TKNMON;

  (root.TKMOD = root.TKMOD || []).push((U) => {
    const NQ = root.TKNQ; if (!NQ || !NQ.dongMuc) return; const d0 = NQ.dongMuc;
    NQ.dongMuc = function (esc) { const v = G.nmViec(); if (!W.T() || W.T().bc) return d0.apply(this, arguments);
      /* xuống núi rồi thì nhắc chỗ đã chọn tới, cho tới khi đặt chân đến */
      if (!v) { const m = L() && L().nm, p = m && m.xong && m.toi && !m.den && W.noiId(m.toi); if (!p || p.mat) return d0.apply(this, arguments); if (p.th || L().tuoi > m.tuoi + 6) { m.den = 1; return d0.apply(this, arguments); } return '<button class="hmuc nm1" data-a="dichM|n:' + p.id + '"><small>' + (m.tan ? "Ba dấu chéo trên mảnh da dê" : "Chỗ trưởng lão dặn đừng tới") + "</small>Tới " + esc(p.ten) + "</button>"; }
      const n = W.noiDay(), o = n && n.id === v.noi; return '<button class="hmuc nm1" data-a="' + (o ? "viecm|nm" : "dichM|n:" + v.noi) + '"><small>' + esc(v.tan ? "Năm đầu làm tán tu" : "Năm đầu ở " + G.tenTong()) + ", " + v.i + "/" + v.n + "</small>" + esc(o ? v.ten : "Về " + (W.noiId(v.noi) || {}).ten + ": " + v.ten) + "</button>"; };
  });
})(typeof window !== "undefined" ? window : globalThis);
