/* Thiên Khuyết: chỉ người có chuyện mới có hình; sinh con không tốn thời gian tu luyện; nút làm một lần; thêm vài cách tương tác. */
(function (root) {
  const G = root.TKG || require("./engine.js"),
    W = root.TKW || require("./gioi.js");
  const Q = root.TKNQ || require("./nhanqua.js");
  const H = {};
  const S = () => G.state(),
    L = () => S().L,
    T = () => W.T && W.T(),
    rnd = () => G.rnd(),
    ri = G.ri,
    pick = G.pick,
    may = (p) => rnd() * 100 < p,
    kep = (x, a, b) => Math.max(a, Math.min(b, x)),
    so = G.so,
    gia = () => G.giaTri(),
    kq = (...a) => G.kq(...a),
    f = W.f;
  const ta = (p) => (p.gt === "f" ? "nàng" : "hắn");
  const Ta = (p) => (p.gt === "f" ? "Nàng" : "Hắn");

  /* ---------- ai có hình ---------- */
  /* người trong truyện, người nhà, người đã gắn bó với ngươi, đệ tử Hợp Hoan, kẻ thù truyền kiếp, người đứng đầu một phe */
  const coHinh = (W.coHinh = (p) => {
    if (!p) return false;
    if (p.q) return true;
    const l = L();
    if (!l) return true;
    if ((l.lu || []).includes(p.id) || p.nghia || l.su2 === p.id || l.ban === p.id || p.hh || p.chu || p.hinh) return true;
    if (l.v4 && l.v4.kt && (l.v4.kt.id === p.id || l.v4.kt.ng === p.id)) return true;
    return Math.abs(W.qh(p)) >= 70 || chuAnh(p);
  });
  /* mỗi gương mặt chỉ một người đang sống được mang: ai gắn bó hơn thì giữ, người sau chỉ có triện tên */
  let khoAnh = null, khoaAnh = "";
  const chuAnh = (p) => {
    const t = W.T();
    if (!t || !p.anh || p.chet) return false;
    const k = (t.hat || 0) + "|" + t.g + "|" + Math.floor(t.thang) + "|" + t.ng.length;
    if (k !== khoaAnh) {
      khoaAnh = k;
      khoAnh = {};
      const l = L(), nang = (x) => ((l.lu || []).includes(x.id) || x.nghia || l.su2 === x.id || l.ban === x.id ? 1e4 : 0) + (x.hinh || x.chu || x.hh ? 1e3 : 0) + Math.abs(W.qh(x)) * 5 - +String(x.id).replace(/\D/g, "") * 1e-4;
      t.ng.forEach((x) => { if (x.q || x.chet || !x.anh) return; const c = khoAnh[x.anh]; if (!c || nang(x) > c[1]) khoAnh[x.anh] = [x.id, nang(x)]; });
    }
    return !!khoAnh[p.anh] && khoAnh[p.anh][0] === p.id;
  };
  const MOI = /^(l[mf]|p[fm]|hh[fm]|cp[fm])\d/;
  /* vai chung chung (lính lác, sơn tặc, ma tu...): mỗi vai một mặt chung lấy từ kho, không mượn mặt nhân vật có tên */
  const VAI = [
    ["truonglao", /trưởng lão|chưởng môn|tông chủ|lão tổ/i, "gia"],
    ["laonhan", /lão |ông lão|bà lão|giữ mộ|thủ mộ/i, "gia"],
    ["matu", /ma tu|ma giáo|huyết|tà tu|ma đầu|giáo đồ/i, "tt"],
    ["sontac", /cướp|tặc|thổ phỉ|lục lâm|cường đạo|thuỷ khấu|đầu trọc/i, "trung"],
    ["bokhoai", /bộ khoái|thần bộ|nha dịch|quan sai|truy nã/i, "tt"],
    ["hove", /hộ vệ|hộ viện|lính|gác|thị vệ|vệ binh|trấn thủ|tướng/i, "tt"],
    ["satthu", /sát thủ|thích khách|ám vệ/i, "tt"],
    ["thuongnhan", /thương|đòi nợ|chủ quán|chưởng quầy|buôn/i, "trung"],
    ["detu", /đệ tử|chân truyền|nội môn|ngoại môn/i, "thieu"],
  ];
  const VAIK = { tuongquan: "hove", coma: "matu", thuongnhan: "thuongnhan", caibang: "sontac", dosi: "sontac", n_hk: "truonglao", nguoigiumo: "laonhan", kiemgia: "truonglao", hoathuong: "laonhan", ngugia: "laonhan", duocsu: "laonhan", kiemtre: "detu", quytoc: "detu", satthu: "satthu" };
  const NU = /nữ|nàng|bà |cô |muội|tỷ|phu nhân|thánh nữ/i;
  const vaiAnh = {};
  W.anhVai = (ten, k) => {
    const K = root.TKKM;
    if (!K || !K.chon) return "";
    ten = String(ten || "");
    let v = (VAI.find((x) => x[1].test(ten)) || [])[0] || VAIK[k] || (/^mc_f|^nv_|congchua|kiemnu|sosach/.test(k || "") ? "detu" : "hove");
    const gt = NU.test(ten) || /^mc_f|^nv_|congchua|kiemnu|sosach|hoyeu/.test(k || "") ? "f" : "m",
      ma = v + gt;
    if (vaiAnh[ma] === undefined) {
      const bac = (VAI.find((x) => x[0] === v) || [0, 0, "tt"])[2];
      vaiAnh[ma] = K.chon({ gt, bac, h: "vai:" + ma, tranh: Object.values(vaiAnh) }) || "";
    }
    return vaiAnh[ma];
  };
  const giuVai = () => Object.values(vaiAnh).filter(Boolean);
  /* người có hình thì không ai trùng mặt ai */
  function khongTrung(chi) {
    const K = root.TKKM,
      t = T();
    if (!K || !K.chon || !root.TKI || !t) return;
    const ds = t.ng.filter((p) => !p.chet && !p.q && coHinh(p));
    const dung = new Map();
    giuVai().forEach((k) => dung.set(k, 9));
    for (const p of ds) if (p !== chi) dung.set(p.anh, (dung.get(p.anh) || 0) + 1);
    for (const p of chi ? [chi] : ds) {
      if (!MOI.test(p.anh || "")) continue;
      if ((dung.get(p.anh) || 0) > (chi ? 0 : 1)) {
        const f0 = p.phe && t.phe.find((q) => q.id === p.phe);
        const a = K.chon({ gt: p.gt === "f" ? "f" : "m", bac: K.bac(p.tu || 25), phe: p.hh || (f0 && /Hợp Hoan/.test(f0.ten)) ? "hophoan" : null, tranh: [...dung.keys()], h: p.id + "u" });
        if (a && !dung.has(a)) {
          if (!chi) dung.set(p.anh, dung.get(p.anh) - 1);
          p.anh = a;
          dung.set(a, 1);
        }
      }
    }
  }
  H.khongTrung = khongTrung;
  /* cảnh truyện: người qua đường không hiện hình lớn */
  const nv0 = G.nv;
  G.nv = function (id) {
    const r = nv0.apply(this, arguments);
    try {
      if (r && r.ng && !r.ng.q && !coHinh(r.ng)) return Object.assign({}, r, { anh: null });
    } catch (e) {}
    return r;
  };

  /* ---------- sinh con: không tốn một lượt tu luyện, mỗi năm một lần với mỗi người ---------- */
  G.cauCon = function (id) {
    const l = L();
    if (!l.lu.includes(id)) return null;
    const X = root.TKX || {};
    const ten = (X.NV && X.NV[id] && X.NV[id].ten) || (W.ngId(id) || {}).ten || "Người ấy";
    if (l.con.filter((c) => !c.pa).length >= 9) return kq("Hai người đếm lại số con trong nhà, nhìn nhau, rồi thôi.", [], { ai: id });
    const nam = Math.floor(l.tuoi),
      cn = (l.conN = l.conN || {});
    if (cn[id] === nam) return kq('"Năm nay thôi đã." ' + ten + ' cười. "Sang năm hẵng tính."', [], { ai: id, bg: "nhacu" });
    cn[id] = nam;
    G.than(id, 4);
    if (may(60)) {
      G.sinhCon(id);
      return kq(ten + ' nghe xong, im lặng một lúc, rồi nắm lấy tay ngươi. "Ừ. Ta cũng muốn." Đèn tắt sớm hơn mọi hôm.', [], { ai: id, bg: "nhacu" });
    }
    return kq('"Chuyện này phải tuỳ duyên." ' + ten + ' cười, kéo chăn cho ngươi. "Sang năm lại thử."', [], { ai: id, bg: "nhacu" });
  };
  f.xinCon = (id) => {
    const p = W.ngId(id);
    if (!p) return null;
    if (p.q) return G.cauCon(p.q);
    W.dangKyLu && W.dangKyLu();
    return G.cauCon(id);
  };
  f.v16st = (id) => {
    const p = W.ngId(id);
    if (!p) return null;
    W.dangKyLu && W.dangKyLu();
    return G.songTu(p.q || id);
  };

  /* ---------- thêm cách tương tác ---------- */
  f.v16co = (id) => {
    const l = L(),
      p = W.ngId(id),
      t = T();
    if (!p || p.chet) return null;
    if (p.coT && p.coT > t.thang) return kq(p.ten + ' xua tay: "Ván trước còn chưa nguôi, hôm khác."', []);
    p.coT = t.thang + 2;
    W.qua && W.qua(0.1, 1);
    const thang = may(45 + (l.mi || 0) / 4 + (p.thich === "co" ? -10 : 0));
    W.themQh(p, thang ? (p.tam === "ngao" || p.tam === "cuong" ? 3 : 6) : 8);
    if (thang)
      return kq(
        pick(["Nước cờ cuối, ngươi chặn đúng đường lui. " + p.ten + " nhìn bàn cờ rất lâu, rồi bật cười.", p.ten + " thua, đòi ván nữa, lại thua, đòi ván nữa."]),
        [["Thắng một ván cờ", 1], ["Thân hơn", 1]],
        { ai: "ng:" + p.id, bg: "nhacu" },
      );
    return kq(pick([p.ten + " đi một nước ngươi không ngờ. Thua tâm phục khẩu phục.", "Ngươi thua. " + p.ten + " vui ra mặt, rót trà mời ngươi."]), [["Thua một ván cờ", 0], ["Thân hơn", 1]], { ai: "ng:" + p.id, bg: "nhacu" });
  };
  f.v16san = (id) => {
    const p = W.ngId(id),
      t = T();
    if (!p || p.chet) return null;
    if (p.sanT && p.sanT > t.thang) return kq(p.ten + " vừa đi săn về, còn mệt.", []);
    p.sanT = t.thang + 6;
    W.qua && W.qua(0.5, 1);
    if (S().canh) return S().canh;
    W.themQh(p, 10);
    const lvv = W.lvVung ? W.lvVung(t.x, t.y) : p.lv,
      ok = may(55 + (p.lv - lvv) * 4);
    if (ok) return kq("Hai người dồn một con yêu thú vào khe núi. " + p.ten + " chặn đầu, ngươi ra đòn cuối. Chia đôi chiến lợi phẩm.", [["Thân hơn", 1]].concat(W.ap("lt+" + Math.round(40 * gia()) + " nl:" + pick(["dan", "cot", "sam", "hon"]) + "+1")), { ai: "ng:" + p.id, bg: "tanglam" });
    L().mau = Math.min(L().mau, 0.7);
    return kq("Con mồi khoẻ hơn hai người tưởng. Cả hai cùng bị thương, cùng chạy, rồi cùng cười tới đau bụng.", [["Bị thương nhẹ", 0], ["Thân hơn", 1]], { ai: "ng:" + p.id, bg: "tanglam" });
  };
  f.v16don = (id) => {
    const p = W.ngId(id),
      t = T();
    if (!p || p.chet) return null;
    if (p.donT && p.donT > t.thang) return kq(p.ten + ' nhún vai: "Dạo này chẳng có chuyện gì mới."', []);
    p.donT = t.thang + 4;
    const V = root.TKV15,
      ai = pick(t.ng.filter((q) => q !== p && !q.chet && !q.q && Math.abs(W.qh(q)) >= 5));
    if (!ai) return kq(p.ten + " kể chuyện thời tiết suốt một buổi.", []);
    V && V.hoXT && V.hoXT(ai);
    const q = W.qh(ai),
      n = W.noiId(ai.o),
      tc = { ruou: "rượu ngon", tra: "trà núi", co: "đánh cờ", hoa: "hoa cỏ", sach: "sách cổ", kiem: "kiếm tốt", ngot: "đồ ngọt", dan: "đàn hát", tien: "linh thạch", thu: "thú nhỏ", hoaTrang: "phấn son", thit: "thịt nướng" }[ai.thich];
    ai.biet = 1;
    return kq(
      p.ten +
        ' ghé tai: "' +
        ai.ten +
        (n ? " ở " + n.ten : "") +
        ", " +
        (q >= 30 ? "hay nhắc tới ngươi lắm" : q <= -20 ? "nói xấu ngươi sau lưng đấy" : "chưa biết ngươi là ai") +
        (tc ? ". Người đó mê " + tc : "") +
        '."',
      [["Biết thêm về " + ai.ten, 1]],
      { ai: "ng:" + p.id, bg: "nhacu" },
    );
  };
  /* làm hết một lượt với một người: trò chuyện, tặng đúng sở thích, mời rượu, gộp lại một kết quả */
  f.v16het = (id) => {
    const p = W.ngId(id);
    if (!p || p.chet) return null;
    const l = L(),
      dong = [],
      ch = [];
    const lay = (fn) => {
      if (!f[fn]) return;
      S().canh = null;
      const r = f[fn](id);
      if (r && r.k === "kq") {
        if (r.txt) dong.push(r.txt);
        (r.ch || []).forEach((x) => ch.push(x));
      }
      S().canh = null;
    };
    const V = root.TKV15;
    if (W.qh(p) >= 20 && V) lay("v15tang");
    lay("v15ruou");
    if (W.qh(p) >= 35 && !p.keDoi) lay("v15doi");
    S().canh = null;
    const r = f.troNg ? f.troNg(id) : null;
    if (r && r.k === "chon") {
      if (dong.length) r.txt = dong.join(" ") + " " + (r.txt || "");
      return r;
    }
    if (r && r.txt) {
      dong.push(r.txt);
      (r.ch || []).forEach((x) => ch.push(x));
    }
    if (!dong.length) return kq(p.ten + " hôm nay không muốn tiếp ai.", []);
    const gom = {};
    const ch2 = ch.filter((x) => {
      const k = x[0];
      if (gom[k]) return false;
      gom[k] = 1;
      return true;
    });
    return kq(dong.join(" "), ch2, { ai: "ng:" + p.id, bg: "nhacu" });
  };
  /* chào hỏi mọi người ở một chỗ, một lần bấm */
  f.v16chao = (nid) => {
    const n = W.noiId(nid);
    if (!n) return null;
    if ((n.chaoT || 0) > T().thang) return kq("Mới chào hôm nọ. Chào mãi người ta tưởng ngươi muốn vay tiền.", []);
    const ds = (W.ngO ? W.ngO(n) : []).filter((p) => !p.chet && !p.q && W.qh(p) > -25).slice(0, 14);
    if (!ds.length) return kq("Chỗ này vắng, chẳng có ai để chào.", []);
    n.chaoT = T().thang + 6;
    W.qua && W.qua(0.2, 1);
    if (S().canh) return S().canh;
    ds.forEach((p) => W.themQh(p, p.tam === "lanh" ? 2 : p.tam === "hien" || p.tam === "nghia" ? 5 : 4));
    return kq("Ngươi đi một vòng, chào hỏi từng người, nhớ tên từng người. " + ds.length + " người nhớ mặt ngươi hơn trước.", [["Thân hơn với " + ds.length + " người", 1]]);
  };
  const vt0 = W.viecTai;
  W.viecTai = function (n) {
    const r = vt0.apply(this, arguments);
    try {
      if (n && !T().bc && W.ngO) {
        const c = W.ngO(n).filter((p) => !p.chet && !p.q && W.qh(p) > -25).length;
        if (c >= 2) r.K.unshift(["Chào hỏi mọi người", (n.chaoT || 0) > T().thang ? "Mới chào rồi" : c + " người ở đây, một lần bấm", "v16chao", [n.id], (n.chaoT || 0) > T().thang ? 1 : 0]);
      }
    } catch (e) {}
    return r;
  };

  /* bảng người: nút làm hết, đánh cờ, đi săn, hỏi chuyện thiên hạ, tách xin con khỏi song tu */
  (root.TKMOD = root.TKMOD || []).push((U) => {
    const ng0 = U.TO.ng;
    if (!ng0) return;
    U.TO.ng = function (id) {
      let r;
      try {
        const p = W.ngId(id);
        if (p && !p.q && coHinh(p)) khongTrung(p);
        r = ng0.apply(this, arguments);
        if (!p || p.q || p.chet || !Array.isArray(r) || !(W.gapDuoc && W.gapDuoc(p))) return r;
        const l = L(),
          q = W.qh(p),
          lu = l.lu.includes(p.id);
        let h = r[1];
        const b =
          U.nut("viecm|v16het|" + id, "Làm hết một lượt", "Trò chuyện, mời rượu" + (q >= 20 ? ", tặng quà" : "") + ", một lần bấm", { cl: "lon" }) +
          U.nut("viecm|v16co|" + id, "Đánh một ván cờ", "Thắng thua đều thân hơn") +
          U.nut("viecm|v16san|" + id, "Rủ đi săn", "Nửa tháng, chia chiến lợi phẩm") +
          U.nut("viecm|v16don|" + id, "Hỏi chuyện thiên hạ", "Nghe tin về người khác");
        const j = h.indexOf('<div class="viec">');
        if (j >= 0) h = h.slice(0, j + 18) + b + h.slice(j + 18);
        if (lu) {
          const nam = Math.floor(l.tuoi),
            da = l.conN && l.conN[p.id] === nam;
          h = h.replace(/<button data-a="viecn\|(\d+)"[^>]*>Song tu<small>[^<]*<\/small><\/button>/, () => U.nut("viecm|v16st|" + id, "Song tu", l.stL === l.luot ? "Mùa này rồi" : "Tu vi tăng", { tat: l.stL === l.luot }) + U.nut("viecm|xinCon|" + id, "Muốn có con", da ? "Sang năm hẵng tính" : "Không tốn thời gian tu luyện, cơ hội 60%", { tat: da }));
        }
        r[1] = h;
      } catch (e) {}
      return r;
    };
    const nv0 = U.TO.nv;
    if (nv0)
      U.TO.nv = function (k) {
        const r = nv0.apply(this, arguments);
        try {
          const l = L();
          if (Array.isArray(r) && l && (l.lu || []).includes(k)) {
            const da = l.conN && l.conN[k] === Math.floor(l.tuoi);
            r[1] = r[1].replace(/<button data-a="cauCon\|[^"]*"[^>]*>Muốn có con<small>[^<]*<\/small><\/button>/, U.nut("cauCon|" + k, "Muốn có con", da ? "Sang năm hẵng tính" : "Không tốn thời gian tu luyện, cơ hội 60%", { tat: da }));
          }
        } catch (e) {}
        return r;
      };
  });

  const mn0 = W.motNam;
  W.motNam = function (k) {
    const r = mn0.apply(this, arguments);
    try {
      const t = T(),
        n = Q.nq && Q.nq();
      if (t && !t.bc && n && (!t.v16K || n.nam >= t.v16K)) {
        khongTrung();
        t.v16K = n.nam + 3;
      }
    } catch (e) {
      if (typeof process !== "undefined" && process.env && process.env.TMLOI) throw e;
    }
    return r;
  };
  root.TKV16 = H;
  if (typeof module !== "undefined") module.exports = H;
})(typeof window !== "undefined" ? window : globalThis);
