/* Thiên Khuyết: bộ điều phối chuyện. Mười mấy gói cùng gieo chuyện, ở đây chọn cái nào đáng bật lên lúc này, cái nào để chờ, cái nào chỉ cần ghi sổ.
   Gói khác cứ push vào S.hang như cũ. Chuyện quan trọng phải hiện ngay thì thêm lon:1; chuyện nên ưu tiên thì thêm uu:số. */
(function (root) {
  const G = root.TKG || require("./engine.js"),
    W = root.TKW || require("./gioi.js");
  const H = {},
    Q0 = root.TKNQ || {};
  const S = () => G.state(),
    L = () => S().L;
  const so = (l) => (l.nhip = l.nhip || { da: {}, cho: [], so: [], lc: -9, gan: [], quen: {} });
  const N = () => so(L());
  H.N = N;
  const CHO = 5, /* nhiều nhất bấy nhiêu chuyện nằm chờ */
    HAN = 16; /* chờ quá số lượt này thì chuyện tự trôi */
  /* mạch đời đang có việc chờ thì chuyện vặt thưa ra */
  const gian = () => (L().r <= 1 ? 2 : 3) + (root.TKMD && root.TKMD.ban() ? 2 : 0);
  /* đếm theo việc người chơi làm: bế quan một lần có thể trôi tám lượt, vẫn chỉ là một việc */
  const viec = (fn) => fn && function () { const l = L(); if (l && l.tgs) { const n = N(); n.hd = (n.hd || 0) + 1; } return fn.apply(this, arguments); };
  W.beQuan = viec(W.beQuan); W.di = viec(W.di);
  const nghi = () => { const n = N(), o = S().opt.gay; return (n.hd || 0) - (n.hdc === undefined ? -9 : n.hdc) >= (L().r <= 1 ? 2 : 3) + (o === "it" || o === "khong" ? 2 : 0) + (root.TKMD && root.TKMD.ban() ? 1 : 0); };
  H.nghi = nghi;
  const mau = (t) =>
    String(t || "")
      .replace(/[A-ZĐÂÊÔƠƯ][a-zà-ỹ]+( [A-ZĐÂÊÔƠƯ][a-zà-ỹ]+)+/g, "#")
      .replace(/[\d.,]+/g, "0")
      .slice(0, 46);
  H.mau = mau;

  /* ---------- sổ tin ---------- */
  const ghi = (txt, ch) => {
    const n = N();
    n.so.unshift([Math.floor(L().tuoi), String(txt || "").slice(0, 240), (ch || []).slice(0, 4).map((x) => [x[0], x[1] ? 1 : 0]), G.namTg()]);
    n.so.length = Math.min(30, n.so.length);
    n.moi = (n.moi || 0) + 1;
  };
  H.ghi = ghi;

  /* ---------- đánh dấu chuyện tự phát: chỉ những gì nảy ra khi năm tháng trôi ---------- */
  let sau = 0;
  const danhDau = (fn) =>
    function () {
      const st = S(),
        n0 = st.hang.length;
      sau++;
      let r;
      try {
        r = fn.apply(this, arguments);
      } finally {
        sau--;
      }
      if (!sau) for (let i = Math.min(n0, st.hang.length); i < st.hang.length; i++) danh(st.hang[i]);
      return r;
    };
  const danh = (c) => {
    if (c && !c._x && !c.tg && (c.k === "chon" || c.k === "kq") && !(c.lua && c.lua[0] && c.lua[0][2] === "tgLam")) c.tn = 1;
  };
  H.danh = danh;
  W.motNam = danhDau(W.motNam);

  /* ---------- cách thoái lui an toàn của một chuyện ---------- */
  const LUI = /^("?không|thôi|để |từ chối|bỏ qua|bỏ đi|lắc|nhường|đi qua|đi tiếp|quay|đứng ngoài|mặc kệ|kệ|ngồi một mình|đóng cửa|chưa|rút|giữ im|nhịn|ghi nhớ|về|tha|chỉ làm khách|chỉ xem|ra ngoài|chuyện tụi nhỏ)/i,
    NANG = /phải đánh|cơ hội|có thể phải|đánh nhau|mất \d|mất trắng|tốn/i;
  const luiVe = (c) => {
    const a = (c.lua || []).filter((x) => !x[4]).reverse();
    return a.find((x) => LUI.test(x[0]) && !NANG.test(x[1] || ""));
  };
  function tuXu(c) {
    const x = luiVe(c);
    if (!x || typeof G[x[2]] !== "function") return false;
    const st = S(),
      giu = st.canh;
    let r = null;
    st.canh = null;
    try {
      r = G[x[2]](...(x[3] || []));
    } catch (e) {
      if (typeof process !== "undefined" && process.env && process.env.TMLOI) throw e;
    }
    const sinh = st.canh;
    st.canh = giu;
    if (sinh && sinh !== r && sinh !== giu && sinh.k !== "kq") st.hang.push(sinh);
    ghi(cauDau(c.txt) + " Ngươi " + x[0].replace(/^"|"$/g, "").replace(/^./, (y) => y.toLowerCase()) + ".", (r && r.ch) || []);
    return true;
  }
  const cauDau = (t) => {
    const s = String(t || ""),
      i = s.search(/[.!?…]["”]?\s/);
    return i > 20 ? s.slice(0, i + 1) : s.slice(0, 160);
  };

  /* ---------- chọn chuyện ---------- */
  const diem = (o) => {
    const n = N(),
      l = L(),
      d = n.da[o.sig];
    let x = (o.c.uu || 0) + (d ? -12 * d[0] : 34) + (l.luot - o.luot) * 2;
    const t = JSON.stringify([o.c.ai || "", o.c.lua]);
    if (n.gan.some((id) => t.includes('"' + id + '"') || t.includes(":" + id + '"'))) x += 26;
    return x;
  };
  function nhan(c) {
    if (!c.uu && c.lua && c.lua[0] && c.lua[0][2] === "v19Chon") c.uu = 30; /* túc địch: chuyện cả đời, không để trôi */
    const n = N(),
      l = L(),
      sig = mau(c.txt),
      d = n.da[sig];
    if (!c.uu && d && (l.luot - d[1] < 40 || d[0] >= 4) && tuXu(c)) return;
    if (n.cho.some((o) => o.sig === sig)) { tuXu(c); return; }
    /* chuyện vừa kể xong hoặc đã kể bốn lần trong đời thì thôi, kể cả khi nó không có đường lui */
    if (d && (d[0] >= 4 || l.luot - d[1] < 40 || (n.hd || 0) - (d[2] || 0) < 14) && !/^v19Chon$/.test((c.lua && c.lua[0] && c.lua[0][2]) || "")) return;
    n.cho.push({ c, sig, luot: l.luot, hd: n.hd || 0 });
    while (n.cho.length > CHO) {
      const o = n.cho.filter((x) => luiVe(x.c) || !x.c.uu).sort((a, b) => diem(a) - diem(b))[0];
      if (!o) break;
      n.cho = n.cho.filter((x) => x !== o);
      /* tràn thì cho trôi: có đường lui thì tự lui, không thì coi như chưa từng xảy ra */
      if (!tuXu(o.c) && o.c.giu && !troi(o)) break;
    }
  }
  /* chuyện không có đường lui thì vẫn phải bày ra, đừng nuốt */
  const troi = (o) => {
    o.c._x = 1;
    const n = N(), d = n.da[o.sig] || [0, 0];
    n.da[o.sig] = [d[0] + 1, L().luot, n.hd || 0];
    S().hang.push(o.c);
    return true;
  };
  const dung = (o) => {
    const n = N(),
      l = L(),
      d = n.da[o.sig] || [0, 0];
    n.da[o.sig] = [d[0] + 1, l.luot, n.hd || 0];
    const k = Object.keys(n.da);
    if (k.length > 160) k.sort((a, b) => n.da[a][1] - n.da[b][1]).slice(0, 40).forEach((x) => delete n.da[x]);
    n.lc = l.luot;
    n.hdc = n.hd || 0;
    o.c._x = 1;
    return o.c;
  };
  let trong = 0;
  function sapXep() {
    const st = S(),
      l = st.L;
    if (!l || l.lyDo || trong || !l.tgs) return;
    trong = 1;
    try {
      const n = N(),
        cu = st.hang.splice(0);
      for (const c of cu) {
        if (!c || c._x || !c.tn) {
          st.hang.push(c);
          continue;
        }
        if (c.k === "kq") {
          if (c.lon || (c.ch || []).some((x) => x && x[2] >= 4)) {
            c._x = 1;
            st.hang.push(c);
          } else ghi(c.txt, c.ch);
        } else if (c.lon) {
          c._x = 1;
          st.hang.push(c);
        } else nhan(c);
      }
      n.cho = n.cho.filter((o) => {
        if (l.luot - o.luot < HAN || (n.hd || 0) - (o.hd || 0) < 9 || o.c.uu) return true;
        if (!tuXu(o.c) && o.c.giu) troi(o);
        return false;
      });
      /* cảnh giới cao một lượt trôi mấy chục năm, vẫn chỉ một chuyện mỗi vài lượt */
      if (n.cho.length && !(l.nm && !l.nm.xong && l.tuoi - l.nm.tuoi < 3) && l.luot - n.lc >= gian() && nghi() && !st.hang.some((c) => c && c.k === "chon")) {
        const o = n.cho.slice().sort((a, b) => diem(b) - diem(a))[0];
        n.cho = n.cho.filter((x) => x !== o);
        st.hang.push(dung(o));
      }
    } finally {
      trong = 0;
    }
  }
  H.sapXep = sapXep;
  const tiep0 = G.tiep;
  G.tiep = function () {
    sapXep();
    return tiep0.apply(this, arguments);
  };
  const troi0 = W.troi;
  let td = 0;
  W.troi = function () {
    td++;
    let r;
    try {
      r = troi0.apply(this, arguments);
    } finally {
      td--;
    }
    if (!td && !sau) sapXep();
    return r;
  };
  /* tự mở một chuyện đang chờ */
  G.nhipMo = (i) => {
    const n = N(),
      o = n.cho[+i];
    if (!o) return null;
    n.cho.splice(+i, 1);
    S().canh = dung(o);
    return S().canh;
  };

  /* ---------- nhớ người và việc vừa đụng tới, để chuyện sau nối vào ---------- */
  const lam0 = G.tgLam;
  if (lam0)
    G.tgLam = function (id, ...a) {
      const l = L();
      if (l) {
        const n = N();
        n.quen[id] = (n.quen[id] || 0) + 1;
        n.hd = (n.hd || 0) + 1;
        a.forEach((x) => {
          if (typeof x === "string" && /^(p\d+|q_|d\d|c\d)/.test(x)) n.gan = [x].concat(n.gan.filter((y) => y !== x)).slice(0, 6);
        });
      }
      return lam0.call(this, id, ...a);
    };

  /* ---------- giao diện: sổ việc có chuyện chờ, bảng người và bảng nơi chỉ hiện bốn việc hợp lúc nhất ---------- */
  const NOI = [
    [/Vào sơn môn|Phái của ngươi/, 80], [/Bước vào|Đi sâu hơn|Phòng trong cùng|Xông vào|Đột kích|Đi vào chỗ/, 86], [/Lục soát|Gõ cửa/, 82], [/Xin nhập môn/, 76], [/Đào quặng|Hái dược|Ngâm mình/, 72],
    [/Bảng treo thưởng/, 60], [/Nghe giảng|Ngồi nghe/, 56], [/Ngồi trà lâu|bàn rượu|khách lạ/, 50], [/Phường thị/, 52], [/Chào hỏi/, 49], [/Bái phỏng/, 51], [/Hỏi chuyện lão|Xin một quẻ/, 53], [/Lên lôi đài|Thách đấu/, 44], [/Vô Tận Tháp/, 40], [/Hàng hoá/, 36], [/Truyền tống/, 32], [/lẻn/, 14], [/Đánh chiếm|Hạ thú canh/, 24],
  ];
  const NGUOI = [
    [/Nhìn kỹ/, 99], [/Tìm tới/, 95], [/Kết đạo lữ/, 94], [/Bái làm thầy/, 88], [/Xin chỉ điểm/, 90], [/Song tu/, 82], [/Kết nghĩa/, 80], [/Lật mặt/, 98], [/Xin học một ngón/, 72], [/Muốn có con/, 62], [/Rủ đi cùng/, 66], [/Thu làm đồ đệ/, 60], [/Hỏi chuyện đời/, 58], [/Bày cục/, 46], [/Trò chuyện/, 54], [/Hỏi chuyện thiên hạ/, 45], [/Rủ đi săn/, 42], [/Tỉ thí/, 40], [/đánh.*cờ|ván cờ/i, 38], [/Tặng/, 34], [/Chia tay/, 20], [/Cướp/, 6],
  ];
  const chamNut = (h, bang) => {
    const t = h.replace(/<[^>]+>/g, " "),
      l = L();
    if (/ disabled/.test(h)) return -50;
    if (/class="[^"]*lon/.test(h)) return 500;
    let d = 30;
    for (const [re, v] of bang)
      if (re.test(t)) {
        d = v;
        break;
      }
    if (/Nghỉ lại|Thuê phòng/.test(t)) d = l.mau < 0.65 || l.thuong ? 97 : 22;
    if (/Động phủ của ngươi/.test(t)) d = 64;
    if (/Dựng động phủ|Dọn vào ở/.test(t)) d = l.nha ? 5 : 74;
    if (/Đất của ngươi/.test(t)) d = 1;
    if (H.canMach && H.canMach() && /Hạ thú canh|Đánh chiếm|mượn linh mạch|Mượn linh mạch/.test(t)) d += 60;
    if (/Bày cục/.test(t) && /class="[^"]*nong/.test(h)) d = 90;
    return d;
  };
  let moThem = false;
  if (typeof document !== "undefined")
    document.addEventListener("toggle", (e) => { if (e.target.classList && e.target.classList.contains("them")) moThem = e.target.open; }, true);
  H.gon = (html, bang, giu) =>
    /* gói khác đã gập sẵn thì mở ra xếp lại một lượt, để chỉ có một chỗ gập */
    String(html).replace(/<\/div><details class="them"[^>]*><summary>[\s\S]*?<\/summary><div class="viec">([\s\S]*?)<\/div><\/details>/g, "$1</div>").replace(/<div class="viec">((?:<button[\s\S]*?<\/button>)+)<\/div>/g, (m, tr) => {
      const a = tr.match(/<button[\s\S]*?<\/button>/g);
      if (a.length <= giu + 2) return m;
      const x = a.map((h, i) => [h, chamNut(h, bang), i]).sort((p, q) => q[1] - p[1] || p[2] - q[2]);
      const lon = x.filter((y) => y[1] >= 500),
        th = x.filter((y) => y[1] < 500);
      const tren = lon.concat(th.slice(0, giu)),
        duoi = th.slice(giu).sort((p, q) => p[2] - q[2]);
      return '<div class="viec">' + tren.map((y) => y[0]).join("") + '</div><details class="them"' + (moThem ? " open" : "") + '><summary>Thêm việc <small>' + duoi.length + '</small></summary><div class="viec">' + duoi.map((y) => y[0]).join("") + "</div></details>";
    });
  (root.TKMOD = root.TKMOD || []).push((U) => {
    const esc = U.esc,
      boc = (k, bang) => {
        const g = U.TO[k];
        if (!g) return;
        U.TO[k] = function () {
          const r = g.apply(this, arguments);
          if (Array.isArray(r) && !(W.T() && W.T().bc)) r[1] = H.gon(r[1], bang, 4);
          return r;
        };
      };
    H.bocUi = () => {
      boc("diem", NOI);
      boc("ng", NGUOI);
      boc("nv", NGUOI);
    };
    /* tin tức xếp theo từng năm tuổi, chuyện trùng thì gộp lại */
    const tinTuc = (so, U) => {
      const ra = [];
      so.slice(0, 20).forEach((x) => {
        const k = x[3] || -x[0], c = ra.find((y) => y.t === k && y.x === x[1]);
        if (c) {
          c.n++;
          return;
        }
        ra.push({ t: k, x: x[1], ch: x[2] || [], n: 1 });
      });
      let t = null, h = "";
      ra.slice(0, 14).forEach((x) => {
        if (x.t !== t) h += (t === null ? "" : "</div>") + '<h3>Tin tức ' + ((t = x.t) > 0 ? "năm " + U.so(t) : "năm " + U.so(-t) + " tuổi") + '</h3><div class="tins">';
        h += "<p>" + esc(x.x) + (x.n > 1 ? " <small>" + x.n + " lần</small>" : "") + (x.ch.length ? "<span>" + x.ch.map((y) => '<i class="' + (y[1] ? "duoc" : "mat") + '">' + esc(y[0]) + "</i>").join("") + "</span>" : "") + "</p>";
      });
      return h + "</div>";
    };
    const sv = U.TO.soviec;
    U.TO.soviec = function () {
      const r = sv ? sv.apply(this, arguments) : ["Sổ việc", ""],
        n = N();
      n.moi = 0;
      let h = "";
      if (n.cho.length)
        h +=
          "<h3>Chuyện đang chờ ngươi</h3><div class=\"ds\">" +
          n.cho.map((o, i) => U.kh(esc(cauDau(o.c.txt)), o.c.uu ? "Chuyện gấp" : "Còn chừng " + Math.max(1, HAN - (L().luot - o.luot)) + " lượt nữa thì trôi qua", U.nho("nhipMo|" + i, "Xem"))).join("") +
          "</div>";
      let c = "";
      if (n.so.length)
        c = tinTuc(n.so, U);
      r[0] = "Sổ việc";
      r[1] = h + (n.cho.length && r[1] ? "<h3>Việc đã nhận</h3>" : "") + r[1] + c;
      return r;
    };
    U.HD.nhipMo = U.lam((i) => G.nhipMo(i));
    setTimeout(() => H.bocUi(), 0);
  });
  const dm0 = Q0.dongMuc;
  if (dm0)
    Q0.dongMuc = function (esc) {
      const h = dm0.apply(this, arguments);
      try {
        const n = N(),
          b = (to, nh, tx, ng) => `<button class="hmuc${ng ? " nong" : ""}" data-a="moTo|${to}"><small>${esc(nh)}</small>${esc(tx)}</button>`;
        const m = root.TKLG && root.TKLG.muc();
        if (m) return b(m[2], m[0], m[1], 1);
        if (/ nong"/.test(h)) return h;
        const c = root.TKCU && root.TKCU.cuc();
        if (c && c.b >= 1 && c.co.length >= 2) return b("nghivan", root.TKCU.ten(), "Đã có " + c.co.length + " dấu hiệu, xem ai khớp", 1);
        if (n.cho.length >= 3) return b("soviec", "Sổ việc", n.cho.length + " chuyện đang chờ ngươi");
      } catch (e) {}
      return h;
    };
  root.TKNP = H;
  if (typeof module !== "undefined") module.exports = H;
})(typeof window !== "undefined" ? window : globalThis);
