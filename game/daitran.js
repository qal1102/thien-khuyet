/* Thiên Khuyết: đại trận và cố nhân kiếp trước.
   Trận lớn thì có một nén nhang chuẩn bị. Kẻ địch lớn cũng biết học: chiêu ngươi dùng nhiều nhất, nó đã xem đi xem lại.
   Kiếp trước ngươi sống ra sao, kiếp này sẽ gặp lại đúng như vậy. */
(function (root) {
  const G = root.TKG || require("./engine.js"),
    W = root.TKW || require("./gioi.js"),
    D = root.TKD || require("./data.js");
  const Q = root.TKNQ || require("./nhanqua.js");
  const H = {};
  const S = () => G.state(),
    L = () => S().L,
    T = () => W.T && W.T(),
    ri = G.ri,
    pick = G.pick,
    may = (p) => G.rnd() * 100 < p,
    kep = (x, a, b) => Math.max(a, Math.min(b, x)),
    so = G.so,
    gia = () => G.giaTri(),
    lvTa = () => L().r * 4 + L().t,
    kq = (...a) => G.kq(...a);

  /* ---------- chiêu quen tay thì kẻ mạnh đã phòng ---------- */
  const DG = () => (L().dg = L().dg || {});
  const quenTay = () => {
    const d = DG(),
      tong = Object.values(d).reduce((a, b) => a + b, 0),
      m = Object.keys(d).sort((a, b) => d[b] - d[a])[0];
    return m && m !== "phocong" && tong >= 24 && d[m] / tong > 0.34 && G.ct(m) ? m : null;
  };
  H.quenTay = quenTay;
  const tao0 = G.taoDich;
  G.taoDich = function (o) {
    const d = tao0.apply(this, arguments);
    if (o && o.trum && o.loai === "nguoi" && L() && L().r >= 2 && !o.ta) {
      const k = quenTay();
      if (k) d.khang = k;
    }
    return d;
  };
  const uoc0 = G.uocSat;
  G.uocSat = function (id, T1) {
    const x = uoc0.apply(this, arguments);
    return T1 && T1.d && T1.d.khang === id ? x * 0.62 : x;
  };
  const ra0 = G.ra;
  G.ra = function (id) {
    const c = S().canh,
      T1 = c && c.T,
      fx = ra0.apply(this, arguments);
    try {
      if (fx && fx.length && L().sk && (L().sk[id] || id === "phocong")) {
        const d = DG();
        d[id] = (d[id] || 0) + 1;
        if (d[id] > 60) for (const k in d) d[k] = Math.floor(d[k] / 2);
        if (T1.d.khang === id && !T1.dk) {
          T1.dk = 1;
          const x = fx.find((y) => y.ai === "dich") || fx[0];
          x.noi = pick(['"Chiêu này ta xem ngươi dùng cả trăm lần rồi."', '"Lại chiêu đó. Đổi món đi."', '"Ta mất ba năm chỉ để học cách đỡ một chiêu này."']);
        }
      }
    } catch (e) {}
    return fx;
  };

  /* ---------- một nén nhang trước trận ---------- */
  const nguoiGiup = () => {
    const l = L(),
      a = [];
    if (l.ban) {
      const b = W.ngId(l.ban) || (G.nv && G.nv(l.ban));
      if (b && !b.chet) a.push(b.ten);
    }
    (l.lu || []).forEach((id) => {
      const p = W.ngId(id);
      if (p && !p.chet && !a.includes(p.ten)) a.push(p.ten);
    });
    (l.de || []).filter((d) => !d.chet && !d.nv && d.tuoi >= 16 && d.trung >= 55).sort((x, y) => y.trung - x.trung).slice(0, 2).forEach((d) => a.push(d.ten));
    if (T()) T().ng.filter((p) => !p.chet && p.nghia && p.tu >= 18).slice(0, 2).forEach((p) => !a.includes(p.ten) && a.push(p.ten));
    return a;
  };
  const giaTran = () => Math.round(110 * gia());
  /* đồ kém thì trận lớn khó, nhưng không bao giờ thành bức tường: chuẩn bị đủ vẫn có cửa thắng */
  H.vua = (o, san) => {
    const l = L(),
      m = l.mau;
    l.mau = 1;
    const a = G.st(),
      d = tao0(o),
      x = (a.CONG * (1.7 + l.r * 0.07) * (1 + (a.bao * a.bst) / 1e4) * a.MAU) / (d.cong * d.max * 0.92);
    l.mau = m;
    if (x > 0 && isFinite(x) && x < san) o.kho = (o.kho || 1) * Math.sqrt(x / san);
    return o;
  };
  H.mo = (o, sau, args, ex) => {
    const l = L();
    ex = ex || {};
    o = H.vua(Object.assign({ loai: "nguoi", trum: 1, h: pick(Object.keys(D.H)) }, o), ex.san || 0.62);
    l.tl = { o: Object.assign({ loai: "nguoi", trum: 1 }, o), sau, args: args || [], txt: ex.txt || "Còn một nén nhang trước trận.", lui: ex.lui || null, da: {}, buoc: 2, bg: ex.bg };
    return ve();
  };
  const nhanXet = (t) => G.duBao(t.o)[0].toLowerCase();
  function ve(them) {
    const l = L(),
      t = l.tl;
    if (!t) return kq("Trận ấy đã qua.", []);
    const g = nguoiGiup(),
      gt = giaTran(),
      k = quenTay(),
      het = t.buoc <= 0;
    const nt = "Lượng sức: " + nhanXet(t) + ". Còn kịp làm " + (t.buoc || "không") + (t.buoc ? " việc." : " việc nào nữa.");
    const lua = [
      ["Vào trận", "Máu " + Math.round(l.mau * 100) + "%, " + nhanXet(t), "tlLam", ["vao"]],
      ["Dò chiêu đối phương", t.da.do ? "Đã dò" : "Biết hành, biết chỗ hở. Địch yếu đi 7%", "tlLam", ["do"], het || !!t.da.do],
      ["Bày trận", t.da.tran ? "Trận đã thành" : so(gt) + " linh thạch. Địch yếu đi 12%", "tlLam", ["tran"], het || !!t.da.tran || l.lt < gt],
      ["Gọi người đứng cùng", t.da.goi ? "Đã tới đủ" : g.length ? g.slice(0, 3).join(", ") + ". Địch yếu đi " + Math.min(16, 6 + g.length * 3) + "%" : "Chưa có ai để gọi", "tlLam", ["goi"], het || !!t.da.goi || !g.length],
      ...(root.TKCD ? [["Chọn chỗ đánh", t.o.dia ? root.TKCD.DIA[t.o.dia][0] + ", " + root.TKCD.DIA[t.o.dia][2].toLowerCase() : "Dụ địch tới nơi có lợi cho chiêu của ngươi", "tlLam", ["dia"], het || !!t.o.dia]] : []),
      ["Ngồi điều tức", l.mau > 0.97 ? "Khí huyết đang đầy" : "Hồi đầy máu", "tlLam", ["hoi"], het || l.mau > 0.97],
    ];
    if (t.lui) lua.push([t.lui[0], "Không đánh nữa", "tlLam", ["lui"]]);
    S().canh = { k: "chon", bg: t.bg || "loi", txt: (them ? them + " " : t.txt + " ") + nt + (k && !them && t.o.loai === "nguoi" && l.r >= 2 ? " Chiêu " + G.ct(k).ten + " ngươi dùng quá nhiều, kẻ này hẳn đã phòng." : ""), lua };
    return S().canh;
  }
  G.tlLam = (k, d) => {
    const l = L(),
      t = l.tl;
    if (!t) return kq("Trận ấy đã qua.", []);
    if (k === "vao") {
      const { o, sau, args } = t;
      delete l.tl;
      return W.danh(o, sau, args);
    }
    if (k === "lui") {
      const f = t.lui && t.lui[1];
      delete l.tl;
      return f && G[f] ? G[f](...((t.lui && t.lui[2]) || [])) : kq("Ngươi quay lưng, đi rất chậm, để không ai nghĩ là chạy.", []);
    }
    if (t.buoc <= 0) return ve();
    if (k === "dia") {
      const C = root.TKCD;
      t.ba = t.ba || C.ba();
      if (!d) return (S().canh = { k: "chon", bg: "nui", txt: "Ngươi trải bản đồ vùng này ra đất, lấy ba hòn sỏi chặn góc. Có ba nơi kịp dẫn chúng tới.", lua: t.ba.map((x) => [C.DIA[x][0], C.moTa(x, t.o.h, t.da.do), "tlLam", ["dia", x]]).concat([["Thôi, đánh ngay tại đây", "", "tlLam", ["dia", "thoi"]]]) });
      if (d === "thoi" || !C.DIA[d]) return ve();
      t.buoc--;
      t.o.dia = d;
      return ve(C.DIA[d][4]);
    }
    t.buoc--;
    if (k === "do") {
      t.da.do = 1;
      t.o.h = t.o.h || pick(Object.keys(D.H));
      t.o.kho = (t.o.kho || 1) * 0.93;
      const khac = Object.keys(D.KHAC).find((h) => D.KHAC[h] === t.o.h);
      return ve("Ngươi nấp nhìn nửa canh giờ. Đối phương hành " + D.H[t.o.h][0] + (khac && D.H[khac] ? ", sợ nhất hành " + D.H[khac][0] : "") + ".");
    }
    if (k === "tran") {
      l.lt -= giaTran();
      t.da.tran = 1;
      t.o.kho = (t.o.kho || 1) * 0.88;
      return ve("Tám lá cờ cắm xuống tám hướng. Lá cuối cùng cắm hơi lệch, ngươi nhổ lên cắm lại.");
    }
    if (k === "goi") {
      const g = nguoiGiup();
      t.da.goi = 1;
      t.o.kho = (t.o.kho || 1) * (1 - Math.min(16, 6 + g.length * 3) / 100);
      return ve(g[0] + (g.length > 1 ? " và " + g[1] : "") + " tới, không hỏi đánh ai, chỉ hỏi đứng chỗ nào.");
    }
    l.mau = 1;
    return ve("Ngươi nhắm mắt, đếm hơi thở. Đếm tới một nghìn thì khí huyết đầy lại.");
  };

  /* trận khép lại kiếp của gói kết truyện cũng đi qua cửa này */
  const danh0 = W.danh;
  W.danh = function (o, sau, args) {
    if (sau === "v18thang" && o && !o._cb && L() && !L().tl) {
      o._cb = 1;
      o.trum = o.trum || 0;
      return H.mo(o, sau, args, { txt: "Đây là trận cuối cùng của kiếp này. " + o.ten + " còn đứng xa, đủ xa để ngươi thở một hơi.", bg: "vankiem", san: 0.5 });
    }
    return danh0.apply(this, arguments);
  };

  /* ---------- cố nhân kiếp trước ---------- */
  const MA = /tẩu hoả|nhập ma|ma đầu|hoá ma/i;
  const vaiKt = (k) => (k.r >= 9 ? "tien" : MA.test(k.ly || "") || (k.kq && k.kq.ac > 45) ? "ma" : k.kq && k.kq.con ? "to" : "an");
  const VKT = {
    tien: ["Tiên nhân nhớ tên cũ", "ngồi trên một chiếc ghế ở Tiên Giới"],
    ma: ["Ma đầu bị cả vùng truy nã", "đi tới đâu, giếng cạn tới đó"],
    to: ["Lão tổ của một gia tộc lớn", "con cháu đông tới mức không nhớ hết tên"],
    an: ["Ẩn sĩ không ai biết tên", "ngồi câu cá bên sông, giỏ lúc nào cũng rỗng"],
  };
  const ket0 = G.sangKiep;
  G.sangKiep = function () {
    const l = L();
    if (l) {
      const k = S().W.kiep[S().W.kiep.length - 1];
      if (k && !k.kq) k.kq = { ac: Math.round(l.acdanh || 0), con: (l.con || []).filter((c) => !c.chet).length, tong: l.tm ? l.tm.ten : null, ho: String(l.ten || "").split(" ")[0], lu: (l.lu || []).map((id) => (W.ngId(id) || {}).ten).filter(Boolean)[0] || null, chieu: quenTay() };
    }
    return ket0.apply(this, arguments);
  };
  const KT = () => (L().kt = L().kt || { b: 0, luot: 0 });
  const kiepT = () => {
    const a = (S().W && S().W.kiep) || [];
    return a[a.length - 1];
  };
  H.vai = () => (kiepT() ? vaiKt(kiepT()) : null);
  function sinhKt() {
    const l = L(),
      k = kiepT(),
      t = T(),
      m = KT();
    /* chỉ có thật khi ngươi đã bỏ ký ức lại trên cầu mà lòng còn vướng: phần bỏ lại ấy tự đi bộ về */
    if (!k || m.id || !t || t.bc || !l.dk || !["uong", "nhap"].includes(l.dk.k) || !(k.chap && k.chap.length)) return;
    const v = vaiKt(k);
    if (v === "tien" ? t.g !== 2 : t.g !== 0 || l.r < 1) return;
    const n = pick(t.noi.filter((q) => !q.mat && (v === "ma" ? ["hang", "rung", "an", "hoang"].includes(q.k) || !q.phe : v === "to" ? ["thanh", "kinh", "tran", "gia"].includes(q.k) : true)) || t.noi) || t.noi[0];
    const cap = [19, 35, 79][t.g],
      p = W.taoNg({ o: n.id, gt: k.gt, lv: kep(Math.max(lvTa() + 2, Math.min(k.r * 4 + k.t, lvTa() + 7)), 0, cap), anh: k.anh });
    p.ten = k.ten;
    if (k.dm) p.dm = k.dm;
    p.ktr = 1;
    p.tu = 60;
    p.tam = v === "ma" ? "lanh" : v === "to" ? "nghia" : "hien";
    p.giu = 1;
    m.id = p.id;
    m.v = v;
    m.luot = l.luot + ri(2, 6);
    m.noi = n.ten;
  }
  function ktHen() {
    const l = L(),
      m = KT(),
      k = kiepT();
    if (!m.id || l.luot < m.luot || m.b >= 2) return;
    const p = W.ngId(m.id);
    if (!p || p.chet) {
      m.b = 9;
      return;
    }
    if (m.b === 0) {
      m.b = 1;
      m.luot = l.luot + ri(6, 10);
      const c = { tien: "Có người đọc to sổ tiên tịch, tới một cái tên thì khựng lại: người này đã chết, mà chữ ký điểm danh sáng nay vẫn còn ướt mực.", ma: "Tờ truy nã mới dán ở cổng chợ. Người trong tranh chết đã lâu, ai cũng biết. Vậy mà đêm qua có kẻ mang đúng gương mặt ấy đi ra từ phía nghĩa trang.", to: "Trong từ đường nhà nọ, bài vị của một người đã khuất cứ đêm xuống lại quay mặt ra cửa. Sáng nay người ta thấy trên ghế gia chủ có vết ngồi còn ấm.", an: "Dân bên sông bảo dạo này có người lạ ngồi câu, lưỡi câu thẳng, áo ướt mãi không khô, gặp ai cũng hỏi đường tới chỗ ngươi." }[m.v];
      S().hang.push({ k: "kq", tn: 1, lon: 1, bg: "muagat", txt: c + " Cái tên ấy là " + k.ten + ". Đang ở " + m.noi + ". Hôm qua cầu, ngươi có bỏ lại một thứ. Hình như nó đã tự đi bộ về.", ch: [["Phần ngươi bỏ lại trên cầu: " + k.ten, 1]] });
      return;
    }
    m.b = 2;
    S().hang.push({
      k: "chon", tn: 1, lon: 1, bg: "vankiem",
      txt: { tien: k.ten + " đứng đợi ngươi ở cuối bậc đá, chân không in bóng. \"Ta không phải người sống. Ta là những gì ngươi không muốn mang theo.\"", ma: k.ten + " đứng giữa đường, áo còn ướt máu người khác. \"Lạ thật. Cả đời ta chưa sợ ai, mà nhìn ngươi thì ta lại muốn khóc.\"", to: k.ten + " ngồi trong từ đường, giữa khói hương thắp cho chính mình. \"Con cháu không thấy ta. Chỉ ngươi thấy. Vì ta là của ngươi mà.\"", an: k.ten + " kéo cần lên, lưỡi câu thẳng tuột. \"Bát canh hôm ấy ngươi uống ngon lành lắm. Còn ta thì đi bộ mất mấy chục năm.\"" }[m.v],
      lua: m.v === "ma"
        ? [["Kết thúc nghiệp của chính mình", "Trận lớn", "ktChon", ["danh"]], ["Ngồi xuống, nghe hết", "Mất một đêm", "ktChon", ["nghe"]], ["Quay đi", "Có những chuyện không cần nhớ", "ktChon", ["di"]]]
        : [["Xin một lời dạy", "Kiếp trước đã trả giá để biết điều này", "ktChon", ["day"]], ["Ngồi uống với chính mình một chén", "Không hỏi gì", "ktChon", ["uong"]], [m.v === "tien" ? "Xin tỉ thí một trận" : "Hỏi ngày xưa mình chết thế nào", m.v === "tien" ? "Trận lớn" : "Sự thật, dễ nghe hay không thì chưa biết", "ktChon", [m.v === "tien" ? "danh" : "hoi"]]],
    });
  }
  G.ktChon = (c) => {
    try { if (root.TKDK && c !== "di" && c !== "danh") root.TKDK.nho(40); } catch (e) {}
    const l = L(),
      m = KT(),
      k = kiepT() || { ten: "Người cũ", tuoi: 100, ly: "không rõ" },
      p = m.id && W.ngId(m.id);
    if (c === "danh") {
      const o = { ten: k.ten, anh: p && p.anh, lv: kep(lvTa(), 0, 79), kho: 0.84, trum: 1, loai: "nguoi", h: "ma" };
      if (p) o.bienId = p.id;
      return H.mo(o, "ktXong", [], { txt: "Hai người rút kiếm cùng một kiểu, cùng một nhịp, cùng nghiêng đầu về bên trái.", lui: ["Tra kiếm vào vỏ", "ktLui"], bg: "vankiem" });
    }
    if (c === "nghe" || c === "uong") {
      if (p) {
        p.kc = null;
        W.chetNg(p, "tan vào sương sớm", 0);
      }
      Q.tc && Q.tc("thien", c === "nghe" ? 6 : 3);
      return kq(c === "nghe" ? k.ten + " kể tới gần sáng. Kể xong thì nhẹ hẳn, đứng dậy phủi áo, rồi bước vào người ngươi như người đi xa về nhà." : "Hai người uống hết một vò, không ai nói câu nào. Lúc về, " + k.ten + " vỗ vai ngươi hai cái. Cái vỗ ấy ngươi biết: ngươi vẫn tự vỗ mình như thế mỗi khi buồn. Ngoảnh lại thì ghế bên kia đã trống, chỉ còn vò rượu vơi một nửa.", G.ap("xp+60 tho+15").concat([[k.ten + " về lại với ngươi", 1]]));
    }
    if (c === "day") {
      const ch = G.ap("xp+90 atk+2 hp+2");
      const ch0 = k.kq && k.kq.chieu;
      if (ch0 && D.C[ch0] && !l.sk[ch0] && D.C[ch0].h) {
        l.sk[ch0] = 2;
        ch.push(["Nhớ lại chiêu " + G.ct(ch0).ten, 1]);
      } else if (D) ch.push(...G.ap("sach:r"));
      if (p) W.themQh(p, 40);
      return kq(k.ten + " không giảng gì, chỉ cầm tay ngươi sửa lại một thế đứng. Sửa xong, cả người ngươi nhớ ra một chuyện mà đầu ngươi không nhớ.", ch);
    }
    if (c === "hoi") {
      if (p) W.themQh(p, 30);
      return kq("\"" + (k.ket ? k.ket + "." : "Sống " + so(k.tuoi) + " năm, rồi " + k.ly + ".") + " Tiếc nhất không phải chuyện đó.\" " + k.ten + " nhìn ra sông. \"" + (k.kq && k.kq.lu ? "Tiếc nhất là chưa nói với " + k.kq.lu + " một câu cho tử tế." : "Tiếc nhất là cả đời không có ai để nói câu này.") + "\"", G.ap("xp+50 tho+20"));
    }
    return kq("Ngươi đi, không ngoái lại. Người kia cũng không gọi.", []);
  };
  G.ktLui = () => kq("Hai thanh kiếm cùng vào vỏ. Hai người cùng thở ra. \"Thôi. Thắng thua gì cũng là ta thua.\"", G.ap("xp+20"));
  W.sau.ktXong = (d, ch) => {
    try { if (root.TKDK) root.TKDK.nho(30, ch); } catch (e) {}
    const m = KT(),
      p = m.id && W.ngId(m.id);
    if (p) W.chetNg(p, "tan vào sương sớm", 0);
    return kq(d.ten + " ngồi xuống bậc đá, thở dốc, rồi cười. \"Hoá ra ta đánh hay như vậy.\" Người ấy tan dần từ vạt áo. Có gì đó rơi vào ngực ngươi, ấm và nặng.", ch.concat(W.ap("danhvong+12"), G.ap("xp+80 atk+4 hp+4 do:r1")));
  };

  const luot0 = G.sauLuot;
  G.sauLuot = function () {
    const r = luot0 ? luot0.apply(this, arguments) : undefined;
    try {
      const l = L();
      if (l && l.tgs && !l.lyDo && l.ktX !== l.luot) {
        l.ktX = l.luot;
        if (kiepT()) {
          if (!KT().id && l.luot > 18) sinhKt();
          ktHen();
        }
      }
    } catch (e) {
      if (typeof process !== "undefined" && process.env && process.env.TMLOI) throw e;
    }
    return r;
  };
  root.TKTL = H;
  if (typeof module !== "undefined") module.exports = H;
})(typeof window !== "undefined" ? window : globalThis);
