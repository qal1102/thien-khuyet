/* Thiên Khuyết: Bản đồ Thế Giới Mở 5 tầng & Hỗn Độn Tinh Hải (g = 4).
   Tầng 1: Hạ Giới (g=0) · Tầng 2: Động Thiên / Bí Cảnh (bc=1, slot 3) · Tầng 3: Linh Giới (g=1)
   Tầng 4: Tiên Giới (g=2) · Tầng 5: Hỗn Độn Tinh Hải & Thiên Khuyết (g=4). */
(function (root) {
  "use strict";
  const G = root.TKG || require("./engine.js"), W = root.TKW || G.W, D = root.TKD || require("./data.js"), C = root.TKC || require("./chuyen.js");
  const S = () => G.state(), L = () => S() && S().L, T = () => W && W.T && W.T(), ri = G.ri, pick = G.pick, rnd = () => G.rnd(), kep = (x, a, b) => Math.max(a, Math.min(b, x));

  /* Mở rộng bảng tên an toàn cho tầng 3 (Bí cảnh) và tầng 4 (Hỗn Độn Tinh Hải) */
  D.TENGIOI[3] = "Động Thiên Bí Cảnh";
  D.TENGIOI[4] = "Hỗn Độn Tinh Hải";
  W.TENV = W.TENV || [[], [], []];
  W.TENV[3] = W.TENV[2] ? W.TENV[2].slice() : ["Hư Không", "Bí Vực", "Cổ Đàn", "Tàn Địa", "Huyễn Cảnh", "Hàn Đàm", "Lôi Uyên", "Thiên Khuyết"];
  W.TENV[4] = ["Đế Tinh Vực", "Hắc Ám Tinh Hải", "Cổ Thần Tinh Lộ", "Táng Tiên Tinh Uyên", "Hỗn Độn Tinh Tuyền", "Thái Sơ Tinh Hoàn", "Vĩnh Dạ Tinh Hà", "Thiên Khuyết Tinh Môn"];

  const TANG_5 = [
    { g: 0, ten: "1. Hạ Giới · Ngũ Châu", mo: "Thanh lục sơn thủy, tông môn & phàm trần đan xen", mau: "#7fce7c" },
    { g: 3, ten: "2. Động Thiên · Bí Cảnh", mo: "Tiểu giới mở theo kỳ & theo mốc tuổi, 3 tầng cơ duyên", mau: "#c08cf5" },
    { g: 1, ten: "3. Linh Giới · Phù Không", mo: "Đại lục đảo bay, truyền tống trận & linh mạch phát sáng", mau: "#6fb6ee" },
    { g: 2, ten: "4. Tiên Giới · Cửu Thiên", mo: "Biển mây ngọc vàng, tiên sơn lơ lửng, tranh Ghế Tiên", mau: "#ffb03a" },
    { g: 4, ten: "5. Hỗn Độn Tinh Hải", mo: "Tinh đồ cổ tinh, Tinh Lộ & vết nứt Thiên Khuyết", mau: "#ffe27a" }
  ];
  W.TANG_5 = TANG_5;

  /* Địa hình khác hẳn theo từng giới: Linh Giới đảo bay phân mảnh, Tiên Giới đồng tâm Cửu Thiên, Tinh Hải cổ tinh giữa hư không */
  const docao0 = W.docao;
  W.docao = function (t, x, y) {
    if (!t || t.bc) return docao0.apply(this, arguments);
    if (t.g === 4) {
      const cx = t.rong / 2, cy = t.cao / 2;
      const nx = (x - cx) / (t.rong * 0.48), ny = (y - cy) / (t.cao * 0.48);
      /* 7 Cổ Tinh rải quanh tâm tinh hải + đảo trung tâm Thiên Khuyết */
      let maxH = 0.08 + W.nhieu(x / 180, y / 180, t.hat + 17) * 0.14;
      const d0 = Math.hypot(nx * 1.1, ny * 1.1);
      if (d0 < 0.25) maxH = Math.max(maxH, 0.72 - d0 * 1.7 + (W.nhieu(x / 110, y / 110, t.hat) - 0.5) * 0.14);
      for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + ((t.hat % 17) * 0.04);
        const rad = 0.58 + ((i * 37) % 10) * 0.022;
        const px = Math.cos(ang) * rad, py = Math.sin(ang) * rad;
        const d = Math.hypot(nx - px, ny - py);
        if (d < 0.22) maxH = Math.max(maxH, 0.68 - d * 1.9 + (W.nhieu(x / 95, y / 95, t.hat + i * 29) - 0.5) * 0.14);
      }
      return maxH;
    }
    if (t.g === 2) {
      /* Tiên Giới: Cửu Trùng Thiên đồng tâm */
      const cx = t.rong / 2, cy = t.cao / 2;
      const d = Math.hypot((x - cx) / (t.rong * 0.48), (y - cy) / (t.cao * 0.48));
      const n = W.nhieu(x / 160, y / 160, t.hat + 53) - 0.5;
      const ring = Math.sin(d * 11.5 + n * 2.2) * 0.22;
      const base = docao0.apply(this, arguments);
      return kep(base * 0.58 + 0.26 + ring - Math.pow(Math.max(0, d), 6) * 0.35, 0.05, 0.96);
    }
    if (t.g === 1) {
      /* Linh Giới: Phù Không Đại Lục phân mảnh */
      const base = docao0.apply(this, arguments);
      const cut = Math.sin(x / 190 + W.nhieu(x / 240, y / 240, t.hat + 11) * 3) * Math.cos(y / 210);
      return kep(base - (Math.abs(cut) < 0.14 ? 0.18 : 0) + (cut > 0.45 ? 0.08 : 0), 0.05, 0.96);
    }
    return docao0.apply(this, arguments);
  };

  /* Hỗn Độn Tinh Hải (g = 4): dựng một lần khi phi thăng hoặc mở bằng Tinh Không Cổ Lệnh */
  W.moTinhHai = function () {
    const l = L(); if (!l) return false;
    return l.r >= 14 || (l.r >= 11 && l.truyenThua && l.truyenThua.id === "tinhlo") || G.gm("batTu");
  };

  W.taoTinhHai = function () {
    const l = L(); if (!l || !l.tgs) return null;
    if (l.tgs[4]) return l.tgs[4];
    const RONG = 2600, CAO = 3200, hat = ri(1, 1e8);
    const t = { v: 1, g: 4, gBase: 2, hat, rong: RONG, cao: CAO, ox: 300, oy: 400, tinhHai: 1, thang: (l.tgs[2] || l.tgs[0] || { thang: 0 }).thang, noi: [], tok: [], ev: [], phe: [], ng: [], viec: [], cuc: [], tin: [], dem: 4e4, idMoi: 1, mu: "", vung: [0.3, 0.45, 0.55, 0.65, 0.72, 0.82, 0.9, 0.98] };
    const cx = RONG / 2, cy = CAO / 2;
    t.s = { x: cx, y: cy }; t.x = cx; t.y = cy;
    const TEN_TINH = [
      ["Thiên Khuyết Tinh Môn", "cam", 79], ["Thái Sơ Cổ Đàn", "di", 72], ["Đế Tinh Thành", "kinh", 64],
      ["Hắc Ám Cổ Tinh", "ma", 68], ["Táng Tiên Tinh Uyên", "mo", 70], ["Hỗn Độn Linh Tuyền", "linh", 62],
      ["Tinh Không Cổ Lộ", "bi", 66], ["Đạo Tổ Đạo Trường", "an", 75], ["Bất Chu Tàn Tinh", "sao", 60],
      ["Cửu Tiêu Kiếm Trủng", "mo", 63], ["Vạn Tinh Thương Thành", "thanh", 58], ["Tử Vi Tinh Điện", "tong", 66]
    ];
    TEN_TINH.forEach(([ten, k, lv], i) => {
      const ang = i === 0 ? 0 : ((i - 1) / (TEN_TINH.length - 1)) * Math.PI * 2;
      const rad = i === 0 ? 0 : (i % 2 ? 0.31 : 0.24) * RONG;
      const x = Math.round(cx + Math.cos(ang) * rad);
      const y = Math.round(cy + Math.sin(ang) * rad * 1.15);
      const o = { id: "n" + (++t.dem), k, ten, x, y, lv, lk: 6, an: 0, e: "nui", v: i % 8, th: i === 0 || i === 2 ? 1 : 0 };
      if (k === "bi") { o.mo = Math.floor(t.thang); o.ky = 120; }
      t.noi.push(o);
    });
    /* Thế lực & tu sĩ tinh hải */
    const p1 = { id: "f40", ten: "Thiên Khuyết Đạo Thống", k: "tong", nha: t.noi[2].id, luc: 92, qh: 0, mau: "#ffe27a" };
    const p2 = { id: "f41", ten: "Hắc Ám Tinh Ma", k: "ma", nha: t.noi[3].id, luc: 88, qh: -15, mau: "#9b5de5" };
    t.phe.push(p1, p2);
    t.noi.forEach((n, i) => { n.phe = i === 3 || i === 4 ? p2.id : p1.id; });
    const cuTg = l.tg;
    for (let i = 0; i < 12; i++) {
      const n = t.noi[i % t.noi.length];
      W.taoNg && (l.tgs[4] = t, l.tg = 4, W.taoNg({ o: n.id, phe: n.phe, lv: kep(n.lv + ri(-4, 2), 50, 79), chu: i < 2 }));
    }
    l.tg = cuTg;
    const w = Math.ceil(RONG / 25), h = Math.ceil(CAO / 25);
    t.mu = "1".repeat(w * h);
    l.tgs[4] = t;
    return t;
  };

  /* Bảo vệ doiGioi cho cả tầng 4 (Hỗn Độn Tinh Hải) */
  const doiGioi0 = W.f && W.f.doiGioi;
  if (W.f) {
    W.f.doiGioi = function (g) {
      g = +g;
      const l = L(); if (!l) return null;
      if (g === 4) {
        if (!W.moTinhHai()) return G.kq("Cần đạt Tiên Vương (hoặc giữ Tinh Không Cổ Lệnh từ Kim Tiên) mới phá không bước vào Hỗn Độn Tinh Hải.", [["Chưa đủ điều kiện", 0]]);
        if (!l.tgs[4]) W.taoTinhHai();
        l.tg = 4;
        const t = T();
        const k = t.noi[0]; if (k) { t.x = k.x; t.y = k.y; }
        W.nhin && W.nhin();
        return G.kq("Không gian rách thành một dải ngân hà tím thẫm. Dưới chân ngươi không còn biển cả hay đất liền, chỉ còn các Cổ Tinh trôi lơ lửng giữa Hỗn Độn Tinh Hải.", [["Bước vào Hỗn Độn Tinh Hải", 1]], { bg: "vothanh" });
      }
      return doiGioi0 ? doiGioi0.apply(this, arguments) : null;
    };
  }

  /* Giao diện Sơn Hà Đồ / Tinh Đồ: xem 5 tầng + bản đồ toàn cõi có thể bấm đi thẳng */
  (root.TKMOD = root.TKMOD || []).push((U) => {
    const { TO, nut, esc, nhac } = U;
    function veSvgMacro(t) {
      const W0 = 320, H0 = 380, sx = W0 / Math.max(1, t.rong), sy = H0 / Math.max(1, t.cao);
      const isStar = t.g === 4;
      const bg = isStar ? "#090d16" : t.g === 2 ? "#211c14" : t.g === 1 ? "#111b29" : "#132122";
      const landColor = isStar ? "#3f3858" : t.g === 2 ? "#6f603f" : t.g === 1 ? "#2b4e5a" : "#2f4b3e";
      const veinColor = isStar ? "#ffe27a" : t.g === 2 ? "#f6d379" : "#7fd6b8";
      let paths = "";
      /* Vẽ đường nét đất liền / đảo bay / cổ tinh */
      const step = 100;
      for (let y = 0; y < t.cao; y += step) {
        for (let x = 0; x < t.rong; x += step) {
          const c = W.docao(t, x + step / 2, y + step / 2);
          if (c >= 0.4) {
            const op = Math.min(0.9, 0.35 + (c - 0.4) * 1.4).toFixed(2);
            paths += '<rect x="' + (x * sx).toFixed(1) + '" y="' + (y * sy).toFixed(1) + '" width="' + (step * sx + 0.8).toFixed(1) + '" height="' + (step * sy + 0.8).toFixed(1) + '" fill="' + landColor + '" fill-opacity="' + op + '" rx="3"/>';
          } else if (isStar && ((x * 7 + y * 13) % 19 === 0)) {
            paths += '<circle cx="' + (x * sx + 4).toFixed(1) + '" cy="' + (y * sy + 4).toFixed(1) + '" r="0.9" fill="#ffeec2" opacity="0.55"/>';
          }
        }
      }
      /* Đường linh mạch / tinh lộ nối các điểm lớn */
      const veins = (t.noi || []).filter((n) => !n.mat && ["linh", "tong", "kinh", "cam", "bi"].includes(n.k)).slice(0, 12);
      for (let i = 0; i < veins.length - 1; i++) {
        const a = veins[i], b = veins[i + 1];
        paths += '<line x1="' + (a.x * sx).toFixed(1) + '" y1="' + (a.y * sy).toFixed(1) + '" x2="' + (b.x * sx).toFixed(1) + '" y2="' + (b.y * sy).toFixed(1) + '" stroke="' + veinColor + '" stroke-width="1" stroke-dasharray="3 4" opacity="0.45"/>';
      }
      /* Mốc có thể bấm */
      let pins = "";
      (t.noi || []).filter((n) => !n.mat && (!n.an || t.g === 4)).forEach((n) => {
        const px = (n.x * sx).toFixed(1), py = (n.y * sy).toFixed(1);
        const biMo = n.k === "bi" && t.thang >= n.mo && t.thang <= n.mo + 9;
        const r = n.k === "kinh" || n.k === "tong" || n.k === "cam" ? 4.2 : biMo ? 4.6 : 2.8;
        const col = biMo ? "#c08cf5" : n.cua === "ta" ? "#ffe27a" : n.k === "tong" ? "#6fb6ee" : n.k === "kinh" ? "#ffb03a" : n.k === "ma" ? "#e0405e" : "#cfd6c8";
        pins += '<g class="sh-pin" data-a="dichM|n:' + n.id + '"><circle cx="' + px + '" cy="' + py + '" r="' + r + '" fill="' + col + '" stroke="#0b1012" stroke-width="1"/>' + (r >= 4 ? '<text x="' + (Number(px) + 6).toFixed(1) + '" y="' + (Number(py) + 3).toFixed(1) + '" fill="#ece4d3" font-size="8.5">' + esc(n.ten.slice(0, 14)) + '</text>' : '') + '</g>';
      });
      const meX = (t.x * sx).toFixed(1), meY = (t.y * sy).toFixed(1);
      pins += '<circle cx="' + meX + '" cy="' + meY + '" r="6" fill="none" stroke="#ffe27a" stroke-width="1.6" opacity="0.9"/><circle cx="' + meX + '" cy="' + meY + '" r="2.8" fill="#ffffff"/>';
      return '<svg class="sh-svg" viewBox="0 0 ' + W0 + ' ' + H0 + '" style="width:100%;height:auto;border-radius:10px;background:' + bg + ';border:1px solid rgba(255,226,122,.22);display:block;margin:8px 0">' + paths + pins + '</svg>';
    }

    TO.sonha = () => {
      const l = L(), t = T();
      if (!l || !t) return ["Sơn Hà Đồ", "<p>Chưa nhập vào thế giới.</p>"];
      const tiers = TANG_5.map((x) => {
        const cur = l.tg === x.g;
        const ok = x.g === 3 ? false : x.g === 4 ? W.moTinhHai() : !!l.tgs[x.g];
        const st = cur ? "Đang ở đây" : x.g === 3 ? "Vào qua cửa bí cảnh" : ok ? "Có thể chuyển giới" : x.g === 4 ? "Cần Tiên Vương / Tinh Lệnh" : x.g === 1 ? "Cần Hoá Thần" : "Cần Chân Tiên";
        return '<div class="sh-tang' + (cur ? ' cur' : '') + '" style="--m:' + x.mau + '"><div><b>' + esc(x.ten) + '</b><small>' + esc(x.mo) + ' · <i>' + st + '</i></small></div>' + (ok && !cur ? nut("viecm|doiGioi|" + x.g, "Phá không") : "") + '</div>';
      }).join("");
      const tenG = D.TENGIOI[t.g] || "Nhân Giới";
      const dsLon = (t.noi || []).filter((n) => !n.mat && (!n.an || t.g === 4) && ["kinh", "tong", "bi", "cam", "linh"].includes(n.k)).slice(0, 12);
      return ["Sơn Hà Đồ · " + tenG,
        '<div class="sh-list">' + tiers + '</div>'
        + '<h3>Toàn cảnh ' + esc(tenG) + ' (' + t.rong + '×' + t.cao + ')</h3>'
        + veSvgMacro(t)
        + '<p class="gt">Chạm chấm sáng trên bản đồ hoặc chọn nhanh địa danh lớn bên dưới để định hướng bay tới.</p>'
        + '<div class="chips" style="display:flex">' + dsLon.map((n) => nut("dichM|n:" + n.id, esc(n.ten), "", { cl: "chip" })).join("") + '</div>'
      ];
    };
  });
})(typeof window !== "undefined" ? window : globalThis);
