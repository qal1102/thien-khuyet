// Kiểm V13: 20 tán tu (10 cũ + 10 mới), không trùng nghề/giọng, 30 cảnh sống chung, quan hệ hợp/ghét/ghen, giới hạn 1 chuyện/lượt, cho phép để sau.
process.env.TMLOI = "1";
const path = require("path");
const { G, W } = require(path.join(__dirname, "..", "game", "nap.js"));
const H = globalThis.TKLKH;
const DL = globalThis.TKLD;
const K = globalThis.TKSC;
const S = () => G.state();

const seed = +process.argv[2] || 1;
const errs = [];
const warns = [];
const warn0 = console.warn;
console.warn = (...a) => { warns.push(a.join(" ")); warn0.apply(console, a); };
const fail = (m) => errs.push(m);
const chkChu = (c, nhan) => {
  const t = (c.txt || "") + (c.vi || "") + (c.lua || []).map((x) => x[0] + x[1]).join("") + (c.ch || []).map((x) => x[0]).join("");
  if (/undefined|NaN|null|\{\w*\}/.test(t)) fail("chữ hỏng [" + nhan + "]: " + t.slice(0, 160));
};

function moi(kSeed) {
  G.moi(seed + kSeed);
  G.taoDoi({ ten: "Lê Minh", gt: kSeed % 2 ? "f" : "m", anh: "m1" });
  let n = 0;
  while (!S().L.tgs && n++ < 80) {
    const c = S().canh;
    if (!c) { G.tiep(); continue; }
    if (c.k === "thi") G.thi("kiem");
    else if (c.k === "tp") G.chonTp(c.ds.slice(0, c.n));
    else if (c.k === "chon") { const l = c.lua.find((x) => !x[4]); G[l[2]](...(l[3] || [])); }
    else G.tiep();
  }
  S().canh = null; S().hang = [];
  const l = S().L; l.nm = null; l.r = 3; l.t = 1; l.lt = 1e6; l.menh = 9; l.vtc = 0; l.tuoi = 24;
  return l;
}

const mkNpc = (key, gt) => {
  const t = W.T();
  const noi = t.noi.find((n) => n.k === "thon" || n.k === "thanh") || t.noi[0];
  const q = H.lk();
  const p = W.taoNg({ o: noi.id, phe: null, gt: gt || "f", lv: 10 });
  p.phe = null; p.tu = 24; p.lk = p.lk0 = key; p.qh = 70;
  q.p[p.id] = { h: 0, den: 0 };
  return p;
};

// 1. Kiểm 20 tán tu: nghề, giọng, bí mật, món nợ, 3 hồi, >=2 kết
const keys = Object.keys(DL.LK);
if (keys.length !== 20) fail("Số tán tu != 20: " + keys.length);
const ngheKeys = new Set(), ngheTen = new Set(), giongs = new Set();
for (const k of keys) {
  const d = DL.LK[k];
  if (!d.nghe || !H.NGHE[d.nghe]) fail("Thiếu nghề hợp lệ cho " + k + ": " + d.nghe);
  if (ngheKeys.has(d.nghe)) fail("Trùng mã nghề: " + d.nghe + " (" + k + ")");
  ngheKeys.add(d.nghe);
  const nt = H.NGHE[d.nghe].ten;
  if (ngheTen.has(nt)) fail("Trùng tên nghề: " + nt + " (" + k + ")");
  ngheTen.add(nt);
  if (!d.giong) fail("Thiếu giọng cho " + k);
  if (giongs.has(d.giong)) fail("Trùng giọng ở " + k);
  giongs.add(d.giong);
  if (K.LK_MOI[k]) {
    if (!d.biMat || !d.monNo) fail("Tán tu mới thiếu bí mật/món nợ: " + k);
    if (!d.a || !d.b || !d.c || d.a.l.length < 2 || d.b.l.length < 2) fail("Tán tu mới thiếu hồi/lựa chọn: " + k);
    if (!d.c.moi || !d.c.long || !d.c.di) fail("Tán tu mới thiếu kết: " + k);
  }
}

