/* Thiên Khuyết: kiếp nạn. Hoạ không tự rơi xuống: có nguyên do, có điềm báo, rồi mới nổ.
   Đọc được điềm thì tránh được. Mỗi lúc một chuyện, chừng một chuyện mỗi đại cảnh giới, không rơi đồ để mà cày.
   Kèm: con cái thừa hưởng cha lẫn mẹ, cảnh giới càng cao càng khó có con. */
(function (root) {
  "use strict";
  const G = root.TKG || require("./engine.js"), W = root.TKW || require("./gioi.js"), D = root.TKD || require("./data.js"), X = root.TKX || require("./truyen.js"), Q = root.TKNQ || require("./nhanqua.js");
  const S = () => G.state(), L = () => S() && S().L, T = () => W.T && W.T(), rnd = () => G.rnd(), ri = G.ri, pick = G.pick, kep = (x, a, b) => Math.max(a, Math.min(b, x)), may = (p) => rnd() * 100 < p, so = (x) => G.so(x), kq = (...a) => G.kq(...a), gia = () => G.giaTri();
  const loi = (e) => { if (typeof process !== "undefined" && process.env && process.env.TMLOI) throw e; else if (root.TKLT) root.TKLT.ghiLoi(e, "kiếp nạn"); };
  const H = {}, BAC = ["phe", "tap", "tam", "song", "dibien", "thien", "hondon", "thaiso"], lvTa = () => L().r * 4 + L().t, bac = (lc) => BAC.indexOf(lc);
  const kn = () => { const l = L(); return (l.nan = l.nan || { cho: l.luot + ri(10, 18), xong: {}, n: 0 }); };
  const conSong = () => (L().con || []).filter((c) => !c.chet && !c.di);
  const tnow = (id) => { const p = W.ngId(id); return p && !p.chet ? p : null; };
  const doQuy = () => { const l = L(), mac = Object.values(l.mac); return l.tui.filter((m) => m.ph >= 4).sort((a, b) => b.ph - a.ph || (mac.includes(b.id) ? 1 : 0))[0] || null; };
  const phai = (v) => ({ m: "hắn", f: "nàng" }[v] || "hắn");
  const than = (p) => p && (L().lu.includes(p.q || p.id) || p.nghia);
  const mat = (pt) => { const l = L(), y = Math.round((D.THO[l.r] * pt) / 100); l.thoThem = (l.thoThem || 0) - y; return ["Thọ −" + so(y) + " năm", 0]; };
  /* kẻ địch nguy hiểm thật nhưng không vô vọng: yếu thì còn cửa, mạnh thì vẫn phải đánh tử tế */
  const can = (o) => {
    try {
      const k = { de: 0.12, kho: -0.1 }[S().opt.kho] || 0, lo = 0.4 + k, hi = 0.74 + k, th = (n) => G.thuTran(o, n, { k: "tg", sau: "kn", args: [] }); let p = th(12), i = 0; const k0 = o.kho;
      while (p !== null && p < lo && o.kho > 0.05 && i++ < 9) { o.kho *= lo - p > 0.3 ? 0.68 : 0.87; p = th(12); }
      i = 0; while (p !== null && p > hi && o.kho < k0 * 4 && i++ < 8) { o.kho *= p > 0.93 ? 1.25 : 1.1; p = th(12); }
    } catch (e) { loi(e); }
    return o;
  };
  const dau = (o, tag) => W.danh(can(Object.assign({ loai: "nguoi", h: pick(Object.keys(D.H)), anh: "satthu", tay: 1 }, o, { lv: kep(o.lv, 0, 79) })), "kn", [tag]);
  const xong = (id) => { const k = kn(); k.dang = null; k.xong[id] = (k.xong[id] || 0) + 1; k.n++; k.cho = L().luot + ri(13, 24); };
  /* tránh được */
  const thoat = (id, txt, ch) => { xong(id); return kq(txt, (ch || []).concat([["Kiếp nạn đã qua", 1]])); };
  /* chưa tránh được, chuyện còn tới */
  const treo = (txt, ch, sau) => { const k = kn(); k.dang.no = L().luot + (sau || ri(2, 5)); return kq(txt, ch || []); };

  const N = {
    /* mang ngọc là có tội */
    hoaibich: {
      dk: (l) => (l.hoaiBich !== undefined && l.luot - l.hoaiBich < 40 ? 5 : doQuy() ? 2.4 : l.lt > 5000 * gia() ? 1 : 0),
      mo: () => ({ do: (doQuy() || {}).id }),
      diem: () => ({ bg: "tuulau", txt: "Người bàn bên không uống rượu, chỉ xoay cái chén. Suốt một canh giờ, " + pick(["mắt hắn dừng ở bên hông ngươi bốn lần", "hắn hỏi tiểu nhị ngươi trọ phòng nào, giọng rất tự nhiên", "hắn cười với ngươi hai lần, và cả hai lần đều nhìn vào túi càn khôn trước"]) + ".", ro: "Hắn đang đếm xem ngươi đi một mình hay có bạn." }),
      lua: [["Giấu kỹ, đổi đường, đi vòng", "Mất hai tháng", "giau"], ["Tung tin món ấy là đồ giả", "Trông vào miệng lưỡi", "gia"], ["Bán món quý nhất cho thế lực lớn", "Của đi thay người", "ban"], ["Kệ hắn", "Ai mà chẳng nhìn", "ke"]],
      xu: {
        giau: () => { W.qua(2, 1); return may(76) ? thoat("hoaibich", "Ngươi đi vòng qua hai ngọn núi, thay ba bộ áo, ngủ dưới một cây cầu. Tháng sau nghe tin: có ba người chết ở khúc sông mà đáng lẽ ngươi đã đi qua. Họ giẫm phải bẫy của chính mình.") : treo("Ngươi đi vòng. Tới ngày thứ ba, ngươi thấy lại cái chén ấy, đặt ngay ngắn trên tảng đá giữa đường, còn rượu."); },
        gia: () => { Q.tc && Q.tc("tin", -3); return may(48 + G.st().mi) ? thoat("hoaibich", "Ngươi ngồi giữa quán than thở chuyện bị lừa mua phải hàng giả, than rất to, có rơi lệ. Người bàn bên trả tiền rượu cho ngươi rồi bỏ đi.") : treo("Ngươi than thở rất to. Người bàn bên nghe hết, gật gù, rồi mỉm cười. \"Diễn hay lắm.\""); },
        ban: (k) => { const l = L(), m = l.tui.find((q) => q.id === k.do) || doQuy(); if (!m) return thoat("hoaibich", "Ngươi mở túi ra trước mặt mọi người. Chẳng có gì đáng giá. Người bàn bên đứng dậy, trông hơi giận."); l.tui = l.tui.filter((q) => q !== m); for (const s in l.mac) if (l.mac[s] === m.id) delete l.mac[s]; const f = T().phe.filter((p) => p.k !== "ma" && !p.diet).sort((a, b) => b.luc - a.luc)[0]; if (f) f.qh = kep((f.qh || 0) + 18, -100, 100); return thoat("hoaibich", (f ? f.ten : "Người ta") + " trả giá bằng một nửa, và một tấm lệnh bài. Lúc ngươi bước ra với tấm lệnh bài trên hông, người bàn bên đã không còn ở đó.", [["Mất " + m.ten, 0], ...W.ap("lt+" + 200 * (m.ph + 1)), ...(f ? [["Giao hảo với " + f.ten + " +18", 1]] : [])]); },
        ke: () => treo("Ngươi uống hết bầu rượu, trả tiền, đi ra. Người bàn bên cũng uống hết chén của mình."),
      },
      no: (k) => ({ bg: "dem", txt: "Đèn trong phòng trọ tắt cùng một lúc. Không có gió. Ngoài cửa có ba hơi thở, trên mái có hai. \"Để đồ lại, người đi.\"", lua: [["Ném món quý ra cửa sổ", "Mất đồ, giữ mạng", "nem"], ["Rút vũ khí", "Năm người, một cái cửa", "danh"]] }),
      noXu: { nem: (k) => { const l = L(), m = l.tui.find((q) => q.id === k.do) || doQuy(); if (m) { l.tui = l.tui.filter((q) => q !== m); for (const s in l.mac) if (l.mac[s] === m.id) delete l.mac[s]; } else l.lt = Math.round(l.lt * 0.4); return thoat("hoaibich", "Bên ngoài có tiếng tranh nhau, tiếng chửi, rồi tiếng dao. Bọn chúng giết nhau ngay dưới cửa sổ. Ngươi ngồi trong bóng tối, đếm tới một nghìn mới dám thở.", [[m ? "Mất " + m.ten : "Mất hơn nửa linh thạch", 0]]); }, danh: () => dau({ ten: "Năm kẻ bịt mặt", lv: lvTa() + 1, kho: 1.22, tinh: 1 }, "hoaibich") },
      thua: (k) => { const l = L(), m = l.tui.find((q) => q.id === k.do) || doQuy(); if (m) { l.tui = l.tui.filter((q) => q !== m); for (const s in l.mac) if (l.mac[s] === m.id) delete l.mac[s]; return [["Mất " + m.ten, 0]]; } return []; },
    },
    /* cây cao hơn rừng */
    thientai: {
      dk: (l) => (l.r < 7 && bac(l.lc) >= 4 ? 4 : l.r < 9 && l.danhvong > 60 + l.r * 40 ? 2 : 0),
      diem: () => ({ bg: "phongtra", txt: "Có người mời trà. Ông ta khen linh căn của ngươi, khen cả tuổi của ngươi, rồi hỏi ngươi sinh giờ nào, có anh em không, thường tu luyện ở đâu. " + pick(["Ông ta ghi lại hết, chữ rất đẹp.", "Trà ngon. Ông ta không uống."]), ro: "Người ta chỉ hỏi kỹ như thế khi sắp khắc bia." }),
      lua: [["Cố ý thua một trận trước mặt mọi người", "Mất danh vọng, bớt chói mắt", "thua"], ["Nhờ trưởng bối ra mặt", "Phải có tông môn, hoặc người thân tới mức chịu ra tay", "nho"], ["Đi thật xa, đổi tên", "Hai năm", "di"], ["Uống trà", "Thiên tài thì phải quen", "ke"]],
      xu: {
        thua: () => { const l = L(), d = Math.round(l.danhvong * 0.4); l.danhvong -= d; return may(80) ? thoat("thientai", "Ngươi để một kẻ kém hơn hai bậc đánh văng khỏi đài. Cả quảng trường cười. Người mời trà gấp sổ lại, gạch một cái tên.", [["Danh vọng −" + d, 0]]) : treo("Ngươi ngã rất thật. Chỉ có một người không cười, và đó là người mời trà.", [["Danh vọng −" + d, 0]]); },
        nho: () => { const l = L(), p = T().ng.filter((q) => !q.chet && W.qh(q) >= 45 && q.lv >= lvTa()).sort((a, b) => b.lv - a.lv)[0]; if (!l.tong && !l.tm && !p) return treo("Ngươi nghĩ xem nên nhờ ai. Nghĩ hết một đêm. Danh sách trống trơn."); return may(86) ? thoat("thientai", (p ? p.ten : "Trưởng lão trong tông") + " đi uống trà với người ấy, đúng một chén. Lúc về chỉ nói: \"Xong rồi. Sau này ai mời trà thì gọi ta đi cùng.\"", [], p) : treo((p ? p.ten : "Trưởng lão") + " đi, rồi về, tay áo có vết rách. \"Kẻ đứng sau hắn không đơn giản. Ngươi cẩn thận.\""); },
        di: () => { W.qua(24, 1); if (L().lyDo) return G.tiep(); return may(90) ? thoat("thientai", "Hai năm làm phu khuân vác ở một bến sông, tên là A Tam. Tới lúc quay về, người mời trà đã chết, trong một vụ khác, vì hỏi giờ sinh của người khác.") : treo("Hai năm làm A Tam. Một buổi sáng, có người gọi ngươi bằng tên thật."); },
        ke: () => treo("Trà rất ngon. Ngươi trả lời hết các câu hỏi, còn sửa giúp ông ta một chữ viết sai."),
      },
      no: () => ({ bg: "phongtra", txt: "Tiệc mừng công. Mọi người nâng chén chúc ngươi, thiên tài trăm năm có một. Chén của ngươi có một vệt dầu rất mỏng trên mặt rượu.", lua: [["Đánh rơi chén", "Lộ mặt nhau tại chỗ", "roi"], ["Uống cạn, rồi vận công ép độc", "Dựa vào thân thể", "uong"]] }),
      noXu: { roi: () => dau({ ten: "Sát thủ Vô Danh Lâu", lv: lvTa() + 2, kho: 1.15, tinh: 1 }, "thientai"), uong: () => { const l = L(); if (may(32 + (l.danMien ? 60 : 0) + Math.min(20, (l.vv.hp || 0) / 6))) return thoat("thientai", "Độc đi tới tim thì dừng. Ngươi nhổ ra một ngụm máu đen vào chính chén rượu ấy, đẩy sang cho người đã rót. Hắn nhìn chén, nhìn ngươi, rồi quỳ xuống.", W.ap("danhvong+15")); G.matMenh("bị đầu độc ngay trong tiệc mừng công"); xong("thientai"); if (l.lyDo) return G.tiep(); l.danDoc = (l.danDoc || 0) + 50; return kq("Ngươi nghe tiếng nhạc nhỏ dần. Người cuối cùng còn cười với ngươi là người đã rót rượu.", [["Mệnh hồn −1", 0], ["Đan độc +50", 0]]); } },
    },
    /* bạn hỏi hơi nhiều */
    phanboi: {
      dk: () => { const a = T().ng.filter((p) => !p.chet && !p.q && !than(p) && W.qh(p) >= 25 && W.qh(p) < 75 && p.lv >= lvTa() - 6); return a.length ? 2 : 0; },
      mo: () => { const a = T().ng.filter((p) => !p.chet && !p.q && !than(p) && W.qh(p) >= 25 && W.qh(p) < 75 && p.lv >= lvTa() - 6), p = pick(a); return { ng: p.id, gian: may(p.tam === "gian" || p.tam === "tham" ? 85 : 50) ? 1 : 0 }; },
      diem: (k) => { const p = tnow(k.ng); return p && { ai: "ng:" + p.id, bg: "phongtra", txt: p.ten + " tới chơi, mang theo rượu. Uống tới chén thứ ba thì hỏi vu vơ: \"" + pick(["Dạo này ngươi bế quan ở đâu? Để ta biết đường mà canh cho.", "Trận pháp quanh nhà ngươi ai dựng thế? Có chỗ nào hở không, ta coi giúp.", "Nếu ngươi có mệnh hệ gì, đồ đạc để lại cho ai?"]) + "\"", ro: k.gian ? "Tay " + phai(p.gt) + " cầm chén rất vững. Người say không cầm chén như thế." : "Câu hỏi thì lạ, nhưng mắt " + phai(p.gt) + " chỉ có lo lắng." }; },
      lua: [["Kể thật", "Bạn bè với nhau", "tin"], ["Chỉ một chỗ giả, rồi nấp xem", "Thử lòng", "thu"], ["Hỏi thẳng: ai sai ngươi tới?", "Nếu nhầm thì mất bạn", "hoi"]],
      xu: {
        tin: (k) => { const p = tnow(k.ng); if (!k.gian) { if (p) W.themQh(p, 16); return thoat("phanboi", "Ngươi kể hết. Nửa tháng sau, có kẻ mò tới chỗ ngươi bế quan, và người chặn hắn ngoài cửa, mình đầy vết thương, là " + (p ? p.ten : "người bạn ấy") + ".", p ? [[p.ten + " thân hơn", 1]] : []); } return treo("\"Vậy ta yên tâm rồi.\" " + (p ? p.ten : "Người ấy") + " vỗ vai ngươi, uống cạn chén."); },
        thu: (k) => { const p = tnow(k.ng); W.qua(0.5, 1); if (L().lyDo) return G.tiep(); if (k.gian) { suKy("phan", p); if (p) { W.themQh(p, -90); } return thoat("phanboi", "Đêm thứ tư, " + (p ? p.ten : "người ấy") + " dẫn theo sáu người tới chỗ giả, đào tung cả lên. Ngươi ngồi trên cây nhìn xuống, thấy trong ngực trống đi một khoảng.", [["Đã biết ai là ai", 1], ...W.ap("ll+6")]); } if (p) W.themQh(p, 6); return thoat("phanboi", "Bốn đêm không ai tới. Đêm thứ năm, " + (p ? p.ten : "người ấy") + " tới một mình, đặt trước cửa chỗ giả một bình rượu và một cái áo ấm. Ngươi ngồi trên cây, thấy mình rất tệ.", W.ap("ll+4")); },
        hoi: (k) => { const p = tnow(k.ng); if (k.gian && may(65)) { if (p) W.themQh(p, -70); return thoat("phanboi", (p ? p.ten : "Người ấy") + " đặt chén xuống. Im rất lâu. \"Họ giữ mẹ ta.\" Rồi đứng dậy, đi ra, để quên thanh kiếm. Không phải để quên.", W.ap("ll+6")); } if (p) W.themQh(p, k.gian ? -20 : -38); return k.gian ? treo("\"Ngươi say rồi.\" " + (p ? p.ten : "Người ấy") + " cười. Cười hơi sớm một nhịp.") : thoat("phanboi", (p ? p.ten : "Người ấy") + " nhìn ngươi như nhìn người lạ. Bầu rượu còn quá nửa, không ai uống nữa.", p ? [[p.ten + " đau lòng", 0]] : []); },
      },
      no: (k) => { const p = tnow(k.ng); return { bg: "bequan", ai: p ? "ng:" + p.id : undefined, txt: "Ngươi đang vận công tới chỗ hiểm nhất thì cửa mở. Người bước vào có chìa khoá. \"Xin lỗi,\" " + (p ? p.ten : "người ấy") + " nói, và giọng nghe thật lòng.", lua: [["Bỏ dở công phu, đỡ nhát kiếm", "Kinh mạch bị thương, nhưng còn tay để đánh", "do"], ["Không động, để " + (p ? phai(p.gt) : "hắn") + " tự quyết", "Đánh cược vào chút tình cũ", "cuoc"]] }; },
      noXu: { do: (k) => { const p = tnow(k.ng), l = L(); l.tat = Math.min(4, (l.tat || 0) + 1); l.mau = Math.min(l.mau, 0.7); return dau({ ten: p ? p.ten : "Kẻ phản bội", anh: p && p.anh, bienId: p && p.id, lv: Math.max(lvTa(), p ? p.lv : 0) + 1, kho: 1.05 }, "phanboi"); }, cuoc: (k) => { const p = tnow(k.ng); if (may(p ? 20 + W.qh(p) * 0.4 : 30)) { if (p) W.themQh(p, 20); return thoat("phanboi", "Mũi kiếm dừng cách gáy ngươi một tấc. Rồi có tiếng kiếm rơi, tiếng người ngồi bệt xuống. \"Ta không làm được.\" Hai người ngồi như thế tới sáng.", W.ap("ll+8 xp+20")); } G.matMenh("bị " + (p ? p.ten : "bạn") + " đâm sau lưng"); if (p) W.themQh(p, -100); xong("phanboi"); if (L().lyDo) return G.tiep(); return kq("Lạnh. Rồi nóng. " + (p ? p.ten : "Người ấy") + " rút kiếm ra, chùi rất kỹ, đắp chăn cho ngươi rồi mới đi. Nếu tim ngươi không lệch sang phải nửa tấc thì đêm ấy đã là đêm cuối.", [["Mệnh hồn −1", 0]]); } },
    },
    /* đứa trẻ giữa chợ */
    nocu: {
      dk: (l) => (((l.ng || {}).sat || []).length >= 2 || l.acdanh > 25 ? 3 : 0),
      mo: (l) => ({ ten: G.tenNg(may(70) ? "m" : "f"), cha: pick(((l.ng || {}).sat || []).filter(Boolean).concat(["một người ngươi không còn nhớ tên"])) }),
      diem: (k) => ({ bg: "pho", txt: "Giữa chợ có một đứa trẻ chừng mười tuổi đứng nhìn ngươi. Nó không khóc, không chạy. Nó nhìn như đang học thuộc lòng. Hỏi tên, nó đáp: \"" + k.ten + ". Cha ta là " + k.cha + ".\"", ro: "Nó đã nhớ xong mặt ngươi rồi." }),
      lua: [["Nói thật với nó: ta giết cha ngươi", "Rồi để nó tự chọn", "that"], ["Nuôi nó ăn học, giấu tên", "Tốn tiền, tốn năm", "nuoi"], ["Nhổ cỏ tận gốc", "Không ai trách được ngươi, trừ ngươi", "giet"], ["Quay đi", "Trẻ con chóng quên", "ke"]],
      xu: {
        that: (k) => { Q.tc && Q.tc("tin", 5); return may(52) ? thoat("nocu", "Nó nghe hết, gật đầu. \"Ta biết. Ta chỉ muốn xem ngươi có dám nói không.\" Mười năm sau, " + k.ten + " gửi cho ngươi một lá thư, trong thư chỉ có một chữ: \"Thôi.\"", W.ap("van+2 ll+6")) : treo("Nó nghe hết, gật đầu, cúi chào rất lễ phép. \"Vậy mười năm nữa ta tới tìm.\"", [], ri(5, 9)); },
        nuoi: (k) => { const l = L(), g = Math.min(l.lt, Math.round(260 * gia())); l.lt -= g; Q.tc && Q.tc("thien", 5); return may(82) ? thoat("nocu", k.ten + " lớn lên thành một thầy lang. Có lần nó chữa cho ngươi, bắt mạch rất lâu, rồi nói: \"Ta biết ngươi là ai từ năm mười hai tuổi. Uống thuốc đi, kẻo nguội.\"", [["Linh thạch −" + so(g), 0], ...W.ap("van+3 hoi+100")]) : treo("Nó học rất giỏi, nhất là kiếm. Thầy dạy viết thư khen, và hỏi có phải nó có thù với ai không.", [["Linh thạch −" + so(g), 0]], ri(5, 9)); },
        giet: () => { W.nghiep("sat", "một đứa trẻ"); Q.tc && Q.tc("thien", -14); const l = L(); l.ma = (l.ma || 0) + 14; return thoat("nocu", "Không ai thấy. Chợ vẫn đông. Từ hôm ấy, đêm nào ngươi cũng nghe có người đứng ngoài cửa, cao chừng ngang hông.", [...W.ap("acdanh+14 van-4"), ["Tâm ma dày thêm", 0]]); },
        ke: () => treo("Ngươi đi được một đoạn, ngoái lại. Nó vẫn đứng đó, môi mấp máy, như đang đếm bước chân ngươi.", [], ri(5, 9)),
      },
      no: (k) => ({ bg: "dem", txt: "Một thanh niên áo vải chặn giữa đường, kiếm đã tuốt. \"" + k.ten + ". Con của " + k.cha + ". Ngươi còn nhớ cái chợ ấy không?\" Kiếm trong tay hắn rất vững. Hắn đã luyện đúng một chiêu, suốt từng ấy năm.", lua: [["Đỡ chiêu", "Chiêu ấy sinh ra để giết ngươi", "danh"], ["Buông kiếm, để hắn đâm", "Nợ thì trả", "tra"]] }),
      noXu: { danh: (k) => dau({ ten: k.ten, anh: "kiemtre", lv: lvTa() + 2, kho: 1.12, tinh: 1 }, "nocu"), tra: (k) => { const l = L(); if (may(45)) { l.mau = 0.1; l.thuong = 2; return thoat("nocu", "Kiếm đi vào ba tấc thì dừng. Tay hắn run. \"Sao không đỡ?\" Ngươi không trả lời được. Hắn ngồi xuống giữa đường, khóc như đứa trẻ mười tuổi ở chợ hôm ấy.", W.ap("van+4 ll+10")); } G.matMenh("chết dưới kiếm của " + k.ten + ", con của " + k.cha); xong("nocu"); if (l.lyDo) return G.tiep(); return kq("Kiếm xuyên qua lưng. Hắn đứng nhìn một lúc, tra kiếm vào vỏ, nói với khoảng không: \"Cha, xong rồi.\" Hắn không quay lại xem ngươi còn thở hay không.", [["Mệnh hồn −1", 0]]); } },
    },
    /* thuốc uống vào */
    dandoc: {
      dk: (l) => ((l.danDoc || 0) > 55 && !l.danMien ? 5 : 0),
      diem: () => ({ bg: "bequan", txt: "Sáng nay ngươi chải tóc, tóc rụng thành nắm. Móng tay đổi sang màu tro. Soi nước, trong tròng mắt có một sợi chỉ xanh chưa từng thấy.", ro: "Đan độc đã vào tới tuỷ. Thêm một viên nữa là nó tự đi tiếp." }),
      lua: [["Nhịn đan, tĩnh dưỡng một năm", "Không vội", "tinh"], ["Tìm danh y", "Đắt, và phải tin người", "thay"], ["Uống thêm, lấy độc trị độc", "Sắp đột phá tới nơi rồi", "uong"]],
      xu: { tinh: () => { W.qua(12, 1); const l = L(); if (l.lyDo) return G.tiep(); l.danDoc = 0; return thoat("dandoc", "Một năm cháo trắng rau luộc. Sợi chỉ xanh nhạt dần, rồi một sáng thì mất hẳn. Ngươi chưa bao giờ thấy cháo trắng ngon tới thế.", [["Đan độc về 0", 1]]); }, thay: () => { const l = L(), g = Math.round(220 * gia()); if (l.lt < g) return treo("Danh y nhìn túi tiền của ngươi, thở dài, kê cho một thang thuốc rẻ tiền. \"Uống cho yên tâm thôi.\""); l.lt -= g; l.danDoc = Math.round(l.danDoc * 0.25); return thoat("dandoc", "Chín mươi chín mũi kim, mũi nào rút ra cũng đen. Danh y lau tay. \"Lần sau thèm thì ăn kẹo.\"", [["Linh thạch −" + so(g), 0], ["Đan độc giảm mạnh", 1]]); }, uong: () => { L().danDoc += 25; return treo("Đắng, cay, rồi tê. Tu vi vọt lên một đoạn. Sợi chỉ xanh trong mắt cũng dài thêm một đoạn.", W.ap("xp+35"), 2); } },
      no: () => ({ bg: "bequan", txt: "Nửa đêm, máu trong người ngươi chảy ngược. Ngươi nghe rõ từng khớp xương tự vặn mình. Trong đan điền, độc và linh lực đang cắn nhau.", lua: [["Phế một phần tu vi để ép độc", "Mất tu vi, mất thọ, giữ mạng", "phe"], ["Cắn răng chịu cho qua", "Hoặc qua, hoặc không", "chiu"]] }),
      noXu: { phe: () => { const l = L(); l.xp = Math.max(0, l.xp - 60); l.danDoc = 0; return thoat("dandoc", "Ngươi tự tay đánh vào đan điền mình. Nghe như đập vỡ một cái bình quý. Độc theo tu vi trôi ra ngoài, nền đá dưới chân cháy đen.", [["Tu vi −60", 0], mat(6), ["Đan độc về 0", 1]]); }, chiu: () => { const l = L(); if (may(42)) { l.danDoc = 0; l.danMien = 1; return thoat("dandoc", "Trời sáng. Ngươi vẫn còn đây, nằm giữa vũng mồ hôi màu xanh. Thứ độc ấy đã thua, và từ nay nó là của ngươi.", [["Từ nay không sợ đan độc", 1], ...W.ap("hp+6")]); } G.matMenh("đan độc công tâm"); xong("dandoc"); if (l.lyDo) return G.tiep(); l.danDoc = 20; return kq("Tim ngươi ngừng lúc canh tư, đập lại lúc canh năm. Một canh giờ ở giữa, ngươi không nhớ được gì, và cũng không muốn nhớ.", [["Mệnh hồn −1", 0]]); } },
    },
    /* chim bay đi hết */
    lodat: {
      mo: () => { suKy("nui", null, { ten: "ngọn núi", gt: "m" }); return {}; },
      dk: () => { const t = T(); return ["nui", "tuyet", "ma"].includes(W.dat(t, t.x, t.y)) ? 1.6 : 0; },
      diem: () => ({ bg: "nui", txt: "Chim trên núi bay đi hết trong một buổi sáng. Chuột chạy ngang chân ngươi, không con nào thèm tránh. Dưới chân núi có một xóm nhỏ, khói bếp vẫn lên đều.", ro: "Ngọn núi này không trụ qua nổi đêm nay." }),
      lua: [["Đi ngay", "Chim khôn hơn người", "di"], ["Xuống xóm, giục từng nhà chạy", "Không biết còn bao lâu", "cuu"], ["Ở lại xem có gì", "Đất nứt thì lộ ra của", "o"]],
      xu: { di: () => thoat("lodat", "Đi được hai dặm, mặt đất sau lưng gầm lên. Ngươi quay lại, chỉ còn bụi. Khói bếp thì không còn.", W.ap("ll+5 van-1")), cuu: () => { Q.tc && Q.tc("thien", 6); const l = L(); if (may(70)) { l.mau = Math.min(l.mau, 0.4); return thoat("lodat", "Nhà cuối cùng có một bà cụ nhất định không đi nếu thiếu con gà. Ngươi cõng bà, bà ôm gà, núi đổ ngay sau gót. Cả xóm quỳ xuống. Con gà thì mổ ngươi một cái.", W.ap("danhvong+14 van+4 ll+8")); } G.matMenh("chết vùi dưới núi, tay còn đỡ một cây xà nhà"); xong("lodat"); if (l.lyDo) return G.tiep(); return kq("Ngươi đỡ cây xà cho người cuối cùng chui ra. Rồi cây xà không đỡ ngươi. Ba ngày sau, cả xóm dùng tay không đào ngươi lên.", [["Mệnh hồn −1", 0], ...W.ap("danhvong+20 van+5")]); }, o: () => { const l = L(); if (may(40)) return thoat("lodat", "Núi nứt làm đôi, trong khe lộ ra một vỉa tinh kim sáng loá. Ngươi vơ được mấy khối trước khi khe khép lại, suýt nữa thì kẹp mất tay.", W.ap("nl:tinh+5 nl:ngoc+3 mau-30")); l.thuong = 2; G.matMenh("bị núi vùi"); xong("lodat"); if (l.lyDo) return G.tiep(); return kq("Của thì có lộ ra. Ngươi còn kịp nhìn thấy nó, đẹp thật, trước khi trời tối sầm lại từ phía trên.", [["Mệnh hồn −1", 0]]); } },
    },
    /* người đội tên ngươi */
    giamao: {
      dk: (l) => (l.danhvong > 30 && l.r >= 1 ? 1.6 : 0),
      mo: () => { const f = T().phe.filter((p) => !p.diet && p.k !== "ma"); return { phe: (pick(f) || {}).id }; },
      diem: (k) => { const f = W.pheId(k.phe); return { bg: "pho", txt: "Trên cửa thành dán một tờ cáo thị còn ướt hồ. Người trong tranh là ngươi. Tội danh: diệt môn một nhà mười bảy người, thuộc hạ của " + (f ? f.ten : "một thế lực lớn") + ". Đêm ấy ngươi đang ngủ, một mình, không ai làm chứng.", ro: "Người vẽ tranh vẽ cả cái nốt ruồi mà ngươi mới có tháng trước. Kẻ giả mạo ở rất gần." }; },
      lua: [["Tới tận cửa, nói cho rõ", "Đi một mình vào hang cọp", "den"], ["Lần theo kẻ giả", "Hắn sẽ còn ra tay", "tim"], ["Trốn", "Đợi cho nguội", "tron"]],
      xu: { den: (k) => { const f = W.pheId(k.phe), l = L(); if (may(40 + G.st().mi + (f ? Math.max(0, f.qh) * 0.4 : 0))) { if (f) f.qh = kep(f.qh + 15, -100, 100); return thoat("giamao", "Ngươi bước vào giữa ba trăm thanh kiếm, tay không. \"Nếu là ta, ta tới đây làm gì?\" Im lặng rất lâu. Rồi có người kê cho ngươi một cái ghế.", f ? [["Giao hảo với " + f.ten + " +15", 1]] : []); } l.mau = Math.min(l.mau, 0.35); if (f) f.qh = kep(f.qh - 20, -100, 100); return treo("Không ai nghe. Ngươi chém mở đường máu mà ra, và giờ thì đúng là có người chết vì ngươi thật.", [["Bị thương nặng", 0], ...(f ? [["Giao hảo với " + f.ten + " −20", 0]] : [])]); }, tim: () => { W.qua(1.5, 1); if (L().lyDo) return G.tiep(); return may(55) ? dau({ ten: "Kẻ đội mặt ngươi", anh: L().anh, dm: L().dm, lv: lvTa(), kho: 1.08, ta: 1 }, "giamao") : treo("Một tháng rưỡi, ba lần tới chậm. Lần nào hắn cũng để lại một chén trà, đúng loại ngươi hay uống."); }, tron: (k) => { const f = W.pheId(k.phe); if (f) f.qh = kep(f.qh - 30, -100, 100); return treo("Ngươi trốn. Với người ta, trốn nghĩa là nhận.", f ? [["Giao hảo với " + f.ten + " −30", 0]] : []); } },
      no: (k) => { const f = W.pheId(k.phe); return { bg: "chien", txt: "Bốn phía đều có người. " + (f ? f.ten : "Họ") + " mang tới một vị trưởng lão đã trăm năm không xuống núi. \"Mười bảy mạng. Ngươi trả một là lãi rồi.\"", lua: [["Đánh ra", "Không ai nghe nữa", "danh"], ["Tự chặt một tay thề", "Mất thọ nguyên, mất sức, may ra họ tin", "the"]] }; },
      noXu: { danh: () => dau({ ten: "Trưởng lão chấp pháp", anh: "dosi", lv: lvTa() + 3, kho: 1.12, tinh: 1 }, "giamao"), the: () => { const l = L(); l.tat = 4; if (may(75)) return thoat("giamao", "Máu rơi xuống đất, thành một chữ \"oan\" không ai viết. Vị trưởng lão cúi xuống nhìn rất lâu, rồi phất tay. Mùa sau, kẻ giả bị bắt ở một nơi khác. Tay ngươi mọc lại, chậm.", [mat(7), ["Kinh mạch tổn thương nặng", 0]]); G.matMenh("chết oan dưới mười bảy bài vị"); xong("giamao"); if (l.lyDo) return G.tiep(); return kq("Họ không tin. Họ chôn ngươi cạnh mười bảy nấm mồ kia. Đêm thứ ba, ngươi tự đào mình lên.", [["Mệnh hồn −1", 0], mat(7)]); } },
    },
    /* lão già khen thân thể tốt */
    doatxa: {
      dk: (l) => (l.r >= 3 && l.r <= 12 && bac(l.lc) >= 3 ? 1.8 : 0),
      diem: () => ({ bg: "co", txt: "Một ông lão gầy như que củi xin đi nhờ. Ông ta đi rất chậm, thở rất khó, và mỗi lần ngươi đỡ thì lại nắm tay ngươi lâu hơn cần thiết. \"Xương cốt tốt. Còn trẻ. Tốt lắm.\"", ro: "Ông ta không khen ngươi. Ông ta đang chọn nhà." }),
      lua: [["Xin lỗi, đi nhanh hơn", "Bỏ lại một ông lão giữa đường", "di"], ["Tặng ông ta một viên đan, xem ông ta uống không", "Người sắp chết thì không từ chối đan", "thu"], ["Cõng ông ta", "Thấy tội", "cong"]],
      xu: { di: () => (may(78) ? thoat("doatxa", "Ngươi đi, không ngoái lại. Sau lưng vọng tới tiếng cười, khoẻ khoắn, không giống tiếng người sắp chết.", W.ap("ll+4")) : treo("Đi cả ngày. Tới quán trọ, ông lão đã ngồi sẵn ở đó, đang uống trà.")), thu: () => (may(62) ? thoat("doatxa", "Ông ta nhìn viên đan, không uống, chỉ cười. \"Thông minh nữa. Tiếc thật.\" Rồi người ông ta xẹp xuống, còn lại một bộ áo rỗng.", W.ap("ll+7 xp+15")) : treo("Ông ta uống, khen ngon, rồi xin thêm một viên cho ngày mai.")), cong: () => treo("Ông lão nhẹ bẫng, như chỉ có áo. Suốt dọc đường ông ta gục đầu lên gáy ngươi, thở đều, và mỗi hơi thở lại lạnh hơn một chút.", [], 2) },
      no: () => ({ bg: "bequan", txt: "Ngươi tỉnh dậy và thấy mình đang đứng, tay đang cử động, mà không phải ngươi cử động. \"Đừng giãy,\" giọng ông lão vang lên từ bên trong đầu. \"Hai người ở một nhà thì chật. Ngươi đi đi.\"", lua: [["Đánh nhau trong thức hải", "Trông vào ngộ tính và ý cảnh", "hon"], ["Tự đốt một phần thần hồn", "Cháy cả hai", "dot"]] }),
      noXu: { hon: () => { const l = L(), y = Object.values(l.y || {}).reduce((a, b) => a + (+b || 0), 0), p = 34 + Math.min(20, y * 1.6) + Math.min(12, ((l.v17 || {}).ngo || 0) * 3); if (may(p)) return thoat("doatxa", "Ngươi không đánh. Ngươi chỉ nhớ: mùi khói bếp quê nhà, tên người đầu tiên ngươi thích, lần đầu ngã ngựa. Ông lão không có những thứ ấy để bám vào. Ông ta trôi ra, nhẹ như lúc được cõng.", W.ap("xp+60 ll+10 atk+4")); G.matMenh("bị lão quái đoạt xá"); xong("doatxa"); if (l.lyDo) return G.tiep(); return kq("Ngươi mất chính mình ba tháng. Tới khi giành lại được, tay ngươi đang cầm một đôi đũa, đối diện là một gia đình lạ đang gọi ngươi là cha.", [["Mệnh hồn −1", 0], mat(4)]); }, dot: () => { const l = L(); l.xp = Math.max(0, l.xp - 40); return thoat("doatxa", "Lửa cháy từ giữa trán. Có hai tiếng thét, một tiếng là của ngươi. Sáng ra chỉ còn một.", [["Tu vi −40", 0], mat(8)]); } },
    },
    /* đứa con quá giỏi */
    conthientai: {
      dk: () => { const a = conSong().filter((c) => c.tuoi >= 3 && c.tuoi < 13 && bac(c.lc) >= 4); return a.length ? 4.5 : 0; },
      mo: () => { const c = conSong().filter((q) => q.tuoi >= 3 && q.tuoi < 13 && bac(q.lc) >= 4).sort((a, b) => bac(b.lc) - bac(a.lc))[0]; return { con: c.id }; },
      diem: (k) => { const c = G.con(k.con); return c && !c.chet && { bg: "nhacu", ai: "con:" + c.id, txt: "Người bán kẹo mới tới đầu ngõ cho " + c.ten + " kẹo không lấy tiền, ba hôm liền. " + pick(["Hôm nay ông ta hỏi nó: \"Lúc cháu ngủ, chăn có tự bay lên không?\"", "Kẹo nặn hình con thú, con nào cũng quay đầu nhìn về phía nhà ngươi.", "Ông ta hỏi tên, hỏi tuổi, rồi đo tay nó bằng một sợi chỉ đỏ."]), ro: "Bán kẹo mà tay không dính đường. " + c.ten + " là " + D.LC[c.lc].ten + ", và đã có người biết." }; },
      lua: [["Nói ra ngoài rằng nó chỉ có Ngụy Linh Căn", "Con sẽ buồn", "giau"], ["Gửi nó tới nơi có người mạnh che chở", "Xa con", "gui"], ["Thuê hộ đạo nhân", "Đắt", "ho"], ["Người bán kẹo thôi mà", "", "ke"]],
      xu: {
        giau: (k) => { const c = G.con(k.con); c.than = Math.max(0, (c.than || 0) - 12); return may(72) ? thoat("conthientai", "Ngươi mắng nó trước cả làng rằng tư chất kém, đừng mơ. Đêm ấy " + c.ten + " không ăn cơm. Người bán kẹo thu dọn hàng, đi làng khác. Nhiều năm sau ngươi mới kể cho nó nghe vì sao.", [[c.ten + " giận ngươi", 0]]) : treo("Cả làng tin. Người bán kẹo thì cười. \"Ngụy linh căn mà chăn biết bay à?\"", [[c.ten + " giận ngươi", 0]]); },
        gui: (k) => { const c = G.con(k.con), l = L(), p = T().ng.filter((q) => !q.chet && W.qh(q) >= 40).sort((a, b) => b.lv - a.lv)[0]; if (!p && !l.tong && !l.tm) return treo("Ngươi nghĩ tới từng người quen. Không ai đủ mạnh, hoặc không ai đủ thân."); c.than = Math.max(0, (c.than || 0) - 6); c.lv = Math.min(79, (c.lv || 0) + 2); return may(88) ? thoat("conthientai", c.ten + " đi theo " + (p ? p.ten : "sư môn") + ", đeo cái tay nải to hơn người. Nó không khóc, tới khi khuất sau dốc núi mới khóc, ngươi nghe thấy. Mỗi mùa có một lá thư, chữ mỗi lần một cứng cáp.", [[c.ten + " được dạy dỗ kỹ", 1]]) : treo("Thư về: trên đường đi có người bám theo xe."); },
        ho: (k) => { const l = L(), g = Math.round(300 * gia()); if (l.lt < g) return treo("Hộ đạo nhân nghe giá ngươi trả, lắc đầu, đi mất."); l.lt -= g; return may(82) ? thoat("conthientai", "Hộ đạo nhân là một ông già suốt ngày ngủ gật ngoài hiên. Đêm rằm, ông ta ngủ gật như mọi hôm. Sáng ra, ngoài ngõ có bảy cái xác, xếp ngay ngắn, và một giỏ kẹo.", [["Linh thạch −" + so(g), 0]]) : treo("Hộ đạo nhân bỏ đi giữa đêm, để lại nửa số tiền và một mẩu giấy: \"Ta đánh không lại.\"", [["Linh thạch −" + so(g), 0]]); },
        ke: (k) => { const c = G.con(k.con); return treo(c.ten + " khoe với ngươi cái kẹo hình con hạc. Đẹp thật. Hạc có đúng một mắt."); },
      },
      no: (k) => { const c = G.con(k.con); if (!c || c.chet) return null; const p = keThu(k); return { bg: "dem", ai: "con:" + c.id, txt: "Nhà mở toang. Giỏ kẹo đổ giữa sân. Cuối ngõ, một bóng áo đen xách " + c.ten + " như xách một món hàng. \"Linh căn này để trong nhà ngươi thì phí. " + p.ten + " ta xin.\"", lua: [["Đuổi theo, đánh", "Hắn mạnh hơn ngươi", "danh"], ["Đổi mạng ngươi lấy mạng nó", "Mất một mệnh hồn, con sống", "doi"]] }; },
      noXu: {
        danh: (k) => { const p = tnow(k.ng); return dau({ ten: p ? p.ten : "Kẻ bắt trẻ", anh: p && p.anh, bienId: p && p.id, lv: p ? p.lv : lvTa() + 2, kho: 1.12, tinh: 1 }, "conthientai"); },
        doi: (k) => { const c = G.con(k.con), l = L(), p = tnow(k.ng); G.matMenh("chết thay cho con"); xong("conthientai"); if (p) p.giet = null; c.than = 100; if (l.lyDo) return G.tiep(); return kq("\"Lấy ta đi. Ta tu lâu hơn, hồn dày hơn.\" Hắn cân nhắc, như người ta cân nhắc ở chợ, rồi gật. Lúc ngươi mở mắt lại, " + c.ten + " đang nắm tay ngươi, mắt sưng húp, và từ đó không bao giờ ăn kẹo nữa.", [["Mệnh hồn −1", 0], [c.ten + " còn sống", 1]]); },
      },
      thang: (k) => { const c = G.con(k.con); c.than = Math.min(100, (c.than || 0) + 40); return [[c.ten + " bình an", 1]]; },
      thangTxt: (k) => { const c = G.con(k.con); return "Ngươi đỡ được " + c.ten + " trước khi nó chạm đất. Nó không khóc. Nó hỏi: \"Kẹo có độc không cha?\" Rồi mới khóc."; },
      thua: (k) => { matCon(k); return []; }, thuaCh: 1,
    },
    /* đứa con đã lớn, giỏi, và chưa biết sợ */
    conlon: {
      dk: () => (conSong().some((c) => c.tuoi >= 15 && c.tuoi < 90 && bac(c.lc) >= 4) ? 2.6 : 0),
      mo: () => ({ con: pick(conSong().filter((c) => c.tuoi >= 15 && c.tuoi < 90 && bac(c.lc) >= 4)).id }),
      diem: (k) => { const c = G.con(k.con); return c && !c.chet && { bg: "tuulau", ai: "con:" + c.id, txt: c.ten + " thắng liền chín trận ở đại hội, ngoài phố trẻ con đã đặt vè. Hôm nay nó khoe có người lạ mời đi thám hiểm một động phủ cổ, " + pick(["chia đều, lại còn trả trước.", "chỉ cần nó đi một mình, vì cửa động kén người.", "bản đồ vẽ rất đẹp, mực còn chưa khô hẳn."]), ro: "Động phủ cổ nào lại chờ đúng " + D.LC[c.lc].ten + " tới mở." }; },
      lua: [["Cấm nó đi", "Nó sẽ giận, có khi trốn đi", "cam"], ["Lặng lẽ bám theo", "Tốn hai tháng", "theo"], ["Đưa nó món hộ thân tốt nhất", "Mất một món phẩm cao", "dua"], ["Cho nó đi", "Chim non nào rồi cũng phải bay", "ke"]],
      xu: {
        cam: (k) => { const c = G.con(k.con); c.than = Math.max(0, (c.than || 0) - 14); return may(55) ? thoat("conlon", c.ten + " đập cửa, không nói với ngươi suốt nửa năm. Rồi có tin về: sáu người trẻ đi vào động phủ ấy, linh căn người nào cũng hiếm, và không ai trở ra. Tối đó " + c.ten + " mang rượu sang phòng ngươi, ngồi im.", [[c.ten + " hiểu ra", 1]]) : treo("Sáng ra giường trống không, cửa sổ mở. Trên bàn có mẩu giấy: \"Con lớn rồi.\"", [[c.ten + " trốn đi", 0]], 2); },
        theo: (k) => { const c = G.con(k.con); W.qua(2, 1); if (L().lyDo) return G.tiep(); return may(74) ? thoat("conlon", "Ngươi bám sau ba dặm, ăn lương khô, ngủ trên cây. Tới cửa động, kẻ mời quay lại đếm người, đếm thừa ra một, và nhận ra ngươi là ai. Hắn bỏ chạy. " + c.ten + " đỏ mặt: \"Theo từ bao giờ thế?\"", [[c.ten + " thân hơn", 1]]) : treo("Ngươi mất dấu ở khúc sông. Trên bờ có một vết kéo dài, và một chiếc giày của " + c.ten + ".", [], 1); },
        dua: (k) => { const c = G.con(k.con), l = L(), m = l.tui.filter((q) => q.ph >= 3).sort((a, b) => b.ph - a.ph)[0]; if (!m) return treo("Ngươi lục hết túi, không có món nào đủ tốt để yên tâm. " + c.ten + " cười, xua tay: \"Con đi mấy hôm thôi mà.\""); l.tui = l.tui.filter((q) => q !== m); for (const s in l.mac) if (l.mac[s] === m.id) delete l.mac[s]; c.than = Math.min(100, (c.than || 0) + 15); return may(86) ? thoat("conlon", c.ten + " về, áo rách tươm, " + m.ten + " vỡ làm ba mảnh. Nó đặt ba mảnh lên bàn, xếp lại cho khớp, rồi mới nói được một câu.", [["Mất " + m.ten, 0], [c.ten + " bình an", 1]]) : treo(m.ten + " về nhà trước, một mình, trên mặt có vết máu.", [["Mất " + m.ten, 0]], 1); },
        ke: (k) => { const c = G.con(k.con); return may(25) ? thoat("conlon", c.ten + " về sau bốn tháng, đen đi, gầy đi, ánh mắt khác hẳn. \"Là bẫy. Con tự ra được.\" Nó không kể thêm, ngươi cũng không hỏi.", [[c.ten + " trưởng thành", 1]]) : treo(c.ten + " đi, ngoái lại vẫy tay hai lần. Lần thứ hai ngươi thấy nó còn trẻ quá."); },
      },
      no: (k) => { const c = G.con(k.con); if (!c || c.chet) return null; keThu(k); const p = tnow(k.ng); return { bg: "co", ai: "con:" + c.id, txt: "Trận pháp đã khởi, " + c.ten + " nằm giữa, linh căn đang bị rút ra từng sợi sáng. Người chủ trận ngẩng lên. \"Tới nhanh đấy. " + p.ten + ". Ta chỉ cần nửa canh giờ nữa thôi.\"", lua: [["Phá trận, đánh", "Hắn mạnh hơn ngươi", "danh"], ["Đứng vào trận thay nó", "Mất một mệnh hồn, con sống", "doi"]] }; },
      noXu: {
        danh: (k) => { const p = tnow(k.ng); return dau({ ten: p ? p.ten : "Chủ trận", anh: p && p.anh, bienId: p && p.id, lv: p ? p.lv : lvTa() + 2, kho: 1.12, tinh: 1 }, "conlon"); },
        doi: (k) => { const c = G.con(k.con), l = L(), p = tnow(k.ng); G.matMenh("đứng vào trận thay cho con"); xong("conlon"); if (p) p.giet = null; c.than = 100; if (l.lyDo) return G.tiep(); return kq("Trận nhận người mới, nhả người cũ. Đau như bị rút gân từ tim. Rồi trận quá tải, vỡ. " + c.ten + " cõng ngươi đi ba ngày ba đêm, vừa đi vừa mắng ngươi, vừa mắng vừa khóc.", [["Mệnh hồn −1", 0], [c.ten + " còn sống", 1]]); },
      },
      thang: (k) => { const c = G.con(k.con); c.than = Math.min(100, (c.than || 0) + 40); return [[c.ten + " bình an", 1]]; },
      thangTxt: (k) => { const c = G.con(k.con); return "Trận tắt. Những sợi sáng rụt lại vào người " + c.ten + ". Nó mở mắt, thấy ngươi, nói câu đầu tiên: \"Đừng nói với ai là con khóc nhé.\""; },
      thua: (k) => { matCon(k); return []; },
    },
  };
  function keThu(k) { const p = W.taoNg({ o: (pick(T().noi.filter((n) => !n.mat && ["thanh", "ma", "mon", "gia"].includes(n.k))) || T().noi[0]).id, lv: kep(lvTa() + ri(1, 3), 0, 79), tam: "gian", gt: "m" }); p.muc = W.taoMuc(p); W.themQh(p, -100); k.ng = p.id; return p; }
  /* nữ chính thì con gọi là mẹ */
  const chuan = (s) => (L().gt === "f" ? String(s).replace(/không cha\?/g, "không mẹ?").replace(/gọi ngươi là cha/g, "gọi ngươi là mẹ") : s);

  /* ---------- con bị giết: biết mặt kẻ thù, và có thể đi tìm hắn ---------- */
  const suKy = (...a) => { try { root.TKDK && root.TKDK.su(...a); } catch (e) { loi(e); } };
  function matCon(k) {
    const l = L(), c = G.con(k.con), p = tnow(k.ng); if (!c || c.chet) return; suKy("con", p || { ten: "kẻ lạ mặt", gt: "m" }, { con: c.ten, tuoi: Math.floor(c.tuoi) }); c.chet = 1; c.mat = Math.floor(l.tuoi); if (p) { p.giet = c.ten; W.nho(p, "giet"); }
    G.ghi(c.ten + ", " + D.LC[c.lc].ten + ", bị " + (p ? p.ten : "kẻ lạ mặt") + " giết năm " + so(Math.max(0, Math.floor(c.tuoi))) + " tuổi."); l.ma = (l.ma || 0) + 8;
    const n = p && W.noiId(p.o); if (n) n.an = 0;
    S().hang.push({ k: "kq", giu: 1, bg: "mo", txt: "Ngươi đắp mộ cho " + c.ten + " bằng tay. Mộ nhỏ. " + (c.tuoi < 13 ? "Trong túi áo nó còn nửa cái kẹo." : "Thanh kiếm nó hay đeo, ngươi cắm ở đầu mộ, rồi lại rút ra, đeo lên lưng mình.") + (p ? " Kẻ ra tay tên " + p.ten + ", " + G.canh(Math.floor(p.lv / 4), p.lv % 4) + (n ? ", ở " + n.ten : "") + "." : ""), ch: [[c.ten + " đã mất", 0], ...(p ? [["Mối thù với " + p.ten + ": tìm trong Nhân mạch", 0]] : [])] });
  }
  const chet0 = W.chetNg;
  W.chetNg = function (p, ly) { const r = chet0.apply(this, arguments); try { if (p && p.giet) { const ten = p.giet; p.giet = null; S().hang.push({ k: "kq", giu: 1, bg: "mo", txt: String(ly).includes(L().dao || L().ten) || /ngươi/.test(String(ly)) ? "Ngươi quay lại nấm mồ nhỏ, rót hai chén rượu. " + p.ten + " chết rồi. Ngươi tưởng mình sẽ thấy nhẹ hơn. " + ten + " vẫn không trả lời." : p.ten + " chết rồi, không phải do ngươi. Ngươi đứng trước mộ " + ten + " cả buổi, không biết nên nói câu ấy thế nào.", ch: [["Mối thù đã dứt", 1], ...W.ap("ll+10")] }); L().ma = Math.max(0, (L().ma || 0) - 8); } } catch (e) { loi(e); } return r; };

  /* ---------- máy chạy ---------- */
  const canh = (id, buoc, o) => { const lua = o.lua.map((x) => [x[0], x[1], "knChon", [id, buoc, x[2]]]); return { k: "chon", giu: 1, vi: buoc ? "Kiếp nạn" : "Điềm lạ", nan: 1, bg: o.bg, ai: o.ai, ten: o.ten, txt: chuan(o.txt), lua }; };
  const batDau = (id) => {
    const l = L(), k = kn(), n = N[id], d = (k.dang = Object.assign({ id, b: 0 }, n.mo ? n.mo(l) : {})), o = n.diem(d); if (!o) { k.dang = null; return false; }
    let txt = o.txt; const biet = (l.canhBao || 0) > 0; if (biet) { l.canhBao--; txt += " Lòng ngươi bỗng lạnh đi. " + o.ro; }
    S().hang.push(canh(id, 0, Object.assign({}, o, { txt, lua: n.lua }))); k.cho = l.luot + 99; return true;
  };
  H.batDau = batDau;
  const noRa = () => { const k = kn(), d = k.dang, n = N[d.id], o = n.no(d); if (!o) { xong(d.id); return; } if (d.id === "phanboi") suKy("phan", tnow(d.ng)); else if (["nocu", "doatxa", "giamao"].includes(d.id)) suKy(d.id, null, { ten: d.ten || d.id, gt: "m" }); d.b = 1; d.no = null; S().hang.push(canh(d.id, 1, o)); };
  G.knChon = (id, buoc, key) => {
    const k = kn(), d = k.dang, n = N[id]; if (!d || d.id !== id || !n) return G.tiep(); const fn = buoc ? n.noXu[key] : n.xu[key]; if (!fn) return G.tiep(); d.no = null;
    const r = fn(d); if (r && r.k === "kq") r.txt = chuan(r.txt); if (!buoc && k.dang && k.dang.no === null && !(r && r.k === "tran")) k.dang.no = L().luot + ri(2, 5); return r;
  };
  W.sau.kn = (d0, ch, id) => { const k = kn(), d = k.dang || {}, n = N[id]; const p = d.ng && d0.bienId === d.ng && tnow(d.ng), them = n.thang ? n.thang(d) : [], txt = n.thangTxt ? n.thangTxt(d) : p ? "Ngươi không nhớ mình đã ra chiêu nào. " + p.ten + " nằm đó, mắt còn mở, tay vẫn nắm cái bầu rượu hai người hay uống chung." : d0.ten + " ngã xuống, và trước khi tắt thở còn kịp nói một câu: \"" + pick(["Không phải chỉ có mình ta đâu.", "Hoá ra... là thế này.", "Người thuê ta... trả rẻ quá."]) + "\""; xong(id); if (p) W.chetNg(p, "chết dưới tay " + (L().dao || L().ten)); return kq(chuan(txt), ch.filter((c) => !/linh thạch/i.test(c[0])).concat(them, W.ap("ll+8 danhvong+4"), [["Kiếp nạn đã qua", 1]])); };
  W.thuaRoi.kn = (d0, id) => { const k = kn(), d = k.dang, n = N[id]; if (d && n && n.thua) n.thua(d); xong(id); };
  W.chayRoi.kn = (d0, id) => { const k = kn(); if (k.dang && k.dang.con) { matCon(k.dang); xong(id); } else if (k.dang) k.dang.no = L().luot + ri(2, 4); };

  const DAY = { it: 0.55, khong: 0.4 }, KHO = { de: 0.55, kho: 1.3 };
  const nhip = () => {
    const l = L(), t = T(); if (!l || l.lyDo || !l.tgs || !t || t.bc || l.vtc || l.r < 1 || (l.nm && l.nm.b !== undefined && G.nmViec && G.nmViec())) return; const k = kn(); if (S().hang.length > 2) return;
    if (k.dang) { if (k.dang.no !== null && k.dang.no !== undefined && l.luot >= k.dang.no && !S().canh) noRa(); return; }
    if (G.gm && (G.gm("batTu") || G.gm("motDon"))) return; if (l.luot < k.cho || (l.kb && G.kbBan && G.kbBan())) return; if (rnd() > 0.16 * (DAY[S().opt.gay] || 1) * (KHO[S().opt.kho] || 1)) return;
    const a = []; for (const id in N) { let w = 0; try { w = N[id].dk(l) || 0; } catch (e) { loi(e); } if (k.xong[id]) w *= N[id].xu.gui || id === "conlon" ? 0.5 : 0.18; if (w > 0) a.push([id, w]); } if (!a.length) { k.cho = l.luot + 4; return; }
    let r = rnd() * a.reduce((s, x) => s + x[1], 0); for (const x of a) { r -= x[1]; if (r <= 0) { batDau(x[0]); return; } }
  };
  const l0 = G.luot; G.luot = function () { const r = l0.apply(this, arguments); try { nhip(); } catch (e) { loi(e); } return r; };
  H.N = N; H.kn = kn;

  /* ---------- con cái: cha lẫn mẹ, và cái giá của cảnh giới ---------- */
  const lcNg = (id) => { const p = W.ngId(id) || W.ngId("q_" + id); if (X.QUEN && X.QUEN[id]) return 4; return p ? kep((p.tai || 2) + (p.lv >= 28 ? 1 : 0), 0, 6) : 2; };
  const lvNg = (id) => { const p = W.ngId(id) || W.ngId("q_" + id); return p ? p.lv : lvTa(); };
  H.tiLeCon = (id) => { const r = L().r, r2 = Math.floor(lvNg(id) / 4); const e = Math.max(r, r2) * 0.6 + Math.min(r, r2) * 0.4; return kep(Math.round(62 * Math.pow(0.74, e) + 1), 2, 62); };
  G.lcTruyen = (id) => { const l = L(), b1 = bac(l.lc), b2 = lcNg(id), r = (l.r + Math.floor(lvNg(id) / 4)) / 2; const g = (rnd() + rnd() + rnd() - 1.5) * 1.9; let v = (b1 + b2) / 2 + g + Math.min(1.7, r * 0.16); if (v > 5) v = 5 + (v - 5) * 0.55; return BAC[kep(Math.round(v), 0, 7)]; };
  const sc0 = G.sinhCon;
  G.sinhCon = function (id) { const c = sc0.apply(this, arguments); try { const l = L(), r = (l.r + Math.floor(lvNg(id) / 4)) / 2; c.lc = G.lcTruyen(id); const lv = kep(Math.floor((r - 2) * 0.8 + bac(c.lc) * 0.4), 0, 11); if (r >= 3 && lv > 0) { c.lv = Math.max(c.lv || 0, lv); const h = S().hang.find((q) => q.k === "datcon" && q.id === c.id); if (h) h.txt += bac(c.lc) >= 5 || r >= 6 ? " Tiếng khóc làm nứt cả vò nước. Ngoài trời mây kéo về, xoay quanh nóc nhà đúng ba vòng. Bà đỡ run lập cập: \"Đây... đây là người hay là gì?\"" : " Nó mở mắt nhìn ngay, ánh mắt không giống trẻ con."; } if (bac(c.lc) >= 5) { const k = kn(); k.cho = Math.min(k.cho, l.luot + ri(6, 14)); } } catch (e) { loi(e); } return c; };
  const cc0 = G.cauCon;
  G.cauCon = function (id) {
    const l = L(); if (!l.lu.includes(id)) return cc0.apply(this, arguments); const nam = Math.floor(l.tuoi), cn = l.conN || {}; if (cn[id] === nam || l.con.filter((c) => !c.pa).length >= 9) return cc0.apply(this, arguments);
    const p = H.tiLeCon(id); if (may(p)) { const r0 = l.con.length, m = G.sinhCon; l.conN = l.conN || {}; l.conN[id] = nam; G.than(id, 4); m(id); void r0; const ten = (X.NV[id] || {}).ten || "Người ấy"; return kq(ten + ' nghe xong, im lặng một lúc, rồi nắm lấy tay ngươi. "Ừ. Ta cũng muốn." Đèn tắt sớm hơn mọi hôm.', l.r >= 4 ? [["Cảnh giới này mà có con là chuyện trăm năm mới gặp", 1]] : [], { ai: id, bg: "nhacu" }); }
    l.conN = l.conN || {}; l.conN[id] = nam; G.than(id, 4); const ten = (X.NV[id] || {}).ten || "Người ấy"; return kq(l.r >= 4 ? ten + " tựa đầu vào vai ngươi. \"Tu càng cao, trời càng tiếc. Người ta nói tiên nhân sinh con còn khó hơn độ kiếp.\"" : '"Chuyện này phải tuỳ duyên." ' + ten + ' cười, kéo chăn cho ngươi. "Sang năm lại thử."', [["Cơ hội mỗi năm chừng " + p + "%", 0]], { ai: id, bg: "nhacu" });
  };

  root.TKKN = H; if (typeof module !== "undefined") module.exports = H;
})(typeof window !== "undefined" ? window : globalThis);
