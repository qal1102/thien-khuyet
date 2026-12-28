/* Nhạc và tiếng. Năm khúc nhạc cổ phong viết riêng cho game, dựng từ tiếng đàn tranh, sáo, nhị (vĩ cầm luyến), cello, trống, chiêng thu thật (VSCO 2 CE và VCSL, giấy phép CC0).
   Khúc nào hợp cảnh nấy, chuyển mềm. Người chơi bỏ nhạc của mình vào được, nhạc ấy chỉ nằm trên máy này. */
(function () {
  const KHUC = {
    vandu: ["Vân Du", "Đi giữa núi", 84.3243],
    tinhda: ["Tĩnh Dạ", "Bế quan, sương đêm", 71.1111],
    kiemkhi: ["Kiếm Khí", "Giao chiến", 55.6522],
    lynhan: ["Ly Nhân", "Chia tay", 74.4828],
    cuutieu: ["Cửu Tiêu", "Thiên kiếp, đại trận, Tiên Giới", 80],
  };
  const TIENG = { tich: [0.1, 0.22], chem: [0.48, 0.9], lua: [1.54, 1.1], set: [2.8, 1.8], trung: [4.76, 0.5], nang: [5.42, 1.2], no: [6.78, 2.2], thang: [9.14, 2.4], len: [11.7, 3.4], hiem: [15.26, 2.4], xu: [17.82, 0.7], hong: [18.68, 3.2] };
  const TO = { nho: 0.35, vua: 0.7, lon: 1.15 };
  let c = null, ra = null, gN = null, gT = null, opt = { nhac: true, tieng: true, rung: true }, tat = false;
  let tieng = null, bo = {}, xin = {}, dang = null, muon = "vandu", hen = 0, henDoi = 0, dem = 0, vt = {}, khoa = null;

  function mo(o) {
    if (o) opt = o;
    try {
      if (!c) {
        const A = window.AudioContext || window.webkitAudioContext;
        if (!A) return;
        c = new A();
        ra = c.createDynamicsCompressor();
        ra.threshold.value = -8;
        ra.ratio.value = 4;
        ra.connect(c.destination);
        gN = c.createGain();
        gN.gain.value = TO[opt.to] || TO.vua;
        gN.connect(ra);
        gT = c.createGain();
        gT.gain.value = 0.8;
        gT.connect(ra);
        lay("tieng").then((b) => (tieng = b));
      }
      if (c.state !== "running" && !tat) c.resume();
    } catch (e) {
      return;
    }
    nhac();
  }
  function lay(t) {
    if (bo[t]) return Promise.resolve(bo[t]);
    if (!xin[t])
      xin[t] = fetch("nhac/" + t + ".mp3")
        .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject()))
        .then((a) => new Promise((ok, no) => c.decodeAudioData(a, ok, no)))
        .then((b) => {
          delete xin[t];
          if (t === "tieng") return b;
          bo[t] = b;
          /* mỗi khúc mở ra tốn vài chục MB, chỉ giữ khúc đang chơi và khúc vừa rồi */
          const k = Object.keys(bo);
          if (k.length > 2) delete bo[k.find((x) => x !== t && (!dang || x !== dang.t))];
          return b;
        })
        .catch(() => {
          delete xin[t];
          return null;
        });
    return xin[t];
  }

  /* một khúc: phát, tới hết vòng thì phát chồng bản mới lên đuôi bản cũ */
  function phat(t, b, tu) {
    const g = c.createGain(),
      P = KHUC[t][2],
      d = { t, g, s: [], hen: 0, bd: 0, vong: 0 };
    g.gain.setValueAtTime(0.0001, c.currentTime);
    g.gain.linearRampToValueAtTime(1, c.currentTime + (tu ? 1.6 : 0.8));
    g.connect(gN);
    const chay = (luc, off) => {
      const s = c.createBufferSource();
      s.buffer = b;
      s.connect(g);
      s.start(luc, off);
      d.s = d.s.slice(-1).concat(s);
      d.bd = luc - off;
      d.hen = setTimeout(() => {
        d.vong++;
        const kh = khoa || opt.khucTa ? null : KE[t];
        if (kh && d.vong >= 2 && muon === t) {
          /* nghe hai vòng rồi thì đổi khúc, tai đỡ mỏi */
          muon = kh;
          return nhac();
        }
        chay(Math.max(c.currentTime + 0.02, d.bd + P), 0);
      }, Math.max(0, (d.bd + P - c.currentTime - 0.25) * 1000));
    };
    chay(c.currentTime + 0.03, tu || 0);
    return d;
  }
  const KE = { vandu: "tinhda", tinhda: "vandu" };
  function dung(d, lau) {
    if (!d) return;
    clearTimeout(d.hen);
    vt[d.t] = [Math.max(0, (c.currentTime - d.bd) % KHUC[d.t][2]), Date.now()];
    try {
      d.g.gain.cancelScheduledValues(c.currentTime);
      d.g.gain.setValueAtTime(d.g.gain.value, c.currentTime);
      d.g.gain.linearRampToValueAtTime(0.0001, c.currentTime + lau);
    } catch (e) {}
    setTimeout(() => d.s.forEach((s) => { try { s.stop(); } catch (e) {} }), lau * 1000 + 150);
  }
  function nhac() {
    if (!c) return;
    if (!opt.nhac || tat) {
      dung(dang, 0.8);
      dang = null;
      ta(false);
      return;
    }
    const tran = !khoa && (muon === "kiemkhi" || muon === "cuutieu") && muonTu === "tran";
    if (opt.nhacTa && ds.length && !tran && !khoa) {
      dung(dang, 1.2);
      dang = null;
      return ta(true);
    }
    ta(false);
    const t = khoa || muon;
    if (dang && dang.t === t) return;
    const luot = ++dem;
    lay(t).then((b) => {
      if (!b || luot !== dem || !opt.nhac || tat || (dang && dang.t === t)) return;
      dung(dang, 1.4);
      const o = vt[t];
      dang = phat(t, b, o && Date.now() - o[1] < 24e4 && (t === "vandu" || t === "tinhda") ? o[0] : 0);
    });
  }

  /* cảnh đổi thì chờ một nhịp xem có đổi thật không rồi mới chuyển nhạc */
  let muonTu = "";
  function canh(S) {
    const k = S && S.canh && S.canh.k,
      L = S && S.L;
    let t, tu = "";
    if (!L) t = "tinhda";
    else if (L.vtc && k !== "tran") { t = "kiemkhi"; tu = "vt"; }
    else if (k === "tran") {
      const d = S.canh.T && S.canh.T.d;
      t = d && d.trum && (L.r >= 4 || (d.max || 0) > 1e5) ? "cuutieu" : "kiemkhi";
      tu = "tran";
    } else if (k === "kiep") { t = "cuutieu"; tu = "tran"; }
    else if (k === "het" || (S.canh && S.canh.bg === "muagat")) t = "lynhan";
    else if (L.tg === 2) t = L.luot % 24 < 12 ? "cuutieu" : "tinhda";
    else if (S.canh && S.canh.bg === "tamphu") t = "tinhda";
    else t = muonTu || !["vandu", "tinhda"].includes(muon) ? "vandu" : muon;
    if (t === muon && tu === muonTu) return;
    clearTimeout(henDoi);
    henDoi = setTimeout(() => {
      muon = t;
      muonTu = tu;
      if (c) nhac();
    }, tu ? 250 : 900);
  }

  /* ---------- nhạc của người chơi, cất trong trình duyệt ---------- */
  let ds = [], db = null, el = null, elG = null, iTa = 0, urlTa = "", lech = false;
  const moDb = () =>
    new Promise((ok) => {
      if (db || lech) return ok(db);
      try {
        const r = indexedDB.open("thienkhuyet-nhac", 1);
        r.onupgradeneeded = () => r.result.createObjectStore("bai", { keyPath: "id" });
        r.onsuccess = () => ok((db = r.result));
        r.onerror = () => { lech = true; ok(null); };
      } catch (e) {
        lech = true;
        ok(null);
      }
    });
  const lamDb = async (kieu, fn) => {
    const d = await moDb();
    if (!d) return null;
    return new Promise((ok) => {
      try {
        const t = d.transaction("bai", kieu), r = fn(t.objectStore("bai"));
        t.oncomplete = () => ok(r && r.result !== undefined ? r.result : true);
        t.onerror = t.onabort = () => ok(null);
      } catch (e) {
        ok(null);
      }
    });
  };
  lamDb("readonly", (s) => s.getAll()).then((a) => {
    if (Array.isArray(a)) ds = a.concat(ds);
    if (c) nhac();
  });
  async function them(tep) {
    let n = 0, giu = true;
    for (const f of [...tep]) {
      if (!/^audio\//.test(f.type) && !/\.(mp3|m4a|aac|ogg|opus|wav|flac)$/i.test(f.name)) continue;
      const o = { id: Date.now() + "-" + n, ten: f.name.replace(/\.[^.]+$/, "").slice(0, 60), tep: f };
      ds.push(o);
      n++;
      if (!(await lamDb("readwrite", (s) => s.put(o)))) giu = false;
    }
    if (n) {
      opt.nhacTa = true;
      opt.nhac = true;
      mo(opt);
    }
    return n ? (giu ? "Đã thêm " + n + " bài." : "Đã thêm " + n + " bài, nhưng máy không cho cất, lần sau mở lại phải chọn lại.") : "Không đọc được tệp nhạc nào.";
  }
  function xoa(id) {
    const i = ds.findIndex((x) => x.id === id);
    if (i < 0) return;
    ds.splice(i, 1);
    lamDb("readwrite", (s) => s.delete(id));
    if (i === iTa || !ds.length) { ngatTa(); }
    else if (i < iTa) iTa--;
    nhac();
  }
  function ngatTa() {
    if (el) { el.pause(); el.removeAttribute("src"); }
    if (urlTa) URL.revokeObjectURL(urlTa);
    urlTa = "";
  }
  let henTa = 0, dangTa = false, hongTa = 0;
  function ta(bat) {
    if (!bat) {
      if (dangTa) {
        dangTa = false;
        elG.gain.linearRampToValueAtTime(0.0001, c.currentTime + 0.9);
        henTa = setTimeout(() => el && el.pause(), 950);
      }
      return;
    }
    if (!el) {
      el = new Audio();
      el.preload = "auto";
      elG = c.createGain();
      elG.gain.value = 0.0001;
      elG.connect(gN);
      try { c.createMediaElementSource(el).connect(elG); } catch (e) {}
      el.addEventListener("ended", () => baiTa(iTa + 1));
      el.addEventListener("error", () => { if (urlTa && ++hongTa < ds.length + 1) baiTa(iTa + 1); });
      el.addEventListener("playing", () => { hongTa = 0; });
    }
    if (dangTa && urlTa) return;
    dangTa = true;
    clearTimeout(henTa);
    elG.gain.cancelScheduledValues(c.currentTime);
    elG.gain.linearRampToValueAtTime(0.9, c.currentTime + 1.2);
    if (urlTa) el.play().catch(() => { dangTa = false; });
    else baiTa(iTa);
  }
  function baiTa(i) {
    if (!ds.length) return;
    iTa = ((i % ds.length) + ds.length) % ds.length;
    ngatTa();
    urlTa = URL.createObjectURL(ds[iTa].tep);
    el.src = urlTa;
    if (dangTa) el.play().catch(() => { dangTa = false; });
  }

  function keu(k) {
    if (!c || !opt.tieng || tat || !tieng || !TIENG[k]) return;
    try {
      const [a, d] = TIENG[k], s = c.createBufferSource(), g = c.createGain();
      s.buffer = tieng;
      if (["tich", "chem", "trung", "nang", "xu"].includes(k)) s.playbackRate.value = 0.94 + Math.random() * 0.12;
      s.connect(g);
      g.connect(gT);
      s.start(0, a, d + 0.05);
    } catch (e) {}
  }
  window.TKN = {
    mo, keu, canh, KHUC,
    dat: (o) => { opt = o; if (c) { gN.gain.setTargetAtTime(TO[opt.to] || TO.vua, c.currentTime, 0.2); nhac(); } },
    rung: (x) => { if (opt.rung && navigator.vibrate) try { navigator.vibrate(x); } catch (e) {} },
    nghi: (x) => { tat = x; if (!c) return; try { if (x) { if (el) el.pause(); c.suspend(); } else { c.resume(); if (dangTa && el && urlTa) el.play().catch(() => {}); nhac(); } } catch (e) {} },
    nghe: (t) => { khoa = khoa === t ? null : t; nhac(); },
    dangNghe: () => (khoa ? khoa : dangTa && ds[iTa] ? "ta:" + ds[iTa].id : dang ? dang.t : ""),
    khoa: () => khoa,
    them, xoa, ds: () => ds, bai: (id) => { const i = ds.findIndex((x) => x.id === id); if (i < 0) return; khoa = null; opt.nhacTa = true; opt.nhac = true; dangTa = false; ngatTa(); iTa = i; nhac(); },
    _: () => ({ c, dang: dang && dang.t, muon, dangTa, tieng: !!tieng, bo: Object.keys(bo) }),
  };

  /* ---------- tấm Nhạc ---------- */
  (window.TKMOD = window.TKMOD || []).push((U) => {
    const S = () => window.TKG.state(), esc = U.esc, nho = U.nho;
    U.TO.nhac = () => {
      const o = S().opt, dg = window.TKN.dangNghe();
      return [
        "Nhạc",
        '<div class="ds">' + U.kh("Nhạc nền", "", nho("opt|nhac", o.nhac ? "Đang bật" : "Đang tắt", { cl: "nho" + (o.nhac ? " do" : "") })) + "</div>" +
          U.chips([["nho", "Nhỏ"], ["vua", "Vừa"], ["lon", "Lớn"]].map((x) => U.chip("nhacTo|" + x[0], x[1], (o.to || "vua") === x[0])).join("")) +
          '<h3>Nhạc của ngươi</h3><p>Chọn bài có sẵn trong máy. Bài hát chỉ nằm trên máy này, không gửi đi đâu.</p><label class="nut tepnhac">Chọn bài từ máy<input type="file" id="tepNhac" accept="audio/*,.mp3,.m4a,.flac,.ogg,.wav" multiple></label>' +
          (ds.length ? '<div class="ds">' + U.kh("Dùng nhạc của ngươi", "Lúc giao chiến và độ kiếp vẫn là nhạc của game", nho("opt|nhacTa", o.nhacTa ? "Đang bật" : "Đang tắt", { cl: "nho" + (o.nhacTa ? " do" : "") })) + ds.map((b) => U.kh(esc(b.ten), dg === "ta:" + b.id ? "Đang phát" : "", '<span class="hainut">' + nho("nhacBai|" + b.id, "Phát") + nho("nhacXoa|" + b.id, "Bỏ") + "</span>")).join("") + "</div>" : "") +
          "<h3>Nhạc của game</h3><div class=\"ds\">" + Object.keys(KHUC).map((k) => U.kh(KHUC[k][0], KHUC[k][1] + (dg === k ? ", đang phát" : ""), nho("nhacNghe|" + k, window.TKN.khoa() === k ? "Thôi giữ" : "Nghe mãi", { cl: "nho" + (window.TKN.khoa() === k ? " do" : "") }))).join("") + "</div>" +
          '<p class="gt">Để tự nhiên thì khúc nhạc đổi theo cảnh. Tiếng đàn lấy từ bộ mẫu VSCO 2 Community Edition và VCSL (CC0).</p>',
      ];
    };
    U.HD.nhacTo = U.tren((k) => { S().opt.to = k; window.TKN.dat(S().opt); });
    U.HD.nhacNghe = U.tren((k) => { S().opt.nhac = true; window.TKN.dat(S().opt); window.TKN.nghe(k); });
    U.HD.nhacXoa = U.tren((k) => { window.TKN.xoa(k); });
    U.HD.nhacBai = U.tren((k) => { window.TKN.bai(k); });
    document.addEventListener("change", (e) => {
      if (e.target.id !== "tepNhac" || !e.target.files.length) return;
      window.TKN.mo(S().opt);
      window.TKN.them(e.target.files).then((t) => { U.nhac(t); U.veTo(); });
    });
  });
})();