// 2. Kiểm lựa chọn "Để sau" trên mọi hồi của cả 20 tán tu
let l = moi(1);
for (const k of keys) {
  for (let h = 0; h < 3; h++) {
    l.lk = null;
    const p = mkNpc(k, h % 2 ? "f" : "m");
    H.lk().p[p.id] = { h, den: 0 };
    if (h >= 1) p.qh = 80;
    const c = H.canh(p);
    if (!c) { fail("Không tạo được cảnh " + k + " hồi " + h); continue; }
    chkChu(c, k + "_h" + h);
    const sau = c.lua.find((x) => /Để sau|nghĩ thêm/.test(x[0]));
    if (!sau) { fail("Thiếu lựa chọn Để sau: " + k + " hồi " + h); continue; }
    S().canh = c;
    const r = G[sau[2]](...sau[3]);
    if (!r) fail("Để sau không trả cảnh: " + k + " hồi " + h);
    chkChu(r, k + "_sau_" + h);
    if (H.lk().p[p.id].h !== h) fail("Để sau làm nhảy hồi: " + k + " hồi " + h);
  }
}

// 3. Kiểm 30 cảnh sống chung của 10 tán tu cũ
const oldKeys = keys.filter((k) => !K.LK_MOI[k]);
if (oldKeys.length !== 10) fail("Số tán tu cũ != 10: " + oldKeys.length);
let scDem = 0;
for (const k of oldKeys) {
  const ds = K.SC[k];
  if (!ds || ds.length !== 3) { fail("SC[" + k + "] không đủ 3 cảnh"); continue; }
  if (!ds.some((x) => x.loai === "cai")) fail("SC[" + k + "] thiếu cảnh cãi nhau");
  if (!ds.some((x) => x.loai === "cuu" || x.loai === "bo")) fail("SC[" + k + "] thiếu cảnh cứu/bỏ");
  for (let idx = 0; idx < ds.length; idx++) {
    scDem++;
    const d = ds[idx];
    // Kiểm từng lựa chọn và Để sau
    for (let j = 0; j < d.l.length + 1; j++) {
      l = moi(10 + scDem * 7 + j);
      const p = mkNpc(k, j % 2 ? "f" : "m");
      H.vao(p);
      const c = K.taoCanhSc("sc", k, idx, p, null);
      if (!c) { fail("taoCanhSc null " + d.id); continue; }
      chkChu(c, d.id);
      const act = c.lua[j];
      if (!act) { fail("Thiếu nút " + j + " ở " + d.id); continue; }
      S().canh = c;
      const r = G[act[2]](...act[3]);
      if (!r) fail("scChon trả null ở " + d.id + " nút " + j);
      chkChu(r, d.id + "_" + j);
      if (j === d.l.length) {
        if (!K.scState().treo.length) fail("Để sau không lưu treo ở " + d.id);
      } else if (d.l[j][5] && d.l[j][5].roi) {
        if (H.oCung(p.id)) fail("Nút rời đi không cho rời nhà ở " + d.id);
      }
    }
  }
}

// 4. Kiểm quan hệ hợp, ghét, ghen
if (K.HOP.length < 2) fail("Số cặp hợp < 2");
if (K.GHET.length < 2) fail("Số cặp ghét < 2");
if (K.GHEN.length < 1) fail("Số người ghen < 1");

