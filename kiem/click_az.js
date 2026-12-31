/* Kiểm thử tự động toàn diện A→Z: nạp đúng các gói trình duyệt, bấm qua từng màn, từng tờ, từng handler, từng khoá ảnh & nền. */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const GAME_DIR = path.join(__dirname, "..", "game");
const IMG_DIR = path.join(GAME_DIR, "img");

function makeEl(tag = "div") {
  const listeners = {};
  const el = {
    tagName: tag.toUpperCase(),
    id: "",
    className: "",
    dataset: {},
    style: { setProperty() {}, removeProperty() {}, cssText: "" },
    children: [],
    childNodes: [],
    attributes: {},
    hidden: false,
    disabled: false,
    value: "",
    scrollTop: 0,
    scrollLeft: 0,
    offsetHeight: 260,
    offsetWidth: 390,
    clientWidth: 390,
    clientHeight: 844,
    offsetLeft: 0,
    isConnected: true,
    innerHTML: "",
    textContent: "",
    firstChild: null,
    parentNode: null,
    classList: {
      add() {}, remove() {}, toggle() {}, contains() { return false; }
    },
    setAttribute(k, v) { this.attributes[k] = String(v); },
    getAttribute(k) { return this.attributes[k] ?? null; },
    removeAttribute(k) { delete this.attributes[k]; },
    appendChild(c) { this.children.push(c); this.childNodes.push(c); this.firstChild = this.children[0]; c.parentNode = this; return c; },
    insertBefore(c) { return this.appendChild(c); },
    remove() {},
    addEventListener(ev, fn) { (listeners[ev] = listeners[ev] || []).push(fn); },
    dispatchEvent() {},
    setPointerCapture() {},
    getBoundingClientRect() { return { left: 0, top: 0, width: 390, height: 844 }; },
    getContext() {
      return {
        setTransform() {}, clearRect() {}, translate() {}, save() {}, restore() {}, scale() {},
        beginPath() {}, moveTo() {}, lineTo() {}, quadraticCurveTo() {}, ellipse() {}, arc() {},
        fill() {}, stroke() {}, fillRect() {}, drawImage() {},
        createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }),
        putImageData() {},
        createLinearGradient: () => ({ addColorStop() {} }),
        createRadialGradient: () => ({ addColorStop() {} }),
      };
    },
    querySelector(sel) { return makeEl("div"); },
    querySelectorAll(sel) { return []; },
    closest(sel) { return null; },
    focus() {}, blur() {}, select() {}, setSelectionRange() {}
  };
  return el;
}

const byId = {};
const document = {
  hidden: false,
  documentElement: makeEl("html"),
  head: makeEl("head"),
  body: makeEl("body"),
  createElement: (t) => makeEl(t),
  getElementById(id) { return byId[id] || null; },
  querySelector(sel) {
    if (sel.startsWith("#")) {
      const id = sel.slice(1);
      return (byId[id] = byId[id] || makeEl("div"));
    }
    return makeEl("div");
  },
  querySelectorAll() { return []; },
  addEventListener() {}
};

