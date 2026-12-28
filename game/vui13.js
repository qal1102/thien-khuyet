/* Thiên Khuyết: xưng hô đúng giới cho những cảnh xoay quanh một người cụ thể. Nạp sau cùng. */
(function (root) {
  const G = root.TKG || require("./engine.js"),
    W = root.TKW || require("./gioi.js");
  const Q = root.TKNQ || require("./nhanqua.js");
  const S = () => G.state(),
    L = () => S().L;
  const nu = (p) => p && p.gt === "f";
  const sua = (s) => (typeof s === "string" ? s.replace(/Hắn/g, "Ả").replace(/hắn/g, "ả") : s);
  const suaCanh = (c) => {
    if (!c) return c;
    c.txt = sua(c.txt);
    if (Array.isArray(c.lua)) c.lua.forEach((x) => (x[1] = sua(x[1])));
    return c;
  };
  /* ai là người chính của một lựa chọn: theo vị trí đối số */
  const AI = {
    v4Chon: (k, a) => (k === "kt" || k === "ktx" || k === "bcg" ? a : null),
    v7Chon: (k, a, b, c) => (k === "kl" && a === "khich" ? c : null),
    v8Chon: (k, a, b) => (k === "lo" ? b : null),
    v10Chon: (k, a, b) => (k === "dt" && a === "thu" ? b : null),
    v2Chon: (k, a) => a,
  };
  for (const fn in AI) {
    const f0 = G[fn];
    if (!f0) continue;
    G[fn] = function () {
      const n0 = S().hang.length,
        r = f0.apply(this, arguments);
      try {
        const id = AI[fn].apply(null, arguments),
          p = id && W.ngId(id);
        if (nu(p) && r && r.k !== "chon") suaCanh(r);
        if (nu(p)) S().hang.slice(n0).forEach(suaCanh);
      } catch (e) {}
      return r;
    };
  }
  /* cảnh mở đầu kẻ thù truyền kiếp */
  const sk = Q.SK && Q.SK.kethu;
  if (sk) {
    const mo0 = sk.mo;
    sk.mo = function () {
      const n0 = S().hang.length,
        r = mo0.apply(this, arguments);
      try {
        const v = L().v4,
          p = v && v.kt && W.ngId(v.kt.id);
        if (nu(p)) S().hang.slice(n0).forEach(suaCanh);
      } catch (e) {}
      return r;
    };
  }
  /* thông báo trong thế giới khi lập kẻ thù */
  const V4 = root.TKV4;
  if (V4 && V4.lapKt) {
    const lap0 = V4.lapKt;
    V4.lapKt = function (p) {
      const r = lap0.apply(this, arguments);
      try {
        if (nu(p)) {
          const t = W.T();
          if (t && t.tin && t.tin[0]) t.tin[0][1] = sua(t.tin[0][1]);
        }
      } catch (e) {}
      return r;
    };
  }
})(typeof window !== "undefined" ? window : globalThis);
