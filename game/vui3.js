/* Thiên Khuyết: đấu pháp. Những trận quyết định (hẹn ba năm, đòi công đạo, đại hội, phản bội...) không còn là một lần tung xúc xắc: ba hiệp, đọc thế đối thủ, chọn công, thủ hay thuật. */
(function (root) {
  const D = root.TKD || require("./data.js"),
    G = root.TKG || require("./engine.js"),
    W = root.TKW || require("./gioi.js");
  const Q = root.TKNQ || require("./nhanqua.js");
  const S = () => G.state(),
    L = () => S().L,
    rnd = () => G.rnd(),
    pick = G.pick,
    may = (p) => rnd() * 100 < p,
    kep = (x, a, b) => Math.max(a, Math.min(b, x));
  /* công thắng thuật, thuật thắng thủ, thủ thắng công */
  const THE = ["cong", "thu", "thuat"],
    TEN = { cong: "Toàn lực tấn công", thu: "Thủ thế chờ sơ hở", thuat: "Dùng bí thuật" },
    THANG = { cong: "thuat", thuat: "thu", thu: "cong" };
  const LO = {
    cong: ["Vai hắn chùng xuống, chân trước nhón lên.", "Mắt hắn đỏ ngầu, kiếm nắm ngược.", "Hắn hít một hơi rất sâu, như sắp lao tới."],
    thu: ["Hắn lùi nửa bước, kiếm dựng trước ngực.", "Hắn đứng yên, chỉ có ánh mắt dõi theo tay ngươi.", "Linh quang hộ thể của hắn dày lên một lớp."],
    thuat: ["Ngón tay hắn bấm quyết sau lưng.", "Môi hắn mấp máy, không ra tiếng.", "Quanh người hắn bắt đầu có sương mỏng."],
  };
  const lech = (p) => {
    const tam = (p && p.tam) || "";
    return tam === "cuong" || tam === "ngao" ? "cong" : tam === "lanh" || tam === "hien" || tam === "nghia" ? "thu" : tam === "gian" || tam === "tham" || tam === "si" ? "thuat" : pick(THE);
  };
  const ra = (b) => (may(55) ? b : pick(THE));

  /* gọi từ chỗ xử lý sự kiện: trả về true/false nếu đã đấu xong, null nếu vừa mở trận */
  Q.dau = function (lv, p, fn, args, o) {
    const l = L();
    if (l.dauKq !== undefined) {
      const r = l.dauKq;
      delete l.dauKq;
      return r;
    }
    const lv2 = kep(Math.round(lv), 0, 79);
    l.dau = { lv: lv2, ten: (p && p.ten) || "Đối thủ", ai: p && p.id, b: lech(p), hiep: 0, diem: (o && o.diem) || 0, fn, args, log: (o && o.mo) ? [o.mo] : [], nu: p && p.gt === "f" ? 1 : 0 };
    moHiep();
    return null;
  };
  const ngoi = (d, t) => (d && d.nu ? t.replace(/Hắn/g, "Ả").replace(/hắn/g, "ả") : t);
  function moHiep() {
    const d = L().dau;
    d.sap = ra(d.b);
    const lo = may(70 + (Q.dauThem ? Q.dauThem() : 0)) ? d.sap : pick(THE);
    const co = Q.coDanh(d.lv);
    S().canh = {
      k: "chon",
      bg: "vankiem",
      txt:
        (d.log.length ? d.log[d.log.length - 1] + " " : "Đối mặt " + d.ten + ", " + G.canh(Math.floor(d.lv / 4), d.lv % 4) + ". Cơ hội ban đầu " + co + "%. ") +
        "Hiệp " +
        (d.hiep + 1) +
        "/3. " +
        ngoi(d, pick(LO[lo])),
      lua: THE.map((k) => [TEN[k], k === "cong" ? "Thắng khi hắn dùng thuật" : k === "thu" ? "Thắng khi hắn lao vào" : "Thắng khi hắn thủ", "dauChon", [k]]),
    };
    return S().canh;
  }
  G.dauChon = function (k) {
    const l = L(),
      d = l.dau;
    if (!d) return G.kq("Trận đã xong.", []);
    const h = d.sap;
    let t;
    if (THANG[k] === h) {
      d.diem++;
      t = pick(["Ngươi đọc trúng thế của hắn, đòn đánh vào chỗ trống.", "Hắn ra chiêu đúng chỗ ngươi chờ sẵn.", "Một đòn trúng ngực, hắn lùi ba bước."]);
    } else if (THANG[h] === k) {
      d.diem--;
      t = pick(["Hắn đoán trước được ngươi, ngươi ăn trọn một chưởng.", "Chiêu của ngươi rơi vào khoảng không, sườn bị hở.", "Hắn cười, như đã chờ ngươi làm đúng như vậy."]);
    } else t = pick(["Hai chiêu chạm nhau, không ai hơn ai.", "Kiếm khí va nhau toé lửa, cả hai cùng lùi."]);
    d.log.push(ngoi(d, t));
    t = ngoi(d, t);
    d.hiep++;
    if (d.hiep < 3) return moHiep();
    const p = kep(Q.coDanh(d.lv) + d.diem * 16, 3, 97),
      thang = may(p);
    const fn = d.fn,
      args = d.args;
    l.dau = null;
    l.dauKq = thang;

    S().canh = null;
    let r;
    try {
      r = G[fn](...args);
    } finally {
      delete l.dauKq;
    }
    if (r && r.txt) r.txt = t + " " + (d.diem > 0 ? (thang ? "Ba hiệp qua, ngươi chiếm thế thượng phong. " : ngoi(d, "Ba hiệp qua, ngươi chiếm thế thượng phong, nhưng sức hắn vẫn hơn một bậc. ")) : d.diem < 0 ? (thang ? "Ba hiệp bị ép, nhưng ngươi trụ được tới cuối. " : "Ba hiệp qua, ngươi bị ép từ đầu tới cuối. ") : "") + r.txt;
    return r;
  };
  /* lượt thời gian đã tính khi mở trận, không tính lại lúc quay về */
  const luot0 = G.luot;
  G.luot = function (a, o) {
    const l = L();
    if (l && l.dauKq !== undefined && o && o.im) return;
    return luot0.apply(this, arguments);
  };
  if (typeof module !== "undefined") module.exports = Q;
})(typeof window !== "undefined" ? window : globalThis);
