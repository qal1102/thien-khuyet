/* Thiên Khuyết: thế giới lớn. Lục địa cũ thành phần giữa, quanh nó là eo biển và tám vùng ngoài.
   Bản lưu cũ cũng được nới ra, nơi cũ, người cũ giữ nguyên. */
(function (root) {
  "use strict";
  const G = root.TKG || require("./engine.js"), W = root.TKW || require("./gioi.js"), D = root.TKD || require("./data.js"), C = root.TKC || require("./chuyen.js");
  const S = () => G.state(), L = () => S() && S().L, T = () => W.T && W.T(), rnd = () => G.rnd(), ri = G.ri, pick = G.pick, kep = (x, a, b) => Math.max(a, Math.min(b, x)), may = (p) => rnd() * 100 < p;
  const loi = (e) => { if (typeof process !== "undefined" && process.env && process.env.TMLOI) throw e; else if (root.TKLT) root.TKLT.ghiLoi(e, "thế giới"); };
  const H = {}, OX = 600, OY = 800, RONG = 2200, CAO = 3000;
  /* đông, đông nam, nam, tây nam, tây, tây bắc, bắc, đông bắc */
  W.TENV = [
    ["Đông Hải", "Nam Cương Độc Chiểu", "Nam Hoang", "Vạn Cốt Nguyên", "Tây Mạc", "Thiên Trụ Sơn", "Bắc Minh", "Lôi Trạch"],
    ["Vô Tận Hải", "Vụ Ẩn Đầm", "Yêu Hoàng Lâm", "Táng Ma Nguyên", "Lưu Sa Cổ Vực", "Huyền Trọng Sơn", "Vạn Niên Băng Nguyên", "Thiên Phạt Chi Địa"],
    ["Tinh Hải", "Nhược Thuỷ", "Kiến Mộc Lâm Hải", "Đoạ Tiên Nguyên", "Quy Khư Sa Vực", "Bất Chu Sơn", "Thái Âm Tuyết Vực", "Kiếp Lôi Thiên"],
  ];
  const TIEN = [
    "Triều Sinh,Bồng Lai,Hải Đường,Ngư Ca,Bạch Âu,San Hô,Vọng Hải,Long Tiên,Cô Đảo,Ngân Triều,Thận Lâu,Kình Lạc",
    "Vụ Trạch,Độc Thiềm,Lục Vĩ,Ngũ Độc,Chướng Khê,Phù Bình,Hắc Thuỷ,Cổ Trùng,Ưu Đàm,Thanh Xà,Hủ Mộc,Mê Vụ",
    "Bách Thú,Xích Viên,Kiến Mộc,Hoả Nha,Man Ngưu,Thanh Loan,Cổ Đằng,Mãng Lâm,Tượng Đầu,Hoàng Quả,Đằng Xà,Lục Ảnh",
    "Bạch Cốt,Đoạn Kích,Tử Tịch,Hồn Phan,Cô Hồn,Tàn Giáp,Huyết Thảo,Vãn Ca,Dạ Khốc,Khô Lâu,U Đăng,Chiêu Hồn",
    "Lạc Đà,Nguyệt Nha,Hoàng Sa,Hồ Dương,Cô Yên,Lưu Kim,Tà Dương,Phong Thực,Hãn Hải,Sa Châu,Thạch Phật,Lâu Lan",
    "Vân Thê,Kình Thiên,Hạc Minh,Thiên Nhận,Tùng Đào,Lăng Vân,Phi Bộc,Cửu Khúc,Kim Đỉnh,Huyền Nhai,Quan Nhật,Tiếp Dẫn",
    "Sương Giáng,Hàn Nha,Bạch Lang,Băng Hà,Cực Quang,Ngân Sương,Lãnh Nguyệt,Đông Miên,Thiên Lang,Cô Vân,Tịch Tuyết,Hàn Giang",
    "Kinh Trập,Lôi Âm,Tử Điện,Phích Lịch,Chấn Sơn,Tiêu Mộc,Dẫn Lôi,Hồ Quang,Thiên Cổ,Phong Lôi,Tàn Vân,Lôi Trì",
  ].map((x) => x.split(","));
  const HAU = { thon: ["Thôn", "Trại"], tran: ["Trấn", "Phô"], thanh: ["Thành"], mon: ["Môn", "Phái", "Các"], linh: ["Tuyền", "Linh Đầm"], khoang: ["Khoáng"], duoc: ["Dược Cốc"], sao: ["Lĩnh", "Động", "Nhai", "Khanh"], di: ["Cổ Tự", "Tàn Các", "Di Tích"], mo: ["Cổ Mộ", "Kiếm Trủng"], bi: ["Bí Cảnh"], an: ["Thảo Lư", "Đình"], ma: ["Ma Quật"], cam: ["Cấm Địa"] };
  const HOP = { thon: "dong rung sa tuyet dam", tran: "dong sa tuyet rung", thanh: "dong sa tuyet nui", mon: "nui rung tuyet dong", linh: "nui rung tuyet dam", khoang: "nui sa ma", duoc: "rung dam nui", sao: "rung nui dam tuyet ma sa", di: "rung sa dam nui dong ma", mo: "ma sa dong nui", bi: "nui rung tuyet dam ma sa", an: "nui rung tuyet", ma: "ma dam nui", cam: "tuyet ma sa nui dam" };
  /* mỗi vùng có gì */
  const CO = ["thon,thon,tran,thanh,mon,sao,sao,di,linh,an,bi", "thon,tran,duoc,duoc,sao,sao,di,ma,linh,bi", "thon,thon,tran,thanh,duoc,sao,sao,sao,di,linh,an", "tran,thon,mo,mo,mo,ma,ma,sao,di,cam", "thon,tran,tran,thanh,mon,khoang,khoang,sao,mo,di,di", "thon,tran,mon,linh,linh,khoang,sao,sao,an,an,bi", "thon,thon,tran,thanh,mon,sao,sao,mo,linh,cam", "thon,tran,khoang,linh,sao,sao,di,cam,an,bi"].map((x) => x.split(","));
  const LKG = { linh: 4, an: 3, cam: 3, mon: 3, duoc: 3, thon: 1, tran: 1, thanh: 1 };
  const xa = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

  const doi = (o, dx, dy, da) => { if (!o || typeof o !== "object" || da.has(o)) return; da.add(o); if (Array.isArray(o)) { o.forEach((v) => doi(v, dx, dy, da)); return; } if (typeof o.x === "number" && typeof o.y === "number") { o.x += dx; o.y += dy; } for (const k in o) if (o[k] && typeof o[k] === "object") doi(o[k], dx, dy, da); };
  W.moRong = function (t) {
    if (!t || t.bc || t.ox || !t.noi) return false;
    const w0 = Math.ceil(t.rong / 25), h0 = Math.ceil(t.cao / 25), w = Math.ceil(RONG / 25), h = Math.ceil(CAO / 25), mu = t.mu || "";
    doi(t, OX, OY, new Set());
    let m = "0".repeat(w * (OY / 25)); for (let j = 0; j < h0; j++) m += "0".repeat(OX / 25) + (mu.slice(j * w0, (j + 1) * w0) || "").padEnd(w0, "0") + "0".repeat(w - w0 - OX / 25); t.mu = m.padEnd(w * h, "0");
    t.rong = RONG; t.cao = CAO; t.ox = OX; t.oy = OY;
    const cap = [0.24, 0.34, 0.44, 0.54, 0.64, 0.74, 0.86, 0.97]; for (let i = 7; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [cap[i], cap[j]] = [cap[j], cap[i]]; } t.vung = cap;
    /* thêm nơi ở tám vùng */
    const ten = {}; t.noi.forEach((n) => { ten[n.ten] = 1; }); const pheG = (o) => t.phe.filter((p) => p.k !== "ma" && !p.diet).map((p) => { const n = t.noi.find((q) => q.id === p.nha); return [p, n ? xa(n, o) : 1e9]; }).sort((a, b) => a[1] - b[1])[0];
    const moi = [];
    for (let v = 0; v < 8; v++) {
      const goc = v * 0.7853981634, ds = TIEN[v].slice(); let it = 0;
      for (const k of CO[v]) {
        const hop = HOP[k].split(" "); let b = null, bd = -1;
        for (let i = 0; i < 150; i++) {
          const a = goc + (rnd() - 0.5) * 0.95, d = 0.27 + rnd() * 0.3, x = RONG / 2 + Math.cos(a) * d * RONG * 1.12, y = CAO / 2 + Math.sin(a) * d * CAO * 1.12;
          if (x < 50 || y < 60 || x > RONG - 50 || y > CAO - 60 || W.vung(t, x, y) !== v) continue; const e = W.dat(t, x, y); if (e === "bien" || W.docao(t, x, y) < 0.42) continue;
          const q = { x, y }, gn = Math.min(999, ...t.noi.map((o) => xa(o, q))); if (gn < 56) continue; const s = Math.min(gn, 130) + (hop.includes(e) ? 50 : 0); if (s > bd) { bd = s; b = q; } if (gn > 110 && hop.includes(e)) break;
        }
        if (!b) continue; const hau = pick(HAU[k]); let tn = (ds.length ? ds.splice(Math.floor(rnd() * ds.length), 1)[0] : TIEN[v][it++ % 12]) + " " + hau; if (ten[tn]) tn = pick(TIEN[v]) + " " + pick(["Thượng", "Hạ", "Tân", "Cổ"]) + " " + hau; ten[tn] = 1;
        const n = { id: "n" + (++t.dem), k, ten: tn, x: Math.round(b.x), y: Math.round(b.y), lv: 0, lk: LKG[k] || 2, an: 1, e: W.dat(t, b.x, b.y), v };
        n.lv = kep(W.lvVung(n.x, n.y, t) + (k === "cam" ? 5 : ["sao", "mo", "ma"].includes(k) ? 1 : 0), 0, 79); if (v === 5 && n.lk < 5) n.lk++;
        if (k === "bi") { n.mo = Math.round(t.thang) + ri(10, 60); n.ky = ri(9, 16) * 12; }
        t.noi.push(n); moi.push(n);
      }
    }
    /* vùng ngoài cũng có thế lực và người sống */
    const l = L(), cu = l.tg; l.tg = l.tgs.indexOf(t) >= 0 ? l.tgs.indexOf(t) : l.tg;
    try {
      moi.filter((n) => n.k === "mon").forEach((n) => { const p = { id: "f" + t.phe.length, ten: n.ten, k: "mon", nha: n.id, luc: ri(50, 85), qh: 0, mau: pick(["#7fb0a0", "#b08a5a", "#8f86c4", "#b86a6a"]) }; while (t.phe.some((q) => q.id === p.id)) p.id += "b"; t.phe.push(p); n.phe = p.id; });
      moi.filter((n) => ["thon", "tran", "thanh"].includes(n.k)).forEach((n) => { const q = pheG(n); if (q) n.phe = q[0].id; });
      const md = t.phe.find((p) => p.k === "ma"); if (md) moi.filter((n) => n.k === "ma").forEach((n) => { n.phe = md.id; });
      const dan = moi.filter((n) => ["thon", "tran", "thanh", "mon", "an"].includes(n.k)); for (let i = 0; i < 16 && dan.length; i++) { const n = dan[Math.floor(rnd() * dan.length)], p = W.taoNg({ o: n.id, phe: n.phe, lv: kep(n.lv + ri(-2, 3), 0, 79), chu: n.k === "mon" && !t.ng.some((q) => q.chu && q.phe === n.phe) }); if (p && !p.muc) p.muc = W.taoMuc(p); }
    } catch (e) { loi(e); } l.tg = cu;
    return true;
  };
  const tg0 = W.taoGioi;
  W.taoGioi = function (g) { const r = tg0.apply(this, arguments); try { const l = L(), t = l.tgs[g]; if (t) W.moRong(t); } catch (e) { loi(e); } return r; };
  const nap0 = G.nap;
  G.nap = function () { const r = nap0.apply(this, arguments); try { const l = L(); if (l && l.tgs) { let c = 0; l.tgs.forEach((t) => { if (t && W.moRong(t)) c = 1; }); if (c && l.tgs[l.tg] && !l.tgs[l.tg].bc) W.nhin(); } } catch (e) { loi(e); } return r; };

  root.TKTG = H; if (typeof module !== "undefined") module.exports = H;
})(typeof window !== "undefined" ? window : globalThis);
