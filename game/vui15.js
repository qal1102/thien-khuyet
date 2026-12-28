/* Thiên Khuyết: thêm người, thêm nơi, thêm chuyện.
   Mỗi người có xuất thân, sở thích, câu cửa miệng riêng. Mỗi giới có thêm quán trọ, chợ phiên, cổ tự, bến đò, lôi đài, động phủ bỏ hoang.
   Chỉ thêm, không sửa những gì có sẵn. */
(function (root) {
  const G = root.TKG || require("./engine.js"),
    W = root.TKW || require("./gioi.js"),
    C = root.TKC || require("./chuyen.js");
  const Q = root.TKNQ || require("./nhanqua.js");
  const H = {};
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
    kq = (...a) => G.kq(...a),
    f = W.f,
    cd = (k, v) => Q.cd && Q.cd(k, v),
    tc = (k, v) => Q.tc && Q.tc(k, v),
    xa = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const bam = (s) => {
    let h = 7;
    for (const x of String(s)) h = (h * 31 + x.charCodeAt(0)) >>> 0;
    return h;
  };
  const chon = (p, a, muoi) => a[bam(p.id + (muoi || "")) % a.length];

  /* ---------- người: xuất thân, sở thích, câu cửa miệng ---------- */
  /* tên, chuyện đời kể khi thân, ngón nghề dạy được (hiệu ứng nhỏ, một lần), câu tả ngón nghề */
  const XT = {
    nong: ["con nhà nông", "Cha mẹ cày ruộng cả đời. Năm mười hai tuổi có ông đạo sĩ đi qua xin nước, nhìn tay rồi bảo đi theo.", "ll+2", "cách thở cho dài hơi khi làm việc nặng"],
    theGia: ["công tử thế gia", "Nhà có ba đời trưởng lão. Không ai hỏi có muốn tu không, chỉ hỏi bao giờ thì Trúc Cơ.", "lt+120", "cách mặc cả ở phường thị cho khỏi bị chém giá"],
    coNhi: ["cô nhi", "Lớn lên ở miếu hoang. Không biết họ thật của mình, cái tên bây giờ là tự đặt.", "hp+2", "cách ngủ ngồi mà vẫn nghe được tiếng động"],
    tanTu: ["tán tu", "Không tông không phái. Cả đời học lóm, đánh nhau với mọi thứ có răng.", "atk+1", "một đòn hiểm học được sau lần suýt chết"],
    pheDo: ["phế đồ bị đuổi khỏi sư môn", "Bị đuổi vì một chuyện không làm. Ai hỏi thì cười, nhưng không bao giờ đi ngang qua núi cũ.", "xp+30", "một đoạn khẩu quyết sư môn cũ cấm truyền"],
    diet: ["hậu nhân một tông môn đã diệt", "Tông môn bị diệt trong một đêm. Còn giữ được nửa khối ngọc bài và một cái tên phải trả thù.", "xp+40", "nửa bộ công pháp gia truyền"],
    buon: ["con nhà buôn", "Lớn lên trên lưng ngựa thồ. Biết giá muối ở mười hai trấn, biết người nào nói dối khi trả tiền.", "lt+150", "cách nhìn hàng thật hàng giả"],
    thuSinh: ["thư sinh thi trượt", "Thi ba lần, trượt ba lần. Lần cuối đốt sách ở bờ sông thì gặp một con cá biết nói.", "xp+25", "cách đọc chữ triện trên bia cổ"],
    thoRen: ["thợ rèn", "Cả nhà làm lò rèn ở chân núi. Tay chai đến mức cầm phi kiếm cũng không thấy nóng.", "atk+1", "cách mài lưỡi kiếm cho bén lâu"],
    thoSan: ["thợ săn", "Săn thú từ năm tám tuổi. Biết con gì vừa đi qua chỉ bằng cách ngửi đất.", "hp+2", "cách dò dấu chân yêu thú"],
    yNu: ["con nhà lang y", "Bố bốc thuốc, mẹ châm cứu. Cứu được nhiều người, không cứu được chính mẹ mình.", "hp+3", "vài huyệt cầm máu"],
    caNuong: ["ca nương trà lâu", "Hát ở trà lâu từ năm mười bốn tuổi. Nghe nhiều chuyện của tu sĩ quá nên tự đi tu.", "lt+80", "cách nghe ngóng tin tức mà không ai để ý"],
    tieuSu: ["tiểu sư chùa núi", "Lớn lên trong chùa. Xuống núi để tìm một người, gặp rồi mới biết người ấy không đáng tìm.", "xp+20", "một bài kinh làm tâm yên"],
    linhBinh: ["lính cũ biên ải", "Giữ ải mười năm. Đồng đội chết hết trong một trận, chỉ còn mình về.", "hp+3", "cách đứng thế thủ khi bị vây"],
    thamTu: ["bộ khoái nha môn", "Làm bộ khoái bắt trộm. Một lần bắt nhầm tu sĩ, bị đánh gãy chân, nằm ba tháng thì mở được linh căn.", "atk+1", "cách đọc vết đánh còn lại trên xác"],
    laiDo: ["con nhà chài lưới", "Lớn lên trên sông. Bơi giỏi hơn đi bộ, ghét nhất là trời yên biển lặng.", "ll+2", "cách thở dưới nước lâu hơn người thường"],
    anMay: ["ăn mày", "Ăn mày từ năm năm tuổi. Biết chỗ nào trong thành rơi linh thạch nhiều nhất.", "lt+60", "chỗ hay có người đánh rơi đồ"],
    hoangToc: ["con rơi của hoàng tộc", "Mẹ là cung nữ. Có một miếng ngọc khắc rồng, chưa bao giờ dám đem ra.", "danhvong+6", "lễ nghi để vào được chỗ quyền quý"],
  };
  /* sở thích: tên, quà hợp ý, giá quà (lần linh thạch gốc) */
  const THICH = {
    ruou: ["rượu ngon", "một vò rượu ủ hoa đào", 50],
    tra: ["trà núi", "một gói trà sương núi", 40],
    co: ["đánh cờ", "một bộ cờ đá ngọc", 70],
    hoa: ["hoa cỏ", "một chậu lan núi", 35],
    sach: ["sách cổ", "một cuốn thư tịch cũ", 60],
    kiem: ["kiếm tốt", "một thanh đoản kiếm sắc", 90],
    ngot: ["đồ ngọt", "một hộp bánh hạnh nhân", 25],
    dan: ["đàn hát", "một cây sáo trúc", 45],
    tien: ["linh thạch", "một túi linh thạch", 80],
    thu: ["thú nhỏ", "một con mèo tam thể", 30],
    hoaTrang: ["phấn son", "một hộp phấn từ phương nam", 55],
    thit: ["thịt nướng", "một xiên thịt yêu thú nướng", 20],
  };
  /* câu cửa miệng theo tính */
  const CAU = {
    nghia: ["Thấy chuyện không vừa mắt thì ta không ngồi yên được.", "Nợ ơn thì trả, nợ máu cũng trả.", "Đi đường gặp kẻ yếu thì phải đỡ một tay."],
    tham: ["Chuyện gì cũng có giá cả, đạo hữu ạ.", "Lời lãi trước, tình nghĩa sau.", "Ta không tham, ta chỉ biết tính."],
    lanh: ["Ừ.", "Nói nhanh, ta bận.", "Không liên quan tới ta."],
    ngao: ["Thiên hạ lắm kẻ tầm thường, ngươi đừng làm một trong số đó.", "Ta nói thì người khác nghe.", "Muốn ta nhìn thì phải đủ tầm."],
    gian: ["Đạo hữu nói gì cũng đúng, ha ha.", "Bạn hôm nay, mai thì chưa biết.", "Ta biết một chuyện, ngươi có muốn mua không?"],
    hien: ["Có gì cứ nói, ta giúp được thì giúp.", "Đừng nóng, ngồi uống chén trà đã.", "Trời còn dài, lo gì."],
    si: ["Cả đời này chỉ cần một người là đủ.", "Đợi thêm một chút nữa thôi.", "Ngươi có từng thương ai tới quên ăn quên ngủ chưa?"],
    cuong: ["Nói nhiều làm gì, ra đây đánh một trận!", "Đánh xong rồi hẵng làm bạn.", "Yếu thì về nhà mà ôm gối."],
  };
  const hoXT = (p) => {
    if (!p.xt) p.xt = chon(p, Object.keys(XT), "x");
    if (!p.thich) p.thich = chon(p, Object.keys(THICH), "t");
    return p;
  };
  H.hoXT = hoXT;
  const cauCua = (p) => chon(p, CAU[p.tam] || CAU.hien, "c");
  H.cau = cauCua;
  const ta = (p) => (p.gt === "f" ? "nàng" : "hắn");

  /* người mới tạo ra đều có hồ sơ */
  const tao0 = W.taoNg;
  W.taoNg = function (o) {
    const p = tao0.apply(this, arguments);
    try {
      if (p && !p.q) hoXT(p);
    } catch (e) {}
    return p;
  };
  /* câu cửa miệng khi trò chuyện */
  const tro0 = f.troNg;
  if (tro0)
    f.troNg = function (id) {
      const r = tro0.apply(this, arguments);
      try {
        const p = W.ngId(id);
        if (r && r.txt && p && !p.q && !p.chet) {
          hoXT(p);
          if (!/^"/.test(r.txt)) r.txt = '"' + cauCua(p) + '" ' + r.txt;
        }
      } catch (e) {}
      return r;
    };

  /* tương tác thêm với người */
  const giaQua = (p) => Math.round(THICH[hoXT(p).thich][2] * gia());
  f.v15tang = (id) => {
    const l = L(),
      p = W.ngId(id);
    if (!p || p.chet) return null;
    hoXT(p);
    const t = T(),
      g = giaQua(p),
      th = THICH[p.thich];
    if (l.lt < g) return null;
    if (p.tangT && p.tangT > t.thang) return kq(p.ten + ' xua tay: "Mới tặng rồi, ngươi định làm ta ngại chết à?"', []);
    l.lt -= g;
    p.tangT = t.thang + 6;
    W.themQh(p, 15);
    if (p.thich === "tien") tc("liem", -1);
    return kq(
      p.ten + " mở gói quà, thấy " + th[1] + ". " + ({ lanh: "Mặt không đổi, nhưng cất rất cẩn thận.", ngao: '"Cũng biết chọn đấy."', cuong: '"Được! Lần sau ta đánh nhẹ tay hơn."', gian: '"Đạo hữu tinh ý quá, ta nhớ rồi."', si: "Ôm món quà vào lòng, nhìn ngươi lâu không nói.", tham: "Ước lượng giá trong ba hơi thở, rồi cười tươi.", hien: '"Sao lại tốn kém thế này."', nghia: '"Ơn này ta ghi."' }[p.tam] || "Cười rất lâu."),
      [["Mất " + so(g) + " linh thạch", 0], ["Thân với " + p.ten + " hơn nhiều", 1]],
      { ai: "ng:" + p.id, bg: "nhacu" },
    );
  };
  f.v15doi = (id) => {
    const p = W.ngId(id);
    if (!p || p.chet) return null;
    hoXT(p);
    if (p.keDoi) return kq(p.ten + " đã kể chuyện đời mình rồi. Hôm nay chỉ ngồi im uống trà.", []);
    if (W.qh(p) < 35) return kq(p.ten + ' lắc đầu: "Chưa thân tới mức kể mấy chuyện ấy."', []);
    p.keDoi = 1;
    W.themQh(p, 8);
    W.qua && W.qua(0.2, 1);
    const x = XT[p.xt];
    return kq(p.ten + " là " + x[0] + ". " + x[1], [["Biết thêm về " + p.ten, 1]], { ai: "ng:" + p.id, bg: "nhacu" });
  };
  f.v15nghe = (id) => {
    const l = L(),
      p = W.ngId(id);
    if (!p || p.chet) return null;
    hoXT(p);
    if (p.dayNghe) return kq(p.ten + " đã dạy ngươi rồi. Ngón nghề này mỗi người chỉ truyền một lần.", []);
    if (W.qh(p) < 55) return kq(p.ten + ' cười: "Ngón nghề nhà ta, đâu dễ dạy người ngoài."', []);
    p.dayNghe = 1;
    W.qua && W.qua(1, 1);
    if (S().canh) return S().canh;
    const x = XT[p.xt];
    return kq(p.ten + " dạy ngươi " + x[3] + ". Một tháng sau ngươi làm được, dù chưa đẹp bằng.", (W.ap || G.ap)(x[2]), { ai: "ng:" + p.id, bg: "nhacu" });
  };
  f.v15ruou = (id) => {
    const l = L(),
      p = W.ngId(id),
      g = Math.round(30 * gia());
    if (!p || p.chet || l.lt < g) return null;
    const t = T();
    if (p.ruouT && p.ruouT > t.thang) return kq(p.ten + " vẫn còn say từ bữa trước.", []);
    l.lt -= g;
    p.ruouT = t.thang + 3;
    W.themQh(p, p.thich === "ruou" ? 12 : 7);
    W.qua && W.qua(0.1, 1);
    const ke = pick([
      p.ten + " uống tới chén thứ năm thì bắt đầu kể chuyện thời trẻ, tới chén thứ tám thì kể lại từ đầu.",
      "Hai người uống tới khi quán dọn ghế. " + p.ten + " vỗ vai ngươi ba cái rất mạnh.",
      p.ten + " không uống được, mới hai chén đã đỏ mặt, nhưng nhất định không chịu thua.",
      p.ten + " say, đọc một bài thơ dở tệ rồi bắt ngươi khen.",
    ]);
    return kq(ke, [["Mất " + so(g) + " linh thạch", 0], ["Thân hơn", 1]], { ai: "ng:" + p.id, bg: "nhacu" });
  };

  /* ---------- nơi mới ---------- */
  const LOAI = {
    quan: ["Quán trọ", "thon", "Gác hai có ba phòng trọ, dưới nhà có bốn bàn rượu. Bàn nào cũng có người đang nói dối.", "nhacu"],
    cho: ["Chợ phiên", "thanh", "Mỗi tháng họp một lần. Bán đủ thứ, từ gà vịt tới pháp bảo không rõ nguồn gốc.", "nhacu"],
    chua: ["Cổ tự", "cong", "Mái ngói rêu phủ, chuông chiều đánh ba tiếng. Lão hoà thượng quét sân không ngẩng đầu.", "tamphu"],
    ben: ["Bến đò", "suoi", "Một con đò, một lão lái, một cây đèn. Lão lái đò biết nhiều hơn lão nói.", "nhacu"],
    vo: ["Lôi đài", "dien", "Sàn đá loang vết máu cũ. Người xem đặt cược ồn hơn người đánh.", "vankiem"],
    phu: ["Động phủ bỏ hoang", "hang", "Cửa đá nứt, cấm chế đã tan. Chủ cũ đi đâu thì không ai biết.", "bequan"],
  };
  Object.assign(C.LOAI, LOAI);
  if (W.LOAI && W.LOAI !== C.LOAI) Object.assign(W.LOAI, LOAI);
  const TEN = {
    quan: ["Duyệt Lai Khách Điếm", "Long Môn Khách Sạn", "Quy Nhạn Quán", "Tam Bôi Tửu Quán", "Hữu Duyên Quán", "Nghênh Tiên Lâu", "Bán Đạo Khách Xá", "Bạch Vân Quán Trọ"],
    cho: ["Quỷ Thị Đêm", "Chợ Phiên Lạc Hà", "Chợ Đá Tây Sơn", "Bách Bảo Hội", "Chợ Muối Bến Cũ", "Tạp Hoá Phố Vạn Đạo"],
    chua: ["Lan Nhã Tự", "Hàn Sơn Tự", "Thanh Lương Tự", "Vô Ưu Đạo Quán", "Bạch Mã Tự", "Thiên Ninh Quán"],
    ben: ["Bến Đò Lau Trắng", "Bến Cô Chu", "Độ Khẩu Vọng Giang", "Bến Liễu Rủ", "Bến Trăng Khuyết"],
    vo: ["Lôi Đài Thiết Huyết", "Võ Trường Tam Quan", "Đấu Trường Hắc Thạch", "Lôi Đài Phong Vân"],
    phu: ["Động Phủ Tử Hà", "Thạch Thất Vô Danh", "Hang Lão Đạo", "Động Thanh Ngưu", "Thất Tinh Thạch Phủ", "Tàn Phủ Kim Ô"],
  };
  const SO = { quan: 3, cho: 2, chua: 2, ben: 2, vo: 1, phu: 2 };
  const GOC = { quan: ["thon", "tran", "thanh", "kinh"], cho: ["tran", "thanh", "kinh"], vo: ["thanh", "kinh", "tran"], ben: ["thon", "tran", "thanh"], chua: ["linh", "an", "thon", "tran"], phu: ["linh", "an", "di", "sao"] };
  function datNoi(t, k, goc, dung) {
    for (let i = 0; i < 260; i++) {
      const a = rnd() * 6.283,
        d = 50 + rnd() * (k === "phu" || k === "chua" ? 160 : 110),
        x = Math.round(goc.x + Math.cos(a) * d),
        y = Math.round(goc.y + Math.sin(a) * d);
      if (x < 40 || y < 50 || x > t.rong - 40 || y > t.cao - 50) continue;
      const e = W.dat ? W.dat(t, x, y) : "dong";
      if (e === "bien" || (W.docao && W.docao(t, x, y) < 0.42)) continue;
      if (t.noi.some((q) => Math.hypot(q.x - x, q.y - y) < 40)) continue;
      const ten = TEN[k].find((s) => !dung.has(s)) || pick(TEN[k]) + " " + pick(["Đông", "Tây", "Nam", "Bắc"]);
      dung.add(ten);
      const o = { id: "n" + ++t.dem, k, ten, x, y, lv: goc.lv || 0, lk: k === "phu" ? 3 : k === "chua" ? 2 : 1, an: goc.an ? 1 : 0, e, v15: 1 };
      t.noi.push(o);
      return o;
    }
    return null;
  }
  function moNoi(t) {
    if (!t || t.bc || t.v15n) return;
    t.v15n = 1;
    const dung = new Set(t.noi.map((n) => n.ten));
    for (const k in SO) {
      const ds = t.noi.filter((n) => GOC[k].includes(n.k) && !n.mat);
      for (let i = 0; i < SO[k] + (t.g === 2 && k !== "vo" ? 1 : 0); i++) {
        const g = pick(ds);
        if (g) datNoi(t, k, g, dung);
      }
    }
  }
  H.moNoi = moNoi;

  /* thêm người: dân phố, khách trọ, người đi chợ, sư sãi, lái đò, võ sĩ */
  const DANO = { kinh: 3, thanh: 2, tran: 1, thon: 1, quan: 2, cho: 2, chua: 1, ben: 1, vo: 2 };
  function themDan(t) {
    if (!t || t.bc) return;
    const sinh = t.ng.filter((p) => !p.chet && p.v15),
      can = {};
    for (const n of t.noi) if (DANO[n.k] && !n.mat) can[n.id] = DANO[n.k];
    for (const p of sinh) if (can[p.o] > 0) can[p.o]--;
    const l0 = [0, 20, 36][t.g] || 0,
      tong = t.noi.reduce((s, n) => s + (!n.mat && DANO[n.k] ? DANO[n.k] : 0), 0);
    let moi = 0,
      con = Math.min(30, tong - sinh.length);
    for (const id in can)
      for (let i = 0; i < can[id] && moi < con; i++) {
        const n = W.noiId(id, t);
        if (!n) continue;
        const p = W.taoNg({ o: id, lv: kep(l0 + Math.floor(Math.pow(rnd(), 1.6) * ((n.lv || l0) - l0 + 4)), l0, 79) });
        p.v15 = 1;
        p.tu = ri(18, 58);
        hoXT(p);
        if (n.k === "chua" && may(70)) p.xt = "tieuSu";
        if (n.k === "ben" && may(70)) p.xt = "laiDo";
        if (n.k === "vo" && may(60)) p.xt = pick(["tanTu", "linhBinh", "thoRen"]);
        if (n.k === "cho" && may(60)) p.xt = pick(["buon", "anMay", "caNuong"]);
        if (p.muc === undefined && W.taoMuc) p.muc = W.taoMuc(p);
        moi++;
      }
  }
  H.themDan = themDan;

  /* việc ở nơi mới */
  const vt0 = W.viecTai;
  W.viecTai = function (n) {
    const r = vt0.apply(this, arguments);
    try {
      if (!n || !LOAI[n.k] || T().bc) return r;
      const l = L(),
        t = T(),
        v = (ten, mo, id, args, tat) => r.K.push([ten, mo || "", id, args || [], tat ? 1 : 0]),
        g = (x) => Math.round(x * gia());
      if (n.k === "quan") {
        v("Thuê phòng nghỉ", "Một tháng, lành hết vết thương. " + so(g(15)) + " linh thạch", "quanTro", [], l.lt < g(15));
        v("Ngồi bàn rượu nghe ngóng", so(g(25)) + " linh thạch", "traLau", [n.id], l.lt < g(25));
        v("Ngồi chung bàn với khách lạ", "Làm quen một người", "v15khach", [n.id]);
        v("Đổ xúc xắc với dân cờ bạc", "Cược " + so(g(50)) + ", ăn gấp đôi", "v15bac", [n.id], l.lt < g(50) || (n.bacT || 0) > t.thang);
      }
      if (n.k === "cho") {
        v("Dạo phường thị", "Pháp bảo, công pháp, đan phù", "ui:cho");
        v("Mua bán hàng hoá", "Mua chỗ rẻ, bán chỗ đắt", "ui:hang", [n.id]);
        v("Mua một món đồ cũ", so(g(80)) + " linh thạch, có khi trúng, có khi hố", "v15do", [n.id], l.lt < g(80) || (n.doT || 0) > t.thang);
        v("Đứng xem người ta trả giá", "Làm quen một người", "v15khach", [n.id]);
      }
      if (n.k === "chua") {
        v("Thắp nén hương", "Tâm yên lại. " + so(g(10)) + " linh thạch tiền dầu", "v15huong", [n.id], l.lt < g(10) || (n.huongT || 0) > t.thang);
        v("Nghe giảng kinh", "Một tháng, tu vi tăng, mỗi năm một lần", "v15giang", [n.id], (n.giangT || 0) > t.thang);
        v("Xin một quẻ", "Xem vận sắp tới", "v15que", [n.id], (n.queT || 0) > t.thang);
      }
      if (n.k === "ben") {
        v("Ngồi câu cá", "Nửa tháng, có khi được cá linh", "v15ca", [n.id]);
        v("Hỏi chuyện lão lái đò", "Lão biết những chỗ người khác chưa tìm ra", "v15do2", [n.id], (n.laiT || 0) > t.thang);
      }
      if (n.k === "vo") v("Lên lôi đài", "Thắng thì có tiền thưởng và tiếng tăm. Đối thủ ngang tầm ngươi", "v15loi", [n.id], (n.loiT || 0) > t.thang);
      if (n.k === "phu") {
        v(n.luc ? "Động phủ đã lục hết" : "Lục soát động phủ", n.luc ? "Chỉ còn bụi" : "Chủ cũ có thể để lại gì đó, hoặc để lại bẫy", "v15luc", [n.id], n.luc);
        if (!l.nha) v("Dọn vào ở", l.r < 1 ? "Cần Trúc Cơ" : so(g(200)) + " linh thạch sửa sang", "khaiPhu", [n.id], l.r < 1 || l.lt < g(200));
      }
    } catch (e) {
      if (typeof process !== "undefined" && process.env && process.env.TMLOI) throw e;
    }
    return r;
  };

  f.v15khach = (id) => {
    const t = T(),
      n = W.noiId(id, t);
    if (!n) return null;
    let p = pick(t.ng.filter((q) => !q.chet && !q.q && q.o === id && W.qh(q) < 20));
    if (!p) {
      p = W.taoNg({ o: id, lv: kep((n.lv || 0) + ri(-3, 1), [0, 20, 36][t.g] || 0, 79) });
      p.v15 = 1;
    }
    hoXT(p);
    W.themQh(p, 10);
    W.qua && W.qua(0.1, 1);
    return kq("Ngươi ngồi xuống. Người bên cạnh là " + p.ten + ", " + XT[p.xt][0] + ". Câu đầu tiên " + ta(p) + ' nói: "' + cauCua(p) + '"', [["Quen " + p.ten, 1]], { ai: "ng:" + p.id, bg: "nhacu" });
  };
  f.v15bac = (id) => {
    const l = L(),
      t = T(),
      n = W.noiId(id),
      g = Math.round(50 * gia());
    if (!n || l.lt < g) return null;
    n.bacT = t.thang + 1;
    cd("bac", 3);
    if (may(46)) {
      l.lt += g;
      return kq(pick(["Ba con lục. Cả bàn im lặng một nhịp rồi chửi thề.", "Ngươi thắng. Gã cái nhìn ngươi như muốn nhớ mặt."]), [["Được " + so(g) + " linh thạch", 1]]);
    }
    l.lt -= g;
    return kq(pick(["Xúc xắc lăn ra con nhất. Gã cái cười rất tươi.", "Thua. Ngươi chắc chắn hắn đổi xúc xắc, nhưng không bắt được tay."]), [["Mất " + so(g) + " linh thạch", 0]]);
  };
  f.v15do = (id) => {
    const l = L(),
      t = T(),
      n = W.noiId(id),
      g = Math.round(80 * gia());
    if (!n || l.lt < g) return null;
    l.lt -= g;
    n.doT = t.thang + 3;
    const ch = [["Mất " + so(g) + " linh thạch", 0]];
    if (may(28)) return kq("Lau sạch lớp bụi, món đồ cũ hoá ra là thật.", ch.concat(G.ap("do:r")));
    if (may(30)) return kq("Trong hộp có một cuốn sách rách, chữ còn đọc được.", ch.concat(G.ap("sach:r")));
    return kq(pick(["Về nhà mở ra mới thấy là đồ giả. Người bán đã dọn hàng đi mất.", "Một cái lư hương nứt. Ít ra cũng cắm được nhang."]), ch);
  };
  f.v15huong = (id) => {
    const l = L(),
      t = T(),
      n = W.noiId(id),
      g = Math.round(10 * gia());
    if (!n || l.lt < g) return null;
    l.lt -= g;
    n.huongT = t.thang + 6;
    const V4 = root.TKV4;
    if (V4 && V4.doiMa) V4.doiMa(-8);
    ["thu", "bac", "tai"].forEach((k) => cd(k, -2));
    return kq(pick(["Khói hương bay thẳng lên rồi tan. Trong lòng ngươi cũng nhẹ đi một chút.", "Lão hoà thượng gõ mõ ba tiếng. Ngươi nhận ra mình đã lâu không thở chậm như vậy."]), [["Tâm ma, cám dỗ lắng xuống", 1]]);
  };
  f.v15giang = (id) => {
    const t = T(),
      n = W.noiId(id);
    if (!n) return null;
    n.giangT = t.thang + 12;
    W.qua && W.qua(1, 1);
    if (S().canh) return S().canh;
    return kq("Một tháng nghe giảng. Phần lớn không hiểu, nhưng có một câu cứ vang mãi trong đầu.", G.ap("xp+" + Math.round(40 + L().r * 25)));
  };
  f.v15que = (id) => {
    const t = T(),
      n = W.noiId(id);
    if (!n) return null;
    n.queT = t.thang + 12;
    const q = pick([
      ["Thượng cát", "Quẻ nói năm nay gặp quý nhân ở chỗ đông người."],
      ["Trung bình", "Quẻ nói đừng ham của rơi ngoài đường."],
      ["Hạ hạ", "Quẻ nói có người cũ đang tìm ngươi, mà không phải để ôn chuyện."],
      ["Trung cát", "Quẻ nói đừng vội độ kiếp, đợi qua mùa mưa."],
      ["Đại cát", "Quẻ nói gặp nước thì thuận, gặp lửa thì tránh."],
    ]);
    return kq("Ống xăm lắc ba lần, rơi ra một thẻ: " + q[0] + ". " + q[1], []);
  };
  f.v15ca = (id) => {
    W.qua && W.qua(0.5, 1);
    if (S().canh) return S().canh;
    if (may(35)) return kq("Cần câu cong vút. Con cá vảy bạc này có linh khí, bán được tiền.", W.ap("lt+" + Math.round(30 * gia())));
    if (may(15)) return kq("Ngươi câu được một cái hộp sắt gỉ. Bên trong khô ráo lạ thường.", G.ap("do:r"));
    return kq(pick(["Nửa tháng ngồi câu. Không được con nào, nhưng đầu óc trong hẳn.", "Cá ăn mồi rồi chạy mất. Lão lái đò cười khà khà."]), []);
  };
  f.v15do2 = (id) => {
    const t = T(),
      n = W.noiId(id);
    if (!n) return null;
    n.laiT = t.thang + 12;
    const q = t.noi.filter((o) => o.an && !o.mat).sort((a, b) => xa(a, n) - xa(b, n))[0];
    if (!q) return kq('Lão lái đò lắc đầu: "Quanh đây ngươi đi hết cả rồi."', []);
    q.an = 0;
    W.moMu && W.moMu(t, q.x, q.y, 45);
    return kq('Lão gõ tẩu thuốc vào mạn đò: "Ngược dòng ba ngày có ' + q.ten + '. Ta chở người tới đó ba lần, chưa chở ai về."', [["Biết chỗ: " + q.ten, 1]]);
  };
  f.v15loi = (id) => {
    const t = T(),
      n = W.noiId(id),
      l = L();
    if (!n) return null;
    n.loiT = t.thang + 4;
    const gt = pick(["m", "f"]);
    return W.danh({ ten: pick(["Võ sĩ ", "Đài chủ ", "Kẻ lạ mặt ", "Tán tu "]) + G.tenNg(gt), anh: (root.TKKM && root.TKKM.chon && root.TKKM.chon({ gt, bac: "tt", h: "loi" + t.thang })) || pick(C.MAT[gt]), lv: kep(l.r * 4 + l.t + ri(-1, 1), 0, 79), kho: 0.9, loai: "ban" }, "v15loi", [id]);
  };
  W.sau.v15loi = (d, ch, id) => {
    ch.push(...W.ap("lt+" + Math.round(120 * gia()) + " danhvong+5"));
    return kq(pick(["Đối thủ ngã ra khỏi sàn. Dưới đài, người thắng cược hò hét tên ngươi.", "Trọng tài giơ cờ. Một nửa người xem chửi, một nửa đếm tiền."]), ch);
  };
  f.v15luc = (id) => {
    const n = W.noiId(id);
    if (!n || n.luc) return null;
    n.luc = 1;
    W.qua && W.qua(0.5, 1);
    if (S().canh) return S().canh;
    if (may(25)) {
      L().mau = Math.min(L().mau, 0.6);
      return kq("Một cấm chế cũ còn sót lại nổ tung. Ngươi bị thương, nhưng trong khe đá có thứ gì sáng lên.", [["Bị thương", 0]].concat(G.ap("do:r")));
    }
    return kq("Trên bàn đá còn một túi trữ vật mục nát. Chủ cũ để lại không nhiều, nhưng đủ để biết người ấy từng giàu.", W.ap("lt+" + Math.round(150 * gia())).concat(may(40) ? G.ap("sach:r") : []));
  };

  /* mỗi năm: mở nơi mới một lần, bù người */
  const mn0 = W.motNam;
  W.motNam = function (k) {
    const r = mn0.apply(this, arguments);
    try {
      const l = L(),
        t = T();
      if (l && t && !t.bc && l.nq) {
        moNoi(t);
        const n = Q.nq();
        if (!t.v15B || n.nam >= t.v15B) {
          themDan(t);
          t.ng.forEach((p) => !p.q && !p.chet && hoXT(p));
          t.v15B = n.nam + 4;
        }
      }
    } catch (e) {
      if (typeof process !== "undefined" && process.env && process.env.TMLOI) throw e;
    }
    return r;
  };

  /* bảng người: xuất thân, sở thích, câu cửa miệng, và mấy việc mới */
  (root.TKMOD = root.TKMOD || []).push((U) => {
    const ng0 = U.TO.ng;
    if (!ng0) return;
    U.TO.ng = function (id) {
      const r = ng0.apply(this, arguments);
      try {
        const p = W.ngId(id);
        if (!p || p.q || p.chet || !Array.isArray(r)) return r;
        hoXT(p);
        const q = W.qh(p),
          x = XT[p.xt],
          th = THICH[p.thich],
          gap = W.gapDuoc && W.gapDuoc(p);
        let h = r[1];
        const ho = '<p class="gt">' + U.esc(x[0][0].toUpperCase() + x[0].slice(1)) + (q >= 20 ? ". Thích " + U.esc(th[0]) : "") + '. <i>"' + U.esc(cauCua(p)) + '"</i></p>';
        const i = h.indexOf('<div class="thanh">');
        h = i >= 0 ? h.slice(0, i) + ho + h.slice(i) : ho + h;
        if (gap) {
          const l = L(),
            g = giaQua(p),
            gr = Math.round(30 * gia());
          const b =
            (q >= 20 ? U.nut("viecm|v15tang|" + id, "Tặng " + th[1], so(g) + " linh thạch, đúng thứ " + ta(p) + " thích", { tat: l.lt < g }) : "") +
            U.nut("viecm|v15ruou|" + id, "Mời một bữa rượu", so(gr) + " linh thạch", { tat: l.lt < gr }) +
            (!p.keDoi ? U.nut("viecm|v15doi|" + id, "Hỏi chuyện đời", q < 35 ? "Cần 35 hảo cảm" : "Nghe " + ta(p) + " kể chuyện cũ", { tat: q < 35 }) : "") +
            (!p.dayNghe ? U.nut("viecm|v15nghe|" + id, "Xin học một ngón nghề", q < 55 ? "Cần 55 hảo cảm" : "Một tháng: " + x[3], { tat: q < 55 }) : "");
          const j = h.indexOf('<div class="viec">');
          if (j >= 0) h = h.slice(0, j + 18) + b + h.slice(j + 18);
        }
        r[1] = h;
      } catch (e) {}
      return r;
    };
  });

  root.TKV15 = H;
  if (typeof module !== "undefined") module.exports = H;
})(typeof window !== "undefined" ? window : globalThis);
