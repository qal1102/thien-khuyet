// Xuất bản chạy gọn vào xuat/: node cong-cu/xuat.mjs
// Chỉ chép từ game/ sang xuat/ những file mà index.html, style.css, images.js và mã game thật sự nạp.
// Không sửa game/, không đụng các file nguồn .js đã gộp trong goi1.js và goi2.js.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const GOC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const NGUON = path.join(GOC, "game");
const DICH = path.join(GOC, "xuat");

const laLienKetNgoai = (u) => /^(?:data:|https?:|\/\/|#)/i.test(u.trim());
const chuan = (p) => p.replace(/\\/g, "/").replace(/^\.\//, "").split(/[?#]/)[0];

function demFile(thuMuc) {
  let n = 0;
  for (const m of fs.readdirSync(thuMuc, { withFileTypes: true })) {
    const p = path.join(thuMuc, m.name);
    if (m.isDirectory()) n += demFile(p);
    else if (m.isFile()) n++;
  }
  return n;
}

function docTaiNguyenTuHtml(html) {
  const ds = new Set();
  for (const re of [/<script\b[^>]*\bsrc\s*=\s*["']([^"']+)["']/gi, /<link\b[^>]*\bhref\s*=\s*["']([^"']+)["']/gi]) {
    let m;
    while ((m = re.exec(html))) {
      if (!laLienKetNgoai(m[1])) ds.add(chuan(m[1]));
    }
  }
  return ds;
}

function docUrlTuCss(css) {
  const ds = new Set();
  const re = /url\(\s*["']?([^"')]+)["']?\s*\)/gi;
  let m;
  while ((m = re.exec(css))) {
    if (!laLienKetNgoai(m[1])) ds.add(chuan(m[1]));
  }
  return ds;
}

function docTKI(imagesCode) {
  const ctx = { window: {} };
  vm.runInNewContext(imagesCode, ctx, { filename: "images.js" });
  return ctx.window.TKI || { co: [], goi: {} };
}

function docDuongDanTinh(jsCode) {
  const ds = new Set();
  const re = /["']((?:img|nhac|font)\/[a-zA-Z0-9_./-]+\.(?:webp|png|jpe?g|svg|json|mp3|ogg|wav|woff2?))["']/gi;
  let m;
  while ((m = re.exec(jsCode))) ds.add(chuan(m[1]));
  return ds;
}

function docKhoaNhacTuAm(amCode) {
  const ds = new Set();
  const mKhuc = amCode.match(/const\s+KHUC\s*=\s*\{([\s\S]*?)\n\s*\};/);
  if (mKhuc) {
    const reKey = /^\s*([a-zA-Z0-9_]+)\s*:\s*\[/gm;
    let m;
    while ((m = reKey.exec(mKhuc[1]))) ds.add(m[1]);
  }
  const reLay = /\blay\(\s*["']([a-zA-Z0-9_-]+)["']\s*\)/g;
  let m;
  while ((m = reLay.exec(amCode))) ds.add(m[1]);
  return ds;
}

const canChep = new Set(["index.html"]);
const cssFiles = [];
const jsFiles = [];

// 1. Từ index.html
const html = fs.readFileSync(path.join(NGUON, "index.html"), "utf8");
for (const f of docTaiNguyenTuHtml(html)) {
  canChep.add(f);
  if (f.endsWith(".css")) cssFiles.push(f);
  if (f.endsWith(".js")) jsFiles.push(f);
}

// 2. Từ các file CSS (font, hình nền trong CSS nếu có)
for (const f of cssFiles) {
  const p = path.join(NGUON, f);
  if (!fs.existsSync(p)) continue;
  const css = fs.readFileSync(p, "utf8");
  for (const u of docUrlTuCss(css)) {
    const rel = chuan(path.posix.join(path.posix.dirname(f), u));
    canChep.add(rel);
  }
}

// 3. Từ images.js (TKI.co và TKI.goi)
const imagesPath = path.join(NGUON, "images.js");
if (fs.existsSync(imagesPath)) {
  const tki = docTKI(fs.readFileSync(imagesPath, "utf8"));
  const goi = tki.goi || {};
  const goiDaThem = new Set();
  for (const k of tki.co || []) {
    if (goi[k]) {
      const gf = "img/" + goi[k] + ".json";
      canChep.add(gf);
      goiDaThem.add(goi[k]);
    } else {
      canChep.add("img/" + k + ".webp");
    }
  }
  for (const g of Object.values(goi)) {
    if (!goiDaThem.has(g)) canChep.add("img/" + g + ".json");
  }
}

// 4. Đường dẫn tĩnh trong các file JS bản chạy (ví dụ img/mask.json)
for (const f of jsFiles) {
  const p = path.join(NGUON, f);
  if (!fs.existsSync(p)) continue;
  const code = fs.readFileSync(p, "utf8");
  for (const u of docDuongDanTinh(code)) canChep.add(u);
}

// 5. Danh sách nhạc động nạp qua fetch("nhac/" + t + ".mp3") trong am.js
const amPath = path.join(NGUON, "am.js");
if (fs.existsSync(amPath)) {
  const amCode = fs.readFileSync(amPath, "utf8");
  for (const k of docKhoaNhacTuAm(amCode)) canChep.add("nhac/" + k + ".mp3");
} else if (fs.existsSync(path.join(NGUON, "nhac"))) {
  // Dự phòng khi không còn file nguồn am.js: lấy toàn bộ nhạc đang có.
  for (const f of fs.readdirSync(path.join(NGUON, "nhac"))) {
    if (/\.mp3$/i.test(f)) canChep.add("nhac/" + f);
  }
}

// 6. Kiểm tồn tại và chép sang xuat/
const sapXep = [...canChep].sort();
const thieu = [];
for (const rel of sapXep) {
  if (!fs.existsSync(path.join(NGUON, rel))) thieu.push(rel);
}

if (fs.existsSync(DICH)) fs.rmSync(DICH, { recursive: true, force: true });
fs.mkdirSync(DICH, { recursive: true });

let daChep = 0;
const nhom = { goc: 0, img: 0, font: 0, nhac: 0, khac: 0 };
for (const rel of sapXep) {
  const src = path.join(NGUON, rel);
  if (!fs.existsSync(src)) continue;
  const dst = path.join(DICH, rel);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(src, dst);
  daChep++;
  if (!rel.includes("/")) nhom.goc++;
  else if (rel.startsWith("img/")) nhom.img++;
  else if (rel.startsWith("font/")) nhom.font++;
  else if (rel.startsWith("nhac/")) nhom.nhac++;
  else nhom.khac++;
}

const soGame = demFile(NGUON);
console.log(`Đã xuất ${daChep} file sang xuat/ (từ ${soGame} file trong game/, giảm ${soGame - daChep} file).`);
console.log(`Phân loại: goc=${nhom.goc}, img=${nhom.img}, font=${nhom.font}, nhac=${nhom.nhac}` + (nhom.khac ? `, khac=${nhom.khac}` : ""));
if (thieu.length) {
  console.error(`CẢNH BÁO: thiếu ${thieu.length} file được tham chiếu:`);
  for (const t of thieu) console.error("  - " + t);
  process.exitCode = 1;
}
