/* Thiên Khuyết: lưu trữ.
   Bản đang chơi nằm trong localStorage để mở là có ngay. Mốc lưu (tự động và tự tay) nằm trong IndexedDB, nén lại.
   Tài khoản giữ thêm một bản nén, có số hiệu để biết máy nào đi trước. File .json để cầm đi đâu cũng được. */
(function () {
  const SO_O = 6,
    MAY = (() => {
      let m = null;
      try {
        m = localStorage.getItem("tk2_may");
        if (!m) localStorage.setItem("tk2_may", (m = Math.random().toString(36).slice(2, 10)));
      } catch (e) {}
      return m || "x" + Math.random().toString(36).slice(2, 8);
    })();
  const khoa = (i) => "tk2_" + i,
    hopLe = (s) => !!(s && s.v === 2 && s.W && Array.isArray(s.W.kiep));
  const ls = {
    lay: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    ghi: (k, v) => { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } },
    bo: (k) => { try { localStorage.removeItem(k); } catch (e) {} },
    js: (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
  };
  let U = null, /* phần giao diện nối vào */
    o = 0, /* ô đang chơi */
    cham = 0, /* số lần chạm từ lúc mở, chưa chạm thì chưa có gì mới để lưu */
    ban = 0, hen = 0, lanDau = 0, luc = 0, dayMot = "", matCho = 0;
  const S = () => (U ? U.S() : null);

  /* ---------- tóm tắt một bản lưu ---------- */
  const tom = (s) => {
    if (!hopLe(s)) return null;
    const l = s.L;
    return { luc: s.luc || 0, ten: l ? l.dao || l.ten : "", r: l ? l.r : -1, t: l ? l.t : 0, tuoi: l ? Math.floor(l.tuoi || 0) : 0, kiep: s.W.kiep.length + (l ? 1 : 0) };
  };
  const tomO = (i) => {
    if (i === o && S()) return Object.assign(tom(S()) || {}, { luc: luc || (S().luc || 0) });
    let m = ls.js("tk2_m_" + i);
    if (!m && ls.lay(khoa(i))) {
      m = tom(ls.js(khoa(i)));
      if (m) ls.ghi("tk2_m_" + i, JSON.stringify(m));
    }
    return m;
  };
  const chuTom = (m) => {
    const D = window.TKD, G = window.TKG;
    if (!m) return "Trống";
    if (m.r < 0) return m.kiep ? "Đã qua " + m.kiep + " kiếp, chưa vào kiếp mới" : "Trống";
    return G.canh(m.r, m.t) + ", " + G.so(m.tuoi) + " tuổi" + (m.kiep > 1 ? ", kiếp thứ " + m.kiep : "");
  };
  const cachDay = (t) => {
    if (!t) return "chưa rõ lúc nào";
    const s = (Date.now() - t) / 1000, d = new Date(t), hai = (x) => String(x).padStart(2, "0"), gio = hai(d.getHours()) + ":" + hai(d.getMinutes());
    if (s < 50) return "vừa xong";
    if (s < 3300) return Math.max(1, Math.round(s / 60)) + " phút trước";
    const nay = new Date(), qua = new Date(Date.now() - 864e5);
    if (d.toDateString() === nay.toDateString()) return gio + " hôm nay";
    if (d.toDateString() === qua.toDateString()) return gio + " hôm qua";
    return gio + " ngày " + d.getDate() + "/" + (d.getMonth() + 1);
  };

  /* ---------- nén ---------- */
  const nenDuoc = typeof CompressionStream !== "undefined" && typeof DecompressionStream !== "undefined";
  const nen = async (str) => (nenDuoc ? new Uint8Array(await new Response(new Blob([str]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer()) : null);
  const giai = async (u8) => new Response(new Blob([u8]).stream().pipeThrough(new DecompressionStream("gzip"))).text();
  const b64 = (u8) => { let r = ""; for (let i = 0; i < u8.length; i += 32768) r += String.fromCharCode.apply(null, u8.subarray(i, i + 32768)); return btoa(r); };
  const tuB64 = (x) => { const s = atob(x), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; };

  /* ---------- bản đang chơi, trên máy ---------- */
  function doc(i) {
    const raw = ls.lay(khoa(i));
    if (!raw) return null;
    let s = null;
    try { s = JSON.parse(raw); } catch (e) {}
    if (hopLe(s)) return s;
    ls.ghi("tk2_hong", raw.slice(0, 4e5));
    return "hong";
  }
  function xa() {
    clearTimeout(hen);
    hen = 0;
    lanDau = 0;
    const s = S();
    if (!ban || !s) return;
    ban = 0;
    s.luc = luc = Date.now();
    let str;
    try { str = JSON.stringify(s); } catch (e) { return ghiLoi(e, "lưu"); }
    if (ls.ghi(khoa(o), str)) {
      ls.ghi("tk2_m_" + o, JSON.stringify(tom(s)));
      matCho = 0;
    } else {
      /* máy hết chỗ hoặc chặn lưu: gửi vào kho mốc thay thế, và báo cho người chơi biết */
      luuMoc("tam", "", 1);
      if (!matCho++) U.nhac("Máy không cho lưu thêm. Vào Kho lưu tải file về cho chắc.");
    }
    dayMot = str;
    if (db) { clearTimeout(henMay); henMay = setTimeout(dayLen, 9000); }
  }
  function danhDau() {
    if (!cham) return;
    ban = 1;
    const n = Date.now();
    if (!lanDau) lanDau = n;
    clearTimeout(hen);
    if (n - lanDau > 4000) return xa();
    hen = setTimeout(xa, 900);
  }
  for (const k of ["pointerdown", "keydown"]) addEventListener(k, () => cham++, true);

  /* ---------- kho mốc ---------- */
  let idb = null, moIdb = null, nho = [];
  const mo = () =>
    (moIdb = moIdb || new Promise((ok) => {
      try {
        const r = indexedDB.open("thienkhuyet-luu", 1);
        r.onupgradeneeded = () => r.result.createObjectStore("moc", { keyPath: "id" });
        r.onsuccess = () => ok((idb = r.result));
        r.onerror = r.onblocked = () => ok(null);
      } catch (e) { ok(null); }
    }));
  const lam = async (kieu, fn) => {
    const d = await mo();
    if (!d) return null;
    return new Promise((ok) => {
      try {
        const t = d.transaction("moc", kieu), r = fn(t.objectStore("moc"));
        t.oncomplete = () => ok(r && r.result !== undefined ? r.result : true);
        t.onerror = t.onabort = () => ok(null);
      } catch (e) { ok(null); }
    });
  };
  const HAN = { tay: 20, tu: 8, truoc: 5, tam: 1 };
  const TEN = { tu: "Tự lưu", truoc: "Trước khi thay", tam: "Lưu tạm" };
  let lucTu = 0;
  async function luuMoc(loai, ten, im) {
    const s = S();
    if (!s || (!s.L && loai !== "truoc")) return null;
    if (loai === "tu") {
      if (Date.now() - lucTu < 60000) return null;
      lucTu = Date.now();
    }
    const m = Object.assign(tom(s), { luc: Date.now() }), str = JSON.stringify(s), i = o;
    const z = await nen(str).catch(() => null);
    const x = { id: i + "-" + m.luc + "-" + Math.random().toString(36).slice(2, 5), o: i, luc: m.luc, loai, ten: ten || "", m, z: !!z, d: z || str };
    if (!(await lam("readwrite", (k) => k.put(x)))) nho.unshift(x);
    const ds = (await dsMoc(i)).filter((q) => q.loai === loai).slice(HAN[loai]);
    for (const q of ds) await xoaMoc(q.id, 1);
    if (loai === "tay") mayMoc(x);
    if (!im && U) U.nhac("Đã lưu mốc: " + chuTom(m));
    return x;
  }
  async function dsMoc(i) {
    const a = (await lam("readonly", (k) => k.getAll())) || [];
    return (Array.isArray(a) ? a : []).concat(nho).filter((x) => i === undefined || x.o === i).sort((p, q) => q.luc - p.luc);
  }
  async function xoaMoc(id, im) {
    nho = nho.filter((x) => x.id !== id);
    await lam("readwrite", (k) => k.delete(id));
    if (!im && db && uid) try { await kMay().doc(id).delete(); } catch (e) {}
  }
  const moGoi = async (x) => { const s = JSON.parse(x.z ? await giai(x.d instanceof Uint8Array ? x.d : new Uint8Array(x.d)) : x.d); return hopLe(s) ? s : null; };
  async function quayLai(id) {
    const x = (await dsMoc()).concat(mocMay).find((q) => q.id === id);
    if (!x) return "Không tìm thấy mốc này.";
    const s = await moGoi(x).catch(() => null);
    if (!s) return "Mốc này bị hỏng, không mở được.";
    await luuMoc("truoc", "", 1);
    thay(s);
    return "Đã quay về " + chuTom(x.m) + ".";
  }
  /* đổi bản đang chơi thành bản khác */
  function thay(s) {
    U.dat(s);
    cham++;
    ban = 1;
    xa();
    U.ve();
  }

  /* bản trên máy hỏng: lấy mốc gần nhất, không có thì chờ bản trong tài khoản */
  async function cuu(i) {
    for (const x of await dsMoc(i)) {
      const s = await moGoi(x).catch(() => null);
      if (!s || o !== i) continue;
      U.dat(s);
      U.ve();
      U.nhac("Bản lưu bị hỏng, đã lấy lại mốc " + cachDay(x.luc) + ".");
      return true;
    }
    return false;
  }

  /* ---------- tài khoản ---------- */
  let db = null, uid = "", henMay = 0, dangDay = 0, lucMay = 0, loiMay = "", hoi = null, mocMay = [];
  const cMay = () => db.collection("data/users/" + uid),
    kMay = () => db.collection("data/users/" + uid + "/kho/moc"),
    goc = (i) => ls.js("tk2_g_" + i),
    datGoc = (i, rev, t) => ls.ghi("tk2_g_" + i, JSON.stringify({ rev, t }));
  const PHAN = 190000;
  async function goi(str) {
    const z = await nen(str).catch(() => null), s = z ? b64(z) : b64(new TextEncoder().encode(str)), p = [];
    for (let i = 0; i < s.length; i += PHAN) p.push(s.slice(i, i + PHAN));
    return { z: z ? 1 : 0, p };
  }
  const moB64 = async (z, s) => { const u = tuB64(s); return z ? giai(u) : new TextDecoder().decode(u); };
  async function dayLen(ep) {
    if (!db || !dayMot || hoi) return;
    if (dangDay) { clearTimeout(henMay); henMay = setTimeout(dayLen, 4000); return; }
    dangDay = 1;
    const i = o, str = dayMot;
    dayMot = "";
    try {
      const m = JSON.parse(ls.lay("tk2_m_" + i) || "null") || {}, d = cMay().doc("tk3_" + i);
      if (!ep) {
        const q = await d.get(), v = q.exists && q.data(), g = goc(i);
        if (v && v.rev && v.may !== MAY && (!g || g.rev !== v.rev)) {
          dangDay = 0;
          dayMot = str;
          return datHoi(i, v);
        }
      }
      const { z, p } = await goi(str), rev = MAY + "-" + Date.now().toString(36);
      for (let k = 1; k < p.length; k++) await cMay().doc("tk3_" + i + "_p" + k).set({ rev, s: p[k] });
      await d.set({ v: 3, t: m.luc || Date.now(), rev, may: MAY, z, n: p.length, s: p[0], m });
      datGoc(i, rev, m.luc);
      lucMay = Date.now();
      loiMay = "";
    } catch (e) {
      loiMay = (e && e.code) || "unavailable";
      if (!dayMot) dayMot = str;
      if (loiMay === "unavailable" || loiMay === "resource_exhausted") { clearTimeout(henMay); henMay = setTimeout(dayLen, 30000); }
    }
    dangDay = 0;
    if (U && U.dangMo("kholuu")) U.veTo();
  }
  async function taiMay(i, v) {
    if (v.v !== 3) return JSON.parse(v.s);
    let s = v.s;
    for (let k = 1; k < (v.n || 1); k++) {
      const q = await cMay().doc("tk3_" + i + "_p" + k).get(), w = q.exists && q.data();
      if (!w || w.rev !== v.rev) throw new Error("thiếu phần");
      s += w.s;
    }
    return JSON.parse(await moB64(v.z, s));
  }
  function datHoi(i, v) {
    hoi = { i, v, may: v.m || null, ta: tomO(i) };
    U.moTo("haiban");
  }
  /* so bản trên máy với bản trong tài khoản */
  async function soO(i, v) {
    const g = goc(i), m = tomO(i), co = !!ls.lay(khoa(i));
    if (g && v.rev && g.rev === v.rev) return;
    const layMay = async () => {
      const s = await taiMay(i, v);
      if (!hopLe(s)) return;
      if (i === o) {
        if (co) await luuMoc("truoc", "", 1);
        s.luc = v.t;
        ls.ghi(khoa(i), JSON.stringify(s));
        ls.ghi("tk2_m_" + i, JSON.stringify(tom(s)));
        U.dat(s);
        luc = v.t;
        U.ve();
        if (co) U.nhac("Đã lấy bản mới hơn từ tài khoản: " + chuTom(tom(s)) + ".");
      } else {
        s.luc = v.t;
        ls.ghi(khoa(i), JSON.stringify(s));
        ls.ghi("tk2_m_" + i, JSON.stringify(tom(s)));
      }
      datGoc(i, v.rev || "cu", v.t);
    };
    if (!co || !m || (m.r < 0 && !m.kiep)) return layMay();
    const cu = (m.luc || 0) <= (g ? g.t : 0) || (!g && (m.luc || 0) < v.t);
    if (cu && (i !== o || !ban) && cham < 3) return layMay();
    if (!g && (m.luc || 0) >= v.t) return;
    if (i === o) datHoi(i, v);
    else if ((m.luc || 0) < v.t) return layMay();
  }
  async function dongBo(moi) {
    const r = await cMay().get(), b = {};
    r.docs.forEach((q) => { const k = /^tk([23])_(\d)$/.exec(q.id), v = q.data(); if (k && v && v.s && (k[1] === "3" || !b[k[2]] || b[k[2]].v !== 3)) b[k[2]] = v; });
    for (const i in b) if (!moi || +i === o) try { await soO(+i, b[i]); } catch (e) { ghiLoi(e, "đồng bộ"); }
    lucMay = lucMay || (goc(o) || {}).t || 0;
    if (!hoi && S() && ls.lay(khoa(o)) && (!b[o] || (tomO(o).luc || 0) > (b[o].t || 0) + 500)) { dayMot = ls.lay(khoa(o)); dayLen(); }
  }
  async function noiMay() {
    try {
      const c = window.claude;
      if (!c || !c.use) return;
      const [u, d] = await Promise.all([c.use("user"), c.use("db")]);
      if (!u || !d) return;
      uid = await u.id();
      if (!uid) return;
      db = d;
      await dongBo();
      if (U.S() && !U.S().L) U.ve();
      guiLoi();
    } catch (e) { loiMay = (e && e.code) || "unavailable"; }
  }
  async function chonBan(k) {
    const h = hoi;
    if (!h) return;
    hoi = null;
    if (k === "may") {
      try {
        const s = await taiMay(h.i, h.v);
        if (!hopLe(s)) throw 0;
        await luuMoc("truoc", "", 1);
        datGoc(h.i, h.v.rev || "cu", h.v.t);
        thay(s);
        return "Đã dùng bản trong tài khoản. Bản cũ trên máy còn trong Kho lưu.";
      } catch (e) { hoi = h; return "Chưa lấy được bản trong tài khoản, thử lại sau."; }
    }
    /* giữ bản trên máy: cất bản tài khoản thành một mốc rồi mới ghi đè */
    try {
      const s = await taiMay(h.i, h.v), str = JSON.stringify(s), z = await nen(str).catch(() => null), m = tom(s);
      if (m) await lam("readwrite", (q) => q.put({ id: h.i + "-" + Date.now() + "-m", o: h.i, luc: Date.now(), loai: "truoc", ten: "Bản của máy khác", m, z: !!z, d: z || str }));
    } catch (e) {}
    datGoc(h.i, h.v.rev || "cu", h.v.t);
    dayMot = ls.lay(khoa(o)) || "";
    dayLen(1);
    return "Giữ bản trên máy này. Bản kia còn trong Kho lưu.";
  }
  /* mốc tự tay thì gửi thêm một bản lên tài khoản, đổi máy vẫn thấy */
  async function mayMoc(x) {
    if (!db || !uid) return;
    try {
      const s = x.z ? b64(x.d) : b64(new TextEncoder().encode(x.d));
      if (s.length > 235000) return;
      await kMay().doc(x.id).set({ o: x.o, luc: x.luc, ten: x.ten, m: x.m, z: x.z ? 1 : 0, s });
      const r = await kMay().orderBy("luc", "desc").get();
      for (const q of r.docs.slice(20)) await kMay().doc(q.id).delete();
    } catch (e) {}
  }
  async function taiMocMay() {
    if (!db || !uid) return;
    try {
      const r = await kMay().get();
      mocMay = r.docs.map((q) => { const v = q.data(); return { id: q.id, o: v.o, luc: v.luc, loai: "tay", ten: v.ten, m: v.m, z: !!v.z, d: v.z ? tuB64(v.s) : new TextDecoder().decode(tuB64(v.s)), may: 1 }; });
    } catch (e) {}
  }

  /* ---------- file và mã ---------- */
  const tenFile = (s) => {
    const l = s.L, G = window.TKG;
    return ("Thiên Khuyết " + (l ? (l.dao || l.ten) + " " + G.canh(l.r, l.t) + " " + Math.floor(l.tuoi) + " Tuổi" : "Kho Luân Hồi")).replace(/[^\p{L}\p{N} ]/gu, "").replace(/\s+/g, " ").replace(/(^| )\p{L}/gu, (x) => x.toUpperCase()) + ".json";
  };
  async function taiVe(het) {
    ban = ban || cham ? 1 : 0;
    xa();
    const o1 = [];
    for (let i = 0; i < SO_O; i++) if (het || i === o) { const s = i === o ? S() : ls.js(khoa(i)); if (hopLe(s) && (s.L || s.W.kiep.length)) o1.push({ o: i + 1, luu: s }); }
    if (!o1.length) return "Chưa có gì để tải.";
    const data = JSON.stringify({ game: "Thiên Khuyết", ban: 3, luc: new Date().toISOString(), o: o1, loi: ls.js("tk2_loi") || [] }), filename = het ? "Thiên Khuyết Tất Cả Các Ô.json" : tenFile(S());
    let d = null;
    try { d = window.claude && window.claude.use ? await Promise.race([window.claude.use("downloads"), new Promise((k) => setTimeout(() => k(null), 6000))]) : null; } catch (e) {}
    if (d) {
      try { await d.save({ filename, data }); return "Đã tải file về máy."; } catch (e) {
        if (e && e.code === "declined") return "Ngươi chưa cho tải file.";
        if (e && e.code === "rate_limited") return "Bấm hơi nhanh, chờ một chút rồi thử lại.";
      }
    }
    if (location.protocol.startsWith("http") && !(window.claude && window.claude.use)) {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([data], { type: "application/json" }));
      a.download = filename;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      return "Đã tải file về máy.";
    }
    U.moTo("maluu");
    return "Máy này chưa tải file được, dùng mã thay thế nhé.";
  }
  const maNay = async () => { const s = JSON.stringify(S()), z = await nen(s).catch(() => null); return z ? "TK3:" + b64(z) : s; };
  /* đọc một chuỗi: file mới, bản lưu cũ, hoặc mã ngắn */
  async function docChuoi(x) {
    x = String(x || "").trim().replace(/^\uFEFF/, "");
    if (/^TK3:/.test(x)) x = await giai(tuB64(x.slice(4).replace(/\s+/g, "")));
    const j = JSON.parse(x);
    if (hopLe(j)) return [{ o: 0, luu: j }];
    if (j && Array.isArray(j.o)) return j.o.filter((q) => q && hopLe(q.luu));
    return [];
  }
  let cho = [];
  async function nhanChuoi(x) {
    let a = [];
    try { a = await docChuoi(x); } catch (e) {}
    if (!a.length) return "Không đọc được bản lưu nào trong này.";
    if (a.length === 1) {
      const m = tom(a[0].luu);
      await luuMoc("truoc", "", 1);
      thay(a[0].luu);
      return "Đã nạp: " + (m.ten ? m.ten + ", " : "") + chuTom(m) + ".";
    }
    cho = a;
    U.moTo("nhieuban");
    return "";
  }
  async function nhanCho(k) {
    const q = cho[+k];
    if (!q) return "";
    await luuMoc("truoc", "", 1);
    thay(q.luu);
    cho = [];
    return "Đã nạp " + chuTom(tom(q.luu)) + " vào ô " + (o + 1) + ".";
  }

  /* ---------- sổ lỗi: ghi lại để sửa, không kèm gì của người chơi ngoài cảnh đang mở ---------- */
  let guiN = 0;
  function ghiLoi(e, cho1) {
    try {
      const s = S(), x = { t: Date.now(), o: cho1 || "", loi: String((e && e.message) || e).slice(0, 200), vet: String((e && e.stack) || "").slice(0, 700), canh: s && s.canh ? s.canh.k : "bản đồ", r: s && s.L ? s.L.r : -1 };
      const a = ls.js("tk2_loi") || [];
      if (a[0] && a[0].loi === x.loi && x.t - a[0].t < 60000) return;
      a.unshift(x);
      a.length = Math.min(12, a.length);
      ls.ghi("tk2_loi", JSON.stringify(a));
      guiLoi();
    } catch (z) {}
  }
  async function guiLoi() {
    if (!db || guiN > 5) return;
    const a = ls.js("tk2_loi") || [], x = a.find((q) => !q.gui);
    if (!x) return;
    guiN++;
    try {
      await db.collection("loi").doc("l" + x.t).set({ t: x.t, o: x.o, loi: x.loi, vet: x.vet, canh: x.canh, r: x.r });
      x.gui = 1;
      ls.ghi("tk2_loi", JSON.stringify(a));
    } catch (e) {}
  }
  addEventListener("error", (e) => { if (e.error) ghiLoi(e.error, "chạy"); });
  addEventListener("unhandledrejection", (e) => { if (e.reason && e.reason.stack) ghiLoi(e.reason, "chờ"); });

  /* ---------- rời đi và quay lại ---------- */
  let lucAn = 0;
  const roi = () => { xa(); if (dayMot) dayLen(); lucAn = Date.now(); };
  addEventListener("pagehide", roi);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) return roi();
    /* cùng ô ấy vừa được chơi ở tab khác thì lấy bản mới, đừng ghi đè */
    const m = ls.js("tk2_m_" + o);
    if (m && luc && m.luc > luc + 500 && !ban) {
      const s = doc(o);
      if (hopLe(s)) { U.dat(s); luc = s.luc; U.ve(); U.nhac("Ô này vừa được chơi ở tab khác, đã lấy bản mới nhất."); }
    }
    if (db && !hoi && Date.now() - lucAn > 60000) dongBo(1).catch(() => {});
  });
  setInterval(() => { if (!document.hidden && cham && S() && S().L && Date.now() - lucTu > 9e5) luuMoc("tu", "", 1); }, 60000);

  /* ---------- giao diện ---------- */
  let dsHien = null;
  const napDs = () => Promise.all([dsMoc(o), mocMay.length || !db ? 0 : taiMocMay()]).then(([a]) => {
    const co = new Set(a.map((x) => x.id));
    dsHien = a.concat(mocMay.filter((x) => x.o === o && !co.has(x.id))).sort((p, q) => q.luc - p.luc);
    if (U.dangMo("kholuu")) U.veTo();
  });
  (window.TKMOD = window.TKMOD || []).push((V) => {
    const { esc, nho: nut1, kh } = V, D = window.TKD;
    V.TO.kholuu = () => {
      if (!dsHien) napDs();
      const tt = "Trên máy: " + (matCho ? "không lưu được" : ban ? "đang lưu" : cachDay(luc || (tomO(o) || {}).luc)) + ". " + (db ? "Tài khoản: " + (loiMay ? "chưa lên được, sẽ thử lại" : lucMay ? cachDay(lucMay) : "đang chờ") : "Tài khoản: chưa nối được, tạm lưu trên máy") + ".";
      const oL = [];
      for (let i = 0; i < SO_O; i++) {
        const m = tomO(i);
        oL.push(kh("<b>Ô " + (i + 1) + "</b>" + (m && m.ten ? " · " + esc(m.ten) : ""), esc(chuTom(m)) + (m && m.luc && m.kiep ? "<br>" + cachDay(m.luc) : ""), i === o ? '<i class="gt">Đang chơi</i>' : nut1("oLuu|" + i, m && m.kiep ? "Chơi" : "Mở")));
      }
      const moc = dsHien || [];
      const hang1 = (x) => kh(x.loai === "tay" ? "<b>" + esc(chuTom(x.m)) + "</b>" : esc(chuTom(x.m)), (x.ten ? esc(x.ten) : TEN[x.loai] || "Ngươi tự lưu") + ", " + cachDay(x.luc) + (x.may ? ", từ tài khoản" : ""), '<span class="hainut">' + nut1("mocVe|" + x.id, "Quay lại") + (x.loai === "tu" ? "" : nut1("mocXoa|" + x.id, "Xoá")) + "</span>");
      const tay = moc.filter((x) => x.loai === "tay"), tu = moc.filter((x) => x.loai !== "tay");
      return ["Kho lưu",
        '<p class="gt">' + tt + "</p>" +
        (hoi ? '<div class="viec mot">' + V.nut("moTo|haiban", "Hai bản lưu khác nhau", "Chọn một bản để đi tiếp", { cl: "lon" }) + "</div>" : "") +
        '<div class="viec">' + V.nut("mocMoi", "Lưu mốc ngay", "Muốn quay lại lúc nào cũng được", { tat: !S() || !S().L, cl: "lon" }) + V.nut("fileVe", "Tải file về", "Giữ một bản trong máy") + '<label class="nutfile">Nạp từ file<small>Chọn file đã tải</small><input type="file" id="tepLuu" accept=".json,.txt,application/json,text/plain"></label></div>' +
        (tay.length ? "<h3>Mốc của ngươi</h3><div class=\"ds\">" + tay.map(hang1).join("") + "</div>" : "") +
        (tu.length ? "<h3>Mốc tự động</h3><div class=\"ds\">" + tu.map(hang1).join("") + "</div>" : dsHien ? '<p class="gt">Game tự lưu mốc trước thiên kiếp, trước trận lớn và mỗi mười lăm phút.</p>' : "") +
        '<h3>Các ô</h3><div class="ds">' + oL.join("") + "</div>" +
        '<details class="them"><summary>Thêm việc</summary><div class="ds">' + kh("Tải mọi ô vào một file", "", nut1("fileHet", "Tải")) + kh("Mã bản lưu", "Chép sang máy khác, hoặc dán mã vào", nut1("moTo|maluu", "Mở")) + kh("Xoá ô đang chơi", "Mốc đã lưu vẫn còn", nut1("moTo|xoa", "Xoá")) + "</div></details>"];
    };
    V.TO.maluu = () => ["Mã bản lưu", '<p>Chép mã này, dán vào máy khác là chơi tiếp được.</p><div class="viec mot">' + V.nut("maChep", "Chép mã") + '</div><h3>Dán mã</h3><p class="gt">Bản đang chơi sẽ được cất thành một mốc trước khi thay.</p><textarea id="ma" aria-label="Mã bản lưu"></textarea>' + V.nut("maDung", "Dùng mã này", "", { cl: "nut" })];
    V.TO.nhieuban = () => ["Chọn bản để nạp", "<p>File này có " + cho.length + " bản. Chọn bản muốn đưa vào ô " + (o + 1) + ".</p><div class=\"ds\">" + cho.map((q, i) => { const m = tom(q.luu); return kh(esc(m.ten || "Chưa vào kiếp"), esc(chuTom(m)), nut1("choNap|" + i, "Nạp")); }).join("") + "</div>"];
    V.TO.haiban = () => {
      if (!hoi) return ["Hai bản lưu", "<p>Đã chọn xong.</p>"];
      const a = tomO(o), b = hoi.may || { luc: hoi.v.t };
      const h = (m, k, t) => '<div class="kh"><span><b>' + t + "</b><small>" + (m && m.kiep !== undefined ? esc((m.ten ? m.ten + ", " : "") + chuTom(m)) + "<br>" : "") + "Lưu " + cachDay(m && m.luc) + "</small></span>" + nut1("haiBan|" + k, "Dùng bản này", { cl: "nho do" }) + "</div>";
      return ["Hai bản lưu khác nhau", "<p>Ô này được chơi trên hai máy. Chọn một bản để đi tiếp, bản còn lại vẫn nằm trong Kho lưu.</p><div class=\"ds\">" + h(a, "nay", "Máy này") + h(b, "may", "Tài khoản") + "</div>"];
    };
    const sau = (p, giu) => Promise.resolve(p).then((t) => { if (t) V.nhac(t); dsHien = null; if (giu) V.veTo(); });
    V.HD.mocMoi = () => sau(luuMoc("tay", "").then((x) => (x ? "" : "Chưa có gì để lưu.")), 1);
    V.HD.mocVe = (...a) => { U.dong(); sau(quayLai(a.join("|"))); };
    V.HD.mocXoa = (...a) => { const id = a.join("|"); mocMay = mocMay.filter((x) => x.id !== id); sau(xoaMoc(id).then(() => "Đã xoá mốc."), 1); };
    V.HD.fileVe = () => sau(taiVe(false), 1);
    V.HD.fileHet = () => sau(taiVe(true), 1);
    V.HD.choNap = (i) => { U.dong(); sau(nhanCho(i)); };
    V.HD.haiBan = (k) => { U.dong(); sau(chonBan(k)); };
    V.HD.maChep = () => {
      const p = maNay();
      const tay = () => p.then((t) => { const x = document.querySelector("#ma"); if (x) { x.value = t; x.focus(); x.select(); } V.nhac("Mã nằm trong ô dưới, giữ tay để chép."); });
      try {
        if (window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) navigator.clipboard.write([new ClipboardItem({ "text/plain": p.then((t) => new Blob([t], { type: "text/plain" })) })]).then(() => V.nhac("Đã chép mã."), tay);
        else p.then((t) => navigator.clipboard.writeText(t)).then(() => V.nhac("Đã chép mã."), tay);
      } catch (e) { tay(); }
    };
    V.HD.maDung = () => { const x = document.querySelector("#ma").value; nhanChuoi(x).then((t) => { if (t && !/^Không/.test(t)) U.dong(); if (t) V.nhac(t); dsHien = null; }); };
    document.addEventListener("change", (e) => {
      if (e.target.id !== "tepLuu" || !e.target.files.length) return;
      const f = e.target.files[0];
      e.target.value = "";
      if (f.size > 2e7) return V.nhac("File này quá lớn, không phải bản lưu.");
      f.text().then(nhanChuoi).then((t) => { if (t && !/^Không/.test(t)) U.dong(); if (t) V.nhac(t); dsHien = null; });
    });
  });

  /* tự lưu mốc trước những lúc dễ mất mạng */
  const canhGiu = () => {
    const G = window.TKG;
    if (!G || G._moc) return;
    G._moc = 1;
    const dp = G.dotPha;
    G.dotPha = function () { const l = G.state().L; if (l && l.t >= 3 && l.xp >= 100) luuMoc("tu", "Trước lúc đột phá", 1); return dp.apply(this, arguments); };
    if (window.TKTL) { const m = window.TKTL.mo; window.TKTL.mo = function () { luuMoc("tu", "Trước trận lớn", 1); return m.apply(this, arguments); }; }
  };

  window.TKLT = {
    SO_O, hopLe, khoa, doc, xa, danhDau, tomO, chuTom, cachDay, luuMoc, dsMoc, quayLai, cuu, ghiLoi, taiVe, nhanChuoi, maNay,
    o: () => o,
    chon: (i) => { if (ban) xa(); if (dayMot) dayLen(); ban = 0; dayMot = ""; o = i; dsHien = null; ls.ghi("tk2_o", i); const m = ls.js("tk2_m_" + i); luc = m ? m.luc : 0; },
    noi: (x) => { U = x; canhGiu(); setTimeout(noiMay, 0); },
    /* các ô hay chơi nhất, cho màn ngoài */
    oNgoai: () => { const a = []; for (let i = 0; i < SO_O; i++) a.push([i, tomO(i)]); const c = a.filter((x) => x[0] === o || (x[1] && x[1].kiep)).sort((p, q) => (q[0] === o) - (p[0] === o) || (q[1].luc || 0) - (p[1].luc || 0)); const t = a.find((x) => !x[1] || !x[1].kiep); const r = c.slice(0, t ? 2 : 3); if (t && !r.includes(t)) r.push(t); for (const x of a) if (r.length < 3 && !r.includes(x)) r.push(x); return r.slice(0, 3).sort((p, q) => p[0] - q[0]); },
    _: () => ({ db: !!db, ban, luc, lucMay, loiMay, hoi, cham }),
  };
})();
