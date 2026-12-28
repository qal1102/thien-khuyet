/* Thiên Khuyết: Tiếng tăm. Lời đồn đổi theo từng cảnh giới, danh vọng có bậc, chuyện đã qua xếp theo cảnh giới và năm, đời trước để riêng. */
(function (root) {
  const D = root.TKD || require("./data.js"),
    G = root.TKG || require("./engine.js"),
    W = root.TKW || require("./gioi.js"),
    Q = root.TKNQ || require("./nhanqua.js");
  const S = () => G.state(),
    L = () => S().L,
    so = G.so;
  const H = {};

  /* ---------- bậc danh vọng ---------- */
  const BAC = (H.BAC = [
    [0, "Vô danh"],
    [15, "Có người nhớ mặt"],
    [60, "Có tiếng một vùng"],
    [150, "Danh chấn một phương"],
    [400, "Danh chấn thiên hạ"],
    [1000, "Truyền thuyết sống"],
  ]);
  const bac = (H.bac = () => {
    const v = L().danhvong || 0;
    let i = 0;
    BAC.forEach((b, k) => {
      if (v >= b[0]) i = k;
    });
    return i;
  });

  /* ---------- mỗi cảnh giới thiên hạ nói một kiểu ---------- */
  const LOI = [
    "Quanh vùng có người nhắc tới một đứa Luyện Khí biết đánh. Tên gì thì chưa ai nhớ cho đúng.",
    "Lên Trúc Cơ rồi, mấy tông môn bắt đầu cho người hỏi thăm lai lịch của {G}.",
    "Người ta gọi {G} là chân nhân. Mấy nhà có con tới tuổi gả bỗng hỏi thăm khéo hơn trước.",
    "Nguyên Anh lão quái. {G} đi qua thành nào, thành ấy dẹp chợ sớm một canh giờ.",
    "Tên {G} không còn ai dám gọi thẳng. Mẹ dặn con: thấy mây ngừng trôi thì cúi đầu.",
    "Có người thề đã thấy {G} bước một bước qua hết dãy núi. Không ai cãi.",
    "Các thánh địa gửi thiếp mời {G}, giấy dát vàng, lời lẽ như thư xin lỗi viết trước.",
    "Cả giới chỉ còn vài người ngồi ngang hàng với {G}, và họ đều tránh ngồi gần.",
    "Nhắc tên {G} là người ta ngẩng nhìn trời, đếm xem còn mấy đạo sét.",
    "Dưới hạ giới đã có miếu thờ {G}. Tượng nặn không giống lắm, nhưng hương khói đều.",
    "Ở trên này {G} vẫn là lính mới, có điều đám lính cũ đã thôi sai vặt.",
    "Kim thân bất hoại. Kẻ thù của {G} đổi sang cầu cho {G} chán đời.",
    "Có tông môn lập hẳn một viện chỉ để đoán xem {G} đang nghĩ gì.",
    "Quá khứ của {G} không còn bói được nữa. Thầy bói lặng lẽ trả lại tiền.",
    "Một vực nghe lệnh {G}. Chiếu chưa viết xong, người ta đã làm rồi.",
    "Nhắc tên {G} thì phải đứng dậy. Có người đứng luôn cả buổi cho chắc.",
    "Sách vỡ lòng của đám tu sĩ trẻ mở đầu bằng tên {G}.",
    "Không ai còn chắc {G} là người, hay là một điều luật của trời đất.",
    "Người kể chuyện ở tửu lâu thôi kể về {G}. Kể sao cũng thành nói bớt đi.",
    "Thời gian đi ngang chỗ {G} ngồi thì đi rất khẽ.",
  ];
  const LOIHD = [
    "Cả khu trọ chưa ai biết {G} tu luyện, chỉ thấy tiền điện phòng ấy hơi cao.",
    "Trong hội tu tiên trên mạng đã có người hỏi xin thông tin của {G}.",
    "Có người dựng clip giải thích vì sao {G} lên Kết Đan nhanh thế. Sai gần hết.",
    "{G} đi bộ ra quán phở, nửa con đường tự động nhường lối.",
    "Bản tin tối phải xin phép trước khi nhắc tên {G}.",
  ];
  const KIN = [
    "Thiên hạ chưa biết {G} là ai. Luyện Khí thì ra chợ ném hòn đá cũng trúng ba người.",
    "{G} đã Trúc Cơ mà ít người hay. Kẻ biết thì giữ kín, như giữ của để dành.",
    "Có một vị cao nhân không ai biết mặt. Người ta đoán đủ kiểu, chưa ai đoán trúng {G}.",
  ];
  const hoa = (s) => s.replace(/^\{G\}|([.!?] )\{G\}/g, (m, a) => (a || "") + "{H}");
  const noi = (s) => {
    const g = L().gt === "f" ? "nàng" : "hắn";
    return hoa(s).replace(/\{H\}/g, g[0].toUpperCase() + g.slice(1)).replace(/\{G\}/g, g);
  };
  const cau = (H.cau = () => {
    const l = L(),
      r = Math.min(19, l.r),
      t = W.T && W.T(),
      hd = l.bc === "hd" && t && t.g === 0;
    if ((l.danhvong || 0) + (l.acdanh || 0) < 10 + 6 * r) return noi(KIN[r === 0 ? 0 : r === 1 ? 1 : 2]);
    return noi((hd && LOIHD[r]) || LOI[r]);
  });
  const ld0 = Q.loiDon;
  Q.loiDon = function () {
    const a = ld0.apply(this, arguments).filter((x) => !/khắc trên bia đá đầu đường|^Thiên hạ chưa biết/.test(x));
    return [cau()].concat(a);
  };
  /* dòng nhỏ trên bản đồ: ngắn, và đổi khi danh vọng đổi */
  H.ngan = () => BAC[bac()][1] + (L().acdanh >= 40 ? ", tiếng dữ đồn xa" : "");

  /* ---------- chuyện đã qua: xếp theo cảnh giới ---------- */
  const rCua = (su) => {
    /* sổ cũ không ghi cảnh giới thì lần theo các dòng đột phá */
    let r = 0;
    return su.map((x) => {
      const m = /^(?:Đột phá|Phi thăng, bước vào) ([^,.]+)/.exec(x[1]),
        k = m ? D.R.indexOf(m[1].trim()) : -1;
      if (x[3] !== undefined) r = x[3];
      else if (k >= 0) r = k;
      return { t: x[0], x: x[1], n: x[2] || 0, r };
    });
  };
  H.nhom = (su) => {
    const o = [];
    rCua(su).forEach((x) => {
      const g = o[o.length - 1];
      if (!g || g.r !== x.r) return o.push({ r: x.r, d: [Object.assign({ l: 1 }, x)] });
      const c = g.d[g.d.length - 1];
      if (c.x === x.x) c.l++;
      else g.d.push(Object.assign({ l: 1 }, x));
    });
    /* cùng một cảnh giới mà bị xé làm nhiều khúc thì ghép lại */
    const q = [];
    o.forEach((g) => {
      const c = q.find((y) => y.r === g.r);
      if (c) c.d.push(...g.d);
      else q.push(g);
    });
    return q;
  };
  const luc = (x, sai) => (x.n ? "năm " + so(x.n) : sai ? "" : so(x.t) + " tuổi");
  H.bangSu = (U, su) => {
    const { esc } = U,
      a = H.nhom(su).reverse();
    /* sổ cũ mà mọi dòng cùng một tuổi (đã tắt già đi) thì con số ấy chẳng nói lên gì, bỏ đi cho đỡ rối */
    const dem = {};
    su.forEach((x) => { if (!x[2]) dem[x[0]] = (dem[x[0]] || 0) + 1; });
    const sai = (x) => dem[x.t] > 12 || x.t >= 1e5;
    return a
      .map((g, i) => {
        const cu = g.d.slice().reverse();
        let nh = null;
        const dong = cu
          .map((x) => {
            const k = luc(x, sai(x)),
              h = k !== nh ? k : "";
            nh = k;
            return "<li" + (k ? "" : ' class="kln"') + ">" + (k ? "<b>" + h + "</b>" : "") + "<span>" + esc(G.chu(x.x)) + (x.l > 1 ? " <em>" + x.l + " lần</em>" : "") + "</span></li>";
          })
          .join("");
        return '<details data-g="tts' + g.r + '"' + (i === 0 ? " open" : "") + "><summary>" + D.R[g.r] + "<em>" + g.d.length + '</em></summary><ul class="tsu">' + dong + "</ul></details>";
      })
      .join("");
  };

  /* ---------- đời trước ---------- */
  const LY = (k) => String(k.ly || "đã khuất");
  const NHO = [
    [14, "Sử sách chép riêng một quyển. Quyển ấy mỗi lần mở ra lại dày thêm vài trang."],
    [9, "Miếu thờ vẫn còn, khói hương vẫn còn. Ngươi có lần đi ngang, thấy tượng nặn chẳng giống mình."],
    [4, "Tửu lâu vẫn kể chuyện ấy vào những đêm mưa. Ngươi nghe, thấy quen mà không nhớ vì sao."],
    [2, "Có vài người già còn nhắc, rồi lắc đầu tiếc."],
    [0, "Không ai nhớ nữa. Cỏ trên mộ đã cao."],
  ];
  H.kiepTruoc = (U) => {
    const a = (S().W.kiep || []).slice(-3).reverse();
    if (!a.length) return "";
    const { esc } = U,
      n = (S().W.kiep || []).length;
    return (
      '<h3>Đời trước để lại</h3><div class="ds dtr">' +
      a.map((k, i) => U.kh((i === 0 ? "Vừa rồi: " : "") + esc(k.ten), D.R[k.r] + ", " + so(k.tuoi) + " tuổi, " + esc(LY(k)) + ". " + NHO.find((x) => k.r >= x[0])[1])).join("") +
      "</div>" +
      (n > 3 ? '<p class="gt">Còn ' + (n - 3) + " đời xa hơn, xem trong Sưu tập.</p>" : "")
    );
  };

  /* ---------- bảng Tiếng tăm ---------- */
  H.dau = () => {
    const l = L(),
      v = Math.round(l.danhvong || 0),
      i = bac(),
      ke = BAC[i + 1],
      a = BAC[i][0];
    return (
      '<div class="ttd"><b>' + BAC[i][1] + "</b><span>" + (ke ? "Danh vọng " + so(v) + ", thêm " + so(ke[0] - v) + " nữa thì " + ke[1].toLowerCase() : "Danh vọng " + so(v)) + '</span><u><i style="transform:scaleX(' + (ke ? Math.max(0.02, (v - a) / (ke[0] - a)).toFixed(3) : 1) + ')"></i></u>' +
      ((l.acdanh || 0) > 0 ? '<small class="du">Ác danh ' + so(Math.round(l.acdanh)) + (l.acdanh >= 40 ? ", cổng thành có dán tranh" : "") + "</small>" : "") +
      (v > 80 ? "<small>Có tiếng nên mua đồ được bớt một phần mười.</small>" : "") +
      "</div>"
    );
  };

  const ui = function (U) {
    const ch0 = U.TO.chuong;
    U.TO.chuong = function () {
      const r = ch0.apply(this, arguments);
      r[0] = "Tiếng tăm";
      /* đại chiến đã nằm ở mục Sắp tới thì khỏi nhắc lại bên dưới, chỉ giữ số liệu */
      r[1] = r[1].replace(/<p class="gt">Đại chiến: ((?:(?!<\/p>).)*)<\/p>/, (m, x) => (/<li>Đại chiến /.test(r[1]) ? "" : m)).replace(/(<li>Đại chiến [^<]*)(<\/li>)/, (m, x, y) => { const t = W.T && W.T(), A = t && t.dc && W.pheId(t.dc.a), B = A && W.pheId(t.dc.b); return A && B ? x + "<small>Thế lực " + A.luc + " chọi " + B.luc + ", đã đánh " + t.dc.tran + " trận</small>" + y : m; });
      r[1] = H.dau() + r[1].replace(/§SU§/, () => '<h3>Đời này đã đi qua</h3><div class="ttsu">' + H.bangSu(U, L().su || []) + "</div>" + H.kiepTruoc(U));
      return r;
    };
  };
  (root.TKMOD = root.TKMOD || []).push(ui);
  root.TKTT = H;
  if (typeof module !== "undefined") module.exports = H;
})(typeof window !== "undefined" ? window : globalThis);
