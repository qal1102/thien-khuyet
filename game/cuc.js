/* Thiên Khuyết: mưu cục. Có kẻ đứng sau, có tay trong, có dấu hiệu rải trong những việc thường ngày.
   Người chơi gom dấu hiệu, so với ba người bị nghi, rồi lật mặt. Đúng thì phản đòn, sai thì mất người tốt.
   Dùng lại tông môn, gia tộc, kẻ thù truyền kiếp, xuất thân và sở thích đã có. Ngươi cũng bày cục được. */
(function (root) {
  const G = root.TKG || require("./engine.js"),
    W = root.TKW || require("./gioi.js"),
    X = root.TKX || require("./truyen.js"),
    C = root.TKC || require("./chuyen.js");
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
    lvTa = () => L().r * 4 + L().t,
    kq = (...a) => G.kq(...a),
    f = W.f,
    hang = (c) => S().hang.push(c),
    ghiSo = (t, ch) => (root.TKNP ? root.TKNP.ghi(t, ch) : W.tin(t, 1)),
    ngo = (n) => {
      const v = (L().v17 = L().v17 || { ngo: 0 });
      v.ngo = (v.ngo || 0) + n;
    };
  const M = () => (L().mc = L().mc || { xong: 0, sai: 0, nghi: 0 });
  H.M = M;
  const cuc = () => L().mc && L().mc.c;
  const V15 = () => root.TKV15;
  const VIEC = (k) => (root.TKTM && root.TKTM.VIEC && root.TKTM.VIEC[k] ? root.TKTM.VIEC[k][0].toLowerCase() : "bế quan");
  const nguoi = (id) => (/^d\d/.test(id) ? (L().de || []).find((d) => d.id === id && !d.chet) : W.ngId(id));
  const laDe = (p) => p && /^d\d/.test(p.id);

  /* ---------- nét nhận dạng của một người ---------- */
  const XTEN = { nong: "nhà nông", theGia: "thế gia", coNhi: "trẻ mồ côi", tanTu: "tán tu", pheDo: "người bị đuổi khỏi sư môn", diet: "hậu nhân tông môn đã diệt", buon: "nhà buôn", thuSinh: "thư sinh", thoRen: "thợ rèn", thoSan: "thợ săn", yNu: "nhà thuốc", caNuong: "trà lâu", tieuSu: "chùa núi", linhBinh: "lính cũ", thamTu: "bộ khoái", laiDo: "dân sông nước", anMay: "ăn mày", hoangToc: "hoàng tộc" };
  const TTEN = { ruou: "rượu", tra: "trà", co: "cờ", hoa: "hoa cỏ", sach: "sách cổ", kiem: "kiếm", ngot: "đồ ngọt", dan: "đàn hát", tien: "tiền", thu: "thú nhỏ", hoaTrang: "phấn son", thit: "thịt nướng" };
  const net = (p) => {
    if (!p) return {};
    if (laDe(p)) return { gt: p.gt || "m", tinh: p.tinh, viec: p.viec || "tu" };
    V15() && V15().hoXT(p);
    return { gt: p.gt, tam: p.tam, xt: p.xt, thich: p.thich, o: p.o };
  };
  const TINHD = (k) => ((X.TINHDE[k] || ["Khó đoán"])[0] || "").toLowerCase();
  const CHU = {
    gt: (v) => (v === "f" ? "nữ" : "nam"),
    tam: (v) => "tính " + ((C.TAM[v] || ["khó đoán"])[0] || "").toLowerCase(),
    xt: (v) => "gốc " + (XTEN[v] || "không rõ"),
    thich: (v) => "mê " + (TTEN[v] || "của lạ"),
    o: (v) => "ở " + ((W.noiId(v) || {}).ten || "nơi xa"),
    tinh: (v) => "tính " + TINHD(v),
    viec: (v) => "lo việc " + VIEC(v),
  };
  const DAU = {
    gt: (v) => (v === "f" ? pick(["Dấu giày in trên bùn sau vách nhỏ và nhẹ. Kẻ rình là nữ.", "Người bán hàng nhớ ra: kẻ mua giấy viết thư là một nữ nhân che mặt."]) : pick(["Dấu giày sau vách to bản, gót lún sâu. Kẻ rình là nam.", "Lão lái đò kể đêm ấy chở một nam nhân đội nón sụp, không nói câu nào."])),
    tam: (v) => ({ nghia: "Kẻ đưa tin trả lại tiền thừa cho đứa nhỏ chạy việc. Người làm chuyện xấu mà vẫn nghĩa hiệp, lạ thật.", tham: "Kẻ ấy đòi thêm ba lượng mới chịu nói. Người này tham tài.", lanh: "Người gặp kẻ đó chỉ nhớ một điều: lạnh như đá, ba câu không quá chín chữ.", ngao: "Trong thư có câu tự khen mình tới hai lần. Kẻ viết kiêu ngạo.", gian: "Cùng một chuyện mà kẻ ấy kể với hai người thành hai kiểu. Rất xảo quyệt.", hien: "Ai cũng bảo kẻ ấy hiền lành, dễ thương, nên không ai để ý.", si: "Mặt sau lá thư có một câu thơ tình viết dở. Kẻ viết là người si tình.", cuong: "Vách gỗ chỗ hẹn thủng một lỗ bằng nắm đấm. Kẻ ấy hiếu chiến." }[v] || "Kẻ ấy che giấu rất khéo."),
    xt: (v) => "Nút buộc thư thắt theo lối của " + (XTEN[v] || "người phương xa") + ". Thói quen từ nhỏ, có giấu cũng không được.",
    thich: (v) => "Mẩu giấy cháy dở còn lưu lại một thứ mùi. Kẻ cầm nó mê " + (TTEN[v] || "của lạ") + ".",
    o: (v) => "Loại giấy này chỉ có người ở " + ((W.noiId(v) || {}).ten || "nơi xa") + " mới dùng.",
    tinh: (v) => "Đứa quét sân kể: người lẻn ra ngoài đêm ấy tính " + TINHD(v) + ", nó nhận ra qua cách nói.",
    viec: (v) => "Trên then cửa dính bụi của chỗ " + VIEC(v) + ". Kẻ lẻn ra vừa từ đó tới.",
  };
  H.net = net;

  /* ---------- dựng một cục ---------- */
  const KIEU = {
    kho: { ten: "Nội gián trong tông", mo: "Có kẻ trong tông đưa tin ra ngoài.", hai: "Kho tông hụt một khoản mà sổ không ghi.", cuoi: "Đêm không trăng, cổng sau mở toang từ bên trong. Đuốc của người lạ đã lên tới lưng núi." },
    vu: { ten: "Kẻ đổ tội", mo: "Có kẻ đang dựng chuyện để cả thiên hạ quay lưng với ngươi.", hai: "Phố chợ rỉ tai nhau một chuyện xấu ngươi chưa từng làm.", cuoi: "Người của mấy phái vây quanh chỗ ngươi ở, tay cầm chứng cứ mà ngươi mới thấy lần đầu." },
    phuc: { ten: "Mồi nhử", mo: "Có kẻ báo đường đi nước bước của ngươi cho người khác.", hai: "Túi đồ gửi nhà quen bị ai đó lục qua.", cuoi: "Con đường quen hôm nay không có tiếng chim. Hai bên vách đá, cung đã giương sẵn." },
    doc: { ten: "Chén thuốc lạ", mo: "Có kẻ đang bỏ thứ gì đó vào đồ ăn thức uống của ngươi, mỗi ngày một ít.", hai: "Sáng dậy tay run, khí huyết trồi sụt. Con cá trong chậu nước rửa mặt nổi bụng trắng.", cuoi: "Tiệc rượu, đèn sáng, ai cũng cười. Chén đặt trước mặt ngươi sóng sánh một vòng xanh mà chỉ người từng nếm mới nhìn ra. Ngoài cửa, tiếng giày nhiều hơn số khách mời." },
    trao: { ten: "Tráo phượng thay gà", mo: "Có kẻ đang tráo đồ của ngươi, từng món một, bằng đồ giả làm rất khéo.", hai: "Ngươi gõ thử một món trong túi. Tiếng kêu đục. Đồ thật đã đi đâu mất.", cuoi: "Pháp bảo trong tay ngươi nứt ra ngay lúc cần nó nhất. Trên sườn dốc, có người giơ món đồ thật lên cho ngươi nhìn." },
    ly: { ten: "Gió thổi bên gối", mo: "Có kẻ rót lời vào tai người thân tín của ngươi, câu nào cũng đúng một nửa.", hai: "Người thân tín của ngươi dạo này ít nói. Hỏi thì bảo không có gì, mà bát cơm đặt xuống mạnh tay hơn.", cuoi: "Cửa mở. Người bước vào là người ngươi tin nhất, tay cầm kiếm, mắt đỏ. Sau lưng người ấy, kẻ bày chuyện chắp tay đứng xem." },
    doi: { ten: "Kẻ đội lốt", mo: "Một người quanh ngươi đã không còn là người ấy. Mèo trong nhà bỏ đi, và gương hễ gặp mặt đó là mờ.", hai: "Đêm qua có tiếng nhai trong gian bếp trống. Sáng ra bát đũa sạch bong, xếp ngược.", cuoi: "Nó thôi giả vờ. Lớp da mặt trượt xuống như khăn ướt, bên dưới là ba kẻ nữa, chen nhau trong một thân người." },
  };
  /* mỗi lần phá hoại kể một cách khác, khỏi đọc lại câu cũ */
  const HAI = {
    kho: ["Hai xe dược liệu gửi đi buổi sáng, tới nơi chỉ còn một. Sổ giao nhận đủ cả hai chữ ký.", "Khoá kho không bị cạy. Người vào đêm qua có chìa."],
    vu: ["Một phong thư nặc danh được dán ở cổng chợ, kể tội ngươi. Chữ xấu, nhưng kể có ngày có tháng.", "Ông chủ quán quen đẩy trả ngươi tiền rượu, bảo từ nay đừng ghé nữa. Hỏi thì ông ta nhìn chỗ khác."],
    phuc: ["Quán trọ ngươi định ngủ đêm nay đã có người hỏi thăm ngươi từ hôm qua.", "Trên cây ven đường có một nhát dao khắc mới, chỉ đúng hướng ngươi đi."],
    doc: ["Ngươi vận công tới nửa chừng thì tắc. Nhổ ra một ngụm nước bọt, có vị tanh của đồng.", "Con mèo liếm chén thuốc thừa của ngươi, ngủ ba ngày không dậy."],
    trao: ["Lọ đan mới mở đã nhạt mùi. Vị bên trong là bột gạo nhuộm màu.", "Dây buộc túi đồ thắt ngược chiều tay ngươi."],
    ly: ["Có người gửi tới nhà ngươi một chiếc khăn lạ, không đề tên. Người thân của ngươi mở ra trước.", "Bữa cơm ba câu thì hai câu hỏi dò. Ai đó đã kể trước một phiên bản khác."],
    doi: ["Người ấy quên mất tên đứa em ruột, rồi cười xoà bảo dạo này đãng trí.", "Trời nắng gắt mà người ấy đứng giữa sân không đổ bóng. Ngươi dụi mắt thì bóng lại có."],
  };

  /* không lặp lại kiểu vừa gặp */
  const chonK = (a) => {
    const c = M().truoc || [], b = a.filter((x) => !c.includes(x)), k = pick(b.length ? b : a);
    M().truoc = c.concat(k).slice(-3);
    return k;
  };
  function dungCuc() {
    const l = L(),
      t = T();
    if (!t || t.bc) return false;
    const de = (l.de || []).filter((d) => !d.chet && !d.nv && d.tuoi >= 16 && d.gt && d.tinh);
    let ng,
      k;
    if (l.tm && de.length >= 3 && may(60)) {
      k = chonK(["kho", "kho", "doc", "doi", "trao"]);
      ng = de.slice();
    } else {
      ng = t.ng.filter((p) => !p.chet && !p.tucdich && !p.q && !p.dt && !p.dn && !l.lu.includes(p.id) && p.tu >= 18 && W.qh(p) >= 8);
      if (ng.length < 3) ng = ng.concat(t.ng.filter((p) => !p.chet && !p.tucdich && !p.q && !p.dt && !p.dn && !ng.includes(p) && !l.lu.includes(p.id) && p.tu >= 18 && W.qh(p) > -15).slice(0, 6));
      k = chonK(["vu", "phuc", "doc", "trao", "ly", "doi"]);
    }
    if (ng.length < 3) return false;
    for (let lan = 0; lan < 40; lan++) {
      const g = pick(ng),
        a = ng.filter((p) => p !== g).sort(() => rnd() - 0.5).slice(0, 2),
        n = net(g),
        khoa = Object.keys(n).filter((x) => n[x]);
      const loai = a.map((p) => khoa.filter((x) => net(p)[x] !== n[x]));
      if (loai.some((x) => !x.length)) continue;
      const k1 = pick(loai[0]),
        k2 = pick(loai[1].filter((x) => x !== k1).length ? loai[1].filter((x) => x !== k1) : loai[1]);
      const them = khoa.filter((x) => x !== k1 && x !== k2);
      const dau = [...new Set([k1, k2, ...(them.length ? [pick(them)] : [])])].sort(() => rnd() - 0.5);
      const kt = l.v4 && l.v4.kt && W.ngId(l.v4.kt.id),
        ph = t.phe.filter((q) => !q.diet && q.qh < 5 && q.luc > 15).sort((x, y) => x.qh - y.qh)[0],
        lb = k === "kho" && G.langBang && G.langBang().find((x) => !x.mat && !x.minh);
      const v9 = l.v19 && l.v19.td,
        td = v9 && !v9.chet && !v9.ban && W.ngId(v9.id);
      const chu = td && !td.chet && may(55) ? { ten: td.ten, id: td.id } : kt && !kt.chet && may(55) ? { ten: kt.ten, id: kt.id } : lb ? { ten: lb.ten, lb: 1 } : ph ? { ten: ph.ten, phe: ph.id } : { ten: "một kẻ giấu mặt" };
      /* cất nét của từng người lúc bắt đầu, để người ta có đổi chỗ ở thì dấu hiệu vẫn khớp */
      M().c = { k, ai: g.id, ng: [g, ...a].sort(() => rnd() - 0.5).map((p) => p.id), net: Object.fromEntries([g, ...a].map((p) => [p.id, net(p)])), ten: Object.fromEntries([g, ...a].map((p) => [p.id, p.ten])), dau, co: [], b: 0, toi: l.luot + ri(2, 4), chu };
      return true;
    }
    return false;
  }
  H.dungCuc = dungCuc;

  /* ---------- dấu hiệu rải trong việc thường ngày ---------- */
  const nhatDau = () => {
    const c = cuc();
    if (!c || !c.san || !c.dau.length) return null;
    const k = c.dau.shift(),
      v = c.net[c.ai][k],
      cau = DAU[k](v);
    c.san = 0;
    c.co.push([k, v, cau]);
    return cau;
  };
  const them = (r) => {
    if (!r || r.k !== "kq" || !cuc() || !cuc().san || !may(62)) return r;
    const d = nhatDau();
    if (d) {
      r.txt = (r.txt || "") + " " + pick(["Lúc ra về, ngươi để ý một chuyện. ", "Có một chi tiết làm ngươi dừng lại. ", "Giữa câu chuyện, ngươi nghe được một điều. "]) + d;
      r.ch = (r.ch || []).concat([["Dấu hiệu mới, xem trong Sổ việc", 1]]);
    }
    return r;
  };
  ["traLau", "troNg", "quanTro", "v15khach", "v16don", "v15ruou", "v16het", "san", "haiLuom", "baiPhong", "ngheGiang", "thamDo", "v16chao", "v17hai", "v15doi"].forEach((k) => {
    const g = f[k];
    if (g)
      f[k] = function () {
        return them(g.apply(this, arguments));
      };
  });

  /* ---------- từng bước của cục ---------- */
  function buoc() {
    const l = L(),
      m = M(),
      c = m.c,
      t = T();
    if (!t || t.bc) return;
    if (!c) {
      if (l.r >= 1 && l.luot > 24 && l.luot >= (m.nghi || 0) && may(22)) {
        if (!dungCuc()) m.nghi = l.luot + 8;
      }
      return;
    }
    if (!nguoi(c.ai)) {
      delete m.c;
      m.nghi = l.luot + 14;
      if (c.co.length) ghiSo("Kẻ ngươi nghi đã không còn. Đường dây của " + c.chu.ten + " đứt giữa chừng.", []);
      return;
    }
    c.ng = c.ng.filter((id) => nguoi(id) || id === c.ai);
    if (l.luot < c.toi) return;
    c.b++;
    c.toi = l.luot + ri(2, 4);
    if (c.b === 1) {
      c.san = 1;
      hang({ k: "kq", tn: 1, lon: 1, bg: "muagat", txt: pick(["Lá trà trong chén xoay ngược một vòng rồi mới chìm. ", "Con chó già ở cổng sủa vào chỗ không có ai. ", "Có người hỏi thăm ngươi ở ba nơi khác nhau, cùng một ngày. "]) + KIEU[c.k].mo + " Ngươi ghi ba cái tên vào sổ: " + c.ng.map((id) => c.ten[id]).join(", ") + ".", ch: [["Mưu cục: " + KIEU[c.k].ten + ". Đi lại, trò chuyện sẽ nhặt được dấu hiệu", 0]] });
    } else if (c.b === 2 || c.b === 4) {
      if (c.san && c.dau.length) {
        const d = nhatDau();
        ghiSo("Người của ngươi báo về. " + d, [["Dấu hiệu mới", 1]]);
      }
      if (c.dau.length) c.san = 1;
      if (c.b === 4) hai1(c);
    } else if (c.b === 3) {
      if (c.san && c.dau.length) ghiSo("Người của ngươi báo về. " + nhatDau(), [["Dấu hiệu mới", 1]]);
      if (c.dau.length) c.san = 1;
      hai1(c);
    } else if (c.b === 5) {
      while (c.dau.length && c.co.length < 2) {
        c.san = 1;
        ghiSo("Người của ngươi báo về. " + nhatDau(), [["Dấu hiệu mới", 1]]);
      }
      hang({
        k: "chon", tn: 1, lon: 1, bg: "loi",
        txt: "Chim đưa tin rơi xuống sân, chân buộc mảnh giấy trắng. Chuyện sắp tới nơi rồi. Trong sổ có " + c.co.length + " dấu hiệu, ba cái tên. Phải lật mặt kẻ đó trước khi " + c.chu.ten + " ra tay.",
        lua: [["Mở sổ, chỉ tên ngay", c.co.length + " dấu hiệu trong tay", "mcMo", []], ["Chờ thêm chút nữa", "Vài lượt nữa là hết đường lui", "mcCho", []]],
      });
    } else cuoi(c);
  }
  /* người thân tín nhất còn sống, không nằm trong ba cái tên */
  const than = (c) => {
    const l = L(), t = T(), a = (l.lu || []).concat(l.ban ? [l.ban] : []).map((id) => W.ngId(id)).filter((p) => p && !p.chet && !c.net[p.id]);
    if (a.length) return a[0];
    return t.ng.filter((p) => !p.chet && !p.q && !c.net[p.id] && p.tu >= 18 && W.qh(p) >= 25).sort((x, y) => W.qh(y) - W.qh(x))[0];
  };
  const hai1 = (c) => {
    const l = L();
    let ch;
    if (c.k === "kho" && l.tm) {
      const x = Math.round((l.tm.kho || 0) * 0.18);
      l.tm.kho = Math.max(0, (l.tm.kho || 0) - x);
      ch = [["Quỹ tông −" + so(x), 0]];
    } else if (c.k === "vu") {
      l.danhvong = Math.max(0, l.danhvong - 8);
      ch = [["Danh vọng −8", 0]];
    } else if (c.k === "doc") {
      l.mau = Math.max(0.3, l.mau - 0.25);
      l.danDoc = Math.min(100, (l.danDoc || 0) + 12);
      ch = [["Máu −25%, đan độc +12", 0]];
    } else if (c.k === "trao") {
      const m = (l.tui || []).filter((y) => y.cong > 0 && !y.bm && !y.khoa).sort((a, b) => b.cong - a.cong)[0], nl = Object.keys(l.nl || {}).filter((y) => l.nl[y] > 2)[0];
      if (m) { m.cong--; ch = [[m.ten + " tụt một bậc cường hoá", 0]]; }
      else if (nl) { const n = Math.ceil(l.nl[nl] / 3); l.nl[nl] -= n; ch = [["Mất " + n + " phần nguyên liệu", 0]]; }
      else { const x = Math.round(l.lt * 0.08); l.lt -= x; ch = [["Mất " + so(x) + " linh thạch", 0]]; }
    } else if (c.k === "ly") {
      const p = than(c);
      if (p) { W.themQh(p, -14); ch = [[p.ten + " xa cách, hảo cảm −14", 0]]; }
      else { l.danhvong = Math.max(0, l.danhvong - 6); ch = [["Danh vọng −6", 0]]; }
    } else if (c.k === "doi") {
      l.xp = Math.max(0, l.xp - 6);
      ch = [["Ngủ không yên, tu vi −6", 0]];
    } else {
      const x = Math.round(l.lt * 0.08);
      l.lt -= x;
      ch = [["Mất " + so(x) + " linh thạch", 0]];
    }
    {
      const h = [KIEU[c.k].hai].concat(HAI[c.k] || []);
      c.hn = (c.hn || 0) + 1;
      ghiSo(h[(c.hn - 1) % h.length], ch);
    }
  };
  function cuoi(c) {
    const l = L(), kd = c.ten[c.ai];
    const them2 = {
      doc: [["Uống cạn, vận công ép độc ra đầu ngón tay", "Máu còn " + Math.round(l.mau * 100) + "%, cần từ 60%", "mcRieng", ["uong"], l.mau < 0.6 ? 1 : 0], ["Cười, đổi chén với " + kd, "Tuỳ khí vận và mị lực", "mcRieng", ["doi"]]],
      trao: [["Ném đồ giả xuống, đánh bằng tay không", "Trận lớn, thắng thì lấy lại đồ và thêm một món", "mcDanh", []]],
      ly: [["Đưa sổ nghi vấn cho người ấy đọc", c.co.length + " dấu hiệu trong sổ", "mcRieng", ["doc"]]],
      doi: [["Soi gương vào mặt nó", "Kẻ thật có thể vẫn còn sống", "mcRieng", ["guong"]]],
    }[c.k];
    if (them2) {
      hang({ k: "chon", tn: 1, lon: 1, bg: { doc: "baithi", trao: "vankiem", ly: "nhacu", doi: "mo" }[c.k], txt: KIEU[c.k].cuoi + (c.k === "ly" ? " Là " + kd + "." : c.k === "doi" ? "" : " Trong đám ấy có " + kd + ", không dám nhìn thẳng vào ngươi."), lua: them2.concat(c.k === "trao" ? [] : [["Đánh ra", "Trận lớn", "mcDanh", []]], [["Mở đường máu mà rút", "Mất nhiều, giữ được mạng", "mcRut", []]]) });
      c.b = 9;
      c.toi = l.luot + 99;
      return;
    }
    hang({ k: "chon", tn: 1, lon: 1, bg: "loi", txt: KIEU[c.k].cuoi + " Lẫn trong đám người ấy là " + c.ten[c.ai] + ", không dám nhìn thẳng vào ngươi.", lua: [["Đánh ra", "Trận lớn", "mcDanh", []], ["Mở đường máu mà rút", "Mất nhiều, giữ được mạng", "mcRut", []]] });
    c.b = 9;
    c.toi = L().luot + 99;
  }
  G.mcMo = () => moLat();
  const moLat = () => {
    const c = cuc();
    if (!c) return kq("Trong sổ không còn gì.", []);
    S().canh = {
      k: "chon", bg: "tamphu",
      txt: "Ngươi trải sổ ra dưới đèn. " + (c.co.length ? c.co.map((x) => x[2]).join(" ") : "Chưa có dấu hiệu nào.") + " Ai trong ba người?",
      lua: c.ng.map((id) => [c.ten[id], moTa(c, id), "mcLat", [id]]).concat([["Gấp sổ lại", "Chưa đủ chắc", "mcCho", []]]),
    };
    return S().canh;
  };
  const moTa = (c, id) => Object.keys(c.net[id]).map((k) => (c.net[id][k] ? CHU[k](c.net[id][k]) : "")).filter(Boolean).join(", ").replace(/^./, (x) => x.toUpperCase());
  G.mcCho = () => kq("Ngươi tắt đèn, ngồi thêm một lúc trong bóng tối.", []);
  /* bỏ tiền dò thêm một dấu hiệu */
  G.mcDo = () => {
    const l = L(),
      c = cuc(),
      g = Math.round(90 * gia());
    if (!c || !c.dau.length || l.lt < g || c.doL === l.luot) return null;
    l.lt -= g;
    c.doL = l.luot;
    c.san = 1;
    const d = nhatDau();
    G.luot(undefined, { im: 1 });
    return kq("Ngươi thả người đi dò. Ba hôm sau có câu trả lời. " + d, [["Mất " + so(g) + " linh thạch", 0], ["Dấu hiệu mới", 1]]);
  };
  G.mcLat = (id) => {
    const l = L(),
      m = M(),
      c = m.c;
    if (!c) return kq("Chuyện đã qua.", []);
    const p = nguoi(id);
    if (id !== c.ai) {
      m.sai++;
      c.ng = c.ng.filter((x) => x !== id);
      c.toi = Math.min(c.toi, l.luot + 2);
      if (laDe(p)) {
        p.trung = Math.max(0, (p.trung || 0) - 60);
        l.de.forEach((d) => d !== p && (d.trung = Math.max(0, (d.trung || 0) - 6)));
      } else if (p) {
        W.themQh(p, -90);
        p.nghia = 0;
      }
      Q.tc && Q.tc("tin", -6);
      return kq(c.ten[id] + " đứng lặng giữa sân, nhìn từng người một, cuối cùng nhìn ngươi. \"Ta theo ngươi từng ấy năm.\" Rồi " + (p && p.gt === "f" ? "nàng" : "hắn") + " tháo thẻ bài đặt xuống đất. Kẻ thật sự vẫn đứng đâu đó trong đám đông.", [["Lật nhầm người, " + c.ten[id] + " lạnh lòng", 0], ["Kẻ kia đã động, sắp ra tay", 0]]);
    }
    if (c.k === "doi")
      return (S().canh = {
        k: "chon", bg: "mo",
        txt: "Ngươi đọc từng dấu hiệu một. Tới dấu hiệu cuối, " + c.ten[id] + " nghiêng đầu, nghiêng quá mức một cái cổ nghiêng được. \"Ta bắt chước chưa giống chỗ nào?\" Giọng vẫn là giọng người quen.",
        lua: [["Chém ngay", "Nó chết, người thật chưa chắc tìm được", "mcXu", ["giet"]], ["Hỏi người thật ở đâu", "Dấu hiệu càng nhiều càng dễ ép nó khai", "mcRieng", ["guong"]], ["\"Giống lắm. Ở lại đi.\"", "Giữ nó bên mình, để nó đội lốt kẻ khác", "mcXu", ["nguoc"]]],
      });
    return (S().canh = {
      k: "chon", bg: "vankiem",
      txt: "Ngươi đọc từng dấu hiệu một. Tới dấu hiệu cuối, " + c.ten[id] + " thôi chối. \"" + pick(["Hắn giữ người nhà ta.", "Ta nợ hắn một mạng từ trước khi gặp ngươi.", "Hắn trả nhiều hơn. Chỉ vậy thôi."]) + "\" Người đứng sau là " + c.chu.ten + ".",
      lua: [["Xử trước mặt mọi người", "Ai cũng biết phép tắc. Danh vọng tăng", "mcXu", ["giet"]], ["Thả về, bắt đưa tin giả", c.chu.ten + " trả giá đắt", "mcXu", ["nguoc"]], ["Cởi trói, rót cho chén trà", "Mất ít, có khi được một người thật lòng", "mcXu", ["tha"]]],
    });
  };
  const xongCuc = (cho) => {
    const m = M();
    delete m.c;
    m.nghi = L().luot + (cho || ri(22, 34));
  };
  const danhChu = (c, n) => {
    if (c.chu.phe) {
      const q = W.pheId(c.chu.phe);
      if (q) q.luc = Math.max(0, q.luc - n);
    } else if (c.chu.lb) {
      const x = G.langBang().find((y) => y.ten === c.chu.ten);
      if (x) x.luc = Math.max(0, x.luc - n);
    } else if (c.chu.id) {
      const p = W.ngId(c.chu.id);
      if (p && p.lv > 1 && n > 12) p.lv = Math.max(0, p.lv - 1);
    }
  };
  G.mcXu = (k) => {
    const l = L(),
      m = M(),
      c = m.c;
    if (!c) return kq("Chuyện đã qua.", []);
    const p = nguoi(c.ai),
      ten = c.ten[c.ai];
    m.xong++;
    ngo(1);
    G.ghi("Lật mặt " + ten + ", tay trong của " + c.chu.ten + ".");
    const ch = [["Phá mưu cục thứ " + m.xong, 1], ["Ngộ +1", 1]];
    if (k === "giet") {
      if (laDe(p)) l.de = l.de.filter((d) => d !== p);
      else if (p) W.chetNg(p, "bị xử trước đám đông", 1);
      if (l.tm) l.tm.danh = (l.tm.danh || 0) + 8;
      Q.tc && Q.tc("thien", -5);
      danhChu(c, 10);
      ch.push(...G.ap("danhvong+14 xp+40"));
      xongCuc();
      return kq("Kiếm hạ xuống giữa trưa. Không ai nói gì suốt bữa cơm hôm ấy. Từ đó cổng sau khoá hai lần, không cần ai nhắc.", ch);
    }
    if (k === "nguoc") {
      danhChu(c, 28);
      if (laDe(p)) p.trung = kep((p.trung || 0) - 20, 15, 100);
      const g = Math.round(420 * gia());
      ch.push(...G.ap("xp+30 do:r1"));
      l.lt += g;
      ch.push(["Thu của " + c.chu.ten + " " + so(g) + " linh thạch", 1], [c.chu.ten + " mắc lừa, thiệt hại nặng", 1]);
      Q.tc && Q.tc("tin", -4);
      xongCuc();
      return kq(ten + " mang về một tin sai đúng một chữ. " + c.chu.ten + " dốc hết người vào hẻm núi trống, còn kho của họ thì ngươi đang đứng bên trong.", ch);
    }
    if (laDe(p)) p.trung = 92;
    else if (p) {
      W.themQh(p, 60);
      p.nghia = 1;
    }
    danhChu(c, 12);
    Q.tc && Q.tc("thien", 7);
    ch.push(...G.ap("danhvong+5 xp+30"), [ten + " từ nay thật lòng", 1]);
    xongCuc();
    return kq("Chén trà nguội rồi " + ten + " mới uống. Uống xong thì quỳ xuống, kể hết: bao nhiêu người, đường nào, hẹn hôm nào. \"Người ta mua được tin của ta, không ai rót trà cho ta.\"", ch);
  };
  /* cách gỡ riêng của từng kiểu, không phải lúc nào cũng rút kiếm */
  G.mcRieng = (k) => {
    const l = L(), c = cuc();
    if (!c) return kq("Chuyện đã qua.", []);
    const ten = c.ten[c.ai], p = nguoi(c.ai), xong = (txt, ch) => { M().xong++; ngo(1); danhChu(c, 16); xongCuc(); G.ghi("Phá cục " + KIEU[c.k].ten.toLowerCase() + " của " + c.chu.ten + "."); return kq(txt, [["Phá mưu cục thứ " + M().xong, 1], ["Ngộ +1", 1]].concat(ch)); };
    if (k === "uong") {
      l.mau = Math.max(0.1, l.mau - 0.35);
      if (laDe(p)) l.de = l.de.filter((d) => d !== p); else if (p) W.themQh(p, -90);
      return xong("Ngươi uống cạn, đặt chén xuống, rồi đặt ngón tay lên bàn. Từng giọt đen rỉ ra từ đầu móng, ăn thủng mặt gỗ. Cả phòng im. " + ten + " quỳ xuống trước khi có ai kịp gọi tên.", [["Máu −35%", 0], ...G.ap("danhvong+16 xp+45 hp+2")]);
    }
    if (k === "doi") {
      const a = G.st(), tl = kep(46 + a.van * 0.5 + a.mi * 0.6 + c.co.length * 6, 15, 92);
      if (may(tl)) {
        if (laDe(p)) l.de = l.de.filter((d) => d !== p); else if (p) W.chetNg(p, "uống chén rượu của chính mình", 1);
        return xong("\"Chén của ngươi vơi hơn, đổi cho công bằng.\" " + ten + " cầm chén, tay không run, chỉ có mặt là trắng. Khách khứa giơ chén chờ. Hắn uống, vì không uống thì cũng chết.", G.ap("danhvong+10 xp+40"));
      }
      l.mau = Math.max(0.12, l.mau - 0.5);
      return G.mcDanh();
    }
    if (k === "doc") {
      const q = than(c), tl = kep(25 + c.co.length * 22 + (q ? W.qh(q) * 0.2 : 0), 20, 96);
      if (may(tl)) {
        if (q) W.themQh(q, 45);
        if (laDe(p)) l.de = l.de.filter((d) => d !== p); else if (p) W.themQh(p, -100);
        return xong((q ? q.ten : "Người ấy") + " đọc rất chậm, đọc tới dấu hiệu cuối thì mũi kiếm quay sang phía khác. " + ten + " lùi một bước, đụng phải cửa đã khoá.", [[(q ? q.ten : "Người ấy") + " tin ngươi hơn trước", 1]].concat(G.ap("danhvong+6 xp+40")));
      }
      if (q) W.themQh(q, -60);
      l.mau = Math.max(0.2, l.mau - 0.3);
      xongCuc(16);
      return kq("Dấu hiệu trong sổ không đủ. Người ấy gập sổ lại, đặt lên bàn, chém một kiếm vào vai ngươi rồi đi, để lại câu: \"Ta từng tin ngươi hơn thế này.\"", [["Máu −30%", 0], [(q ? q.ten : "Người thân tín") + " bỏ đi", 0]]);
    }
    /* gương: kẻ đội lốt lộ hình, người thật được tìm về */
    const chac = c.co.length >= 2 || may(55);
    if (chac) {
      if (laDe(p)) p.trung = Math.min(100, (p.trung || 50) + 30); else if (p) { W.themQh(p, 50); p.nghia = 1; }
      return xong("Trong gương không có mặt, chỉ có một cái lỗ hình mặt người. Nó gào lên, tan thành một vũng áo. Hai ngày sau, ngươi đào được " + ten + " thật trong giếng cạn sau vườn, còn thở, tay vẫn nắm chặt mảnh thẻ bài của ngươi.", [[ten + " thật đã về, nợ ngươi một mạng", 1]].concat(G.ap("xp+50 danhvong+8 do:r")));
    }
    l.mau = Math.max(0.2, l.mau - 0.25);
    return G.mcDanh();
  };
  G.mcRut = () => {
    const l = L(),
      c = cuc(),
      m = Math.round(l.lt * 0.22);
    l.lt -= m;
    l.mau = Math.min(l.mau, 0.45);
    l.danhvong = Math.max(0, l.danhvong - 10);
    if (c && c.k === "kho" && l.tm) l.tm.kho = Math.round((l.tm.kho || 0) * 0.5);
    const ten = c ? c.ten[c.ai] : "kẻ ấy",
      p = c && nguoi(c.ai);
    if (laDe(p)) l.de = l.de.filter((d) => d !== p);
    else if (p) W.themQh(p, -80);
    xongCuc(18);
    return kq("Ngươi thoát ra bằng lối hẹp nhất, bỏ lại nửa gia sản. Trên đường, ngươi nhớ lại từng chuyện nhỏ của " + ten + ", chuyện nào giờ cũng thấy rõ mười mươi.", [["Mất " + so(m) + " linh thạch, danh vọng −10", 0], ["Bị thương", 0]]);
  };
  G.mcDanh = () => {
    const c = cuc(),
      o = { ten: c ? "Người của " + c.chu.ten : "Kẻ phục kích", lv: kep(lvTa(), 0, 79), kho: 0.8, loai: "nguoi", trum: 1, h: "ma" };
    if (c && c.k === "doi") Object.assign(o, { ten: "Tam Diện Quỷ", anh: "y_nhan", loai: "yeu" });
    if (root.TKTL) return root.TKTL.mo(o, "mcXong", [], { txt: "Còn một nén nhang trước khi chúng tới. Chuẩn bị được gì thì chuẩn bị.", lui: ["Mở đường máu mà rút", "mcRut"] });
    return W.danh(o, "mcXong", []);
  };
  W.sau.mcXong = (d, ch) => {
    const l = L(),
      c = cuc(),
      ten = c ? c.ten[c.ai] : "kẻ phản bội",
      p = c && nguoi(c.ai);
    if (laDe(p)) l.de = l.de.filter((x) => x !== p);
    else if (p) W.themQh(p, -100);
    if (c) danhChu(c, 18);
    xongCuc();
    M().xong++;
    return kq("Đám người rút hết, chỉ còn " + ten + " đứng lại. Ngươi không hỏi gì. Người ấy cũng không nói gì, chỉ cúi đầu rồi đi vào mưa.", ch.concat(W.ap("danhvong+12 lt+260 do:r")));
  };
  W.thuaRoi.mcXong = () => xongCuc(16);

  /* ---------- ngươi bày cục ---------- */
  const YEU = { nghia: "không nỡ bỏ mặc người gặp nạn", tham: "thấy tiền là quên trước sau", lanh: "không có ai đứng về phía mình", ngao: "không chịu nổi một lời chê", gian: "đã lừa quá nhiều người", hien: "ai nhờ gì cũng nhận", si: "sẵn sàng bỏ hết vì một người", cuong: "bị khích một câu là lao tới" };
  const coBay = (p) => p && !p.q && !p.chet && p.tu >= 18 && !L().lu.includes(p.id) && !p.nghia && (W.qh(p) <= -20 || p.chu || p.dt);
  f.mcBay = (id) => {
    const p = W.ngId(id),
      m = M();
    if (!coBay(p)) return null;
    if (m.ta && m.ta.id !== id && W.ngId(m.ta.id) && !W.ngId(m.ta.id).chet) return kq("Ngươi đang giăng lưới quanh " + W.ngId(m.ta.id).ten + ". Hai lưới cùng lúc thì rối tay.", []);
    if (!m.ta || m.ta.id !== id) m.ta = { id, b: 0, lo: 0, luot: L().luot - 1 };
    const a = m.ta;
    if (a.luot === L().luot) return kq("Hôm nay đã động một lần. Động nữa thì cỏ rung.", []);
    const l = L(),
      g = Math.round(70 * gia());
    if (a.b === 0)
      return (S().canh = { k: "chon", bg: "tamphu", txt: "Bước một: nắm thóp " + p.ten + ". Ai cũng có một chỗ không dám cho người khác biết.", lua: [["Tự mình theo dõi", "Một lượt. Có thể bị thấy", "mcTa", ["rinh"]], ["Mua tin ở trà lâu", so(g) + " linh thạch, kín hơn", "mcTa", ["mua", g]], ["Thôi", "Chưa phải lúc", "mcTa", ["thoi"]]] });
    if (a.b === 1) {
      const de = (l.de || []).filter((d) => !d.chet && !d.nv && d.tuoi >= 18 && d.trung >= 60).sort((x, y) => y.trung - x.trung)[0];
      return (S().canh = { k: "chon", bg: "tamphu", txt: "Bước hai: gài người bên cạnh " + p.ten + ", kẻ " + YEU[p.tam || "gian"] + ".", lua: [de ? ["Cử " + de.ten + " đi", "Trung thành " + Math.round(de.trung) + ", khó bị mua", "mcTa", ["de", de.id]] : ["Cử đồ đệ đi", "Cần đồ đệ trên mười tám, trung thành từ 60", "mcTa", ["thoi"], 1], ["Mua chuộc người hầu", so(g * 2) + " linh thạch. Người hầu bán được một lần thì bán được hai lần", "mcTa", ["hau", g * 2]], ["Thôi", "Để hôm khác", "mcTa", ["thoi"]]] });
    }
    return (S().canh = {
      k: "chon", bg: "loi", txt: "Bước ba: thu lưới. Cơ hội thành chừng " + coThanh() + "%. Lộ ra thì " + p.ten + " và người đứng sau sẽ không để yên.",
      lua: [["Mượn dao giết người", "Để kẻ khác ra tay với " + p.ten, "mcTa", ["dao"]], ["Bôi nhọ tới thân bại danh liệt", p.chu ? "Mất ghế đứng đầu, cả phe suy yếu" : "Không còn ai tin, tu vi tụt", "mcTa", ["bon"]], ["Nắm thóp, bắt làm việc cho ngươi", "Từ thù thành người của ngươi", "mcTa", ["ep"]], ["Chưa vội", "Chờ thêm", "mcTa", ["thoi"]]],
    });
  };
  const coThanh = () => {
    const a = M().ta;
    return Math.round(kep(66 + G.st().mi * 0.8 - a.lo * 14 + (a.de ? 10 : 0), 12, 94));
  };
  G.mcTa = (k, x) => {
    const l = L(),
      m = M(),
      a = m.ta,
      p = a && W.ngId(a.id);
    if (!p || p.chet) {
      delete m.ta;
      return kq("Người ấy đã không còn, lưới giăng vào khoảng không.", []);
    }
    if (k === "thoi") return kq("Ngươi cuộn lưới lại. Chuyện này không vội được.", []);
    a.luot = l.luot + 1;
    if (k === "mua" || k === "hau") {
      if (l.lt < +x) return kq("Ngươi không đủ linh thạch.", []);
      l.lt -= +x;
    }
    G.luot(undefined, { im: 1 });
    a.luot = l.luot;
    if (k === "rinh" || k === "mua") {
      if (may(k === "rinh" ? 34 : 14)) a.lo++;
      a.b = 1;
      return kq((k === "rinh" ? "Bảy đêm nằm trên mái ngói. " : "Lão kể chuyện đếm tiền ba lần rồi mới hạ giọng. ") + p.ten + " có một chỗ yếu: " + YEU[p.tam || "gian"] + ".", [["Đã nắm thóp " + p.ten, 1]].concat(a.lo ? [["Có người đã nhìn thấy ngươi", 0]] : []));
    }
    if (k === "de" || k === "hau") {
      if (may(k === "hau" ? 38 : 15)) a.lo++;
      if (k === "de") a.de = x;
      a.b = 2;
      return kq(k === "de" ? "Ba tháng sau, thư đầu tiên về tới. Chữ viết run, nhưng đủ hết tên người và giờ giấc." : "Người hầu nhận tiền, cúi đầu rất thấp. Ngươi không thích cái cúi đầu ấy lắm.", [["Tai mắt bên cạnh " + p.ten, 1]].concat(a.lo ? [["Vết tích để lại: " + a.lo, 0]] : []));
    }
    const ok = may(coThanh()),
      ph = p.phe && W.pheId(p.phe);
    delete m.ta;
    Q.tc && Q.tc("tin", -5);
    if (!ok) {
      W.themQh(p, -60);
      if (ph) ph.qh = kep(ph.qh - 30, -100, 100);
      l.acdanh = (l.acdanh || 0) + 5;
      W.themDuoi && W.themDuoi({ ten: "Người của " + p.ten, anh: "satthu", loai: "nguoi", lv: kep(p.lv, 0, 79), kho: 0.95 });
      return kq("Lưới bật ngược. " + p.ten + " cầm chính lá thư ngươi viết, đọc to giữa chợ, đọc xong thì cười. Có người đang trên đường tới tìm ngươi.", [["Mưu cục bại lộ, ác danh +5", 0], [p.ten + " thề trả thù", 0]]);
    }
    m.thanh = (m.thanh || 0) + 1;
    ngo(1);
    G.ghi("Bày cục với " + p.ten + ", thành.");
    if (k === "dao") {
      if (ph) ph.luc = Math.max(0, ph.luc - 12);
      W.chetNg(p, "chết dưới tay kẻ khác, không ai rõ vì sao", 1);
      Q.tc && Q.tc("thien", -8);
      return kq("Tin về lúc ngươi đang tưới cây. Hai kẻ thù của " + p.ten + " cùng tới một đêm, mỗi bên đều tin bên kia đã gọi mình. Ngươi tưới xong mới đọc hết thư.", [[p.ten + " đã chết, không ai nhắc tên ngươi", 1], ["Ngộ +1", 1]].concat(G.ap("xp+45")));
    }
    if (k === "bon") {
      if (p.chu) {
        p.chu = 0;
        if (ph) {
          ph.luc = Math.max(0, ph.luc - 24);
          const q = T().ng.filter((z) => !z.chet && z.phe === p.phe && z !== p).sort((a1, b1) => b1.lv - a1.lv)[0];
          if (q) q.chu = 1;
        }
      }
      p.lv = Math.max(0, p.lv - 3);
      return kq("Không ai đánh " + p.ten + " một đòn nào. Chỉ là từ hôm đó, người ta ngừng nói chuyện khi " + (p.gt === "f" ? "nàng" : "hắn") + " bước vào.", [[p.ten + " mất hết chỗ đứng", 1], ["Ngộ +1", 1]].concat(G.ap("danhvong+6 xp+35")));
    }
    p.qh = 45;
    p.dt = 0;
    p.nho = p.nho || [];
    const g = Math.round(380 * gia());
    l.lt += g;
    return kq(p.ten + " đọc xong mảnh giấy, tay run lên một cái rất nhỏ. \"Ngươi muốn gì?\" Ngươi rót trà. Hai người nói chuyện như bạn cũ.", [[p.ten + " từ nay nghe lời", 1], ["Được " + so(g) + " linh thạch", 1], ["Ngộ +1", 1]].concat(G.ap("xp+30")));
  };

  /* người đang ở giữa một câu chuyện dở dang thì chưa chết già */
  let tn = 0;
  const nam0 = W.motNam;
  W.motNam = function () {
    tn++;
    try {
      return nam0.apply(this, arguments);
    } finally {
      tn--;
    }
  };
  const chet0 = W.chetNg;
  W.chetNg = function (p, ly) {
    const l = L(),
      m = l && l.mc;
    if ((ly === "thọ tận" || tn) && p && ((m && m.c && m.c.ng.includes(p.id)) || (m && m.ta && m.ta.id === p.id) || (l.kt && l.kt.id === p.id && l.kt.b < 2))) {
      if (ly === "thọ tận") p.tu = Math.round(p.tu * 0.75);
      return;
    }
    return chet0.apply(this, arguments);
  };

  /* ---------- nhịp: mỗi lượt xét một lần, không theo số năm ---------- */
  const luot0 = G.sauLuot;
  G.sauLuot = function () {
    const r = luot0 ? luot0.apply(this, arguments) : undefined;
    try {
      const l = L();
      if (l && l.tgs && !l.lyDo && M().xet !== l.luot) {
        M().xet = l.luot;
        buoc();
      }
    } catch (e) {
      if (typeof process !== "undefined" && process.env && process.env.TMLOI) throw e;
    }
    return r;
  };

  /* ---------- giao diện ---------- */
  (root.TKMOD = root.TKMOD || []).push((U) => {
    const { esc, nut, nho } = U;
    U.TO.nghivan = () => {
      const c = cuc();
      if (!c || c.b < 1) return ["Sổ nghi vấn", "<p>Chưa thấy ai khuất tất. Giữ được bao lâu thì hay bấy lâu.</p>"];
      const g = Math.round(90 * gia());
      const khop = (id) => c.co.filter(([k, v]) => c.net[id][k] === v).length;
      return [
        "Sổ nghi vấn",
        "<p><b>" + KIEU[c.k].ten + ".</b> " + KIEU[c.k].mo + " Người đứng sau hẳn là kẻ ngươi từng đụng tới.</p>" +
          "<h3>Dấu hiệu</h3>" + (c.co.length ? '<ul class="dauh">' + c.co.map((x) => "<li>" + esc(x[2]) + "</li>").join("") + "</ul>" : "<p>Chưa có gì. Đi lại, trò chuyện, ngồi trà lâu sẽ nhặt được.</p>") +
          (c.dau.length ? '<div class="viec mot">' + nut("mcDo", "Thả người đi dò", so(g) + " linh thạch, một lượt, chắc chắn có thêm dấu hiệu", { tat: L().lt < g || c.doL === L().luot }) + "</div>" : "") +
          "<h3>Ba người bị nghi</h3><div class=\"ds\">" +
          c.ng.map((id) => U.kh(esc(c.ten[id]) + (c.co.length ? ' <em class="khop">' + khop(id) + "/" + c.co.length + " khớp</em>" : ""), esc(moTa(c, id)), nho("mcLatMo|" + id, "Lật mặt"))).join("") +
          "</div><p class=\"gt\">Lật nhầm thì mất một người tốt, còn kẻ kia sẽ ra tay sớm.</p>",
      ];
    };
    U.HD.mcDo = U.lam(() => G.mcDo());
    U.HD.mcLatMo = U.lam((id) => G.mcLat(id));
    const sv = U.TO.soviec;
    U.TO.soviec = function () {
      const r = sv.apply(this, arguments),
        c = cuc();
      if (c && c.b >= 1) r[1] = '<div class="viec mot">' + nut("moTo|nghivan", "Sổ nghi vấn: " + KIEU[c.k].ten, c.co.length + " dấu hiệu, " + c.ng.length + " người bị nghi", { cl: "lon" }) + "</div>" + r[1];
      return r;
    };
    const ng = U.TO.ng;
    U.TO.ng = function (id) {
      const r = ng.apply(this, arguments);
      try {
        const p = W.ngId(id);
        if (Array.isArray(r) && coBay(p) && L().r >= 1) {
          const a = M().ta && M().ta.id === id ? M().ta : null,
            b = nut("viecm|mcBay|" + id, "Bày cục", a ? "Bước " + (a.b + 1) + "/3: " + ["nắm thóp", "gài người", "thu lưới"][a.b] : "Ba bước: nắm thóp, gài người, thu lưới", a ? { cl: "nong" } : {});
          r[1] = r[1].replace('<div class="viec">', '<div class="viec">' + b);
        }
      } catch (e) {}
      return r;
    };
  });
  H.cuc = cuc;
  H.ten = () => (cuc() && cuc().b >= 1 ? KIEU[cuc().k].ten : "");
  root.TKCU = H;
  if (typeof module !== "undefined") module.exports = H;
})(typeof window !== "undefined" ? window : globalThis);
