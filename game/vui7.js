/* Thiên Khuyết: khí linh trong bản mệnh pháp bảo, đạo lữ tâm ý tương thông, và đại chiến giữa các thế lực trên bản đồ. */
(function (root) {
  const D = root.TKD || require("./data.js"),
    G = root.TKG || require("./engine.js"),
    W = root.TKW || require("./gioi.js"),
    X = root.TKX || require("./truyen.js");
  const Q = root.TKNQ || require("./nhanqua.js");
  const V2 = root.TKV2 || (typeof require !== "undefined" ? require("./vui2.js") : null);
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
    lvTa = () => L().r * 4 + L().t,
    canh = (lv) => G.canh(Math.floor(kep(lv, 0, 79) / 4), kep(lv, 0, 79) % 4),
    hang = (c) => S().hang.push(c),
    lua = (t, m, a) => [t, m, "v7Chon", a],
    nq = () => Q.nq(),
    tc = (k, v) => Q.tc && Q.tc(k, v);
  const cn = (c) => hang(Object.assign({ k: "chon", bg: "nhacu" }, c));
  const dau = (lv, p, a) => (Q.dau ? Q.dau(lv, p, "v7Chon", a) : may(Q.coDanh(lv)));
  const v7 = () => (L().v7 = L().v7 || { hoa: {}, nam: {} });
  const nvAi = (id) => (X.NV && X.NV[id]) || (W.ngId && W.ngId(id)) || null;
  const ngh = (id) => (nvAi(id) && nvAi(id).gt === "f" ? "nàng" : "chàng");
  const tenNV = (id) => (nvAi(id) ? nvAi(id).ten : "người ấy");

  /* ======================= KHÍ LINH ======================= */
  const TINH = {
    kieu: ["kiêu ngạo", "Hừ, chủ nhân lại định chạy à?"],
    nhat: ["nhút nhát", "Chủ… chủ nhân, chỗ này đáng sợ lắm."],
    tham: ["tham ăn", "Đói. Đói quá. Có gì ăn không?"],
    trung: ["trung thành", "Dù chủ nhân đi đâu, ta cũng theo."],
    lanh: ["lạnh lùng", "…"],
  };
  const TEN_KL = ["Tiểu Hắc", "Bạch Ly", "A Cửu", "Thanh Nhi", "Lão Đồng", "Huyền Âm", "Tiểu Hoả", "Mặc Ảnh"];
  const bm = () => (L().tui || []).find((m) => m.bm);
  const kl = () => {
    const k = v7().kl,
      m = bm();
    return k && m && k.mon === m.id ? k : null;
  };
  H.kl = kl;
  const cb0 = G.chuanBi;
  G.chuanBi = function (c) {
    const o = cb0.apply(this, arguments);
    try {
      const k = kl();
      if (k && !(k.doi > nq().nam)) o.push(["Khí linh " + k.ten + " hộ chủ", k.tinh === "trung" ? 0.9 : 0.94]);
      const l = L(),
        v = l.v7;
      if (v && (l.lu || []).some((id) => (v.hoa[id] || 0) >= 60)) o.push(["Đạo lữ hộ pháp", 0.94]);
      /* các thứ hộ thân mới cộng lại không giảm quá 15% */
      const ta = o.filter((x) => /^(Khí linh|Đạo lữ hộ pháp|Lôi ý)/.test(x[0]) && x[1] < 1),
        p = ta.reduce((a, x) => a * x[1], 1);
      if (p < 0.85) {
        const f = Math.pow(0.85 / p, 1 / ta.length);
        ta.forEach((x) => (x[1] = Math.min(1, x[1] * f)));
      }
    } catch (e) {}
    return o;
  };
  function moKL() {
    const l = L(),
      v = v7(),
      m = bm();
    const t = pick(Object.keys(TINH)),
      ten = pick(TEN_KL);
    v.kl = { mon: m.id, ten, tinh: t, doi: 0, nam: nq().nam, buoc: 0 };
    G.ghi && G.ghi("Khí linh " + ten + " trong " + m.ten + " thức tỉnh");
    hang({
      k: "kq",
      bg: "loi",
      txt: m.ten + " rung lên giữa đêm, toả ra một vầng sáng. Một giọng nói vang trong đầu ngươi: \"" + TINH[t][1] + "\" Khí linh " + ten + " đã thức tỉnh. Nó có vẻ " + TINH[t][0] + ".",
      ch: [["Khí linh " + ten + " hộ chủ khi độ kiếp", 1]],
    });
  }
  function suKL() {
    const k = kl(),
      l = L(),
      m = bm();
    k.nam = nq().nam;
    const ds = ["doi", "cam"];
    if (k.tinh === "kieu") ds.push("khich", "khich");
    if (k.tinh === "nhat") ds.push("bao");
    if (k.tinh === "tham") ds.push("an", "doi");
    if (k.tinh === "trung") ds.push("do");
    if (k.tinh === "lanh") ds.push("cam");
    if ((l.tamhuyet || 0) >= 100 && m.ph < 6 && !k.lot) ds.push("lot", "lot");
    const loai = pick(ds);
    if (loai === "doi")
      cn({
        bg: "nhacu",
        txt: k.ten + " trong " + m.ten + " kêu suốt ba đêm: \"" + (k.tinh === "tham" ? "Đói! Cho ăn! Linh thạch, linh thảo, gì cũng được!" : "Linh khí cạn rồi. Ta sắp ngủ lại mất.") + "\"",
        lua: [lua("Cho nó ăn", "Mất " + so(Math.round(200 * gia())) + " linh thạch", ["kl", "doi", "an"]), lua("Bảo nó im", "Khí linh dỗi, mấy năm không hộ chủ", ["kl", "doi", "bo"])],
      });
    else if (loai === "cam")
      cn({
        bg: "mo",
        txt: k.ten + " bỗng lên tiếng: \"Phía đông nam, ba trăm dặm. Có thứ gì đó đang gọi ta.\"",
        lua: [lua("Đi theo lời nó", "Có thể là cơ duyên, có thể có người canh", ["kl", "cam", "di"]), lua("Không đi", "", ["kl", "cam", "bo"])],
      });
    else if (loai === "khich") {
      const p = pick(T().ng.filter((q) => !q.chet && q.lv > lvTa() && q.lv <= lvTa() + 3)) || null;
      if (!p) return false;
      cn({
        bg: "vankiem",
        txt: k.ten + " cười khẩy: \"Thấy " + p.ten + " kia không? " + canh(p.lv) + ". Chủ nhân mà sợ hắn thì đừng nói là chủ của ta.\"",
        lua: [lua("Khiêu chiến " + p.ten, "Cơ hội " + Q.coDanh(p.lv) + "%. Thắng thì khí linh phục", ["kl", "khich", "danh", p.id]), lua("Mặc kệ nó", "Khí linh cho ngươi là đồ hèn", ["kl", "khich", "bo"])],
      });
    } else if (loai === "bao")
      cn({
        bg: "nhacu",
        txt: k.ten + " run run: \"Chủ nhân, có kẻ đang bám theo chúng ta. Hai ngày rồi.\"",
        lua: [lua("Đổi đường", "Tránh được một trận", ["kl", "bao", "doi"]), lua("Quay lại đánh úp", "Ra tay trước", ["kl", "bao", "danh"])],
      });
    else if (loai === "an") {
      const x = (l.tui || []).filter((q) => !q.bm && !q.khoa && q.ph <= 2 && !Object.values(l.mac || {}).includes(q.id)).sort((a, b) => a.ph - b.ph)[0];
      if (!x) return false;
      l.tui = l.tui.filter((q) => q !== x);
      l.tamhuyet = Math.min(150, (l.tamhuyet || 0) + 6);
      hang({ k: "kq", bg: "nhacu", txt: "Sáng ra, " + x.ten + " trong túi càn khôn biến mất. " + k.ten + " ợ một tiếng rất to, giả như không biết gì.", ch: [["Mất " + x.ten, 0], ["Tâm huyết +6", 1]] });
    } else if (loai === "do") {
      l.mau = 1;
      hang({ k: "kq", bg: "nhacu", txt: "Ngươi tu luyện quá đà, kinh mạch suýt nghịch. " + k.ten + " lặng lẽ truyền linh lực sang, dẫn khí về đúng đường.", ch: [["Hồi đầy máu", 1]] });
    } else if (loai === "lot")
      cn({
        bg: "loi",
        txt: k.ten + " nói: \"Thân này chật quá rồi. Cho ta lột xác, " + m.ten + " sẽ lên một phẩm. Nhưng ta cần linh tài, rất nhiều.\"",
        lua: [lua("Đồng ý", "Mất " + so(Math.round(1500 * gia())) + " linh thạch", ["kl", "lot", "co"]), lua("Để sau", "", ["kl", "lot", "bo"])],
      });
    return true;
  }

  /* ======================= ĐẠO LỮ ======================= */
  const hoa = (id) => {
    const h = v7().hoa;
    if (h[id] === undefined) h[id] = 50;
    return h[id];
  };
  const doiHoa = (id, d) => (v7().hoa[id] = kep(hoa(id) + d, 0, 100));
  H.hoa = hoa;
  const st0 = G.songTu;
  G.songTu = function (id) {
    const r = st0.apply(this, arguments);
    try {
      if (r && r.ch) {
        const h = doiHoa(id, 6),
          them = Math.round(h / 5);
        if (them > 0) r.ch.push(...G.ap("xp+" + them));
        if (h >= 100 && !v7().the) r.ch.push(["Tâm ý tương thông", 1]);
      }
    } catch (e) {}
    return r;
  };
  function suLu(id) {
    const l = L(),
      v = v7(),
      ten = tenNV(id),
      h = hoa(id),
      khac = (l.lu || []).filter((x) => x !== id),
      ny = (nq().ny || []).length;
    v.nam[id] = nq().nam;
    const ds = ["dotpha", "nho"];
    if (khac.length || ny) ds.push("ghen");
    if (h >= 90 && !v.the) ds.push("the", "the");
    if (h <= 20) ds.push("lanh");
    const loai = pick(ds);
    if (loai === "dotpha")
      cn({
        bg: "loi",
        txt: ten + " sắp phá cảnh, cần người hộ pháp bốn mươi chín ngày. Đúng lúc ấy ngươi cũng đang dở một việc quan trọng.",
        lua: [lua("Ngồi hộ pháp", "Mất thời gian. " + ten + " sẽ nhớ", ["lu", id, "dotpha", "ho"]), lua("Nhờ người khác hộ pháp", "Mất " + so(Math.round(300 * gia())) + " linh thạch", ["lu", id, "dotpha", "thue"]), lua("Để " + ngh(id) + " tự lo", "Có thể thất bại", ["lu", id, "dotpha", "bo"])],
      });
    else if (loai === "nho")
      cn({
        bg: "nhacu",
        txt: ten + " ngồi bên cửa sổ cả buổi chiều. Hỏi thì chỉ nói: \"Đã lâu rồi chúng ta chưa đi đâu cùng nhau.\"",
        lua: [lua("Đưa đi ngắm cảnh một tháng", "Mất thời gian", ["lu", id, "nho", "di"]), lua("Tặng một món quà", "Mất " + so(Math.round(250 * gia())) + " linh thạch", ["lu", id, "nho", "qua"]), lua("Hẹn khi khác", "", ["lu", id, "nho", "hen"])],
      });
    else if (loai === "ghen") {
      const ai = khac.length ? tenNV(pick(khac)) : "người khác";
      cn({
        bg: "nhacu",
        txt: ten + " đặt chén trà xuống, giọng rất nhẹ: \"" + ai + " với ta, rốt cuộc ngươi chọn ai?\"",
        lua: [lua("Chọn " + ten, "Người kia sẽ buồn", ["lu", id, "ghen", "chon"]), lua("Dỗ dành cả hai", "Khó, cần khéo", ["lu", id, "ghen", "do"]), lua("Im lặng", "", ["lu", id, "ghen", "im"])],
      });
    } else if (loai === "the")
      cn({
        bg: "nhacu",
        txt: "Dưới gốc cây cổ thụ sau động phủ, " + ten + " đưa tay ra: \"Kết sinh tử khế đi. Từ nay một người bị thương, người kia cũng đau. Một người đột phá, người kia cũng được nhờ.\"",
        lua: [lua("Kết sinh tử khế", "Hai người như một", ["lu", id, "the", "co"]), lua("Chưa phải lúc", "", ["lu", id, "the", "bo"])],
      });
    else
      cn({
        bg: "nhacu",
        txt: ten + " dọn ra phòng bên. Ngươi về muộn mấy hôm liền, trên bàn không còn bát canh nào chờ.",
        lua: [lua("Gõ cửa xin lỗi", "", ["lu", id, "lanh", "xin"]), lua("Để yên", "Có khi sẽ mất người này", ["lu", id, "lanh", "bo"])],
      });
    return true;
  }

  /* ======================= ĐẠI CHIẾN THẾ LỰC ======================= */
  const LY = ["tranh một mạch linh thạch mới lộ ra ở biên giới", "đệ tử chân truyền hai bên giết nhau trong bí cảnh", "một vụ cầu hôn bị từ chối giữa đại điện", "món thần binh mất tích, bên nào cũng nói bên kia lấy", "mối thù từ đời tổ sư chưa trả"];
  function moChien() {
    const t = T(),
      ds = t.phe.filter((f) => !f.diet && f.luc >= 40).sort((a, b) => b.luc - a.luc);
    if (ds.length < 2) return false;
    const a = ds[0],
      b = pick(ds.slice(1, 4));
    a.thu = b.id;
    b.thu = a.id;
    t.dc = { a: a.id, b: b.id, ly: pick(LY), tran: 0, ben: "", cong: 0, nam: nq().nam, luc0: [a.luc, b.luc] };
    W.tin(a.ten + " và " + b.ten + " tuyên chiến, vì " + t.dc.ly + ".", 1);
 const nhaTa = [a, b].find((f) => { const n = W.noiId(f.nha); return n && n.tk && n.tk === L().tong; }), kia = nhaTa === a ? b : a;
    if (nhaTa) {
      const m = nhaTa === a ? "a" : "b";
      cn({
        bg: "chien",
        txt: "Chuông trong " + nhaTa.ten + " đánh chín tiếng giữa ban ngày. Chiến với " + kia.ten + ", vì " + t.dc.ly + ". Lệnh triệu tập đệ tử đã tới tay ngươi, mực còn ướt.",
        lua: [
          lua("Về dưới cờ tông môn", "Cống hiến +30, " + kia.ten + " coi ngươi là địch", ["dc", "", "", m]),
          lua("Xin ở hậu phương lo đan dược", "Linh thạch, cống hiến +10, không phải ra trận", ["dc", "", "", "hau"]),
          lua("Lén sang phía bên kia", "Bị trục xuất khỏi tông môn. Bên kia trả hậu", ["dc", "", "", "phan"]),
        ],
      });
      return true;
    }
    cn({
      bg: "vankiem",
      txt: "Đại chiến nổ ra giữa " + a.ten + " (thế lực " + a.luc + ") và " + b.ten + " (thế lực " + b.luc + "), vì " + t.dc.ly + ". Cả hai đều gửi người tới mời ngươi.",
      lua: [
        lua("Theo " + a.ten, "Thắng thì có công lớn, thua thì bị truy sát", ["dc", "", "", "a"]),
        lua("Theo " + b.ten, "Thắng thì có công lớn, thua thì bị truy sát", ["dc", "", "", "b"]),
        lua("Bán đan dược cho cả hai", "Kiếm bộn, mất chữ tín", ["dc", "", "", "buon"]),
        lua("Đứng ngoài", "", ["dc", "", "", "ngoai"]),
      ],
    });
    return true;
  }
  function tranMoi() {
    const t = T(),
      w = t.dc,
      a = W.pheId(w.a),
      b = W.pheId(w.b);
    if (!a || !b || t.cuc.some((c) => c.k === "chien")) return;
    const thua = a.luc < b.luc ? a : b,
      noi = t.noi.filter((n) => !n.mat && n.phe === thua.id).sort(() => rnd() - 0.5)[0] || t.noi.find((n) => n.id === thua.nha);
    if (!noi) return;
    const c = { id: "c" + ++t.dem, k: "chien", noi: noi.id, tu: t.thang, den: t.thang + ri(6, 12), a: w.a, b: w.b, biet: 1, dc: 1 };
    t.cuc.push(c);
    noi.an = 0;
    w.tran++;
    W.tin("Đại chiến: " + a.ten + " và " + b.ten + " giáp trận ở " + noi.ten + ".", 1);
  }
  function hetChien() {
    const t = T(),
      w = t.dc,
      a = W.pheId(w.a),
      b = W.pheId(w.b),
      l = L();
    if (!a || !b) {
      delete t.dc;
      return;
    }
    const [g, h] = a.luc >= b.luc ? [a, b] : [b, a];
    let txt;
    if (h.luc <= 20 || (g.luc - h.luc >= 40 && may(50))) {
      h.diet = 1;
      h.luc = Math.min(h.luc, 8);
      t.noi.forEach((n) => {
        if (n.phe === h.id) n.phe = g.id;
      });
      g.luc = Math.min(100, g.luc + 12);
      t.ng.forEach((p) => {
        if (!p.chet && p.phe === h.id && may(35)) W.chetNg ? W.chetNg(p, "chết trong đại chiến") : (p.chet = 1);
      });
      txt = h.ten + " bị diệt môn. Đất đai về tay " + g.ten + ", người sống sót tản mát khắp nơi.";
    } else {
      g.luc = Math.min(100, g.luc + 5);
      txt = "Sau " + w.tran + " trận, " + h.ten + " xin hoà, cắt đất cho " + g.ten + ".";
    }
    a.thu = b.thu = "";
    W.tin(txt, 1);
    G.ghi && G.ghi("Đại chiến " + a.ten + " và " + b.ten + " kết thúc: " + g.ten + " thắng");
    const benG = (w.ben === "a" && g === a) || (w.ben === "b" && g === b);
    if (w.ben === "a" || w.ben === "b") {
      if (benG) {
        v7().khaiQuoc = (v7().khaiQuoc || 0) + 1;
        hang({ k: "kq", bg: "vankiem", txt: txt + " " + g.ten + " mở tiệc mừng công, ghế đầu để cho ngươi.", ch: G.ap("xp+" + (60 + 15 * w.cong) + " lt+" + (400 + 150 * w.cong) + " do:r1 danhvong+12") });
        g.qh = Math.min(100, (g.qh || 0) + 40);
      } else {
        hang({ k: "kq", bg: "vankiem", txt: txt + " Phe ngươi theo đã thua. " + g.ten + " treo thưởng tên ngươi ở mọi cổng thành.", ch: [["Bị " + g.ten + " truy nã", 0]] });
        g.qh = Math.max(-100, (g.qh || 0) - 60);
        l.acdanh = (l.acdanh || 0) + 10;
        Q.gieo && Q.gieo("baothu", ri(1, 4), { ten: "sát thủ của " + g.ten });
      }
    } else hang({ k: "kq", bg: "vankiem", txt, ch: [] });
    t.dcN = nq().nam + ri(25, 45);
    delete t.dc;
  }

  /* ======================= LỰA CHỌN ======================= */
  G.v7Chon = function (k, a, b, c, d) {
    const l = L(),
      kq = G.kq,
      v = v7();
    if (k === "kl") {
      const K = kl(),
        m = bm();
      if (!K || !m) return kq("Khí linh đã ngủ.", []);
      if (a === "doi") {
        if (b === "an") {
          const g = Math.min(l.lt, Math.round(200 * gia()));
          l.lt -= g;
          K.doi = 0;
          l.tamhuyet = Math.min(150, (l.tamhuyet || 0) + 5);
          return kq(K.ten + " ăn xong, ngáy khò khò trong " + m.ten + ".", [["Mất " + so(g), 0], ["Tâm huyết +5", 1]]);
        }
        K.doi = nq().nam + 4;
        return kq(K.ten + " im bặt. Mấy năm sau đó nó không nói với ngươi câu nào.", [["Khí linh dỗi, tạm không hộ chủ", 0]]);
      }
      if (a === "cam") {
        if (b === "bo") return kq("\"Tuỳ chủ nhân.\" Giọng nó có vẻ tiếc.", []);
        G.luot(undefined, { im: 1 });
        if (may(65)) return kq("Dưới gốc cây khô là xác một tu sĩ cổ, túi càn khôn còn nguyên.", G.ap("xp+35 lt+350 do:r"));
        l.mau = Math.min(l.mau, 0.4);
        return kq("Thứ gọi khí linh là một con yêu thú đang ấp trứng. Ngươi chạy thoát, mất nửa vạt áo.", [["Bị thương", 0]]);
      }
      if (a === "khich") {
        if (b === "bo") {
          tc("ngao", -2);
          return kq(K.ten + " không nói gì, nhưng ngươi nghe rõ tiếng thở dài.", []);
        }
        const p = W.ngId(c);
        if (!p) return kq("Người kia đã đi.", []);
        const w = dau(p.lv, p, ["kl", a, b, c]);
        if (w === null) return S().canh;
        if (w) {
          tc("ngao", 3);
          l.tamhuyet = Math.min(150, (l.tamhuyet || 0) + 8);
          return kq(p.ten + " ngã ra. " + K.ten + " cười to tới mức " + m.ten + " rung bần bật.", [["Tâm huyết +8", 1], ...G.ap("danhvong+3")]);
        }
        l.mau = Math.min(l.mau, 0.35);
        return kq("Ngươi thua. " + K.ten + " lầm bầm: \"Lần sau chọn kẻ yếu hơn.\"", [["Bị thương", 0]]);
      }
      if (a === "bao") {
        if (b === "doi") return kq("Ngươi vòng qua đường núi. Hai ngày sau nghe tin một đoàn tu sĩ bị cướp đúng chỗ ngươi định đi.", []);
        const lv = Math.min(79, lvTa());
        const w = dau(lv, { ten: "Kẻ bám đuôi", tam: "gian" }, ["kl", a, b]);
        if (w === null) return S().canh;
        if (w) return kq("Kẻ bám đuôi không ngờ bị đánh úp, bỏ lại túi đồ mà chạy.", G.ap("lt+250 xp+20"));
        l.mau = Math.min(l.mau, 0.4);
        return kq("Hắn mạnh hơn ngươi tưởng. Hai bên cùng bị thương rồi rút.", [["Bị thương", 0]]);
      }
      if (a === "lot") {
        if (b === "bo") return kq("\"Được thôi. Ta chờ.\"", []);
        const g = Math.round(1500 * gia());
        if (l.lt < g) return kq("Không đủ linh thạch. " + K.ten + " thở dài.", []);
        l.lt -= g;
        K.lot = 1;
        m.ph = Math.min(6, m.ph + 1);
        const ks = Object.keys(D.DONG).filter((x) => !m.dong.some((y) => y[0] === x));
        if (ks.length) {
          const x = pick(ks),
            dd = D.DONG[x];
          m.dong.push([x, Math.round((dd[1] + (dd[2] - dd[1]) * rnd()) * (1 + m.ph * 0.14))]);
        }
        G.ghi && G.ghi(m.ten + " lột xác, lên " + D.PH[m.ph] + " phẩm");
        return kq("Bảy ngày bảy đêm, " + m.ten + " nằm trong lò, đỏ rực rồi trắng xoá. Khi lấy ra, nó nhẹ hơn, sắc hơn, và " + K.ten + " nói nhiều hơn hẳn.", [["Mất " + so(g), 0], [m.ten + " lên " + D.PH[m.ph] + " phẩm", 1]]);
      }
    }
    if (k === "lu") {
      const id = a,
        ten = tenNV(id);
      if (b === "dotpha") {
        if (c === "ho") {
          G.luot(undefined, { im: 1 });
          doiHoa(id, 15);
          G.than && G.than(id, 8);
          return kq(ten + " phá cảnh thành công. Mở mắt ra, việc đầu tiên là nắm lấy tay ngươi.", [["Tâm ý +15", 1], ...G.ap("xp+20")]);
        }
        if (c === "thue") {
          const g = Math.min(l.lt, Math.round(300 * gia()));
          l.lt -= g;
          doiHoa(id, 2);
          return kq(ten + " phá cảnh xong, cảm ơn ngươi rất lịch sự.", [["Mất " + so(g), 0]]);
        }
        doiHoa(id, -12);
        if (may(40)) return kq(ten + " phá cảnh thất bại, kinh mạch tổn thương, phải nằm cả năm. " + ngh(id)[0].toUpperCase() + ngh(id).slice(1) + " không trách, nhưng cũng không nhìn ngươi.", [["Tâm ý −12", 0]]);
        return kq(ten + " tự mình vượt qua. Từ đó, " + ngh(id) + " ít hỏi ý ngươi hơn.", [["Tâm ý −12", 0]]);
      }
      if (b === "nho") {
        if (c === "di") {
          G.luot(undefined, { im: 1 });
          doiHoa(id, 12);
          return kq("Một tháng thuyền trôi trên hồ, không ai nhắc chuyện tu luyện.", [["Tâm ý +12", 1]]);
        }
        if (c === "qua") {
          const g = Math.min(l.lt, Math.round(250 * gia()));
          l.lt -= g;
          doiHoa(id, 6);
          return kq(ten + " nhận quà, cười. Nhưng ngươi thấy " + ngh(id) + " vẫn nhìn ra cửa sổ.", [["Mất " + so(g), 0], ["Tâm ý +6", 1]]);
        }
        doiHoa(id, -6);
        return kq("\"Ừ, để khi khác.\" Lần thứ mấy rồi, chính " + ngh(id) + " cũng không nhớ.", [["Tâm ý −6", 0]]);
      }
      if (b === "ghen") {
        const khac = (l.lu || []).filter((x) => x !== id);
        if (c === "chon") {
          doiHoa(id, 15);
          khac.forEach((x) => doiHoa(x, -20));
          return kq(ten + " tựa đầu vào vai ngươi. Ở phòng bên, có tiếng chén vỡ.", [["Tâm ý +15", 1]]);
        }
        if (c === "do") {
          if (may(45 + (l.mi || 0) / 3)) {
            doiHoa(id, 4);
            return kq("Ngươi nói tới khô cả họng. Cuối cùng cả hai cùng bật cười. Tạm yên.", [["Tâm ý +4", 1]]);
          }
          doiHoa(id, -10);
          khac.forEach((x) => doiHoa(x, -6));
          return kq("Càng dỗ càng hỏng. Tối ấy ngươi ngủ ở thư phòng.", [["Tâm ý −10", 0]]);
        }
        doiHoa(id, -8);
        return kq("Ngươi im. " + ngh(id)[0].toUpperCase() + ngh(id).slice(1) + " cũng im. Có những câu không cần trả lời mà vẫn có đáp án.", [["Tâm ý −8", 0]]);
      }
      if (b === "the") {
        if (c === "co") {
          v.the = id;
          G.ghi && G.ghi("Kết sinh tử khế với " + ten);
          return kq("Hai giọt máu hoà vào nhau trên lá bùa, rồi cháy thành tro. Từ giây phút ấy, ngươi nghe được nhịp tim của " + ten + ".", G.ap("atk+4 hp+6"));
        }
        doiHoa(id, -5);
        return kq(ten + " rụt tay lại, mỉm cười như không sao.", []);
      }
      if (b === "lanh") {
        if (c === "xin") {
          doiHoa(id, 10);
          return kq("Cửa mở. " + ten + " không nói gì, chỉ múc cho ngươi một bát canh còn ấm.", [["Tâm ý +10", 1]]);
        }
        doiHoa(id, -10);
        if (hoa(id) <= 0 && may(50)) {
          l.lu = l.lu.filter((x) => x !== id);
          (nq().boNy = nq().boNy || []).push(ten);
          if (root.TKV4 && root.TKV4.doiMa) root.TKV4.doiMa(10);
          G.ghi && G.ghi(ten + " rời đi");
          return kq("Một buổi sáng, phòng bên trống trơn. Trên bàn là món quà ngươi tặng năm nào.", [[ten + " đã rời đi", 0]]);
        }
        return kq("Ngươi để yên. Khoảng cách giữa hai phòng hình như xa thêm một chút.", [["Tâm ý −10", 0]]);
      }
    }
    if (k === "dc") {
      const t = T(),
        w = t.dc;
      if (!w) return kq("Chiến sự đã xong.", []);
      const A = W.pheId(w.a),
        B = W.pheId(w.b);
      const nha = [A, B].find((f) => { const n = f && W.noiId(f.nha); return n && n.tk && n.tk === L().tong; });
      if (c === "hau") {
        w.ben = "hau";
        L().cong += 10;
        return kq("Ngươi giữ lò suốt ba tháng, tay áo cháy thủng hai lỗ. Người bị thương khiêng về gọi tên ngươi trước khi gọi tên thuốc.", [["Cống hiến +10", 1], ...G.ap("lt+260 danhvong+2")]);
      }
      if (c === "phan" && nha) {
        const kia = nha === A ? B : A;
        w.ben = nha === A ? "b" : "a";
        nha.qh = -80;
        kia.qh = Math.min(100, (kia.qh || 0) + 25);
        const cu = W.noiId(nha.nha);
        if (cu) cu.ta = 0;
        L().tong = null;
        L().acdanh += 12;
        W.tin(L().ten + " bỏ " + nha.ten + " theo " + kia.ten + ". Tên bị gạch khỏi sổ đệ tử ngay trong đêm.", 1);
        return kq("Ngươi đi trong đêm, không ngoái lại. Sáng ra, bậc đá trước sơn môn " + nha.ten + " có người khắc thêm một chữ, là tên ngươi, rồi gạch chéo.", [["Rời " + nha.ten, 0], ["Ác danh +12", 0], ...G.ap("do:r2 lt+900")]);
      }
      if (c === "a" || c === "b") {
        w.ben = c;
        if (nha && (c === "a" ? A : B) === nha) L().cong += 30;
        const ta = c === "a" ? A : B,
          dich = c === "a" ? B : A;
        ta.qh = Math.min(100, (ta.qh || 0) + 15);
        dich.qh = Math.max(-100, (dich.qh || 0) - 25);
        return kq("Ngươi nhận lệnh bài của " + ta.ten + ". Từ nay, người của " + dich.ten + " thấy ngươi là rút kiếm.", [["Theo " + ta.ten, 1]]);
      }
      if (c === "buon") {
        tc("tin", -6);
        tc("liem", -4);
        w.ben = "buon";
        return kq("Ban ngày bán cho bên này, ban đêm bán cho bên kia. Túi ngươi nặng dần, tên ngươi nhẹ dần.", G.ap("lt+" + 600));
      }
      w.ben = "ngoai";
      return kq("Ngươi đóng cửa động phủ. Tiếng trống trận vọng tới, rồi xa dần.", []);
    }
    return kq("…", []);
  };

  /* đếm công khi ngươi tham chiến trong trận thuộc đại chiến */
  const tc0 = W.f && W.f.thamChien;
  if (tc0) {
    W.f.thamChien = function () {
      const r = tc0.apply(this, arguments);
      try {
        const t = T();
        if (t.dc && (t.dc.ben === "a" || t.dc.ben === "b")) t.dc.cong++;
      } catch (e) {}
      return r;
    };
  }

  /* ======================= NỐI VÀO NĂM ======================= */
  const mn0 = W.motNam;
  W.motNam = function (k) {
    const r = mn0.apply(this, arguments);
    try {
      const l = L(),
        t = T();
      if (l && t && !t.bc && l.nq) {
        const v = v7(),
          n = nq(),
          y = Math.min(3, k || 1);
        /* sinh tử khế: đạo lữ còn sống thì cùng hưởng tu vi */
        if (v.the && !(l.lu || []).includes(v.the)) delete v.the;
        /* tâm ý nguội dần nếu bỏ bê */
        for (const id of l.lu || []) if (hoa(id) > 30) doiHoa(id, -0.6 * y);
        /* đại chiến */
        if (t.dc) {
          if (!t.cuc.some((c) => c.k === "chien") && t.dc.tran >= 3 + (rnd() < 0.5 ? 1 : 0)) hetChien();
          else if (may(45 * y)) tranMoi();
          const A = t.dc && W.pheId(t.dc.a),
            B = t.dc && W.pheId(t.dc.b);
          if (t.dc && A && B && (A.luc <= 20 || B.luc <= 20) && !t.cuc.some((c) => c.k === "chien")) hetChien();
        }
        if (S().hang.length <= 5 && !(n.lan && n.nam - n.lan < 1)) {
          let xong = false;
          const m = bm();
          if (!xong && m && (l.tamhuyet || 0) >= 50 && !(v.kl && v.kl.mon === m.id) && may(30 * y)) {
            moKL();
            xong = true;
          }
          const K = kl();
          if (!xong && K && K.nam <= n.nam - 5 && may(14 * y)) xong = suKL();
          if (!xong && (l.lu || []).length) {
            const id = pick(l.lu);
            if ((v.nam[id] || -99) <= n.nam - 6 && may(14 * y)) xong = suLu(id);
          }
          if (!xong && !t.dc && n.nam >= (t.dcN || 30) && t.phe.length >= 3 && may(10 * y)) xong = moChien();
          if (xong) n.lan = n.nam;
        }
      }
    } catch (e) {
      if (typeof process !== "undefined" && process.env && process.env.TMLOI) throw e;
    }
    return r;
  };

  if (V2 && V2.DH) {
    V2.DH.khaiquoc = ["Khai Quốc Công Thần", "Đứng đúng phe trong một trận đại chiến", { atk: 3, hp: 2 }, () => (L().v7 || {}).khaiQuoc >= 1];
    V2.DH.songphi = ["Song Túc Song Phi", "Đã kết sinh tử khế với đạo lữ", { hp: 4 }, () => !!(L().v7 || {}).the];
  }

  /* ======================= GIAO DIỆN ======================= */
  H.ui = function (U) {
    const { esc } = U;
    const ch0 = U.TO.chuong;
    U.TO.chuong = function () {
      const r = ch0(),
        l = L(),
        v = l.v7,
        t = T();
      let h = "";
      const K = v && kl();
      if (K) h += '<p class="gt">Khí linh <b>' + esc(K.ten) + "</b>, tính " + TINH[K.tinh][0] + (K.doi > nq().nam ? ", đang dỗi" : "") + ".</p>";
      if (v && (l.lu || []).length) h += '<p class="gt">' + l.lu.map((id) => esc(tenNV(id)) + " tâm ý " + Math.round(hoa(id)) + "/100" + (v.the === id ? ", đã kết sinh tử khế" : "")).join(" · ") + "</p>";
      if (t && t.dc) {
        const A = W.pheId(t.dc.a),
          B = W.pheId(t.dc.b);
        if (A && B) h += '<p class="gt">Đại chiến: ' + esc(A.ten) + " (" + A.luc + ") đánh " + esc(B.ten) + " (" + B.luc + "), " + t.dc.tran + " trận" + (t.dc.ben === "a" ? ", ngươi theo " + esc(A.ten) : t.dc.ben === "b" ? ", ngươi theo " + esc(B.ten) : "") + ".</p>";
      }
      if (h) r[1] = r[1].replace("<h3>Tính cách</h3>", "<h3>Bên cạnh ngươi</h3>" + h + "<h3>Tính cách</h3>");
      return r;
    };
  };
  (root.TKMOD = root.TKMOD || []).push((U) => H.ui(U));
  root.TKV7 = H;
  if (typeof module !== "undefined") module.exports = H;
})(typeof window !== "undefined" ? window : globalThis);
