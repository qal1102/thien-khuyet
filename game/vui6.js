/* Thiên Khuyết: lời người đời viết về một kiếp, dựng từ chính những gì ngươi đã làm. */
(function (root) {
  const G = root.TKG || require("./engine.js");
  const Q = root.TKNQ || require("./nhanqua.js");
  const S = () => G.state();
  const so = (x) => (G.so ? G.so(x) : String(x));
  const pick = (a) => a[Math.floor(Math.random() * a.length)];

  function bia(L) {
    if (!L) return "";
    const n = L.nq || {},
      tc = n.tc || {},
      cd = n.cd || {},
      v4 = L.v4 || {},
      yc = (L.yc && L.yc.y) || {},
      su = (L.su || []).map((x) => x[1]).join("|"),
      V2 = root.TKV2,
      V5 = root.TKV5,
      cau = [];
    const ten = L.dao || L.ten;
    /* câu 1: thiên hạ nhớ người này là ai */
    const dh = L.dhChon && V2 && V2.DH && V2.DH[L.dhChon];
    let nho;
    if ((tc.thien || 0) >= 40) nho = "một người tốt tới mức nhiều kẻ cho là dại";
    else if ((tc.thien || 0) <= -40) nho = "cái tên người ta dùng để doạ trẻ con";
    else if ((tc.tin || 0) >= 40) nho = "người nói một là một";
    else if ((tc.ngao || 0) >= 40) nho = "kẻ chưa từng cúi đầu trước ai";
    else if ((tc.tinh || 0) >= 40) nho = "kẻ đa tình, đi tới đâu cũng để lại một người chờ";
    else if ((tc.liem || 0) <= -40) nho = "kẻ đếm tiền giỏi hơn đếm ân nghĩa";
    else nho = "";
    cau.push(dh ? ten + ", thiên hạ gọi là " + dh[0] + (nho ? ", " + nho : "") + "." : ten + ", " + (nho || "một tu sĩ như bao người khác") + ".");
    /* câu 2: ba điều đáng kể nhất */
    const viec = [];
    const cdMax = Object.keys(cd).sort((a, b) => (cd[b] || 0) - (cd[a] || 0))[0];
    if (cdMax && (cd[cdMax] || 0) >= 55 && Q.CD && Q.CD[cdMax]) viec.push(["nửa đời chìm trong " + Q.CD[cdMax].ten.toLowerCase(), cd[cdMax]]);
    if (/Kết liễu kẻ thù truyền kiếp/.test(su)) viec.push(["tự tay khép lại mối thù truyền kiếp bằng một nhát kiếm", 90]);
    else if (/Tha cho kẻ thù truyền kiếp/.test(su)) viec.push(["tha cho kẻ thù truyền kiếp trên đỉnh núi trước mặt ngàn người", 95]);
    else if (v4.kt) viec.push(["tới lúc nhắm mắt vẫn chưa phân thắng bại với " + v4.kt.ten, 70]);
    if (v4.ma) viec.push(["để tâm ma nhập vào người, đổi lấy sức mạnh", 85]);
    else if ((v4.thangMa || 0) >= 1) viec.push(["từng nhìn thẳng vào tâm ma mà không chớp mắt", 60]);
    const yTop = Object.keys(yc).sort((a, b) => yc[b] - yc[a])[0];
    if (yTop && yc[yTop] >= 3 && V5 && V5.Y && V5.Y[yTop]) viec.push(["đưa " + V5.Y[yTop][0] + " tới " + V5.BAC[yc[yTop]].toLowerCase(), 50 + yc[yTop] * 8]);
    if (L.yc && L.yc.vuc) viec.push(["mở ra lĩnh vực của riêng mình", 88]);
    if (L.tm && L.tm.ten) viec.push(["lập nên " + L.tm.ten, 65]);
    const con = (L.con || []).filter((c) => !c.chet).length;
    if (con >= 6) viec.push(["để lại " + con + " người con", 40 + con]);
    if ((v4.bc || 0) >= 3) viec.push(["vào bí cảnh " + v4.bc + " lần mà vẫn trở ra", 45]);
    const top = viec.sort((a, b) => b[1] - a[1]).slice(0, 3).map((x) => x[0]);
    if (top.length) {
      const nd = top.length === 1 ? top[0] : top.slice(0, -1).join(", ") + ", và " + top[top.length - 1];
      cau.push("Một đời " + nd + ".");
    }
    /* câu 3: kết */
    const ly = L.lyDo || "";
    if (L.ket) cau.push(pick(["Ngày người ấy rời cõi này, trời không đổ mưa, cũng không nổi gió. Chỉ là thiếu đi một người.", "Về sau, người ta chỉ còn nhắc tới như một truyền thuyết."]));
    else if (/thọ/.test(ly)) cau.push("Ra đi khi thọ nguyên đã cạn, năm " + so(Math.round(L.tuoi)) + " tuổi.");
    else if (/thiên kiếp/.test(ly)) cau.push("Ngã xuống dưới thiên kiếp năm " + so(Math.round(L.tuoi)) + " tuổi" + ((L.r || 0) >= 18 ? ", khi chỉ còn một bước." : "."));
    else if (ly) cau.push("Năm " + so(Math.round(L.tuoi)) + " tuổi, " + ly + ".");
    const txt = cau.join(" ");
    /* ghi lại cho kiếp sau tìm thấy */
    try {
      const W0 = S().W,
        k = W0 && W0.kiep && W0.kiep[W0.kiep.length - 1];
      if (k && !k.bia) {
        k.bia = txt;
        if (yTop && yc[yTop] >= 2 && V5 && V5.Y && V5.Y[yTop]) k.yTop = yTop;
      }
    } catch (e) {}
    return txt;
  }
  root.TKBIA = bia;
  /* kiếp sau đi ngang mộ kiếp trước */
  const W = root.TKW || require("./gioi.js");
  const lua = (t, m, x) => [t, m, "v6Chon", x];
  const mn0 = W.motNam;
  W.motNam = function (k) {
    const r = mn0.apply(this, arguments);
    try {
      const st = S(),
        L = st.L,
        t = W.T && W.T(),
        ds = (st.W && st.W.kiep) || [],
        cu = ds[ds.length - 1];
      if (L && t && !t.bc && L.nq && cu && cu.bia && !L.moCu && L.r >= 1 && st.hang.length <= 5 && Math.random() < 0.06 * Math.min(3, k || 1)) {
        L.moCu = 1;
        st.hang.push({
          k: "chon",
          bg: "mo",
          txt: "Giữa rừng hoang có một nấm mộ cũ, bia đá rêu phủ. Ngươi gạt rêu, đọc thấy cái tên " + cu.ten + ". Không hiểu sao tim ngươi đập mạnh.",
          lua: [lua("Thắp hương, đọc hết tấm bia", "Có thứ gì đó rất quen", ["doc"]), lua("Đào mộ lấy đồ", "Người chết không cần của", ["dao"]), lua("Đi qua", "", ["di"])],
        });
      }
    } catch (e) {
      if (typeof process !== "undefined" && process.env && process.env.TMLOI) throw e;
    }
    return r;
  };
  G.v6Chon = function (c) {
    const st = S(),
      L = st.L,
      ds = st.W.kiep || [],
      cu = ds[ds.length - 1] || {},
      kq = G.kq;
    if (c === "di") return kq("Ngươi đi qua. Đi được một đoạn, vẫn ngoái lại.", []);
    if (c === "dao") {
      if (Q.tc) Q.tc("thien", -4);
      if (root.TKV4 && root.TKV4.doiMa) root.TKV4.doiMa(10);
      return kq("Dưới lớp đất là một hộp gỗ mục. Ngươi lấy đồ bên trong. Đêm ấy ngươi mơ thấy chính mình đứng bên mộ, nhìn ngươi đào.", [...G.ap("lt+400 do:r"), ["Tâm ma +10", 0]]);
    }
    const ch = G.ap("xp+40");
    const V5 = root.TKV5;
    if (cu.yTop && V5 && V5.Y && L.yc !== undefined) {
      L.yc = L.yc || { y: {}, mam: [], nam: -99, ap: {} };
      if (!L.yc.mam.includes(cu.yTop)) L.yc.mam.unshift(cu.yTop);
      ch.push(["Nhớ lại cảm giác " + V5.tenY(cu.yTop), 1]);
    } else if (cu.yTop && V5 && V5.Y) {
      L.yc = { y: {}, mam: [cu.yTop], nam: -99, ap: {} };
      ch.push(["Nhớ lại cảm giác " + V5.tenY(cu.yTop), 1]);
    }
    if (root.TKV4 && root.TKV4.doiMa) root.TKV4.doiMa(-10);
    return kq("Trên bia viết: \"" + cu.bia + "\" Ngươi đứng rất lâu. Có những chuyện ngươi chưa từng sống qua, mà vẫn nhớ.", ch);
  };
  if (typeof module !== "undefined") module.exports = bia;
})(typeof window !== "undefined" ? window : globalThis);
