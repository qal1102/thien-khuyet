/* Thiên Khuyết: hồi kết sau Vĩnh Hằng.
   Sáu con đường, mỗi đường có điều kiện, có trận cuối, có cái giá, và một màn tổng kết cả đời.
   Thành Thiên Đạo thì sang chế độ chơi riêng: điều khiển thế gian, có điểm, có nghịch số, có kẻ thay trời. */
(function (root) {
  const G = root.TKG || require("./engine.js"),
    W = root.TKW || require("./gioi.js");
  const Q = root.TKNQ || require("./nhanqua.js");
  const D = root.TKD || require("./data.js");
  const env = (k, d) => (typeof process !== "undefined" && process.env && process.env[k] !== undefined ? +process.env[k] : d);
  const S = () => G.state(),
    L = () => S().L,
    T = () => W.T && W.T(),
    rnd = () => G.rnd(),
    ri = G.ri,
    pick = G.pick,
    may = (p) => rnd() * 100 < p,
    kep = (x, a, b) => Math.max(a, Math.min(b, x)),
    so = G.so,
    kq = (...a) => G.kq(...a),
    f = W.f;
  const v18 = () => (L().v18 = L().v18 || {});
  const meta = () => (S().W.v18 = S().W.v18 || { ket: {} });
  const tongY = () => {
    const y = L().y || {};
    let s = 0;
    for (const k in y) s += +y[k] || 0;
    return s;
  };
  const dinh = () => L().r >= 19;

  /* ---------- sáu con đường ---------- */
  /* khoá, tên, một dòng, điều kiện (trả về chuỗi thiếu gì hoặc ""), giải thích dài */
  const DUONG = [
    [
      "va",
      "Vá Trời",
      "Đem chín mảnh Thiên Khuyết vá lại lỗ thủng trên trời.",
      () => ((L().manh || 0) >= 9 ? "" : "Cần đủ 9 mảnh Thiên Khuyết, đang có " + (L().manh || 0)),
      "Ngươi trèo lên tận chỗ trời thủng, ghép chín mảnh trời vào. Linh khí thôi đổ xuống như thác. Thế gian yên hơn: ít yêu thú hoá cuồng, ít người chết vì tranh linh mạch, nhưng cũng ít người còn tu được tới cao. Thân ngươi hoá vào lớp trời mới vá, thành một vì sao không tắt. Trận cuối: tám vị Thiên Chủ chết đã lâu, nhưng tàn niệm của họ vẫn không muốn ai chạm vào trời của mình.",
    ],
    [
      "pha",
      "Phá Trời, giải Khuyết Đế",
      "Tới Ma Thổ, chặt xích trói Khuyết Đế, rồi đánh lên trời.",
      () => ((L().manh || 0) >= 5 ? "" : "Cần ít nhất 5 mảnh Thiên Khuyết để mở khoá lời thề, đang có " + (L().manh || 0)),
      "Xích dưới đáy Ma Thổ khoá bằng một lời thề và chín mảnh trời. Có năm mảnh là đủ chặt xích. Khuyết Đế được thả, cùng ngươi xé nốt tám tầng trời. Linh khí tràn xuống không giới hạn: thời đại ai cũng tu được, nhưng cũng là thời loạn, yêu ma đông gấp mười. Trận cuối: Xích Thề Hộ Vệ, rồi tàn niệm Bát Thiên Chủ hợp kích. Thua thì chết thật.",
    ],
    [
      "dao",
      "Hợp Đạo, thành Thiên Đạo",
      "Đánh bại ý chí của trời rồi ngồi vào chỗ của nó.",
      () => (tongY() >= 8 ? "" : "Cần tổng cấp ý cảnh từ 8, đang có " + tongY()),
      "Thiên Đạo không phải người, là luật chạy cả ba giới: ai đột phá, ai gặp kiếp, mưa rơi ở đâu. Hợp Đạo là nuốt luật ấy vào mình. Thắng thì ngươi không còn là một tu sĩ nữa, mà là cái nền của thế gian. Ngươi chơi tiếp ở chế độ Thiên Đạo: ban cơ duyên, giáng kiếp, đặt luật trời, xem các thế hệ sau sống dưới luật của ngươi. Thiên Đạo cũng bị trói: mỗi lần can thiệp là một lần nghịch số tăng, và khi có kẻ tu tới Vĩnh Hằng thì kẻ ấy có quyền thách ngươi, như ngươi đã thách.",
    ],
    [
      "sieu",
      "Siêu Thoát ra Hỗn Độn",
      "Đi qua Thiên Khuyết, ra khỏi cả chín tầng trời.",
      () => (L().t >= 3 && L().xp >= 100 ? "" : "Cần Vĩnh Hằng đại viên mãn, tu vi đầy"),
      "Ngoài chín tầng trời là Hỗn Độn Hải: không ngày đêm, không trên dưới, những thế giới như Thiên Khuyết trôi trong đó như bọt nước. Siêu Thoát là bỏ thế giới này lại. Ở đó không còn cảnh giới cao hơn để leo, chỉ còn đi. Thế giới cũ vẫn sống tiếp không có ngươi. Kiếp sau của ngươi sẽ bắt đầu ở một bọt nước khác, mang theo dấu ấn Khách Hỗn Độn. Trận cuối: Hỗn Độn kiếp, ba đợt, mỗi đợt có thể mất một mệnh hồn.",
    ],
    [
      "tong",
      "Lập Đạo Thống",
      "Ở lại, đặt tông môn của mình lên trên cả thiên hạ.",
      () => (!L().tm ? "Cần đã lập tông môn" : (L().danhvong || 0) < 300 ? "Cần danh vọng từ 300, đang có " + (L().danhvong || 0) : ""),
      "Ngươi không đi đâu cả. Ngươi ngồi xuống, và cả thiên hạ phải tới bái. Tông môn của ngươi thành đạo thống: mọi tông khác nộp cống, đệ tử khắp ba giới gọi ngươi là Tổ. Kiếp sau, ngươi có thể sinh ra trong chính đạo thống ấy. Trận cuối: liên minh các đại tông không phục, phải đánh một trận định thiên hạ.",
    ],
    [
      "luan",
      "Nhập Luân Hồi, giữ ký ức",
      "Tự bước vào luân hồi, mang theo những gì đã học.",
      () => "",
      "Ngươi tự tay khép kiếp này lại, không ai ép. Kiếp sau mang theo nhiều điểm luân hồi hơn bình thường, và mơ hồ nhớ được người cũ. Không có trận cuối. Đây là đường duy nhất không ai cản.",
    ],
  ];
  const duong = (k) => DUONG.find((d) => d[0] === k);


  /* ---------- tổng kết một đời ---------- */
  function tongKet(ten) {
    const l = L(),
      n = Q.nq ? Q.nq() : { tc: {} },
      tc = n.tc || {},
      TR = Q.TRUC || {},
      truc = Object.keys(tc).sort((a, b) => Math.abs(tc[b]) - Math.abs(tc[a]))[0],
      tinh = truc && Math.abs(tc[truc]) >= 15 && TR[truc] ? TR[truc][tc[truc] > 0 ? 1 : 0] : "Không ai đoán được",
      con = (l.con || []).length,
      lu = (l.lu || []).length,
      de = (l.de || []).length,
      cd = n.cd || {},
      cdTop = Object.keys(cd).sort((a, b) => (cd[b] || 0) - (cd[a] || 0))[0],
      CD = Q.CD || {};
    const dong = [
      (l.dao || l.ten) + ", sống " + so(Math.round(l.tuoi)) + " năm, tới " + G.canh(l.r, l.t) + ".",
      "Tính cách cả đời: " + tinh.toLowerCase() + ".",
      lu ? lu + " đạo lữ, " + con + " người con." : con ? con + " người con." : "Không vợ con.",
      de ? de + " đồ đệ." : "",
      l.tm ? "Lập " + l.tm.ten + "." : "",
      cdTop && (cd[cdTop] || 0) >= 30 && CD[cdTop] ? "Cám dỗ vướng nhất: " + CD[cdTop].ten.toLowerCase() + "." : "",
      "Kết cục: " + ten + ".",
    ].filter(Boolean);
    return dong.join(" ");
  }
  function khep(k, txt) {
    const l = L(),
      d = duong(k),
      ten = d ? d[1] : k;
    l.ket = ten;
    l.xongTruyen = 1;
    v18().xong = k;
    const m = meta();
    m.ket[k] = (m.ket[k] || 0) + 1;
    m.cuoi = k;
    G.ghi && G.ghi("Kết cục: " + ten + ".");
    S().hang.push({ k: "chon", bg: "muagat", txt: "Tổng kết một đời. " + tongKet(ten), lua: [["Khép lại kiếp này", "Tính điểm luân hồi, sang kiếp mới", "khep"]] });
    return kq(txt, [["Kết cục: " + ten, 1]], { bg: "muagat" });
  }
  /* di sản cho kiếp sau, nhỏ thôi để không làm game dễ đi */
  const tao0 = G.taoDoi;
  G.taoDoi = function () {
    const r = tao0.apply(this, arguments);
    try {
      const m = S().W && S().W.v18,
        l = L();
      if (m && m.cuoi && l && !l.v18) {
        const k = m.cuoi;
        m.cuoi = null;
        l.v18 = { tu: k };
        const ds = Object.keys(m.ket).length;
        l.vv = l.vv || {};
        l.vv.atk = (l.vv.atk || 0) + 2 * ds;
        l.vv.hp = (l.vv.hp || 0) + 2 * ds;
        if (k === "sieu") l.menh = (l.menh || 1) + 1;
        if (k === "luan") l.lt = (l.lt || 0) + 500;
        if (k === "tong") l.lt = (l.lt || 0) + 300;
      }
    } catch (e) {}
    return r;
  };

  /* ---------- trận cuối của từng đường ---------- */
  const lvTa = () => L().r * 4 + L().t;
  f.v18di = (k) => {
    const l = L(),
      d = duong(k);
    if (!dinh() || !d || v18().xong) return null;
    const thieu = d[3]();
    if (thieu) return kq("Chưa đi được đường này. " + thieu + ".", []);
    if (k === "luan") return khep("luan", "Ngươi ngồi xuống bên bờ sông Vong Xuyên, không uống chén canh người ta đưa. Bên kia sông, có ai đó đang đợi để được sinh ra.");
    if (k === "sieu") return f.v18kiep(0);
    const tran = {
      va: { ten: "Tàn Niệm Bát Thiên Chủ", lv: 79, kho: env("KV", 1.12) },
      pha: { ten: "Xích Thề Hộ Vệ", lv: 77, kho: env("KP", 1.05) },
      dao: { ten: "Ý chí Thiên Đạo", lv: 79, kho: env("KD", 1.15) },
      tong: { ten: "Liên minh đại tông", lv: 78, kho: env("KT", 1.0) },
    }[k];
    return W.danh({ ten: tran.ten, lv: tran.lv, kho: tran.kho, loai: "nguoi", h: "loi" }, "v18thang", [k, 0]);
  };
  W.sau.v18thang = (d, ch, k, b) => {
    if (k === "pha" && !b) {
      S().hang.push({ k: "chon", bg: "loi", txt: "Xích đứt. Từ đáy Ma Thổ, một người tóc trắng đứng dậy, vươn vai như vừa ngủ một giấc ba nghìn năm. Trên trời, tám luồng sáng đang lao xuống.", lua: [["Đánh lên trời cùng Khuyết Đế", "Trận cuối: Bát Thiên Chủ hợp kích", "v18pha2", []]] });
      return kq("Xích Thề Hộ Vệ vỡ thành sắt vụn.", ch);
    }
    if (k === "va") return khep("va", "Mảnh thứ chín vừa khít. Trời liền lại, không còn vết nứt. Đêm ấy người dưới đất thấy thêm một ngôi sao, sáng tới tận sáng.");
    if (k === "pha") return khep("pha", "Tám tầng trời rách toạc. Linh khí đổ xuống như mưa rào, ai ngẩng mặt lên cũng thấy trời xanh không đáy. Khuyết Đế cười lớn, rồi tan vào gió.");
    if (k === "tong") return khep("tong", "Cờ của " + (L().tm ? L().tm.ten : "tông môn ngươi") + " cắm trên đỉnh cao nhất thiên hạ. Từ hôm ấy, lịch của ba giới tính năm theo ngày ngươi lập phái.");
    if (k === "dao") {
      batDau();
      return kq("Ý chí của trời vỡ ra như mặt hồ đóng băng. Ngươi bước vào chỗ trống ấy. Từ giờ, mưa rơi theo ý ngươi.", ch.concat([["Ngươi đã thành Thiên Đạo", 1]]), { bg: "loi" });
    }
    return kq("…", ch);
  };
  G.v18pha2 = () => W.danh({ ten: "Tàn Niệm Bát Thiên Chủ hợp kích", lv: 79, kho: env("KP2", 1.18), loai: "nguoi", h: "loi" }, "v18thang", ["pha", 1]);
  f.v18kiep = (i) => {
    const l = L();
    if (i >= 3) return khep("sieu", "Đợt kiếp cuối tan. Phía trước không còn trời, chỉ có Hỗn Độn Hải mênh mông, bọt nước trôi lấp lánh. Ngươi ngoái lại nhìn Thiên Khuyết một lần, rồi đi.");
    const p = [70, 60, 50][i] + Math.min(15, tongY());
    if (!may(p)) {
      G.matMenh("chết trong Hỗn Độn kiếp");
      if (l.lyDo) return kq("Hỗn Độn nuốt ngươi. Không còn gì để kể.", [["Mất mệnh hồn cuối cùng", 0]]);
      S().hang.push({ k: "chon", bg: "loi", txt: "Đợt kiếp thứ " + (i + 1) + " xé mất một mệnh hồn. Còn " + l.menh + ".", lua: [["Đi tiếp", "Đợt sau", "v18kiepG", [i + 1]], ["Quay về", "Thử lại sau", "thoi", []]] });
      return kq("Một mảnh hồn ngươi rơi vào Hỗn Độn, không bao giờ tìm lại được.", [["Mất một mệnh hồn", 0]], { bg: "loi" });
    }
    S().hang.push({ k: "chon", bg: "loi", txt: "Đợt kiếp thứ " + (i + 1) + " qua. Còn " + (2 - i) + " đợt.", lua: [["Đi tiếp", "Đợt sau, khó hơn", "v18kiepG", [i + 1]]] });
    return kq(["Hỗn Độn ép từ bốn phía. Ngươi giữ được mình.", "Thời gian ngừng chảy. Ngươi vẫn đứng.", "Mọi ký ức muốn rời khỏi ngươi. Ngươi giữ lại cái quan trọng nhất."][i], [["Qua đợt " + (i + 1), 1]], { bg: "loi" });
  };
  G.v18kiepG = (i) => f.v18kiep(+i);

  /* ---------- chế độ Thiên Đạo ---------- */
  const td = () => v18().td;
  function batDau() {
    v18().td = { on: 1, diem: 30, nghich: 0, nam: 0, luat: "", su: [], chon: null };
    G.ghi && G.ghi("Hợp Đạo, thành Thiên Đạo.");
  }

  const ghiTd = (s) => {
    const o = td();
    o.su.unshift(s);
    o.su = o.su.slice(0, 10);
  };
  const LUAT = {
    nhe: ["Kiếp nhẹ", "Người tu đột phá dễ hơn, thiên hạ đông cao thủ, nghịch số tăng nhanh"],
    nang: ["Kiếp nặng", "Ít người lên cao, thế gian yên, nghịch số tăng chậm"],
    linh: ["Linh khí dồi dào", "Người thường dễ mở linh căn, dân số tu sĩ tăng"],
    kho: ["Mạt pháp", "Linh khí cạn dần, tu sĩ già đi mà không tiến"],
  };
  const songNg = () => T().ng.filter((p) => !p.chet && !p.q);
  const top = () => songNg().sort((a, b) => b.lv - a.lv);
  function namTd(n) {
    const o = td(),
      st = S();
    for (let i = 0; i < n; i++) {
      W.motNam(1);
      st.hang = [];
      st.canh = null;
      o.nam++;
      o.diem += Math.min(3, 1 + Math.floor(songNg().filter((p) => p.lv >= 50).length / 15));
      o.nghich = kep(o.nghich + (o.luat === "nhe" ? 0.6 : o.luat === "nang" ? 0.15 : 0.35) * (1 + (o.epN || 0) * 0.25), 0, 100);
      songNg().forEach((p) => {
        if (o.luat === "nhe" && may(8)) p.lv = Math.min(78, p.lv + 1);
        if (o.luat === "nang" && p.lv >= 30 && may(5)) p.lv = Math.max(0, p.lv - 1);
        if (o.luat === "linh" && p.lv < 10 && may(10)) p.lv++;
        if (o.luat === "kho" && may(4)) p.lv = Math.max(0, p.lv - 1);
        if (p.tmc && may(25)) p.lv = Math.min(79, p.lv + 1);
      });
      const tr = top()[0];
      if ((tr && tr.lv >= 76 && o.nam - (o.thN || 0) >= 30 && may(5)) || o.nghich >= 100) {
        o.thN = o.nam;
        thach(tr);
        return kq("Có kẻ đứng lên thách trời.", [["Nghịch số " + Math.round(o.nghich), 0]], { bg: "loi" });
      }
    }
    return null;
  }
  function thach(p) {
    const o = td();
    const ten = p ? p.ten : "Một kẻ vô danh";
    const gia = giaEp();
    S().hang.push({
      k: "chon",
      bg: "loi",
      txt: ten + " tu tới đỉnh, ngẩng mặt lên trời: \"Luật này ta không phục.\" Nghịch số " + Math.round(o.nghich) + ". Thiên Đạo điểm còn " + o.diem + ".",
      lua: [
        ["Ép xuống bằng thiên phạt", o.diem >= gia ? "Tốn " + gia + " điểm. Lần ép thứ " + ((o.epN || 0) + 1) + ", lòng người càng oán" : "Cần " + gia + " điểm, không đủ", "v18ep", [p ? p.id : ""]],
        ["Nhường ngôi", "Kết cục: Thiên Đạo nhường ngôi", "v18nhuong", [p ? p.id : ""]],
      ],
    });
  }
  const giaEp = () => 40 + 30 * (td().epN || 0);
  G.v18ep = (id) => {
    const o = td(),
      p = id && W.ngId(id);
    const gia = giaEp();
    if (o.diem < gia) return G.v18nhuong(id);
    o.diem -= gia;
    o.epN = (o.epN || 0) + 1;
    o.nghich = o.nghich >= 100 ? 55 + Math.min(35, o.epN * 5) : kep(o.nghich + 15, 0, 99);
    if (p) {
      p.lv = Math.max(0, p.lv - 12);
      p.tmc = 0;
    }
    ghiTd("Năm " + o.nam + ": giáng thiên phạt lên " + (p ? p.ten : "kẻ nghịch thiên") + ".");
    return kq("Sét đánh ba ngày ba đêm. " + (p ? p.ten + " sống, nhưng tu vi rơi mất ba đại cảnh giới." : "Kẻ nghịch thiên tan thành tro."), [["Nghịch số còn " + Math.round(o.nghich), 0]], { bg: "loi" });
  };
  G.v18nhuong = (id) => {
    const p = id && W.ngId(id);
    return khep("dao", "Ngươi buông luật trời ra. " + (p ? p.ten : "Kẻ mới") + " bước vào chỗ ngươi vừa ngồi. Ngươi nhìn thế gian lần cuối, thấy nó vẫn chạy, không cần ngươi.");
  };
  const CAN = { co: 10, chon: 15, tai: 12, bi: 8, cho: 6, thu: 10, duyen: 5 };
  f.v18td = (viec, id, id2) => {
    const o = td();
    if (!o || !o.on) return null;
    const t = T();
    if (viec === "nam") return namTd(1) || kq("Một năm trôi qua dưới luật của ngươi.", [["Thiên Đạo điểm: " + o.diem, 1]]);
    if (viec === "muoi") return namTd(10) || kq("Mười năm trôi qua. " + ((top()[0] || {}).ten || "Không ai") + " đang đứng đầu thiên hạ.", [["Thiên Đạo điểm: " + o.diem, 1]]);
    if (viec === "luat") {
      if (!LUAT[id]) return null;
      if (o.luatN !== undefined && o.nam - o.luatN < 50) return kq("Luật trời mới đổi " + (o.nam - o.luatN) + " năm trước. Đổi luật quá dày thì thế gian loạn.", []);
      o.luat = id;
      o.luatN = o.nam;
      o.nghich = kep(o.nghich + 5, 0, 100);
      ghiTd("Năm " + o.nam + ": đặt luật " + LUAT[id][0] + ".");
      return kq("Luật trời đổi: " + LUAT[id][0] + ". " + LUAT[id][1] + ".", []);
    }
    if (viec === "roi") return khep("dao", "Ngươi rời ngôi trời khi chưa ai ép. Luật cũ vẫn chạy, như cái cối xay tự quay sau khi người xay đã đi.");
    const g = CAN[viec];
    if (!g) return null;
    if (o.diem < g) return kq("Không đủ Thiên Đạo điểm. Cần " + g + ", đang có " + o.diem + ".", []);
    const p = id && W.ngId(id);
    if (viec === "co" && p) {
      p.lv = Math.min(76, p.lv + ri(2, 4));
      ghiTd("Năm " + o.nam + ": ban cơ duyên cho " + p.ten + ".");
    } else if (viec === "chon" && p) {
      songNg().forEach((q) => (q.tmc = 0));
      p.tmc = 1;
      o.chon = p.id;
      ghiTd("Năm " + o.nam + ": chọn " + p.ten + " làm thiên mệnh chi tử.");
    } else if (viec === "thu" && p) {
      p.lv = Math.max(0, p.lv - 4);
      o.nghich = kep(o.nghich + 5, 0, 100);
      ghiTd("Năm " + o.nam + ": thu linh căn của " + p.ten + ".");
    } else if (viec === "tai") {
      const n = W.noiId(id);
      if (!n) return null;
      const ds = t.ng.filter((q) => !q.chet && !q.q && q.o === n.id);
      const chet = ds.filter(() => may(30));
      chet.forEach((q) => (W.chetNg ? W.chetNg(q, "chết trong thiên tai") : (q.chet = 1)));
      o.nghich = kep(o.nghich + 8, 0, 100);
      ghiTd("Năm " + o.nam + ": giáng thiên tai xuống " + n.ten + ", " + chet.length + " người chết.");
    } else if (viec === "bi") {
      const n = pick(t.noi.filter((q) => q.k === "bi"));
      if (!n) return kq("Thế gian này không có bí cảnh nào để mở.", []);
      n.mo = t.thang;
      ghiTd("Năm " + o.nam + ": mở " + n.ten + ".");
    } else if (viec === "cho") {
      const ds = songNg().filter((q) => q.lv < 6);
      const q = pick(ds);
      if (!q) return kq("Không còn người thường nào để ban linh căn.", []);
      q.lv += ri(3, 6);
      q.tai = Math.min(5, (q.tai || 1) + 1);
      ghiTd("Năm " + o.nam + ": ban linh căn cho " + q.ten + ".");
    } else if (viec === "duyen") {
      const a = p,
        b = W.ngId(id2);
      if (!a || !b || a === b || a.vc || b.vc || a.tu < 18 || b.tu < 18) return kq("Hai người này không kết duyên được.", []);
      a.vc = b.id;
      b.vc = a.id;
      ghiTd("Năm " + o.nam + ": se duyên " + a.ten + " với " + b.ten + ".");
    } else return null;
    o.diem -= g;
    return kq(o.su[0] || "Xong.", [["Thiên Đạo điểm còn " + o.diem, 1]], { bg: "loi" });
  };

  /* ---------- giao diện: trang hồi kết, trang Thiên Đạo, dòng ở Tiếng tăm ---------- */
  (root.TKMOD = root.TKMOD || []).push((U) => {
    const n = U.nut,
      esc = U.esc;
    U.TO.hoiket = () => {
      const l = L(),
        o = td();
      let h = "<p>Vĩnh Hằng là cảnh giới cuối. Tới đó, kiếp này không tự kết thúc: ngươi chọn một trong sáu con đường. Mỗi đường có điều kiện, có trận cuối, có cái giá. Đi xong là khép kiếp, có màn tổng kết cả đời.</p>";
      if (o && o.on) h += '<div class="viec">' + n("moTo|thiendao", "Mở bàn Thiên Đạo", "Ngươi đang là Thiên Đạo") + "</div>";
      h += DUONG.map((d) => {
        const thieu = d[3](),
          duoc = dinh() && !thieu && !v18().xong && !(o && o.on);
        return "<h3>" + esc(d[1]) + "</h3><p>" + esc(d[4]) + "</p>" + (dinh() && !(o && o.on) ? '<div class="viec">' + n("viecm|v18di|" + d[0], "Đi đường này", thieu || "Đủ điều kiện", { tat: !duoc }) + "</div>" : '<p class="gt">' + (thieu ? esc(thieu) + ". " : "") + (dinh() ? "" : "Cần tới Vĩnh Hằng.") + "</p>");
      }).join("");
      h += "<h3>Sau đó còn gì không?</h3><p>Không có cảnh giới thứ hai mươi mốt. Sau Vĩnh Hằng chỉ có lựa chọn. Thiên Đạo là ngồi lại trông thế gian. Siêu Thoát là đi hẳn ra Hỗn Độn, và kiếp sau bắt đầu ở một thế giới khác. Những đường còn lại khép kiếp ở đây, để lại dấu cho kiếp sau.</p>";
      const m = S().W.v18;
      if (m && Object.keys(m.ket || {}).length) h += '<p class="gt">Đã đi qua: ' + Object.keys(m.ket).map((k) => esc((duong(k) || [0, k])[1])).join(", ") + ". Mỗi đường khác nhau từng đi cho kiếp sau thêm 2% công và máu.</p>";
      return ["Hồi kết: sau Vĩnh Hằng", h];
    };
    U.TO.thiendao = () => {
      const o = td();
      if (!o || !o.on) return ["Thiên Đạo", "<p>Ngươi chưa phải Thiên Đạo.</p>"];
      const tp = top().slice(0, 6),
        cho = T().noi.filter((q) => W.ngO && W.ngO(q).length && !q.an).slice(0, 6);
      let h =
        "<p><b>Thiên Đạo điểm " +
        o.diem +
        "</b>, mỗi năm thêm theo số cao thủ trong thiên hạ. <b>Nghịch số " +
        Math.round(o.nghich) +
        "/100</b>: tới 100, hoặc có kẻ tu tới đỉnh, thì có người thách ngươi. Luật đang chạy: " +
        (o.luat ? esc(LUAT[o.luat][0]) : "luật cũ của trời") +
        ". Năm thứ " +
        o.nam +
        ".</p>";
      h += '<div class="viec">' + n("viecm|v18td|nam", "Cho một năm trôi qua", "") + n("viecm|v18td|muoi", "Cho mười năm trôi qua", "") + "</div>";
      h += "<h3>Luật trời</h3><div class=\"viec\">" + Object.keys(LUAT).map((k) => n("viecm|v18td|luat|" + k, LUAT[k][0], LUAT[k][1], { tat: o.luat === k })).join("") + "</div>";
      h +=
        "<h3>Những người mạnh nhất</h3><div class=\"viec\">" +
        tp
          .map(
            (p) =>
              n("viecm|v18td|co|" + p.id, "Ban cơ duyên: " + esc(p.ten), G.canh(Math.floor(p.lv / 4), p.lv % 4) + ". " + CAN.co + " điểm") +
              n("viecm|v18td|thu|" + p.id, "Thu linh căn: " + esc(p.ten), CAN.thu + " điểm, nghịch số +5") +
              (p.tmc ? "" : n("viecm|v18td|chon|" + p.id, "Chọn làm thiên mệnh chi tử", CAN.chon + " điểm, người này lớn nhanh")),
          )
          .join("") +
        "</div>";
      h += "<h3>Thiên tai, bí cảnh, linh căn</h3><div class=\"viec\">" + cho.map((q) => n("viecm|v18td|tai|" + q.id, "Giáng thiên tai: " + esc(q.ten), CAN.tai + " điểm, nghịch số +8")).join("") + n("viecm|v18td|bi", "Mở một bí cảnh", CAN.bi + " điểm") + n("viecm|v18td|cho", "Ban linh căn cho một người thường", CAN.cho + " điểm") + "</div>";
      if (tp.length >= 2) h += '<div class="viec">' + n("viecm|v18td|duyen|" + tp[0].id + "|" + tp[1].id, "Se duyên " + esc(tp[0].ten) + " với " + esc(tp[1].ten), CAN.duyen + " điểm") + "</div>";
      if (o.su.length) h += "<h3>Thiên thư</h3><ul class=\"su\">" + o.su.map((s) => "<li>" + esc(s) + "</li>").join("") + "</ul>";
      h += '<div class="viec">' + n("viecm|v18td|roi", "Rời ngôi trời", "Khép kiếp, kết cục Thiên Đạo") + "</div>";
      return ["Thiên Đạo", h];
    };
    const ch0 = U.TO.chuong;
    if (ch0)
      U.TO.chuong = function () {
        const r = ch0.apply(this, arguments);
        try {
          if (Array.isArray(r)) {
            const o = td();
            const b = '<div class="viec">' + (o && o.on ? n("moTo|thiendao", "Bàn Thiên Đạo", "Ngươi đang là Thiên Đạo") : n("moTo|hoiket", dinh() ? "Hồi kết: chọn con đường cuối" : "Hồi kết: sau Vĩnh Hằng là gì", dinh() ? "Ngươi đã tới đỉnh" : "Sáu con đường, đọc trước")) + "</div>";
            const i = r[1].indexOf("<h3>Tính cách</h3>");
            r[1] = i >= 0 ? r[1].slice(0, i) + b + r[1].slice(i) : b + r[1];
          }
        } catch (e) {}
        return r;
      };
  });

  /* tới Vĩnh Hằng lần đầu thì báo có hồi kết */
  const mn0 = W.motNam;
  W.motNam = function (k) {
    const r = mn0.apply(this, arguments);
    try {
      const l = L();
      if (l && dinh() && !v18().bao && !v18().xong) {
        v18().bao = 1;
        S().hang.push({ k: "chon", bg: "muagat", txt: "Ngươi đã đứng ở chỗ cao nhất của chín tầng trời. Không còn cảnh giới nào để leo. Từ đây chỉ còn chọn: vá trời, phá trời, thành Thiên Đạo, siêu thoát, lập đạo thống, hay tự bước vào luân hồi. Trang Hồi kết ở mục Tiếng tăm ghi rõ từng đường.", lua: [["Để sau", "Đọc ở mục Tiếng tăm", "thoi", []]] });
      }
    } catch (e) {}
    return r;
  };
  root.TKV18 = { DUONG, LUAT, td: () => td() };
  if (typeof module !== "undefined") module.exports = root.TKV18;
})(typeof window !== "undefined" ? window : globalThis);
