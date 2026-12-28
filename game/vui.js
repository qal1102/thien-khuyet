/* Thiên Khuyết: những thứ làm đời tu bớt cô đơn và bớt nhàm. Linh sủng lớn lên cùng ngươi, Thiên Hạ Đại Hội mười năm một lần, đấu giá hội có kẻ tranh và có kẻ nhớ thù. */
(function (root) {
  const D = root.TKD || require("./data.js"),
    G = root.TKG || require("./engine.js"),
    W = root.TKW || require("./gioi.js");
  const Q = root.TKNQ || require("./nhanqua.js"),
    V = root.TKVL || null;
  const U0 = {};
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
    lua = (t, m, a) => [t, m, "vuiChon", a];
  const cn = (c) => hang(Object.assign({ k: "chon", bg: "tanglam" }, c));

  /* ---------- linh sủng ---------- */
  const SUNG = {
    lang: ["atk", "Trung thành, cắn trước hỏi sau"],
    ho: ["atk", "Kiêu, chỉ nghe người mạnh hơn nó"],
    xa: ["hp", "Lạnh, nhưng hay quấn quanh cổ tay chủ"],
    nhen: ["atk", "Giăng tơ quanh giường chủ mỗi đêm"],
    giao: ["hp", "Mê nước, mê sấm, mê đồ ăn"],
    cay: ["hp", "Chậm, hiền, tới đâu đất tới đó xanh"],
    hoyeu: ["atk", "Láu cá, hay trộm đồ người khác mang về"],
    diep: ["hp", "Hát rất hay, khóc ra ngọc"],
    linh: ["atk", "Kiếm linh, ngủ trong vỏ kiếm của chủ"],
  };
  const BAC = ["Ấu niên", "Thành niên", "Yêu vương", "Hoá hình"];
  const ls = () => (L().ls = L().ls || []);
  const timLs = (id) => ls().find((x) => x.id === id);
  const tenLoai = (k) => (D.QUAI && D.QUAI[k] ? D.QUAI[k][0] : "Linh thú");
  U0.hieu = (x) => Math.round((3 + x.bac * 3) * (0.6 + x.than / 250));
  function apSung() {
    const l = L(),
      cu = l.lsAp || { atk: 0, hp: 0 },
      x = l.lsChon && timLs(l.lsChon),
      moi = { atk: 0, hp: 0 };
    if (x && !x.chet) moi[SUNG[x.loai] ? SUNG[x.loai][0] : "atk"] = U0.hieu(x);
    for (const k of ["atk", "hp"]) l.vv[k] = (l.vv[k] || 0) - (cu[k] || 0) + moi[k];
    l.lsAp = moi;
  }
  U0.apSung = apSung;
  U0.thu = function (loai, lv) {
    const l = L();
    if (ls().filter((x) => !x.chet).length >= 3) return null;
    const x = {
      id: "s" + (l.demLs = (l.demLs || 0) + 1),
      loai,
      ten: pick(["Tiểu Bạch", "Mực", "Đậu", "Xích Diễm", "Tuyết Cầu", "Hắc Phong", "A Bảo", "Vân Đoá", "Lôi Lôi", "Hổ Phách"]),
      lv: kep(lv, 0, 79),
      bac: 0,
      than: 40,
      tuoi: 0,
    };
    ls().push(x);
    if (!l.lsChon) l.lsChon = x.id;
    apSung();
    G.ghi("Thu nhận một con " + tenLoai(loai) + " làm linh sủng.");
    return x;
  };
  U0.chon = (id) => {
    const x = timLs(id);
    if (!x || x.chet) return null;
    L().lsChon = id;
    apSung();
    return x.ten + " theo bên ngươi";
  };
  U0.choAn = function (id) {
    const l = L(),
      x = timLs(id);
    if (!x || x.chet || l.lsAnL === l.luot + ":" + id) return null;
    const ve = V && V.SINH[x.loai] && V.SINH[x.loai].ve;
    const co = ve && (l.nl[ve] || 0) > 0 ? ve : ["sam", "thao", "lien"].find((k) => (l.nl[k] || 0) > 0);
    if (!co) return "Trong túi không có gì cho nó ăn";
    l.nl[co]--;
    l.lsAnL = l.luot + ":" + id;
    x.than = Math.min(100, x.than + (co === ve ? 12 : 6));
    if (co === ve && x.lv < lvTa() && x.lv % 4 !== 3) x.lv++;
    apSung();
    return x.ten + (co === ve ? " ăn ngấu nghiến, lớn thêm một chút" : " ăn, vẫy đuôi");
  };
  U0.tha = function (id) {
    const l = L(),
      x = timLs(id);
    if (!x) return null;
    l.ls = ls().filter((q) => q !== x);
    if (l.lsChon === id) l.lsChon = (ls().find((q) => !q.chet) || {}).id || null;
    apSung();
    const w = T();
    if (w && w.sinh && w.sinh[x.loai] !== undefined) w.sinh[x.loai] += 6;
    return x.ten + " ngoái lại ba lần rồi chạy vào rừng";
  };
  function namSung(k) {
    const l = L(),
      nam = Math.min(3, k || 1);
    ls().forEach((x) => {
      if (x.chet) return;
      x.tuoi = (x.tuoi || 0) + k;
      const r = Math.floor(x.lv / 4),
        th = D.THO[kep(r, 0, 19)] * 0.8;
      if (x.tuoi > th) {
        x.chet = 1;
        if (l.lsChon === x.id) l.lsChon = null;
        apSung();
        hang({ k: "kq", bg: "muagat", txt: x.ten + " nằm gối đầu lên chân ngươi, thở chậm dần. Nó đã theo ngươi " + Math.round(x.tuoi) + " năm.", ch: [[x.ten + " đã đi", 0]] });
        return;
      }
      x.than = kep(x.than + (l.lsChon === x.id ? 1 : -1) * nam, 0, 100);
      const tr = x.lv;
      if (x.lv % 4 < 3) {
        if (rnd() < (nam * (0.8 + x.than / 120)) / (th * 0.12)) x.lv = Math.min(lvTa(), x.lv + 1);
      } else if (x.lv < lvTa() - 1 && rnd() < nam * 0.12 * (x.than / 100)) x.lv++;
      if (Math.floor(x.lv / 4) > Math.floor(tr / 4) && x.bac < 3) {
        x.bac++;
        apSung();
        hang({
          k: "kq",
          bg: "tanglam",
          txt:
            x.bac === 3
              ? "Sáng nay có một đứa trẻ lạ ngồi trước cửa động phủ, mắt màu hổ phách, gọi ngươi là chủ nhân bằng một giọng rất quen. " + x.ten + " đã hoá hình."
              : x.ten + " gầm một tiếng, lông bừng lên ánh sáng. Lúc tắt đi, nó đã lớn gấp đôi.",
          ch: [[x.ten + ": " + BAC[x.bac], 1]],
        });
      }
    });
  }

  /* ---------- sự kiện thêm vào kho nhân quả ---------- */
  const SK = Q.SK,
    MOI = Q.MOI;
  SK.ls = {
    dk: () => ls().filter((x) => !x.chet).length < 3 && !((Q.nq().da.ls || -99) > Q.nq().nam - 4) && T() && !T().bc,
    w: () => 1.6,
    mo() {
      Q.nq().da.ls = Q.nq().nam;
      const w = T(),
        ds = Object.keys(SUNG).filter((k) => !w.sinh || (w.sinh[k] || 0) > 15),
        k = pick(ds.length ? ds : Object.keys(SUNG));
      cn({
        txt: "Bên vệ đường có một con " + tenLoai(k).toLowerCase() + " non, chân kẹp trong bẫy thú, nhe răng với ngươi dù đang run. Mẹ nó chắc đã chết trong bầy thợ săn hôm qua.",
        lua: [
          lua("Gỡ bẫy, mang về nuôi", "Có linh sủng. " + SUNG[k][1], ["ls", k, "nuoi"]),
          lua("Gỡ bẫy, thả đi", "Làm việc thiện", ["ls", k, "tha"]),
          lua("Lấy da bán", "Được ít linh thạch", ["ls", k, "ban"]),
        ],
      });
      return true;
    },
  };
  /* Thiên Hạ Đại Hội: mười năm một lần, báo trước một năm */
  const DH = 10;
  U0.dhCon = () => {
    const n = Q.nq();
    if (n.dh === undefined) n.dh = Math.ceil((n.nam + 3) / DH) * DH;
    return n.dh - n.nam;
  };
  const vongDH = (o) => {
    const t = T();
    return t
      ? t.ng
          .filter((p) => !p.chet && !p.q && !p.dn && !(o || []).includes(p.id) && p.lv >= lvTa() - 4 && p.lv <= lvTa() + 5)
          .sort((a, b) => b.lv - a.lv)
          .slice(0, 8)
      : [];
  };
  MOI.dh = function () {
    /* ai cảnh giới nào đấu bảng ấy: thiếu người thì thiên hạ có thêm vài gương mặt mới */
    for (let i = vongDH().length; i < 5; i++) Q.nguoiMoi({ phe: pick(Q.pheLon()) || null, gt: pick(["m", "f"]), lv: lvTa() + ri(-2, 4) });
    const ds = vongDH();
    if (ds.length < 3) return false;
    const di = [ds[ri(5, Math.min(7, ds.length - 1))] || ds[ds.length - 1], ds[ri(2, 4)] || ds[1], ds[ri(0, 1)]];
    const n = Q.nq();
    n.dhDi = di.map((p) => p.id);
    cn({
      bg: "vankiem",
      txt: "Thiên Hạ Đại Hội khai mạc, bảng " + D.R[L().r] + ". Lôi đài dựng giữa hồ, tám phương kéo về. Người được kỳ vọng nhất năm nay là " + di[2].ten + ", " + canh(di[2].lv) + ".",
      lua: [lua("Ghi tên lên đài", "Ba vòng, thắng cả ba là khôi thủ", ["dh", "", "vao", 0]), lua("Đứng dưới xem", "Biết thêm ai mạnh tới đâu", ["dh", "", "xem", 0])],
    });
    return true;
  };
  /* đấu giá hội */
  const HANG = [
    ["Phá Cảnh Đan", "dan:phacanh", 520],
    ["Một kiện pháp bảo thượng phẩm", "do:r1", 600],
    ["Bí tịch không ai đọc hiểu", "sach:r", 420],
    ["Bổ Thiên Đan", "dan:bothien", 480],
    ["Tẩy Tuỷ Đan", "dan:taytuy", 700],
  ];
  SK.daugia = {
    dk: () => T() && !T().bc && !T().cuc.some((c) => c.k === "daugia") && !((Q.nq().da.daugia || -99) > Q.nq().nam - 3) && Q.pheLon().length,
    w: () => 1.4,
    mo() {
      Q.nq().da.daugia = Q.nq().nam;
      const h = pick(HANG),
        g = Math.round(h[2] * gia() * (0.8 + rnd() * 0.4)),
        p = Q.nguoiMoi({ phe: pick(Q.pheLon()), gt: pick(["m", "f"]), lv: lvTa() + ri(-1, 2), tam: "ngao" });
      if (!p) return false;
      cn({
        bg: "nhacu",
        txt: "Một phiên đấu giá kín trong thành, chỉ mời người có tiếng. Món cuối cùng: " + h[0] + ". Giá đang ở " + so(g) + " linh thạch. " + p.ten + " ở phòng đối diện nâng giá lần nữa, rồi nhìn sang phòng ngươi, mỉm cười.",
        lua: [
          lua("Trả " + so(Math.round(g * 1.2)), "Nhiều khả năng mua được", ["dg", p.id, "tra", Math.round(g * 1.2), h[1]]),
          lua("Đè giá, trả " + so(g * 2), "Chắc chắn mua được, " + p.ten + " mất mặt", ["dg", p.id, "de", g * 2, h[1]]),
          lua("Đẩy giá rồi buông", "Để " + p.ten + " trả đắt", ["dg", p.id, "day", g, h[1]]),
          lua("Thôi", "Không phải món của ngươi", ["dg", p.id, "thoi", g, h[1]]),
        ],
      });
      return true;
    },
  };
  MOI.cuop = function (m) {
    const p = W.ngId(m.ai);
    if (!p || p.chet) return false;
    cn({
      bg: "muagat",
      txt: "Ra khỏi thành ba dặm, " + p.ten + " đứng chặn giữa đường, sau lưng có người. \"Món đồ hôm trước. Đưa đây, coi như chưa có gì.\"",
      lua: [lua("Đánh", "Cơ hội " + Q.coDanh(p.lv + 1) + "%", ["cuop", p.id, "danh"]), lua("Ném cho nó", "Mất món đồ, giữ được mạng", ["cuop", p.id, "dua"])],
    });
    return true;
  };

  G.vuiChon = function (k, id, c, x, y) {
    const l = L(),
      n = Q.nq(),
      kq = G.kq;
    if (k === "ls") {
      if (c === "nuoi") {
        const s = U0.thu(id, Math.max(0, lvTa() - ri(4, 8)));
        if (!s) return kq("Ngươi đã nuôi đủ ba con rồi. Gỡ bẫy xong, nó chạy mất.", []);
        Q.tc("thien", 3);
        return kq("Ngươi băng chân cho nó, ủ nó trong vạt áo. Nó cắn ngươi một cái, rồi ngủ thiếp đi. Ngươi đặt tên nó là " + s.ten + ".", [["Linh sủng: " + s.ten, 1], [SUNG[id][1], 1]], { bg: "tanglam" });
      }
      if (c === "tha") {
        Q.tc("thien", 4);
        W.nghiep && W.nghiep("nhan", "");
        return kq("Nó khập khiễng chạy vào rừng, tới bìa rừng thì quay lại nhìn ngươi một lần.", [["Nhân hậu", 1]], { bg: "tanglam" });
      }
      Q.tc("thien", -5);
      return kq("Da nó còn non, bán không được bao nhiêu.", G.ap("lt+" + Math.round(60 * gia())), { bg: "tanglam" });
    }
    if (k === "dh") {
      const ds = (n.dhDi || []).map((q) => W.ngId(q)),
        v = +x,
        p = ds[v];
      if (c === "xem") {
        const w = ds[2];
        if (w) {
          w.lv = Math.min(79, w.lv + 1);
          W.tin(w.ten + " đoạt khôi thủ Thiên Hạ Đại Hội.", 1);
        }
        n.dh = (n.dh || n.nam) + DH;
        return kq("Ngươi đứng dưới đài xem trọn ba ngày. " + (w ? w.ten + " đoạt khôi thủ. " : "") + "Có mấy chiêu ngươi về nhà tập lại.", G.ap("xp+25"), { bg: "vankiem" });
      }
      if (!p || p.chet) {
        n.dh = (n.dh || n.nam) + DH;
        return kq("Đối thủ không tới. Đại hội kết thúc trong im lặng.", []);
      }
      if (c === "vao" || c === "tiep") {
        G.luot(undefined, { im: 1 });
        const _w = Q.dau ? Q.dau(p.lv, p, "vuiChon", [k, id, c, x, y]) : may(Q.coDanh(p.lv)); if (_w === null) return S().canh; if (_w) {
          W.themQh(p, -10);
          if (v >= 2) {
            n.dh = (n.dh || n.nam) + DH;
            l.danhvong += 20;
            Q.tc("ngao", 4);
            Q.tieng(l.ten + " đoạt khôi thủ Thiên Hạ Đại Hội.");
            G.ghi("Khôi thủ Thiên Hạ Đại Hội.");
            if (may(50) && !n.dhHen && !n.moi.some((m) => m.k === "hen3")) { n.dhHen = 1; Q.gieo("hen3", 3, { ai: p.id, vi: "dh" }); }
            return kq("Vòng cuối. " + p.ten + " ngã khỏi đài. Cả hồ nước dậy sóng theo tiếng reo. Tấm bảng khôi thủ năm nay khắc tên ngươi.", [["Khôi thủ Thiên Hạ Đại Hội", 1], ["Danh vọng +20", 1], ...G.ap("do:r1 dan:phacanh lt+" + Math.round(500 * gia()))], { bg: "vankiem" });
          }
          const q = ds[v + 1];
          hang({
            k: "chon",
            bg: "vankiem",
            txt: "Thắng vòng " + (v + 1) + ". Vòng sau gặp " + (q ? q.ten + ", " + canh(q.lv) : "người chưa rõ") + ".",
            lua: [lua("Đánh tiếp", "Cơ hội " + (q ? Q.coDanh(q.lv) : 50) + "%", ["dh", "", "tiep", v + 1]), lua("Dừng ở đây", "Giữ sức, vẫn có thưởng", ["dh", "", "dung", v + 1])],
          });
          return kq(p.ten + " chắp tay nhận thua.", G.ap("lt+" + Math.round((120 + v * 100) * gia()) + " danhvong+" + (3 + v * 2)), { bg: "vankiem" });
        }
        n.dh = (n.dh || n.nam) + DH;
        l.mau = Math.min(l.mau, 0.4);
        if (v === 0) Q.tc("ngao", -2);
        return kq("Ngươi thua ở vòng " + (v + 1) + " trước " + p.ten + ". Dưới đài có người huýt sáo.", [["Dừng ở vòng " + (v + 1), 0]], { bg: "vankiem" });
      }
      n.dh = (n.dh || n.nam) + DH;
      return kq("Ngươi xuống đài. Hạng " + (v + 1) + " của Thiên Hạ Đại Hội cũng đủ để người ta nhớ mặt.", G.ap("danhvong+5"), { bg: "vankiem" });
    }
    if (k === "dg") {
      const p = W.ngId(id),
        g = +x;
      if (c === "thoi") return kq("Búa gõ ba tiếng. " + (p ? p.ten : "Người kia") + " mua được, nâng chén về phía phòng ngươi.", []);
      if (c === "day") {
        Q.tc("tin", -3);
        if (p) W.themQh(p, -8);
        return kq("Ngươi nâng giá ba lần rồi buông đúng lúc. " + (p ? p.ten : "Người kia") + " trả gấp đôi giá trị, mặt xanh như tàu lá.", [["Kẻ kia trả đắt", 1]]);
      }
      if (l.lt < g) return null;
      if (c === "tra" && may(35)) return kq((p ? p.ten : "Người kia") + " lại nâng giá, cao hơn hẳn. Ngươi buông tay.", [["Không mua được", 0]]);
      l.lt -= g;
      if (c === "de" && p) {
        W.themQh(p, -30);
        Q.tc("ngao", 4);
        if (may(60)) Q.gieo("cuop", ri(0, 1) + 0.3, { ai: p.id });
      }
      return kq("Búa gõ ba tiếng. Món đồ là của ngươi.", [["Mất " + so(g) + " linh thạch", 0], ...G.ap(y)], { bg: "nhacu" });
    }
    if (k === "cuop") {
      const p = W.ngId(id);
      if (c === "dua") {
        l.lt = Math.max(0, l.lt - Math.round(200 * gia()));
        return kq("Ngươi ném túi đồ xuống đất. " + (p ? p.ten : "Hắn") + " nhặt lên, cười rồi đi.", [["Mất của", 0]]);
      }
      G.luot(undefined, { im: 1 });
      const _w = p && (Q.dau ? Q.dau(p.lv + 1, p, "vuiChon", [k, id, c, x, y]) : may(Q.coDanh(p.lv + 1))); if (_w === null) return S().canh; if (_w) {
        if (may(40)) W.chetNg(p, "chết khi chặn đường cướp", 1);
        l.danhvong += 4;
        return kq("Kẻ chặn đường nằm lại giữa đường. Ngươi phủi bụi, đi tiếp.", G.ap("lt+" + Math.round(180 * gia())));
      }
      l.mau = Math.min(l.mau, 0.35);
      l.lt = Math.max(0, l.lt - Math.round(250 * gia()));
      return kq("Chúng đông quá. Ngươi chạy thoát, túi trống rỗng.", [["Bị thương, mất của", 0]]);
    }
    return kq("Chuyện đã qua.", []);
  };

  /* nhịp hằng năm */
  const mn0 = W.motNam;
  W.motNam = function (k) {
    const r = mn0.apply(this, arguments);
    try {
      const l = L(),
        t = T();
      if (l && t && !t.bc) {
        namSung(k || 1);
        const n = Q.nq(),
          con = U0.dhCon();
        /* cảnh giới cao, một lượt trôi mấy chục năm: hội vẫn mở đều, nhưng chỉ đáng gọi ngươi tới sau vài chục lượt */
        if (con <= 0 && !n.moi.some((m) => m.k === "dh") && l.luot - (n.dhL === undefined ? -99 : n.dhL) >= 26) {
          n.dhL = l.luot;
          Q.gieo("dh", 0);
        }
        else if (con > 0 && con <= 1 && n.dhBao !== n.dh) {
          n.dhBao = n.dh;
          W.tin("Còn một năm nữa tới Thiên Hạ Đại Hội. Các tông bắt đầu đóng cửa luyện người.", 1);
        }
      }
    } catch (e) {
      if (typeof process !== "undefined" && process.env && process.env.TMLOI) throw e;
    }
    return r;
  };

  /* ---------- giao diện ---------- */
  U0.ui = function (U) {
    const { nut, nho, esc, ava, bien, kh } = U;
    U.TO.linhsung = function () {
      const l = L(),
        ds = ls().filter((x) => !x.chet),
        mat = ls().filter((x) => x.chet);
      const h = ds.length
        ? '<div class="ds">' +
          ds
            .map(
              (x) =>
                '<div class="kh lb">' +
                ava(D.QUAI && D.QUAI[x.loai] ? D.QUAI[x.loai][1] : "q_lang", bien(x.id)) +
                "<span>" +
                esc(x.ten) +
                (l.lsChon === x.id ? " · đang theo" : "") +
                "<small>" +
                BAC[x.bac] +
                " " +
                tenLoai(x.loai) +
                ", " +
                canh(x.lv) +
                " · thân " +
                x.than +
                "/100 · " +
                (SUNG[x.loai] && SUNG[x.loai][0] === "hp" ? "khí huyết" : "công kích") +
                " +" +
                U0.hieu(x) +
                "%</small></span>" +
                '<div class="hang">' +
                (l.lsChon === x.id ? "" : nho("vuiT|chon|" + x.id, "Cho theo")) +
                nho("vuiT|an|" + x.id, "Cho ăn") +
                nho("vuiT|tha|" + x.id, "Thả về rừng") +
                "</div></div>",
            )
            .join("") +
          "</div><p class=\"gt\">Cho ăn đúng thứ nó thích (phần săn được của loài nó) thì lớn nhanh. Linh sủng đi theo thì thân hơn và cộng sức cho ngươi.</p>"
        : "<p>Chưa có linh sủng. Đi đường gặp thú non bị thương, có khi nó sẽ theo ngươi.</p>";
      const con = U0.dhCon();
      return [
        "Linh sủng",
        (l.thu && D.THU && D.THU[l.thu.id] ? '<p class="gt">Linh thú bản mệnh: <b>' + esc(D.THU[l.thu.id][0]) + "</b>, cấp " + l.thu.cap + ". Nó luôn theo ngươi, không tính vào ba chỗ linh sủng.</p>" : "") +
        h +
          (mat.length ? '<p class="gt">Đã đi: ' + mat.map((x) => esc(x.ten)).join(", ") + ".</p>" : "") +
          "<h3>Thiên Hạ Đại Hội</h3><p>" +
          (con <= 0 ? (Q.nq().moi.some((m) => m.k === "dh") ? "Đang diễn ra." : "Kỳ này không ai gửi thiếp mời ngươi. Chờ kỳ sau.") : "Còn " + Math.ceil(con) + " năm nữa.") +
          "</p>",
      ];
    };
    U.HD.vuiT = U.tren((a, b) => (a === "chon" ? U0.chon(b) : a === "an" ? U0.choAn(b) : a === "tha" ? U0.tha(b) : null));
  };
  (root.TKMOD = root.TKMOD || []).push((U) => U0.ui(U));

  root.TKVUI = U0;
  if (typeof module !== "undefined") module.exports = U0;
})(typeof window !== "undefined" ? window : globalThis);
