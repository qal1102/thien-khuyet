/* Thiên Khuyết: thiên hạ. Người trong thiên hạ lên cấp theo đúng luật như người chơi: càng lên cao càng hiếm, có bình cảnh, có tẩu hoả, có hết thọ. Kim tự tháp cảnh giới cho từng giới. */
(function (root) {
  const D = root.TKD || require("./data.js"),
    G = root.TKG || require("./engine.js"),
    W = root.TKW || require("./gioi.js");
  const H = {};
  const S = () => G.state(),
    L = () => S().L,
    T = () => W.T(),
    rnd = () => G.rnd(),
    ri = G.ri,
    may = (p) => rnd() * 100 < p,
    kep = (x, a, b) => Math.max(a, Math.min(b, x));

  /* Mỗi giới: cảnh giới thấp nhất, cảnh giới cao nhất người thường có thể sinh ra, và tỉ lệ thu hẹp mỗi bậc.
     Nhân Giới: Nguyên Anh đã là lão tổ một vùng, Hoá Thần chỉ còn trong lời đồn.
     Linh Giới: Đại Thừa đếm trên đầu ngón tay, Độ Kiếp là truyền thuyết.
     Tiên Giới: Tiên Vương là bá chủ một phương, Tiên Đế trở lên chỉ có vài lão quái, Vĩnh Hằng chưa ai chạm tới. */
  const GIOI = (H.GIOI = [
    { r0: 0, rMax: 3, q: 0.3, dn: [[16, 19], [16, 19], [16, 19]] },
    { r0: 5, rMax: 7, q: 0.3, dn: [[32, 35], [32, 35], [28, 31]] },
    { r0: 9, rMax: 14, q: 0.36, dn: [[64, 67], [68, 71], [72, 75]] },
  ]);
  const BAC = [0.45, 0.3, 0.17, 0.08];
  const tho = (r) => D.THO[kep(r, 0, 19)];

  /* rút một cảnh giới theo kim tự tháp */
  H.rutLv = function (g, chu) {
    const c = GIOI[g] || GIOI[0],
      n = c.rMax - c.r0 + 1,
      w = [];
    for (let j = 0; j < n; j++) w.push(Math.pow(c.q, j) * (chu && j ? 2.2 : 1));
    if (chu) w[0] *= 0.5;
    let s = w.reduce((a, b) => a + b, 0),
      x = rnd() * s,
      j = 0;
    while (j < n - 1 && x > w[j]) x -= w[j++];
    let b = 0,
      y = rnd();
    while (b < 3 && y > BAC[b]) y -= BAC[b++];
    return (c.r0 + j) * 4 + b;
  };
  /* tuổi hợp với cảnh giới: người cao cảnh giới thường đã già */
  H.tuoiHop = (lv) => Math.round(tho(Math.floor(lv / 4)) * (0.08 + rnd() * 0.45) + 16);

  const taiF = (p) => 0.6 + (p.tai || 3) * 0.2;

  /* một năm của một người: lên tiểu cảnh giới, thử phá bình cảnh, tẩu hoả */
  H.lenNg = function (p, k, than) {
    const t = T();
    if (!t || p.dn || p.q) return false;
    const r = Math.floor(p.lv / 4),
      b = p.lv % 4,
      c = GIOI[t.g] || GIOI[0],
      th = tho(r),
      f = taiF(p),
      nam = Math.min(3, k || 1);
    if (b < 3) {
      // trung bình chừng 20% thọ nguyên cho mỗi tiểu cảnh giới, người tư chất tốt nhanh hơn
      if (p.lv < 79 && rnd() < (nam * f) / (th * 0.2)) p.lv++;
      return false;
    }
    if (r >= 19) return false;
    // đại viên mãn: thử phá bình cảnh vài lần trong đời
    if (rnd() >= nam / (th * 0.15)) return false;
    const vuot = r + 1 > c.rMax,
      s = kep(0.3 * f * Math.pow(0.6, r - c.r0) * (vuot ? 0.18 : r + 1 === c.rMax ? 0.45 : 1) * (p.dt ? 2.2 : 1), 0.004, 0.8);
    if (rnd() < s) {
      p.lv = Math.min(79, p.lv + 1);
      if (than || p.chu || p.qh < -40 || r + 1 > c.rMax)
        W.tin(p.ten + " phá bình cảnh, bước vào " + D.R[r + 1] + ".", than);
      return false;
    }
    if (may(22)) {
      W.chetNg(p, "tẩu hoả lúc phá " + D.R[r + 1], than);
      return false;
    }
    p.tu += Math.round(th * 0.06);
    if (than) W.tin(p.ten + " phá " + D.R[r + 1] + " thất bại, tổn mất một phần thọ nguyên.", 1);
    return false;
  };
  W.lenNg = H.lenNg;

  /* người mới sinh ra theo kim tự tháp */
  const tn0 = W.taoNg;
  W.taoNg = function (o) {
    const p = tn0.apply(this, arguments);
    const t = T();
    if (p && t && o && o.lv === undefined) {
      p.lv = H.rutLv(t.g, o.chu);
      p.tu = H.tuoiHop(p.lv);
    }
    return p;
  };
  const dn0 = W.themDaiNang;
  W.themDaiNang = function (t) {
    const truoc = t.ng.length;
    dn0.apply(this, arguments);
    const c = GIOI[t.g] || GIOI[0];
    t.ng.slice(truoc).forEach((p, i) => {
      if (!p.dn) return;
      const k = c.dn[i % c.dn.length];
      p.lv = ri(k[0], k[1]);
      p.tu = Math.round(tho(Math.floor(p.lv / 4)) * 0.5);
    });
  };

  /* bảng xếp hạng: đỉnh bảng là bá chủ, không phải một rổ Siêu Thoát */
  const DINH = [
    [2, 15],
    [20, 31],
    [36, 61],
  ];
  const nb0 = G.nguoiBang;
  G.nguoiBang = function (h) {
    const n = nb0.apply(this, arguments),
      g = D.GIOI(L().r),
      d = DINH[g];
    n.lv = Math.round(d[0] + (d[1] - d[0]) * Math.pow((101 - h) / 100, 2.2));
    return n;
  };

  /* bản lưu cũ: kéo cả thiên hạ về đúng hình kim tự tháp, ai đã thấp thì giữ nguyên */
  H.chuan = function () {
    const l = L();
    if (!l || !l.tgs || l.thv >= 1) return;
    l.thv = 1;
    l.tgs.forEach((t) => {
      if (!t || !t.ng) return;
      const c = GIOI[t.g] || GIOI[0],
        ds = t.ng.filter((p) => !p.chet && !p.q && !p.dt && !p.dn).sort((a, b) => b.lv - a.lv),
        moi = ds.map((p) => H.rutLv(t.g, p.chu)).sort((a, b) => b - a);
      ds.forEach((p, i) => {
        if (p.lv > moi[i]) p.lv = moi[i];
        const th = tho(Math.floor(p.lv / 4));
        if (p.tu > th * 0.85) p.tu = Math.round(th * (0.3 + rnd() * 0.4));
      });
      t.ng
        .filter((p) => p.dn && !p.chet)
        .forEach((p, i) => {
          const k = c.dn[i % c.dn.length];
          p.lv = Math.min(p.lv, ri(k[0], k[1]));
        });
    });
  };
  const mn0 = W.motNam;
  W.motNam = function (k) {
    H.chuan();
    const r = mn0.apply(this, arguments),
      t = T();
    // dọn bớt người đã khuất cho bản lưu nhẹ, giữ lại người có dính dáng tới ngươi
    if (t && t.ng.length > 70) {
      const l = L(),
        giu = new Set((l.lu || []).concat(((l.nq && l.nq.moi) || []).map((m) => m.ai).filter(Boolean)));
      const chet = t.ng.filter((p) => p.chet && !p.q && !p.nghia && !p.thongGia && !giu.has(p.id));
      const bo = new Set(chet.slice(0, chet.length - 20).map((p) => p.id));
      if (bo.size) t.ng = t.ng.filter((p) => !bo.has(p.id));
    }
    // người mới xuất hiện (nhập đạo, xuất quan, từ nơi khác tới) theo đúng hình tháp
    if (t && !t.bc) {
      const song = t.ng.filter((p) => !p.chet && !p.q).length,
        ds = t.noi.filter((q) => W.dan(q) || q.k === "tong" || q.k === "mon");
      if (song < 34 && ds.length && may(35 * Math.min(3, k || 1))) {
        const n = G.pick(ds),
          p = W.taoNg({ o: n.id, phe: n.phe });
        p.muc = W.taoMuc(p);
      }
    }
    return r;
  };

  /* đếm thiên hạ theo cảnh giới, cho trang thiên hạ và để đo */
  H.dem = function (t) {
    t = t || T();
    const o = {};
    if (!t) return o;
    t.ng
      .filter((p) => !p.chet && !p.q)
      .forEach((p) => {
        const r = Math.floor(p.lv / 4);
        o[r] = (o[r] || 0) + 1;
      });
    return o;
  };

  root.TKTH = H;
  if (typeof module !== "undefined") module.exports = H;
})(typeof window !== "undefined" ? window : globalThis);