for (const c of K.HOP) {
  for (let idx = 0; idx < c.canh.length; idx++) {
    for (let j = 0; j <= c.canh[idx].l.length; j++) {
      l = moi(200 + idx * 5 + j);
      const p = mkNpc(c.a, "f"), q = mkNpc(c.b, "m");
      H.vao(p); H.vao(q);
      const canh = K.taoCanhSc("hop", c.a + "_" + c.b, idx, p, q);
      chkChu(canh, "hop_" + c.a + "_" + c.b);
      S().canh = canh;
      const act = canh.lua[j];
      const r = G[act[2]](...act[3]);
      chkChu(r, "hop_r_" + c.a + "_" + c.b);
      if (j < c.canh[idx].l.length && c.canh[idx].l[j][6] > 0 && K.qhCap(p.id, q.id) <= 0) fail("hop không cộng qhCap");
    }
  }
}
for (const c of K.GHET) {
  for (let idx = 0; idx < c.canh.length; idx++) {
    for (let j = 0; j <= c.canh[idx].l.length; j++) {
      l = moi(300 + idx * 5 + j);
      const p = mkNpc(c.a, "m"), q = mkNpc(c.b, "f");
      H.vao(p); H.vao(q);
      const canh = K.taoCanhSc("ghet", c.a + "_" + c.b, idx, p, q);
      chkChu(canh, "ghet_" + c.a + "_" + c.b);
      S().canh = canh;
      const act = canh.lua[j];
      const r = G[act[2]](...act[3]);
      chkChu(r, "ghet_r_" + c.a + "_" + c.b);
    }
  }
}
for (const g of K.GHEN) {
  for (let idx = 0; idx < g.canh.length; idx++) {
    for (let j = 0; j <= g.canh[idx].l.length; j++) {
      l = moi(400 + idx * 5 + j);
      const p = mkNpc(g.ai, "f"), q = mkNpc("dan", "m");
      H.vao(p); H.vao(q); l.lu.push(q.id);
      const canh = K.taoCanhSc("ghen", g.ai, idx, p, q);
      chkChu(canh, "ghen_" + g.ai);
      S().canh = canh;
      const act = canh.lua[j];
      const r = G[act[2]](...act[3]);
      chkChu(r, "ghen_r_" + g.ai);
    }
  }
}

// 5. Kiểm gopThem, coChuyenNha, scMo, giới hạn 1 chuyện/lượt
l = moi(500);
{
  const p = mkNpc("dan", "m"), q = mkNpc("ve", "f"), g = mkNpc("tron", "f");
  H.vao(p); H.vao(q); H.vao(g);
  const c0 = K.chonCanhNha(g.id);
  if (!c0) fail("chonCanhNha(g) trả null");
  if (!K.coChuyenNha(g.id)) fail("coChuyenNha(g) phải true");
  const qhTxt = K.qhTrongNha(p).join(", ");
  if (!/hợp với/.test(qhTxt)) fail("qhTrongNha không thấy hợp: " + qhTxt);
  const mở = W.f.scMo(g.id);
  if (!mở) fail("f.scMo trả null");
  S().canh = null; S().hang = [];
  H.lk().cho = 0; H.lk().nhaL = 0;
  let demNhip = 0;
  for (let i = 0; i < 20; i++) {
    H.nhip();
    if (S().hang.length) { demNhip = Math.max(demNhip, S().hang.length); S().hang = []; }
  }
  if (demNhip > 1) fail("Một lượt sinh >1 chuyện: " + demNhip);
  // Kiểm gọi 2 lần trong 1 lượt không sinh thêm chuyện thứ hai khi đã đặt chuyenL
  H.lk().chuyenL = l.luot;
  S().hang = []; S().canh = null;
  H.nhip();
  if (S().hang.length) fail("Vi phạm giới hạn 1 chuyện/lượt khi chuyenL == luot");
  // Góp thêm không lỗi
  for (let i = 0; i < 30; i++) K.gopThem([p, q, g]);
}

// 6. Kiểm đóng gói hàm lam của cả 20 nghề đều chạy không lỗi
l = moi(600);
for (const k of keys) {
  const p = mkNpc(k, "f");
  const out = H.NGHE[DL.LK[k].nghe].lam(p);
  if (!out || /undefined|NaN|null/.test(out)) fail("lam() lỗi cho nghề " + k + ": " + out);
}

console.log("Tán tu:", keys.length, "| Nghề riêng:", ngheKeys.size, "| Giọng riêng:", giongs.size, "| Cảnh sống chung cũ:", scDem);
console.log("Cặp hợp:", K.HOP.length, "| Cặp ghét:", K.GHET.length, "| Người ghen:", K.GHEN.length);
console.log("Cảnh báo:", warns.length, warns.slice(0, 5));
console.log("LỖI:", errs.length);
errs.forEach((e) => console.log(" -", e));
if (errs.length || warns.length) process.exitCode = 1;