const ls = {};
const sandbox = {
  window: null,
  document,
  console,
  performance: { now: () => Date.now() },
  localStorage: {
    getItem: (k) => (k in ls ? ls[k] : null),
    setItem: (k, v) => { ls[k] = String(v); },
    removeItem: (k) => { delete ls[k]; }
  },
  indexedDB: undefined,
  matchMedia: () => ({ matches: true, addEventListener() {} }),
  requestAnimationFrame: (fn) => 0,
  cancelAnimationFrame() {},
  setTimeout: () => 0,
  clearTimeout() {},
  setInterval: () => 0,
  clearInterval() {},
  addEventListener() {},
  devicePixelRatio: 1,
  Image: function () { this.onload = null; this.onerror = null; this.src = ""; },
  Audio: function () { return { play: () => Promise.resolve(), pause() {}, addEventListener() {}, removeAttribute() {} }; },
  fetch: () => Promise.resolve({ ok: false, json: () => Promise.resolve({}) }),
  URL,
  Date, Math, JSON, Object, Array, String, Number, Boolean, RegExp, Map, Set, Promise, Error, Float32Array, Int16Array, Uint8ClampedArray,
  parseInt, parseFloat, isNaN, isFinite, encodeURIComponent, decodeURIComponent
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
vm.createContext(sandbox);

const load = (file) => vm.runInContext(fs.readFileSync(path.join(GAME_DIR, file), "utf8"), sandbox, { filename: file });
/* 3. Capture TO & HD right before goi2.js (which bundles ui.js) runs */
let capturedTO = null, capturedHD = null;
const errors = [];
const warns = [];
for (const f of ["images.js", "khomat.js", "bieutuong.js", "goi1.js"]) {
  load(f);
}
sandbox.TKMOD = sandbox.TKMOD || [];
sandbox.TKMOD.push((U) => { capturedTO = U.TO; capturedHD = U.HD; });
load("goi2.js");
if (!capturedTO) {
  errors.push("[setup] failed to capture TO/HD from goi2.js");
}

const G = sandbox.TKG, W = sandbox.TKW, D = sandbox.TKD, TKI = sandbox.TKI, TKKM = sandbox.TKKM;
const coSet = new Set(TKI.co);
const diskImgs = new Set(fs.readdirSync(IMG_DIR).filter((x) => x.endsWith(".webp")).map((x) => x.replace(/\.webp$/, "")));

const checkText = (label, html) => {
  const s = String(html || "");
  if (/(^|[^a-zA-Z])undefined([^a-zA-Z]|$)/.test(s.replace(/<[^>]+>/g, " "))) errors.push(`[text undefined] ${label}`);
  if (/\bNaN\b/.test(s.replace(/<[^>]+>/g, " "))) errors.push(`[text NaN] ${label}`);
  const leak = s.replace(/<[^>]+>/g, " ").match(/\{[A-Z0-9_]+\}/g);
  if (leak) errors.push(`[placeholder leak ${leak.join(",")}] ${label}`);
  /* Kiểm tra mọi ảnh img/*.webp trong HTML render ra */
  const imgRe = /img\/([a-zA-Z0-9_\-]+)\.webp/g;
  let m;
  while ((m = imgRe.exec(s))) {
    if (!coSet.has(m[1])) errors.push(`[img not in TKI.co] ${label}: ${m[1]}`);
    if (!diskImgs.has(m[1])) errors.push(`[img missing on disk] ${label}: ${m[1]}`);
  }
  /* Kiểm tra data-a động trực tiếp trên capturedHD */
  const actRe = /data-a="([^"|]+)/g;
  while ((m = actRe.exec(s))) {
    const act = m[1];
    if (capturedHD && typeof capturedHD[act] !== "function") {
      errors.push(`[missing HD handler] ${label}: ${act}`);
    }
  }
};

/* 1. TKI vs disk */
for (const k of TKI.co) if (!diskImgs.has(k)) errors.push(`[TKI.co missing on disk] ${k}`);
for (const k of ["mc_m1", "mc_m2", "mc_m3", "mc_f1", "mc_f2", "mc_f3", "tre_nam", "tre_nu", "npc_kiem_m", "npc_dan_f", "npc_thuong_f"]) {
  if (!coSet.has(k) || !diskImgs.has(k)) errors.push(`[new portrait missing] ${k}`);
}
/* 2. Kiểm tra bg_* trong tuoitho.js / coduyen.js / thegioimo.js / tuluyen.js */
for (const bg of ["nhacu", "phongtra", "tamphu", "dem", "dong", "vankiem", "tracda", "sonmon", "bequan", "loi", "q_tiendinh", "dotpha", "thuvien", "mo", "vothanh"]) {
  if (!coSet.has("bg_" + bg)) errors.push(`[bg missing] bg_${bg}`);
}

/* 3b. Stub checks already ran inside goi2.js */

const S = () => G.state();
const manHtml = () => byId.man ? byId.man.innerHTML : "";
const toHtml = () => byId.to ? byId.to.innerHTML : "";

/* 4. manTua → taoMoi → manTao → vaoDoi */
capturedHD.taoMoi();
checkText("manTao", manHtml());
for (const k of ["mc_m1", "mc_m2", "mc_m3", "mc_f1", "mc_f2", "mc_f3"]) {
  if (TKKM.anh(k) !== k) errors.push(`[TKKM.anh altered mc] ${k} -> ${TKKM.anh(k)}`);
}
capturedHD.vaoDoi();

const L = S().L;
if (L.tuoi !== 0) errors.push(`[childhood] expected tuoi=0, got ${L.tuoi}`);
if (L.loCan !== 0) errors.push(`[childhood] expected loCan=0, got ${L.loCan}`);
if (L.tp.length !== 0) errors.push(`[childhood] expected hidden tp=[], got ${L.tp.length}`);
checkText("childhood_step0", manHtml());

/* TO.than phải ẩn linh căn thành ??? và không còn §TP§ khi loCan === 0 */
capturedHD.moTo("than");
const thanChild = toHtml();
if (!thanChild.includes("???")) errors.push(`[childhood] TO.than did not hide root as ???`);
if (thanChild.includes("§TP§")) errors.push(`[childhood] TO.than leaked §TP§`);
checkText("TO.than (childhood)", thanChild);
capturedHD.dong();

