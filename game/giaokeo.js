/* Thiên Khuyết: Giao kèo với trời.
   Tu càng cao càng mất mình. Mỗi lần qua đại cảnh giới từ Kết Đan trở lên, trời ra ba giá (trong 12 thứ) để người chơi chọn một, hoặc chọn giữ mình (khó hơn, thọ nguyên ngắn hơn, mở kết cục riêng).
   Chân dung thêm mảng khuyết viền rách bằng lớp phủ SVG/CSS, không đụng file mặt. */
(function (root) {
  "use strict";
  const G = root.TKG || require("./engine.js"),
    W = root.TKW || G.W || require("./gioi.js"),
    D = root.TKD || require("./data.js"),
    X = root.TKX || require("./truyen.js");

  const S = () => G.state && G.state(),
    L = () => (S() && S().L) || null,
    rnd = () => (G.rnd ? G.rnd() : Math.random()),
    pick = (a) => a[Math.floor(rnd() * a.length)],
    kep = (x, a, b) => Math.max(a, Math.min(b, x)),
    so = (x) => (G.so ? G.so(x) : String(Math.round(x))),
    loi = (e) => {
      if (typeof process !== "undefined" && process.env && process.env.TMLOI) throw e;
      else if (root.TKLT && root.TKLT.ghiLoi) root.TKLT.ghiLoi(e, "giao kèo");
    };

  const H = {};
  const MOC_BAT_DAU = 2; /* từ Kết Đan trở lên */

  /* ---------- 12 thứ có thể bán cho trời ---------- */
  const MON = [
    {
      id: "vigiac",
      ten: "Vị giác",
      gia: "Quán trà, cháo trọ, đan dược hết còn vị",
      mat: "Lưỡi chẳng còn biết đắng, ngọt, mặn, cay.",
      st: { dan: -5, atk: 4, xp: 5 },
      nhan: "Mất vị giác",
    },
    {
      id: "tennguoi",
      ten: "Tên của một người",
      gia: "Lời thoại và nhân mạch gọi người ấy là \"người kia\"",
      mat: "Một cái tên trôi tuột khỏi môi, không tài nào gọi lại.",
      st: { van: 3, atk: 3 },
      nhan: "Quên một cái tên",
    },
    {
      id: "tiengkhoc",
      ten: "Tiếng khóc của con",
      gia: "Cảnh tang chỉ còn một dòng, phòng sinh lặng ngắt",
      mat: "Tai không còn bắt được tiếng nức nở hay tiếng khóc đầu đời.",
      st: { giam: 3, atk: 4 },
      nhan: "Mất tiếng khóc",
    },
    {
      id: "kyuc",
      ten: "Một ký ức đầu đời",
      gia: "Mờ nhoè gốc gác, xuất thân và dòng nhật ký đầu",
      mat: "Chẳng còn nhớ nổi ngày đầu tiên rời nhà đi tìm đạo.",
      st: { xp: 7 },
      nhan: "Mờ ký ức đầu đời",
    },
    {
      id: "giacmo",
      ten: "Giấc mơ",
      gia: "Bế quan, ngủ trọ không còn mộng mị hay điềm báo",
      mat: "Nhắm mắt là tối đen như mực, mở mắt là trời đã sáng.",
      st: { lkh: 4, xp: 3 },
      nhan: "Không còn giấc mơ",
    },
    {
      id: "muoi_nam_lu",
      ten: "Mười năm bên đạo lữ",
      gia: "Tuổi tăng thêm tới 10 năm, tình nghĩa vơi một khúc",
      mat: "Mười năm đáng lẽ ngồi cạnh nhau bị xé khỏi sổ đời.",
      st: { atk: 5, mi: -3 },
      nhan: "Khuyết mười năm duyên",
    },
    {
      id: "thinhgiac",
      ten: "Thính giác",
      gia: "Gió, chim, sấm và tiếng cười đều lặng đi một nửa",
      mat: "Thế gian từ nay như chìm dưới mặt nước sâu.",
      st: { bao: 4, ne: 2 },
      nhan: "Tai lặng nửa phần",
    },
    {
      id: "khuygiac",
      ten: "Khứu giác",
      gia: "Thuốc không thơm, mưa không mùi, luyện đan khó hơn",
      mat: "Chỉ còn thấy khói bay, không biết thơm hay khét.",
      st: { dan: -5, giam: 3 },
      nhan: "Mất khứu giác",
    },
    {
      id: "sacmau",
      ten: "Sắc màu",
      gia: "Trời đất ngả xám như mực tàu, cầu vồng hết màu",
      mat: "Mọi thứ trước mắt chỉ còn đậm nhạt của tro và mực.",
      st: { bao: 5, bst: 10 },
      nhan: "Mắt chỉ thấy mực và tro",
    },
    {
      id: "bongdang",
      ten: "Bóng dưới chân",
      gia: "Người đời e ngại kẻ không bóng, mị lực giảm",
      mat: "Giữa trưa nắng, dưới chân ngươi phẳng lặng không còn bóng.",
      st: { ne: 5, mi: -6 },
      nhan: "Không còn cái bóng",
    },
    {
      id: "hoiam",
      ten: "Hơi ấm",
      gia: "Trà ấm thành nguội, tay luôn lạnh khiến người thân rùng mình",
      mat: "Nắng trưa hay bàn tay người thương đều chỉ còn lạnh.",
      st: { giam: 4, loikiep: 5 },
      nhan: "Tay lạnh như đá",
    },
    {
      id: "nuocmat",
      ten: "Nước mắt",
      gia: "Mắt khô trước cảnh tang, lời nói trở nên lạnh lẽo",
      mat: "Từ nay chẳng còn biết khóc, chẳng còn biết buồn.",
      st: { bao: 6, atk: 5, mi: -5 },
      nhan: "Mắt khô không lệ",
    },
  ];
  const MON_MAP = Object.fromEntries(MON.map((m) => [m.id, m]));
  H.MON = MON;

  /* ---------- 4 kết cục phụ thuộc vào giao kèo ---------- */
  const KET_GK = {
    nguyenven: [
      "Người còn nguyên vẹn",
      "Ngươi đi tới đỉnh mà vẫn nhớ vị chén trà nguội, nhớ tiếng khóc đầu tiên, nhớ tên từng người đã khuất. Trời không lấy được mảnh nào. Trên chỗ cao vắng, ngươi ngồi xuống cười — lần này là tiếng cười của chính ngươi.",
    ],
    rongkhong: [
      "Cái vỏ rỗng lên trời",
      "Tới ngày ngoái lại, thiên kiếp chẳng còn biết đánh vào đâu. Những gì làm nên ngươi đều nằm rải rác trong trí nhớ của người khác. Một cái bóng không mùi, không vị, không tên lặng lẽ bước qua vết nứt trên trời.",
    ],
    quenten: [
      "Người đi tìm tên",
      "Ngươi thành danh khắp thiên hạ, chỉ có điều đứng trước một khuôn mặt quen thuộc mà chẳng gọi nổi tên. Suốt phần đời còn lại, ngươi vẫn hỏi từng quán trà xem năm xưa mình đã bỏ quên ai.",
    ],
    khuyetmot: [
      "Mảnh trăng khuyết",
      "Tu càng cao, mỗi lần quay đầu lại thấy mình thiếu mất một góc. Đổi lại mấy bước đường trời, ngươi để rơi vài mảnh người. Trời giữ phần khuyết ấy, còn ngươi giữ phần còn lại.",
    ],
  };
  H.KET_GK = KET_GK;

  const GIU_THAY_PHU = [
    "bà chủ quán trà đầu ngõ",
    "cây thông già sau động phủ",
    "mặt giếng cạn dưới chân núi",
    "người đánh xe không rõ tên",
    "ngọn đèn dầu trên bệ cửa",
    "con quạ đứng trên mái ngói",
    "tấm bia đá phủ rêu ở cổng thành",
    "chiếc chuông gió treo trước hiên",
  ];

  /* ---------- sổ giao kèo của đời hiện tại và qua nhiều kiếp ---------- */
  const soGk = (H.so = () => {
    const l = L();
    if (!l) return { ban: [], giu: 0, moc: 0, ket: null };
    if (!l.gk || typeof l.gk !== "object") {
      /* bản lưu cũ: đặt moc = l.r hiện tại để không ập ra nhiều giao kèo dồn cùng lúc */
      l.gk = { ban: [], giu: 0, moc: Math.max(0, l.r || 0), ket: null };
    }
    const g = l.gk;
    if (!Array.isArray(g.ban)) g.ban = [];
    if (typeof g.giu !== "number" || !Number.isFinite(g.giu)) g.giu = 0;
    if (typeof g.moc !== "number" || !Number.isFinite(g.moc)) g.moc = Math.max(0, l.r || 0);
    return g;
  });
  const wGk = () => {
    const s = S();
    if (!s || !s.W) return { ket: {} };
    if (!s.W.gk || typeof s.W.gk !== "object") s.W.gk = { ket: {} };
    if (!s.W.gk.ket || typeof s.W.gk.ket !== "object") s.W.gk.ket = {};
    return s.W.gk;
  };
  const daBan = (H.daBan = (id) => {
    const l = L();
    return !!(l && l.gk && Array.isArray(l.gk.ban) && l.gk.ban.some((x) => x && x.id === id));
  });
  const soBan = (H.soBan = () => {
    const l = L();
    return l && l.gk && Array.isArray(l.gk.ban) ? l.gk.ban.length : 0;
  });
  const soGiu = (H.soGiu = () => {
    const l = L();
    return l && l.gk && typeof l.gk.giu === "number" ? l.gk.giu : 0;
  });
  const mucQuenTen = () => {
    const l = L();
    if (!l || !l.gk || !Array.isArray(l.gk.ban)) return null;
    return l.gk.ban.find((x) => x && x.id === "tennguoi" && x.tenGoc) || null;
  };
  H.nguoiBiQuen = mucQuenTen;

  /* ---------- chọn người thật để quên tên hoặc nhớ thay ---------- */
  function chonNguoiBiQuen() {
    const l = L();
    if (!l) return { id: "", ten: "" };
    /* ưu tiên đạo lữ còn sống (Đường Linh Nhi không bao giờ là đạo lữ) */
    const luSong = (l.lu || [])
      .filter((id) => id && id !== "linhnhi")
      .map((id) => {
        if (X.NV && X.NV[id]) return { id, ten: X.NV[id].ten, diem: 200 };
        const p = W.ngId && W.ngId(id);
        return p && !p.chet ? { id: p.id, ten: p.ten, diem: 190 } : null;
      })
      .filter(Boolean);
    if (luSong.length) return { id: luSong[0].id, ten: luSong[0].ten };
    /* tiếp theo: bằng hữu / người quen gần gũi */
    const ds = [];
    const t = W.T && W.T();
    if (t && Array.isArray(t.ng)) {
      t.ng.forEach((p) => {
        if (!p || p.chet || !p.ten) return;
        const q = W.qh ? W.qh(p) : 0;
        if (q >= 15 || p.nghia || l.ban === (p.q || p.id)) {
          ds.push({ id: p.q || p.id, ten: p.ten, diem: q + (p.nghia ? 40 : 0) });
        }
      });
    }
    if (l.ql) {
      Object.keys(l.ql).forEach((k) => {
        if (X.NV && X.NV[k] && (l.ql[k] || 0) >= 10 && !ds.some((d) => d.id === k)) {
          ds.push({ id: k, ten: X.NV[k].ten, diem: l.ql[k] });
        }
      });
    }
    if (ds.length) {
      ds.sort((a, b) => b.diem - a.diem);
      return { id: ds[0].id, ten: ds[0].ten };
    }
    /* fallback an toàn: người quen đã mở bất kỳ */
    const mo = G.moQuen ? G.moQuen() : [];
    const k = mo.find((x) => X.NV && X.NV[x]);
    if (k) return { id: k, ten: X.NV[k].ten };
    return { id: "", ten: "" };
  }

  function chonAiNhoThay(boQuaId) {
    const l = L();
    const ung = [];
    if (l) {
      (l.lu || []).forEach((id) => {
        if (id === boQuaId || id === "linhnhi") return;
        if (X.NV && X.NV[id]) ung.push(X.NV[id].ten);
        else {
          const p = W.ngId && W.ngId(id);
          if (p && !p.chet && p.ten) ung.push(p.ten);
        }
      });
      (l.de || []).forEach((d) => {
        if (d && d.ten && "de:" + d.id !== boQuaId) ung.push("đồ đệ " + d.ten);
      });
      const t = W.T && W.T();
      if (t && Array.isArray(t.ng)) {
        t.ng.forEach((p) => {
          if (!p || p.chet || !p.ten) return;
          if (p.id === boQuaId || p.q === boQuaId) return;
          const q = W.qh ? W.qh(p) : 0;
          if (q >= 20 || p.nghia) ung.push(p.ten);
        });
      }
      if (l.ql) {
        Object.keys(l.ql).forEach((k) => {
          if (k === boQuaId || !X.NV || !X.NV[k]) return;
          if ((l.ql[k] || 0) >= 10 && !ung.includes(X.NV[k].ten)) ung.push(X.NV[k].ten);
        });
      }
    }
    if (ung.length) return pick(ung);
    return pick(GIU_THAY_PHU);
  }

  /* ---------- rút 3 giá chưa bán và dựng cảnh giao kèo ---------- */
  function rut3() {
    const g = soGk();
    const co = MON.filter((m) => !g.ban.some((b) => b && b.id === m.id));
    if (!co.length) return [];
    const copy = co.slice();
    const ra = [];
    while (ra.length < 3 && copy.length) {
      const i = Math.floor(rnd() * copy.length);
      ra.push(copy.splice(i, 1)[0]);
    }
    return ra;
  }

  function taoCanh(r) {
    const ds = rut3();
    if (!ds.length) return null;
    const tenCanh = (D.R && D.R[r]) || "cảnh giới mới";
    const lua = ds.map((m) => ["Bán " + m.ten, m.gia, "gkChon", [m.id]]);
    lua.push([
      "Giữ mình, không bán",
      "Đột phá khó hơn, thọ nguyên ngắn hơn, giữ được chính mình",
      "gkGiu",
      [],
    ]);
    return {
      k: "chon",
      gk: 1,
      gkR: r,
      bg: "loi",
      vi: "Giao kèo với trời",
      txt:
        "Cửa " +
        tenCanh +
        " vừa khép lại sau lưng. Trên tầng mây vẫn còn một bàn tay mở ngửa. Ngươi bước cao thêm một bậc, trời đòi để lại một mảnh của chính mình. Ba cái giá bày sẵn trước mặt — hoặc ngươi tự gánh lấy phần khó.",
      lua,
    };
  }
  H.taoCanh = taoCanh;

  /* ---------- chọn bán hoặc giữ mình ---------- */
  G.gkChon = function (id) {
    const l = L();
    const m = MON_MAP[id];
    if (!l || !m) return G.tiep();
    const g = soGk();
    if (g.ban.some((x) => x && x.id === id)) return G.tiep();

    let nguoiId = "",
      tenGoc = "";
    if (id === "tennguoi") {
      const ng = chonNguoiBiQuen();
      nguoiId = ng.id;
      tenGoc = ng.ten;
    }
    const aiNho = chonAiNhoThay(nguoiId);
    const nam = G.namTg ? G.namTg() : 0;
    const muc = {
      id,
      ten: m.ten,
      r: l.r || 0,
      aiNho,
      nam,
      ...(nguoiId ? { nguoiId } : {}),
      ...(tenGoc ? { tenGoc } : {}),
    };
    g.ban.push(muc);
    g.moc = Math.max(g.moc, l.r || 0);

    const ch = [
      ["Đã trả cho trời: " + m.ten, 0],
      ["Giữ thay: " + aiNho, 1],
    ];

    /* hệ quả tức thì theo từng món */
    if (id === "muoi_nam_lu") {
      const mx = G.thoMax ? G.thoMax() : 1e12;
      const them = mx > 1e11 ? 10 : Math.max(0, Math.min(10, Math.floor(mx - l.tuoi - 2)));
      if (them > 0) {
        l.tuoi += them;
        ch.push(["Tuổi +" + so(them) + " năm", 0]);
      }
      if (Array.isArray(l.lu) && l.lu.length) {
        l.lu.forEach((lid) => {
          if (lid === "linhnhi") return;
          if (X.NV && X.NV[lid] && l.ql) l.ql[lid] = Math.max(-100, (l.ql[lid] || 0) - 18);
          else {
            const p = W.ngId && W.ngId(lid);
            if (p && !p.chet && W.themQh) W.themQh(p, -18);
          }
        });
        ch.push(["Tình nghĩa với đạo lữ vơi đi", 0]);
      } else {
        ch.push(["Mười năm duyên phận hoá thành sương", 0]);
      }
    } else if (id === "kyuc") {
      if (Array.isArray(l.su) && l.su.length) {
        l.su[0] = [l.su[0][0], "Mực loang trên giấy. Chẳng nhớ mình đã từ đâu tới.", l.su[0][2] || 1, l.su[0][3] || 0];
      }
      ch.push(["Dòng đầu tiên trong đời đã nhoè", 0]);
    } else if (id === "bongdang") {
      if (Array.isArray(l.tin)) {
        l.tin.unshift("Người ta đồn " + (l.dao || l.ten) + " đứng giữa trưa nắng mà dưới chân không có bóng.");
        l.tin.length = Math.min(14, l.tin.length);
      }
    } else if (id === "tennguoi" && tenGoc) {
      ch.push(["Từ nay gọi người ấy là \"người kia\"", 0]);
    }

    if (G.ghi) G.ghi("Giao kèo với trời: bán " + m.ten + ", để " + aiNho + " nhớ thay.");

    const loiSau =
      id === "tennguoi" && tenGoc
        ? "Một khoảng lặng trùm xuống thức hải. Ngươi còn nhớ ánh mắt ấy, nhớ dáng vai ấy, chỉ riêng hai ba chữ cái từng gọi thành tên thì bay mất. Từ nay ngươi chỉ có thể gọi \"người kia\". Nghe đâu " + aiNho + " sẽ nhớ thay ngươi."
        : id === "tiengkhoc"
          ? "Tiếng gió ngoài trời bỗng dịu xuống, rồi im hẳn như bị ai đậy nắp. Ngươi vẫn nhớ thế nào là khóc, chỉ là chẳng còn nghe nổi tiếng ấy nữa. Có người khẽ cất phần thanh âm đó giùm ngươi: " + aiNho + "."
          : id === "vigiac"
            ? "Ngươi thử chạm đầu lưỡi vào môi. Không ngọt, không đắng, không mặn. Từ hôm nay, chén trà nóng hay bát thuốc đắng cũng như nước lã. " + m.mat + " Phần vị còn sót lại, " + aiNho + " giữ thay ngươi."
            : m.mat + " Trên sổ trời hiện thêm một dấu khuyết. Kể từ hôm nay, " + aiNho + " sẽ giữ thay thứ ngươi vừa đánh rơi.";

    return G.kq(loiSau, ch, { bg: "muagat", vi: "Giao kèo với trời" });
  };

  G.gkGiu = function () {
    const l = L();
    if (!l) return G.tiep();
    const g = soGk();
    g.giu = (g.giu || 0) + 1;
    g.moc = Math.max(g.moc, l.r || 0);
    if (G.ghi) G.ghi("Trước cửa " + ((D.R && D.R[l.r]) || "cảnh giới mới") + ", ngươi không bán thứ gì cho trời.");
    const satTang = Math.min(100, g.giu * 16);
    const thoGiam = Math.min(42, g.giu * 8);
    return G.kq(
      "Ngươi khép lòng bàn tay lại, quay lưng trước cái giá của trời. Mây trên đầu trầm xuống một tấc. Con đường phía trước sẽ dài và dốc hơn, thiên lôi cũng nặng tay hơn, nhưng trong gương vẫn là chính ngươi.",
      [
        ["Giữ mình thành công (" + g.giu + " lần)", 1],
        ["Thiên lôi nặng hơn +" + satTang + "%", 0],
        ["Thọ nguyên ngắn hơn −" + thoGiam + "%", 0],
      ],
      { bg: "loi", vi: "Giữ mình trước trời" },
    );
  };

  /* ---------- biến đổi chữ thật theo những thứ đã bán (idempotent!) ---------- */
  const thayTenQuen = (s) => {
    const q = mucQuenTen();
    if (!q || !q.tenGoc || typeof s !== "string") return s;
    const escRe = q.tenGoc.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(escRe, "g");
    return s.replace(re, (m, off, full) => {
      if (off === 0) return "Người kia";
      const prev = full.slice(Math.max(0, off - 3), off);
      if (/[.!?]["”']?\s+$/.test(prev) || /^\s*$/.test(prev)) return "Người kia";
      return "người kia";
    });
  };

  function doiChu(txt) {
    if (typeof txt !== "string" || !txt) return txt;
    const l = L();
    if (!l || !l.gk || !Array.isArray(l.gk.ban) || !l.gk.ban.length) return txt;
    let s = txt;
    if (daBan("tennguoi")) s = thayTenQuen(s);
    if (daBan("vigiac")) {
      s = s
        .replace(/cháo hơi mặn/gi, "cháo trắng nhạt như nước")
        .replace(/Trà thì ngon\./g, "Trà chỉ còn hơi nước.")
        .replace(/Rượu ngon/g, "Rượu không còn vị")
        .replace(/Bánh rất ngon/g, "Bánh chẳng rõ vị gì")
        .replace(/hạt dưa thì mốc/gi, "hạt dưa vô vị")
        .replace(/còn cho thêm một gói mứt/g, "còn gói cho thứ gì đó trông như mứt")
        .replace(/hết ấm trà/g, "hết ấm nước nóng")
        .replace(/Trà cũng khá ngon\./g, "Trà cũng chẳng rõ vị.");
    }
    if (daBan("giacmo")) {
      s = s
        .replace(/giấc ngủ thì sâu/gi, "giấc ngủ trắng trơn không mộng")
        .replace(/Ngươi mơ thấy mình vô địch thiên hạ, tỉnh dậy vì muỗi\./g, "Cả đêm tối đặc không một giấc mơ, sáng ra lại mở mắt.")
        .replace(/mơ thấy/gi, "ngỡ như từng thấy")
        .replace(/giấc mơ/gi, "khoảng trắng")
        .replace(/trong mơ/gi, "trong lúc nhắm mắt");
    }
    if (daBan("tiengkhoc")) {
      s = s
        .replace(/tiếng khóc đầu tiên vang lên/gi, "đứa bé cựa mình trong khoảng lặng")
        .replace(/nghe tiếng khóc đầu tiên/gi, "nhìn đôi môi bé xíu mấp máy không ra tiếng")
        .replace(/bập bẹ được một tiếng\. Nghe không rõ là gọi ngươi hay đòi ăn/g, "há miệng mấp máy. Không có tiếng nào vọng tới tai ngươi")
        .replace(/khóc như mưa/gi, "cúi đầu im lặng");
    }
    if (daBan("nuocmat")) {
      s = s
        .replace(/rưng rưng/gi, "mắt khô khốc")
        .replace(/nước mắt/gi, "ánh mắt khô")
        .replace(/đau lòng/gi, "lặng đi")
        .replace(/khóc\./g, "ngồi yên.");
    }
    if (daBan("thinhgiac")) {
      s = s
        .replace(/chim trong rừng bay hết một lượt/gi, "chim trong rừng bay đi không một tiếng động")
        .replace(/tiếng chim/gi, "bóng chim")
        .replace(/tiếng gió/gi, "làn gió câm")
        .replace(/tiếng sấm/gi, "chớp sáng không tiếng")
        .replace(/tiếng cười/gi, "nét cười không tiếng")
        .replace(/tiếng bước chân/gi, "dáng người đi tới")
        .replace(/Có tiếng giẫm lên lá khô/gi, "Lá khô động đậy");
    }
    if (daBan("khuygiac")) {
      s = s
        .replace(/hương thơm bay ra tận cổng/gi, "khói trắng cuộn ra tận cổng, chẳng rõ mùi gì")
        .replace(/Gió mỗi bên một mùi\./g, "Gió mỗi bên thổi một hướng, chẳng có mùi gì.")
        .replace(/mang theo mùi đá và mùi trăng/gi, "lặng lẽ quanh người, chẳng có mùi gì")
        .replace(/tanh mùi máu/gi, "sẫm sắc máu khô")
        .replace(/có mùi lạ/gi, "có màu khác thường")
        .replace(/mùi trầm và mùi tiền/gi, "khói trầm bay lững lờ");
    }
    if (daBan("sacmau")) {
      s = s
        .replace(/cầu vồng chín màu/gi, "dải xám nhạt vắt ngang trời")
        .replace(/chín màu/gi, "nhiều sắc xám")
        .replace(/Bầu trời màu tím/gi, "Bầu trời màu mực nhạt")
        .replace(/màu đỏ|đỏ hoe|đỏ rực/gi, "sẫm màu tro")
        .replace(/màu vàng|vàng rực/gi, "màu bạc nhạt")
        .replace(/màu xanh/gi, "màu tro lạnh")
        .replace(/màu tím/gi, "màu chì");
    }
    if (daBan("hoiam")) {
      s = s
        .replace(/nước suối ấm/gi, "nước suối lạnh ngắt")
        .replace(/Linh tuyền ấm/gi, "Linh tuyền lạnh buốt")
        .replace(/Trà ấm|trà ấm/gi, "trà nguội tanh")
        .replace(/Rượu ấm/gi, "Rượu lạnh như nước giếng")
        .replace(/ấm áp/gi, "xa lạ và lạnh lẽo")
        .replace(/ấm lên/gi, "lạnh dần đi");
    }
    if (daBan("kyuc")) {
      s = s
        .replace(/từ thuở bé|từ bé|ngày nhỏ/gi, "từ thuở nào chẳng nhớ")
        .replace(/làng cũ|quê nhà|chuyện quê/gi, "một chốn không rõ tên");
    }
    if (daBan("bongdang")) {
      s = s.replace(/cái bóng của ngươi/gi, "khoảng đất trống dưới chân ngươi");
    }
    return s;
  }
  H.doiChu = doiChu;

  /* ---------- rút gọn cảnh tang khi mất tiếng khóc / nước mắt ---------- */
  function suaCanhTang(hangBatDau, ten) {
    const s = S();
    if (!s || !Array.isArray(s.hang)) return;
    const matKhoc = daBan("tiengkhoc"),
      matLe = daBan("nuocmat");
    if (!matKhoc && !matLe) return;
    const t = doiChu(ten || "người ấy");
    for (let i = hangBatDau; i < s.hang.length; i++) {
      const c = s.hang[i];
      if (!c || c.k !== "kq") continue;
      if (matKhoc) {
        c.txt = "Ngươi nghe tin " + t + " đã đi. Gấp tờ giấy lại.";
      } else if (matLe) {
        c.txt = "Tin tới: " + t + " đã mất. Mắt ngươi khô ráo, không rơi giọt nào.";
      }
    }
  }

  /* ---------- tính kết cục Giao kèo ---------- */
  function tinhKet() {
    const l = L();
    if (!l) return null;
    const g = soGk();
    const n = g.ban.length;
    if (n === 0 && g.giu >= 1 && (g.giu >= 3 || (l.r || 0) >= 4)) return "nguyenven";
    if (n >= 8) return "rongkhong";
    if (n > 0 && (daBan("tennguoi") || (daBan("kyuc") && daBan("muoi_nam_lu")))) return "quenten";
    if (n > 0) return "khuyetmot";
    return null;
  }
  H.tinhKet = tinhKet;

  function apKet() {
    const s = S(),
      l = L();
    if (!s || !l || !s.canh || s.canh.k !== "het") return;
    const k = s.W && Array.isArray(s.W.kiep) ? s.W.kiep[s.W.kiep.length - 1] : null;
    if (!k || k.ketGk) return;
    const id = tinhKet();
    if (!id) return;
    const info = KET_GK[id];
    const g = soGk();
    g.ket = id;
    k.ketGk = { id, ten: info[0], mo: info[1], ban: g.ban.length, giu: g.giu };
    if (!k.ket) k.ketNho = [info[0], info[1]];
    const wg = wGk();
    wg.ket[id] = (wg.ket[id] || 0) + 1;
  }

  /* ---------- móc vào chỉ số, thọ nguyên, độ kiếp, lời thoại ---------- */
  const anSt0 = G.anSt;
  G.anSt = function (cong) {
    if (anSt0) anSt0.apply(this, arguments);
    const l = L();
    if (!l || !l.gk || !Array.isArray(l.gk.ban)) return;
    l.gk.ban.forEach((b) => {
      const m = b && MON_MAP[b.id];
      if (m && m.st) cong(m.st);
    });
  };

  const thoMax0 = G.thoMax;
  G.thoMax = function () {
    const v = thoMax0.apply(this, arguments);
    if (v > 1e11) return v;
    const g = soGiu();
    if (!g) return v;
    return Math.max(1, Math.round(v * Math.max(0.58, 1 - g * 0.08)));
  };

  const cb0 = G.chuanBi;
  G.chuanBi = function (c) {
    const o = cb0.apply(this, arguments);
    const l = L();
    if (!l || !l.gk) return o;
    const g = l.gk.giu || 0,
      b = (l.gk.ban || []).length;
    if (g > 0) o.push(["Giữ mình trước trời (" + g + " lần)", Math.min(2.0, 1 + g * 0.16)]);
    if (b > 0) o.push(["Đã trả giá cho trời (" + b + " món)", Math.max(0.85, 1 - b * 0.03)]);
    return o;
  };

  const nap0 = G.nap;
  if (nap0) {
    G.nap = function () {
      const r = nap0.apply(this, arguments);
      try {
        if (L()) soGk();
      } catch (e) {
        loi(e);
      }
      return r;
    };
  }

  const doKiep0 = G.doKiep;
  G.doKiep = function (k) {
    const l = L();
    const r0 = l ? l.r : 0;
    if (l) soGk();
    const res = doKiep0.apply(this, arguments);
    try {
      if (daBan("thinhgiac") && S().canh && S().canh.log && S().canh.log[0]) {
        S().canh.log[0] = doiChu(S().canh.log[0]) + " (Ngươi chỉ thấy ánh sáng, chẳng nghe tiếng sấm.)";
      }
      const l1 = L();
      if (l1 && l1.r > r0 && l1.r >= MOC_BAT_DAU) {
        const g = soGk();
        if (g.moc < l1.r) {
          g.moc = l1.r;
          const canh = taoCanh(l1.r);
          if (canh) S().hang.unshift(canh);
        }
      }
      if (l1 && l1.r > r0 && daBan("sacmau") && S().canh && S().canh.k === "kq" && S().canh.txt) {
        S().canh.txt = doiChu(S().canh.txt);
      }
    } catch (e) {
      loi(e);
    }
    return res;
  };

  const chu0 = G.chu;
  G.chu = function (t) {
    return doiChu(chu0.apply(this, arguments));
  };

  const nv0 = G.nv;
  G.nv = function (id) {
    const n = nv0.apply(this, arguments);
    try {
      const q = mucQuenTen();
      if (n && q) {
        const sachId = String(id).startsWith("ng:") ? id.slice(3) : id;
        if ((q.nguoiId && (sachId === q.nguoiId || id === q.nguoiId)) || (q.tenGoc && n.ten === q.tenGoc)) {
          return Object.assign({}, n, { ten: "người kia" });
        }
      }
    } catch (e) {
      loi(e);
    }
    return n;
  };

  const kq0 = G.kq;
  G.kq = function (txt, ch, o) {
    const txtMoi = doiChu(txt);
    const chMoi = Array.isArray(ch) ? ch.map((x) => (Array.isArray(x) && typeof x[0] === "string" ? [doiChu(x[0]), ...x.slice(1)] : x)) : ch;
    const oMoi = o && typeof o.vi === "string" ? Object.assign({}, o, { vi: doiChu(o.vi) }) : o;
    return kq0.call(this, txtMoi, chMoi, oMoi);
  };

  const suaCanhHien = (c) => {
    if (!c) return c;
    if (typeof c.txt === "string") c.txt = doiChu(c.txt);
    if (typeof c.vi === "string") c.vi = doiChu(c.vi);
    if (Array.isArray(c.ch)) c.ch = c.ch.map((x) => (Array.isArray(x) && typeof x[0] === "string" ? [doiChu(x[0]), ...x.slice(1)] : x));
    if (Array.isArray(c.lua)) c.lua = c.lua.map((x) => (Array.isArray(x) ? [doiChu(x[0]), doiChu(x[1]), ...x.slice(2)] : x));
    if (Array.isArray(c.ds) && c.k === "thoai") c.ds = c.ds.map((x) => (Array.isArray(x) ? [x[0], doiChu(x[1]), ...x.slice(2)] : x));
    return c;
  };

  if (root.TKLV && root.TKLV.doi) {
    const lvDoi0 = root.TKLV.doi;
    root.TKLV.doi = function (c) {
      const r = lvDoi0.apply(this, arguments);
      try {
        suaCanhHien(c);
      } catch (e) {
        loi(e);
      }
      return r;
    };
  }

  /* bọc G.tiep / G.khep / G.chonKet để đổi lời và gán kết cục Giao kèo */
  const tiep0 = G.tiep;
  G.tiep = function () {
    const r = tiep0.apply(this, arguments);
    try {
      suaCanhHien(S().canh);
      if (S().canh && S().canh.k === "het") apKet();
    } catch (e) {
      loi(e);
    }
    return r;
  };
  const khep0 = G.khep;
  if (khep0) {
    G.khep = function () {
      const r = khep0.apply(this, arguments);
      try {
        apKet();
      } catch (e) {
        loi(e);
      }
      return r;
    };
  }
  const chonKet0 = G.chonKet;
  if (chonKet0) {
    G.chonKet = function () {
      const r = chonKet0.apply(this, arguments);
      try {
        const l = L();
        if (l) {
          const id = tinhKet();
          if (id) {
            soGk().ket = id;
            const wg = wGk();
            wg.ket[id] = (wg.ket[id] || 0) + 1;
          }
        }
      } catch (e) {
        loi(e);
      }
      return r;
    };
  }

  /* bọc cảnh tang */
  if (W && W.matLu) {
    const matLu0 = W.matLu;
    W.matLu = function (p) {
      const n0 = S().hang ? S().hang.length : 0;
      const r = matLu0.apply(this, arguments);
      try {
        suaCanhTang(n0, p && p.ten);
      } catch (e) {
        loi(e);
      }
      return r;
    };
  }
  if (W && W.chetNg) {
    const chetNg0 = W.chetNg;
    W.chetNg = function (p) {
      const n0 = S().hang ? S().hang.length : 0;
      const r = chetNg0.apply(this, arguments);
      try {
        suaCanhTang(n0, p && p.ten);
      } catch (e) {
        loi(e);
      }
      return r;
    };
  }

  /* ---------- đổi thật các cảnh sinh hoạt theo 12 món đã bán ---------- */
  if (W && W.f) {
    const traLau0 = W.f.traLau;
    if (traLau0) {
      W.f.traLau = function () {
        const r = traLau0.apply(this, arguments);
        if (!r || r.k !== "kq") return r;
        const them = [];
        if (daBan("vigiac")) them.push("Ngươi uống cạn chén trà, nhai thử đĩa bánh đậu xanh trên bàn — chẳng thấy chút ngọt hay chát nào, chỉ toàn thứ lạnh nhạt.");
        if (daBan("hoiam")) them.push("Chén trà vừa bưng ra đã thấy nguội ngắt nơi đầu ngón tay.");
        if (daBan("bongdang")) them.push("Tiểu nhị cúi nhìn xuống chân ngươi, hơi khựng lại rồi đặt chén xuống lùi xa nửa bước.");
        if (daBan("thinhgiac")) them.push("Cả quán ồn ào mà trong tai ngươi chỉ nghe một tiếng ù mỏng.");
        if (daBan("sacmau")) them.push("Đèn lồng đỏ treo đầy quán mà trước mắt ngươi chỉ một màu xám tro.");
        if (them.length) r.txt = (r.txt ? doiChu(r.txt) + " " : "") + them.join(" ");
        return r;
      };
    }

    const quanTro0 = W.f.quanTro;
    if (quanTro0) {
      W.f.quanTro = function () {
        const r = quanTro0.apply(this, arguments);
        if (!r || r.k !== "kq") return r;
        r.txt = daBan("vigiac") ? "Bát cháo trắng đặt cạnh giường không còn vị mặn hay ngọt. Ngươi nuốt cho qua bữa rồi nằm xuống." : doiChu(r.txt || "");
        if (daBan("giacmo") && !/không một giấc mơ/.test(r.txt)) r.txt += " Đêm ấy trắng trơn, không một giấc mơ nào ghé qua.";
        if (daBan("hoiam")) r.txt += " Tấm chăn dày mà lưng ngươi vẫn lạnh như nằm trên phiến đá.";
        if (daBan("bongdang")) r.txt += " Ngọn đèn trước cửa chiếu ngang mà sau lưng ngươi chẳng có bóng.";
        return r;
      };
    }

    const nghi0 = W.f.nghi;
    if (nghi0) {
      W.f.nghi = function () {
        const r = nghi0.apply(this, arguments);
        if (!r || r.k !== "kq") return r;
        if (daBan("giacmo")) r.txt = "Ngươi nhắm mắt rồi mở mắt. Không một giấc mơ nào đi qua, vết thương vẫn tự khép lại.";
        if (daBan("hoiam")) r.txt = doiChu(r.txt) + " Lưng áo ngươi vẫn lạnh ngắt suốt đêm.";
        if (daBan("bongdang")) r.txt = doiChu(r.txt) + " Đốm lửa trại nhảy múa mà quanh ngươi không in cái bóng nào.";
        return r;
      };
    }

    const haiLuom0 = W.f.haiLuom;
    if (haiLuom0) {
      W.f.haiLuom = function () {
        const r = haiLuom0.apply(this, arguments);
        if (!r || r.k !== "kq") return r;
        if (daBan("khuygiac")) r.txt = doiChu(r.txt) + " Giỏ dược liệu đầy ắp mà trong mũi chẳng có lấy một chút mùi cỏ.";
        if (daBan("thinhgiac")) r.txt = doiChu(r.txt) + " Gió lay tán cây mà chẳng nghe tiếng lá reo.";
        return r;
      };
    }

    const san0 = W.f.san;
    if (san0) {
      W.f.san = function () {
        const r = san0.apply(this, arguments);
        if (r && r.k === "kq" && daBan("thinhgiac")) r.txt = doiChu(r.txt) + " Con mồi ngã xuống không một tiếng động vọng tới tai.";
        return r;
      };
    }

    const troNg0 = W.f.troNg;
    if (troNg0) {
      W.f.troNg = function (id) {
        const r = troNg0.apply(this, arguments);
        if (!r || !r.txt) return r;
        const q = mucQuenTen();
        if (q && (id === q.nguoiId || id === "q_" + q.nguoiId || (q.tenGoc && r.txt.includes("người kia")))) {
          r.txt = doiChu(r.txt) + " Ngươi mấp máy môi, nhưng không tài nào nhớ nổi tên người ấy.";
        }
        if (daBan("bongdang")) r.txt = doiChu(r.txt) + " Ánh mắt đối phương thoáng liếc xuống khoảng trống dưới chân ngươi.";
        return r;
      };
    }

    const thaDen0 = W.f.thaDen;
    if (thaDen0) {
      W.f.thaDen = function (id) {
        const r = thaDen0.apply(this, arguments);
        if (!r || r.k !== "kq") return r;
        if (daBan("sacmau")) r.txt = doiChu(r.txt) + " Cả mặt sông đèn trôi đều một màu xám bạc.";
        if (daBan("hoiam")) r.txt = doiChu(r.txt) + " Ngọn đèn chạm tay ngươi lạnh ngắt.";
        if (daBan("muoi_nam_lu")) r.txt = doiChu(r.txt) + " Đứng cạnh người kia, ngươi bỗng thấy thiếu mất mười năm chẳng rõ rơi đâu.";
        const q = mucQuenTen();
        if (q && (id === q.nguoiId || id === "q_" + q.nguoiId)) r.txt = doiChu(r.txt) + " Ngươi nhìn chữ trên đèn mà chẳng đọc nổi tên người vừa viết.";
        return r;
      };
    }
  }

  /* bế quan: giấc mơ, ký ức đầu đời, thính giác */
  const beQuan0 = G.beQuan;
  if (beQuan0) {
    G.beQuan = function () {
      const r = beQuan0.apply(this, arguments);
      if (!r || r.k !== "kq") return r;
      const them = [];
      if (daBan("giacmo")) them.push("Trong suốt quãng nhập định không có một giấc mơ nào ghé qua.");
      if (daBan("kyuc")) them.push("Muốn nhớ lại mái nhà năm mười tám tuổi, nhưng chỉ thấy một mảng mực đen.");
      if (daBan("thinhgiac")) them.push("Cả động phủ yên ắng đến mức không nghe cả nhịp gió qua khe đá.");
      if (them.length) r.txt = doiChu(r.txt) + " " + them.join(" ");
      return r;
    };
  }
  if (W && W.beQuan) {
    const wBeQuan0 = W.beQuan;
    W.beQuan = function () {
      const r = wBeQuan0.apply(this, arguments);
      if (r && r.k === "kq") {
        if (daBan("giacmo")) r.txt = doiChu(r.txt) + " Tỉnh dậy không nhớ một mảnh mộng nào.";
        if (daBan("kyuc")) r.txt = doiChu(r.txt) + " Quãng đời trước khi tu đạo như trang giấy trắng.";
      }
      return r;
    };
  }

  /* đan dược & luyện đan: vị giác, khứu giác */
  const uong0 = G.uong;
  if (uong0) {
    G.uong = function () {
      const r = uong0.apply(this, arguments);
      if (typeof r === "string" && daBan("vigiac")) return r + " (Chẳng còn chút vị đắng hay ngọt nào.)";
      return r;
    };
  }
  const tiLeDan0 = G.tiLeDan;
  if (tiLeDan0) {
    G.tiLeDan = function () {
      const p = tiLeDan0.apply(this, arguments);
      return daBan("khuygiac") ? Math.max(3, p - 5) : p;
    };
  }
  const luyenDan0 = G.luyenDan;
  if (luyenDan0) {
    G.luyenDan = function () {
      const r = luyenDan0.apply(this, arguments);
      if (Array.isArray(r) && typeof r[1] === "string" && daBan("khuygiac")) {
        r[1] = doiChu(r[1]);
        if (r[0]) r[1] += " Ngươi chỉ nhìn khói bay mà không ngửi thấy mùi thuốc.";
      }
      return r;
    };
  }

  /* đạo lữ, song tu, trò chuyện, kết duyên: mười năm bên đạo lữ, hơi ấm, nước mắt, quên tên */
  const songTu0 = G.songTu;
  if (songTu0) {
    G.songTu = function (id) {
      const r = songTu0.apply(this, arguments);
      if (!r || r.k !== "kq") return r;
      if (daBan("muoi_nam_lu")) r.txt = doiChu(r.txt) + " Mở mắt ra, ngươi bỗng hỏi: \"Mười năm qua ta ngồi đây bao lâu rồi?\"";
      if (daBan("hoiam")) r.txt = doiChu(r.txt) + " Người ấy khẽ rùng mình vì bàn tay ngươi lạnh ngắt.";
      const q = mucQuenTen();
      if (q && id === q.nguoiId) r.txt = doiChu(r.txt) + " Ngươi quay sang gọi tên, nhưng môi chỉ thốt ra được tiếng thở.";
      return r;
    };
  }
  const ketLu0 = G.ketLu;
  if (ketLu0) {
    G.ketLu = function (id) {
      const r = ketLu0.apply(this, arguments);
      if (!r || r.k !== "kq") return r;
      if (daBan("hoiam")) r.txt = doiChu(r.txt) + " Bàn tay ngươi lạnh buốt giữa lòng bàn tay người ấy.";
      if (daBan("muoi_nam_lu")) r.txt = doiChu(r.txt) + " Trong lời thề ấy khuyết đi một đoạn dài mười năm.";
      return r;
    };
  }
  const tro0 = G.tro;
  if (tro0) {
    G.tro = function (id) {
      const r = tro0.apply(this, arguments);
      if (!r || !r.txt) return r;
      const q = mucQuenTen();
      if (q && id === q.nguoiId) r.txt = doiChu(r.txt) + " Ngươi vẫn không gọi được tên người kia.";
      if (daBan("bongdang")) r.txt = doiChu(r.txt) + " Ánh mắt đối phương dừng lại một nhịp ở chỗ đất trống dưới chân ngươi.";
      if (daBan("nuocmat")) r.txt = doiChu(r.txt) + " Đôi mắt ngươi phẳng lặng không chút gợn.";
      return r;
    };
  }
  const luan0 = G.luan;
  if (luan0) {
    G.luan = function (id) {
      const r = luan0.apply(this, arguments);
      if (!r || !r.txt) return r;
      const q = mucQuenTen();
      if (q && id === q.nguoiId) r.txt = doiChu(r.txt) + " Nói xong một hồi, ngươi vẫn không nhớ tên người đối diện.";
      if (daBan("nuocmat")) r.txt = doiChu(r.txt) + " Ngươi nghe hết mà chẳng thấy lòng xao động.";
      return r;
    };
  }
  const diChoi0 = G.diChoi;
  if (diChoi0) {
    G.diChoi = function (id) {
      const r = diChoi0.apply(this, arguments);
      if (!r || !r.txt) return r;
      if (daBan("muoi_nam_lu")) r.txt = doiChu(r.txt) + " Cạnh nhau suốt buổi mà giữa hai người như thiếu đi mười năm quen thuộc.";
      const q = mucQuenTen();
      if (q && id === q.nguoiId) r.txt = doiChu(r.txt) + " Lúc chia tay ngươi chỉ biết vẫy tay, không gọi được tên người kia.";
      return r;
    };
  }
  const dauTap0 = G.dauTap;
  if (dauTap0) {
    G.dauTap = function () {
      const r = dauTap0.apply(this, arguments);
      if (r && r.T && r.T.d && mucQuenTen()) r.T.d.ten = doiChu(r.T.d.ten);
      return r;
    };
  }
  const tamSuDe0 = G.tamSuDe;
  if (tamSuDe0) {
    G.tamSuDe = function () {
      const r = tamSuDe0.apply(this, arguments);
      if (!r || !r.txt) return r;
      if (daBan("nuocmat")) r.txt = doiChu(r.txt) + " Đồ đệ ngước nhìn đôi mắt khô khốc của ngươi, rồi lặng lẽ cúi xuống.";
      return r;
    };
  }

  /* con cái: tiếng khóc đầu đời, hơi ấm, vị giác (tiết chế, không tả chuyện xấu với trẻ nhỏ) */
  const sinhCon0 = G.sinhCon;
  if (sinhCon0) {
    G.sinhCon = function () {
      const n0 = S().hang ? S().hang.length : 0;
      const c = sinhCon0.apply(this, arguments);
      try {
        if (daBan("tiengkhoc")) {
          for (let i = n0; i < S().hang.length; i++) {
            const q = S().hang[i];
            if (q && q.k === "datcon" && typeof q.txt === "string") {
              q.txt = doiChu(q.txt) + " Trong phòng yên ắng lạ thường, ngươi chỉ thấy đứa bé thở đều mà không nghe thấy tiếng khóc.";
            }
          }
        }
      } catch (e) {
        loi(e);
      }
      return c;
    };
  }
  const beCon0 = G.beCon;
  if (beCon0) {
    G.beCon = function () {
      const r = beCon0.apply(this, arguments);
      if (!r || !r.txt) return r;
      if (daBan("tiengkhoc")) r.txt = doiChu(r.txt) + " Mọi âm thanh quanh nó đều lặng đi như phủ một tấm lụa.";
      if (daBan("hoiam")) r.txt = doiChu(r.txt) + " Ngươi giữ nhẹ tay áo, sợ hơi lạnh từ ngón tay làm nó giật mình.";
      if (daBan("vigiac")) r.txt = doiChu(r.txt) + " Trà nguội hay nóng trên bàn đều chẳng rõ vị.";
      return r;
    };
  }
  const dayCon0 = G.dayCon;
  if (dayCon0) {
    G.dayCon = function () {
      const r = dayCon0.apply(this, arguments);
      if (r && r.txt && daBan("tiengkhoc")) r.txt = doiChu(r.txt) + " Trong sân yên ắng lạ, chỉ có bóng kiếm qua lại.";
      return r;
    };
  }

  /* ---------- lớp phủ SVG mảng khuyết viền rách trên chân dung ---------- */
  /* 12 mảng khuyết viền rách (SVG paths) xếp dần theo số món đã bán; KHÔNG sửa khomat/mat/nhan/bieutuong/moc */
  const MANH_KHUYET = [
    "M28 52 L39 48 L43 57 L52 54 L49 66 L36 69 L25 61 Z",
    "M71 42 L82 46 L79 56 L88 61 L78 68 L66 60 L69 50 Z",
    "M16 74 L29 69 L35 78 L28 89 L14 86 L19 79 Z",
    "M63 72 L76 70 L84 82 L75 91 L62 84 L66 77 Z",
    "M34 22 L46 18 L51 28 L42 35 L31 30 L35 25 Z",
    "M54 20 L66 24 L69 34 L58 39 L50 31 Z",
    "M10 38 L22 34 L26 44 L19 52 L8 47 Z",
    "M78 24 L90 28 L93 38 L83 43 L75 34 Z",
    "M42 50 L57 47 L61 59 L53 68 L41 64 L44 56 Z",
    "M39 76 L55 74 L59 86 L49 95 L37 88 Z",
    "M24 58 L38 56 L40 73 L27 77 L21 67 Z",
    "M56 54 L72 52 L75 71 L60 76 L52 65 Z",
  ];
  H.MANH_KHUYET = MANH_KHUYET;

  function taoSvgKhuyet(n) {
    const k = kep(Math.round(n || 0), 0, MANH_KHUYET.length);
    if (!k) return "";
    const parts = MANH_KHUYET.slice(0, k)
      .map(
        (d, idx) =>
          '<path class="gk-rach" d="' +
          d +
          '" style="--i:' +
          idx +
          '"/>' +
          '<path class="gk-lo" d="' +
          d +
          '"/>',
      )
      .join("");
    return '<svg class="gk-svg" viewBox="0 0 100 100" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' + parts + "</svg>";
  }
  H.taoSvgKhuyet = taoSvgKhuyet;

  /* ---------- giao diện (TKMOD) ---------- */
  (root.TKMOD = root.TKMOD || []).push((U) => {
    const { TO, esc, nut, nhac } = U;

    /* âm thanh dịu đi nếu mất thính giác */
    if (root.TKN && root.TKN.keu) {
      const keu0 = root.TKN.keu;
      root.TKN.keu = function (k) {
        if (daBan("thinhgiac") && (k === "tich" || k === "xu")) return;
        return keu0.apply(this, arguments);
      };
    }

    function dongBoGiaoDien() {
      if (typeof document === "undefined") return;
      const app = document.getElementById("app");
      const hinh = document.getElementById("hinh");
      const l = L();
      const n = l && l.gk && Array.isArray(l.gk.ban) ? l.gk.ban.length : 0;
      if (app) {
        app.dataset.gk = String(Math.min(12, n));
        app.classList.toggle("gk-xam", daBan("sacmau"));
        app.classList.toggle("gk-khongbong", daBan("bongdang"));
        app.classList.toggle("gk-im", daBan("thinhgiac"));
      }
      if (hinh) {
        const cu = hinh.querySelector(".gk-khuyet");
        const hienTa = hinh.dataset.ta === "1" && !!hinh.querySelector(".nv");
        if (!hienTa || n <= 0) {
          if (cu) cu.remove();
        } else {
          const ma = String(n);
          if (!cu || cu.dataset.n !== ma) {
            if (cu) cu.remove();
            const d = document.createElement("div");
            d.className = "gk-khuyet";
            d.dataset.n = ma;
            d.setAttribute("aria-hidden", "true");
            d.innerHTML = taoSvgKhuyet(n);
            hinh.appendChild(d);
          }
        }
      }
      /* gắn đánh dấu cảnh giao kèo */
      const khung = document.querySelector("#man .khung");
      if (khung) {
        const c = S() && S().canh;
        khung.classList.toggle("gk-canh", !!(c && c.gk));
      }
    }
    H.dongBo = dongBoGiaoDien;

    if (typeof MutationObserver !== "undefined") {
      const hinh = document.getElementById("hinh");
      const man = document.getElementById("man");
      if (hinh) {
        new MutationObserver(() => dongBoGiaoDien()).observe(hinh, {
          attributes: true,
          attributeFilter: ["data-ta"],
          childList: true,
        });
      }
      if (man) {
        new MutationObserver(() => dongBoGiaoDien()).observe(man, {
          childList: true,
        });
      }
    }

    const doiTenHtml = (html) => {
      if (typeof html !== "string") return html;
      const q = mucQuenTen();
      if (!q || !q.tenGoc) return html;
      return html
        .split(/(<[^>]+>)/g)
        .map((seg, idx) => (idx % 2 === 1 ? seg : thayTenQuen(seg)))
        .join("");
    };

    /* 1. Trang Đạo Ấn: ghi lại đã bán gì và ai nhớ thay */
    const daoan0 = TO.daoan;
    if (daoan0) {
      TO.daoan = function () {
        const r = daoan0.apply(this, arguments);
        try {
          if (!Array.isArray(r) || typeof r[1] !== "string") return r;
          const l = L();
          if (!l) return r;
          const g = soGk();
          const dongBan = g.ban
            .map((b) => {
              const m = MON_MAP[b.id];
              const canh = (D.R && D.R[b.r]) || "cảnh giới cũ";
              return (
                '<div class="gk-muc">' +
                '<div class="gk-dau"><b>' +
                esc(b.ten || (m ? m.ten : b.id)) +
                "</b><small>" +
                esc(canh) +
                "</small></div>" +
                "<p>" +
                esc(b.id === "tennguoi" && b.tenGoc ? "Quên tên một người, nay gọi là \"người kia\"." : m ? m.mat : "") +
                "</p>" +
                '<div class="gk-nho">Nhớ thay: <b>' +
                esc(b.aiNho || "không rõ ai") +
                "</b></div>" +
                "</div>"
              );
            })
            .join("");
          const heQua = [];
          if (g.giu > 0) heQua.push("Thiên lôi +" + Math.min(100, g.giu * 16) + "%, thọ −" + Math.min(42, g.giu * 8) + "%");
          if (g.ban.length > 0) heQua.push("Thiên lôi −" + Math.min(15, g.ban.length * 3) + "%");
          const block =
            '<section class="gk-so">' +
            "<h3>Giao kèo với trời</h3>" +
            '<div class="gk-tom"><span>Đã bán <b>' +
            g.ban.length +
            "/" +
            MON.length +
            "</b></span><span>Giữ mình <b>" +
            g.giu +
            "</b> lần</span></div>" +
            (heQua.length ? '<p class="gk-hequa">' + esc(heQua.join(" · ")) + "</p>" : "") +
            (dongBan ||
              '<p class="gt">' +
                (g.giu > 0
                  ? "Ngươi chưa bán thứ gì của mình cho trời. Vết rách trên chân dung chưa mở."
                  : "Trời chưa từng ra giá với ngươi. Qua Kết Đan rồi sẽ biết cái giá của việc bước lên cao.") +
                "</p>") +
            "</section>";
          r[1] += block;
        } catch (e) {
          loi(e);
        }
        return r;
      };
    }

    /* 2. Trang Bản thân: tóm tắt những thứ đã trả */
    const than0 = TO.than;
    if (than0) {
      TO.than = function () {
        const r = than0.apply(this, arguments);
        try {
          if (!Array.isArray(r) || typeof r[1] !== "string") return r;
          const g = soGk();
          if (!g.ban.length && !g.giu) return r;
          const chips = g.ban
            .map((b) => '<span class="gk-chip">' + esc((MON_MAP[b.id] && MON_MAP[b.id].nhan) || b.ten) + "</span>")
            .join("");
          const giuChip = g.giu ? '<span class="gk-chip gk-chip-giu">Giữ mình ×' + g.giu + "</span>" : "";
          const xuat = daBan("kyuc")
            ? '<p class="gt"><b>Xuất thân:</b> Mực loang, không rõ gốc gác.</p>'
            : "";
          r[1] +=
            '<div class="gk-than"><h3>Thứ đã trả cho trời</h3>' +
            xuat +
            '<div class="gk-chips">' +
            chips +
            giuChip +
            "</div>" +
            nut("moTo|daoan", "Xem sổ Giao kèo", "Trong trang Đạo Ấn", { cl: "nut nhat" }) +
            "</div>";
        } catch (e) {
          loi(e);
        }
        return r;
      };
    }

    /* 3. Trang Chương / Nhật ký: mờ dòng đầu nếu mất ký ức */
    const chuong0 = TO.chuong;
    if (chuong0) {
      TO.chuong = function () {
        const r = chuong0.apply(this, arguments);
        try {
          if (!Array.isArray(r) || typeof r[1] !== "string") return r;
          r[1] = doiTenHtml(r[1]);
          if (daBan("kyuc")) {
            r[1] = r[1].replace(/(<li><b>[^<]+<\/b>)[^<]+(<\/li>)(?=\s*<\/ul>)/, "$1Mực loang trên giấy. Chẳng nhớ mình đã từ đâu tới.$2");
          }
        } catch (e) {
          loi(e);
        }
        return r;
      };
    }

    /* 4. Các tờ nhân vật: đổi tên người bị quên + ghi chú khuyết mười năm */
    ["nv", "ng", "choi", "qua", "nguoi", "nhom"].forEach((k) => {
      const f0 = TO[k];
      if (!f0) return;
      TO[k] = function (arg) {
        const r = f0.apply(this, arguments);
        try {
          if (!Array.isArray(r)) return r;
          const q = mucQuenTen();
          if (q && q.tenGoc) {
            r[0] = thayTenQuen(String(r[0] || ""));
            r[1] = doiTenHtml(String(r[1] || ""));
          }
          if ((k === "nv" || k === "ng") && arg) {
            const l = L();
            const dungNguoi = q && (arg === q.nguoiId || arg === "ng:" + q.nguoiId);
            if (dungNguoi) {
              r[1] = '<p class="gk-note">Ngươi không nhớ nổi tên người này. Phần còn lại do ' + esc(q.aiNho) + " nhớ thay.</p>" + r[1];
            }
            if (daBan("muoi_nam_lu") && l && Array.isArray(l.lu) && l.lu.includes(arg)) {
              r[1] = '<p class="gk-note">Khuyết mười năm bên nhau — như có ai xé mất mười trang sổ đời.</p>' + r[1];
            }
          }
        } catch (e) {
          loi(e);
        }
        return r;
      };
    });

    /* 5. Trang Kết cục: liệt kê 4 kết cục Giao kèo với trời */
    const ketcuc0 = TO.ketcuc;
    if (ketcuc0) {
      TO.ketcuc = function () {
        const r = ketcuc0.apply(this, arguments);
        try {
          if (!Array.isArray(r) || typeof r[1] !== "string") return r;
          const wk = wGk().ket || {};
          const keys = Object.keys(KET_GK);
          const co = keys.filter((k) => wk[k]).length;
          r[1] +=
            "<h3>Giao kèo với trời " +
            co +
            "/" +
            keys.length +
            '</h3><div class="chips">' +
            keys
              .map(
                (k) =>
                  '<span class="chip' +
                  (wk[k] ? "" : " chua") +
                  '">' +
                  (wk[k] ? esc(KET_GK[k][0]) + (wk[k] > 1 ? " ×" + wk[k] : "") : "???") +
                  "</span>",
              )
              .join("") +
            "</div>";
        } catch (e) {
          loi(e);
        }
        return r;
      };
    }

    /* đồng bộ ngay khi khởi động và sau mỗi lần vẽ */
    const ve0 = U.ve;
    if (ve0) {
      U.ve = function () {
        const r = ve0.apply(this, arguments);
        try {
          dongBoGiaoDien();
        } catch (e) {
          loi(e);
        }
        return r;
      };
    }
    setTimeout(() => {
      try {
        dongBoGiaoDien();
      } catch (e) {
        loi(e);
      }
    }, 0);
  });

  root.TKGK = H;
  if (typeof module !== "undefined") module.exports = H;
})(typeof window !== "undefined" ? window : globalThis);
