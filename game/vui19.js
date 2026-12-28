/* Thiên Khuyết: túc địch và bảng gọn.
   Túc địch: một người cùng lứa, tu theo sát ngươi suốt đời, gặp lại ở những lúc không ai muốn gặp.
   Bảng gọn: bảng người dài thì giữ sáu việc chính, phần còn lại gập vào "Thêm việc". */
(function (root) {
  const G = root.TKG || require("./engine.js"),
    W = root.TKW || require("./gioi.js");
  const Q = root.TKNQ || require("./nhanqua.js");
  const S = () => G.state(),
    L = () => S().L,
    T = () => W.T && W.T(),
    rnd = () => G.rnd(),
    ri = G.ri,
    pick = G.pick,
    may = (p) => rnd() * 100 < p,
    kep = (x, a, b) => Math.max(a, Math.min(b, x)),
    so = G.so,
    gia = () => G.giaTri(),
    lvTa = () => L().r * 4 + L().t,
    hang = (c) => S().hang.push(c),
    lua = (t, m, a) => [t, m, "v19Chon", a],
    tc = (k, v) => Q.tc && Q.tc(k, v),
    kq = (...a) => G.kq(...a);
  const cn = (c) => hang(Object.assign({ k: "chon", bg: "nhacu" }, c));
  const v19 = () => (L().v19 = L().v19 || {});
  const loi = (e) => {
    if (typeof process !== "undefined" && process.env && process.env.TMLOI) throw e;
  };

  /* ---------- túc địch ---------- */
  const td = () => {
    const v = v19().td;
    if (!v || v.chet || v.ban) return null;
    const p = W.ngId(v.id);
    if (!p || p.chet) {
      v.chet = 1;
      return null;
    }
    return p;
  };
  const han = (n) => {
    const v = v19().td;
    if (v) v.han = kep((v.han || 0) + n, -100, 100);
  };
  const y = (p) => (p.gt === "f" ? "ả" : "hắn");
  const Y = (p) => (p.gt === "f" ? "Ả" : "Hắn");
  const thuong = () => Math.round(20 * gia());

  const MO = {
    cuong: (p) => p.ten + ' chặn ngươi giữa đường, khoanh tay: "Nghe nói ở đây có một thiên tài. Ta tới xem thiên tài trông ra sao. Hoá ra cũng thường."',
    ngao: (p) => p.ten + ' liếc ngươi một cái, nói với người bên cạnh, đủ to cho cả quán nghe: "Cùng một năm nhập đạo với ta? Vậy thì tội nghiệp."',
    gian: (p) => p.ten + " mỉm cười chào ngươi, mời ngươi chén trà. Trà ngon. Chỉ có điều đêm ấy túi đồ của ngươi nhẹ đi một ít.",
    lanh: (p) => p.ten + ' đứng sau lưng ngươi từ lúc nào không hay. "Ngươi là người được gọi là kỳ tài? Một năm nữa ta sẽ hỏi lại câu đó."',
  };
  function sinh() {
    const t = T(),
      l = L();
    if (!t || t.bc) return false;
    const n = W.noiDay() || t.noi.find((x) => W.xa(x, t) < 60 && !x.mat) || t.noi[0];
    const tam = pick(["cuong", "ngao", "gian", "lanh"]);
    const p = W.taoNg({ o: n.id, gt: l.gt === "f" ? "f" : "m", tam, lv: Math.max(0, lvTa() + 1) });
    p.tu = Math.max(18, Math.round(l.tuoi) + ri(-2, 2));
    p.hinh = 1;
    p.tucdich = 1;
    p.qh = -10;
    v19().td = { id: p.id, han: 30, gap: 1, nam: Math.floor(l.tuoi), lech: 1, thang: 0, thua: 0, tam };
    G.ghi && G.ghi("Gặp " + p.ten + ", kẻ sau này thành túc địch.");
    cn({
      txt: (MO[tam] || MO.cuong)(p),
      ai: "ng:" + p.id,
      lua: [lua("Cười cho qua", "Không đáng", ["mo", "qua"]), lua("Đáp một câu", "Nói cho " + y(p) + " biết ai thường", ["mo", "dap"]), lua("Rút kiếm", "Tỉ thí, thua không mất mạng", ["mo", "kiem"])],
    });
    return true;
  }

  const dau = (p, kieu, kho) =>
    W.danh({ ten: p.ten, lv: kep(p.lv, 0, 79), kho: kho || 1, loai: kieu === "sinh" ? "nguoi" : "ban", bienId: p.id, anh: p.anh }, "v19thang", [kieu]);

  W.sau.v19thang = (d, ch, kieu) => {
    const p = td() || W.ngId(v19().td && v19().td.id),
      v = v19().td,
      l = L();
    if (!p || !v) return kq("Đối thủ đã đi.", ch);
    v.thang++;
    v.lech = kep(v.lech - 1, -3, 4);
    l.danhvong = (l.danhvong || 0) + 6 + Math.round(lvTa() / 4);
    if (kieu === "sinh") {
      cn({
        txt: p.ten + " quỳ một gối trên đài, máu chảy xuống cằm, vẫn ngẩng lên nhìn ngươi. Dưới đài không ai thở mạnh.",
        ai: "ng:" + p.id,
        lua: [lua("Kết liễu", "Cả đời ân oán kết thúc ở đây", ["quyet", "giet"]), lua("Thu kiếm, tha cho " + y(p), "Có khi " + y(p) + " sẽ thành bạn", ["quyet", "tha"])],
      });
      return kq(p.ten + " ngã xuống.", ch.concat([["Thắng trận sinh tử", 1]]), { ai: "ng:" + p.id, bg: "loi" });
    }
    if (kieu === "tranh") {
      const g = thuong() * 6;
      l.lt += g;
      han(10);
      return kq(p.ten + " nhổ một bãi nước bọt, quay đi. Hộp ngọc là của ngươi.", ch.concat(G.ap("xp+25")).concat([["Được " + so(g) + " linh thạch", 1], [p.ten + " càng hận", 0]]), { ai: "ng:" + p.id });
    }
    if (kieu === "chen") {
      han(15);
      return kq(p.ten + " bị ném ra ngoài cổng, mặt sưng một bên. Từ đó không dám tới gần nhà ngươi nữa, ít nhất là trong vài năm.", ch.concat([["Giữ được thể diện", 1]]), { ai: "ng:" + p.id });
    }
    if (kieu === "hai") {
      l.danhvong += 20;
      han(10);
      return kq("Trước mặt cả trấn, " + p.ten + " phải nuốt lại lời đồn. Người ta quay sang bàn tán về " + y(p) + ".", ch.concat([["Danh vọng tăng", 1]]), { ai: "ng:" + p.id });
    }
    han(5);
    return kq(p.ten + ' lau máu ở khoé miệng: "Lần này coi như ngươi may."', ch.concat([["Thắng " + p.ten, 1]]), { ai: "ng:" + p.id });
  };
  W.thuaRoi.v19thang = (d, kieu) => {
    const v = v19().td,
      l = L();
    if (!v) return;
    v.thua++;
    v.lech = kep(v.lech + 1, -3, 4);
    l.danhvong = Math.max(0, (l.danhvong || 0) - 8);
    if (kieu === "tranh") han(-5);
    if (kieu === "chen") {
      const s = (l.lu || []).map((id) => W.ngId(id)).find((x) => x && !x.chet);
      if (s) W.themQh(s, -8);
    }
    tc("ngao", -2);
  };
  W.sau.v19cuu = (d, ch) => {
    const p = td();
    if (!p) return kq("Bầy yêu thú tan. Người cần cứu đã không còn ở đó.", ch);
    han(-35);
    W.themQh(p, 25);
    tc("thien", 6);
    let them = "";
    if (v19().td.han <= -40) {
      v19().td.ban = 1;
      p.qh = Math.max(p.qh, 60);
      them = ' Lúc ngươi quay đi, ' + y(p) + ' gọi theo: "Này. Món nợ này ta trả cả đời."';
    }
    return kq(p.ten + " được ngươi cõng ra khỏi rừng, cả đường không nói câu nào." + them, ch.concat([["Ân oán đổi chiều", 1]]), { ai: "ng:" + p.id });
  };

  function gapLai() {
    const p = td(),
      v = v19().td,
      l = L(),
      t = T();
    if (!p || !t || t.bc) return false;
    const nam = Math.floor(l.tuoi);
    v.gap++;
    v.nam = nam;
    const lu = (l.lu || []).map((id) => W.ngId(id)).filter((x) => x && !x.chet);
    const dc = [];
    if (v.gap >= 6 && lvTa() >= 32 && !v.quyet) dc.push("quyet", "quyet");
    dc.push("tranh", "hai", "cuu");
    if (lu.length) dc.push("chen", "chen");
    const k = pick(dc);
    const ai = "ng:" + p.id;
    if (k === "tranh") {
      cn({
        txt: "Ngươi và " + p.ten + " cùng bước vào một động phủ cổ, từ hai cửa khác nhau. Giữa động có một hộp ngọc, chỉ một. Hai người nhìn nhau qua cái hộp.",
        ai,
        lua: [lua("Ra tay trước", "Tỉ thí giành hộp ngọc", ["tranh", "danh"]), lua("Đề nghị chia đôi", v.han > 40 ? y(p) + " hận ngươi, khó nghe" : "Có thể " + y(p) + " chịu", ["tranh", "chia"]), lua("Nhường " + y(p), "Mất của, được tiếng", ["tranh", "nhuong"])],
      });
    } else if (k === "hai") {
      const m = 10 + Math.round(lvTa() / 3);
      l.danhvong = Math.max(0, (l.danhvong || 0) - m);
      cn({
        txt: "Khắp các quán trà đồn rằng ngươi từng bán đứng bạn đồng hành để cướp bảo vật. Hỏi gốc, ai cũng chỉ về một người: " + p.ten + ".",
        ai,
        lua: [lua("Tới tận nơi đối chất", "Tỉ thí trước mặt mọi người", ["hai", "danh"]), lua("Bỏ tiền dẹp tin đồn", so(thuong() * 4) + " linh thạch", ["hai", "tien"]), lua("Mặc kệ", "Danh vọng đã mất " + m, ["hai", "ke"])],
      });
    } else if (k === "cuu") {
      cn({
        txt: "Trong rừng có tiếng đánh nhau. Ngươi lại gần thì thấy " + p.ten + " bị cả bầy yêu thú vây, một tay đã gãy, vẫn chưa chịu chạy.",
        ai,
        lua: [lua("Lao vào cứu", "Đánh bầy yêu thú, thua là mất mệnh hồn", ["cuu", "cuu"]), lua("Quay đi", "Không phải chuyện của ngươi", ["cuu", "di"]), lua("Đợi bầy thú xong việc", "Rồi nhặt đồ", ["cuu", "doi"])],
      });
    } else if (k === "chen") {
      const s = pick(lu);
      cn({
        txt: p.ten + " tới tận nhà, mang theo một hộp trang sức, nói là quà cho " + s.ten + ". Lúc đưa còn cố ý chạm tay. " + s.ten + " nhìn ngươi, chờ xem ngươi làm gì.",
        ai: "ng:" + s.id,
        lua: [lua("Đuổi " + y(p) + " ra", "Tỉ thí ngay trước cổng", ["chen", "danh", s.id]), lua("Để " + s.ten + " tự quyết", "Xem lòng người", ["chen", "tin", s.id]), lua("Cười, mời " + y(p) + " vào uống rượu", "Cho " + y(p) + " biết ai là chủ nhà", ["chen", "moi", s.id])],
      });
    } else {
      v.quyet = 1;
      const sinhTu = v.han > 0;
      cn({
        txt: sinhTu
          ? p.ten + " gửi chiến thư tới khắp thiên hạ: ba ngày nữa, đỉnh Đoạn Hồn, sinh tử đài. Chỉ một người đi xuống."
          : p.ten + ' tìm tới, lần này không mang theo sát khí. "Bao năm rồi, ta muốn biết rốt cuộc ai hơn ai. Đánh một trận cho ra lẽ, không lấy mạng."',
        ai,
        bg: "loi",
        lua: sinhTu
          ? [lua("Nhận chiến thư", "Thua là mất mệnh hồn", ["quyet", "nhan"]), lua("Không tới", "Thiên hạ sẽ cười", ["quyet", "tron"])]
          : [lua("Đánh cho ra lẽ", "Tỉ thí cuối cùng", ["quyet", "ti"]), lua("Rủ đi uống rượu thay", "Có khi đó là cách hay hơn", ["quyet", "ruou"])],
      });
    }
    return true;
  }

  G.v19Chon = function (k, a, b) {
    const p = td() || W.ngId(v19().td && v19().td.id),
      v = v19().td,
      l = L();
    if (!p || !v) return kq("Người ấy đã đi.", []);
    const ai = "ng:" + p.id;
    if (k === "mo") {
      if (a === "qua") {
        tc("ngao", -2);
        han(-5);
        return kq(p.ten + " nhún vai, đi mất. Nhưng ngươi biết thể nào cũng gặp lại.", [[p.ten + " để ý tới ngươi", 0]], { ai });
      }
      if (a === "dap") {
        tc("ngao", 3);
        han(10);
        return kq("Quán im phăng phắc. " + p.ten + ' cười nhạt: "Được. Ta nhớ mặt ngươi rồi."', [[p.ten + " thành túc địch", 0]], { ai });
      }
      return dau(p, "ti");
    }
    if (k === "tranh") {
      if (a === "danh") return dau(p, "tranh", 1.05);
      if (a === "chia") {
        if (may(70 - v.han)) {
          const g = thuong() * 3;
          l.lt += g;
          han(-10);
          return kq(p.ten + " nhìn ngươi lâu, rồi bẻ đôi số linh thạch trong hộp. Lần đầu tiên hai người không đánh nhau.", [["Được " + so(g) + " linh thạch", 1]], { ai });
        }
        han(5);
        return dau(p, "tranh", 1.05);
      }
      tc("thien", 4);
      han(-15);
      l.danhvong = (l.danhvong || 0) + 8;
      return kq(p.ten + " cầm hộp ngọc, đứng sững một lúc, như không tin. Chuyện ngươi nhường được kể khắp vùng.", [["Danh vọng tăng", 1], [p.ten + " bớt hận", 1]], { ai });
    }
    if (k === "hai") {
      if (a === "danh") return dau(p, "hai");
      if (a === "tien") {
        const g = thuong() * 4;
        if (l.lt < g) return kq("Ngươi không đủ linh thạch để dẹp lời đồn.", []);
        l.lt -= g;
        l.danhvong += 10;
        return kq("Tiền vào, lời đồn ra. Mấy hôm sau người ta đã có chuyện khác để bàn.", [["Mất " + so(g) + " linh thạch", 0]]);
      }
      tc("ngao", -1);
      return kq("Ngươi để mặc. Nửa năm sau, có người tự đứng ra nói lại cho ngươi. Không phải ai cũng tin lời đồn.", []);
    }
    if (k === "cuu") {
      if (a === "cuu") return W.danh({ ten: "Bầy yêu thú", lv: kep(p.lv, 0, 79), kho: 0.95, loai: "yeu" }, "v19cuu", []);
      if (a === "di") {
        if (may(60)) {
          han(5);
          return kq("Sau lưng ngươi, tiếng gầm dần tắt. Mấy tháng sau ngươi nghe tin " + p.ten + " vẫn sống, nhưng mất một cánh tay, và biết ngươi đã đứng nhìn.", [[p.ten + " càng hận", 0]]);
        }
        return kq("Ngươi đi. Không ai biết ngươi từng tới đó.", []);
      }
      tc("thien", -12);
      if (may(65)) {
        if (!p.cot) p.chet = v.chet = 1; /* thiếu chủ họ Cố có kẻ kéo về, chưa chết được */
        else hang({ k: "kq", bg: "mo", txt: "Ba ngày sau, người ta đào mộ " + p.ten + " lên để dời đi. Trong quan tài chỉ có một vết tay in trên ván, in từ bên ngoài vào.", ch: [[p.ten + " chưa chết hẳn", 0]] });
        const g = thuong() * 8;
        l.lt += g;
        G.ghi && G.ghi(p.ten + " chết trong rừng, ngươi đứng nhìn tới cuối.");
        return kq("Ngươi đứng trên cành cây tới khi trong rừng im hẳn, rồi xuống nhặt túi càn khôn của " + p.ten + ". Kẻ thù đời ngươi kết thúc như thế, không một lời.", [["Được " + so(g) + " linh thạch", 1], ["Lòng dạ lạnh đi", 0]], { bg: "loi" });
      }
      han(40);
      return kq(p.ten + " thoát được, trên người không còn chỗ lành. Lúc chạy ngang qua, " + y(p) + " nhìn thấy ngươi trên cành cây.", [[p.ten + " sẽ không bao giờ quên", 0]], { ai });
    }
    if (k === "chen") {
      const s = W.ngId(b);
      if (a === "danh") return dau(p, "chen");
      if (a === "tin") {
        if (s && W.qh(s) >= 70) {
          W.themQh(s, 6);
          han(10);
          return kq(s.ten + " trả hộp trang sức, cười nhẹ: \"Đồ đẹp lắm. Tiếc là ta có người tặng rồi.\" " + p.ten + " đỏ mặt bỏ về.", [["Thân với " + s.ten + " hơn", 1]], { ai: "ng:" + (s ? s.id : p.id) });
        }
        if (s) W.themQh(s, -15);
        han(5);
        return kq((s ? s.ten : "Người ấy") + " nhận hộp trang sức. Không nói gì, nhưng tối hôm ấy ngồi ngắm nó khá lâu.", [["Lòng người có vết nứt", 0]], { ai: "ng:" + (s ? s.id : p.id) });
      }
      tc("ngao", -2);
      han(-10);
      return kq("Ba người ngồi một bàn. " + p.ten + " uống tới say, nói nhiều hơn cả mười năm cộng lại, rồi ngủ gục. Sáng ra để lại hộp trang sức, không mang về.", [[p.ten + " bớt hận", 1]], { ai });
    }
    if (k === "quyet") {
      if (a === "nhan") return dau(p, "sinh", 1.05);
      if (a === "tron") {
        l.danhvong = Math.max(0, (l.danhvong || 0) - 30);
        tc("ngao", -4);
        han(10);
        return kq("Ba ngày sau, " + p.ten + " đứng một mình trên đỉnh Đoạn Hồn tới tận tối. Từ đó thiên hạ gọi ngươi là kẻ không dám lên đài.", [["Danh vọng −30", 0]], { ai });
      }
      if (a === "ti") return dau(p, "ti", 1.05);
      if (a === "ruou") {
        v.ban = 1;
        p.qh = Math.max(p.qh || 0, 55);
        return kq("Hai người uống từ chiều tới sáng, kể lại từng lần đánh nhau, lần nào cũng cãi xem ai thắng. Tới vò thứ chín thì không ai nhớ mình đang cãi gì nữa.", [["Từ túc địch thành bạn", 1]], { ai });
      }
      if (a === "giet") {
        if (!p.cot) p.chet = v.chet = 1; /* thiếu chủ họ Cố có kẻ kéo về, chưa chết được */
        else hang({ k: "kq", bg: "mo", txt: "Ba ngày sau, người ta đào mộ " + p.ten + " lên để dời đi. Trong quan tài chỉ có một vết tay in trên ván, in từ bên ngoài vào.", ch: [[p.ten + " chưa chết hẳn", 0]] });
        tc("thien", -6);
        const g = thuong() * 12;
        l.lt += g;
        l.danhvong += 30;
        G.ghi && G.ghi("Giết " + p.ten + " trên sinh tử đài.");
        return kq("Kiếm hạ. Trên đỉnh Đoạn Hồn chỉ còn gió. Ngươi đứng đó rất lâu, chợt thấy không còn ai đuổi theo sau lưng mình nữa.", [["Được " + so(g) + " linh thạch", 1], ["Danh vọng +30", 1]], { bg: "loi" });
      }
      v.ban = 1;
      p.qh = Math.max(p.qh || 0, 50);
      tc("thien", 5);
      l.danhvong += 20;
      G.ghi && G.ghi("Tha cho " + p.ten + " trên sinh tử đài.");
      return kq(p.ten + " lảo đảo đứng dậy, chắp tay, lần đầu tiên cúi đầu trước ngươi. Từ đó trên đời ngươi có thêm một người bạn khó tính.", [["Từ túc địch thành bạn", 1], ["Danh vọng +20", 1]], { ai });
    }
    return kq("…", []);
  };

  /* túc địch tu theo sát ngươi, và theo ngươi sang giới mới */
  function theo() {
    const p = td(),
      v = v19().td,
      t = T();
    if (!p || !t) return;
    if (!t.ng.includes(p)) {
      const l = L();
      for (const g of l.tgs || []) if (g && g !== t) {
        const i = g.ng.indexOf(p);
        if (i >= 0) g.ng.splice(i, 1);
      }
      const n = t.noi.find((x) => !x.mat && W.xa(x, t) < 80) || t.noi[0];
      p.o = n.id;
      t.ng.push(p);
      cn({ txt: "Ngươi vừa đặt chân tới giới mới, đã nghe một cái tên quen: " + p.ten + " tới trước ngươi ba năm, đang hỏi thăm khắp nơi xem ngươi đã tới chưa.", ai: "ng:" + p.id, lua: [lua("Cười", "Đúng là âm hồn bất tán", ["mo", "qua"])] });
    }
    if (may(35)) v.lech = kep(v.lech + pick([-1, 1]), -3, 4);
    p.lv = kep(lvTa() + v.lech, Math.max(0, lvTa() - 3), Math.min(78, lvTa() + 4));
    const D = root.TKD || require("./data.js");
    p.tu = Math.max(18, Math.min(Math.round(L().tuoi) - 1, Math.floor(D.THO[Math.floor(p.lv / 4)] * 0.85)));
  }

  const mn0 = W.motNam;
  W.motNam = function (k) {
    const r = mn0.apply(this, arguments);
    try {
      const l = L(),
        t = T();
      if (l && t && !t.bc && l.nq && !l.ket && !(l.v18 && l.v18.td && l.v18.td.on)) {
        const v = v19(),
          nam = Math.floor(l.tuoi),
          yy = Math.min(3, k || 1);
        if (!v.td) {
          if (l.r >= 1 && S().hang.length <= 3 && may(25 * yy)) sinh();
        } else {
          theo();
          if (td() && S().hang.length <= 4 && nam - (v.td.nam || 0) >= 5 && may(18 * yy)) gapLai();
        }
      }
    } catch (e) {
      loi(e);
    }
    return r;
  };

  /* ---------- bảng gọn ---------- */
  let moThem = false;
  function gon(h, giu) {
    const i = h.indexOf('<div class="viec">');
    if (i < 0) return h;
    const j = h.indexOf("</div>", i);
    if (j < 0) return h;
    const trong = h.slice(i + 18, j),
      nut = trong.match(/<button[\s\S]*?<\/button>/g) || [];
    if (nut.length <= giu + 1 || nut.join("").length !== trong.replace(/\s+$/, "").length) return h;
    const mo = nut.filter((x) => !/\sdisabled/.test(x)),
      tat = nut.filter((x) => /\sdisabled/.test(x));
    const dau = mo.slice(0, giu),
      sau = mo.slice(giu).concat(tat);
    return (
      h.slice(0, i + 18) +
      dau.join("") +
      '</div><details class="them"' + (moThem ? " open" : "") + "><summary>Thêm việc <small>" + sau.length + "</small></summary>" +
      '<div class="viec">' + sau.join("") + "</div></details>" +
      h.slice(j + 6)
    );
  }
  (root.TKMOD = root.TKMOD || []).push((U) => {
    ["ng", "nv"].forEach((k) => {
      const f0 = U.TO[k];
      if (!f0) return;
      U.TO[k] = function () {
        const r = f0.apply(this, arguments);
        try {
          if (Array.isArray(r) && typeof r[1] === "string") r[1] = gon(r[1], 6);
        } catch (e) {
          loi(e);
        }
        return r;
      };
    });
    const ch0 = U.TO.chuong;
    if (ch0)
      U.TO.chuong = function () {
        const r = ch0.apply(this, arguments);
        try {
          const v = v19().td;
          if (Array.isArray(r) && v) {
            const p = W.ngId(v.id);
            if (p) {
              const tt = v.chet ? "đã chết" : v.ban ? "giờ là bạn" : G.canh(Math.floor(p.lv / 4), p.lv % 4);
              const dong = '<p class="gt">Túc địch: <b>' + U.esc(p.ten) + "</b>, " + U.esc(tt) + ". Gặp " + v.gap + " lần, ngươi thắng " + v.thang + ", thua " + v.thua + ".</p>";
              const i = r[1].indexOf("<h3>Tính cách</h3>");
              r[1] = i >= 0 ? r[1].slice(0, i) + dong + r[1].slice(i) : r[1] + dong;
            }
          }
        } catch (e) {
          loi(e);
        }
        return r;
      };
    if (typeof document !== "undefined") {
      if (!document.getElementById("v19css")) {
        const s = document.createElement("style");
        s.id = "v19css";
        s.textContent =
          ".them{margin-top:8px;border-top:1px solid var(--vien)}" +
          ".them>summary{list-style:none;min-height:44px;display:flex;align-items:center;gap:8px;cursor:pointer;font-weight:700;color:var(--giay2)}" +
          ".them>summary::-webkit-details-marker{display:none}" +
          ".them>summary small{font-weight:400;opacity:.8}" +
          '.them>summary::after{content:"";margin-left:auto;width:8px;height:8px;border:solid var(--giay2);border-width:0 2px 2px 0;transform:rotate(45deg);transition:transform .2s}' +
          ".them[open]>summary::after{transform:rotate(-135deg)}" +
          ".them[open]>.viec{animation:v19mo .22s ease-out}" +
          "@keyframes v19mo{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}" +
          "@media(prefers-reduced-motion:reduce){.them[open]>.viec{animation:none}.them>summary::after{transition:none}}";
        document.head.appendChild(s);
      }
      document.addEventListener(
        "toggle",
        (e) => {
          if (e.target && e.target.classList && e.target.classList.contains("them")) moThem = e.target.open;
        },
        true
      );
    }
  });

  root.TKV19 = { gon, sinh, gapLai };
})(typeof window !== "undefined" ? window : globalThis);
