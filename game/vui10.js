/* Thiên Khuyết: trận đạo học dần qua người và nơi chốn, và thiên địa dị tượng mỗi lần ngươi phá đại cảnh giới. */
(function (root) {
  const D = root.TKD || require("./data.js"),
    G = root.TKG || require("./engine.js"),
    W = root.TKW || require("./gioi.js");
  const Q = root.TKNQ || require("./nhanqua.js");
  const V2 = root.TKV2 || (typeof require !== "undefined" ? require("./vui2.js") : null);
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
    lvTa = () => L().r * 4 + L().t,
    canh = (lv) => G.canh(Math.floor(kep(lv, 0, 79) / 4), kep(lv, 0, 79) % 4),
    hang = (c) => S().hang.push(c),
    lua = (t, m, a) => [t, m, "v10Chon", a],
    nq = () => Q.nq(),
    tc = (k, v) => Q.tc && Q.tc(k, v);
  const cn = (c) => hang(Object.assign({ k: "chon", bg: "nhacu" }, c));
  const v10 = () => (L().v10 = L().v10 || { tran: 0 });
  const CAP = ["", "Nhập môn", "Sơ thông", "Tinh thông", "Đại sư", "Tông sư"];
  const tran = () => (L().v10 && L().v10.tran) || 0;

  /* hộ kiếp trận: chung giới hạn với các thứ hộ thân khác */
  const cb0 = G.chuanBi;
  G.chuanBi = function (c) {
    const o = cb0.apply(this, arguments);
    try {
      const t = tran();
      if (t >= 1) o.push(["Hộ Kiếp Trận, trận đạo " + CAP[t].toLowerCase(), 1 - 0.02 * t]);
      const ta = o.filter((x) => /^(Khí linh|Đạo lữ hộ pháp|Lôi ý|Hộ Kiếp Trận)/.test(x[0]) && x[1] < 1),
        p = ta.reduce((a, x) => a * x[1], 1);
      if (p < 0.9) {
        const f = Math.pow(0.9 / p, 1 / ta.length);
        ta.forEach((x) => (x[1] = Math.min(1, x[1] * f)));
      }
    } catch (e) {}
    return o;
  };

  /* ---------- học trận ---------- */
  const DAY = [
    ["sư", "Một lão trận sư râu tóc bạc phơ ngồi vẽ phù văn bên vệ đường, bút lông không chấm mực mà nét vẫn sáng."],
    ["tan", "Giữa rừng có một trận cổ còn sót lại, đá xếp lộn xộn mà chim không bay qua được."],
    ["sach", "Trong một hiệu sách cũ, kẹp giữa hai quyển kinh rách là một tập trận đồ viết tay."],
  ];
  function moHoc() {
    v10().hocN = nq().nam;
    const [k, txt] = pick(DAY),
      t = tran(),
      gia0 = Math.round((200 + t * 250) * gia());
    const ls =
      k === "sư"
        ? [lua("Bái làm thầy, học ba tháng", "Mất " + so(gia0) + " linh thạch tiền học", ["hoc", "thay", gia0]), lua("Ngồi xem lén", "Học được ít, có khi bị đuổi", ["hoc", "len", 0])]
        : k === "tan"
          ? [lua("Bước vào giải trận", "Giải được thì hiểu thêm, sai thì bị thương", ["hoc", "giai", 0]), lua("Ghi lại hình trận rồi đi", "Học chậm mà chắc", ["hoc", "chep", 0])]
          : [lua("Mua tập trận đồ", "Mất " + so(Math.round(gia0 * 0.6)) + " linh thạch", ["hoc", "mua", Math.round(gia0 * 0.6)])];
    ls.push(lua("Đi tiếp", "", ["hoc", "bo", 0]));
    cn({ bg: "tanglam", txt: txt + (t ? " Trận đạo của ngươi đang ở mức " + CAP[t].toLowerCase() + "." : ""), lua: ls });
  }
  function len() {
    const v = v10();
    v.tran = Math.min(5, v.tran + 1);
    G.ghi && G.ghi("Trận đạo lên " + CAP[v.tran]);
    return ["Trận đạo " + CAP[v.tran], 1];
  }

  /* ---------- dị tượng khi phá đại cảnh giới ---------- */
  const TUONG = [
    "Trời quang mây tạnh bỗng đổ mưa hoa, cánh hoa rơi tới đâu cỏ cây xanh tới đó.",
    "Chín con rồng mây lượn quanh đỉnh núi suốt ba canh giờ rồi tan vào ánh chiều.",
    "Cả một vùng trời đỏ rực như máu, chim chóc bay dạt về phương nam.",
    "Mặt hồ dưới chân núi đóng băng giữa mùa hạ, trên băng hiện ra hình một thanh kiếm.",
    "Tiếng chuông không biết từ đâu vang lên chín tiếng, cả trăm dặm đều nghe thấy.",
  ];
  function diTuong() {
    const l = L(),
      v = v10(),
      tuong = pick(TUONG),
      t = T(),
      phe = t.phe.filter((f) => !f.diet).sort((a, b) => b.luc - a.luc)[0],
      dich = pick(t.ng.filter((p) => !p.chet && p.lv >= lvTa() - 1 && p.lv <= lvTa() + 1)) || null;
    v.dtR = l.r;
    W.tin("Thiên địa dị tượng: " + tuong + " Có người vừa bước vào " + D.R[l.r] + ".", 1);
    const ls = [];
    if (phe) ls.push(lua(phe.ten + " gửi thiệp mời làm khách khanh", "Danh vọng tăng, quan hệ với " + phe.ten + " tốt lên", ["dt", "moi", phe.id]));
    if (dich) ls.push(lua("Tiếp " + dich.ten + " tới thử tay", "Cơ hội " + Q.coDanh(dich.lv) + "%. Thắng thì cả thiên hạ biết", ["dt", "thu", dich.id]));
    ls.push(lua("Đóng cửa, giấu khí tức", "Ít người biết là ai, cũng ít kẻ dòm ngó", ["dt", "an", ""]));
    cn({ bg: "loi", txt: "Ngươi vừa phá cảnh. " + tuong + " Trong ba ngày, người khắp nơi kéo về chân núi, ai cũng muốn biết là ai.", lua: ls });
  }

  G.v10Chon = function (k, a, b) {
    const l = L(),
      kq = G.kq;
    if (k === "hoc") {
      if (a === "bo") return kq("Ngươi đi tiếp.", []);
      if (a === "thay" || a === "mua") {
        const g = +b || 0;
        if (l.lt < g) return kq("Ngươi không đủ linh thạch.", []);
        l.lt -= g;
        G.luot && a === "thay" && G.luot(undefined, { im: 1 });
        return kq(a === "thay" ? "Ba tháng ngồi vẽ phù văn tới mỏi tay. Đêm cuối, lão trận sư gật đầu một cái rồi biến mất." : "Ngươi đọc tới sáng. Có những chỗ không hiểu, nhưng những chỗ hiểu thì rất rõ.", [["Mất " + so(g), 0], len()]);
      }
      if (a === "len") {
        if (may(50)) return kq("Lão trận sư biết ngươi đứng sau gốc cây, nhưng không đuổi. Có lẽ lão cố ý vẽ chậm.", [len()]);
        return kq("Lão trận sư ném một hòn sỏi. Ngươi tỉnh dậy cách đó mười dặm, không nhớ gì.", []);
      }
      if (a === "giai") {
        G.luot && G.luot(undefined, { im: 1 });
        if (may(55 + tran() * 5)) return kq("Ngươi dời đúng ba hòn đá. Trận mở ra như một bông hoa, bên trong là một trận bàn cổ.", [len(), ...G.ap("lt+200")]);
        l.mau = Math.min(l.mau, 0.4);
        return kq("Sai một bước, kiếm khí trong trận chém ra. Ngươi lăn ra ngoài, áo rách tơi tả.", [["Bị thương", 0]]);
      }
      if (a === "chep") {
        if (may(40)) return kq("Về nhà ngồi nghiền ngẫm bản chép mấy tháng, ngươi bỗng hiểu ra.", [len()]);
        return kq("Bản chép nằm trong túi. Có lẽ một ngày nào đó sẽ hiểu.", []);
      }
    }
    if (k === "dt") {
      if (a === "moi") {
        const f = W.pheId(b);
        if (f) f.qh = Math.min(100, (f.qh || 0) + 25);
        tc("ngao", 1);
        return kq("Ngươi nhận thiệp. Từ nay, trong đại điện của " + (f ? f.ten : "họ") + " có thêm một chiếc ghế mang tên ngươi.", G.ap("danhvong+8"));
      }
      if (a === "thu") {
        const p = W.ngId(b);
        if (!p) return kq("Người kia đã đi.", []);
        const w = Q.dau ? Q.dau(p.lv, p, "v10Chon", [k, a, b]) : may(Q.coDanh(p.lv));
        if (w === null) return S().canh;
        if (w) {
          tc("ngao", 2);
          W.tin(p.ten + " thua dưới tay " + (l.dao || l.ten) + " ngay ngày người ấy phá cảnh.", 1);
          return kq(p.ten + " lùi ba bước, chắp tay. Đám đông dưới núi reo lên.", G.ap("danhvong+12 xp+25"));
        }
        l.mau = Math.min(l.mau, 0.4);
        return kq("Cảnh giới chưa vững, ngươi thua. " + p.ten + " không nói gì, chỉ cười rồi đi xuống núi.", [["Bị thương", 0]]);
      }
      tc("ngao", -2);
      return kq("Ngươi thu khí tức lại, khoá cửa động phủ. Ba ngày sau người ta tản đi, mỗi người đồn một kiểu.", []);
    }
    return kq("…", []);
  };

  const mn0 = W.motNam;
  W.motNam = function (k) {
    const r = mn0.apply(this, arguments);
    try {
      const l = L(),
        t = T();
      if (l && t && !t.bc && l.nq) {
        const v = v10(),
          n = nq(),
          y = Math.min(3, k || 1);
        if (v.dtR === undefined) v.dtR = l.r;
        if (S().hang.length <= 5 && !(n.lan && n.nam - n.lan < 1)) {
          let xong = false;
          if (l.r > v.dtR && l.r >= 2) {
            diTuong();
            xong = true;
          } else if (v.tran < 5 && (v.hocN || -99) <= n.nam - 10 && may(12 * y)) {
            moHoc();
            xong = true;
          }
          if (xong) n.lan = n.nam;
        }
      }
    } catch (e) {
      if (typeof process !== "undefined" && process.env && process.env.TMLOI) throw e;
    }
    return r;
  };

  /* hiện trận đạo trong trang Tiếng tăm */
  const ui = function (U) {
    const ch0 = U.TO.chuong;
    U.TO.chuong = function () {
      const r = ch0(),
        t = tran();
      if (t) r[1] = r[1].replace("<h3>Tính cách</h3>", '<h3>Trận đạo</h3><p class="gt"><b>' + CAP[t] + "</b>. Độ kiếp có hộ trận, vào bí cảnh gỡ được bẫy, bị phục kích thì dụ địch vào trận.</p><h3>Tính cách</h3>");
      return r;
    };
  };
  (root.TKMOD = root.TKMOD || []).push(ui);
  if (V2 && V2.DH) V2.DH.trantong = ["Trận Đạo Tông Sư", "Một nét bút là một tòa trận", { hp: 3 }, () => tran() >= 5];
})(typeof window !== "undefined" ? window : globalThis);
