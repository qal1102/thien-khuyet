/* Thiên Khuyết: tông môn tự lập. Đệ tử có tên, tư chất, tính nết, lòng trung, tự lớn lên; giao việc có kết quả; công trình có tác dụng; quỹ tông, thu chi; biến cố hằng năm; lân bang đánh, đòi cống, kết minh; danh vọng, xếp hạng; truyền ngôi. */
(function (root) {
  const D = root.TKD || require("./data.js"),
    X = root.TKX || require("./truyen.js"),
    G = root.TKG || require("./engine.js"),
    W = root.TKW || require("./gioi.js");
  const V = root.TKVL || null;
  const M = {};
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
    tho = (lv) => D.THO[kep(Math.floor(lv / 4), 0, 19)],
    canh = (lv) => G.canh(Math.floor(lv / 4), lv % 4),
    hang = (c) => S().hang.push(c),
    ghi = (t) => G.ghi(t);

  /* ---------- dữ liệu ---------- */
  D.CTR.dan = D.CTR.dan || ["Đan Phòng", "Đệ tử luyện đan, phá cảnh dễ hơn, chữa thương nhanh"];
  D.CTR.tran = D.CTR.tran || ["Hộ Sơn Đại Trận", "Giữ núi khi lân bang đánh lên"];
  const CT = {
    dien: "Đệ tử tu luyện nhanh hơn",
    duoc: "Linh điền: đệ tử chăm ruộng ra dược liệu",
    khi: "Đệ tử luyện khí ra pháp bảo",
    kinh: "Thêm chỗ cho đệ tử, dạy ngoại môn",
    vo: "Đệ tử đánh nhau giỏi hơn khi làm nhiệm vụ",
    kho: "Linh thạch vào quỹ mỗi năm",
    dan: "Đệ tử luyện đan, phá cảnh dễ hơn",
    tran: "Giữ núi khi bị đánh",
  };
  const VIEC = (M.VIEC = {
    tu: ["Bế quan", "Lên cấp nhanh nhất", null],
    dan: ["Luyện đan", "Ra đan dược cho ngươi", "dan"],
    khi: ["Luyện khí", "Thỉnh thoảng ra pháp bảo", "khi"],
    dien: ["Chăm linh điền", "Dược liệu mỗi năm", "duoc"],
    mo: ["Đào khoáng", "Linh thạch vào quỹ", null],
    tuan: ["Tuần sơn", "Giữ núi, danh tiếng", null],
    day: ["Dạy ngoại môn", "Thêm đệ tử ngoại môn", "kinh"],
    buon: ["Giao thương các tộc", "Linh thạch, tộc khác quý", null],
  });
  const TAI = { phe: 0.55, tap: 0.75, tam: 0.88, song: 1, dibien: 1.3, thien: 1.45, hondon: 1.8, thaiso: 2 };
  const taiDe = (d) => TAI[d.lc] || 1;
  const TINH = () => X.TINHDE;

  /* ---------- tiện ích ---------- */
  const tm = () => L() && L().tm;
  const ds = () => (L().de || []).filter((d) => !d.chet);
  const tim = (id) => (L().de || []).find((d) => d.id === id);
  M.cho = () => {
    const t = tm();
    return 6 + (t ? Math.min(8, t.ct.kinh || 0) : 0);
  };
  const nk = (s) => {
    const t = tm();
    if (!t) return;
    t.nk = t.nk || [];
    t.nk.unshift([Math.floor(L().tuoi), s]);
    t.nk.length = Math.min(30, t.nk.length);
  };
  M.nk = nk;
  const ai = (d) => "de:" + d.id;
  const ten = (d) => d.ten;
  const chon = (txt, lua, o) => hang(Object.assign({ k: "chon", txt, lua, bg: "vankiem" }, o));
  /* tua nhiều năm một lúc thì chỉ báo vài chuyện, phần còn lại nằm trong sổ tông */
  const ke = (txt, ch, o) => S().hang.length <= 6 && hang(Object.assign({ k: "kq", txt, ch: ch || [], bg: "vankiem" }, o));
  const ap = (e) => (e ? G.ap(e) : []);

  /* ---------- bản lưu cũ ---------- */
  M.chuan = function () {
    const l = L();
    if (!l) return;
    if ((l.dev || 0) < 2) {
      l.dev = 2;
      (l.de || []).forEach((d) => {
        d.lv = kep(Math.round((d.lv || 1) * 0.6), 0, Math.max(0, lvTa() - 2));
        d.tuoi = d.tuoi || ri(16, 28);
        d.viec = d.viec || "tu";
        d.trung = d.trung === undefined ? 50 : d.trung;
      });
    }
    /* người do các chuyện cũ đưa tới có khi thiếu sổ: bổ cho đủ */
    (l.de || []).forEach((d) => {
      if (!d.id) d.id = "d" + (l.demDe = (l.demDe || 0) + 1);
      if (!D.LC[d.lc]) d.lc = G.trac();
      if (!d.gt) d.gt = "m";
      if (!TINH()[d.tinh]) d.tinh = pick(Object.keys(TINH()));
      if (d.tuoi === undefined) d.tuoi = ri(18, 28);
      if (d.trung === undefined) d.trung = 50;
      if (!d.viec) d.viec = "tu";
    });
    const t = l.tm;
    if (t && (t.v || 0) < 2) {
      t.v = 2;
      t.ct.dan = t.ct.dan || 0;
      t.ct.tran = t.ct.tran || 0;
      t.kho = t.kho || Math.round(200 * gia());
      t.danh = t.danh || 10;
      t.nk = t.nk || [];
      t.nv = t.nv || [];
      nk("Lập sổ tông môn.");
    }
  };

  /* ---------- sức mạnh, thu chi ---------- */
  M.lucDe = (d) => Math.pow(1.27, d.lv - lvTa()) * 40;
  M.luc = function () {
    const t = tm();
    if (!t) return 0;
    const g = D.GIOI(L().r),
      nen = [0, 20, 36][g];
    let s = t.dt * 0.5 + (t.ct.vo || 0) * 5 + (t.ct.tran || 0) * 7 + (t.danh || 0) * 0.15;
    ds().forEach((d) => (s += kep(d.lv - nen + 6, 1, 40) * 1.6));
    return Math.round(s);
  };
  M.thu = function () {
    const t = tm(),
      o = { lt: 0, chi: 0 };
    if (!t) return o;
    o.lt += Math.round((t.ct.kho || 0) * 40 * gia());
    ds().forEach((d) => {
      if (d.nv || d.thuong) return;
      if (d.viec === "mo") o.lt += Math.round((40 + d.lv * 3) * gia());
      if (d.viec === "buon") o.lt += Math.round(70 * gia());
    });
    o.lt += Math.round(t.dt * 1.5 * gia());
    o.chi = Math.round((ds().reduce((a, d) => a + 4 + d.lv * 0.5, 0) + t.dt * 0.3) * gia());
    t.cong && t.cong.forEach((c) => (o.chi += c.n));
    return o;
  };

  /* ---------- tuyển, đuổi ---------- */
  const TOCQ = () => (V ? Object.keys(V.TOC) : []);
  M.moSon = function () {
    const l = L(),
      t = tm();
    if (!t || ds().length >= M.cho() || (l.sonL || 0) > l.luot) return null;
    G.luot(undefined, { im: 1 });
    l.sonL = l.luot + 4;
    const nen = [0, 20, 36][D.GIOI(l.r)];
    const so3 = 3 + (t.danh >= 40 ? 1 : 0);
    const dsm = [];
    for (let i = 0; i < so3; i++) {
      const gt = pick(["m", "f"]),
        toc = may(30) && TOCQ().length ? pick(TOCQ()) : null;
      dsm.push({
        id: "d" + (l.demDe = (l.demDe || 0) + 1),
        ten: G.tenNg(gt),
        gt,
        lc: G.trac(),
        tinh: pick(Object.keys(TINH())),
        lv: nen + (may(25 + Math.min(40, t.danh / 3)) ? ri(1, 3) : 0),
        tuoi: ri(12, 22),
        trung: ri(40, 65),
        viec: "tu",
        toc,
      });
    }
    t.dt += ri(2, 5);
    S().canh = { k: "tuyen", ds: dsm };
    return S().canh;
  };
  M.duoi = function (id) {
    const d = tim(id);
    if (!d) return null;
    L().de = L().de.filter((x) => x !== d);
    if (tm() && tm().ke === id) tm().ke = null;
    ds().forEach((x) => {
      if (x.vc === id) x.vc = null;
      x.trung = kep(x.trung - (d.trung > 60 ? 6 : 1), 0, 100);
    });
    nk("Trục xuất " + d.ten + ".");
    return G.kq(d.ten + " lạy ngươi một lạy, đặt lại tấm thẻ gỗ lên bậc cửa rồi xuống núi.", [
      ["Không còn là đồ đệ", 0],
      ["Đệ tử khác chột dạ", 0],
    ]);
  };

  /* ---------- việc, dạy, nhiệm vụ ---------- */
  M.giaoViec = function (id, v) {
    const d = tim(id),
      t = tm();
    if (!d || !VIEC[v]) return null;
    const can = VIEC[v][2];
    if (can && !(t && t.ct[can])) return "Cần xây " + D.CTR[can][0] + " trước";
    d.viec = v;
    return d.ten + ": " + VIEC[v][0].toLowerCase();
  };
  M.day = function (id) {
    const d = tim(id),
      l = L();
    if (!d || d.nv || d.lv >= lvTa() - 1 || l.dayL === l.luot + ":" + id) return null;
    G.luot(undefined, { im: 1 });
    l.dayL = l.luot + ":" + id;
    d.lv++;
    d.trung = kep(d.trung + (d.tinh === "cung" ? 4 : 9), 0, 100);
    return G.kq(
      pick([
        d.ten + " đánh lại đường quyền ngươi vừa dạy, sai ba chỗ. Chỗ sai thứ ba lại hay hơn bản gốc.",
        d.ten + ' hỏi: "Sư phụ ngày xưa học chiêu này mất bao lâu?" Ngươi nói dối cho nó vui.',
        "Dạy tới khuya. " + d.ten + " ngủ gật mà tay vẫn bấm đúng quyết.",
      ]),
      [[d.ten + " lên " + canh(d.lv), 1], ...G.ap("xp+10")],
      { ai: ai(d), bg: "bequan" },
    );
  };
  M.giaBon = (d) => Math.round((80 + d.lv * d.lv * 3) * gia());
  M.bon = function (id) {
    const d = tim(id),
      t = tm(),
      g = d && M.giaBon(d);
    if (!d || !t || d.lv >= lvTa() - 1) return null;
    if (t.kho >= g) t.kho -= g;
    else if (L().lt >= g) L().lt -= g;
    else return null;
    d.lv++;
    d.trung = kep(d.trung + 3, 0, 100);
    return d.ten + " lên " + canh(d.lv);
  };
  /* nhiệm vụ lấy từ thế giới thật: thú đang đông, làng các tộc, di tích gần đó, lân bang */
  M.taoNv = function () {
    const t = tm(),
      w = T(),
      l = L(),
      ra = [],
      nen = [0, 20, 36][D.GIOI(l.r)],
      dl = ds().filter((d) => d.tuoi >= 12).map((d) => d.lv).sort((a, b) => a - b),
      tb = dl.length ? dl[Math.floor(dl.length / 2)] : nen,
      lvm = () => kep(tb + ri(-3, 4), Math.max(0, nen - 4), Math.max(0, lvTa() - 1));
    if (V && w && w.sinh) {
      const k = Object.keys(w.sinh).sort((a, b) => w.sinh[b] - w.sinh[a])[ri(0, 2)],
        q = D.QUAI && D.QUAI[k];
      ra.push({
        k: "san",
        sv: k,
        ten: "Dẹp " + (q ? q[0] : "yêu thú") + " đang tràn xuống làng",
        lv: lvm(),
        n: ri(2, 4),
      });
    }
    const lang = w && w.noi.filter((n) => n.toc && !n.mat && !n.chay);
    if (V && lang && lang.length) {
      const n = pick(lang);
      ra.push({ k: "ho", noi: n.id, toc: n.toc, ten: "Hộ tống hàng tới " + n.ten, lv: lvm(), n: ri(2, 3) });
    }
    const di = w && w.noi.filter((n) => ["di", "mo", "bi"].includes(n.k) && !n.mat);
    if (di && di.length) {
      const n = pick(di);
      ra.push({ k: "tham", noi: n.id, ten: "Thăm dò " + n.ten, lv: Math.min(79, lvm() + 3), n: ri(3, 5) });
    }
    const lg = G.langBang().filter((x) => !x.mat && !x.minh);
    if (lg.length) {
      const x = pick(lg);
      ra.push({ k: "lang", lg: x.ten, ten: "Quấy rối địa bàn " + x.ten, lv: lvm(), n: ri(2, 3) });
    }
    if (t.thu && t.thu.length) {
      const b = t.thu[0];
      ra.unshift({ k: "bao", bao: b.ai, ten: "Báo thù cho " + b.ten, lv: b.lv, n: ri(3, 4), thu: b });
    }
    t.nvds = ra.slice(0, 4);
    t.nvL = l.luot;
  };
  M.coNv = (d, m) => kep(Math.round(50 + (d.lv - m.lv) * 9 + (tm().ct.vo || 0) * 3 + (d.tinh === "cung" ? 6 : 0)), 3, 97);
  M.phai = function (id, i) {
    const d = tim(id),
      t = tm(),
      m = t && t.nvds && t.nvds[+i];
    if (!d || !m || d.nv || d.thuong) return null;
    d.nv = Object.assign({}, m, { han: L().luot + m.n });
    t.nvds.splice(+i, 1);
    return d.ten + " nhận lệnh: " + m.ten.toLowerCase();
  };
  function xongNv(d) {
    const m = d.nv,
      t = tm(),
      l = L();
    d.nv = null;
    const p = M.coNv(d, m),
      ch = [];
    if (may(p)) {
      d.trung = kep(d.trung + 3, 0, 100);
      if (may(30)) d.lv = Math.min(79, d.lv + 1);
      let e = "lt+" + Math.round((60 + m.lv * 6) * gia());
      if (m.k === "san" && V) {
        const ve = V.SINH[m.sv] && V.SINH[m.sv].ve;
        if (ve) {
          l.nl[ve] = (l.nl[ve] || 0) + ri(2, 4);
          ch.push([(D.NL[ve] || [ve])[0] + " vào kho", 1]);
        }
        const w = T();
        if (w && w.sinh && w.sinh[m.sv]) w.sinh[m.sv] = Math.max(10, w.sinh[m.sv] - 12);
        t.danh += 3;
      } else if (m.k === "ho" && V) {
        V.themDk(m.toc, 6, ch);
        e += " lt+" + Math.round(80 * gia());
      } else if (m.k === "tham") e += " " + pick(["do:r", "sach:r", "nl:tinh+2", "do:r1"]);
      else if (m.k === "lang") {
        const x = G.langBang().find((q) => q.ten === m.lg);
        if (x) {
          x.luc = Math.max(5, x.luc - ri(6, 12));
          x.qh = Math.max(-50, x.qh - 10);
        }
        t.danh += 2;
      } else if (m.k === "bao") {
        t.thu = (t.thu || []).filter((q) => q !== m.thu && q.ai !== m.bao);
        ds().forEach((x) => (x.trung = kep(x.trung + 6, 0, 100)));
        t.danh += 6;
        nk(d.ten + " báo được thù cho " + m.thu.ten + ".");
        ke(
          d.ten + " về, đặt một thanh kiếm gãy trước bia mộ " + m.thu.ten + '. "Xong rồi." Cả núi im lặng uống một chén rượu.',
          [["Báo thù cho " + m.thu.ten, 1], ["Cả tông trung thành thêm", 1], ...ap(e)],
          { ai: ai(d) },
        );
        return;
      }
      if (d.tinh === "tham" && may(40)) {
        e = e.replace(/lt\+(\d+)/, (a, n) => "lt+" + Math.round(n * 0.7));
        ch.push(["Hình như thiếu một ít", 0]);
      }
      ch.unshift(...ap(e));
      nk(d.ten + ": " + m.ten.toLowerCase() + ", xong.");
      ke(
        d.ten +
          pick([
            " về tới cổng, áo rách một mảng, đặt túi đồ xuống bàn: \"Xong rồi ạ.\"",
            " về muộn hai ngày, kể chuyện dọc đường hăng hơn chuyện chính.",
            " về, không nói gì, chỉ đặt chiến lợi phẩm trước mặt ngươi rồi đi ngủ.",
          ]),
        ch,
        { ai: ai(d) },
      );
      return;
    }
    const chet = may(kep(28 - (d.lv - m.lv) * 5, 4, 65));
    if (chet) {
      d.chet = 1;
      l.de = l.de.filter((x) => x !== d);
      if (t.ke === d.id) t.ke = null;
      ds().forEach((x) => {
        if (x.vc === d.id) {
          x.vc = null;
          x.trung = kep(x.trung - 10, 0, 100);
        }
      });
      const keGiet =
        m.k === "san" && D.QUAI && D.QUAI[m.sv] ? D.QUAI[m.sv][0] : m.k === "lang" ? m.lg : m.k === "bao" ? m.thu.keTen : "kẻ lạ mặt";
      t.thu = t.thu || [];
      t.thu.push({ ai: d.id, ten: d.ten, keTen: keGiet, lv: Math.min(79, m.lv + 2) });
      t.thu.length = Math.min(3, t.thu.length);
      ghi(d.ten + " chết khi " + m.ten.toLowerCase() + ".");
      nk(d.ten + " không về nữa.");
      chon(
        "Người ta khiêng " + d.ten + " về trên tấm cửa gỗ. Kẻ ra tay: " + keGiet + ". Cả núi nhìn ngươi.",
        [
          ["Lập bia, để tang ba ngày", "Đệ tử thấy ngươi trọng người, trung thành thêm", "tmChon", ["tang"]],
          ["Thề báo thù", "Có nhiệm vụ báo thù. Làm xong cả tông nể ngươi", "tmChon", ["bao"]],
        ],
        { ai: ai(d), bg: "muagat" },
      );
      return;
    }
    d.thuong = 2;
    d.trung = kep(d.trung - 3, 0, 100);
    ke(d.ten + ' khập khiễng về tới cổng. "Sư phụ, con thua rồi." Ngươi bảo nó đi ăn cơm trước đã.', [
      ["Bị thương, nghỉ một thời gian", 0],
    ], { ai: ai(d) });
  }

  /* ---------- một năm của tông môn ---------- */
  M.nam = function (k) {
    M.chuan();
    const l = L(),
      t = tm(),
      nam = Math.min(3, k || 1);
    ds().forEach((d) => namDe(d, nam, k));
    if (!t) return;
    t.nam = (t.nam || 0) + k;
    const tc = M.thu(),
      bc = [];
    t.kho += Math.round((tc.lt - tc.chi) * k);
    if (t.kho < 0) {
      ds().forEach((d) => (d.trung = kep(d.trung - 4 * nam, 0, 100)));
      const di = Math.ceil(t.dt * 0.1);
      t.dt -= di;
      if (!t.no) nk("Quỹ cạn, nợ bổng lộc. Đệ tử ngoại môn bắt đầu bỏ đi, thân truyền bất mãn.");
      t.no = 1;
      t.kho = 0;
    } else t.no = 0;
    if (0) {
    }
    // việc của từng người
    ds().forEach((d) => {
      if (d.nv || d.thuong || d.tuoi < 12) return;
      const v = d.viec;
      if (v === "dan" && t.ct.dan && may((30 + t.ct.dan * 8) * nam)) {
        bc.push(...ap(t.ct.dan >= 3 && may(30) ? "dan:bothien" : "dan:hoixuan"));
      } else if (v === "khi" && t.ct.khi && may((14 + t.ct.khi * 5) * nam)) bc.push(...ap("do:r"));
      else if (v === "dien" && t.ct.duoc) {
        const n = pick(["thao", "lien", "sam"]);
        l.nl[n] = (l.nl[n] || 0) + Math.ceil((1 + t.ct.duoc / 2) * nam);
      } else if (v === "tuan" && may(25 * nam)) t.danh += 1;
      else if (v === "day" && t.ct.kinh) t.dt += ri(1, 1 + t.ct.kinh) * nam;
      else if (v === "buon" && V && may(30 * nam)) {
        const q = pick(Object.keys(V.TOC));
        V.themDk(q, 2);
      }
    });
    if (may(35 * nam)) t.dt += ri(0, 2 + Math.floor(t.danh / 30));
    if (bc.length) t.bao = { nam: Math.floor(l.tuoi), ch: bc.slice(0, 6) };
    t.danh = kep(t.danh, -50, 999);
    // biến cố
    if ((!t.ttL || t.nam - t.ttL >= 1.5) && l.luot - (t.ttLu === undefined ? -99 : t.ttLu) >= 5 && S().hang.length <= 4) {
      if (may(55 * nam)) {
        if (bienCo()) {
          t.ttL = t.nam;
          t.ttLu = l.luot;
        }
      }
    }
    lanBang(nam);
    // nhiệm vụ mới mỗi vài lượt
    if (!t.nvds || l.luot - (t.nvL || 0) > 8) M.taoNv();
    // nhớ cho kiếp sau
    const ke0 = t.ke && tim(t.ke);
    S().W.tongCu = {
      ten: t.ten,
      ke: ke0 ? ke0.ten : (ds().sort((a, b) => b.lv - a.lv)[0] || {}).ten || null,
      danh: t.danh,
      kiep: S().W.kiep.length,
    };
  };
  function namDe(d, nam, k) {
    const t = tm(),
      l = L();
    d.tuoi = (d.tuoi || 18) + k;
    if (d.thuong) d.thuong = Math.max(0, d.thuong - (t && t.ct.dan ? 2 : 1) * nam);
    const r = Math.floor(d.lv / 4),
      b = d.lv % 4,
      th = tho(d.lv);
    if (d.tuoi > th) {
      d.chet = 1;
      l.de = l.de.filter((x) => x !== d);
      ghi(d.ten + " toạ hoá.");
      nk(d.ten + " hết thọ, toạ hoá.");
      ke(d.ten + " ngồi xếp bằng trên đỉnh núi, mắt nhìn về phía quê. Sáng ra, người đã lạnh, môi còn cười.", [
        [d.ten + " toạ hoá", 0],
      ], { ai: ai(d), bg: "muagat" });
      return;
    }
    if (d.nv || d.thuong) return;
    const ct = (t && t.ct) || {},
      f =
        taiDe(d) *
        (1 + (ct.dien || 0) * 0.1 + (ct.kinh || 0) * 0.05 + (d.viec === "tu" ? 0.8 : 0)) *
        (d.trung < 25 ? 0.7 : 1);
    // dưới quyền sư phụ chỉ bảo: tiểu cảnh giới nhanh hơn người ngoài
    if (b < 3) {
      if (rnd() < (nam * f) / (th * 0.14)) d.lv = Math.min(79, d.lv + 1);
      return;
    }
    if (r >= 19 || rnd() >= nam / (th * 0.1)) return;
    const nen = [0, 5, 9][D.GIOI(l.r)],
      s = kep(
        0.32 * taiDe(d) * Math.pow(0.65, Math.max(0, r - nen)) * (r + 1 > l.r ? 0.25 : 1) + (ct.dan || 0) * 0.03,
        0.01,
        0.85,
      );
    if (rnd() < s) {
      d.lv++;
      d.trung = kep(d.trung + 8, 0, 100);
      if (t) t.danh += 2 + r;
      ghi(d.ten + " phá cảnh vào " + D.R[r + 1] + ".");
      nk(d.ten + " vào " + D.R[r + 1] + ".");
      ke(
        "Trên đỉnh núi mây xoáy thành vòng. " +
          d.ten +
          " bước ra khỏi động, quỳ xuống trước cửa phòng ngươi: \"Đệ tử vào " +
          D.R[r + 1] +
          " rồi.\"",
        [[d.ten + ": " + D.R[r + 1], 1], ["Danh tiếng tông môn tăng", 1]],
        { ai: ai(d) },
      );
      return;
    }
    if (may(15)) {
      d.thuong = 3;
      d.tuoi += Math.round(th * 0.05);
      nk(d.ten + " phá " + D.R[r + 1] + " thất bại, kinh mạch tổn thương.");
      ke(d.ten + " phá cảnh thất bại, phun ra một ngụm máu đen. Phải nằm lâu, thọ nguyên cũng hao.", [
        ["Bị thương, mất một phần thọ", 0],
      ], { ai: ai(d) });
    }
  }

  /* ---------- biến cố trong tông ---------- */
  function bienCo() {
    const t = tm(),
      a = ds().filter((d) => !d.nv && !d.phan && d.tuoi >= 16),
      l = L();
    const lua = [];
    const phan = a.filter((d) => d.trung < 22 && (d.tinh === "tham" || d.tinh === "bian" || d.trung < 12));
    if (phan.length) lua.push(["phan", 5]);
    if (a.length >= 2 && !(t.ganhL > t.nam - 6)) lua.push(["ganh", 1.5]);
    const doi = a.filter((d) => !d.vc && d.tuoi >= 18);
    if (doi.some((x) => x.gt === "m") && doi.some((x) => x.gt === "f")) lua.push(["duyen", 2]);
    if (t.dt >= 20 && ds().length < M.cho()) lua.push(["ngoc", 1.5]);
    const tong2 = a.filter((d) => d.vc && !d.coCon && d.tuoi >= 22);
    if (tong2.length) lua.push(["con", 1.2]);
    if (!lua.length) return false;
    let s = lua.reduce((x, y) => x + y[1], 0) * rnd(),
      k = lua[0][0];
    for (const x of lua) {
      if ((s -= x[1]) <= 0) {
        k = x[0];
        break;
      }
    }
    if (k === "phan") {
      const d = pick(phan),
        mat = Math.round(t.kho * (0.3 + rnd() * 0.3)),
        lg = pick(G.langBang().filter((x) => !x.mat)) || { ten: "nơi khác" };
      t.kho -= mat;
      d.phan = { mat, lg: lg.ten };
      chon(
        d.ten +
          " biến mất trong đêm. Kho tông hụt " +
          so(mat) +
          " linh thạch. Có người thấy nó đi về phía " +
          lg.ten +
          ".",
        [
          ["Đuổi theo bắt về", "Ngươi tự ra tay. Lấy lại được thì cả tông biết phép tắc", "tmChon", ["phan", d.id, "bat"]],
          ["Để nó đi", "Mất trắng, đệ tử khác thấy ngươi dễ dãi", "tmChon", ["phan", d.id, "tha"]],
          ["Gửi theo lộ phí và một lá thư", "Người đời khen ngươi rộng lượng. Biết đâu sau này nó quay lại", "tmChon", ["phan", d.id, "thu"]],
        ],
        { ai: ai(d) },
      );
      return true;
    }
    if (k === "ganh") {
      t.ganhL = t.nam;
      const x = a.sort((p, q) => Math.abs(p.lv - q.lv) - 0)[ri(0, a.length - 1)],
        y = pick(a.filter((q) => q !== x));
      if (!y) return false;
      chon(
        x.ten + " và " + y.ten + " cãi nhau trước Diễn Võ Trường, chuyện bắt đầu từ một cái bánh bao, giờ đã thành chuyện ai mới là đại sư huynh.",
        [
          ["Cho hai đứa tỷ thí", "Đứa thắng tiến bộ, đứa thua ấm ức", "tmChon", ["ganh", x.id, y.id, "ty"]],
          ["Phân xử, mỗi đứa một việc", "Cả hai nguôi đi một chút", "tmChon", ["ganh", x.id, y.id, "xu"]],
          ["Mặc kệ", "Chuyện tụi nhỏ, tự lo", "tmChon", ["ganh", x.id, y.id, "ke"]],
        ],
        { ai: ai(x) },
      );
      return true;
    }
    if (k === "duyen") {
      const x = pick(doi.filter((q) => q.gt === "m")),
        y = pick(doi.filter((q) => q.gt === "f"));
      chon(
        "Đêm trăng, ngươi bắt gặp " + x.ten + " và " + y.ten + " ngồi chung một mỏm đá sau núi. Thấy ngươi, hai đứa đứng bật dậy, mặt đỏ như gấc.",
        [
          ["Chúc phúc, cho kết đạo lữ", "Hai đứa trung thành hơn hẳn. Biết đâu sau này có người nối dõi", "tmChon", ["duyen", x.id, y.id, "ok"]],
          ["Cấm, tu hành trước đã", "Hai đứa buồn. Có khi bỏ trốn cùng nhau", "tmChon", ["duyen", x.id, y.id, "cam"]],
        ],
        { ai: ai(y), bg: "nhacu" },
      );
      return true;
    }
    if (k === "ngoc") {
      const gt = pick(["m", "f"]),
        n = [0, 20, 36][D.GIOI(l.r)];
      const d = {
        id: "d" + (l.demDe = (l.demDe || 0) + 1),
        ten: G.tenNg(gt),
        gt,
        lc: may(50) ? "thien" : "song",
        tinh: pick(["cham", "cung", "hien"]),
        lv: n + ri(1, 3),
        tuoi: ri(15, 19),
        trung: 70,
        viec: "tu",
      };
      l.de.push(d);
      t.dt = Math.max(0, t.dt - 1);
      nk(d.ten + " từ ngoại môn được đưa lên làm đệ tử thân truyền.");
      ke(
        "Giữa đám đệ tử ngoại môn quét sân, có đứa quét tới đâu lá rụng xếp thành hàng tới đó. Tên nó là " +
          d.ten +
          ". Ngươi gọi nó lên núi.",
        [["Thân truyền mới: " + d.ten, 1], [D.LC[d.lc].ten, 1]],
        { ai: ai(d) },
      );
      return true;
    }
    if (k === "con") {
      const p = pick(tong2),
        q = tim(p.vc);
      p.coCon = 1;
      if (q) q.coCon = 1;
      if (ds().length >= M.cho()) return false;
      const gt = pick(["m", "f"]),
        d = {
          id: "d" + (l.demDe = (l.demDe || 0) + 1),
          ten: p.ten.split(" ")[0] + " " + G.tenNg(gt).split(" ").pop(),
          gt,
          lc: G.trac(),
          tinh: pick(Object.keys(TINH())),
          lv: 0,
          tuoi: 0,
          trung: 85,
          viec: "tu",
          cha: [p.id, q ? q.id : null],
        };
      l.de.push(d);
      nk(p.ten + (q ? " và " + q.ten : "") + " có con, đặt tên " + d.ten + ".");
      ke(
        "Trên núi có tiếng trẻ con khóc. " + p.ten + (q ? " và " + q.ten : "") + " bế đứa bé tới trước mặt ngươi, xin ngươi đặt tên. Ngươi gọi nó là " + d.ten + ".",
        [["Tông môn có đời thứ hai", 1]],
        { ai: ai(p), bg: "nhacu" },
      );
      return true;
    }
    return false;
  }

  /* ---------- lân bang ---------- */
  function lanBang(nam) {
    const t = tm(),
      l = L(),
      lb = G.langBang();
    const ta = M.luc();
    lb.forEach((x) => {
      if (x.mat) return;
      x.luc = Math.min(100, x.luc + (may(30 * nam) ? 2 : 0));
    });
    const luotNay = L().luot;
    if ((t.lbL || 0) > t.nam - 2 || luotNay - (t.lbLu === undefined ? -99 : t.lbLu) < 9 || S().hang.length > 4 || !may(30 * nam)) return;
    t.lbLu = luotNay;
    const bon = lb.filter((x) => !x.mat && !x.minh);
    if (!bon.length) {
      const m = lb.filter((x) => x.minh);
      if (m.length && may(30)) {
        const x = pick(m);
        t.lbL = t.nam;
        ke("Đồng minh " + x.ten + " gửi quà Tết: hai xe dược liệu và một lá thư viết rất dài, chủ yếu khoe con.", G.ap("nl:sam+3 nl:thao+3"));
      }
      return;
    }
    const x = pick(bon),
      i = lb.indexOf(x),
      hoLuc = x.luc * 1.3 + 25;
    t.lbL = t.nam;
    if (x.qh >= 60) {
      chon(x.ten + " gửi sứ giả tới, mang theo rượu và một tấm thiếp: muốn kết minh với " + t.ten + ".", [
        ["Nhận lời", "Có đồng minh. Kẻ thù của họ thành kẻ thù của ngươi", "tmChon", ["minh", i, "ok"]],
        ["Từ chối khéo", "Giữ thế độc lập", "tmChon", ["minh", i, "khong"]],
      ]);
      return;
    }
    if (x.thu && x.qh < 15) {
      chon(
        x.ten + " kéo người tới chân núi, cờ đen phấp phới. Kẻ cầm đầu gọi tên ngươi, đòi " + t.ten + " giải tán.",
        [
          ["Tự ra tay", "Ngươi đối mặt kẻ cầm đầu. Cơ hội " + M.coTay(x) + "%", "tmChon", ["danh", i, "tay"]],
          ["Để đệ tử giữ trận", "Cơ hội " + M.coThu(x) + "%. Thua thì mất của, có người chết", "tmChon", ["danh", i, "thu"]],
          ["Nộp tiền cho êm", "Mất " + so(Math.round(t.kho * 0.4)) + " linh thạch, mất mặt", "tmChon", ["danh", i, "nop"]],
        ],
      );
      return;
    }
    if (hoLuc > ta && x.qh < 35 && !(t.cong || []).some((c) => c.ten === x.ten)) {
      const n = Math.round((30 + x.luc) * gia());
      chon(
        "Sứ giả " + x.ten + " tới, ngồi không chờ mời, nói thẳng: từ nay mỗi năm nộp " + so(n) + " linh thạch, đổi lại không ai đụng tới núi này.",
        [
          ["Nộp", "Mỗi năm mất " + so(n) + ", được yên", "tmChon", ["cong", i, "nop", n]],
          ["Từ chối", "Họ sẽ nhớ chuyện này", "tmChon", ["cong", i, "khong", n]],
          ["Đuổi sứ giả, chặt cờ", "Danh tiếng lên, chắc chắn có đánh nhau", "tmChon", ["cong", i, "duoi", n]],
        ],
      );
      return;
    }
    x.qh = Math.min(100, x.qh + ri(1, 4));
  }
  M.coThu = (x) => kep(Math.round(50 + (M.luc() - (x.luc * 1.3 + 25)) * 1.2 + (tm().ct.tran || 0) * 5), 5, 95);
  M.coTay = (x) => {
    const lv = lvTa() + Math.round((x.luc - 60) / 15),
      db = G.duBao({ lv, kho: 1, h: "kim", ten: "" })[1];
    return [8, 30, 55, 82, 96][db] || 50;
  };

  /* ---------- người chơi chọn ---------- */
  G.tmChon = function (k, a, b, c) {
    const t = tm(),
      l = L(),
      lb = G.langBang();
    if (!t) return G.kq("Chuyện đã qua.", []);
    if (k === "tang") {
      ds().forEach((x) => (x.trung = kep(x.trung + 6, 0, 100)));
      W.nghiep && W.nghiep("nhan", "tang lễ đệ tử");
      return G.kq("Ba ngày không ai luyện công. Ngày thứ tư, đệ tử dậy sớm hơn thường lệ.", [["Đệ tử trung thành thêm", 1]]);
    }
    if (k === "bao") {
      M.taoNv();
      return G.kq("Ngươi cắm thanh kiếm của người chết xuống trước cổng. \"Ai mang được đầu kẻ kia về, thanh kiếm này là của người đó.\"", [
        ["Có nhiệm vụ báo thù trong bảng việc", 1],
      ]);
    }
    if (k === "phan") {
      const d = tim(a);
      if (!d) return G.kq("Người đã đi xa.", []);
      l.de = l.de.filter((x) => x !== d);
      if (t.ke === d.id) t.ke = null;
      if (b === "bat") {
        const co = d.lv < lvTa() ? 85 : 40;
        G.luot(undefined, { im: 1 });
        if (may(co)) {
          t.kho += d.phan.mat;
          ds().forEach((x) => (x.trung = kep(x.trung + 4, 0, 100)));
          t.danh += 3;
          nk("Bắt được " + d.ten + " phản sư, phế tu vi.");
          W.nghiep && W.nghiep("sat", d.ten);
          return G.kq("Ngươi đuổi kịp " + d.ten + " ở bến đò. Nó không kịp rút kiếm. Ngươi phế tu vi nó, để nó sống làm người thường.", [
            ["Lấy lại " + so(d.phan.mat) + " linh thạch", 1],
            ["Cả tông biết phép tắc", 1],
          ], { ai: ai(d) });
        }
        nk(d.ten + " chạy thoát, vào " + d.phan.lg + ".");
        return G.kq("Đuổi ba ngày, tới biên " + d.phan.lg + " thì mất dấu. Người bên đó cười khẩy.", [["Mất dấu", 0]]);
      }
      if (b === "thu") {
        L().lt = Math.max(0, L().lt - Math.round(60 * gia()));
        t.danh += 4;
        W.nghiep && W.nghiep("nhan", d.ten);
        (t.cuu = t.cuu || []).push({ ten: d.ten, lv: d.lv, gt: d.gt });
        nk("Tha cho " + d.ten + ", gửi lộ phí.");
        return G.kq("Lá thư chỉ có một dòng: \"Núi này vẫn mở cửa.\" Người mang thư về kể " + d.ten + " đọc xong thì quay mặt đi rất lâu.", [
          ["Danh tiếng rộng lượng", 1],
        ]);
      }
      ds().forEach((x) => (x.trung = kep(x.trung - 3, 0, 100)));
      nk(d.ten + " phản sư, bỏ đi.");
      return G.kq("Ngươi để nó đi. Có đứa đệ tử khác nhìn theo rất lâu.", [["Mất " + so(d.phan.mat) + " linh thạch", 0]]);
    }
    if (k === "ganh") {
      t.ganhL = t.nam;
      const x = tim(a),
        y = tim(b);
      if (!x || !y) return G.kq("Chuyện đã qua.", []);
      if (c === "ty") {
        const [w, s] = x.lv + rnd() * 4 > y.lv + rnd() * 4 ? [x, y] : [y, x];
        w.lv = Math.min(79, w.lv + 1);
        s.trung = kep(s.trung - 8, 0, 100);
        s.thu = w.id;
        nk(w.ten + " thắng " + s.ten + " trên lôi đài.");
        return G.kq(w.ten + " thắng sau ba trăm chiêu. " + s.ten + " lau máu mép, không nói gì, nhưng tối đó tập tới sáng.", [
          [w.ten + " lên " + canh(w.lv), 1],
          [s.ten + " ấm ức", 0],
        ], { ai: ai(w) });
      }
      if (c === "xu") {
        x.trung = kep(x.trung + 4, 0, 100);
        y.trung = kep(y.trung + 4, 0, 100);
        return G.kq("Ngươi cho đứa này đi tuần, đứa kia đi đào khoáng. Hôm sau thấy hai đứa ngồi chung một bàn, vẫn liếc nhau.", [["Tạm yên", 1]]);
      }
      if (may(45)) {
        const [w, s] = may(50) ? [x, y] : [y, x];
        s.thuong = 3;
        w.trung = kep(w.trung - 6, 0, 100);
        s.trung = kep(s.trung - 10, 0, 100);
        s.thu = w.id;
        nk(w.ten + " đánh " + s.ten + " trọng thương sau núi.");
        return G.kq("Mấy hôm sau, " + s.ten + " được khiêng về từ sau núi, gãy ba cái xương sườn. " + w.ten + " nói là tỷ thí. Không ai tin.", [
          [s.ten + " trọng thương", 0],
        ], { ai: ai(s) });
      }
      return G.kq("Hai đứa tự làm hoà. Hoặc là giả vờ rất giỏi.", []);
    }
    if (k === "duyen") {
      const x = tim(a),
        y = tim(b);
      if (!x || !y) return G.kq("Chuyện đã qua.", []);
      if (c === "ok") {
        x.vc = y.id;
        y.vc = x.id;
        x.trung = kep(x.trung + 12, 0, 100);
        y.trung = kep(y.trung + 12, 0, 100);
        nk(x.ten + " và " + y.ten + " kết đạo lữ.");
        return G.kq("Lễ nhỏ, nhưng cả núi tới đủ. Kim Bất Hoán gửi quà mừng, kèm hoá đơn.", [["Hai đứa trung thành hơn hẳn", 1]], { ai: ai(y), bg: "nhacu" });
      }
      x.trung = kep(x.trung - 15, 0, 100);
      y.trung = kep(y.trung - 15, 0, 100);
      if (may(35)) {
        l.de = l.de.filter((q) => q !== x && q !== y);
        nk(x.ten + " và " + y.ten + " bỏ trốn cùng nhau.");
        return G.kq("Sáng hôm sau, hai cái giường trống. Trên bàn để lại hai tấm thẻ đệ tử, xếp chồng lên nhau.", [["Mất hai đệ tử", 0]]);
      }
      return G.kq("Hai đứa cúi đầu nhận lệnh. Từ đó gặp nhau ở hành lang là quay mặt đi.", [["Hai đứa buồn", 0]]);
    }
    if (k === "minh") {
      const x = lb[+a];
      if (!x) return G.kq("Chuyện đã qua.", []);
      if (b === "ok") {
        x.minh = 1;
        nk("Kết minh với " + x.ten + ".");
        return G.kq("Hai bên trích máu uống rượu. Rượu ngon, máu thì hơi tanh.", G.ap("danhvong+3"));
      }
      x.qh -= 10;
      return G.kq("Sứ giả về, rượu để lại.", []);
    }
    if (k === "cong") {
      const x = lb[+a];
      if (!x) return G.kq("Chuyện đã qua.", []);
      if (b === "nop") {
        (t.cong = t.cong || []).push({ ten: x.ten, n: +c });
        x.qh += 10;
        t.danh -= 5;
        nk("Chịu nộp cống cho " + x.ten + ".");
        return G.kq("Sứ giả cười, vỗ vai ngươi như vỗ vai con cháu.", [["Mỗi năm nộp " + so(+c), 0], ["Mất mặt", 0]]);
      }
      x.thu = 1;
      x.qh -= b === "duoi" ? 40 : 20;
      if (b === "duoi") {
        t.danh += 6;
        nk("Đuổi sứ giả " + x.ten + ", chặt cờ.");
        return G.kq("Lá cờ của " + x.ten + " bị chặt làm đôi, treo ngược ở cổng núi. Đệ tử reo hò. Chắc chắn sắp có chuyện.", [["Danh tiếng lên", 1], ["Có kẻ thù", 0]]);
      }
      nk("Từ chối nộp cống cho " + x.ten + ".");
      return G.kq("Sứ giả đứng dậy, không chào.", [["Có kẻ thù", 0]]);
    }
    if (k === "danh") {
      const x = lb[+a];
      if (!x) return G.kq("Chuyện đã qua.", []);
      G.luot(undefined, { im: 1 });
      if (b === "nop") {
        const m = Math.round(t.kho * 0.4);
        t.kho -= m;
        t.danh -= 8;
        x.qh += 15;
        x.thu = 0;
        nk("Nộp tiền cho " + x.ten + " lui quân.");
        return G.kq("Họ nhận tiền, rút đi, vừa đi vừa hát.", [["Mất " + so(m), 0], ["Mất mặt", 0]]);
      }
      const p = b === "tay" ? M.coTay(x) : M.coThu(x);
      if (gmLuon() || may(p)) {
        x.luc = Math.max(0, x.luc - ri(25, 40));
        x.thu = 0;
        t.danh += 10;
        const lay = Math.round((120 + x.luc * 4) * gia());
        t.kho += lay;
        ds().forEach((d) => (d.trung = kep(d.trung + 5, 0, 100)));
        nk("Đánh lui " + x.ten + ".");
        if (x.luc <= 0) {
          x.mat = 1;
          t.dt += ri(10, 20);
          nk("Thôn tính " + x.ten + ".");
        }
        return G.kq(
          b === "tay"
            ? "Ngươi bước xuống bậc đá. Kẻ cầm đầu " + x.ten + " lùi ba bước trước khi kịp nhận ra mình đang lùi. Một chiêu."
            : "Hộ sơn đại trận sáng lên, đệ tử giữ từng bậc đá. Tới trưa, cờ đen đã cuốn về.",
          [["Thắng", 1], ["Thu " + so(lay) + " linh thạch", 1], ...(x.mat ? [[x.ten + " nhập vào tông ngươi", 1]] : [])],
        );
      }
      const mk = Math.round(t.kho * 0.5),
        mat = ds().filter((d) => !d.nv)[0];
      t.kho -= mk;
      t.danh -= 6;
      t.dt = Math.max(0, t.dt - Math.ceil(t.dt * 0.2));
      const cts = Object.keys(t.ct).filter((q) => t.ct[q] > 0);
      if (cts.length) t.ct[pick(cts)]--;
      const ch = [["Mất " + so(mk) + " linh thạch", 0], ["Một công trình bị đốt", 0]];
      if (mat && may(40)) {
        mat.chet = 1;
        l.de = l.de.filter((q) => q !== mat);
        (t.thu = t.thu || []).push({ ai: mat.id, ten: mat.ten, keTen: x.ten, lv: lvTa() + 1 });
        ch.push([mat.ten + " chết khi giữ núi", 0]);
      }
      nk("Thua " + x.ten + ".");
      return G.kq("Núi vỡ. Tới chiều thì họ rút, mang theo những thứ mang được.", ch);
    }
    return G.kq("Chuyện đã qua.", []);
  };
  const gmLuon = () => {
    const o = S().opt;
    return !!(o && o.god && o.god.bat && o.god.luon);
  };

  /* ---------- truyền ngôi ---------- */
  M.datKe = function (id) {
    const d = tim(id),
      t = tm();
    if (!d || !t) return null;
    t.ke = id;
    d.trung = kep(d.trung + 10, 0, 100);
    nk("Chọn " + d.ten + " làm người kế vị.");
    ds().forEach((x) => {
      if (x !== d && x.lv >= d.lv && x.trung < 60) x.trung = kep(x.trung - 8, 0, 100);
    });
    return d.ten + " là người kế vị. Mấy đứa lớn hơn không vui.";
  };
  M.truyen = function () {
    const t = tm(),
      d = t && tim(t.ke);
    if (!d || d.trung < 55 || d.lv < Math.max(0, lvTa() - 8)) return null;
    G.luot(undefined, { im: 1 });
    t.thuong = 1;
    t.chu = d.id;
    t.danh += 5;
    ghi("Truyền ngôi chưởng môn " + t.ten + " cho " + d.ten + ".");
    nk(d.ten + " lên làm chưởng môn. Ngươi lui về làm Thái Thượng trưởng lão.");
    return G.kq(
      "Lễ truyền ngôi làm trên đỉnh núi. Ngươi đặt ấn chưởng môn vào tay " +
        d.ten +
        ", tay nó run hơn tay ngươi năm xưa. Từ nay ngươi chỉ cần xuất hiện khi núi sắp sập.",
      [["Lui làm Thái Thượng trưởng lão", 1], ["Tông tự vận hành, quỹ vẫn nộp phần cho ngươi", 1]],
      { ai: ai(d) },
    );
  };
  M.lay = function () {
    const t = tm();
    if (!t || t.kho < 1) return null;
    const n = Math.floor(t.kho * (t.thuong ? 0.3 : 1));
    t.kho -= n;
    L().lt += n;
    return "Lấy " + so(n) + " linh thạch từ quỹ tông";
  };
  M.rot = function () {
    const t = tm(),
      n = Math.round(300 * gia());
    if (!t || L().lt < n) return null;
    L().lt -= n;
    t.kho += n;
    return "Rót " + so(n) + " linh thạch vào quỹ tông";
  };
  M.xay = function (k) {
    const t = tm();
    if (!t || !D.CTR[k]) return null;
    t.ct[k] = t.ct[k] || 0;
    const g = G.giaCtr(k);
    if (t.ct[k] >= 8) return null;
    if (t.kho >= g) t.kho -= g;
    else if (L().lt >= g) L().lt -= g;
    else return null;
    t.ct[k]++;
    t.danh += 1;
    nk("Xây " + D.CTR[k][0] + " lên cấp " + t.ct[k] + ".");
    return D.CTR[k][0] + " lên cấp " + t.ct[k];
  };

  /* ---------- xếp hạng ---------- */
  M.hang = function () {
    const t = tm(),
      w = T(),
      a = [{ ten: t.ten, d: M.luc(), ta: 1 }];
    G.langBang()
      .filter((x) => !x.mat)
      .forEach((x) => a.push({ ten: x.ten, d: Math.round(x.luc * 1.3 + 25) }));
    if (w && !w.bc)
      w.phe
        .filter((p) => p.k === "tong" || p.k === "mon")
        .forEach((p) => a.push({ ten: p.ten, d: Math.round(p.luc * 1.6 + 30) }));
    return a.sort((x, y) => y.d - x.d);
  };

  /* ---------- nối vào game ---------- */
  const mn0 = W.motNam;
  W.motNam = function (k) {
    const r = mn0.apply(this, arguments);
    try {
      M.nam(k || 1);
    } catch (e) {
      if (typeof process !== "undefined" && process.env && process.env.TMLOI) throw e;
    }
    return r;
  };
  const sl0 = G.sauLuot;
  G.sauLuot = function (y) {
    const r = sl0 ? sl0.apply(this, arguments) : undefined;
    const l = L();
    if (l && l.de)
      ds().forEach((d) => {
        if (d.nv && l.luot >= d.nv.han) xongNv(d);
      });
    return r;
  };
  // thay đường cũ: dạy, bồi dưỡng, sai đi giờ đi qua hệ mới
  G.moSon = M.moSon;
  G.dayDe2 = M.day;
  G.bonDe = (id) => M.bon(id);
  G.duoiDe = M.duoi;
  const thu0 = G.thuDe;
  G.thuDe = function (i) {
    const c = S().canh,
      d = c && c.ds && c.ds[i];
    const r = thu0.apply(this, arguments);
    if (d) nk("Thu " + d.ten + " làm đệ tử.");
    return r;
  };
  const lap0 = G.lapTong;
  G.lapTong = function () {
    const r = lap0.apply(this, arguments);
    if (r && L().tm) {
      L().tm.v = 0;
      M.chuan();
      L().tm.kho = Math.round(150 * gia());
    }
    return r;
  };

  /* ---------- tiếp tông cũ ở kiếp sau ---------- */
  M.datTongCu = function (t) {
    const w = S().W,
      c = w && w.tongCu,
      l = L();
    if (!c || !t || t.g !== 0 || l.tongCuDat || l.tm) return;
    if (c.kiep >= w.kiep.length) return;
    const n = t.noi.find((q) => q.k === "mon" && !q.que) || t.noi.find((q) => q.k === "gia");
    if (!n) return;
    l.tongCuDat = 1;
    n.ten = c.ten;
    n.an = 0;
    if (c.ke) {
      const p = W.taoNg({ o: n.id, chu: 1 });
      p.ten = c.ke;
      p.qh = 45;
      p.tongCu = 1;
    }
    W.tin(c.ten + " vẫn còn đứng đó" + (c.ke ? ", chưởng môn là " + c.ke : "") + ". Trên vách núi có khắc tên người lập phái: một cái tên ngươi thấy quen lạ lùng.", 1);
  };
  const tg0 = W.taoGioi;
  W.taoGioi = function (g) {
    const t = tg0.apply(this, arguments);
    try {
      M.datTongCu(t);
    } catch (e) {}
    return t;
  };

  /* ---------- giao diện ---------- */
  M.ui = function (U) {
    const { nut, nho, chips, chip, kh, gap, ava, avaDe, esc, bien } = U;
    const lb = () => G.langBang();
    M.trang = function (tab) {
      M.chuan();
      const l = L(),
        t = tm();
      tab = tab || "tq";
      const tabs = chips(
        [
          ["tq", "Tổng quan"],
          ["de", "Đệ tử " + ds().length + "/" + M.cho()],
          ["ct", "Công trình"],
          ["ng", "Ngoại giao"],
        ]
          .map((x) => chip("moTo|tong|" + x[0], x[1], tab === x[0]))
          .join(""),
      );
      let h = "";
      if (l.tong) h += '<div class="loc">' + nut("muTong|tong", esc(G.tenTong()), "", {}) + nut("muTong|phai", esc(t.ten), "", { p: 1 }) + "</div>";
      h += tabs;
      const tc = M.thu();
      if (tab === "tq") {
        const xh = M.hang(),
          vt = xh.findIndex((x) => x.ta) + 1;
        h +=
          "<p><b>" +
          esc(t.ten) +
          "</b>" +
          (t.thuong ? ", ngươi là Thái Thượng trưởng lão" : "") +
          ". Danh tiếng <b>" +
          Math.round(t.danh) +
          "</b>, đứng thứ <b>" +
          vt +
          "/" +
          xh.length +
          "</b> trong vùng. " +
          so(t.dt) +
          " đệ tử ngoại môn.</p>" +
          '<div class="thanh"><b>Quỹ tông</b><span>' +
          so(t.kho) +
          " linh thạch · mỗi năm " +
          (tc.lt - tc.chi >= 0 ? "+" : "−") +
          so(Math.abs(tc.lt - tc.chi)) +
          "</span></div>" +
          '<div class="viec">' +
          nut("tmL|moSon", "Mở sơn môn", ds().length >= M.cho() ? "Đủ chỗ rồi, xây Tàng Kinh Các để thêm" : (l.sonL || 0) > l.luot ? "Chờ " + ((l.sonL || 0) - l.luot) + " lượt" : "Chọn đệ tử thân truyền", {
            tat: ds().length >= M.cho() || (l.sonL || 0) > l.luot,
          }) +
          nut("suPhai", "Xử lý việc phái", t.svL === l.luot ? "Hôm nay xong rồi" : "Có người chờ ngươi phân xử", { tat: t.svL === l.luot }) +
          nut("tmT|lay", "Lấy linh thạch về", t.thuong ? "Được lấy ba phần mười" : "Rút hết quỹ", { tat: t.kho < 1 }) +
          nut("tmT|rot", "Rót vào quỹ", so(Math.round(300 * gia())) + " linh thạch", { tat: l.lt < 300 * gia() }) +
          "</div>" +
          (t.bao ? "<p class=\"gt\">Năm rồi các phòng nộp lên: " + t.bao.ch.map((x) => esc(x[0])).join(", ") + ".</p>" : "") +
          (t.thu && t.thu.length ? "<p class=\"gt\">Nợ máu chưa trả: " + t.thu.map((x) => esc(x.ten) + " (kẻ giết: " + esc(x.keTen) + ")").join(", ") + ".</p>" : "") +
          gap(
            "tmnk",
            "Sổ tông môn",
            (t.nk || []).slice(0, 12).map((x) => "<p class=\"gt\">" + so(x[0]) + " tuổi: " + esc(x[1]) + "</p>").join("") || "<p>Chưa có gì.</p>",
          ) +
          gap(
            "tmxh",
            "Xếp hạng trong vùng",
            '<div class="ds">' + xh.slice(0, 8).map((x, i) => kh((i + 1) + ". " + (x.ta ? "<b>" + esc(x.ten) + "</b>" : esc(x.ten)), "Thế lực " + x.d, "")).join("") + "</div>",
          );
        const k = t.ke && tim(t.ke);
        if (!t.thuong)
          h +=
            "<h3>Kế vị</h3><p>" +
            (k ? esc(k.ten) + ", " + canh(k.lv) + ", trung thành " + k.trung + "." : "Chưa chọn. Mở hồ sơ một đệ tử để chọn.") +
            "</p>" +
            (k
              ? nut("tmL|truyen", "Truyền ngôi", k.trung < 55 ? "Nó chưa đủ trung thành" : k.lv < lvTa() - 8 ? "Nó còn quá yếu" : "Lui về làm Thái Thượng trưởng lão", {
                  tat: k.trung < 55 || k.lv < lvTa() - 8,
                })
              : "");
      } else if (tab === "de") {
        h +=
          '<div class="ds">' +
          ds()
            .map((d) =>
              nut(
                "moTo|de|" + d.id,
                avaDe(d) +
                  "<span>" +
                  esc(d.ten) +
                  (t.ke === d.id ? " · kế vị" : "") +
                  "<small>" +
                  (d.tuoi < 12 ? "Còn nhỏ" : canh(d.lv)) +
                  " · " +
                  (d.nv ? "đang đi: " + esc(d.nv.ten.toLowerCase()) : d.thuong ? "đang dưỡng thương" : VIEC[d.viec || "tu"][0].toLowerCase()) +
                  "</small></span><aside>" +
                  (d.trung < 25 ? "Bất mãn" : d.trung < 50 ? "Lơ là" : d.trung < 80 ? "Trung thành" : "Tận tâm") +
                  "</aside>",
                "",
                { cl: "ng" },
              ),
            )
            .join("") +
          "</div>" +
          (ds().length ? "" : "<p>Chưa có đệ tử thân truyền. Mở sơn môn để chọn.</p>");
        const nvs = t.nvds || [];
        h +=
          "<h3>Bảng việc</h3>" +
          (nvs.length
            ? '<div class="ds">' + nvs.map((m) => kh(esc(m.ten), "Nguy hiểm như " + canh(m.lv) + " · " + m.n + " lượt", "")).join("") + "</div><p class=\"gt\">Mở hồ sơ đệ tử để sai đi.</p>"
            : "<p>Chưa có việc.</p>");
      } else if (tab === "ct") {
        h +=
          '<div class="ds">' +
          Object.keys(D.CTR)
            .map((k) => {
              const c = t.ct[k] || 0,
                g = G.giaCtr(k);
              return kh(
                D.CTR[k][0] + " cấp " + c,
                CT[k] || D.CTR[k][1],
                nho("tmT|xay|" + k, c >= 8 ? "Tối đa" : so(g), { tat: c >= 8 || (t.kho < g && l.lt < g) }),
              );
            })
            .join("") +
          "</div><p class=\"gt\">Tiền xây lấy từ quỹ tông trước, thiếu thì lấy của ngươi.</p>";
      } else {
        h +=
          '<div class="ds">' +
          lb()
            .map(
              (x, i) =>
                '<div class="kh lb">' +
                ava(x.anh, bien(x.ten)) +
                "<span>" +
                esc(x.ten) +
                "<small>" +
                (x.mat
                  ? "Đã nhập vào phái ngươi"
                  : (x.minh ? "Đồng minh" : x.thu ? "Thù địch" : "Giao hảo " + x.qh) + " · thế lực " + Math.round(x.luc * 1.3 + 25)) +
                ((t.cong || []).some((c) => c.ten === x.ten) ? " · đang nhận cống của ngươi" : "") +
                "</small></span>" +
                (x.mat
                  ? ""
                  : '<div class="hang">' +
                    (x.minh ? "" : nho("tangLe|" + i, "Tặng lễ " + so(G.giaLe()), { tat: l.lt < G.giaLe() }) + nho("ketMinh|" + i, "Kết minh", { tat: x.qh < 70 })) +
                    ((t.cong || []).some((c) => c.ten === x.ten) ? nho("tmT|bocong|" + i, "Thôi nộp cống") : "") +
                    nho("danhLang|" + i, t.dt < 10 ? "Đánh, cần 10 đệ tử" : (x.minh ? "Phản minh, đánh " : "Đánh, ") + "cơ hội " + G.coLang(i) + "%", { tat: t.dt < 10 }) +
                    "</div>") +
                "</div>",
            )
            .join("") +
          "</div>";
      }
      return ["Tông môn", h];
    };
    M.trangDe = function (id) {
      M.chuan();
      const l = L(),
        d = tim(id),
        t = tm();
      if (!d) return ["Đồ đệ", "<p>Không còn ở đây nữa.</p>"];
      const ti = TINH()[d.tinh] || ["Hiền lành", ""],
        vc = d.vc && tim(d.vc),
        thu = d.thu && tim(d.thu);
      let h =
        '<div class="dau">' +
        avaDe(d, "to2") +
        "<div><b>" +
        (d.tuoi < 12 ? "Còn nhỏ" : canh(d.lv)) +
        ", " +
        so(d.tuoi) +
        " tuổi</b><p>" +
        D.LC[d.lc].ten +
        ". " +
        ti[0] +
        ": " +
        ti[1].toLowerCase() +
        "." +
        (d.toc && V && V.TOC[d.toc] ? " Người " + V.TOC[d.toc].ten + "." : "") +
        (vc ? " Đạo lữ: " + esc(vc.ten) + "." : "") +
        (thu ? " Ghét " + esc(thu.ten) + "." : "") +
        (d.thuong ? " Đang dưỡng thương." : "") +
        "</p></div></div>" +
        '<div class="thanh"><b>Trung thành</b><u class="r"><i style="transform:scaleX(' +
        d.trung / 100 +
        ')"></i></u><span>' +
        d.trung +
        "/100</span></div>";
      if (d.nv) h += "<p>Đang đi: " + esc(d.nv.ten.toLowerCase()) + ", còn " + Math.max(1, d.nv.han - l.luot) + " lượt.</p>";
      if (t && !d.nv && d.tuoi >= 12) {
        h +=
          "<h3>Giao việc</h3>" +
          chips(
            Object.keys(VIEC)
              .map((k) => chip("tmT|viec|" + id + "|" + k, VIEC[k][0], (d.viec || "tu") === k, !!(VIEC[k][2] && !t.ct[VIEC[k][2]])))
              .join(""),
          ) +
          '<p class="gt">' +
          VIEC[d.viec || "tu"][1] +
          ".</p>";
        const nvs = t.nvds || [];
        if (nvs.length && !d.thuong)
          h +=
            "<h3>Sai đi làm việc</h3><div class=\"ds\">" +
            nvs.map((m, i) => kh(esc(m.ten), "Cơ hội " + M.coNv(d, m) + "% · " + m.n + " lượt", nho("tmT|phai|" + id + "|" + i, "Sai đi"))).join("") +
            "</div>";
      }
      h +=
        '<div class="viec">' +
        nut("dayDe2|" + id, "Tự tay dạy", d.lv >= lvTa() - 1 ? "Đã sát ngươi" : "Lên một tiểu cảnh giới", { tat: !!d.nv || d.lv >= lvTa() - 1 || d.tuoi < 6 }) +
        nut("tamSuDe|" + id, "Tâm sự", "Trung thành thêm", { tat: !!d.nv }) +
        nut("tmT|bon|" + id, "Bồi dưỡng", so(M.giaBon(d)) + " linh thạch", { tat: d.lv >= lvTa() - 1 }) +
        (t && !t.thuong && t.ke !== id ? nut("tmT|ke|" + id, "Chọn làm người kế vị", "Đứa lớn hơn sẽ ghen") : "") +
        nut("tmL|duoi|" + id, "Trục xuất", "Đệ tử khác chột dạ", { cl: "nut nhat" }) +
        nut("moTo|tong|de", "Quay lại") +
        "</div>";
      return [d.ten, h];
    };
    M.tren = function (a, b, c) {
      if (a === "lay") return M.lay();
      if (a === "rot") return M.rot() || "Không đủ linh thạch";
      if (a === "xay") return M.xay(b) || "Không đủ linh thạch";
      if (a === "viec") return M.giaoViec(b, c);
      if (a === "phai") return M.phai(b, c) || "Chưa sai được";
      if (a === "bon") return M.bon(b) || "Không đủ linh thạch";
      if (a === "ke") return M.datKe(b);
      if (a === "bocong") {
        const x = G.langBang()[+b],
          t = tm();
        if (!x || !t) return null;
        t.cong = (t.cong || []).filter((c) => c.ten !== x.ten);
        x.thu = 1;
        x.qh -= 25;
        nk("Thôi nộp cống cho " + x.ten + ".");
        return "Thôi nộp cống. " + x.ten + " sẽ không để yên.";
      }
      return null;
    };
    M.lam = function (a, b) {
      if (a === "moSon") return M.moSon();
      if (a === "truyen") return M.truyen();
      if (a === "duoi") return M.duoi(b);
      return null;
    };
    U.HD.tmT = U.tren((...a) => M.tren(...a));
    U.HD.tmL = U.lam((...a) => M.lam(...a));
    const de0 = U.TO.de;
    U.TO.de = (id) => (tim(id) && (tm() || (L().dev || 0) >= 2) ? M.trangDe(id) : de0(id));
  };
  (root.TKMOD = root.TKMOD || []).push((U) => M.ui(U));

  root.TKTM = M;
  if (typeof module !== "undefined") module.exports = M;
})(typeof window !== "undefined" ? window : globalThis);