/* 5. Chạy trọn 0→18 tuổi thơ tới khi mở thế giới */
let guard = 0;
while (!S().L.tgs && guard++ < 60) {
  const c = S().canh;
  checkText("intro_" + (c ? c.k : "null"), manHtml());
  if (!c) { G.tiep(); continue; }
  if (c.k === "chon") { const l = c.lua.find((x) => !x[4]); G[l[2]](...(l[3] || [])); }
  else if (c.k === "thi") G.thi("tapdich");
  else if (c.k === "tp") G.chonTp(c.ds.slice(0, c.n));
  else G.tiep();
}
if (!S().L.tgs || !S().L.loCan) errors.push(`[awakening] failed to enter world with loCan=1 (tgs=${!!S().L.tgs}, loCan=${S().L.loCan})`);
if (S().L.tuoi < 18) errors.push(`[awakening] expected tuoi>=18, got ${S().L.tuoi}`);
capturedHD.moTo("than");
const thanAwake = toHtml();
if (thanAwake.includes("§TP§")) errors.push(`[awakening] TO.than leaked §TP§`);
checkText("TO.than (awake)", thanAwake);
capturedHD.dong();

/* 6. Kiểm tra tu luyện mới */
const l = S().L;
l.dan.tukhi = 3;
l.danDoc = 40;
const ct = G.chuThienToc();
if (typeof ct !== "number" || Number.isNaN(ct)) errors.push(`[tuluyen] bad chuThienToc: ${ct}`);
const dtRes = G.dtDieuTuc();
const afterDt = l.danDoc;
if (!dtRes || !(afterDt <= 25)) errors.push(`[tuluyen] dtDieuTuc failed (danDoc=${afterDt})`);
const pdRes = G.phucDanBq();
if (!pdRes || !(l.danDoc > afterDt)) errors.push(`[tuluyen] phucDanBq failed (danDoc=${l.danDoc}, afterDt=${afterDt})`);
const bqRes = W.beQuan(0.34);
checkText("vaoBq", JSON.stringify(bqRes));
if (!bqRes) errors.push(`[tuluyen] vaoBq returned null`);

/* 7. Mở tất cả các tờ TO.* */
S().canh = null;
l.r = 14; l.t = 1; l.lt = 1e6; l.menh = 9;
const sheets = ["than", "tui", "phap", "nguoi", "thecuc", "them", "bequan", "quanh", "hoang", "soviec", "sonha", "doigioi", "daoan", "vangioi", "cheat", "luat", "menu", "lh", "suutap", "tin", "tong", "bang", "cho", "che", "thap"];
let okSheets = 0;
for (const k of sheets) {
  if (!capturedTO[k]) { warns.push(`[sheet missing] TO.${k}`); continue; }
  try {
    const out = capturedTO[k]();
    if (!Array.isArray(out) || out.length < 2) errors.push(`[sheet bad return] TO.${k}`);
    else { checkText("TO." + k, out[1]); okSheets++; }
  } catch (e) {
    errors.push(`[sheet crash] TO.${k}: ${e.message}`);
  }
}

/* 8. Kiểm tra tầng 5 Hỗn Độn Tinh Hải (g = 4) */
const dg = W.f.doiGioi(4);
if (!dg || S().L.tg !== 4 || !S().L.tgs[4]) errors.push(`[thegioimo] doiGioi(4) failed`);
const sonha5 = capturedTO.sonha();
checkText("TO.sonha(g=4)", sonha5[1]);
if (!sonha5[1].includes("Hỗn Độn Tinh Hải")) errors.push(`[thegioimo] TO.sonha missing g=4 title`);

/* 9. Kiểm tra bí cảnh 3 tầng (biCamUng) */
l.tg = 0; l.tgs[0].noi.some((n) => n.k === "bi") || l.tgs[0].noi.push({ id: "n99999", k: "bi", ten: "Cổ Bí Test", x: 500, y: 500, lv: 5, mo: 0, ky: 120 });
const biNode = l.tgs[0].noi.find((n) => n.k === "bi");
biNode.mo = Math.floor(l.tgs[0].thang);
W.f.vaoBi && W.f.vaoBi(biNode.id);
if (W.T() && W.T().bc) {
  const bia = W.T().noi.find((n) => ["bia", "van", "tamb"].includes(n.k));
  if (bia) {
    const cu = W.f.biCamUng(bia.id);
    if (!cu) errors.push(`[coduyen] biCamUng returned null`);
    else checkText("biCamUng", JSON.stringify(cu));
  }
}

/* 10. Kiểm tra anh mọi key cũ được map qua TKKM.anh về ảnh có thật */
for (const oldKey of ["huyentran", "nv_linh", "nv_bang", "nv_uyen", "nv_hong", "thietmac", "kiemgia", "kimbat", "mc_m4", "mc_f9", "tre_be", "satthu", "hoyeu", "q_ho", "q_giao"]) {
  const mapped = TKKM.anh(oldKey);
  if (!coSet.has(mapped) || !diskImgs.has(mapped)) errors.push(`[TKKM.anh broken] ${oldKey} -> ${mapped}`);
}

console.log(`Sheets OK: ${okSheets}/${sheets.length} | TKI.co: ${TKI.co.length} | Disk: ${diskImgs.size}`);
console.log(`Warns (${warns.length}):`, warns.slice(0, 10));
console.log(`Errors (${errors.length}):`, errors);
process.exit(errors.length ? 1 : 0);
