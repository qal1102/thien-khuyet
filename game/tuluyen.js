/* Thiên Khuyết: tu luyện như trong truyện — Chu thiên tự vận, Tâm cảnh/Khốn cảnh, Đan độc và Đốn ngộ sinh tử. */
(function (root) {
  "use strict";
  const G = root.TKG || require("./engine.js"), W = root.TKW || G.W, D = root.TKD || require("./data.js");
  const S = () => G.state(), L = () => S() && S().L, T = () => W && W.T && W.T(), rnd = () => G.rnd(), may = (p) => rnd() * 100 < p, kep = (x, a, b) => Math.max(a, Math.min(b, x));

  /* Tốc độ Chu thiên tự vận (tu vi mỗi năm trôi qua) */
  G.chuThienToc = function () {
    const l = L(); if (!l || !l.loCan || l.pn || l.lyDo) return 0;
    const t = T(); if (!t || t.bc) return 0;
    const lk = W.lk ? W.lk() : 1;
    /* Tu sĩ cảnh giới cao đứng ở đất phàm linh khí loãng gần như không hút thêm được gì */
    if (lk <= 1 && l.r >= 2) return +(0.12 * (lk + 1) * (l.r >= 5 ? 0.3 : 1)).toFixed(2);
    const maxPh = Math.max(0, ...Object.keys(l.sk || {}).map((k) => (D.C[k] ? D.C[k].ph || 0 : 0)));
    const heSo = Math.min(3.5, G.heSoXp ? G.heSoXp() : 1);
    const heLk = [0.2, 0.45, 0.85, 1.35, 1.9, 2.5, 3.1][lk] || 0.8;
    const heDoc = 1 - Math.min(0.65, (l.danDoc || 0) / 140);
    const heThuan = 0.85 + ((l.thuan || 50) / 100) * 0.35;
    const hePh = 1 + maxPh * 0.08;
    const base = 100 / Math.max(20, (D.THO[l.r] || 120) * 0.32);
    return Math.max(0, +(base * heSo * heLk * heDoc * heThuan * hePh).toFixed(2));
  };

  /* Hấp thu linh khí tự động khi thời gian thế giới trôi (tối đa tới bình cảnh 99, không tự đột phá) */
  const qua0 = W.qua;
  W.qua = function (m, nhe) {
    const l = L();
    const truoc = l && l.xp;
    const r = qua0.apply(this, arguments);
    if (l && l.loCan && !l.lyDo && !l.pn && m > 0 && l.xp < 99) {
      const nam = m / 12;
      const toc = G.chuThienToc();
      if (toc > 0) {
        const gain = Math.min(99 - l.xp, toc * nam);
        if (gain > 0.05) {
          l.xp = Math.min(99, l.xp + gain);
          l.chuThien = +((l.chuThien || 0) + gain).toFixed(1);
        }
      }
      /* Tẩy nhẹ đan độc khi ở linh tuyền/động phủ */
      const lk = W.lk ? W.lk() : 1;
      if (lk >= 4 && l.danDoc > 0) l.danDoc = Math.max(0, l.danDoc - Math.round(nam * 3));
    }
    return r;
  };

  /* Uống đan: đan độc tích tụ làm giảm hiệu quả thật như truyện */
  const uong0 = G.uong;
  G.uong = function (k) {
    const l = L(); if (!l || !l.dan || !l.dan[k]) return null;
    if (k === "tukhi") {
      l.dan[k]--;
      const doc = l.danDoc || 0;
      const giam = doc >= 35 ? Math.max(0.35, 1 - doc * 0.0065) : 1;
      const x = Math.max(8, Math.round(45 * (1 + G.st().dan / 100) * giam));
      l.xp = Math.min(100, l.xp + x);
      l.danDoc = kep(doc + 18, 0, 100);
      return "Tu vi +" + x + ", đan độc " + l.danDoc + "%" + (doc >= 60 ? " (kinh mạch ứ tắc, nên điều tức hoặc thực chiến)" : doc >= 35 ? " (hiệu quả giảm dần)" : "");
    }
    return uong0.apply(this, arguments);
  };

  /* Đả tọa điều tức 3 tháng: chữa thương, xả 15% đan độc, ổn định tâm cảnh */
  G.dtDieuTuc = function () {
    const l = L(); if (!l || l.lyDo) return null;
    l.mau = 1;
    l.thuong = 0;
    const cu = l.danDoc || 0;
    l.danDoc = Math.max(0, cu - 15);
    l.ll = kep((l.ll || 0) + 2, 0, 140);
    W.qua(3, 1);
    return G.kq("Ba tháng ngồi tĩnh tâm điều tức, tạp khí và cặn đan trong kinh mạch theo hơi thở mà tan ra. Tinh thần sáng hẳn.", [
      ["Máu đầy, lành vết thương", 1],
      ["Đan độc −" + Math.min(15, cu) + "% (còn " + l.danDoc + "%)", 1],
      ["Tâm cảnh +2", 1]
    ], { bg: "bequan" });
  };

  /* Phục đan nhập định: hiệu quả ×1,35 và đan độc chỉ bằng một nửa */
  G.phucDanBq = function () {
    const l = L(); if (!l || !l.dan || !l.dan.tukhi) return null;
    l.dan.tukhi--;
    const doc = l.danDoc || 0;
    const giam = doc >= 35 ? Math.max(0.45, 1 - doc * 0.005) : 1;
    const x = Math.max(12, Math.round(45 * 1.35 * (1 + G.st().dan / 100) * giam));
    l.xp = Math.min(100, l.xp + x);
    l.danDoc = kep(doc + 9, 0, 100);
    l.mau = 1;
    l.thuong = 0;
    W.qua(2, 1);
    return G.kq("Ngươi nuốt viên Tụ Khí Đan rồi lập tức dẫn khí nhập định, luyện hoá trọn vẹn từng sợi dược lực mà gần như không để lại cặn đan.", [
      ["Tu vi +" + x + " (×1,35)", 1],
      ["Đan độc chỉ +9% (còn " + l.danDoc + "%)", 1]
    ], { bg: "bequan" });
  };

  /* Bế quan có cơ hội Đốn Ngộ khi tâm cảnh (ll) đủ dày */
  const bq0 = W.beQuan;
  W.beQuan = function (k) {
    const l = L();
    const res = bq0.apply(this, arguments);
    if (!l || l.lyDo || !res || res.k !== "kq") return res;
    if ((l.ll || 0) >= 25 && may(kep(10 + (l.ngoTinh || 8) * 0.6 + G.st().van * 0.35, 8, 28))) {
      const bon = Math.round(18 + rnd() * 16);
      l.xp = Math.min(100, l.xp + bon);
      const d = Math.min(10, l.danDoc || 0);
      if (d > 0) l.danDoc -= d;
      l.ngoTinh = (l.ngoTinh || 8) + 1;
      res.txt += "\n\n**Đốn ngộ trong bế quan!** Một cảnh tượng từng trải bỗng hiện rõ trước tâm nhãn — kinh mạch thông suốt lạ thường.";
      res.ch = (res.ch || []).concat([["Đốn ngộ: tu vi +" + bon, 1], ["Ngộ tính +1" + (d ? ", đan độc −" + d + "%" : ""), 1]]);
    }
    return res;
  };

  /* Thực chiến sinh tử: tẩy đan độc & cơ hội chiến trung đốn ngộ */
  const xongTran0 = G.xongTran;
  G.xongTran = function () {
    const c = S() && S().canh, T0 = c && c.T, l = L();
    const thang = T0 && T0.xong === "thang";
    const kho = thang && T0.d && (T0.d.lv >= G.lv() + 1 || T0.hp / Math.max(1, T0.max) < 0.35);
    const res = xongTran0.apply(this, arguments);
    if (l && thang && !l.lyDo) {
      if (l.danDoc > 0) l.danDoc = Math.max(0, l.danDoc - (kho ? 18 : 4));
      if (kho && may(kep(12 + (l.ngoTinh || 8) * 0.8 + Math.min(15, G.st().van * 0.4), 10, 42))) {
        const bx = Math.round(18 + rnd() * 12);
        l.xp = Math.min(100, l.xp + bx);
        l.ll = kep((l.ll || 0) + 8, 0, 140);
        if (res && res.k === "kq") {
          res.txt += "\n\nGiữa lằn ranh sinh tử, tâm ma lắng xuống, linh đài bừng sáng — ngươi ngộ ra một phần đại đạo ngay trong trận!";
          res.ch = (res.ch || []).concat([["Chiến trung đốn ngộ: tu vi +" + bx + ", tâm cảnh +8", 1]]);
        }
      }
    }
    return res;
  };

  /* Độ kiếp thành công: thiên lôi tẩy sạch đan độc */
  const doKiep0 = G.doKiep;
  G.doKiep = function (k) {
    const l = L();
    const r = doKiep0.apply(this, arguments);
    if (r === "xong" && l && !l.lyDo) l.danDoc = Math.max(0, (l.danDoc || 0) - 40);
    return r;
  };

  /* Nâng cấp tờ Bế quan qua TKMOD */
  (root.TKMOD = root.TKMOD || []).push((U) => {
    const { TO, HD, nut, nhac, ve, dong, loang } = U;
    const bqTo0 = TO.bequan;
    TO.bequan = function () {
      const r = bqTo0.apply(this, arguments);
      const l = L(); if (!l) return r;
      const doc = l.danDoc || 0, ct = G.chuThienToc(), ll = Math.round(l.ll || 0);
      const head = '<div class="cs3 tl-cs4"><div><b>' + W.LK[W.lk()] + '</b><span>Linh khí</span></div><div><b>' + ll + '</b><span>Tâm cảnh</span></div><div><b style="color:' + (doc >= 60 ? '#ff8a78' : doc >= 35 ? '#e3c26a' : '#a9e08f') + '">' + doc + '%</b><span>Đan độc</span></div><div><b>+' + String(ct).replace(".", ",") + '</b><span>Chu thiên/năm</span></div></div>'
        + (ll < 10 ? '<p class="gt" style="color:#e3c26a">Đang vướng <b>khốn cảnh tâm cảnh</b>: ngồi lì trong phòng sẽ rất chậm. Hãy đi lịch luyện, đánh trận hoặc vào bí cảnh!</p>' : '')
        + '<div class="hang" style="margin:8px 0">'
        + nut("dtDieuTuc", "Đả tọa điều tức", "3 tháng · −15% đan độc", { cl: "nut nhat" })
        + nut("phucDanBq", "Phục đan nhập định", (l.dan && l.dan.tukhi ? "×1,35 tu vi · có " + l.dan.tukhi : "Cần Tụ Khí Đan"), { cl: "nut nhat", tat: !(l.dan && l.dan.tukhi) })
        + '</div>';
      r[1] = r[1].replace(/<div class="cs3">[\s\S]*?<\/div>/, head);
      return r;
    };
    HD.dtDieuTuc = () => { dong(); G.dtDieuTuc(); ve(); };
    HD.phucDanBq = () => { dong(); const r = G.phucDanBq(); if (!r) nhac("Chưa có Tụ Khí Đan."); ve(); };
  });
})(typeof window !== "undefined" ? window : globalThis);
