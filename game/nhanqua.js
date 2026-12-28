/* Thiên Khuyết: nhân quả. Không còn cốt truyện cố định. Mỗi lựa chọn nặn nên tính cách và tiếng tăm, gieo những hạt mầm nảy lên vài năm sau; người đời đối xử với ngươi theo những gì ngươi đã làm. Có cả những khúc cẩu huyết quen thuộc của truyện tu tiên và con đường Hợp Hoan đầy cám dỗ. */
(function (root) {
  const D = root.TKD || require("./data.js"),
    G = root.TKG || require("./engine.js"),
    W = root.TKW || require("./gioi.js");
  const Q = {};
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
    hang = (c) => S().hang.push(c);
  G.boTruyen = 1;

  /* ---------- tính cách: năm trục ---------- */
  const TRUC = (Q.TRUC = {
    thien: ["Tàn nhẫn", "Nhân hậu"],
    liem: ["Tham lam", "Thanh liêm"],
    tin: ["Xảo trá", "Trọng chữ tín"],
    ngao: ["Khiêm nhường", "Ngạo nghễ"],
    tinh: ["Lạnh lùng", "Đa tình"],
  });
  const nq = (Q.nq = () => {
    const l = L();
    if (!l.nq) l.nq = { tc: { thien: 0, liem: 0, tin: 0, ngao: 0, tinh: 0 }, moi: [], da: {}, tieng: [], nam: 0 };
    if (!l.nq.cd) l.nq.cd = { sac: l.nq.hh || 0, tai: 0, quyen: 0, thu: 0, bac: 0, danh: 0 };
    if (!l.nq.ny) l.nq.ny = [];
    return l.nq;
  });
  const tc = (k, v) => {
    const o = nq().tc;
    o[k] = kep((o[k] || 0) + v, -100, 100);
  };
  Q.tc = tc;
  const tieng = (s) => {
    const n = nq();
    n.tieng.unshift([Math.floor(L().tuoi), s, G.namTg()]);
    n.tieng.length = Math.min(16, n.tieng.length);
  };
  Q.tieng = tieng;
  const gieo = (k, sau, o) => {
    const n = nq();
    n.moi.push(Object.assign({ k, den: n.nam + sau, g: [G.namTg ? G.namTg() : 0, ((W.noiDay && T() && W.noiDay()) || {}).ten || ""] }, o || {}));
    if (n.moi.length > 12) n.moi.shift();
  };
  Q.gieo = gieo;
  const viSao = (m) => {
    const o = m.g && m.g[1] ? " ở " + m.g[1] : "", x = { traon: m.ten && "ngươi tha mạng cho " + m.ten + o, baothu: m.ten && !/^kẻ |^sát thủ|Tông$|^chủ /.test(m.ten) && (m.vo ? "ngươi tha mạng cho " + m.ten : "ngươi gây thù với " + m.ten + o), tindon: m.ten && "ngươi lấy phần hơn của " + m.ten, hen3: "ngươi nhận lời hẹn ba năm", tobao: "ngươi đánh thiếu chủ nhà người ta" + o, hoihan: "ngươi bị người ta xem thường" + o }[m.k];
    return x && m.g ? "Vì năm " + m.g[0] + " " + x : "";
  };
  const nhan = (k) => {
    const v = nq().tc[k] || 0;
    return Math.abs(v) < 18 ? null : TRUC[k][v > 0 ? 1 : 0];
  };

  /* việc đã làm ngoài thế giới cũng nặn tính cách và gieo mầm */
  const ng0 = W.nghiep;
  W.nghiep = function (k, ten) {
    const r = ng0.apply(this, arguments);
    try {
      const l = L();
      if (k === "nhan") {
        tc("thien", 4);
        if (ten && may(45) && !/người mất tích/.test(ten)) gieo("traon", ri(2, 6), { ten });
        if (ten && may(20)) tieng("Người ta kể ngươi tha cho " + ten + ".");
      } else if (k === "sat") {
        tc("thien", -4);
        if (ten && may(30)) gieo("baothu", ri(2, 5), { ten });
      } else if (k === "tham") {
        tc("liem", -5);
        if (ten && may(35)) gieo("tindon", ri(1, 3), { ten });
      } else if (k === "ma") {
        tc("thien", -3);
        l.acdanh = (l.acdanh || 0) + 1;
      }
    } catch (e) {}
    return r;
  };

  /* người đời gặp ngươi lần đầu: nghe danh trước khi gặp người */
  const tn0 = W.taoNg;
  W.taoNg = function (o) {
    const p = tn0.apply(this, arguments);
    try {
      const l = L();
      if (p && l && l.nq) {
        const c = l.nq.tc;
        let d = 0;
        if (p.tam === "hien" || p.tam === "nghia") d += (c.thien || 0) / 6 + (c.tin || 0) / 8;
        if (p.tam === "cuong" || p.tam === "ngao") d += (c.ngao || 0) / 8;
        if (p.tam === "tham" || p.tam === "gian") d -= (c.liem || 0) / 10;
        if (p.tam === "si") d += (c.tinh || 0) / 8;
        d -= (l.acdanh || 0) / 15;
        p.qh = kep(Math.round(p.qh + d), -60, 60);
      }
    } catch (e) {}
    return p;
  };

  /* ---------- bỏ cốt truyện chương ---------- */
  const vc0 = G.viecChuong;
  G.viecChuong = function () {
    const l = L();
    if (l.r < 19) return null;
    return vc0.apply(this, arguments);
  };
  W.noiChuong = () => null;
  // không còn trùm chương chặn trước cửa độ kiếp, nên kiếp nhẹ đi một chút để người chưa kịp tích luỹ vẫn có đường sống
  const sl0 = G.satLoi;
  G.satLoi = function () {
    return sl0.apply(this, arguments) * 0.89;
  };
  W.datChuong = () => {};

  /* ---------- cám dỗ trên đường lên đỉnh: mỗi thứ cho ngay một ít, lấy lại rất nhiều ---------- */
  const CD = (Q.CD = {
    sac: { ten: "Mỹ sắc", vuong: "Tâm vướng tình ái", nang: 1 / 55 },
    tai: { ten: "Tiền tài", vuong: "Tâm vướng vàng bạc", nang: 1 / 100 },
    quyen: { ten: "Quyền thế", vuong: "Tâm vướng quyền thế", nang: 1 / 95 },
    thu: { ten: "Hận thù", vuong: "Tâm ma hận thù", nang: 1 / 90 },
    bac: { ten: "Cờ bạc", vuong: "Tâm vướng đỏ đen", nang: 1 / 100 },
    danh: { ten: "Hư danh", vuong: "Tâm vướng hư danh", nang: 1 / 105 },
  });
  Q.MUC = ["", "Mới nếm thử", "Đã quen mùi", "Sa đà", "Lún sâu", "Chìm hẳn"];
  Q.muc = (h) => (h <= 0 ? 0 : h < 20 ? 1 : h < 40 ? 2 : h < 60 ? 3 : h < 80 ? 4 : 5);
  const cb0 = G.chuanBi;
  G.chuanBi = function (c) {
    const o = cb0.apply(this, arguments),
      n = L().nq;
    if (n && n.cd) {
      let tong = 1;
      for (const k in CD)
        if ((n.cd[k] || 0) >= 25) {
          const f = Math.min(1 + (n.cd[k] - 20) * CD[k].nang, 2.6 / tong);
          if (f > 1.01) {
            o.push([CD[k].vuong, f]);
            tong *= f;
          }
        }
    }
    return o;
  };
  const cd = (k, v) => {
    const n = nq();
    n.cd[k] = kep((n.cd[k] || 0) + v, 0, 100);
    return n.cd[k];
  };
  Q.cd = cd;

  /* ---------- kho sự kiện ---------- */
  const tg = () => {
    const t = T();
    return t && !t.bc ? t : null;
  };
  const pheLon = () => {
    const t = tg();
    return t ? t.phe.filter((p) => p.k === "tong" || p.k === "mon" || p.k === "gia") : [];
  };
  const nguoiMoi = (o) => {
    const t = tg();
    if (!t) return null;
    const ph = o.phe || null,
      n = (ph && W.noiId(ph.nha)) || pick(t.noi.filter((q) => W.dan(q) || q.k === "tong")) || t.noi[0],
      p = W.taoNg({ o: n.id, phe: ph ? ph.id : null, gt: o.gt, lv: o.lv, tam: o.tam });
    if (o.ten) p.ten = o.ten;
    p.muc = W.taoMuc(p);
    return p;
  };
  const coDanh = (lv) => {
    const db = G.duBao({ lv: kep(lv, 0, 79), kho: 1, h: "kim", ten: "" })[1];
    return [8, 30, 55, 82, 96][db] || 50;
  };
  Q.coDanh = coDanh;
  const nguoc = (gt) => (gt === "m" ? "f" : "m");
  const cn = (c) => hang(Object.assign({ k: "chon", bg: "vankiem" }, c));
  const lua = (t, m, a) => [t, m, "nqChon", a];

  /* mỗi sự kiện: điều kiện, trọng số, cách bày ra */
  const SK = {
    /* thối hôn: chỉ ở thuở hàn vi */
    thoihon: {
      dk: () => L().r <= 1 && L().tuoi <= 32 && !/Từ hôn/.test(L().mo || '') && !nq().da.thoihon && pheLon().length,
      w: () => 3 + (["phe", "tap"].includes(L().lc) ? 4 : 0),
      mo() {
        const ph = pick(pheLon()),
          p = nguoiMoi({ phe: ph, gt: nguoc(L().gt), lv: lvTa() + 4, tam: "ngao" });
        if (!p) return false;
        p.tai = 5;
        p.thoiHon = 1;
        nq().da.thoihon = p.id;
        cn({
          txt:
            p.ten +
            " của " +
            ph.ten +
            " tới tận nơi, ném tờ hôn thư lên bàn trước mặt cả xóm. \"Hôn ước do người lớn hai nhà định từ bé. Giờ một người trên trời, một người dưới bùn. Ký đi, đôi bên khỏi khó xử.\"",
          lua: [
            lua("Xé đôi hôn thư, hẹn ba năm", "Ba năm sau gặp lại, xem ai dưới bùn", ["thoihon", p.id, "hen"]),
            lua("Lặng lẽ ký", "Giữ thể diện cho cả hai", ["thoihon", p.id, "ky"]),
            lua("Đòi bồi thường cho nhà mình", "Được tiền, mất giá", ["thoihon", p.id, "doi"]),
          ],
        });
        return true;
      },
    },
    /* thiếu chủ vả mặt ở chợ */
    thieuchu: {
      dk: () => pheLon().length && !(nq().da.thieuchu > nq().nam - 6),
      w: () => 2 + (L().r <= 2 ? 2 : 0) + Math.max(0, (nq().tc.ngao || 0) / 30),
      mo() {
        const ph = pick(pheLon()),
          p = nguoiMoi({ phe: ph, gt: "m", lv: lvTa() + ri(-2, 1), tam: "cuong" });
        if (!p) return false;
        nq().da.thieuchu = nq().nam;
        cn({
          txt:
            "Giữa chợ, " +
            p.ten +
            ", thiếu chủ " +
            ph.ten +
            ", giẫm lên vạt áo ngươi rồi bắt ngươi xin lỗi. Đám tuỳ tùng cười rộ. Người đi đường dừng lại xem.",
          lua: [
            lua("Đánh trả", "Cơ hội " + coDanh(p.lv) + "%. Thắng thì sau lưng hắn còn có người lớn", ["thieuchu", p.id, "danh"]),
            lua("Nhịn, đi đường vòng", "Không ai nhớ chuyện này, trừ ngươi", ["thieuchu", p.id, "nhin"]),
            lua("Cười, hỏi giá đôi giày của hắn", "Làm hắn bẽ mặt bằng miệng", ["thieuchu", p.id, "khich"]),
          ],
        });
        return true;
      },
    },
    /* lão nhân hấp hối truyền công */
    lao: {
      dk: () => !nq().da.lao,
      w: () => 1.5 + Math.max(0, (nq().tc.thien || 0) / 25),
      mo() {
        nq().da.lao = 1;
        cn({
          bg: "mo",
          txt:
            "Trong hang đá, một lão nhân áo rách ngồi dựa vách, ngực có một vết chưởng tím đen. Thấy ngươi, lão cười: \"Đợi mãi mới có người tới. Ngươi tới cứu ta, hay tới nhặt đồ của ta?\"",
          lua: [
            lua("Cứu lão", "Tốn một viên Hồi Xuân Đan, nếu có", ["lao", "", "cuu"]),
            lua("Ngồi nghe lão nói nốt", "Lão sắp đi rồi", ["lao", "", "nghe"]),
            lua("Lấy túi trữ vật của lão", "Lão không ngăn được ngươi", ["lao", "", "lay"]),
          ],
        });
        return true;
      },
    },
    /* huyết mạch ẩn thức tỉnh khi bị dồn tới đường cùng */
    huyet: {
      dk: () => !nq().da.huyet && L().r >= 1,
      w: () => 0.8,
      mo() {
        nq().da.huyet = 1;
        const l = L();
        l.vv.atk = (l.vv.atk || 0) + 6;
        l.vv.hp = (l.vv.hp || 0) + 6;
        gieo("toque", ri(2, 5));
        hang({
          k: "kq",
          bg: "loi",
          txt: "Giữa trận đánh tưởng chết, máu trong người ngươi sôi lên, đỏ rực như than. Một ấn ký lạ hiện trên cánh tay rồi tắt. Kẻ địch bỏ chạy trước khi ngươi kịp hiểu chuyện gì.",
          ch: [["Huyết mạch thức tỉnh: công kích, khí huyết +6%", 1], ["Có ai đó ở rất xa đã cảm thấy", 0]],
        });
        return true;
      },
    },
    /* bị nhận nhầm là người khác */
    nham: {
      dk: () => !(nq().da.nham > nq().nam - 10),
      w: () => 1,
      mo() {
        nq().da.nham = nq().nam;
        const ph = pick(pheLon());
        cn({
          txt:
            "Một đoàn người áo gấm quỳ rạp trước mặt ngươi: \"Thiếu chủ! Cuối cùng cũng tìm được người!\" Họ là gia nhân " +
            (ph ? ph.ten : "một thế gia") +
            ", mất thiếu chủ đã mười năm. Ngươi trông rất giống bức hoạ họ cầm.",
          lua: [
            lua("Nhận luôn", "Ăn sung mặc sướng một thời gian. Lộ ra thì to chuyện", ["nham", ph ? ph.id : "", "nhan"]),
            lua("Nói thật là nhầm người", "Họ thất vọng, nhưng nhớ ơn", ["nham", ph ? ph.id : "", "that"]),
          ],
        });
        return true;
      },
    },
    /* yêu nữ ma đạo động lòng */
    mayeu: {
      dk: () => !nq().da.mayeu && L().r >= 1,
      w: () => 1.4 + Math.max(0, (nq().tc.tinh || 0) / 30),
      mo() {
        const t = tg(),
          mp = t && t.phe.find((p) => p.k === "ma"),
          p = nguoiMoi({ phe: mp, gt: nguoc(L().gt), lv: lvTa() + ri(0, 2), tam: "si" });
        if (!p) return false;
        nq().da.mayeu = p.id;
        cn({
          bg: "nhacu",
          txt:
            p.ten +
            ", người của " +
            (mp ? mp.ten : "ma đạo") +
            ", lẽ ra phải lấy mạng ngươi đêm nay. Thay vào đó, " +
            (p.gt === "f" ? "nàng" : "hắn") +
            " ngồi trên mái nhà đối diện, chống cằm nhìn ngươi đọc sách tới khuya. \"Giết ngươi thì tiếc quá.\"",
          lua: [
            lua("Mời xuống uống trà", "Một mối tình nguy hiểm. Chính đạo sẽ dị nghị", ["mayeu", p.id, "ok"]),
            lua("Rút kiếm", "Cơ hội " + coDanh(p.lv) + "%. Kết thù với ma đạo", ["mayeu", p.id, "danh"]),
            lua("Đóng cửa sổ, đi ngủ", "Để ngày mai tính", ["mayeu", p.id, "ngu"]),
          ],
        });
        return true;
      },
    },
    /* kết nghĩa huynh đệ: hạt mầm của phản bội hoặc của ân tình */
    ketnghia: {
      dk: () => !nq().da.ketnghia && L().r >= 1,
      w: () => 1.5,
      mo() {
        const p = nguoiMoi({ gt: L().gt, lv: lvTa() + ri(-1, 1), tam: pick(["nghia", "nghia", "gian", "tham", "hien"]) });
        if (!p) return false;
        nq().da.ketnghia = p.id;
        cn({
          bg: "nhacu",
          txt: p.ten + " cùng ngươi chém lui một bầy yêu thú, máu hai người lẫn vào nhau trên mặt đất. Hắn rót hai chén rượu: \"Không cùng ngày sinh, nguyện cùng ngày chết. Dám không?\"",
          lua: [
            lua("Cạn chén, kết nghĩa", "Có người anh em. Lòng người thì khó đoán", ["ketnghia", p.id, "ok"]),
            lua("Uống, nhưng không thề", "Bạn rượu thôi", ["ketnghia", p.id, "khong"]),
          ],
        });
        return true;
      },
    },
    /* mỗi cảnh giới một cơ duyên: thay cho trùm chương ngày trước, nhưng cách lấy là do ngươi */
    coduyen: {
      dk: () => L().t >= 1 && nq().cdR !== L().r,
      w: () => 0,
      mo() {
        const l = L();
        nq().cdR = l.r;
        const lv = Math.min(79, lvTa() + 1),
          t = tg(),
          noi = t && pick(t.noi.filter((q) => ["di", "mo", "bi", "an", "linh"].includes(q.k) && !q.mat));
        const vat = pick(["một thanh cổ kiếm cắm trong đá", "một lò đan còn ấm", "một quyển trục bọc da thú", "một hồ linh dịch dưới đáy hang"]);
        cn({
          bg: "mo",
          txt: "Ở " + (noi ? noi.ten : "một khe núi") + " lộ ra " + vat + ", hào quang bốc lên tận mây. Ba kẻ khác đã tới trước ngươi, kẻ mạnh nhất là " + canh(lv) + ".",
          lua: [
            lua("Tranh đoạt", "Cơ hội " + coDanh(lv) + "%. Thắng lấy trọn", ["coduyen", "", "tranh", lv]),
            lua("Chia đều với họ", "Ai cũng có phần, tiếng giữ chữ tín", ["coduyen", "", "chia", lv]),
            lua("Chờ họ đánh nhau, lén lấy", "Được nhiều, nhưng có người thấy", ["coduyen", "", "len", lv]),
          ],
        });
        return true;
      },
    },
    /* cửa vào các con đường cám dỗ */
    hophoan: {
      dk: () => !nq().da.hophoan && L().r <= 3,
      w: () => 1.2 + Math.max(0, (nq().tc.tinh || 0) / 30),
      mo() {
        nq().da.hophoan = 1;
        cn({
          bg: "nhacu",
          txt: "Thuyền hoa của Hợp Hoan Tông cập bến. Người đứng đầu mũi thuyền mặc lụa mỏng như sương, cười như thể đã quen ngươi từ kiếp trước: \"Tu mấy chục năm mới lên một bậc, mệt lắm phải không? Bên ta có cách nhanh hơn.\"",
          lua: [lua("Bước lên thuyền", "Tu vi lên rất nhanh. Cái giá tới sau", ["cd", "sac", "len"]), lua("Quay đi", "Đường dài thì đi chậm", ["cd", "sac", "di"])],
        });
        return true;
      },
    },
    mynhan: {
      dk: () => nq().ny.length < 5 && !(nq().da.mynhan > nq().nam - 3) && tg(),
      w: () => 1.5 + (nq().cd.sac || 0) / 25 + Math.max(0, (nq().tc.tinh || 0) / 30),
      mo() {
        const p = nguoiMoi({ gt: nguoc(L().gt), lv: lvTa() + ri(-3, 1), tam: pick(["si", "si", "ngao", "hien", "gian"]) });
        if (!p) return false;
        nq().da.mynhan = nq().nam;
        const ny = nq().ny.length;
        cn({
          bg: "nhacu",
          txt:
            p.ten +
            (ny
              ? " biết ngươi đã có người, vẫn ngồi bên bờ hồ chờ ngươi đi ngang, tóc cài hoa, giọng nhỏ như gió: \"Thêm một người nữa cũng đâu sao.\""
              : " chặn ngươi ở cầu đá, đưa một túi thơm thêu chữ của ngươi, mặt đỏ tới mang tai: \"Ta theo ngươi được không?\""),
          lua: [
            lua(ny ? "Nhận thêm" : "Nhận lời", ny ? "Thêm một người, thêm một phần thời gian phải chia" : "Có người bên cạnh. Người ta cũng cần ngươi", ["ny", p.id, "ok"]),
            lua("Từ chối nhẹ nhàng", "Giữ lòng cho việc tu", ["ny", p.id, "khong"]),
          ],
        });
        return true;
      },
    },
    tailoc: {
      dk: () => !(nq().da.tailoc > nq().nam - 5) && L().r <= 8,
      w: () => 1.2 + (nq().cd.tai || 0) / 25 + Math.max(0, -(nq().tc.liem || 0) / 30),
      mo() {
        nq().da.tailoc = nq().nam;
        cn({ bg: "nhacu", txt: "Một thương hội mời ngươi góp vốn: buôn linh thạch qua biên giới, một vốn bốn lời. \"Người như ngươi, chỉ cần đứng tên. Việc đã có người làm.\"", lua: [lua("Góp vốn", "Lời ngay. Đầu óc sẽ bận chuyện sổ sách", ["cd", "tai", "len"]), lua("Không dính", "Tiền đâu bằng tu vi", ["cd", "tai", "di"])] });
        return true;
      },
    },
    quyenthe: {
      dk: () => !(nq().da.quyenthe > nq().nam - 6) && L().r >= 1,
      w: () => 1 + (nq().cd.quyen || 0) / 25 + Math.max(0, (nq().tc.ngao || 0) / 30),
      mo() {
        nq().da.quyenthe = nq().nam;
        const ph = pick(pheLon());
        cn({ txt: (ph ? ph.ten : "Một thành lớn") + " mời ngươi làm khách khanh, rồi ngấm ngầm hứa ghế trưởng lão nếu ngươi giúp họ lật phe đối địch. Ghế ấy có người hầu, có đất, có tiếng nói.", lua: [lua("Nhận ghế", "Có thế lực. Cuốn vào tranh đấu không dứt", ["cd", "quyen", "len", ph ? ph.id : ""]), lua("Chỉ làm khách", "Ở ngoài vòng", ["cd", "quyen", "di"])] });
        return true;
      },
    },
    songbac: {
      dk: () => !(nq().da.songbac > nq().nam - 4) && tg(),
      w: () => 0.9 + (nq().cd.bac || 0) / 20,
      mo() {
        nq().da.songbac = nq().nam;
        cn({ bg: "nhacu", txt: "Sòng Kim Thiềm mở cửa suốt đêm, đánh cược bằng linh thạch, pháp bảo, cả thọ nguyên. Người thắng đêm qua mua được cả một linh mạch.", lua: [lua("Ngồi một ván", "Được thì lãi to, thua thì mất to", ["cd", "bac", "len"]), lua("Đi qua", "Không phải chỗ của ngươi", ["cd", "bac", "di"])] });
        return true;
      },
    },
    hanthu: {
      dk: () => ((L().ng || {}).sat || []).length >= 3 || nq().moi.some((m) => m.k === "baothu") || (L().giaThu || []).length,
      w: () => 0.8 + (nq().cd.thu || 0) / 25,
      mo() {
        if (nq().da.hanthu > nq().nam - 4) return false;
        nq().da.hanthu = nq().nam;
        cn({ bg: "muagat", txt: "Đêm nào cũng mơ thấy những kẻ đã hại ngươi. Thức dậy, tay vẫn nắm chặt chuôi kiếm. Hận thù có sức nóng của nó, và nó làm người ta mạnh lên rất nhanh.", lua: [lua("Nuôi hận", "Ra đòn ác hơn. Tâm ma lớn dần", ["cd", "thu", "len"]), lua("Ngồi thiền buông bỏ", "Đau một chút, rồi nhẹ", ["cd", "thu", "nhin"])] });
        return true;
      },
    },
    hudanh: {
      dk: () => (L().danhvong || 0) >= 40 && !(nq().da.hudanh > nq().nam - 6),
      w: () => 1 + (nq().cd.danh || 0) / 25 + Math.max(0, (nq().tc.ngao || 0) / 30),
      mo() {
        nq().da.hudanh = nq().nam;
        cn({ bg: "vankiem", txt: "Người ta dựng tượng ngươi ở đầu thành, mời ngươi tới cắt băng. Thiệp mời dự yến chất cao bằng bàn. Ai cũng muốn được đứng cạnh ngươi một lần.", lua: [lua("Đi dự hết", "Tiếng tăm lên nữa. Ngày tháng trôi trong tiệc tùng", ["cd", "danh", "len"]), lua("Đóng cửa tu luyện", "Danh tiếng để người khác lo", ["cd", "danh", "nhin"])] });
        return true;
      },
    },
  };
  /* hạt mầm nảy lên */
  const MOI = {
    hen3(m) {
      const p = W.ngId(m.ai),
        l = L();
      if (!p || p.chet) return false;
 const ph = p.phe && W.pheId(p.phe), dh = m.vi === "dh", y = p.gt === "f" ? "Nàng" : "Hắn";
      nq().hen = dh ? 1 : 0;
      if (lvTa() - p.lv >= 7) {
        l.danhvong = (l.danhvong || 0) + 4;
        tieng("Tới ngày hẹn, " + p.ten + " thấy " + l.ten + " bước ra thì cất kiếm, chắp tay nhận thua.");
        hang({ k: "kq", txt: "Đủ ba năm. " + p.ten + " đứng giữa quảng trường từ sáng sớm. Ngươi vừa bước ra, " + y.toLowerCase() + " nhìn khí tức trên người ngươi, im lặng một lúc lâu, rồi tra kiếm vào vỏ. \"Ta luyện ba năm. Ngươi đi đường nào mà xa vậy?\"", ch: [["Không đánh mà thắng", 1], ["Danh vọng +4", 1]], ai: "ng:" + p.id });
        return true;
      }
      cn({
        ai: "ng:" + p.id,
        txt: dh ? "Người thua ngươi ở Thiên Hạ Đại Hội hẹn ba năm sẽ đòi lại. Hôm nay đủ ba năm. " + p.ten + " đứng chờ, " + canh(p.lv) + ", tay áo xắn cao. Còn ngươi, " + canh(lvTa()) + "." : "Ba năm. Trên quảng trường " + (ph ? ph.ten : "") + " người đứng chật. " + p.ten + " đã chờ sẵn, " + canh(p.lv) + ". Còn ngươi, " + canh(lvTa()) + ".",
        lua: [
          lua("Lên đài", "Cơ hội " + coDanh(p.lv) + "%", ["hen3", p.id, "dau"]),
          lua("Không tới", "Ai cũng sẽ biết ngươi sợ", ["hen3", p.id, "tron"]),
        ],
      });
      return true;
    },
    hoihan(m) {
      const p = W.ngId(m.ai);
      if (!p || p.chet || lvTa() < p.lv) return false;
      cn({
        bg: "nhacu",
        txt: p.ten + " tìm tới, mặc áo vải, không còn kẻ hầu. \"Năm đó là ta có mắt không tròng.\" Ngoài cửa mưa như trút.",
        lua: [
          lua("Mời vào trú mưa", "Chuyện cũ bỏ qua", ["hoihan", p.id, "tha"]),
          lua("Đóng cửa", "Có những chuyện không quay lại được", ["hoihan", p.id, "dong"]),
        ],
      });
      return true;
    },
    tobao(m) {
      const p = W.ngId(m.ai);
      const lv = Math.min(79, (p ? p.lv : lvTa()) + ri(3, 6));
      cn({
        txt: "Trưởng lão " + (m.phe || "") + " tới tìm, nói là đòi công đạo cho thiếu chủ. Uy áp đè xuống làm gãy cả cột đình. Lão là " + canh(lv) + ".",
        lua: [
          lua("Đánh", "Cơ hội " + coDanh(lv) + "%. Thắng thì cả vùng biết tên", ["tobao", m.ai || "", "danh", lv]),
          lua("Bỏ chạy", "Mất mặt, giữ mạng", ["tobao", m.ai || "", "chay", lv]),
          lua("Bồi tiền", "Mất " + so(Math.round(300 * gia())) + " linh thạch", ["tobao", m.ai || "", "den", lv]),
        ],
      });
      return true;
    },
    traon(m) {
      const tot = may(70);
      if (tot) {
        tc("thien", 2);
        tieng(m.ten + " khắp nơi kể ân tha mạng của ngươi.");
        hang({
          k: "kq",
          bg: "nhacu",
          txt: "Có người gửi tới một hộp gỗ, không ghi tên. Trong hộp là một món đồ quý và mảnh giấy: \"Mạng này của " + m.ten + " là ngươi cho. Giờ trả một phần.\"",
          ch: G.ap(pick(["do:r1", "dan:bothien", "lt+" + Math.round(300 * gia()), "sach:r"])),
        });
      } else {
        gieo("baothu", 0, { ten: m.ten, vo: 1 });
        return MOI.baothu({ ten: m.ten, vo: 1 });
      }
      return true;
    },
    baothu(m) {
      const lv = Math.min(79, lvTa() + ri(0, 3));
      cn({
        bg: "muagat",
        txt: m.vo
          ? m.ten + ", kẻ năm xưa ngươi tha mạng, quay lại cùng ba người lạ. \"Hôm đó ngươi tha ta, nhưng ngươi cũng lấy hết của ta.\""
          : "Người nhà của " + m.ten + " tìm tới. Không nói nhiều, chỉ rút kiếm. Kẻ dẫn đầu là " + canh(lv) + ".",
        lua: [
          lua("Đánh", "Cơ hội " + coDanh(lv) + "%", ["baothu", m.ten, "danh", lv]),
          lua("Bồi thường cho êm", "Mất " + so(Math.round(250 * gia())) + " linh thạch", ["baothu", m.ten, "den", lv]),
        ],
      });
      return true;
    },
    tindon(m) {
      const l = L();
      l.danhvong = Math.max(0, (l.danhvong || 0) - 3);
      tieng("Người buôn ở " + m.ten + " rỉ tai nhau: đừng làm ăn với " + l.ten + ".");
      hang({ k: "kq", bg: "nhacu", txt: "Tiếng đồn chạy nhanh hơn ngựa. Ở chợ, người bán thấy ngươi là kéo rèm xuống, hoặc nói thách gấp đôi.", ch: [["Danh vọng −3", 0], ["Tiếng tham lam lan ra", 0]] });
      return true;
    },
    phanboi(m) {
      const p = W.ngId(m.ai);
      if (!p || p.chet) return false;
      const xau = ["gian", "tham"].includes(p.tam) || (nq().tc.liem || 0) < -25;
      if (xau && may(75)) {
        cn({
          bg: "muagat",
          txt: "Ở cửa bí cảnh, " + p.ten + ", người anh em kết nghĩa, đứng sau lưng ngươi. Ngươi nghe tiếng kiếm rút khỏi vỏ trước khi kịp quay lại. Sau hắn là người của kẻ thù cũ.",
          lua: [
            lua("Liều mạng phá vây", "Cơ hội " + coDanh(p.lv + 2) + "%", ["phanboi", p.id, "danh", p.lv + 2]),
            lua("Hỏi hắn tại sao", "Câu trả lời có thể làm ngươi đau hơn kiếm", ["phanboi", p.id, "hoi", p.lv + 2]),
          ],
        });
      } else {
        W.themQh(p, 20);
        hang({
          k: "kq",
          bg: "vankiem",
          txt: "Ngươi bị vây ở đèo hẹp, tưởng đã hết đường. Từ trên vách đá, " + p.ten + " nhảy xuống, kiếm chưa kịp lau. \"Đã thề cùng ngày chết. Hôm nay chưa phải ngày đó.\"",
          ch: [[p.ten + " cứu ngươi một mạng", 1], ...G.ap("hoi+100")],
        });
      }
      return true;
    },
    toque(m) {
      cn({
        bg: "vankiem",
        txt: "Ba người áo đen đứng chặn đường, trên tay áo thêu cùng ấn ký đã hiện trên tay ngươi. \"Huyết mạch của gia tộc ta lưu lạc bên ngoài ba đời. Theo chúng ta về, nhận tổ quy tông.\"",
        lua: [
          lua("Theo về", "Có chỗ dựa lớn. Gia tộc nào cũng có giá của nó", ["toque", "", "ve"]),
          lua("Từ chối", "Ngươi đã tự lớn lên được", ["toque", "", "khong"]),
        ],
      });
      return true;
    },
    lo(m) {
      const ph = m.phe && W.pheId(m.phe),
        l = L();
      if (ph) ph.qh = kep((ph.qh || 0) - 40, -100, 100);
      l.acdanh += 6;
      tc("tin", -6);
      tieng("Kẻ mạo danh thiếu chủ " + (ph ? ph.ten : "") + " là " + l.ten + ".");
      hang({ k: "kq", bg: "muagat", txt: "Thiếu chủ thật trở về. Bức hoạ bị xé, tên ngươi được dán khắp các cổng thành, bên dưới ghi: kẻ lừa đảo.", ch: [["Ác danh +6", 0], [(ph ? ph.ten : "Họ") + " căm ghét ngươi", 0]] });
      return true;
    },
    mamon(m) {
      const p = W.ngId(m.ai);
      if (!p || p.chet) return false;
      const t = tg(),
        mp = t && t.phe.find((q) => q.k === "ma");
      cn({
        bg: "muagat",
        txt: p.ten + " gõ cửa lúc nửa đêm, áo rách, vai chảy máu. \"" + (mp ? mp.ten : "Tông") + " biết chuyện của chúng ta rồi. Ta phản tông. Ngươi có dám giữ ta lại không?\"",
        lua: [
          lua("Giữ lại", "Ma đạo truy sát ngươi. Đổi lại là một người không bao giờ bỏ ngươi", ["mamon", p.id, "giu"]),
          lua("Để " + (p.gt === "f" ? "nàng" : "hắn") + " đi", "An toàn. Đêm đó ngươi không ngủ", ["mamon", p.id, "di"]),
        ],
      });
      return true;
    },
    keo(m) {
      const n = nq(),
        k = m.cd,
        h = n.cd[k] || 0;
      if (h <= 0) return false;
      const mu = Q.muc(h);
      const TX = {
        sac: ["", "Có người gửi thư hẹn gặp dưới trăng.", "Ngươi để ý thấy mình nhớ những buổi tối ấy nhiều hơn nhớ bàn thiền.", "Không cần hẹn nữa. Chân ngươi tự biết đường.", "Sáng nay ngươi soi gương. Mắt quầng thâm, linh khí trong người loãng như nước ao.", "Kiếm của ngươi đã ba năm chưa rút khỏi vỏ. Người bên gối thì không ngày nào thiếu."],
        tai: ["", "Sổ sách thương hội gửi tới, lời gấp đôi.", "Ngươi bắt đầu tính tiền trong lúc ngồi thiền.", "Thương hội mở thêm ba cửa hàng, cần ngươi đứng ra giữ mối.", "Đêm ngủ ngươi mơ thấy kho bị trộm. Ngày thức ngươi đếm kho.", "Ngươi giàu nhất vùng. Tu vi thì vẫn đứng ở chỗ mười năm trước."],
        quyen: ["", "Phe bên kia lại giở trò ở hội nghị.", "Ngươi mất ba tháng để dàn xếp một vụ tranh đất.", "Có kẻ cài người cạnh ngươi. Ngươi cài lại hai người.", "Ngươi không nhớ lần cuối mình bế quan là khi nào.", "Ngươi đứng trên cả vùng. Ai cũng sợ ngươi, không ai nói thật với ngươi."],
        thu: ["", "Có tin về kẻ thù cũ.", "Ngươi luyện kiếm tới rách lòng bàn tay, chỉ nghĩ tới một khuôn mặt.", "Ngươi giết nhầm một kẻ chỉ vì giống hắn.", "Đan điền nóng như lò, mỗi lần nhắm mắt lại thấy máu.", "Hận thù giờ là thứ duy nhất giữ ngươi đứng thẳng."],
        bac: ["", "Sòng Kim Thiềm gửi thiếp mời khách quý.", "Đêm qua thua một ít. Đêm nay chắc chắn gỡ được.", "Ngươi cược cả pháp bảo hộ thân. Thắng. Rồi thua.", "Chủ sòng cho ngươi mượn tiền, cười rất hiền.", "Ngươi nợ khắp nơi. Ngươi vẫn tin ván sau sẽ đổi đời."],
        danh: ["", "Lại có tiệc mời.", "Ngươi bắt đầu thích nghe người ta gọi tên mình.", "Có kẻ dám chê ngươi trong tửu lâu. Ngươi bỏ ba ngày đi tìm hắn.", "Đám người hâm mộ đi theo ngươi tới tận cửa động phủ.", "Ngươi nổi tiếng hơn bất kỳ ai. Không ai còn nhớ ngươi tu được tới đâu."],
      }[k];
      cn({
        bg: k === "thu" ? "muagat" : "nhacu",
        txt: TX[mu],
        lua: [
          lua("Chiều theo", "Được ngay một ít. Mòn thêm một chút", ["cd", k, "len"]),
          lua("Kìm lại lần này", "Bứt rứt vài hôm", ["cd", k, "nhin"]),
          h < 70 ? lua("Dứt hẳn", "Mất cái đang có, đạo tâm dần lành", ["cd", k, "doan"]) : lua("Bế tử quan, làm lại từ đầu", "Rớt một tiểu cảnh giới, hao thọ, nhưng thoát được", ["cd", k, "tay"]),
        ],
      });
      return true;
    },
    nhong(m) {
      const n = nq(),
        ds = n.ny.map((id) => W.ngId(id)).filter((p) => p && !p.chet);
      n.ny = ds.map((p) => p.id);
      if (!ds.length) return false;
      if (ds.length >= 2 && may(40)) {
        const [a, b] = [ds[0], ds[1]];
        cn({
          bg: "nhacu",
          txt: a.ten + " và " + b.ten + " chạm mặt nhau trước cửa phòng ngươi. Không ai nói gì. Một bình hoa vỡ. Rồi cả hai cùng quay sang nhìn ngươi.",
          lua: [
            lua("Dỗ cả hai", "Mất cả tháng trời, chưa chắc yên", ["nhong", a.id, "do", b.id]),
            lua("Chọn " + a.ten, b.ten + " sẽ đi, mang theo oán", ["nhong", a.id, "chon", b.id]),
            lua("Chọn " + b.ten, a.ten + " sẽ đi, mang theo oán", ["nhong", b.id, "chon", a.id]),
          ],
        });
        return true;
      }
      const p = pick(ds);
      cn({
        bg: "nhacu",
        txt: pick([
          p.ten + " giữ chặt tay áo ngươi ở cửa động: \"Lại bế quan? Lần trước ngươi hứa đưa ta đi xem hội hoa đăng.\"",
          p.ten + " giận, ba ngày không nói. Hôm nay đặt bát canh trước mặt ngươi, mắt đỏ hoe: \"Ngươi có còn để ý tới ta không?\"",
          p.ten + " ốm, không chịu uống thuốc nếu ngươi không ngồi bên.",
          p.ten + " nghe đồn ngươi nói chuyện với người khác ở chợ. Cả đêm không ngủ, sáng ra đòi một lời giải thích.",
        ]),
        lua: [
          lua("Chiều " + (p.gt === "f" ? "nàng" : "chàng"), "Mất vài tháng, " + p.ten + " vui", ["nhong", p.id, "chieu"]),
          lua("Vẫn đi bế quan", p.ten + " giận, có khi bỏ đi", ["nhong", p.id, "mac"]),
          lua("Nói lời chia tay", "Đau, nhưng nhẹ người", ["nhong", p.id, "chia"]),
        ],
      });
      return true;
    },
  };

  /* ---------- người chơi chọn ---------- */
  G.nqChon = function (k, id, c, x) {
    const l = L(),
      n = nq(),
      p = id && W.ngId(id);
    const kq = G.kq;
    if (k === "thoihon") {
      if (c === "hen") {
        tc("ngao", 10);
        gieo("hen3", 3, { ai: id });
        tieng("Thiên hạ chờ xem trận hẹn ba năm giữa " + l.ten + " và " + (p ? p.ten : "nhà kia") + ".");
        return kq("Ngươi xé tờ hôn thư làm đôi, thả xuống đất. \"Ba năm sau, ta tới tận cửa nhà ngươi. Lúc đó xem ai dưới bùn.\" Cả xóm nín thở.", [["Hẹn ba năm", 1], ["Ngạo nghễ +10", 1]]);
      }
      if (c === "ky") {
        tc("ngao", -6);
        tc("tin", 4);
        gieo("hoihan", ri(6, 12), { ai: id });
        return kq("Ngươi ký, nét chữ không run. " + (p ? p.ten : "Người kia") + " cầm tờ giấy, đứng lại lâu hơn cần thiết, rồi mới quay đi.", [["Khiêm nhường", 1]]);
      }
      tc("liem", -6);
      return kq("Họ ném lại một túi linh thạch như ném cho ăn mày. Ngươi nhặt lên. Có người trong đám đông lắc đầu.", [...G.ap("lt+" + Math.round(150 * gia())), ["Tham lam", 0]]);
    }
    if (k === "hen3") {
      if (!p) return kq("Người đã không còn.", []);
      if (c === "tron") {
        l.danhvong = Math.max(0, l.danhvong - 8);
        tc("ngao", -8);
        tieng(l.ten + " không dám tới trận hẹn ba năm.");
        return kq("Ngày hẹn qua đi. Trên quảng trường, người ta cười tới tận chiều.", [["Danh vọng −8", 0]]);
      }
      G.luot(undefined, { im: 1 });
      const _w = Q.dau ? Q.dau(p.lv, p, "nqChon", [k, id, c, x]) : may(coDanh(p.lv)); if (_w === null) return S().canh; if (_w) {
        l.danhvong += 15;
        tc("ngao", 6);
        W.themQh(p, -20);
        const ph = p.phe && W.pheId(p.phe);
        if (ph) ph.qh = kep((ph.qh || 0) - 15, -100, 100);
        tieng("Trận hẹn ba năm: " + l.ten + " một chưởng đánh " + p.ten + " văng khỏi đài.");
        if (n.hen) return kq("Một chưởng. " + p.ten + " văng khỏi đài, lần thứ hai. Lần này nằm lại lâu hơn, nhìn trời, rồi bật cười. \"Thôi, phục rồi.\" Người xem vỗ tay cho cả hai.", [["Danh vọng +15", 1], [p.ten + " tâm phục", 1], ...(W.themQh(p, 45), G.ap("xp+40"))], { ai: "ng:" + p.id });
        return kq("Một chưởng. " + p.ten + " văng khỏi đài, rơi đúng chỗ ba năm trước ngươi đứng nhận tờ hôn thư. Quảng trường lặng đi một lúc rồi nổ tung.", [["Danh vọng +15", 1], ...G.ap("xp+40")]);
      }
      l.mau = Math.min(l.mau, 0.35);
      l.danhvong = Math.max(0, l.danhvong - 5);
      gieo("hen3", 3, { ai: id, vi: n.hen ? "dh" : "" });
      return kq("Ngươi thua, lần nữa. Nằm dưới đài, ngươi nghe tiếng " + p.ten + ": \"Ba năm nữa đi.\" Và ngươi biết mình sẽ tới.", [["Thua, bị thương", 0], ["Lại hẹn ba năm", 0]]);
    }
    if (k === "hoihan") {
      if (c === "tha") {
        tc("thien", 6);
        if (p) W.themQh(p, 40);
        return kq("Hai người ngồi bên bếp lửa tới sáng, nói chuyện cũ như nói chuyện người khác.", [["Nhân hậu", 1]]);
      }
      tc("thien", -3);
      tc("ngao", 4);
      return kq("Tiếng bước chân xa dần trong mưa.", []);
    }
    if (k === "thieuchu") {
      if (!p) return kq("Hắn đi rồi.", []);
      if (c === "nhin") {
        tc("ngao", -6);
        return kq("Ngươi cúi đầu, đi đường vòng. Tiếng cười theo ngươi tới đầu chợ.", [["Khiêm nhường", 1]]);
      }
      if (c === "khich") {
        tc("ngao", 5);
        W.themQh(p, -25);
        gieo("tobao", ri(1, 3), { ai: p.id, phe: (W.pheId(p.phe) || {}).ten });
        return kq("Cả chợ cười. Lần này không phải cười ngươi. " + p.ten + " đỏ mặt tới mang tai, bỏ đi không nói được câu nào.", [["Hắn sẽ nhớ", 0], ["Ngạo nghễ", 1]]);
      }
      G.luot(undefined, { im: 1 });
      const _w = Q.dau ? Q.dau(p.lv, p, "nqChon", [k, id, c, x]) : may(coDanh(p.lv)); if (_w === null) return S().canh; if (_w) {
        tc("ngao", 6);
        l.danhvong += 6;
        W.themQh(p, -40);
        gieo("tobao", ri(1, 3), { ai: p.id, phe: (W.pheId(p.phe) || {}).ten });
        tieng(l.ten + " tát thiếu chủ " + ((W.pheId(p.phe) || {}).ten || "") + " giữa chợ.");
        return kq("Một cái tát vang tới cuối chợ. " + p.ten + " ôm má, chỉ tay vào ngươi, run rẩy: \"Ngươi biết cha ta là ai không?\" Ngươi không biết, và không quan tâm.", [["Danh vọng +6", 1], ["Người nhà hắn sẽ tới", 0]]);
      }
      l.mau = Math.min(l.mau, 0.35);
      return kq("Đám tuỳ tùng xông vào. Ngươi tỉnh dậy ở góc chợ, túi trống rỗng.", [["Bị thương", 0]]);
    }
    if (k === "tobao") {
      const lv = +x;
      if (c === "chay") {
        l.danhvong = Math.max(0, l.danhvong - 4);
        return kq("Ngươi chạy ba ngày ba đêm. Lão không đuổi, chỉ cười.", [["Danh vọng −4", 0]]);
      }
      if (c === "den") {
        const g = Math.min(l.lt, Math.round(300 * gia()));
        l.lt -= g;
        return kq("Lão nhận tiền, phẩy tay áo bỏ đi.", [["Mất " + so(g), 0]]);
      }
      G.luot(undefined, { im: 1 });
      const _w = Q.dau ? Q.dau(lv, { ten: "Trưởng lão đòi công đạo", tam: "cuong" }, "nqChon", [k, id, c, x]) : may(coDanh(lv)); if (_w === null) return S().canh; if (_w) {
        l.danhvong += 12;
        tc("ngao", 5);
        tieng(l.ten + " đánh bại trưởng lão tới đòi công đạo. Từ đó không ai dám đụng tới.");
        return kq("Vượt cấp. Lão trưởng lão quỳ một gối trên nền đá vỡ, máu chảy khoé miệng, nhìn ngươi như nhìn quái vật.", [["Danh vọng +12", 1], ...G.ap("do:r1 xp+50")]);
      }
      l.tat = Math.min(4, (l.tat || 0) + 1);
      return kq("Một chưởng. Ngươi bay qua ba bức tường. Lão bỏ đi, để lại một câu: \"Lần sau thì không còn mạng đâu.\"", [["Trọng thương", 0]]);
    }
    if (k === "lao") {
      if (c === "cuu") {
        const co = l.dan && l.dan.hoixuan > 0;
        if (co) l.dan.hoixuan--;
        tc("thien", 8);
        gieo("kethulao", ri(3, 6));
        return kq(
          co
            ? "Viên đan không cứu được lão, nhưng mua thêm cho lão ba ngày. Ba ngày lão dạy ngươi những thứ không có trong sách nào. Trước lúc đi, lão nói: \"Kẻ đánh ta còn sống. Hắn sẽ đi tìm thứ ta để lại.\""
            : "Ngươi không có đan, chỉ có nước và lửa. Lão vẫn dạy, tới hơi thở cuối cùng. \"Kẻ đánh ta còn sống. Hắn sẽ đi tìm thứ ta để lại.\"",
          [["Nhân hậu +8", 1], ...G.ap("sach:r xp+60"), ["Kẻ thù của lão giờ là của ngươi", 0]],
        );
      }
      if (c === "nghe") {
        tc("thien", 4);
        return kq("Lão kể chuyện một đời: những người đã yêu, những người đã giết, những cảnh giới chưa bao giờ chạm tới. Trời sáng thì lão đi.", G.ap("xp+30 van+1"));
      }
      tc("thien", -8);
      tc("liem", -6);
      gieo("oan", ri(2, 4));
      return kq("Ngươi lấy túi trữ vật. Lão không nói gì, chỉ nhìn. Cái nhìn ấy theo ngươi ra tới cửa hang.", [...G.ap("lt+" + Math.round(350 * gia()) + " do:r"), ["Tàn nhẫn", 0]]);
    }
    if (k === "nham") {
      const ph = id && W.pheId(id);
      if (c === "nhan") {
        tc("tin", -10);
        gieo("lo", ri(1, 3), { phe: id });
        return kq("Ba tháng làm thiếu chủ. Ăn ngon, mặc đẹp, được gọi là \"cậu\". Đêm nào cũng nằm mơ thấy cửa bị đập.", G.ap("lt+" + Math.round(400 * gia()) + " do:r1"));
      }
      tc("tin", 8);
      if (ph) ph.qh = kep((ph.qh || 0) + 15, -100, 100);
      return kq("Họ thất vọng, nhưng trước khi đi, quản gia cúi chào rất sâu. \"Người ngay thẳng thì nhà chúng ta luôn mở cửa.\"", [["Trọng chữ tín +8", 1]]);
    }
    if (k === "mayeu") {
      if (!p) return kq("Người đã đi.", []);
      if (c === "ok") {
        tc("tinh", 12);
        W.themQh(p, 35);
        l.acdanh += 2;
        gieo("mamon", ri(2, 5), { ai: p.id });
        tieng("Có người thấy " + l.ten + " ngồi uống trà với người của ma đạo dưới trăng.");
        return kq("Trà nguội từ lâu mà không ai đứng dậy. Gần sáng, " + p.ten + " biến mất, để lại một chiếc trâm trên bàn.", [["Đa tình +12", 1], ["Chính đạo dị nghị", 0]]);
      }
      if (c === "danh") {
        G.luot(undefined, { im: 1 });
        const _w = Q.dau ? Q.dau(p.lv, p, "nqChon", [k, id, c, x]) : may(coDanh(p.lv)); if (_w === null) return S().canh; if (_w) {
          tc("tinh", -6);
          W.themQh(p, -50);
          l.danhvong += 5;
          return kq("Kiếm ngươi rạch một đường trên vai " + p.ten + ". " + (p.gt === "f" ? "Nàng" : "Hắn") + " cười, như thể vừa được tặng quà, rồi tan vào bóng đêm.", [["Danh vọng +5", 1], ["Người này sẽ quay lại", 0]]);
        }
        l.mau = Math.min(l.mau, 0.35);
        return kq("Ngươi tỉnh dậy, vẫn còn sống. Trên ngực có một vết cào nhỏ hình trăng khuyết.", [["Bị thương", 0]]);
      }
      return kq("Sáng ra, trên bậu cửa sổ có một bông hoa đỏ.", []);
    }
    if (k === "mamon") {
      if (!p) return kq("Người đã đi.", []);
      if (c === "giu") {
        p.phe = null;
        p.nghia = 1;
        W.themQh(p, 40);
        tc("tinh", 8);
        tc("tin", 6);
        const t = tg(),
          mp = t && t.phe.find((q) => q.k === "ma");
        if (mp) mp.qh = kep((mp.qh || 0) - 40, -100, 100);
        gieo("baothu", ri(1, 3), { ten: mp ? mp.ten : "ma đạo" });
        tieng(l.ten + " chứa chấp kẻ phản bội ma đạo.");
        return kq("Ngươi kéo " + p.ten + " vào nhà, đóng cửa lại. Bên ngoài, tiếng tù và vọng từ ba ngọn núi.", [[p.ten + " theo ngươi", 1], ["Ma đạo truy sát", 0]]);
      }
      W.themQh(p, -20);
      return kq(p.ten + " cười, không trách. Đi được mười bước thì quay lại nhìn một lần.", []);
    }
    if (k === "ketnghia") {
      if (!p) return kq("Người đã đi.", []);
      if (c === "ok") {
        p.nghia = 1;
        W.themQh(p, 30);
        tc("tin", 4);
        gieo("phanboi", ri(3, 8), { ai: p.id });
        return kq("Hai chén rượu cạn. Từ hôm nay ngươi có thêm một người anh em.", [[p.ten + " là huynh đệ kết nghĩa", 1]]);
      }
      return kq(p.ten + " cười khà khà, uống cạn phần của cả hai.", []);
    }
    if (k === "phanboi") {
      const lv = +x;
      if (p) {
        p.nghia = 0;
        W.themQh(p, -80);
      }
      if (c === "hoi") {
        return kq("\"Tại sao?\" " + (p ? p.ten : "Hắn") + " nhìn đi chỗ khác. \"Vì ngươi luôn đi trước ta nửa bước.\" Rồi hắn bỏ chạy. Ngươi không đuổi theo.", [["Huynh đệ thành người dưng", 0]]);
      }
      G.luot(undefined, { im: 1 });
      const _w = Q.dau ? Q.dau(lv, p, "nqChon", [k, id, c, x]) : may(coDanh(lv)); if (_w === null) return S().canh; if (_w) {
        if (p && may(50)) W.chetNg(p, "chết dưới tay người anh em kết nghĩa", 1);
        tc("thien", -3);
        tieng(l.ten + " giết kẻ phản bội ở cửa bí cảnh.");
        return kq("Kiếm của hắn chậm hơn ngươi nửa nhịp. Cả đời hắn vẫn chậm hơn ngươi nửa nhịp.", [["Phá vây", 1], ...G.ap("lt+" + Math.round(200 * gia()))]);
      }
      l.tat = Math.min(4, (l.tat || 0) + 1);
      return kq("Ngươi thoát ra được, nửa người đầy máu. Thứ đau nhất không phải vết kiếm.", [["Trọng thương", 0]]);
    }
    if (k === "baothu") {
      const lv = +x;
      if (c === "den") {
        const g = Math.min(l.lt, Math.round(250 * gia()));
        l.lt -= g;
        return kq("Họ cầm tiền, nhổ nước bọt xuống chân ngươi rồi đi.", [["Mất " + so(g), 0]]);
      }
      G.luot(undefined, { im: 1 });
      const _w = Q.dau ? Q.dau(lv, p, "nqChon", [k, id, c, x]) : may(coDanh(lv)); if (_w === null) return S().canh; if (_w) {
        tc("thien", -2);
        return kq("Trận đánh ngắn. Người cuối cùng bỏ chạy, ngoái lại nhìn ngươi như nhìn tai hoạ.", G.ap("lt+" + Math.round(150 * gia()) + " xp+20"));
      }
      l.mau = Math.min(l.mau, 0.35);
      return kq("Ngươi thua, bị đánh tới gãy xương. Họ coi như đã trả xong thù, bỏ đi.", [["Bị thương", 0]]);
    }
    if (k === "toque") {
      if (c === "ve") {
        l.vv.atk = (l.vv.atk || 0) + 4;
        l.vv.hp = (l.vv.hp || 0) + 4;
        l.lt += Math.round(500 * gia());
        tc("ngao", 4);
        gieo("giaquy", ri(3, 6));
        return kq("Từ đường rộng như một toà thành. Lão tổ đặt tay lên đầu ngươi, truyền vào một luồng huyết khí nóng rực. \"Từ nay ngươi họ của ta.\"", [["Có gia tộc lớn chống lưng", 1], ["Công kích, khí huyết +4%", 1]]);
      }
      tc("ngao", 6);
      return kq("Ngươi bước qua họ. \"Ba đời các người không tìm. Giờ ta không cần.\"", [["Ngạo nghễ", 1]]);
    }
    if (k === "coduyen") {
      const lv = +x;
      if (c === "tranh") {
        G.luot(undefined, { im: 1 });
        const _w = Q.dau ? Q.dau(lv, { ten: "Kẻ tranh cơ duyên", tam: "cuong" }, "nqChon", [k, id, c, x]) : may(coDanh(lv)); if (_w === null) return S().canh; if (_w) {
          tc("ngao", 3);
          l.danhvong += 5;
          return kq("Ba kẻ kia nằm la liệt. Cơ duyên thuộc về ngươi, trọn vẹn.", G.ap("xp+60 lt+300 do:r1 sach:r danhvong+3"));
        }
        l.mau = Math.min(l.mau, 0.35);
        return kq("Ngươi thua, nhưng trong lúc hỗn loạn vẫn kịp vơ được một phần.", [["Bị thương", 0], ...G.ap("xp+30 do:r")]);
      }
      if (c === "chia") {
        tc("tin", 5);
        tc("liem", 3);
        return kq("Bốn người chia nhau, không ai đổ máu. Kẻ mạnh nhất chắp tay với ngươi: \"Sau này có việc, cứ gọi.\"", G.ap("xp+45 lt+180 do:r1"));
      }
      tc("tin", -5);
      tc("liem", -4);
      if (may(40)) gieo("baothu", ri(1, 3), { ten: "kẻ mất cơ duyên" });
      return kq("Họ đánh nhau tới kiệt sức. Ngươi bước vào, lấy hết, đi ra. Có một đôi mắt nhìn theo ngươi từ bụi rậm.", G.ap("xp+60 lt+320 do:r1 sach:r"));
    }
    if (k === "cd") {
      const loai = id,
        h = n.cd[loai] || 0;
      if (c === "len") {
        const v = cd(loai, h < 20 ? 18 : 13),
          mu = Q.muc(v),
          ch = [];
        if (loai === "sac") {
          tc("tinh", 6);
          ch.push(...G.ap("xp+" + (80 - mu * 10)));
          l.tuoi += mu >= 3 ? ri(1, 4) : 0;
          if (v >= 50 && may(30) && (l.nen === undefined ? 2 : l.nen) > 0) {
            l.nen = (l.nen === undefined ? 2 : l.nen) - 1;
            ch.push(["Nền móng rạn thêm một bậc", 0]);
          }
        } else if (loai === "tai") {
          tc("liem", -5);
          ch.push(...G.ap("lt+" + Math.round((180 + mu * 60) * gia())));
        } else if (loai === "quyen") {
          tc("ngao", 4);
          const ph = x && W.pheId(x);
          if (ph) ph.qh = kep((ph.qh || 0) + 15, -100, 100);
          l.danhvong += 3;
          ch.push(...G.ap("lt+" + Math.round(150 * gia())), ["Danh vọng +3", 1]);
          l.tuoi += mu >= 3 ? ri(1, 3) : 0;
        } else if (loai === "thu") {
          tc("thien", -4);
          l.vv.atk = (l.vv.atk || 0) + (mu <= 3 ? 1 : 0);
          ch.push(["Ra đòn ác hơn", 1]);
        } else if (loai === "bac") {
          const g = Math.round((120 + mu * 80) * gia());
          if (may(45 - mu * 5)) {
            l.lt += g * 2;
            ch.push(["Thắng " + so(g * 2) + " linh thạch", 1]);
          } else {
            const mat = Math.min(l.lt, g);
            l.lt -= mat;
            if (mat < g) l.no = (l.no || 0) + (g - mat);
            ch.push(["Thua " + so(g), 0], ...(mat < g ? [["Mắc nợ sòng", 0]] : []));
          }
        } else if (loai === "danh") {
          tc("ngao", 5);
          l.danhvong += 4;
          ch.push(["Danh vọng +4", 1]);
          l.tuoi += mu >= 3 ? ri(1, 2) : 0;
        }
        gieo("keo", 1 + rnd() * 2, { cd: loai });
        ch.push([CD[loai].ten + ": " + Q.MUC[mu], mu < 3]);
        if (mu >= 3 && h < 40) tieng("Người ta bắt đầu nói " + l.ten + " sa vào " + CD[loai].ten.toLowerCase() + ".");
        const canh2 = mu >= 4 ? " Có lúc ngươi quên mất mình tu đạo để làm gì." : mu >= 3 ? " Cái được thì thấy ngay. Cái mất thì lặng lẽ." : "";
        return kq(
          { sac: "Đèn hoa, tiếng đàn, rồi đèn tắt.", tai: "Linh thạch chảy về như nước.", quyen: "Ngươi ngồi vào chiếc ghế ấy. Nó êm hơn ngươi tưởng.", thu: "Hận thù chảy trong kinh mạch, nóng như dung nham.", bac: "Xúc xắc lăn trên mặt bàn ngọc. Cả sòng nín thở.", danh: "Tiếng hoan hô vang tới tận nửa đêm." }[loai] + canh2,
          ch,
          { bg: loai === "thu" ? "muagat" : "nhacu" },
        );
      }
      if (c === "nhin") {
        cd(loai, -9);
        if (h > 9) gieo("keo", ri(2, 4), { cd: loai });
        return kq("Ngươi ngồi thiền suốt đêm. Hơi khó thở, nhưng sáng ra thấy đầu óc trong hơn.", [["Đạo tâm lành lại một chút", 1]]);
      }
      if (c === "doan") {
        n.cd[loai] = 0;
        l.xp = Math.max(0, l.xp - 25);
        if (loai === "sac") {
          n.ny.forEach((q) => {
            const p2 = W.ngId(q);
            if (p2) W.themQh(p2, -30);
          });
          n.ny = [];
          if (n.da.hophoan) gieo("baothu", ri(1, 3), { ten: "Hợp Hoan Tông" });
        }
        if (loai === "bac" && l.no) gieo("baothu", ri(1, 2), { ten: "chủ sòng Kim Thiềm" });
        return kq("Ngươi dứt ra. Mất cái đang có, mất cả một phần tu vi để ổn lại đạo tâm. Nhưng con đường phía trước sáng lại.", [["Thoát khỏi " + CD[loai].ten.toLowerCase(), 1]]);
      }
      if (c === "tay") {
        n.cd[loai] = 0;
        if (loai === "sac") n.ny = [];
        if (l.t > 0) l.t--;
        l.xp = 0;
        l.tuoi += Math.round(G.thoMax() * 0.08);
        tieng(l.ten + " bế tử quan, bỏ hết làm lại.");
        return kq("Bảy ngày bảy đêm trong động tối. Thứ ngươi buông ra nặng hơn mọi thứ ngươi từng cầm. Ngươi yếu đi, già đi, nhưng lần đầu sau nhiều năm, đầu óc ngươi là của ngươi.", [["Rớt một tiểu cảnh giới, hao thọ", 0], ["Thoát ra được", 1]]);
      }
      return kq("Ngươi quay đi. Không ai giữ.", [["Giữ được mình", 1]]);
    }
    if (k === "ny") {
      if (!p) return kq("Người đã đi.", []);
      if (c === "ok") {
        n.ny.push(p.id);
        p.nguoiTinh = 1;
        W.themQh(p, 40);
        tc("tinh", 8);
        cd("sac", 12);
        gieo("nhong", ri(1, 2));
        if (n.ny.length >= 3) tieng("Hậu viện nhà " + l.ten + " đông như hội.");
        return kq("Từ hôm đó, có người đợi ngươi về mỗi tối.", [[p.ten + " theo ngươi", 1], ["Mỹ sắc: " + Q.MUC[Q.muc(n.cd.sac)], Q.muc(n.cd.sac) < 3]], { bg: "nhacu" });
      }
      tc("tinh", -4);
      W.themQh(p, -10);
      return kq(p.ten + " cúi đầu, cất túi thơm vào tay áo, đi rất nhanh.", []);
    }
    if (k === "nhong") {
      const q = x && W.ngId(x);
      if (!p) return kq("Người đã đi.", []);
      gieo("nhong", ri(1, 2) * (n.ny.length >= 3 ? 0.5 : 1));
      if (c === "chieu" || c === "do") {
        const thang = c === "do" ? 6 : 3;
        l.tuoi += thang / 12;
        l.xp = Math.max(0, l.xp - (c === "do" ? 25 : 12));
        W.themQh(p, 10);
        if (q) W.themQh(q, 5);
        cd("sac", 4);
        return kq(c === "do" ? "Ngươi dỗ người này, xin lỗi người kia, hứa với cả hai. Sáu tháng trôi qua không biết đi đâu." : "Ngươi chiều theo. Vài tháng trôi qua êm ả, bàn thiền phủ một lớp bụi mỏng.", [["Mất " + thang + " tháng, tu vi hao", 0], [p.ten + " vui", 1]], { bg: "nhacu" });
      }
      if (c === "mac") {
        W.themQh(p, -18);
        if (W.qh(p) < 0 || may(30)) {
          n.ny = n.ny.filter((z) => z !== p.id);
          p.nguoiTinh = 0;
          cd("sac", -10);
          if (p.tam === "gian" || p.tam === "ngao") gieo("baothu", ri(2, 5), { ten: p.ten });
          return kq(p.ten + " đi rồi, mang theo cả chiếc trâm ngươi tặng. Ngươi bế quan được trọn một mùa, mà vẫn thấy thiếu.", [[p.ten + " bỏ đi", 0]]);
        }
        return kq(p.ten + " không nói gì, đóng cửa rất mạnh.", [[p.ten + " giận", 0]]);
      }
      if (c === "chon") {
        if (q) {
          n.ny = n.ny.filter((z) => z !== q.id);
          q.nguoiTinh = 0;
          W.themQh(q, -50);
          gieo("baothu", ri(2, 6), { ten: q.ten });
        }
        cd("sac", -6);
        return kq((q ? q.ten : "Người kia") + " đi trong đêm, không ngoái lại. Có những người đi rồi sẽ quay lại, không phải để yêu.", [[p.ten + " ở lại", 1], [(q ? q.ten : "Người kia") + " mang oán", 0]]);
      }
      n.ny = n.ny.filter((z) => z !== p.id);
      p.nguoiTinh = 0;
      W.themQh(p, -25);
      cd("sac", -12);
      return kq("Nói xong câu ấy, ngươi thấy cổ họng mình khô khốc. " + p.ten + " khóc, rồi gật đầu.", [["Chia tay " + p.ten, 0]]);
    }
    return kq("Chuyện đã qua.", []);
  };
  // hạt mầm phụ
  MOI.kethulao = () => {
    const lv = Math.min(79, lvTa() + ri(1, 4));
    gieo("baothu", 0, { ten: "kẻ đã giết lão nhân" });
    return MOI.baothu({ ten: "kẻ đã giết lão nhân trong hang" });
  };
  MOI.oan = () => {
    tc("thien", -2);
    hang({ k: "kq", bg: "muagat", txt: "Đêm nào cũng mơ thấy cái nhìn trong hang. Linh khí vào người cứ lấn cấn như có cát.", ch: [["Tâm ma nhẹ", 0], ...G.ap("xp-20")] });
    return true;
  };
  MOI.giaquy = () => {
    hang({ k: "kq", bg: "vankiem", txt: "Thư từ gia tộc: hai nhà thù truyền kiếp đang đánh nhau ở biên giới. Gia quy viết rõ, người mang huyết mạch phải ra trận.", ch: [["Gia tộc cần ngươi", 0], ...G.ap("lt+" + Math.round(200 * gia()))] });
    return true;
  };

  /* ---------- nhịp nảy mầm hằng năm ---------- */
  Q.nam = function (k) {
    const l = L(),
      t = T();
    if (!l || !t || t.bc) return;
    const n = nq();
    n.nam += k || 1;
    // cái giá thầm lặng của cám dỗ: thời gian, tu vi, thọ nguyên
    const nam = Math.min(3, k || 1);
    if ((n.cd.sac || 0) >= 40) {
      l.tuoi += 0.4 * nam * (1 + n.ny.length * 0.3);
      l.xp = Math.max(0, l.xp - 6 * nam);
    }
    if ((n.cd.tai || 0) >= 40 || (n.cd.quyen || 0) >= 40 || (n.cd.danh || 0) >= 40) {
      l.xp = Math.max(0, l.xp - 4 * nam);
      l.tuoi += 0.2 * nam;
    }
    if ((n.cd.thu || 0) >= 50) tc("thien", -1);
    // không chạm vào thì cám dỗ nguội dần
    for (const q in n.cd) if (n.cd[q] > 0 && !n.moi.some((m) => m.k === "keo" && m.cd === q)) n.cd[q] = Math.max(0, n.cd[q] - 2 * nam);
    if ((n.cd.bac || 0) >= 40 && may(30 * nam)) l.no = (l.no || 0) + Math.round(80 * gia());
    if (S().hang.length > 2) return;
    // mầm đã tới hạn
    const toi = n.moi.filter((m) => m.den <= n.nam);
    if (toi.length) {
      const m = toi[0];
      n.moi = n.moi.filter((q) => q !== m);
      try {
        const n0 = S().hang.length, c0 = S().canh;
        if (MOI[m.k] && MOI[m.k](m)) {
          n.lan = n.nam;
          /* nói rõ vì sao chuyện này tới */
          const vi = viSao(m);
          if (vi) { for (let i = n0; i < S().hang.length; i++) S().hang[i].vi = vi; if (S().canh && S().canh !== c0) S().canh.vi = vi; }
          return;
        }
      } catch (e) {}
    }
    if (SK.coduyen.dk() && may(60 * Math.min(2, k || 1))) {
      if (SK.coduyen.mo()) {
        n.lan = n.nam;
        return;
      }
    }
    if (n.lan && n.nam - n.lan < 1.5) return;
    if (!may(22 * Math.min(3, k || 1))) return;
    const ds = Object.keys(SK).filter((x) => {
      try {
        return SK[x].dk();
      } catch (e) {
        return false;
      }
    });
    if (!ds.length) return;
    let s = ds.reduce((a, x) => a + SK[x].w(), 0) * rnd(),
      chon = ds[0];
    for (const x of ds) if ((s -= SK[x].w()) <= 0) {
      chon = x;
      break;
    }
    try {
      if (SK[chon].mo()) n.lan = n.nam;
    } catch (e) {}
  };
  const mn0 = W.motNam;
  W.motNam = function (k) {
    const r = mn0.apply(this, arguments);
    try {
      Q.nam(k || 1);
    } catch (e) {
      if (typeof process !== "undefined" && process.env && process.env.TMLOI) throw e;
    }
    return r;
  };

  /* ---------- thiên hạ nói gì về ngươi ---------- */
  Q.loiDon = function () {
    const l = L(),
      n = nq(),
      c = n.tc,
      o = [];
    const gt = l.gt === "f" ? "nàng" : "hắn";
    if (c.thien >= 40) o.push("Dân các làng nói " + gt + " là người tốt, có khi tốt tới dại.");
    else if (c.thien <= -40) o.push("Người ta lấy tên " + gt + " ra doạ trẻ con nín khóc.");
    if (c.liem <= -30) o.push("Dân buôn dặn nhau đếm tiền hai lần khi làm ăn với " + gt + ".");
    else if (c.liem >= 30) o.push("Người ta bảo của rơi trước mặt " + gt + " thì cứ yên tâm.");
    if (c.tin <= -30) o.push("Lời " + gt + " hứa, người khôn không ai tin.");
    else if (c.tin >= 30) o.push("Một lời của " + gt + " nặng hơn khế ước.");
    if (c.ngao >= 35) o.push("Đám thiếu chủ các nhà ghét " + gt + " ra mặt, vì " + gt + " chẳng coi ai ra gì.");
    else if (c.ngao <= -35) o.push(gt[0].toUpperCase() + gt.slice(1) + " ít nói, ít khoe, nhiều người không biết " + gt + " mạnh tới đâu.");
    if (c.tinh >= 35) o.push("Chuyện tình của " + gt + " được kể ở mọi tửu lâu, mỗi nơi một phiên bản.");
    const sau = Object.keys(CD).filter((k) => Q.muc(n.cd[k] || 0) >= 3);
    if (sau.includes("sac")) o.push("Người ta tiếc cho " + gt + ": một mầm tốt chìm trong chăn gối, quên cả đường tu.");
    if (sau.includes("tai")) o.push("Giới buôn gọi " + gt + " là thần tài. Giới tu thì không còn nhắc tới.");
    if (sau.includes("quyen")) o.push(gt[0].toUpperCase() + gt.slice(1) + " ngồi trên cao, quanh " + gt + " toàn người nói lời dễ nghe.");
    if (sau.includes("thu")) o.push("Người ta tránh đường khi thấy " + gt + ", mắt " + gt + " đỏ như kẻ sắp tẩu hoả.");
    if (sau.includes("bac")) o.push("Sòng Kim Thiềm để sẵn một ghế riêng cho " + gt + ".");
    if (sau.includes("danh")) o.push("Ai cũng biết tên " + gt + ". Không ai biết " + gt + " tu tới đâu.");
    if ((l.acdanh || 0) >= 40) o.push("Trên các cổng thành có dán tranh " + gt + ", bên dưới ghi giá.");
    if ((l.danhvong || 0) >= 60) o.push("Tên " + gt + " được khắc trên bia đá đầu đường.");
    if (!o.length) o.push("Thiên hạ chưa biết " + gt + " là ai. Chuyện của " + gt + " còn đang được viết.");
    return o;
  };
  Q.dongMuc = function (esc) {
    const l = L(),
      n = nq(),
      vg = G.vuong();
    const toi = n.moi.filter((m) => m.den - n.nam <= 1.2 && ["hen3", "tobao", "baothu", "mamon"].includes(m.k));
    let tx;
    if (l.r >= 19 && G.viecChuong()) return '<button class="hmuc nong" data-a="lamChuong"><small>Đỉnh của vạn giới</small>Quyết định sau cùng</button>';
    if (toi.length) {
      const m = toi[0];
      tx = { hen3: "Sắp tới ngày hẹn ba năm", tobao: "Người nhà thiếu chủ đang tới đòi công đạo", baothu: "Có kẻ đang tìm ngươi báo thù", mamon: "Có người sắp gõ cửa lúc nửa đêm" }[m.k];
    } else if (Object.keys(CD).some((k) => (n.cd[k] || 0) >= 40)) {
      const k = Object.keys(CD).sort((a, b) => (n.cd[b] || 0) - (n.cd[a] || 0))[0];
      tx = CD[k].ten + ": " + Q.MUC[Q.muc(n.cd[k])].toLowerCase() + ", đạo tâm đang mòn";
    }
    else tx = vg === "" ? "Có thể độ kiếp" : l.t < 3 ? "Tu tới " + D.T[3] + ", rồi độ kiếp" : "Đầy tu vi rồi độ kiếp";
    const tn = root.TKTT ? root.TKTT.ngan() : Q.loiDon()[0];
    return '<button class="hmuc' + (toi.length ? " nong" : "") + '" data-a="moTo|chuong"><small>' + esc(tn.length > 46 ? tn.slice(0, 44) + "…" : tn) + "</small>" + esc(tx) + "</button>";
  };

  Q.ui = function (U) {
    const { esc, so, gap } = U;
    U.TO.chuong = function () {
      const l = L(),
        n = nq(),
        c = n.tc;
      const truc = Object.keys(TRUC)
        .map((k) => {
          const v = c[k] || 0,
            nh = Math.abs(v) < 18 ? "Chưa rõ" : TRUC[k][v > 0 ? 1 : 0];
          return (
            '<div class="trc"><span' + (nh === TRUC[k][0] ? ' class="on"' : "") + ">" + TRUC[k][0] + '</span><u><i style="left:' + Math.round((v + 100) / 2) + '%"></i></u><span' + (nh === TRUC[k][1] ? ' class="on"' : "") + ">" + TRUC[k][1] + "</span></div>"
          );
        })
        .join("");
      const hh = Object.keys(CD)
        .filter((k) => (n.cd[k] || 0) > 0)
        .map((k) => {
          const mu = Q.muc(n.cd[k]);
          return (
            '<p class="gt"><b>' +
            CD[k].ten +
            ": " +
            Q.MUC[mu].toLowerCase() +
            ".</b> " +
            (mu >= 4
              ? "Độ kiếp gần như vô vọng, ngày tháng và thọ nguyên trôi đi. Đời ngươi đang bị phí bỏ."
              : mu >= 3
                ? "Phá đại cảnh giới khó hơn hẳn, tu vi và thọ nguyên hao dần. Còn quay đầu được."
                : "Cái được thấy ngay, cái giá còn nhỏ. Dừng bây giờ thì chưa mất gì.") +
            (k === "sac" && n.ny.length ? " Đang có " + n.ny.length + " người bên cạnh." : "") +
            "</p>"
          );
        })
        .join("");
      const mam = n.moi
        .map((m) => ({ hen3: "Trận hẹn ba năm còn chờ", hoihan: "Có người năm xưa vẫn nhớ ngươi", tobao: "Người nhà thiếu chủ chưa bỏ qua", traon: "Có người còn nợ ngươi một mạng", baothu: "Có kẻ đang tìm ngươi", phanboi: "Người anh em kết nghĩa vẫn ở bên", mamon: "Một mối tình chưa xong với ma đạo", lo: "Một lời nói dối chưa bị lộ", toque: "Huyết mạch trong người đang gọi", keo: "Cám dỗ vẫn chờ", nhong: "Có người đang đợi ngươi về" }[m.k]))
        .filter(Boolean);
      return [
        "Tiếng tăm",
        "<h3>Thiên hạ nói về ngươi</h3>" +
          Q.loiDon()
            .map((x) => "<p>" + esc(x) + "</p>")
            .join("") +
          (hh ? "<h3>Cám dỗ</h3>" + hh : "") +
          "<h3>Tính cách</h3>" +
          truc +
          (mam.length ? "<h3>Chuyện còn dang dở</h3><p class=\"gt\">" + [...new Set(mam)].map(esc).join(". ") + ".</p>" : "") +
          (n.tieng.length ? gap("nqt", "Lời đồn", n.tieng.slice(0, 10).map((x) => '<p class="gt">' + (x[2] ? "Năm " + so(x[2]) + ": " : "") + esc(x[1]) + "</p>").join("")) : "") +
          "§SU§",
      ];
    };
  };
  (root.TKMOD = root.TKMOD || []).push((U) => Q.ui(U));

  Q.SK = SK;
  Q.MOI = MOI;
  Q.lua = lua;
  Q.cn = cn;
  Q.pheLon = pheLon;
  Q.nguoiMoi = nguoiMoi;
  root.TKNQ = Q;
  if (typeof module !== "undefined") module.exports = Q;
})(typeof window !== "undefined" ? window : globalThis);
