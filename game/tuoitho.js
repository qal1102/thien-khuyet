/* Thiên Khuyết: tuổi thơ 0→16 tuổi, linh căn & thể chất ẩn (???) và cơ duyên nhập đạo đa ngả.
   - Sinh ra chưa biết linh căn / thể chất; lớn lên qua các mốc tuổi thơ với điềm báo ngầm.
   - Bước vào tu tiên theo 3 hướng tự nhiên: đại năng/tông môn tự tìm tới, kỳ ngộ tự trắc linh ngoài lề, hoặc tự đi bái sơn. */
(function (root) {
  "use strict";
  const G = root.TKG || require("./engine.js"), D = root.TKD || require("./data.js"), X = root.TKX || require("./truyen.js");
  const S = () => G.state(), L = () => S() && S().L, ri = G.ri, pick = G.pick, rnd = () => G.rnd(), may = (p) => rnd() * 100 < p;
  const kq = (txt, ch, o) => G.kq(txt, ch || [], Object.assign({ bg: "nhacu" }, o));
  const ghi = (t) => { const l = L(); if (l && l.su) l.su.push([Math.round(l.tuoi || 0), t, 1, l.r || 0]); };

  const DAU_HIEU = {
    phe: "Năm lên bốn, cả mùa đông chỉ ốm nhẹ một lần, nhưng nắm vào tảng linh thạch cũ người ta bỏ đi thì đá lạnh ngắt không phản ứng.",
    tap: "Ngươi hiếu động mà khó tụ tâm, sờ vào nước ấm thì lạnh, sờ vào đá lạnh thì ấm — cha mẹ chỉ tưởng ngươi khác người.",
    tam: "Đêm thu nằm ngoài sân, ngươi nghe rõ tiếng gió đổi hướng trước cả khi lá tre xào xạc.",
    song: "Hai bàn tay ngươi lúc lạnh lúc nóng như hai dòng suối chảy song song, thỉnh thoảng khiến nước trong chậu gợn vòng không gió.",
    dibien: "Mỗi lần trời chuyển cơn giông hay sương giá kéo về, sống lưng ngươi lại tê rần như có sợi chỉ vô hình rung theo trời đất.",
    thien: "Đêm ngươi chào đời, trên mái nhà không có mây nhưng lại thoảng một luồng khí tinh thuần làm đèn dầu sáng vọt lên.",
    hondon: "Năm ba tuổi, ngươi vô tình úp tay vào chum nước mưa; cả năm sắc cầu vồng loáng lên thoáng chốc rồi tắt ngấm.",
    thaiso: "Lúc ngươi cất tiếng khóc đầu tiên, chó trong làng im bặt, con giếng cạn sau nhà bỗng dâng lên một gàu nước trong vắt."
  };

  const SU_KIEN_NHO = [
    { id: "dao_si", bg: "nhacu", txt: "Năm lên bảy, một lão đạo sĩ rách áo trú mưa dưới hiên nhà. Lão xin bát nước lạnh, rồi ngồi im nhìn ngươi chẻ củi suốt nửa canh giờ.",
      l: [
        ["Dọn thêm bát cơm nóng cho lão", "Phúc duyên +3, có thể được tặng tín vật", 0],
        ["Hỏi lão về những vì sao trên trời", "Ngộ tính +3, thêm chút tĩnh tâm", 1],
        ["Bắt chước dáng lão khoanh chân ngồi thở", "Khí huyết +5%, thân thể vững hơn", 2]
      ] },
    { id: "ngoc_co", bg: "phongtra", txt: "Tám tuổi, lúc ra suối vớt cá sau trận lũ, ngươi nhặt được một mảnh ngọc vỡ đen sì nằm kẹt dưới rễ cây. Cầm lên thấy ấm như có nhịp đập.",
      l: [
        ["Giấu kỹ bên mình làm bùa hộ thân", "Giữ tín vật Ngọc Cổ (cộng hưởng bí cảnh)", 0],
        ["Đem về mài sạch, lặng lẽ ngắm đường vân lạ", "Ngộ tính +3, khí vận +1", 1],
        ["Bán cho thương buôn qua trấn", "Linh thạch +160, sớm hiểu chuyện đời", 2]
      ] },
    { id: "sap_sach", bg: "tamphu", txt: "Chín tuổi, theo người lớn lên chợ huyện, ngươi lạc vào sạp sách mục cuối ngõ. Có cuốn sách bìa nát không đề tên, giấy ố vàng mà chữ vẫn sắc như dao.",
      l: [
        ["Đứng đọc ké tới khi trời sẩm tối", "Ngộ tính +4, nhớ được vài câu khẩu quyết thở", 0],
        ["Góp hết tiền lẻ đổi lấy cuốn sách rách", "Giữ tín vật Tàn Quyển (cộng hưởng bí cảnh)", 1],
        ["Rình xem vì sao ông chủ sạp không bán đồ cho quan", "Mị lực +2, khí vận +2", 2]
      ] },
    { id: "kiem_gieng", bg: "dem", txt: "Mười tuổi, đêm trăng rằm mất ngủ, ngươi nghe dưới đáy giếng hoang đầu làng vọng lên một tiếng ngân mảnh như dây đàn đứt. Nhìn xuống chỉ thấy một thanh kiếm gỗ mục cắm nghiêng.",
      l: [
        ["Thả dây xuống kéo mảnh kiếm gãy lên", "Giữ tín vật Kiếm Gãy, công kích +4%", 0],
        ["Ngồi bên thành giếng lắng nghe cho tới sáng", "Ngộ tính +3, thân pháp nhạy hơn", 1],
        ["Đậy nắp giếng lại, không kể với ai", "Khí vận +3, tâm cảnh vững vàng", 2]
      ] },
    { id: "lo_thuoc", bg: "nhacu", txt: "Mười một tuổi, ngươi lạc trong sương mù sau đồi, tình cờ thấy một ngôi miếu bỏ hoang có chiếc lò đồng ba chân phủ rêu. Dưới đáy lò còn dính chút tro thơm ngát.",
      l: [
        ["Nhặt lấy chiếc lò nhỏ đem về giấu ở góc bếp", "Giữ tín vật Đan Lô, đan dược mạnh hơn", 0],
        ["Ngồi hít mùi tro thơm để nhớ từng vị thuốc", "Ngộ tính +2, khí huyết +6%", 1],
        ["Cào hết tro cũ bán cho tiệm thuốc", "Linh thạch +140, thêm 2 Linh Thảo", 2]
      ] },
    { id: "da_cu", bg: "dong", txt: "Chín tuổi, ở rìa chợ có kẻ bày một mảnh đá nứt xám xịt, bảo là đá thử cốt người xưa vứt đi. Bọn trẻ tranh nhau sờ thử rồi cười ầm vì đá chẳng sáng.",
      l: [
        ["Đặt tay lên mảnh đá xem sao", "Lộ sớm một phần căn cốt thật ngay từ nhỏ", 0, "lo_som"],
        ["Chỉ đứng nhìn phản ứng của từng người", "Ngộ tính +3, mị lực +1", 1],
        ["Bỏ đi vào rừng tập chạy cùng chúng bạn", "Khí huyết +7%, công kích +3%", 2]
      ] }
  ];

  const DAI_NANG = [
    { ten: "Thanh Hư Đạo Nhân", lv: 26, h: "kim", sk: "nhatkiem", anh: "mc_m2", loi: "Mây mù ngoài ngõ bỗng tách đôi. Một lão giả râu tóc phơ phơ, áo xám bạc màu, ngồi trên bờ rào trúc uống trà từ lúc nào. \"Châu báu rơi giữa bùn, không nhặt thì uổng.\"" },
    { ten: "Độc Cô Kiếm Lão", lv: 30, h: "kim", sk: "tamkiem", anh: "npc_kiem_m", loi: "Cả con phố không ai nghe tiếng bước chân, chỉ có ngươi thấy thanh kiếm gãy sau lưng người khách áo xanh khẽ rung. Ông ta dừng lại nhìn thẳng vào ngươi: \"Căn cốt này, không nên phí ở xóm nhỏ.\"" },
    { ten: "Dược Trần Lão Tổ", lv: 24, h: "moc", sk: "khophung", anh: "mc_m1", loi: "Một ông lão gùi sọt thuốc bước ngang sân, ngửi mùi đất quanh chân ngươi rồi khựng lại. \"Đứa nhỏ này mạch lạc khác thường. Đứng yên ta xem một thoáng.\"" },
    { ten: "Vũ Hoa Chân Nhân", lv: 28, h: "thuy", sk: "thienha", anh: "mc_f2", loi: "Một luồng kiếm quang xanh ngắt đáp xuống gốc đa đầu làng. Nữ tử áo trắng không nhìn đám người quỳ rạp, chỉ bước thẳng tới trước mặt ngươi: \"Ta chờ người hợp duyên đã ba mươi năm.\"" }
  ];

  const TIN_VAT_TEN = {
    ngoc_co: "Ngọc Cổ Đen",
    tan_quyen: "Tàn Quyển Không Tên",
    kiem_gay: "Mảnh Kiếm Gãy Giếng Cổ",
    dan_lo: "Lò Đồng Ba Chân Cũ"
  };

  /* Đánh thức linh căn & thể chất ẩn (???) */
  G.thucTinhCan = function (im) {
    const l = L(); if (!l) return null;
    if (l.loCan) return l.lc;
    l.loCan = 1;
    if (Array.isArray(l.tpAn) && l.tpAn.length) {
      l.tpAn.forEach((k) => {
        if (!D.TP[k] || l.tp.includes(k)) return;
        const g = G.goc ? G.goc(k) : [];
        l.tp = l.tp.filter((x) => !g.includes(x));
        if (!l.tp.some((x) => (G.goc ? G.goc(x) : []).includes(k))) l.tp.push(k);
      });
      l.tpAn = [];
    }
    if (!im) ghi("Thức tỉnh " + G.tenLc() + " (" + G.phamThuan(l.thuan || 50) + ").");
    return l.lc;
  };

  function buocCanh(buoc, cfg) {
    const l = L();
    if (buoc === 0) {
      const th = (D.THANTHE[l.than] || ["Phàm gia"])[0];
      const dau = DAU_HIEU[l.lc] || DAU_HIEU.tam;
      return {
        k: "chon", bg: "nhacu", ten: "Ấu thơ · 0 → 5 tuổi",
        txt: "Ngươi chào đời trong một nhà " + th.toLowerCase() + ". Không ai biết trong người đứa trẻ này giấu linh căn gì hay thể chất ra sao — ở nơi này, ai sinh ra cũng chỉ là một phàm nhân nhỏ bé.\n\n" + dau,
        lua: [
          ["Theo người lớn làm việc nặng, chạy nhảy ngoài đồng", "Khí huyết +8%, thể phách dẻo dai", "ttChon", [0, 0], 0],
          ["Tối nào cũng ngồi bên đèn học chữ, nghe kể chuyện cổ", "Ngộ tính +4, tâm trí tĩnh lặng", "ttChon", [0, 1], 0],
          ["Hay đi lang thang dạo quanh miếu cũ và bờ suối", "Khí vận +3, dễ gặp kỳ ngộ", "ttChon", [0, 2], 0]
        ]
      };
    }
    if (buoc === 1) {
      const ev = pick(SU_KIEN_NHO);
      l.ttEv = ev.id;
      return {
        k: "chon", bg: ev.bg, ten: "Thiếu thời · 6 → 11 tuổi",
        txt: ev.txt,
        lua: ev.l.map((x, idx) => [x[0], x[1], "ttChon", [1, idx], 0])
      };
    }
    if (buoc === 2) {
      const bac = (D.LC[l.lc] || { bac: 2 }).bac;
      const tpMax = Math.max(0, ...(l.tpAn || l.tp || []).map((k) => (D.TP[k] ? D.TP[k][1] : 0)));
      const van = l.van || 0, ngo = l.ngoTinh || 8;
      const loDaiNang = (bac >= 4 || tpMax >= 4) ? may(72) : may(Math.min(28, 6 + Math.max(0, van + ngo - 14) * 1.5));
      if (loDaiNang) {
        const dn = pick(DAI_NANG);
        l.suPhuAn = { ten: dn.ten, lv: dn.lv, h: dn.h, sk: dn.sk, anh: dn.anh };
        const daLo = !!l.loCan;
        return {
          k: "chon", bg: "vankiem", ten: "Cơ duyên · " + Math.round(l.tuoi) + " tuổi", ai: dn.anh,
          txt: dn.loi + (daLo ? "\n\n\"Thì ra ngươi đã sớm tự biết căn cốt của mình.\"" : "\n\nMột luồng ấm áp chảy dọc sống lưng ngươi — căn cốt ẩn suốt mười mấy năm bỗng thức tỉnh rõ ràng: **" + G.tenLc() + "**."),
          lua: [
            ["Bái sư, theo đại năng lên núi tu hành rồi xuất sơn", "Thức tỉnh căn cốt, nhận " + D.C[dn.sk].ten + ", làm tán tu truyền thừa", "ttChon", [2, "su_an"], 0],
            ["Xin nhận một phần truyền thừa rồi tự đi bái đại tông", "Thức tỉnh căn cốt, vẫn chọn 1 trong 4 đại tông môn", "ttChon", [2, "su_tong"], 0],
            ["Cảm tạ tiền bối, muốn tự do lang bạt thiên hạ", "Thức tỉnh căn cốt, khí vận +4, đường đời tự do", "ttChon", [2, "su_tan"], 0]
          ]
        };
      }
      if (!l.loCan && (bac >= 5 || may(28))) {
        l.ttTest = 1;
        return {
          k: "chon", bg: "tracda", ten: "Bia đá ẩn · " + Math.round(l.tuoi) + " tuổi",
          txt: "Trên đường đi hái củi qua thung lũng vắng, ngươi vấp phải một tấm bia cổ nứt đôi phủ đầy rêu xanh. Khi lòng bàn tay vô tình chạm vào mặt bia, một luồng linh quang run rẩy bừng sáng rồi tắt ngay — trước mắt chỉ có một mình ngươi chứng kiến.",
          lua: [
            ["Đặt cả hai tay thử rõ căn cốt rồi lên đường cầu tiên", "Biết trước linh căn & thể chất, vào kỳ bái sơn", "ttChon", [2, "bia_tong"], 0],
            ["Biết xong liền giấu kín, tự làm tán tu âm thầm tu luyện", "Không tranh giành ở tông môn, khí vận +4", "ttChon", [2, "bia_tan"], 0]
          ]
        };
      }
      return {
        k: "chon", bg: "sonmon", ten: "Tuổi mười lăm · Tìm tiên môn",
        txt: "Mười lăm tuổi. Tin truyền tới tận thôn: mười năm một lần, các đại tông môn mở sơn môn tuyển đệ tử khắp vùng. Người trẻ trong huyện rục rịch khăn gói lên đường, có kẻ muốn đổi đời, có kẻ chỉ tò mò không biết đời mình có duyên tiên hay không.",
        lua: [
          ["Khăn gói lên đường tới Đài Trắc Linh dự khảo hạch", "Đo linh căn công khai, chọn tông môn hoặc làm tạp dịch", "ttChon", [2, "baison"], 0],
          ["Ở lại quê, dò hỏi một đạo sĩ lang thang gần bến sông", "Tự trắc linh kín đáo, tự do làm tán tu", "ttChon", [2, "tan_tu"], 0]
        ]
      };
    }
    return null;
  }

  function themBtvIntro(l) {
    if (G.btv("trungsinh")) {
      const ds = Object.keys(D.C).filter((k) => D.C[k].ph === 3 || D.C[k].ph === 4);
      for (let i = 0; i < 4 && ds.length; i++) G.hocSach(ds.splice(Math.floor(rnd() * ds.length), 1)[0]);
    }
    if (G.btv("laogia")) S().hang.unshift({ k: "thoai", ds: [["", "Chiếc nhẫn cũ trên tay ngươi bỗng hắng giọng."], ["", "\"Khụ. Tiểu tử, đừng la. Lão phu từng là Tiên Đế, hiện tại hơi khó nói. Có đánh nhau thì gọi, mỗi trận một lần thôi, lão già rồi.\""]], bg: "nhacu" });
    if (G.btv("hethong")) S().hang.unshift({ k: "thoai", ds: [["", "Đinh! Hệ Thống Ràng Buộc đã kết nối."], ["", "\"Đang quét tư chất... Ôi trời. Thôi, lỡ rồi. Ký chủ cố lên, đừng chết nhanh quá, ta mất điểm thi đua.\""]], bg: "nhacu" });
  }

  function xongNhapDao(l, daChonTong) {
    l.nhapDao = 1;
    l.tuDo = 1;
    if (l.tuoi < 18) l.tuoi = 18;
    themBtvIntro(l);
    if (!daChonTong) S().hang.push({ k: "mochuong" });
  }

  G.ttChon = function (buoc, c) {
    const l = L(); if (!l) return null;
    if (buoc === 0) {
      l.tuoi = ri(6, 7);
      const ch = [];
      if (c === 0) { l.vv.hp = (l.vv.hp || 0) + 8; ch.push(["Khí huyết +8%", 1]); }
      else if (c === 1) { l.ngoTinh = (l.ngoTinh || 8) + 4; ch.push(["Ngộ tính +4", 1]); }
      else { l.van += 3; ch.push(["Khí vận +3", 1]); }
      ghi("Ấu thơ trôi qua bình lặng, căn cốt vẫn còn ẩn.");
      S().hang.unshift(buocCanh(1));
      return kq(c === 0 ? "Lớn lên dưới nắng gió, tay chân ngươi nhanh nhẹn và lì đòn hơn hẳn lũ bạn cùng lứa." : c === 1 ? "Mùi giấy cũ và ánh đèn dầu dạy ngươi thói quen nhìn kỹ mọi thứ trước khi mở miệng." : "Những buổi rong chơi một mình khiến ngươi quen tai với gió rừng và nước suối.", ch, { bg: "nhacu" });
    }
    if (buoc === 1) {
      l.tuoi = ri(12, 14);
      const ev = l.ttEv;
      const ch = [];
      if (ev === "ngoc_co") {
        if (c === 0) { l.tinVat = "ngoc_co"; ch.push(["Nhận tín vật: " + TIN_VAT_TEN.ngoc_co, 1]); }
        else if (c === 1) { l.ngoTinh = (l.ngoTinh || 8) + 3; l.van += 1; ch.push(["Ngộ tính +3, khí vận +1", 1]); }
        else { l.lt += 160; ch.push(["Linh thạch +160", 1]); }
      } else if (ev === "sap_sach") {
        if (c === 0) { l.ngoTinh = (l.ngoTinh || 8) + 4; ch.push(["Ngộ tính +4", 1]); }
        else if (c === 1) { l.tinVat = "tan_quyen"; ch.push(["Nhận tín vật: " + TIN_VAT_TEN.tan_quyen, 1]); }
        else { l.mi += 2; l.van += 2; ch.push(["Mị lực +2, khí vận +2", 1]); }
      } else if (ev === "kiem_gieng") {
        if (c === 0) { l.tinVat = "kiem_gay"; l.vv.atk = (l.vv.atk || 0) + 4; ch.push(["Tín vật: " + TIN_VAT_TEN.kiem_gay, 1], ["Công kích +4%", 1]); }
        else if (c === 1) { l.ngoTinh = (l.ngoTinh || 8) + 3; ch.push(["Ngộ tính +3", 1]); }
        else { l.van += 3; ch.push(["Khí vận +3", 1]); }
      } else if (ev === "lo_thuoc") {
        if (c === 0) { l.tinVat = "dan_lo"; l.vv.dan = (l.vv.dan || 0) + 15; ch.push(["Tín vật: " + TIN_VAT_TEN.dan_lo, 1], ["Đan dược +15%", 1]); }
        else if (c === 1) { l.ngoTinh = (l.ngoTinh || 8) + 2; l.vv.hp = (l.vv.hp || 0) + 6; ch.push(["Ngộ tính +2, khí huyết +6%", 1]); }
        else { l.lt += 140; l.nl.thao = (l.nl.thao || 0) + 2; ch.push(["Linh thạch +140, Linh Thảo ×2", 1]); }
      } else if (ev === "da_cu") {
        if (c === 0) { G.thucTinhCan(); ch.push(["Lộ rõ: " + G.tenLc(), 1], ["Đã thức tỉnh thể chất bẩm sinh", 1]); }
        else if (c === 1) { l.ngoTinh = (l.ngoTinh || 8) + 3; l.mi += 1; ch.push(["Ngộ tính +3, mị lực +1", 1]); }
        else { l.vv.hp = (l.vv.hp || 0) + 7; l.vv.atk = (l.vv.atk || 0) + 3; ch.push(["Khí huyết +7%, công +3%", 1]); }
      } else {
        if (c === 0) { l.van += 3; ch.push(["Khí vận +3", 1]); }
        else if (c === 1) { l.ngoTinh = (l.ngoTinh || 8) + 3; ch.push(["Ngộ tính +3", 1]); }
        else { l.vv.hp = (l.vv.hp || 0) + 5; ch.push(["Khí huyết +5%", 1]); }
      }
      S().hang.unshift(buocCanh(2));
      return kq("Chuyện năm ấy in sâu vào ký ức. Chớp mắt ngươi đã qua tuổi thiếu niên, ngoài kia thiên hạ rộng lớn đang dần mở cửa.", ch, { bg: "phongtra" });
    }
    if (buoc === 2) {
      if (c === "su_an" || c === "su_tong" || c === "su_tan") {
        G.thucTinhCan();
        const dn = l.suPhuAn || DAI_NANG[0];
        const ch = [["Thức tỉnh: " + G.tenLc(), 1]];
        if (dn.sk && D.C[dn.sk]) ch.push([G.hocSach(dn.sk), 1]);
        l.dan.tukhi = (l.dan.tukhi || 0) + 1;
        l.lt += 120;
        ch.push(["Tụ Khí Đan ×1, linh thạch +120", 1]);
        ghi("Được đại năng " + dn.ten + " chỉ điểm, lộ rõ " + G.tenLc() + ".");
        if (c === "su_tong") {
          l.tuoi = 15;
          S().hang.unshift({ k: "thi" });
          xongNhapDao(l, false);
          return kq(dn.ten + " mỉm cười gật đầu: \"Cầm tín vật này đi khảo hạch đại tông. Muốn biết thiên hạ rộng tới đâu, phải đứng ở nơi đông người nhất trước.\"", ch, { bg: "vankiem" });
        }
        l.tuoi = c === "su_an" ? 17 : 15;
        if (c === "su_an") { l.xp = Math.min(90, l.xp + 35); ch.push(["Theo sư phụ nhập môn hai năm: tu vi +35", 1]); }
        else { l.van += 4; ch.push(["Khí vận +4", 1]); }
        xongNhapDao(l, false);
        return kq(c === "su_an"
          ? "Hai năm trên đỉnh núi trôi qua như nước chảy. Một sáng mây quang, " + dn.ten + " ném cho ngươi túi hành trang: \"Đường của ta tới đây thôi. Từ nay thiên hạ là của ngươi.\""
          : dn.ten + " vỗ vai ngươi một cái rồi tan biến giữa sương mù. Trên tay ngươi còn lại hơi ấm và một con đường hoàn toàn tự do.",
          ch, { bg: "vankiem" });
      }
      if (c === "bia_tong" || c === "bia_tan") {
        G.thucTinhCan();
        l.tuoi = 15;
        const ch = [["Thức tỉnh: " + G.tenLc(), 1]];
        if (c === "bia_tong") {
          S().hang.unshift({ k: "thi" });
          xongNhapDao(l, false);
          return kq("Tấm bia tắt sáng. Ngươi giấu kín nỗi hồi hộp trong lòng, xách tay nải đi về phía sơn môn nơi bốn đại tông đang thu đồ đệ.", ch, { bg: "tracda" });
        }
        l.van += 4; l.lt += 90;
        G.hocSach("thachquyen");
        ch.push(["Tán tu tự do: khí vận +4, linh thạch +90", 1], ["Lĩnh ngộ Bàn Sơn Quyền", 1]);
        xongNhapDao(l, false);
        return kq("Ngươi phủ rêu lấp lại tấm bia cổ. Biết rõ căn cốt mình mà không ai biết — từ hôm nay, sống làm sao hoàn toàn do ngươi định.", ch, { bg: "tracda" });
      }
      if (c === "tan_tu") {
        G.thucTinhCan();
        l.tuoi = 15;
        l.van += 4;
        G.hocSach("thachquyen");
        xongNhapDao(l, false);
        return kq("Lão đạo sĩ bên bến sông đặt tay lên cổ tay ngươi, gật gù rồi trao một cuốn quyền phổ nát. Căn cốt đã rõ: **" + G.tenLc() + "**. Không thầy không phái, từ đây tự mình xông pha.", [["Thức tỉnh: " + G.tenLc(), 1], ["Tán tu: khí vận +4, Bàn Sơn Quyền", 1]], { bg: "phongtra" });
      }
      /* baison */
      l.tuoi = 15;
      S().hang.unshift({ k: "thi" });
      S().hang.unshift({ k: "trac" });
      G.thucTinhCan(true);
      xongNhapDao(l, false);
      return kq("Cổng sơn môn cao vút sau tầng mây. Hàng nghìn thiếu niên đứng xếp hàng chờ tới lượt đặt tay lên Đài Trắc Linh — không ai biết tương lai đang chờ gì phía trước.", [["Tới Đài Trắc Linh", 1]], { bg: "sonmon" });
    }
    return G.tiep();
  };

  /* Cho phép vào tạp dịch nếu căn cốt thấp hoặc thi trượt */
  const thi0 = G.thi;
  G.thi = function (tong, them) {
    const l = L();
    if (l && !l.loCan) G.thucTinhCan(true);
    if (tong === "tapdich") {
      const chon = pick(Object.keys(D.TONG));
      l.tong = chon;
      l.tapDich = 1;
      l.van += 2;
      G.hocSach("thachquyen");
      ghi("Xin làm tạp dịch tại " + G.tenTong() + ".");
      S().canh = { k: "kq", bg: "nhacu", txt: "Chấp sự phẩy tay: \"Đệ tử chính thức không nhận, nhưng sân sau còn thiếu người quét lá gánh nước.\" Ngươi gật đầu nhận lấy chiếc chổi. Đường khó mấy, vẫn đã bước được một chân qua cửa.", ch: [["Vào tạp dịch " + G.tenTong(), 1], ["Học được Bàn Sơn Quyền", 1], ["Khí vận +2", 1]] };
      return S().canh;
    }
    return thi0.apply(this, arguments);
  };

  /* Ghi đè G.taoDoi để bắt đầu từ 0 tuổi, ẩn linh căn/thể chất */
  const taoDoi0 = G.taoDoi;
  G.taoDoi = function (o) {
    o = o || {};
    const r = taoDoi0.call(this, o);
    const l = L();
    if (!l) return r;
    l.bc = "co";
    l.tuDo = 1;
    if (G.btv("vodich") || o.boTuoiTho || (l.dk && l.dk.k === "nghich")) {
      l.loCan = 1;
      l.nhapDao = 1;
      return r;
    }
    /* Chuyển sang khởi đầu tuổi thơ 0→16 tuổi */
    const s = S();
    l.tuoi = 0;
    l.loCan = 0;
    l.nhapDao = 0;
    l.ngoTinh = (l.ngoTinh || ri(6, 13)) + ((s.W && s.W.lh && s.W.lh.ngo) || 0) * 2;
    l.tpAn = G.xepTp ? G.xepTp(G.rutQue(6, 1)).slice(0, 3 + ((s.W && s.W.lh && s.W.lh.tp) || 0)) : G.rutQue(6, 1).slice(0, 3);
    l.tp = [];
    l.su = [[0, "Chào đời tại nhân gian. Linh căn và thể chất chưa rõ.", 1, 0]];
    s.hang = [];
    s.canh = buocCanh(0);
    return s.canh;
  };

  /* Bảo đảm bản lưu cũ không bị ẩn mất linh căn */
  const nap0 = G.nap;
  G.nap = function (s) {
    const r = nap0.apply(this, arguments);
    const l = L();
    if (l) {
      if (l.bc === "hd") l.bc = "co";
      if (l.loCan === undefined) l.loCan = 1;
      if (l.nhapDao === undefined) l.nhapDao = 1;
      if (l.ngoTinh === undefined) l.ngoTinh = 8;
    }
    return r;
  };

  /* Tín vật tuổi thơ helper */
  G.tenTinVat = (k) => TIN_VAT_TEN[k] || "";
  root.TKTT = { buocCanh, TIN_VAT_TEN };
})(typeof window !== "undefined" ? window : globalThis);
