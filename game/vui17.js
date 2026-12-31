/* Thiên Khuyết: đăng đỉnh khó thật, và nút làm gộp cho việc lặp.
   Đỉnh khó vì: bình cảnh ở mỗi đại cảnh giới phải phá mới đi tiếp, phá hỏng thì mất tu vi và có thể tẩu hoả nhập ma;
   thiên uy tầng cao làm thiên kiếp nặng dần. Ngộ tích từ những lần hỏng, từ ý cảnh và những lần nghe giảng. */
(function (root) {
  const G = root.TKG || require("./engine.js"),
    W = root.TKW || require("./gioi.js");
  const D = root.TKD || require("./data.js");
  const env = (k, d) => (typeof process !== "undefined" && process.env && process.env[k] !== undefined ? +process.env[k] : d);
  const S = () => G.state(),
    L = () => S().L,
    T = () => W.T && W.T(),
    rnd = () => G.rnd(),
    pick = G.pick,
    may = (p) => rnd() * 100 < p,
    kep = (x, a, b) => Math.max(a, Math.min(b, x)),
    kq = (...a) => G.kq(...a),
    f = W.f;
  const v17 = () => (L().v17 = L().v17 || { ngo: 0 });
  /* hằng số độ khó */
  const K = {
    tu: env("BC_TU", 1) /* bình cảnh bắt đầu từ đại cảnh giới này */,
    goc: env("BC_GOC", 55) /* cơ hội phá bình cảnh ở tầng đầu, phần trăm */,
    giam: env("BC_GIAM", 2.8) /* mỗi đại cảnh giới cao hơn thì khó thêm */,
    ngo: env("BC_NGO", 7) /* mỗi điểm ngộ cộng thêm */,
    san: env("BC_SAN", 6) /* cơ hội thấp nhất */,
    mat: env("BC_MAT", 40) /* tu vi mất khi hỏng */,
    tau: env("BC_TAU", 6) /* cơ hội tẩu hoả gốc khi hỏng */,
    tauR: env("BC_TAUR", 1.6) /* mỗi đại cảnh giới thêm */,
    uyTu: env("UY_TU", 5) /* thiên uy bắt đầu từ đại cảnh giới này */,
    uy: env("UY", 0.105) /* mỗi đại cảnh giới thêm */,
  };
  /* linh căn quyết định đường dài hay ngắn: bát rỗng thì cửa ải nào cũng dày hơn */
  const LCB = { phe: -26, tap: -14, tam: -4, song: 2, dibien: 7, thien: 12, hondon: 14, thaiso: 20 };
  const doKho = () => ({ de: 1, kho: -1 }[S().opt.kho] || 0);
  const coHoi = (r) => kep(K.goc - K.giam * (r - K.tu) + (LCB[L().lc] || 0) * (r < 9 ? 1 : 0.6) + doKho() * (doKho() > 0 ? 20 : 8) + K.ngo * (v17().ngo || 0) + yC(), K.san, 92);
  /* càng lên cao, trăm năm càng chẳng là gì: mỗi đại cảnh giới ngốn bao nhiêu phần thọ nguyên */
  const CR = [1, 1.2, 1.7, 2.7, 4.1, 5.2, 5.5, 5.4, 5.6, 6.8, 7, 7.2, 7.4, 7.6, 7.8, 8, 8.2, 8.4, 8.6, 5.5];
  W.chamR = (r) => 1 + (CR[kep(r, 0, 19)] * env("CRM", 1) - 1) * 1 * (doKho() > 0 ? 0.35 : doKho() < 0 ? 1.2 : 1);
  /* ý cảnh giúp phá bình cảnh: tổng cấp ý cảnh chia ba */
  const yC = () => {
    const y = L().y || {};
    let s = 0;
    for (const k in y) s += +y[k] || 0;
    return Math.min(12, s / 3);
  };
  /* một vạn người cùng năm nhập đạo, bao nhiêu người tới được đây */
  const DN = [10000, 1840, 410, 96, 27, 11, 6, 4, 3, 2];
  G.dongNien = (r) => (r < 10 ? "Một vạn người cùng năm nhập đạo, tới đây còn " + G.so(DN[r]) : "Một vạn người cùng năm nhập đạo, giờ chỉ còn ngươi");
  G.xaHon = (r) => (r < 1 ? 0 : r < 10 ? 10000 - DN[r] : 9999);
  const dp0 = G.dotPha;
  G.dotPha = function () {
    const l = L();
    try {
      if (l && l.t === 3 && !G.vuong() && l.r >= K.tu && l.r < 19 && v17().bc !== l.r) {
        const p = coHoi(l.r);
        if (!may(p)) {
          const v = v17();
          v.ngo = (v.ngo || 0) + 1;
          l.xp = Math.max(0, l.xp - K.mat);
          /* mỗi lần cố phá cửa là một lần đốt mình */
          const hao = Math.round(D.THO[l.r] * (env("BC_THO", 7) + doKho() * -2.5) / 100);
          l.thoThem = (l.thoThem || 0) - hao;
          G.luot(undefined);
          const ch = [["Bình cảnh chưa vỡ", 0], ["Tu vi −" + K.mat, 0], ["Thọ −" + G.so(hao) + " năm", 0], ["Ngộ +1, lần sau dễ hơn", 1]];
          /* thân thể lành lặn thì hiếm khi tẩu hoả; đang bị thương, đan độc nhiều mà cố phá cảnh thì chịu */
          const yeu = l.mau < 0.7 || l.tat || l.thuong || l.danDoc > 40;
          if (may((K.tau + K.tauR * l.r) * (yeu ? 1 : 0.12))) {
            G.matMenh("tẩu hoả nhập ma");
            if (S().canh && S().canh.k === "het") return S().canh;
            return kq("Chân khí chạy ngược, đâm thẳng vào tâm mạch. Ngươi phun ra một ngụm máu đen, ngất đi ba ngày. Tẩu hoả nhập ma.", ch.concat([["Mất một mệnh hồn", 0]]), { bg: "thatbai" });
          }
          return kq(
            pick([
              "Linh lực dồn tới cửa ải rồi dội ngược lại, như sóng đánh vào vách đá. Bình cảnh vẫn đứng đó.",
              "Ngươi chạm được tới bờ của cảnh giới mới, rồi tuột tay. Mồ hôi ướt đẫm tấm bồ đoàn.",
              "Ba ngày ba đêm, bình cảnh không nhúc nhích. Ngươi hiểu thêm một chút vì sao nó ở đó.",
            ]) +
              " Cơ hội lần này là " +
              Math.round(p) +
              "%.",
            ch,
            { bg: "thatbai" },
          );
        }
        v17().bc = l.r;
        v17().ngo = 0;
      }
    } catch (e) {
      if (typeof process !== "undefined" && process.env && process.env.TMLOI) throw e;
    }
    return dp0.apply(this, arguments);
  };
  G.coHoiBinhCanh = () => {
    const l = L();
    return l && l.t === 3 && l.r >= K.tu && l.r < 19 && v17().bc !== l.r ? Math.round(coHoi(l.r)) : null;
  };
  /* thiên uy tầng cao */
  const cb0 = G.chuanBi;
  G.chuanBi = function (c) {
    const o = cb0.apply(this, arguments);
    try {
      const r = L().r;
      if (r >= K.uyTu) o.push(["Thiên uy tầng cao", 1 + K.uy * (r - K.uyTu + 1)]);
    } catch (e) {}
    return o;
  };
  /* nghe giảng kinh, ngộ đạo cũng cộng ngộ */
  if (f.v15giang) {
    const g0 = f.v15giang;
    f.v15giang = function () {
      const r = g0.apply(this, arguments);
      try {
        if (r && r.k === "kq") {
          v17().ngo = (v17().ngo || 0) + 1;
          r.ch = (r.ch || []).concat([["Ngộ +1", 1]]);
        }
      } catch (e) {}
      return r;
    };
  }

  /* ---------- nút làm gộp ---------- */
  const conSong = () => (L().con || []).filter((c) => !c.chet && !c.di && !c.pa);
  const lvTa = () => L().r * 4 + L().t;
  f.v17nha = () => {
    const l = L(),
      cs = conSong(),
      lu = l.lu || [];
    if (!cs.length && !lu.length) return kq("Trong nhà chưa có ai để thăm.", []);
    G.luot(undefined, { im: 1 });
    cs.forEach((c) => {
      c.bl = l.luot;
      c.than = Math.min(100, (c.than || 0) + 15);
    });
    lu.forEach((id) => G.than(id, 5));
    return kq(
      pick(["Ngươi về nhà một chuyến. Đứa lớn khoe kiếm pháp, đứa nhỏ khoe răng mới mọc, đạo lữ chỉ ngồi nhìn và cười.", "Một bữa cơm đông đủ. Không ai nói chuyện tu luyện, cũng không ai muốn đứng dậy trước."]),
      [["Thân hơn với " + cs.length + " đứa con" + (lu.length ? " và " + lu.length + " đạo lữ" : ""), 1]],
      { bg: "nhacu" },
    );
  };
  f.v17day = () => {
    const l = L(),
      cs = conSong().filter((c) => c.tuoi >= 6 && c.lv < lvTa() - 1 && c.lv % 4 !== 3);
    if (!cs.length) return kq("Không đứa nào cần dạy lúc này: hoặc còn nhỏ, hoặc đang chờ tự đột phá.", []);
    G.luot(undefined, { im: 1 });
    cs.forEach((c) => {
      c.lv++;
      c.than = Math.min(100, (c.than || 0) + 6);
    });
    return kq("Ngươi dựng một bãi tập sau nhà, dạy cả lũ cùng một lúc. Đứa nào cũng tiến bộ, đứa nào cũng kêu mỏi tay.", [["Dạy " + cs.length + " đứa con, mỗi đứa lên một tầng", 1]], { bg: "nhacu" });
  };
  f.v17de = () => {
    const l = L(),
      ds = (l.de || []).filter((d) => !d.di && !d.chet && (d.lv || 0) < lvTa() - 1);
    if (!ds.length) return kq("Đồ đệ nào cũng đã theo sát ngươi, chưa dạy thêm được.", []);
    G.luot(undefined, { im: 1 });
    ds.forEach((d) => {
      d.lv = (d.lv || 0) + 1;
      d.trung = Math.min(100, (d.trung || 0) + 12);
    });
    return kq("Ngươi giảng một buổi cho tất cả đồ đệ. Có đứa ghi chép, có đứa ngủ gật, nhưng cuối buổi đứa nào cũng hỏi được một câu.", [["Dạy " + ds.length + " đồ đệ", 1]].concat(G.ap("xp+12")), { bg: "nhacu" });
  };
  f.v17hai = () => {
    const dong = [],
      ch = [];
    for (let i = 0; i < 3; i++) {
      S().canh = null;
      const r = f.haiLuom && f.haiLuom();
      if (!r) break;
      if (r.k !== "kq") return r;
      if (r.txt && !dong.includes(r.txt)) dong.push(r.txt);
      (r.ch || []).forEach((x) => ch.push(x));
    }
    const gom = {};
    ch.forEach((x) => {
      const m = /^(.*?)\s*[+]\s*(\d+)$/.exec(x[0]);
      const k = m ? m[1] : x[0];
      gom[k] = gom[k] || [k, 0, x[1], !!m];
      if (m) gom[k][1] += +m[2];
    });
    const ch2 = Object.values(gom).map((g) => [g[3] ? g[0] + " +" + g[1] : g[0], g[2]]);
    return kq(dong.join(" ") || "Ngươi hái lượm cả mùa.", ch2);
  };
  const vh0 = W.viecHoang;
  if (vh0)
    W.viecHoang = function () {
      const a = vh0.apply(this, arguments);
      try {
        const i = a.findIndex((x) => x[2] === "haiLuom");
        if (i >= 0) a.splice(i + 1, 0, ["Hái lượm ba lần liền", "Một lần bấm, gộp kết quả", "v17hai", [], 0]);
      } catch (e) {}
      return a;
    };
  (root.TKMOD = root.TKMOD || []).push((U) => {
    const gt0 = U.TO.giatoc;
    if (gt0)
      U.TO.giatoc = function () {
        const r = gt0.apply(this, arguments);
        try {
          const l = L();
          if (Array.isArray(r) && l) {
            const nc = conSong().length,
              b =
                '<div class="viec">' +
                (nc || (l.lu || []).length ? U.nut("viecm|v17nha", "Thăm cả nhà", "Một lượt, cả nhà thân hơn") : "") +
                (nc ? U.nut("viecm|v17day", "Dạy hết các con", "Một lượt, mỗi đứa lên một tầng") : "") +
                ((l.de || []).length ? U.nut("viecm|v17de", "Giảng cho hết đồ đệ", "Một lượt, tất cả cùng tiến") : "") +
                "</div>";
            r[1] = b + r[1];
          }
        } catch (e) {}
        return r;
      };
  });
  root.TKV17 = { K, coHoi };
  if (typeof module !== "undefined") module.exports = root.TKV17;
})(typeof window !== "undefined" ? window : globalThis);
