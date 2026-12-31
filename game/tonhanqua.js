/* Thiên Khuyết: Tơ nhân quả.
   Cho người chơi nhìn thấy những sợi tơ nối mình với người và việc cũ (vàng = ơn, đỏ = thù, xám = nợ chưa rõ; rung = sắp tới ngày trả).
   Chỉ nói ai và vì sao, tuyệt đối không tiết lộ chuyện gì sẽ xảy ra. Nhìn rõ hơn thì phải tu thần thức.
   Hai việc làm được: cắt (mất thọ nguyên, hai bên quên hẳn nhau) và se (buộc hai người vào nhau, thành bạn, thành thù, hoặc phản lại). */
(function (root) {
  "use strict";
  const G = root.TKG || require("./engine.js"),
    W = root.TKW || require("./gioi.js"),
    D = root.TKD || require("./data.js"),
    Q = root.TKNQ || require("./nhanqua.js");
  const S = () => G.state(),
    L = () => S() && S().L,
    T = () => W.T && W.T(),
    rnd = () => G.rnd(),
    ri = G.ri,
    pick = G.pick,
    kep = (x, a, b) => Math.max(a, Math.min(b, x)),
    so = (x) => (G.so ? G.so(x) : String(Math.round(x))),
    kq = (...a) => G.kq(...a),
    gia = () => (G.giaTri ? G.giaTri() : 1);
  const loi = (e) => {
    if (typeof process !== "undefined" && process.env && process.env.TMLOI) throw e;
    else if (root.TKLT) root.TKLT.ghiLoi(e, "tơ nhân quả");
  };

  const H = {};
  const MAX_HIEN = 12;

  /* ---------- sổ riêng của một đời ---------- */
  const soTnq = (H.so = () => {
    const l = L();
    if (!l) return { tt: 0, cat: [], se: [], cho: [], quen: [] };
    if (!l.tnq) l.tnq = { tt: 0, cat: [], se: [], cho: [], quen: [] };
    const t = l.tnq;
    if (typeof t.tt !== "number" || !Number.isFinite(t.tt)) t.tt = 0;
    if (!Array.isArray(t.cat)) t.cat = [];
    if (!Array.isArray(t.se)) t.se = [];
    if (!Array.isArray(t.cho)) t.cho = [];
    if (!Array.isArray(t.quen)) t.quen = [];
    return t;
  });

  /* ---------- thần thức: nhìn rõ tới đâu (tuyệt đối không lộ chuyện tương lai) ---------- */
  const thanThuc = (H.thanThuc = () => {
    const l = L();
    if (!l) return 0;
    const t = soTnq();
    const tuLuyen = Math.min(35, (l.r || 0) * 5 + (l.t || 0) * 1.2);
    const tue = Math.min(18, (l.tue || 0) * 0.2);
    const y = l.y ? Math.min(12, Object.values(l.y).reduce((a, b) => a + (+b || 0), 0) * 0.8) : 0;
    return Math.round(kep(tuLuyen + tue + y + t.tt, 0, 100));
  });
  const bacTt = (H.bacTt = () => {
    const v = thanThuc();
    return v >= 55 ? 2 : v >= 25 ? 1 : 0;
  });
  const TEN_TT = ["Mờ ảo", "Sáng mắt", "Thông suốt"];
  H.tenTt = () => TEN_TT[bacTt()];

  /* ---------- kiểm người còn sống, chưa bị xoá ---------- */
  const ngSong = (H.ngSong = (id) => {
    if (!id || typeof id !== "string") return null;
    const l = L();
    if (!l || !l.tgs) return null;
    const p = W.ngId ? W.ngId(id) : null;
    if (!p || p.chet) return null;
    /* bảo đảm NPC vẫn nằm trong mảng t.ng hiện có (tránh trỏ tới đối tượng đã bị xoá) */
    const coTrongTg = l.tgs.some((tg) => tg && Array.isArray(tg.ng) && tg.ng.includes(p));
    return coTrongTg ? p : null;
  });
  const timTheoTen = (ten) => {
    if (!ten || typeof ten !== "string") return null;
    const l = L();
    if (!l || !l.tgs) return null;
    for (const tg of [l.tgs[l.tg], ...l.tgs]) {
      if (!tg || tg.bc || !Array.isArray(tg.ng)) continue;
      const p = tg.ng.find((q) => !q.chet && q.ten === ten);
      if (p) return p;
    }
    return null;
  };
  const daCat = (id) => soTnq().cat.some((c) => c.id === id && (c.nguon === "kiep" || c.nguon === "kncu" || c.id === "wda:mo"));

  /* ---------- giá thọ nguyên ---------- */
  const thoCon = () => {
    const l = L();
    if (!l) return 0;
    const mx = G.thoMax ? G.thoMax() : D.THO[l.r || 0] || 80;
    return mx > 1e11 ? 1e9 : Math.max(0, mx - (l.tuoi || 0));
  };
  const giaTho = (H.giaTho = (s, loai) => {
    const l = L();
    if (!l) return 1;
    const goc = D.THO[kep(l.r || 0, 0, D.THO.length - 1)] || 80;
    if (loai === "se") return Math.max(1, Math.round(goc * 0.05));
    const hs = s && s.cu ? 0.03 : s && (s.nguon === "kiep" || s.nguon === "kc") ? 0.07 : s && s.mau === "do" ? 0.06 : 0.04;
    return Math.max(1, Math.round(goc * hs));
  });

  /* ---------- giải thích vì sao (không bao giờ nói chuyện sẽ xảy ra) ---------- */
  const chuNoi = (m) => (m && m.g && m.g[1] ? " ở " + m.g[1] : "");
  const chuNam = (m) => (m && m.g && m.g[0] ? "năm " + so(m.g[0]) + ", " : "");
  const VI_MOI = {
    hen3: (m, p) => ["do", p ? p.ten : m.ten || "Kẻ cũ", m.vi === "dh" ? "từng hẹn đấu lại sau đại hội" : "từng xé hôn thư, hẹn ngày gặp lại"],
    hoihan: (m, p) => ["xam", p ? p.ten : m.ten || "Người cũ", "từng có lúc xem thường ngươi" + chuNoi(m)],
    tobao: (m, p) => ["do", m.phe || (p ? p.ten : "Nhà thiếu chủ"), "từng va chạm với thiếu chủ nhà ấy" + chuNoi(m)],
    traon: (m, p) => ["vang", p ? p.ten : m.ten || "Một người", "ngươi từng tha mạng cho người ấy" + chuNoi(m)],
    baothu: (m, p) => ["do", m.ten ? (m.vo ? m.ten : "Người nhà " + m.ten) : p ? p.ten : "Kẻ mang oán", m.vo ? "ngươi từng tha mạng nhưng lại lấy hết của" : "ngươi từng gây thù với " + (m.ten || "họ") + chuNoi(m)],
    tindon: (m) => ["xam", m.ten || "Lời đồn cũ", "ngươi từng lấy phần hơn ở " + (m.ten || "đó")],
    phanboi: (m, p) => ["vang", p ? p.ten : "Huynh đệ kết nghĩa", "từng cạn chén thề sống chết cùng nhau"],
    toque: () => ["xam", "Huyết mạch cũ", "ấn ký lạ từng hiện trên cánh tay ngươi"],
    lo: (m) => {
      const ph = m.phe && W.pheId ? W.pheId(m.phe) : null;
      return ["do", ph ? ph.ten : "Lời nói dối cũ", "ngươi từng nhận bừa mình là thiếu chủ thất lạc"];
    },
    mamon: (m, p) => ["vang", p ? p.ten : "Người ma đạo", "từng ngồi uống trà cùng nhau suốt một đêm"],
    keo: (m) => {
      const cd = Q.CD && Q.CD[m.cd];
      return ["xam", cd ? cd.ten : "Niệm cũ", "ngươi từng một lần buông lỏng trước " + (cd ? cd.ten.toLowerCase() : "cám dỗ")];
    },
    nhong: (m, p) => ["vang", p ? p.ten : "Người thương cũ", "từng hứa sẽ quay về cùng nhau"],
    kethulao: () => ["do", "Lão nhân trong hang", "ngươi từng cứu lão nhân hấp hối trong hang đá"],
    oan: () => ["do", "Ánh nhìn trong hang", "ngươi từng lấy túi trữ vật của người sắp mất"],
    giaquy: () => ["xam", "Gia tộc huyết mạch", "ngươi từng theo người áo đen về nhận tổ quy tông"],
    dh: (m, p) => ["xam", p ? p.ten : "Thiên Hạ Đại Hội", "từng giao thủ trên đài đại hội"],
    cuop: (m, p) => ["do", p ? p.ten : m.ten || "Người bị cướp", "ngươi từng ra tay đoạt đồ" + chuNoi(m)],
  };

  const VI_KN = {
    hoaibich: ["do", "Kẻ bàn bên", "món đồ quý bên hông ngươi từng lọt vào mắt người lạ"],
    thientai: ["xam", "Người mời trà", "tiếng tăm và linh căn của ngươi từng khiến người ta hỏi thăm quá kỹ"],
    phanboi: ["xam", "Người bạn hay hỏi", "có lần người ấy uống rượu và hỏi thăm chỗ ngươi bế quan"],
    nocu: ["do", "Món nợ đời trước", "người ấy mang mối oán từ một chuyện chém giết năm xưa"],
    dandoc: ["do", "Sợi chỉ xanh", "đan dược dùng quá tay từng để lại dấu trong kinh mạch"],
    lodat: ["xam", "Ngọn núi cũ", "đàn chim trên núi từng đồng loạt bay đi một buổi sáng"],
    giamao: ["do", "Tờ cáo thị", "có kẻ từng mang khuôn mặt ngươi đi gây án"],
    doatxa: ["do", "Ông lão đi nhờ", "lão từng nắm tay ngươi quá lâu mà khen xương cốt"],
    conthientai: ["xam", "Người bán kẹo", "từng có kẻ lạ đứng đầu ngõ để ý tới chuyện trong nhà"],
    conlon: ["xam", "Lời mời thám hiểm", "người nhà ngươi từng nhận được tấm bản đồ lạ"],
  };
  const TEN_KN_CU = {
    hoaibich: "Vụ mang ngọc có tội",
    thientai: "Chuyện người mời trà",
    phanboi: "Vết rạn tình bạn",
    nocu: "Oán cũ giữa chợ",
    dandoc: "Lần đan độc phát tác",
    lodat: "Trận núi lở cũ",
    giamao: "Vụ kẻ giả mạo",
    doatxa: "Ông lão khen thân thể",
    conthientai: "Điềm người bán kẹo",
    conlon: "Chuyến thám hiểm cũ",
  };

  const VI_KC = {
    lu: ["vang", "duyên đạo lữ từ kiếp trước còn vương"],
    con: ["vang", "máu mủ từng gọi ngươi một tiếng cha mẹ ở kiếp trước"],
    chau: ["vang", "hậu nhân mang dòng máu kiếp trước của ngươi"],
    de: ["vang", "đồ đệ cũ còn giữ lời ngươi dặn ở kiếp trước"],
    doton: ["vang", "đồ tôn nghe kể về ngươi qua từng đời"],
    nghia: ["vang", "huynh đệ từng thề sống chết ở kiếp trước"],
    haunghia: ["vang", "con cháu của người anh em kiếp trước"],
    haulu: ["vang", "người nhà của đạo lữ kiếp trước"],
    ban: ["vang", "cố nhân từng chung một bàn cờ, một bầu rượu"],
    thay: ["vang", "ân sư kiếp trước từng nắn cổ tay dạy ngươi"],
    giet: ["do", "bàn tay từng kết thúc kiếp trước của ngươi"],
    gietcon: ["do", "mối huyết thù với người thân kiếp trước"],
    hauthu: ["do", "con cháu của kẻ thù kiếp trước"],
    thu: ["do", "mối hiềm khích còn sót lại từ kiếp trước"],
  };

  const VI_NHO = {
    on: ["vang", "ngươi từng ra tay giúp người ấy"],
    cuu: ["vang", "ngươi từng cứu nhau một lần"],
    tha: ["vang", "ngươi từng tha mạng cho người ấy"],
    giup: ["vang", "ngươi từng đỡ cho người ấy một việc khó"],
    oan: ["do", "ngươi từng làm người ấy phật lòng"],
    chuoc: ["do", "ngươi từng bắt người ấy nộp tiền chuộc"],
    cuop: ["do", "ngươi từng ra tay cướp đồ của người ấy"],
    thang: ["xam", "hai người từng phân thắng bại trên sân"],
    thua: ["xam", "ngươi từng nếm mùi bại trận trước người ấy"],
    cung: ["vang", "từng có đoạn đường đi cùng nhau"],
  };

  const tenCap = (s, tt) => {
    if (tt >= 1) return s.ten;
    if (s.ai) return s.mau === "vang" ? "Một cố nhân" : s.mau === "do" ? "Một oán gia" : "Một bóng người";
    return s.mau === "vang" ? "Việc lành cũ" : s.mau === "do" ? "Vết oán cũ" : "Nút nợ mờ";
  };
  const viSaoCap = (s, tt) => {
    if (tt === 0) return s.mau === "vang" ? "Còn vương chút ân tình cũ, chưa nhìn rõ mặt." : s.mau === "do" ? "Có hơi oán cũ đọng lại, chưa nhìn rõ đầu đuôi." : "Có một việc cũ chưa khép, sương che chưa rõ.";
    if (tt === 1) return s.vi;
    return (s.moc ? s.moc + " — " : "") + s.vi + (s.rung ? " (sợi này đang rung)" : "");
  };
  H.tenCap = tenCap;
  H.viSaoCap = viSaoCap;

  /* ---------- gom tất cả sợi tơ từ dữ liệu thật trong bản lưu ---------- */
  H.ds = function (gomCu) {
    const l = L(),
      st = S();
    if (!l || !st) return gomCu ? { hien: [], cu: [], tatCa: [] } : [];
    const nq = l.nq || { moi: [], ny: [], cd: {}, nam: 0 };
    const namNay = typeof nq.nam === "number" ? nq.nam : 0;
    const ra = [];
    const daCoId = new Set();
    const daCoAi = new Set();
    const them = (o) => {
      if (!o || !o.id || daCoId.has(o.id) || daCat(o.id)) return;
      /* bảo đảm tuyệt đối: hễ có o.ai thì o.ai PHẢI là NPC còn sống trong l.tgs */
      if (o.ai) {
        const p = ngSong(o.ai);
        if (!p) return;
        o.ten = p.ten;
        o.ai = p.id;
      } else {
        o.ai = null;
      }
      if (!o.vi || !o.ten) return;
      o.uu = o.uu || 50;
      o.mau = o.mau === "vang" || o.mau === "do" ? o.mau : "xam";
      o.rung = !!o.rung;
      o.cu = !!o.cu;
      daCoId.add(o.id);
      if (o.ai) daCoAi.add(o.ai);
      ra.push(o);
    };

    /* 1. Hạt đã gieo (L.nq.moi) */
    (nq.moi || []).forEach((m, idx) => {
      if (!m || !m.k) return;
      const safePart = String(m.ai || m.ten || m.cd || m.phe || idx).replace(/\|/g, "_");
      const key = "moi:" + m.k + ":" + safePart + ":" + (typeof m.den === "number" ? Math.round(m.den * 10) : idx);
      let p = m.ai ? ngSong(m.ai) : null;
      /* Các loại hạt bắt buộc người thật còn sống mới có thể nảy */
      if (["hen3", "hoihan", "phanboi", "mamon"].includes(m.k) && !p) return;
      if (m.k === "nhong") {
        const songNy = (nq.ny || []).map((id) => ngSong(id)).filter(Boolean);
        if (!songNy.length) return;
        p = songNy[0];
      }
      if (m.k === "keo" && !((nq.cd || {})[m.cd] > 0)) return;
      if (!p && m.ten && ["traon", "cuop", "hen3", "hoihan"].includes(m.k)) p = timTheoTen(m.ten);
      const fm = VI_MOI[m.k];
      const info = fm ? fm(m, p) : ["xam", p ? p.ten : m.ten || "Chuyện cũ", "một chuyện từng xảy ra" + chuNoi(m)];
      const conLai = typeof m.den === "number" && Number.isFinite(m.den) ? m.den - namNay : 9;
      let mau = info[0];
      if (m.k === "phanboi" && p && W.qh(p) < 20) mau = "xam";
      if (m.k === "mamon" && p && W.qh(p) < 0) mau = "do";
      them({
        id: key,
        nguon: "moi",
        nguonTen: "Hạt đã gieo",
        mau,
        ten: info[1],
        ai: p ? p.id : null,
        vi: info[2],
        moc: chuNam(m).replace(/, $/, ""),
        rung: conLai <= 1.5,
        uu: conLai <= 1.5 ? 95 : 82,
        meta: { k: m.k, den: m.den, mAi: m.ai || null, mTen: m.ten || null, mCd: m.cd || null, mPhe: m.phe || null },
      });
    });

    /* 2. Chuyện kiếp nạn (TKKN / L.nan) */
    const nan = l.nan;
    if (nan && nan.dang && nan.dang.id) {
      const d = nan.dang,
        info = VI_KN[d.id] || ["xam", "Điềm lạ", "một dấu hiệu khác thường vừa hiện ra gần đây"];
      let p = null;
      if (d.id === "phanboi") {
        p = ngSong(d.ng);
        if (!p) {
          /* nếu bạn đã chết/xoá thì chỉ giữ là chuyện cũ không trỏ tới ai */
        }
      }
      const conLuot = d.no !== null && d.no !== undefined ? d.no - (l.luot || 0) : 99;
      them({
        id: "kn:" + d.id + ":" + (nan.n || 0),
        nguon: "kn",
        nguonTen: "Kiếp nạn",
        mau: d.b === 1 ? "do" : info[0],
        ten: p ? p.ten : info[1],
        ai: p ? p.id : null,
        vi: info[2],
        moc: d.b === 1 ? "Đã thành kiếp nạn trước mắt" : "Điềm vừa nổi lên",
        rung: d.b === 1 || conLuot <= 3,
        uu: d.b === 1 ? 100 : 92,
        meta: { knId: d.id },
      });
    }

    /* 3. Ba dấu ấn sang kiếp sau (p.kc/p.giuDo, S.W.dk.q, S.W.kiep, S.W.da) */
    const w = st.W || {};
    (l.tgs || []).forEach((tg) => {
      if (!tg || tg.bc || !Array.isArray(tg.ng)) return;
      tg.ng.forEach((p) => {
        if (!p || p.chet) return;
        if (p.kc && !p.kc.xong && VI_KC[p.kc.v]) {
          const [mau, ly] = VI_KC[p.kc.v];
          them({
            id: "kc:" + p.id,
            nguon: "kc",
            nguonTen: "Dấu ấn kiếp trước",
            mau,
            ten: p.ten,
            ai: p.id,
            vi: ly,
            moc: "Vương qua luân hồi",
            rung: !p.kc.gap && (mau === "do" || p.kc.v === "lu" || p.kc.v === "con"),
            uu: 88,
            meta: { kcV: p.kc.v },
          });
        } else if (p.giuDo && !p.giuDo.gap) {
          them({
            id: "giudo:" + p.id,
            nguon: "kc",
            nguonTen: "Di vật kiếp trước",
            mau: "xam",
            ten: p.ten,
            ai: p.id,
            vi: "đang giữ một món đồ từng theo ngươi ở kiếp trước",
            moc: "Di vật cũ",
            rung: false,
            uu: 76,
          });
        }
      });
    });

    if (w.dk && w.dk.q) {
      Object.keys(w.dk.q).forEach((qk) => {
        const p = ngSong("q_" + qk);
        if (!p || daCoAi.has(p.id)) return;
        const qInfo = w.dk.q[qk];
        them({
          id: "dkq:" + qk,
          nguon: "kc",
          nguonTen: "Dấu ấn kiếp trước",
          mau: "vang",
          ten: p.ten,
          ai: p.id,
          vi: qInfo.v === "lu" ? "từng kết duyên qua kiếp trước" : "từng là bằng hữu ở kiếp trước",
          moc: qInfo.n > 1 ? "Đã nối " + qInfo.n + " kiếp" : "Từ kiếp trước",
          rung: false,
          uu: 74,
          meta: { qk },
        });
      });
    }

    if (Array.isArray(w.kiep) && w.kiep.length) {
      w.kiep.slice(-2).forEach((k, idx) => {
        if (!k || !k.ten) return;
        const kIdx = w.kiep.length - Math.min(2, w.kiep.length) + idx;
        const laThu = (k.ngay && k.ngay.k === "nguoi") || /giết|chết dưới tay|chết dưới kiếm/.test(k.ly || "");
        const tenNguoiGiet = k.ngay && k.ngay.k === "nguoi" ? k.ngay.ten : "";
        them({
          id: "kiep:" + kIdx,
          nguon: "kiep",
          nguonTen: "Kiếp trước",
          mau: laThu ? "do" : k.ket ? "vang" : "xam",
          ten: "Kiếp " + k.ten,
          ai: null,
          vi: laThu
            ? "còn sót chấp niệm vì " + (tenNguoiGiet ? "mối thù với " + tenNguoiGiet : k.ly || "một cái chết chưa yên")
            : k.ket
              ? "dư âm của một đời từng khép lại với danh hiệu " + k.ket
              : "ký ức cũ còn đọng lại từ lần " + (k.ly || "ngã xuống"),
          moc: "Kiếp thứ " + (kIdx + 1) + (k.tuoi ? ", " + so(k.tuoi) + " tuổi" : ""),
          rung: kIdx === w.kiep.length - 1 && laThu,
          uu: kIdx === w.kiep.length - 1 ? 80 : 42,
          cu: kIdx < w.kiep.length - 1,
          meta: { kIdx },
        });
      });
    }

    if (w.da && w.da.mo && Object.keys(w.da.mo).length) {
      const soAn = Object.keys(w.da.mo).length;
      them({
        id: "wda:mo",
        nguon: "kc",
        nguonTen: "Dấu ấn mang sang",
        mau: "vang",
        ten: "Đạo Tàng kiếp trước",
        ai: null,
        vi: "đã khắc lại " + soAn + " dấu ấn qua các kiếp trong thức hải",
        moc: "Theo qua mọi kiếp",
        rung: false,
        uu: 38,
        cu: true,
      });
    }

    /* 4. Tán tu và người ở cùng (TKLKH / L.lk) */
    const lk = l.lk;
    const DL = root.TKLD;
    if (lk && lk.p) {
      Object.keys(lk.p).forEach((id) => {
        const q = lk.p[id];
        const p = ngSong(id);
        if (!p || !q || q.het || q.h <= 0 || q.h >= 3) return;
        const tenCh = DL && DL.LK && p.lk && DL.LK[p.lk] ? DL.LK[p.lk].ten : "Chuyện bên đường";
        const qh = W.qh(p);
        them({
          id: "lk:" + p.id,
          nguon: "lk",
          nguonTen: "Tán tu",
          mau: qh >= 20 ? "vang" : qh <= -20 ? "do" : "xam",
          ten: p.ten,
          ai: p.id,
          vi: "còn dở dang chuyện \"" + tenCh + "\" (đã qua hồi " + q.h + ")",
          moc: "Gặp giữa thiên hạ",
          rung: (l.luot || 0) >= (q.den || 0) - 2,
          uu: (l.luot || 0) >= (q.den || 0) - 2 ? 86 : 70,
          meta: { lkId: p.id },
        });
      });
    }
    if (lk && Array.isArray(lk.nha)) {
      lk.nha.forEach((id) => {
        const p = ngSong(id);
        if (!p || daCoAi.has(p.id)) return;
        them({
          id: "lknha:" + p.id,
          nguon: "lk",
          nguonTen: "Tán tu",
          mau: "vang",
          ten: p.ten,
          ai: p.id,
          vi: "đang sống chung một mái hiên với ngươi",
          moc: "Người trong sân",
          rung: false,
          uu: 64,
          meta: { lkId: p.id },
        });
      });
    }

    /* 5. Nợ máu, kẻ thù tha mạng, người thương, chuyện nhớ (hỗ trợ cả bản lưu cũ mau0..mau4) */
    (l.giaThu || []).forEach((x, idx) => {
      if (!x || !x.ten) return;
      them({
        id: "gt:" + String(x.ten).replace(/\|/g, "_"),
        nguon: "gt",
        nguonTen: "Nợ máu",
        mau: "do",
        ten: x.ten,
        ai: null,
        vi: "từng mang nợ máu với nhà ngươi",
        moc: "Ghi trong gia sử",
        rung: true,
        uu: 90,
        meta: { ten: x.ten, idx },
      });
    });
    (l.thuDich || []).forEach((x, idx) => {
      if (!x || !x.ten) return;
      them({
        id: "td:" + String(x.ten).replace(/\|/g, "_"),
        nguon: "td",
        nguonTen: "Oán cũ",
        mau: "do",
        ten: x.ten,
        ai: null,
        vi: "ngươi từng tha mạng cho kẻ này sau một trận giao thủ",
        moc: "Từ trận cũ",
        rung: false,
        uu: 72,
        meta: { ten: x.ten, idx },
      });
    });
    (nq.ny || []).forEach((id) => {
      const p = ngSong(id);
      if (!p || daCoAi.has(p.id)) return;
      them({
        id: "ny:" + p.id,
        nguon: "ny",
        nguonTen: "Tình duyên",
        mau: "vang",
        ten: p.ten,
        ai: p.id,
        vi: "người từng gật đầu ở lại bên ngươi",
        moc: "Duyên đời này",
        rung: false,
        uu: 62,
      });
    });

    /* Chuyện giữa hai người (p.nho) trên nhân vật còn sống */
    (l.tgs || []).forEach((tg) => {
      if (!tg || tg.bc || !Array.isArray(tg.ng)) return;
      tg.ng.forEach((p) => {
        if (!p || p.chet || daCoAi.has(p.id) || !Array.isArray(p.nho) || !p.nho.length) return;
        const dau = p.nho[0];
        const info = dau && VI_NHO[dau[1]];
        if (!info) return;
        them({
          id: "nho:" + p.id,
          nguon: "nho",
          nguonTen: "Duyên nợ cũ",
          mau: info[0],
          ten: p.ten,
          ai: p.id,
          vi: info[1],
          moc: typeof dau[0] === "number" && W.lich ? W.lich(dau[0]).replace(/, tháng.*/, "") : "",
          rung: false,
          uu: info[0] === "do" ? 68 : 56,
        });
      });
    });

    /* Nghiệp đã làm (L.ng — bản lưu cũ mau1..mau4 có sẵn dữ liệu này) */
    const ngObj = l.ng || {};
    const NG_MAP = [
      ["sat", "do", "bàn tay ngươi từng kết liễu chuyện với ", 50],
      ["nhan", "vang", "ngươi từng mở lòng tha cho ", 48],
      ["tham", "xam", "ngươi từng tranh phần lợi trước mặt ", 44],
    ];
    NG_MAP.forEach(([k, mau, prefix, uu]) => {
      const ds = (ngObj[k] || []).filter((x) => x && typeof x === "string" && x.trim());
      const seen = new Set();
      ds.slice().reverse().forEach((ten) => {
        if (seen.has(ten)) return;
        seen.add(ten);
        /* nếu trùng tên người sống đang có thì bỏ qua nếu đã có sợi ai */
        const pSong = timTheoTen(ten);
        if (pSong && daCoAi.has(pSong.id)) return;
        them({
          id: "ng:" + k + ":" + String(ten).replace(/\|/g, "_"),
          nguon: "ng",
          nguonTen: "Việc đã qua",
          mau,
          ten,
          ai: null,
          vi: prefix + ten,
          moc: "Chuyện đã ghi dấu",
          rung: false,
          uu: uu - Math.min(20, seen.size * 2),
          cu: seen.size > 2,
          meta: { loai: k, ten },
        });
      });
    });

    /* Kiếp nạn cũ đã qua (TKKN / L.nan.xong) gom vào Sợi cũ */
    if (nan && nan.xong) {
      Object.keys(nan.xong).forEach((k) => {
        if (!TEN_KN_CU[k]) return;
        them({
          id: "kncu:" + k,
          nguon: "kncu",
          nguonTen: "Chuyện cũ đã qua",
          mau: "xam",
          ten: TEN_KN_CU[k],
          ai: null,
          vi: "một kiếp nạn cũ ngươi đã bước qua nhưng vết tro còn sót",
          moc: "Đã nguội",
          rung: false,
          uu: 25,
          cu: true,
        });
      });
    }

    /* Sắp xếp: rung + mới lên trước, tối đa 12 sợi trên màn hình, phần còn lại gom vào "Sợi cũ" */
    ra.sort((a, b) => (b.rung ? 1 : 0) - (a.rung ? 1 : 0) || (a.cu ? 1 : 0) - (b.cu ? 1 : 0) || b.uu - a.uu);
    if (!gomCu) return ra;
    const hien = [];
    const cu = [];
    for (const s of ra) {
      if (!s.cu && hien.length < MAX_HIEN) hien.push(s);
      else cu.push(s);
    }
    return { hien, cu, tatCa: ra };
  };

  /* ---------- 16 cảnh riêng cho hậu quả cắt và se ---------- */
  const CANH_CAT = {
    vang_nguoi: [
      "Ngươi bấm tay lên sợi tơ vàng nối với {A}. Nó không đứt cái rụp, mà tan như sương mai chạm nắng. Từ giờ về sau, {A} nhìn ngươi như nhìn một khách qua đường.",
      "Chiếc kéo vô hình khép lại. Một cái tên quen thuộc trôi khỏi đầu {A} và cũng rời khỏi tim ngươi. Gió thổi qua hiên nhà, mang theo mùi trà nguội.",
    ],
    do_nguoi: [
      "Sợi tơ đỏ căng như dây đàn. Vừa chạm kéo, nó bật mạnh vào cổ tay ngươi rồi tắt lịm. Oán khí giữa hai người tan biến, đổi lại mấy năm thọ nguyên hoá thành tro bạc trên tóc.",
      "Ngươi cắt đứt mối thù với {A}. Tiếng rít nhỏ như lửa gặp nước vang lên giữa thức hải. Từ đêm nay, {A} không còn nhớ mình từng ghét ngươi vì điều gì nữa.",
    ],
    xam_nguoi: [
      "Sợi xám đứt mềm như sợi khói. Lời hẹn còn treo giữa ngươi và {A} rơi xuống đáy ký ức không tiếng động. Ngươi thấy vai nhẹ hơn một chút, lòng cũng vơi đi một phần.",
      "Không đau, chỉ lạnh. Sợi nợ mờ nối tới {A} tuột khỏi ngón tay ngươi. Đôi bên từ nay chẳng ai còn mắc ai câu nào.",
    ],
    viec_on: [
      "Ngươi cắt sợi tơ vàng của {A}. Chuyện lành năm xưa không còn vướng lại trên đường tu của ngươi, nhưng trong ngực cũng trống đi một góc ấm.",
      "Hạt ơn cũ tan thành bụi vàng rồi bay khuất. Ngươi quay lưng bước tiếp, thọ nguyên hao mất một khúc ngắn.",
    ],
    viec_thu: [
      "Ngươi chém ngang sợi tơ đỏ của {A}. Cơn bão lẽ ra nhắm về phía ngươi chệch hướng vào khoảng không, để lại sau tai tiếng gió rít buốt lạnh.",
      "Mối hoạ còn đang gom mây bỗng đứt gãy giữa chừng. Ngươi thở phào, lau vệt máu rỉ nơi khoé miệng. Trời đất không cho không ai điều gì.",
    ],
    kiep: [
      "Sợi tơ bám theo từ kiếp trước cứng như dây sắt nguội. Ngươi phải nghiến răng rút thêm mấy năm thọ nguyên mới cắt đứt được. Giọng nói cũ trong mơ cuối cùng cũng chịu im.",
      "Cắt một dấu ấn qua luân hồi đau như xé mảnh áo dính da thịt. Nhưng từ đêm nay, giấc ngủ của ngươi chỉ còn thuộc về kiếp này.",
    ],
  };

  const CANH_SE = {
    ban: (a, b) =>
      pick([
        "Ngươi vê hai sợi tơ, buộc {A} và {B} thành một nút vàng đồng tâm. Xa cách mấy nghìn dặm, hai người ấy bỗng cùng dừng chân ngước nhìn mây chiều, như vừa nhớ ra một người bạn chưa từng gặp.",
        "Nút tơ ấm lên giữa lòng bàn tay. Duyên của {A} và {B} từ hôm nay đan vào nhau — lần sau gặp mặt, họ sẽ ngồi cùng một bàn trà mà không hiểu vì sao.",
      ])
        .replace(/\{A\}/g, a)
        .replace(/\{B\}/g, b),
    thu: (a, b) =>
      pick([
        "Hai sợi tơ xoắn ngược, đỏ sẫm lại như dây cung kéo căng. Chưa đầy một khắc sau, {A} và {B} đều bỗng thấy trong lòng bực bội không rõ nguyên do. Mối oán nhắm vào ngươi lặng lẽ rẽ sang phía nhau.",
        "Ngươi buộc {A} vào {B} bằng một nút thù ngược. Tro lửa rơi xuống cổ tay ngươi bỏng rát. Hai người ấy từ nay chỉ cần chạm mặt là tay tự đặt lên chuôi kiếm.",
      ])
        .replace(/\{A\}/g, a)
        .replace(/\{B\}/g, b),
    phan: (a, b) =>
      pick([
        "Ngươi vừa thắt xong thì nút tơ giật ngược, thít chặt vào cổ tay ngươi. {A} và {B} không hướng về nhau — cả hai cùng quay đầu, lạnh lẽo nhìn thẳng về phía có ngươi đứng.",
        "Tơ nhân quả không dễ sai khiến. Sợi dây trong tay ngươi tuột ra, quấn ngược lại người buộc nút. Cả {A} lẫn {B} đều mang một mối nghi ngờ mới dành cho ngươi.",
      ])
        .replace(/\{A\}/g, a)
        .replace(/\{B\}/g, b),
  };

  /* 4 cảnh hậu quả đến muộn của Cắt */
  const SAU_CAT = [
    (ten) => ({
      bg: "tuulau",
      txt: "Ở quán trà bên đường, ngươi chạm mặt " + ten + ". Ngươi suýt buột miệng nhắc lại chuyện cũ, nhưng ánh mắt người ấy phẳng lặng như mặt giếng không gợn sóng. Họ hỏi ngươi: \"Đạo hữu quen ta sao?\"",
      ch: [["Hai bên đã thành người dưng", 1], ...W.ap("ll+3")],
    }),
    (ten) => ({
      bg: "pho",
      txt: "Có người dáng giống " + ten + " đi ngang đúng cửa chỗ ngươi trọ, dừng lại một nhịp như tìm gì đó, rồi lắc đầu rẽ sang con ngõ khác. Món nợ cũ đã mất dấu thật rồi.",
      ch: [["Thoát một lần tìm tới", 1], ...G.ap("van+2")],
    }),
    (ten) => ({
      bg: "bequan",
      txt: "Đêm tĩnh, ngươi bất giác nghĩ tới " + ten + " mà không tài nào nhớ nổi giọng nói lẫn khuôn mặt. Đạo tâm trong veo hơn một chút, nhưng trong lòng cũng lạnh đi một phân.",
      ch: [["Lòng bớt vướng, thêm phần lạnh", 0], ...G.ap("xp+25")],
      tc: ["tinh", -4],
    }),
    (ten) => ({
      bg: "vankiem",
      txt: "Giữa ngã ba đường, một bóng người vác kiếm đứng ngơ ngác mãi rồi thở dài bỏ đi. Ngươi đứng xa nhìn, chợt nhận ra chuyện của " + ten + " nếu không cắt sớm thì hôm nay khó yên.",
      ch: [["Hoạ cũ tan theo gió", 1], ...G.ap("van+2 xp+15")],
    }),
  ];

  /* 3 cảnh hậu quả đến muộn của Se */
  const SAU_SE = {
    ban: (tenA, tenB) => ({
      bg: "phongtra",
      txt: tenA + " và " + tenB + " sánh vai tìm tới gõ cửa, đặt lên bàn một bọc thuốc và túi linh thạch. " + tenA + " cười: \"Ta với " + tenB + " mới gặp mà hợp lạ, tiện đường ghé thăm ngươi.\" Hai người ấy không hề biết sợi tơ nơi cổ tay.",
      ch: [[tenA + " và " + tenB + " cùng giúp ngươi", 1], ...G.ap("lt+" + Math.round(140 * gia()) + " hoi+100")],
    }),
    thu: (tenA, tenB) => ({
      bg: "muagat",
      txt: "Người đi đường kể chuyện náo nhiệt ở ngoài thành: " + tenA + " và " + tenB + " chẳng hiểu hiềm khích gì mà giao thủ suốt nửa canh giờ. Những chuyện phiền lẽ ra dồn về ngươi đều bị cuốn sạch vào trận ấy.",
      ch: [["Mối oán đã đổi hướng", 1], ...W.ap("ll+6 danhvong+4")],
    }),
    phan: (tenA, tenB) => ({
      bg: "dem",
      txt: "Đêm khuya có mũi tên ghim tờ giấy lên cột hiên. Không ký tên, chỉ có một câu nhắc lại đúng chuyện ngươi đã lén buộc tơ giữa " + tenA + " và " + tenB + ". Hai người họ giờ đã quay sang bắt tay để đề phòng ngươi.",
      ch: [["Tơ se phản phệ", 0], ["Có kẻ bắt đầu để mắt tới ngươi", 0]],
      gieo: { ten: tenA },
    }),
  };

  /* ---------- thao tác: Tu thần thức ---------- */
  H.giaTt = () => Math.round(45 * gia());
  H.tuTt = function () {
    const l = L();
    if (!l || l.lyDo) return null;
    if (thanThuc() >= 100) return "Thần thức đã thông suốt tận gốc.";
    const t = soTnq();
    const g = H.giaTt();
    if (l.lt >= g) {
      l.lt -= g;
    } else if (thoCon() > 2) {
      l.tuoi += 0.5;
    } else {
      return "Chưa đủ linh thạch hay thời gian để tĩnh tâm.";
    }
    const tang = ri(14, 20);
    t.tt = Math.min(100, t.tt + tang);
    const bac = bacTt();
    return "Thần thức sáng thêm (" + thanThuc() + "/100, " + TEN_TT[bac].toLowerCase() + ").";
  };

  /* ---------- thao tác: Cắt ---------- */
  H.cat = function (id) {
    const l = L(),
      st = S();
    if (!l || !st || l.lyDo) return null;
    const { tatCa } = H.ds(true);
    const s = tatCa.find((x) => x.id === id);
    if (!s) return null;
    const cost = giaTho(s, "cat");
    if (thoCon() <= cost + 1) return { loi: "Thọ nguyên chẳng còn bao nhiêu, không đủ sức cắt sợi tơ này." };
    l.thoThem = (l.thoThem || 0) - cost;

    const t = soTnq();
    const p = s.ai ? ngSong(s.ai) : null;
    const ten = p ? p.ten : s.ten;

    /* Gỡ bỏ thật nguyên do trong bản lưu */
    if (s.nguon === "moi" && l.nq && Array.isArray(l.nq.moi)) {
      const m = s.meta || {};
      const idx = l.nq.moi.findIndex(
        (x) =>
          x &&
          x.k === m.k &&
          (x.ai || null) === (m.mAi || null) &&
          (x.ten || null) === (m.mTen || null) &&
          (x.cd || null) === (m.mCd || null) &&
          (x.phe || null) === (m.mPhe || null),
      );
      if (idx >= 0) l.nq.moi.splice(idx, 1);
    } else if (s.nguon === "kn" && l.nan && l.nan.dang && l.nan.dang.id === (s.meta && s.meta.knId)) {
      l.nan.dang = null;
      l.nan.cho = (l.luot || 0) + ri(14, 22);
    } else if (s.nguon === "lk" && l.lk) {
      if (p && l.lk.p && l.lk.p[p.id]) l.lk.p[p.id].het = 1;
      if (p && l.lk.nha && l.lk.nha.includes(p.id)) {
        if (root.TKLKH && root.TKLKH.ra) root.TKLKH.ra(p);
        else {
          l.lk.nha = l.lk.nha.filter((x) => x !== p.id);
          delete p.cung;
          p.di = 0;
        }
      }
    } else if (s.nguon === "kc" && p) {
      if (p.kc) p.kc.xong = 1;
      if (p.giuDo) p.giuDo.gap = 1;
      if (s.meta && s.meta.qk && st.W && st.W.dk && st.W.dk.q) delete st.W.dk.q[s.meta.qk];
    } else if (s.nguon === "gt" && Array.isArray(l.giaThu)) {
      l.giaThu = l.giaThu.filter((x) => x && x.ten !== s.meta.ten);
    } else if (s.nguon === "td" && Array.isArray(l.thuDich)) {
      l.thuDich = l.thuDich.filter((x) => x && x.ten !== s.meta.ten);
    } else if (s.nguon === "ny" && l.nq && Array.isArray(l.nq.ny)) {
      l.nq.ny = l.nq.ny.filter((x) => x !== s.ai);
      if (p) p.nguoiTinh = 0;
    } else if (s.nguon === "ng" && l.ng && s.meta && Array.isArray(l.ng[s.meta.loai])) {
      const i = l.ng[s.meta.loai].indexOf(s.meta.ten);
      if (i >= 0) l.ng[s.meta.loai].splice(i, 1);
    } else if (s.nguon === "kiep" && s.mau === "do") {
      l.ma = Math.max(0, (l.ma || 0) - 6);
    }

    /* Người kia cũng quên ngươi */
    if (p) {
      if (p.q) {
        if (l.ql) l.ql[p.q] = 0;
        if (Array.isArray(l.lu)) l.lu = l.lu.filter((x) => x !== p.q);
        if (l.ban === p.q) l.ban = null;
      } else {
        p.qh = 0;
        if (Array.isArray(l.lu)) l.lu = l.lu.filter((x) => x !== p.id);
        if (l.ban === p.id) l.ban = null;
        delete p.tucdich;
        delete p.nguoiTinh;
        delete p.nghia;
      }
      if (l.nq && Array.isArray(l.nq.ny)) l.nq.ny = l.nq.ny.filter((x) => x !== p.id);
      p.nho = [];
      t.quen.unshift(p.id);
      t.quen.length = Math.min(24, t.quen.length);
    }

    t.cat.unshift({
      id: s.id,
      ten,
      mau: s.mau,
      nguon: s.nguon,
      cost,
      nam: G.namTg ? G.namTg() : 0,
      vi: s.vi,
    });
    if (t.cat.length > 32) t.cat.length = 32;
    if (t.cat.length >= 3 && Q.tc) Q.tc("tinh", -5);

    /* Xếp cảnh hậu quả đến muộn */
    const mauSau = s.mau === "do" ? (rnd() < 0.5 ? 1 : 3) : p ? 0 : 2;
    t.cho.push({ loai: "cat", i: mauSau, ten, luot: (l.luot || 0) + ri(2, 5) });
    if (t.cho.length > 10) t.cho.shift();

    const kieuCanh =
      s.nguon === "kiep" || s.nguon === "kc"
        ? "kiep"
        : p
          ? s.mau + "_nguoi"
          : s.mau === "vang"
            ? "viec_on"
            : "viec_thu";
    const dsTxt = CANH_CAT[kieuCanh] || CANH_CAT.xam_nguoi;
    const txt = pick(dsTxt).replace(/\{A\}/g, ten);
    const ch = [
      ["Đã cắt sợi tơ với " + ten, 1],
      ["Thọ −" + so(cost) + " năm", 0],
    ];
    if (p) ch.push([ten + " không còn nhớ tới ngươi", 0]);
    if (s.nguon === "moi" || s.nguon === "kn") ch.push(["Chuyện cũ sẽ không còn nảy nữa", 1]);
    return kq(txt, ch, { bg: s.mau === "do" ? "muagat" : "nhacu", ai: p ? (p.q ? p.q : "ng:" + p.id) : undefined, vi: "Tơ nhân quả" });
  };

  /* ---------- thao tác: Se hai sợi người còn sống ---------- */
  H.se = function (idA, idB) {
    const l = L(),
      st = S();
    if (!l || !st || l.lyDo || idA === idB) return null;
    const { tatCa } = H.ds(true);
    const sA = tatCa.find((x) => x.id === idA);
    const sB = tatCa.find((x) => x.id === idB);
    if (!sA || !sB || !sA.ai || !sB.ai || sA.ai === sB.ai) return null;
    const pA = ngSong(sA.ai),
      pB = ngSong(sB.ai);
    if (!pA || !pB) return null;
    const cost = giaTho(sA, "se");
    if (thoCon() <= cost + 1) return { loi: "Thọ nguyên chẳng còn bao nhiêu, không đủ sức se hai sợi tơ này." };
    l.thoThem = (l.thoThem || 0) - cost;

    const r = rnd();
    const xau = (sA.mau === "do" ? 0.14 : 0) + (sB.mau === "do" ? 0.14 : 0);
    const kieu = r < 0.22 + xau * 0.5 ? "phan" : r < 0.62 + xau * 0.35 ? "thu" : "ban";
    const t = soTnq();
    const ch = [["Thọ −" + so(cost) + " năm", 0]];

    if (kieu === "ban") {
      pA.tnqKet = pB.id;
      pB.tnqKet = pA.id;
      W.themQh(pA, 14);
      W.themQh(pB, 14);
      if (Q.tc) Q.tc("tinh", 4);
      ch.push([pA.ten + " và " + pB.ten + " kết duyên bằng hữu", 1]);
    } else if (kieu === "thu") {
      pA.muc = { k: "bao", ai: pB.id };
      pB.muc = { k: "bao", ai: pA.id };
      W.themQh(pA, -8);
      W.themQh(pB, -8);
      /* Nếu một trong hai có hạt thù/hẹn sắp nổ lên người chơi thì làm lệch đi */
      if (l.nq && Array.isArray(l.nq.moi)) {
        const iLech = l.nq.moi.findIndex(
          (m) => m && ["hen3", "tobao", "baothu", "phanboi"].includes(m.k) && (m.ai === pA.id || m.ai === pB.id || m.ten === pA.ten || m.ten === pB.ten),
        );
        if (iLech >= 0) {
          l.nq.moi.splice(iLech, 1);
          ch.push(["Mối oán cũ nhắm vào ngươi bị lệch hướng", 1]);
        }
      }
      ch.push([pA.ten + " và " + pB.ten + " thành oán gia của nhau", 1]);
    } else {
      W.themQh(pA, -26);
      W.themQh(pB, -26);
      l.ma = (l.ma || 0) + 5;
      if (Q.gieo) Q.gieo("baothu", ri(2, 4), { ten: pA.ten });
      ch.push(["Nút tơ phản phệ, cả hai đều sinh nghi với ngươi", 0]);
    }

    t.se.unshift({
      id: "se:" + pA.id + ":" + pB.id + ":" + (l.luot || 0),
      a: pA.id,
      b: pB.id,
      tenA: pA.ten,
      tenB: pB.ten,
      kieu,
      cost,
      nam: G.namTg ? G.namTg() : 0,
      no: (l.luot || 0) + ri(2, 5),
      xong: 0,
    });
    if (t.se.length > 24) t.se.length = 24;

    const txt = CANH_SE[kieu](pA.ten, pB.ten);
    return kq(txt, ch, { bg: kieu === "phan" ? "muagat" : "nhacu", ai: pA.q ? pA.q : "ng:" + pA.id, vi: "Tơ nhân quả" });
  };

  /* ---------- nhịp hậu quả đến muộn ---------- */
  const nhip = (H.nhip = function () {
    const l = L(),
      st = S(),
      t = T();
    if (!l || !st || !t || t.bc || l.lyDo || l.vtc || st.hang.length > 3) return;
    const s = soTnq();
    const luot = l.luot || 0;

    const toiCat = s.cho.find((x) => !x.xong && luot >= x.luot);
    if (toiCat) {
      toiCat.xong = 1;
      const fn = SAU_CAT[toiCat.i % SAU_CAT.length];
      const o = fn(toiCat.ten || "người cũ");
      if (o.tc && Q.tc) Q.tc(o.tc[0], o.tc[1]);
      st.hang.push({ k: "kq", bg: o.bg, vi: "Dư âm cắt tơ", txt: o.txt, ch: o.ch });
      s.cho = s.cho.filter((x) => !x.xong);
      return;
    }

    const toiSe = s.se.find((x) => !x.xong && luot >= x.no);
    if (toiSe) {
      toiSe.xong = 1;
      const pA = ngSong(toiSe.a),
        pB = ngSong(toiSe.b);
      if (!pA || !pB) {
        /* một trong hai người đã mất/xoá: đóng lặng lẽ, tuyệt đối không trỏ tới người đã xoá */
        st.hang.push({
          k: "kq",
          bg: "mo",
          vi: "Nút tơ đã nguội",
          txt: "Sợi tơ ngươi từng se giữa " + toiSe.tenA + " và " + toiSe.tenB + " khẽ rung một lần rồi chùng xuống. Thế gian đã thiếu mất một đầu dây.",
          ch: [["Duyên cũ tự tan", 0]],
        });
        return;
      }
      const o = SAU_SE[toiSe.kieu](pA.ten, pB.ten);
      if (o.gieo && Q.gieo) Q.gieo("baothu", ri(2, 4), o.gieo);
      st.hang.push({ k: "kq", bg: o.bg, vi: "Hậu quả se tơ", txt: o.txt, ch: o.ch, ai: pA.q ? pA.q : "ng:" + pA.id });
    }
  });

  const luot0 = G.luot;
  if (luot0) {
    G.luot = function () {
      const r = luot0.apply(this, arguments);
      try {
        nhip();
      } catch (e) {
        loi(e);
      }
      return r;
    };
  }

  /* ---------- giao diện 390×844 ---------- */
  const ICON_TO =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="2.6"/><circle cx="5.2" cy="6.2" r="1.8"/><circle cx="18.8" cy="7" r="1.8"/><circle cx="6.2" cy="18.2" r="1.8"/><circle cx="18.4" cy="17.8" r="1.8"/><path d="M10.1 10.2Q8 8.2 6.7 7.1M13.9 10.3Q16.2 8.8 17.3 7.8M10.2 13.9Q8.3 16 7.3 17M13.8 13.9Q16.1 15.8 17.2 16.8"/></svg>';
  const MAU_HEX = { vang: "#e5bf5c", do: "#e05a46", xam: "#9ba3a0" };
  const TEN_MAU = { vang: "Ơn", do: "Thù", xam: "Nợ" };
  let dangChonId = "";

  const boTri = (ds) => {
    const cx = 170,
      cy = 152,
      n = ds.length;
    return ds.map((s, i) => {
      const a = -Math.PI / 2 + (i * Math.PI * 2) / Math.max(1, n);
      const rx = n > 8 ? (i % 2 ? 128 : 108) : 116;
      const ry = n > 8 ? (i % 2 ? 114 : 96) : 102;
      const x = cx + Math.cos(a) * rx;
      const y = cy + Math.sin(a) * ry;
      /* điểm uốn tạo độ mềm tự nhiên cho sợi tơ */
      const lx = (i % 2 ? 1 : -1) * (10 + (i % 3) * 6);
      const mx = (cx + x) / 2 - Math.sin(a) * lx;
      const my = (cy + y) / 2 + Math.cos(a) * lx;
      return { s, x, y, mx, my };
    });
  };

  (root.TKMOD = root.TKMOD || []).push((U) => {
    const { TO, HD, nut, nho, esc, avaTa, avaNg, nhac, luu, dong, ve, veTo } = U;

    const svgSoDo = (hien, tt) => {
      const nutDs = boTri(hien);
      const lines = nutDs
        .map(({ s, x, y, mx, my }) => {
          const chon = s.id === dangChonId;
          const m = MAU_HEX[s.mau];
          const rung = s.rung && tt >= 1;
          return (
            '<path class="tnq-soi' +
            (rung ? " tnq-rung" : "") +
            (chon ? " tnq-chon" : "") +
            '" d="M170 152 Q' +
            mx.toFixed(1) +
            " " +
            my.toFixed(1) +
            " " +
            x.toFixed(1) +
            " " +
            y.toFixed(1) +
            '" stroke="' +
            m +
            '" stroke-width="' +
            (chon ? "3.2" : s.rung ? "2.4" : "1.8") +
            '" fill="none" stroke-linecap="round"/>'
          );
        })
        .join("");

      const nodes = nutDs
        .map(({ s, x, y }) => {
          const chon = s.id === dangChonId;
          const rung = s.rung && tt >= 1;
          const nhan = tenCap(s, tt);
          const ngan = nhan.length > 11 ? nhan.slice(0, 10) + "…" : nhan;
          const left = ((x / 340) * 100).toFixed(2);
          const top = ((y / 304) * 100).toFixed(2);
          const mat = s.ai && tt >= 1 ? avaNg(s.ai) : '<span class="tnq-cham-to" style="--m:' + MAU_HEX[s.mau] + '"></span>';
          return (
            '<button class="tnq-nut tnq-' +
            s.mau +
            (rung ? " tnq-rung" : "") +
            (chon ? " tnq-chon" : "") +
            '" style="left:' +
            left +
            "%;top:" +
            top +
            "%;--m:" +
            MAU_HEX[s.mau] +
            '" data-a="tnqChon|' +
            esc(s.id) +
            '" aria-label="' +
            esc(nhan) +
            '">' +
            mat +
            "<b>" +
            esc(ngan) +
            "</b></button>"
          );
        })
        .join("");

      return (
        '<div class="tnq-ban"><svg viewBox="0 0 340 304" aria-hidden="true">' +
        '<circle cx="170" cy="152" r="108" fill="none" stroke="rgba(236,228,211,.06)" stroke-dasharray="3 5"/>' +
        lines +
        '</svg><div class="tnq-giua">' +
        avaTa() +
        "<span>Ngươi</span></div>" +
        nodes +
        "</div>"
      );
    };

    const theChiTiet = (s, tatCa, tt) => {
      if (!s) {
        return '<div class="tnq-hop tnq-trong"><p>Chạm một nút tơ quanh ngươi để nhìn rõ ai và vì sao. Đừng hỏi sau này sẽ ra sao — sợi tơ không nói trước.</p></div>';
      }
      const ten = tenCap(s, tt);
      const vi = viSaoCap(s, tt);
      const giaCat = giaTho(s, "cat");
      const giaSe = giaTho(s, "se");
      const coNguoiKhac = s.ai && tatCa.some((x) => x.ai && x.ai !== s.ai);
      return (
        '<div class="tnq-hop tnq-m-' +
        s.mau +
        '"><div class="tnq-dau">' +
        '<span class="tnq-loai" style="--m:' +
        MAU_HEX[s.mau] +
        '">' +
        TEN_MAU[s.mau] +
        (s.rung && tt >= 1 ? " · sắp trả" : "") +
        "</span>" +
        "<small>" +
        esc(s.nguonTen) +
        "</small></div>" +
        "<h3>" +
        esc(ten) +
        "</h3><p>" +
        esc(vi[0].toUpperCase() + vi.slice(1)) +
        ".</p>" +
        '<div class="hang tnq-hanh">' +
        nut("tnqCat|" + esc(s.id), "Cắt tơ", "Quên hẳn · −" + so(giaCat) + " năm thọ", { cl: "nho do" }) +
        nut("moTo|tonhanqua|se|" + esc(s.id), "Se tơ", coNguoiKhac ? "Buộc người khác · −" + so(giaSe) + " năm thọ" : "Cần hai người còn sống", {
          cl: "nho",
          tat: !coNguoiKhac,
        }) +
        "</div></div>"
      );
    };

    TO.tonhanqua = function (cheDo, arg) {
      const l = L();
      if (!l) return ["Tơ nhân quả", "<p>Chưa nhập đời.</p>"];
      const { hien, cu, tatCa } = H.ds(true);
      const tt = bacTt();
      const diemTt = thanThuc();
      const t = soTnq();
      const conTho = thoCon();
      const thoChu = conTho > 1e8 ? "Bất tử" : so(conTho) + " năm";

      /* Danh sách sợi cũ gộp lại */
      if (cheDo === "cu") {
        const dsCu = cu
          .map((s) => {
            const giaCat = giaTho(s, "cat");
            return (
              '<div class="kh tnq-hang"><span class="tnq-cham-to" style="--m:' +
              MAU_HEX[s.mau] +
              '"></span><span><b>' +
              esc(tenCap(s, tt)) +
              "</b><small>" +
              TEN_MAU[s.mau] +
              " · " +
              esc(viSaoCap(s, tt)) +
              "</small></span>" +
              nho("tnqCat|" + esc(s.id), "Cắt −" + so(giaCat), { cl: "nho do" }) +
              "</div>"
            );
          })
          .join("");
        return [
          "Sợi cũ (" + cu.length + ")",
          "<p>Những mối dây xa hơn hoặc chuyện đã nguội, gộp lại ở đây.</p>" +
            (dsCu ? '<div class="ds">' + dsCu + "</div>" : "<p>Không còn sợi cũ nào.</p>") +
            nut("moTo|tonhanqua", "Quay lại", "", { cl: "nut nhat" }),
        ];
      }

      /* Sổ ghi các sợi đã cắt / đã se */
      if (cheDo === "so") {
        const cats = t.cat
          .slice(0, 12)
          .map(
            (x) =>
              '<div class="kh"><span><b>' +
              esc(x.ten) +
              "</b><small>Đã cắt · −" +
              so(x.cost) +
              " năm thọ" +
              (x.nam ? " · năm " + so(x.nam) : "") +
              "</small></span></div>",
          )
          .join("");
        const ses = t.se
          .slice(0, 12)
          .map(
            (x) =>
              '<div class="kh"><span><b>' +
              esc(x.tenA) +
              " — " +
              esc(x.tenB) +
              "</b><small>Đã se · −" +
              so(x.cost) +
              " năm thọ · " +
              (x.xong ? "đã ứng" : "đang quấn") +
              "</small></span></div>",
          )
          .join("");
        return [
          "Dấu cắt và nút se",
          (cats ? '<h3>Đã cắt</h3><div class="ds">' + cats + "</div>" : "") +
            (ses ? '<h3>Đã se</h3><div class="ds">' + ses + "</div>" : "") +
            (!cats && !ses ? "<p>Chưa từng cắt hay se sợi tơ nào.</p>" : "") +
            nut("moTo|tonhanqua", "Quay lại", "", { cl: "nut nhat" }),
        ];
      }

      /* Màn chọn người thứ hai để se tơ */
      if (cheDo === "se") {
        const sA = tatCa.find((x) => x.id === arg);
        if (!sA || !sA.ai) return TO.tonhanqua();
        const cost = giaTho(sA, "se");
        const ung = tatCa.filter((x) => x.ai && x.ai !== sA.ai);
        const rows = ung
          .map(
            (sB) =>
              '<div class="kh tnq-hang"><span class="tnq-cham-to" style="--m:' +
              MAU_HEX[sB.mau] +
              '"></span><span><b>' +
              esc(tenCap(sB, tt)) +
              "</b><small>" +
              TEN_MAU[sB.mau] +
              " · " +
              esc(viSaoCap(sB, tt)) +
              "</small></span>" +
              nho("tnqSe|" + esc(sA.id) + "|" + esc(sB.id), "Se", { cl: "nho do" }) +
              "</div>",
          )
          .join("");
        return [
          "Se tơ với " + tenCap(sA, tt),
          "<p>Buộc sợi tơ này vào một người khác. Có thể thành bạn, thành thù, hoặc phản lại chính ngươi. Giá: <b>−" +
            so(cost) +
            " năm thọ</b>.</p>" +
            (rows ? '<div class="ds">' + rows + "</div>" : "<p>Không tìm thấy người thứ hai nào còn sống.</p>") +
            nut("moTo|tonhanqua", "Quay lại", "", { cl: "nut nhat" }),
        ];
      }

      /* Trang chính */
      if (!hien.some((x) => x.id === dangChonId)) {
        const rungDau = hien.find((x) => x.rung);
        dangChonId = (rungDau || hien[0] || {}).id || "";
      }
      const chon = hien.find((x) => x.id === dangChonId) || null;
      const giaTt = H.giaTt();
      const ttNhan = l.lt >= giaTt ? "Tốn " + so(giaTt) + " linh thạch" : "Tốn nửa năm";
      const header =
        '<div class="tnq-dinh"><div><small>Thần thức</small><b>' +
        TEN_TT[tt] +
        " · " +
        diemTt +
        "/100</b></div><div><small>Thọ còn</small><b>" +
        thoChu +
        "</b></div>" +
        nho("tnqTu", "Tu thần thức", { tat: diemTt >= 100, cl: "nho" }) +
        "</div>";

      const chuGiai =
        '<div class="tnq-cg">' +
        '<span><i style="background:' + MAU_HEX.vang + '"></i>Ơn</span>' +
        '<span><i style="background:' + MAU_HEX.do + '"></i>Thù</span>' +
        '<span><i style="background:' + MAU_HEX.xam + '"></i>Nợ</span>' +
        "<span>Rung nhẹ: sắp tới ngày trả</span></div>";

      const cuNut =
        '<div class="hang tnq-phu">' +
        (cu.length ? nut("moTo|tonhanqua|cu", "Sợi cũ (" + cu.length + ")", "Gộp các sợi xa", { cl: "nut nhat" }) : "") +
        (t.cat.length || t.se.length
          ? nut("moTo|tonhanqua|so", "Đã cắt / se (" + (t.cat.length + t.se.length) + ")", "", { cl: "nut nhat" })
          : "") +
        "</div>";

      return [
        "Tơ nhân quả",
        header +
          (hien.length
            ? svgSoDo(hien, tt) + chuGiai + theChiTiet(chon, tatCa, tt)
            : '<div class="tnq-hop"><p>Quanh ngươi lúc này chưa thấy sợi tơ nào rõ ràng. Cứ đi qua thêm vài cuộc gặp, nhân quả sẽ tự dệt thành lưới.</p></div>') +
          cuNut +
          '<p class="gt tnq-tip">' +
          esc(ttNhan) +
          " khi tu thần thức. Sợi tơ chỉ cho biết ai và vì sao, không báo trước ngày mai.</p>",
      ];
    };

    HD.tnqChon = (id) => {
      dangChonId = id;
      veTo();
    };
    HD.tnqTu = () => {
      const r = H.tuTt();
      if (r) nhac(r);
      veTo();
      luu();
    };
    HD.tnqCat = (id) => {
      const r = H.cat(id);
      if (!r) return nhac("Sợi tơ này đã tan rồi.");
      if (r.loi) return nhac(r.loi);
      dangChonId = "";
      dong();
      luu();
      ve();
    };
    HD.tnqSe = (idA, idB) => {
      const r = H.se(idA, idB);
      if (!r) return nhac("Chưa se được hai sợi tơ này.");
      if (r.loi) return nhac(r.loi);
      dangChonId = "";
      dong();
      luu();
      ve();
    };

    /* Lối vào 1: nút tròn cạnh bản đồ (cùng hàng Đạo Ấn, Vạn Tượng Cảnh) */
    const nutBen0 = U.nutBen;
    U.nutBen = function () {
      const cu = nutBen0 ? nutBen0.apply(this, arguments) : "";
      const l = L();
      if (!l || !l.tgs || (W.T && W.T().bc)) return cu;
      const { hien } = H.ds(true);
      const coRung = hien.some((x) => x.rung);
      return (
        '<button class="tron tnq-mo' +
        (coRung ? " tnq-corung" : "") +
        '" data-a="moTo|tonhanqua" aria-label="Tơ nhân quả">' +
        ICON_TO +
        (coRung ? '<i class="tnq-cham"></i>' : "") +
        "</button>" +
        cu
      );
    };

    /* Lối vào 2: đầu bảng Nhân mạch */
    const nguoi0 = TO.nguoi;
    if (nguoi0) {
      TO.nguoi = function () {
        const r = nguoi0.apply(this, arguments);
        try {
          if (Array.isArray(r) && typeof r[1] === "string") {
            const { tatCa } = H.ds(true);
            const soRung = tatCa.filter((x) => x.rung).length;
            const mo = tatCa.length
              ? so(tatCa.length) + " sợi đang nối" + (soRung ? " · " + soRung + " sắp trả" : "")
              : "Chưa thấy sợi tơ nào";
            const nutTo = '<div class="viec mot tnq-loi">' + nut("moTo|tonhanqua", "Tơ nhân quả", mo, { cl: soRung ? "tnq-nong" : "" }) + "</div>";
            r[1] = nutTo + r[1];
          }
        } catch (e) {
          loi(e);
        }
        return r;
      };
    }

    /* Lối vào 3: trong mục Thêm */
    const them0 = TO.them;
    if (them0) {
      TO.them = function () {
        const r = them0.apply(this, arguments);
        try {
          if (Array.isArray(r) && typeof r[1] === "string") {
            const { tatCa } = H.ds(true);
            const mo = tatCa.length ? so(tatCa.length) + " sợi đang nối" : "Xem nhân quả quanh ngươi";
            r[1] = r[1].replace('<div class="viec">', '<div class="viec">' + nut("moTo|tonhanqua", "Tơ nhân quả", mo));
          }
        } catch (e) {
          loi(e);
        }
        return r;
      };
    }
  });

  H.CANH_CAT = CANH_CAT;
  H.CANH_SE = CANH_SE;
  H.SAU_CAT = SAU_CAT;
  H.SAU_SE = SAU_SE;
  root.TKTNQ = H;
  if (typeof module !== "undefined") module.exports = H;
})(typeof window !== "undefined" ? window : globalThis);
