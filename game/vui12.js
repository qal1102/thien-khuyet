/* Thiên Khuyết: mục "Sắp tới" ở đầu trang Tiếng tăm, gom những việc đang chờ để người chơi tính đường. */
(function (root) {
  const G = root.TKG || require("./engine.js"),
    W = root.TKW || require("./gioi.js");
  const Q = root.TKNQ || require("./nhanqua.js");
  const S = () => G.state(),
    L = () => S().L,
    T = () => W.T && W.T(),
    so = G.so;
  const nam = (x) => (x <= 0 ? "trong năm nay" : x === 1 ? "sang năm" : "sau " + so(x) + " năm");

  function ds() {
    const l = L(),
      t = T(),
      o = [];
    if (!l || !t || !l.nq) return o;
    const n = Q.nq(),
      y = n.nam;
    /* thọ nguyên, khi đã đáng lo */
    try {
      const con = Math.round(G.thoMax() - l.tuoi);
      if (con < G.thoMax() * 0.2) o.push([0, "Thọ nguyên còn " + so(Math.max(0, con)) + " năm"]);
    } catch (e) {}
    if (n.dh !== undefined && n.dh - y <= 12 && (n.dh > y || (n.moi || []).some((m) => m.k === "dh"))) o.push([n.dh - y, "Thiên Hạ Đại Hội mở " + nam(n.dh - y)]);
    if (t.bc4 && t.bc4.het >= y) o.push([0, t.bc4.ten + " đang mở, " + (t.bc4.het - y <= 0 ? "đóng cửa cuối năm nay" : "đóng cửa sang năm")]);
    if (t.dc) {
      const a = W.pheId(t.dc.a),
        b = W.pheId(t.dc.b);
      if (a && b) o.push([1, "Đại chiến " + a.ten + " và " + b.ten + " chưa ngã ngũ"]);
    }
    const v9 = l.v9;
    if (v9 && v9.pt && v9.pt.viec && v9.pt.ve !== undefined) o.push([v9.pt.ve - y, "Phân thân về " + nam(v9.pt.ve - y)]);
    const v11 = l.v11;
    if (v11 && v11.tc) o.push([v11.tc.nam - y, "Lời quẻ Thiên Cơ Các, " + v11.tc.h + (v11.tc.k === "hoa" ? ", có máu" : ", có cơ duyên")]);
    const v4 = l.v4;
    if (v4 && v4.kt) o.push([9, "Kẻ thù truyền kiếp vẫn đang tìm ngươi"]);
    if (l.tn) o.push([2, "Đang nhận một lệnh truy nã"]);
    return o.sort((a, b) => a[0] - b[0]).slice(0, 5);
  }
  root.TKSAP = ds;

  const ui = function (U) {
    const { esc } = U;
    const ch0 = U.TO.chuong;
    U.TO.chuong = function () {
      const r = ch0(),
        d = ds();
      if (d.length) r[1] = '<h3>Sắp tới</h3><ul class="stoi">' + d.map((x) => "<li>" + esc(x[1]) + "</li>").join("") + "</ul>" + r[1];
      return r;
    };
  };
  (root.TKMOD = root.TKMOD || []).push(ui);
})(typeof window !== "undefined" ? window : globalThis);
