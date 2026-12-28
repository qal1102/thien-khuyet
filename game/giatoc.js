/* Thiên Khuyết: gia tộc. Con cháu có tính nết, tự lớn theo đúng luật tu luyện, có thể chết già nếu tư chất kém, cưới hỏi qua mai mối với người thật trong thiên hạ, tranh ngôi, gây hoạ, lập công, nối dõi; gia tộc còn lại sau khi ngươi đi. */
(function (root) {
  const D = root.TKD || require("./data.js"),
    G = root.TKG || require("./engine.js"),
    W = root.TKW || require("./gioi.js");
  const GT = {};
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
    tho = (lv) => D.THO[kep(Math.floor(lv / 4), 0, 19)],
    hang = (c) => S().hang.push(c),
    ai = (c) => "con:" + c.id;
  G.conLen = 1;
  G.conCuoi = 1;

  const TINH = (GT.TINH = {
    hieu: ["Hiếu thảo", "Hay về thăm, hay mang quà"],
    ngang: ["Ngang bướng", "Không chịu ai, hay gây chuyện"],
    thong: ["Sáng dạ", "Học nhanh, tính toán giỏi"],
    nhut: ["Nhút nhát", "Ngại đi xa, ở nhà lại chăm"],
    tham: ["Nhiều tham vọng", "Muốn đứng đầu, kể cả trong nhà"],
    phong: ["Phóng khoáng", "Bạn bè khắp nơi, tiêu tiền như nước"],
    hiep: ["Hiệp nghĩa", "Thấy chuyện bất bình là nhảy vào"],
  });
  const TAI = { phe: 0.55, tap: 0.75, tam: 0.88, song: 1, dibien: 1.3, thien: 1.45, hondon: 1.8, thaiso: 2 };
  const song = () => (L().con || []).filter((c) => !c.chet);
  const tim = (id) => (L().con || []).find((c) => c.id === id);
  const ho = () => L().ten.split(" ")[0];
  const nk = (s) => {
    const l = L();
    l.gnk = l.gnk || [];
    l.gnk.unshift([Math.floor(l.tuoi), s]);
    l.gnk.length = Math.min(30, l.gnk.length);
  };
  GT.nk = nk;
  const chon = (txt, lua, o) => hang(Object.assign({ k: "chon", txt, lua, bg: "nhacu" }, o));
  const ke = (txt, ch, o) => hang(Object.assign({ k: "kq", txt, ch: ch || [], bg: "nhacu" }, o));

  /* tính nết con: nửa trời sinh, nửa giống cha mẹ (theo việc ngươi đã làm) */
  GT.tinhMoi = function (c) {
    const l = L(),
      ng = l.ng || {},
      w = { hieu: 2, ngang: 2, thong: 2, nhut: 1.5, tham: 1.5, phong: 1.5, hiep: 1.5 };
    if ((ng.nhan || []).length > 3) w.hiep += 2;
    if ((ng.sat || []).length > 3) w.ngang += 2;
    if ((ng.tham || []).length > 3) w.tham += 2;
    if ((l.acdanh || 0) > 40) w.tham += 1;
    const cha = c.pa && tim(c.pa);
    if (cha && cha.tinh) w[cha.tinh] += 2.5;
    let s = Object.values(w).reduce((a, b) => a + b, 0) * rnd();
    for (const k in w) if ((s -= w[k]) <= 0) return k;
    return "hieu";
  };
  GT.chuan = function () {
    const l = L();
    if (!l || !l.con) return;
    l.con.forEach((c) => {
      if (c.tinh) return;
      c.tinh = GT.tinhMoi(c);
      // bản lưu cũ: con lên cấp quá dễ, kéo về mức hợp với tư chất và tuổi
      if (c.tuoi >= 6 && !c.gtv) {
        const tran = Math.floor(Math.min(lvTa(), 4 + c.tuoi / 8) * (TAI[c.lc] || 1));
        if (c.lv > tran) c.lv = Math.max(0, tran);
      }
      c.gtv = 1;
    });
  };

  /* ---------- một năm của gia tộc ---------- */
  GT.nam = function (k) {
    const l = L();
    if (!l || !l.con || !l.con.length) return;
    GT.chuan();
    const nam = Math.min(3, k || 1);
    song().forEach((c) => {
      if (c.tuoi < 6) return;
      const r = Math.floor(c.lv / 4),
        b = c.lv % 4,
        th = tho(c.lv),
        f = (TAI[c.lc] || 1) * (c.tinh === "thong" ? 1.25 : c.tinh === "nhut" ? 1.1 : c.tinh === "phong" ? 0.85 : 1);
      // thọ tận: con cháu tư chất kém có thể già trước mặt ngươi
      if (c.tuoi > th && c.tuoi > 18) {
        c.chet = 1;
        c.mat = Math.floor(l.tuoi);
        G.ghi(c.ten + " qua đời ở tuổi " + G.so(Math.round(c.tuoi)) + ".");
        nk(c.ten + " qua đời, thọ " + Math.round(c.tuoi) + ".");
        hang({
          k: "kq",
          ai: ai(c),
          bg: "muagat",
          txt:
            c.tuoi > 90
              ? c.ten + " nằm trên giường, tóc bạc trắng, nắm tay ngươi, tay ngươi vẫn trẻ. \"Cha mẹ đừng buồn. Con sống đủ rồi.\" Ngươi ngồi đó tới khi trời sáng."
              : c.ten + " không qua khỏi mùa đông năm ấy. Thọ nguyên của người tu tới đâu thì dừng ở đó, ai cũng biết, chỉ là không ai nghĩ sẽ tới lượt nó.",
          ch: [[c.ten + " qua đời", 0]],
        });
        return;
      }
      if (c.di) return;
      if (b < 3) {
        if (rnd() < (nam * f) / (th * 0.18)) c.lv = Math.min(79, c.lv + 1);
        return;
      }
      if (r >= 19 || rnd() >= nam / (th * 0.12)) return;
      const s = kep(0.3 * f * Math.pow(0.65, r) * (r + 1 > l.r ? 0.3 : 1), 0.01, 0.8);
      if (rnd() < s) {
        c.lv++;
        nk(c.ten + " vào " + D.R[r + 1] + ".");
        if (r + 1 >= 2 && S().hang.length <= 6)
          hang({ k: "kq", ai: ai(c), bg: "bequan", txt: c.ten + " phá quan đi ra, việc đầu tiên là chạy đi tìm ngươi khoe. Tới nơi thì giả vờ bình thản.", ch: [[c.ten + ": " + D.R[r + 1], 1]] });
      } else if (may(12)) {
        c.tuoi += Math.round(th * 0.05);
        nk(c.ten + " phá " + D.R[r + 1] + " thất bại.");
      }
    });
    // biến cố trong nhà, cách nhau vài năm
    l.gNam = (l.gNam || 0) + k;
    if ((!l.gL || l.gNam - l.gL >= 2) && l.luot - (l.gLu === undefined ? -99 : l.gLu) >= 6 && S().hang.length <= 4) {
      if (may(40 * nam) && bienCo()) {
        l.gL = l.gNam;
        l.gLu = l.luot;
      }
    }
    const keTu = l.keTu && tim(l.keTu);
    S().W.giaCu = {
      ho: ho(),
      ke: keTu && !keTu.chet ? keTu.ten : (song().filter((c) => c.tuoi >= 18).sort((a, b) => b.lv - a.lv)[0] || {}).ten || null,
      n: song().length,
      kiep: S().W.kiep.length,
    };
  };

  /* ---------- người thật trong thiên hạ để mai mối ---------- */
  const doiTac = (c) => {
    const t = T();
    if (!t || !t.ng) return [];
    return t.ng
      .filter((p) => !p.chet && !p.q && !p.dn && !p.dt && p.tu >= 18 && p.gt !== c.gt && !p.vc && !p.thongGia && Math.abs(p.lv - c.lv) <= 6 && p.tu < tho(p.lv) * 0.5)
      .sort((a, b) => Math.abs(a.lv - c.lv) - Math.abs(b.lv - c.lv))
      .slice(0, 6);
  };
  const vaiNg = (p) => {
    const ph = p.phe && W.pheId && W.pheId(p.phe);
    return G.canh(Math.floor(p.lv / 4), p.lv % 4) + (ph ? ", người " + ph.ten : "");
  };
  GT.maiMoi = function (id) {
    const c = tim(id);
    if (!c || c.chet || c.vc || c.tuoi < 18) return null;
    const ds = doiTac(c);
    if (!ds.length) return null;
    const a = ds[0],
      b = ds.find((p) => p.phe && p !== a) || ds[1];
    const lua = [["Gả, cưới " + a.ten, vaiNg(a) + ". " + (c.tinh === "ngang" ? "Nó có vẻ không ưng" : "Nó đỏ mặt gật đầu"), "gtChon", ["cuoi", c.id, a.id]]];
    if (b && b !== a) lua.push(["Kết thông gia với " + b.ten, vaiNg(b) + ". Lợi cho nhà, chưa chắc hợp lòng con", "gtChon", ["cuoi", c.id, b.id, "ep"]]);
    lua.push(["Để con tự chọn", "Tình yêu của nó, nó tự lo", "gtChon", ["tuchon", c.id]]);
    G.luot(undefined, { im: 1 });
    S().canh = { k: "chon", ai: ai(c), bg: "nhacu", txt: "Bà mối đem tới mấy tấm thiếp. " + c.ten + " đứng sau rèm nghe lén, giả vờ đang tưới hoa.", lua };
    return S().canh;
  };
  function cuoi(c, p, ep) {
    c.vc = p.ten;
    c.vcId = p.id;
    p.vc = "con:" + c.id;
    p.thongGia = c.id;
    W.themQh(p, 25);
    const ph = p.phe && W.pheId(p.phe);
    if (ph) ph.qh = kep((ph.qh || 0) + (ep ? 20 : 10), -100, 100);
    G.ghi(c.ten + " thành thân với " + p.ten + ".");
    nk(c.ten + " cưới " + p.ten + (ph ? ", kết thông gia với " + ph.ten : "") + ".");
    if (ep) c.than = Math.max(0, c.than - 25);
  }

  /* ---------- biến cố gia đình ---------- */
  function bienCo() {
    const l = L(),
      lon = song().filter((c) => c.tuoi >= 16 && !c.di),
      lua = [];
    if (lon.filter((c) => c.tuoi >= 18).length >= 2 && lon.some((c) => c.tinh === "tham" || c.tinh === "ngang") && !(l.ngoiL > l.gNam - 8)) lua.push(["ngoi", 2]);
    if (lon.some((c) => c.tinh === "ngang" || c.tinh === "phong")) lua.push(["hoa", 2]);
    if (lon.some((c) => c.tinh === "hiep" || c.tinh === "hieu")) lua.push(["cong", 2]);
    if (lon.some((c) => c.tuoi >= 18)) lua.push(["nan", 1]);
    if (lon.some((c) => !c.vc && c.tuoi >= 20)) lua.push(["mai", 1.5]);
    if (lon.some((c) => c.tuoi >= 18 && !c.vc && (c.tinh === "phong" || c.tinh === "ngang"))) lua.push(["tinh", 1]);
    if (!lua.length) return false;
    let s = lua.reduce((x, y) => x + y[1], 0) * rnd(),
      k = lua[0][0];
    for (const x of lua) if ((s -= x[1]) <= 0) {
      k = x[0];
      break;
    }
    if (k === "ngoi") {
      l.ngoiL = l.gNam;
      const a = pick(lon.filter((c) => c.tinh === "tham" || c.tinh === "ngang")),
        b = pick(lon.filter((c) => c !== a && c.tuoi >= 18));
      if (!b) return false;
      chon(
        a.ten + " và " + b.ten + " cãi nhau to giữa bữa cơm, chuyện ai sau này đứng đầu nhà họ " + ho() + ". Bát đũa rơi đầy sàn. Cả nhà nhìn ngươi.",
        [
          ["Chọn " + a.ten + " nối dõi", "Đứa kia tủi thân", "gtChon", ["ngoi", a.id, b.id]],
          ["Chọn " + b.ten + " nối dõi", a.ten + " sẽ không để yên", "gtChon", ["ngoi", b.id, a.id]],
          ["Cho hai đứa tỷ thí", "Đứa mạnh hơn thắng, đứa thua mang hận", "gtChon", ["ngoity", a.id, b.id]],
          ["Chưa chọn ai", "Ngươi còn sống, chưa tới lúc", "gtChon", ["ngoichua", a.id, b.id]],
        ],
        { ai: ai(a) },
      );
      return true;
    }
    if (k === "hoa") {
      const c = pick(lon.filter((x) => x.tinh === "ngang" || x.tinh === "phong")),
        t = T(),
        ph = t && t.phe && pick(t.phe.filter((p) => p.k === "tong" || p.k === "mon" || p.k === "gia"));
      const ten = ph ? ph.ten : "một thế gia lớn";
      chon(
        c.ten + " đánh gãy tay thiếu chủ " + ten + " trong tửu lâu, vì một câu nói về nhà mình. Người của " + ten + " đang đứng trước cổng.",
        [
          ["Bênh con", "Con quý ngươi hơn. " + ten + " thành kẻ thù", "gtChon", ["hoa", c.id, ph ? ph.id : "", "benh"]],
          ["Bắt con quỳ xin lỗi", "Êm chuyện, con tủi", "gtChon", ["hoa", c.id, ph ? ph.id : "", "xin"]],
          ["Đền tiền, dạy con sau", "Mất " + so(Math.round(200 * gia())) + " linh thạch", "gtChon", ["hoa", c.id, ph ? ph.id : "", "den"]],
        ],
        { ai: ai(c), bg: "vankiem" },
      );
      return true;
    }
    if (k === "cong") {
      const c = pick(lon.filter((x) => x.tinh === "hiep" || x.tinh === "hieu"));
      if (c.tinh === "hiep") {
        l.danhvong += 3;
        l.giaDanh = (l.giaDanh || 0) + 5;
        nk(c.ten + " cứu một làng khỏi cướp.");
        ke(c.ten + " về nhà, áo dính máu không phải của mình. Hôm sau người ta khiêng tới một tấm biển gỗ: \"Họ " + ho() + " cứu làng\". Nó giả vờ không biết.", [
          ["Danh vọng +3", 1],
          ["Tiếng gia tộc lên", 1],
        ], { ai: ai(c), bg: "tamphu" });
      } else {
        c.than = Math.min(100, c.than + 8);
        nk(c.ten + " về thăm, mang theo quà.");
        ke(c.ten + " về thăm. Mang theo một gói thuốc bổ đã dành dụm cả năm, và một câu chuyện rất dài về chỗ nó đang ở.", G.ap(pick(["dan:hoixuan", "nl:sam+3", "lt+" + Math.round(120 * gia())])), { ai: ai(c) });
      }
      return true;
    }
    if (k === "nan") {
      const c = pick(lon.filter((x) => x.tuoi >= 18));
      const lv = Math.min(79, Math.max(c.lv, lvTa() - ri(0, 3)));
      chon(
        "Thư nhuốm máu gửi về: " + c.ten + " bị ma tu bắt ở biên giới, đòi ngươi mang bảo vật tới chuộc. Ký tên bằng một cái dấu tay.",
        [
          ["Tự đi cứu", "Nguy hiểm như " + G.canh(Math.floor(lv / 4), lv % 4) + ". Cơ hội " + coTay(lv) + "%", "gtChon", ["nan", c.id, lv, "cuu"]],
          ["Nộp tiền chuộc", "Mất " + so(Math.round(400 * gia())) + " linh thạch, con về an toàn", "gtChon", ["nan", c.id, lv, "chuoc"]],
        ],
        { ai: ai(c), bg: "muagat" },
      );
      return true;
    }
    if (k === "mai") {
      const c = pick(lon.filter((x) => !x.vc && x.tuoi >= 20));
      if (!doiTac(c).length) return false;
      ke("Bà mối bắt đầu lui tới cổng nhà ngươi, hỏi chuyện " + c.ten + ". Mở hồ sơ con để xem ai được dạm.", [["Có người dạm hỏi " + c.ten, 1]], { ai: ai(c) });
      c.dam = 1;
      return true;
    }
    if (k === "tinh") {
      const c = pick(lon.filter((x) => x.tuoi >= 18 && !x.vc && (x.tinh === "phong" || x.tinh === "ngang")));
      chon(
        c.ten + " dẫn về một người, giới thiệu là người thương. Người đó mặc áo đỏ thẫm, trên cổ tay có hình xăm của ma đạo.",
        [
          ["Cho cưới", "Con mãn nguyện. Chính đạo bàn tán", "gtChon", ["tinh", c.id, "ok"]],
          ["Cấm", "Con giận, có khi bỏ nhà đi", "gtChon", ["tinh", c.id, "cam"]],
        ],
        { ai: ai(c) },
      );
      return true;
    }
    return false;
  }
  const coTay = (lv) => {
    const db = G.duBao({ lv, kho: 1, h: "ma", ten: "" })[1];
    return [8, 30, 55, 82, 96][db] || 50;
  };

  G.gtChon = function (k, a, b, c) {
    const l = L(),
      x = tim(a),
      y = typeof b === "string" && tim(b);
    if (!x || x.chet) return G.kq("Chuyện đã qua.", []);
    if (k === "cuoi") {
      const p = W.ngId(b);
      if (!p || p.chet) return G.kq("Người kia đã có nơi khác.", []);
      cuoi(x, p, c === "ep");
      return G.kq(
        c === "ep"
          ? x.ten + " cưới " + p.ten + ". Tiệc to, khách sang. Cô dâu chú rể cười đúng lúc, không sớm hơn một giây."
          : "Đám cưới bày trước động phủ. " + x.ten + " uống say, ôm " + p.ten + " hát một bài không ai biết lời.",
        [[x.ten + " thành thân với " + p.ten, 1], ...(c === "ep" ? [["Kết thông gia, có chỗ dựa", 1], [x.ten + " không vui", 0]] : [])],
        { ai: ai(x), bg: "nhacu" },
      );
    }
    if (k === "tuchon") {
      x.dam = 0;
      if (may(60)) {
        const p = pick(doiTac(x));
        if (p) {
          cuoi(x, p);
          return G.kq(x.ten + " tự chọn " + p.ten + ". Lúc ra mắt thì run, nhưng tay nắm chặt.", [[x.ten + " thành thân với " + p.ten, 1]], { ai: ai(x) });
        }
      }
      return G.kq(x.ten + " cảm ơn, nói chưa muốn lập gia đình. Mấy hôm sau thấy nó ra bờ suối ngồi một mình.", []);
    }
    if (k === "ngoi" || k === "ngoity") {
      let ke0 = x,
        thua = y;
      if (k === "ngoity" && y) {
        if (y.lv + rnd() * 4 > x.lv + rnd() * 4) [ke0, thua] = [y, x];
      }
      l.keTu = ke0.id;
      ke0.than = Math.min(100, ke0.than + 10);
      nk(ke0.ten + " được chọn nối dõi.");
      if (thua) {
        thua.than = Math.max(0, thua.than - 25);
        thua.han = ke0.id;
        if ((thua.tinh === "tham" || thua.tinh === "ngang") && may(45)) {
          thua.di = l.luot + 999;
          thua.bo = 1;
          nk(thua.ten + " bỏ nhà đi.");
          return G.kq(ke0.ten + " được chọn. Đêm đó " + thua.ten + " gói đồ rời nhà, không để lại lời nào. Trên bàn còn chén trà ngươi rót cho nó, chưa uống.", [
            [ke0.ten + " nối dõi", 1],
            [thua.ten + " bỏ nhà đi", 0],
          ], { ai: ai(thua), bg: "muagat" });
        }
      }
      return G.kq(ke0.ten + " được chọn nối dõi nhà họ " + ho() + "." + (thua ? " " + thua.ten + " im lặng ăn hết bát cơm rồi đứng dậy." : ""), [[ke0.ten + " nối dõi", 1]], { ai: ai(ke0) });
    }
    if (k === "ngoichua") {
      x.than = Math.max(0, x.than - 5);
      return G.kq("Ngươi đặt bát xuống. \"Ta chưa chết.\" Hai đứa im bặt. Chuyện chưa xong, chỉ là được hoãn lại.", []);
    }
    if (k === "hoa") {
      const ph = b && W.pheId(b);
      if (c === "benh") {
        x.than = Math.min(100, x.than + 15);
        if (ph) {
          ph.qh = kep((ph.qh || 0) - 35, -100, 100);
          ph.thuNha = 1;
        }
        l.acdanh += 2;
        nk("Bênh " + x.ten + ", gây thù với " + (ph ? ph.ten : "một thế gia") + ".");
        return G.kq("Ngươi bước ra cổng, đứng trước mặt " + (ph ? "người của " + ph.ten : "đám người kia") + ". Không ai dám bước thêm bước nào. " + x.ten + " đứng sau lưng ngươi, ngẩng mặt.", [
          [x.ten + " quý ngươi hơn", 1],
          [(ph ? ph.ten : "Họ") + " ghi thù", 0],
        ], { ai: ai(x), bg: "vankiem" });
      }
      if (c === "xin") {
        x.than = Math.max(0, x.than - 15);
        if (ph) ph.qh = kep((ph.qh || 0) + 5, -100, 100);
        nk("Bắt " + x.ten + " xin lỗi " + (ph ? ph.ten : "người ta") + ".");
        return G.kq(x.ten + " quỳ, cúi đầu, không nhìn ngươi. Chuyện êm. Từ hôm đó nó ít nói hẳn.", [[x.ten + " tủi thân", 0]], { ai: ai(x) });
      }
      const g = Math.round(200 * gia());
      l.lt = Math.max(0, l.lt - g);
      x.tinhDoi = (x.tinhDoi || 0) + 1;
      if (x.tinhDoi >= 2 && x.tinh === "ngang") x.tinh = "hiep";
      return G.kq("Ngươi đền tiền, xách " + x.ten + " lên núi sau, bắt nó gánh nước ba tháng. Tháng thứ ba, nó bắt đầu hỏi tại sao người ta lại nói câu đó về nhà mình.", [["Mất " + so(g) + " linh thạch", 0]], { ai: ai(x) });
    }
    if (k === "nan") {
      const lv = +b;
      if (c === "chuoc") {
        const g = Math.min(l.lt, Math.round(400 * gia()));
        l.lt -= g;
        nk("Chuộc " + x.ten + " về.");
        return G.kq(x.ten + " về, gầy rộc, ôm ngươi không buông. Bọn ma tu cầm tiền đi, chắc chắn sẽ còn quay lại.", [["Mất " + so(g), 0]], { ai: ai(x) });
      }
      G.luot(undefined, { im: 1 });
      if (may(coTay(lv))) {
        x.than = Math.min(100, x.than + 20);
        l.danhvong += 4;
        nk("Tự tay cứu " + x.ten + " khỏi ma tu.");
        return G.kq("Ngươi tới lúc nửa đêm. Tới sáng, hang ma tu chỉ còn khói. " + x.ten + " được cõng về, ngủ trên lưng ngươi như hồi còn bé.", [[x.ten + " an toàn", 1], ["Danh vọng +4", 1], ...G.ap("lt+" + Math.round(150 * gia()))], { ai: ai(x), bg: "vankiem" });
      }
      if (may(45)) {
        x.chet = 1;
        x.mat = Math.floor(l.tuoi);
        G.ghi(x.ten + " chết dưới tay ma tu.");
        nk(x.ten + " chết, ngươi tới muộn.");
        (l.giaThu = l.giaThu || []).push({ ten: x.ten, lv });
        return G.kq("Ngươi tới muộn một khắc. Thứ còn lại là chiếc vòng tay ngươi tặng nó năm sáu tuổi. Ma đạo nợ nhà họ " + ho() + " một mạng.", [[x.ten + " qua đời", 0], ["Nợ máu với ma đạo", 0]], { ai: ai(x), bg: "muagat" });
      }
      l.mau = Math.min(l.mau, 0.35);
      return G.kq("Ngươi đánh tới kiệt sức, cướp được " + x.ten + " ra nhưng mang thương nặng.", [[x.ten + " an toàn", 1], ["Ngươi trọng thương", 0]], { ai: ai(x), bg: "vankiem" });
    }
    if (k === "tinh") {
      if (b === "ok") {
        x.vc = G.tenNg(x.gt === "m" ? "f" : "m");
        x.vcMa = 1;
        x.than = Math.min(100, x.than + 10);
        l.acdanh += 3;
        nk(x.ten + " cưới người ma đạo.");
        return G.kq("Đám cưới ít khách. Phía nhà gái tới toàn người mặc áo tối, ngồi rất ngay ngắn, ăn rất ít, cười rất lễ phép.", [[x.ten + " mãn nguyện", 1], ["Chính đạo bàn tán", 0]], { ai: ai(x) });
      }
      x.than = Math.max(0, x.than - 20);
      if (may(40)) {
        x.di = l.luot + 999;
        x.bo = 1;
        nk(x.ten + " bỏ nhà đi theo người thương.");
        return G.kq("Sáng ra, phòng " + x.ten + " trống. Trên bàn có một lá thư ngắn, nét chữ run: \"Con xin lỗi.\"", [[x.ten + " bỏ nhà đi", 0]], { ai: ai(x), bg: "muagat" });
      }
      return G.kq(x.ten + " không cãi. Chỉ là từ đó không ăn cơm chung nữa.", [[x.ten + " giận", 0]], { ai: ai(x) });
    }
    return G.kq("Chuyện đã qua.", []);
  };

  /* dạy con: không vượt được bình cảnh bằng tay người khác, phải tự phá */
  G.dayCon = function (id) {
    const l = L(),
      c = tim(id);
    if (!c || c.chet || c.tuoi < 6 || c.di || c.lv >= lvTa() - 1 || c.lv % 4 === 3) return null;
    G.luot(undefined, { im: 1 });
    c.lv++;
    c.than = Math.min(100, c.than + 6);
    return G.kq(
      pick([
        c.ten + ' tập tới lần thứ ba trăm thì kiếm rời tay, bay cắm vào cột nhà. "Con cố ý đấy."',
        "Ngươi giảng một câu, " + c.ten + " hỏi lại mười câu. Câu thứ mười làm ngươi phải nghĩ.",
        c.ten + " ngồi thiền được nửa canh giờ thì ngáy. Lạ là linh khí vẫn vào đều.",
      ]),
      [[c.ten + " lên " + G.canhCon(c), 1], ...G.ap("xp+10")],
      { ai: ai(c), bg: "bequan" },
    );
  };
  const cc0 = G.canhCon;
  G.canhCon = (c) => (c.chet ? "Đã mất" : c.bo ? "Đã bỏ nhà đi" : cc0(c));
  const bon0 = G.bonCon;
  G.bonCon = function (id) {
    const c = tim(id);
    if (!c || c.chet || c.lv % 4 === 3 || c.lv >= lvTa() - 1) return null;
    return bon0.apply(this, arguments);
  };
  GT.datKe = function (id) {
    const c = tim(id);
    if (!c || c.chet) return null;
    L().keTu = id;
    c.than = Math.min(100, c.than + 8);
    nk(c.ten + " được chọn nối dõi.");
    song().forEach((x) => {
      if (x !== c && (x.tinh === "tham" || x.tinh === "ngang") && x.tuoi >= 16) {
        x.than = Math.max(0, x.than - 15);
        x.han = c.id;
      }
    });
    return c.ten + " nối dõi nhà họ " + ho();
  };
  GT.goi = function (id) {
    const c = tim(id),
      l = L();
    if (!c || !c.bo) return null;
    if (c.than < 30 && may(60)) return c.ten + " đọc thư, không trả lời";
    c.bo = 0;
    c.di = 0;
    c.than = Math.min(100, c.than + 20);
    nk(c.ten + " trở về nhà.");
    return c.ten + " về rồi";
  };

  /* ---------- kiếp sau: gia tộc còn lại ---------- */
  GT.datGiaCu = function (t) {
    const w = S().W,
      c = w && w.giaCu,
      l = L();
    if (!c || !t || t.g !== 0 || l.giaCuDat || !c.n || c.kiep >= w.kiep.length) return;
    const n = t.noi.find((q) => q.k === "gia" && !q.que);
    if (!n) return;
    l.giaCuDat = 1;
    n.ten = c.ho + " gia";
    n.an = 0;
    if (c.ke) {
      const p = W.taoNg({ o: n.id, chu: 1 });
      p.ten = c.ke;
      p.qh = 40;
      p.giaCu = 1;
    }
    W.tin("Nhà họ " + c.ho + " giờ đã là một thế gia" + (c.ke ? ", gia chủ là " + c.ke : "") + ". Trong từ đường có một bài vị không đề tên, năm nào cũng có người lau.", 1);
  };
  const tg0 = W.taoGioi;
  W.taoGioi = function (g) {
    const t = tg0.apply(this, arguments);
    try {
      GT.datGiaCu(t);
    } catch (e) {}
    return t;
  };
  const mn0 = W.motNam;
  W.motNam = function (k) {
    const r = mn0.apply(this, arguments);
    try {
      GT.nam(k || 1);
    } catch (e) {
      if (typeof process !== "undefined" && process.env && process.env.TMLOI) throw e;
    }
    return r;
  };

  /* ---------- giao diện ---------- */
  GT.ui = function (U) {
    const { nut, esc, so, gap, avaCon } = U;
    const con0 = U.TO.con,
      gia0 = U.TO.giatoc;
    U.TO.con = function (id) {
      GT.chuan();
      const c = tim(id),
        r = con0(id);
      if (!c) return r;
      const l = L(),
        ti = TINH[c.tinh] || ["", ""],
        vc = c.vcId && W.ngId(c.vcId),
        han = c.han && tim(c.han);
      let ex =
        '<p class="gt"><b>' +
        ti[0] +
        "</b>: " +
        ti[1].toLowerCase() +
        "." +
        (vc ? " Bạn đời: " + esc(vc.ten) + ", " + vaiNg(vc) + "." : c.vcMa ? " Bạn đời là người ma đạo." : "") +
        (l.keTu === id ? " Người nối dõi." : "") +
        (han ? " Còn giận " + esc(han.ten) + "." : "") +
        (c.chet ? " Đã mất." : c.bo ? " Đã bỏ nhà đi." : "") +
        "</p>";
      let nn = "";
      if (!c.chet && !c.bo) {
        if (c.tuoi >= 18 && !c.vc) nn += nut("gtL|mai|" + id, "Mai mối", c.dam ? "Có người đang dạm hỏi" : "Tìm người trong thiên hạ", { tat: !doiTac(c).length });
        if (c.tuoi >= 16 && l.keTu !== id) nn += nut("gtT|ke|" + id, "Chọn làm người nối dõi", "Anh chị em có đứa sẽ ghen");
      }
      if (c.bo) nn += nut("gtT|goi|" + id, "Viết thư gọi về", c.than < 30 ? "Nó còn giận" : "Có thể nó về");
      r[1] = r[1].replace('<div class="viec">', ex + '<div class="viec">' + nn);
      if (c.chet || c.bo) r[1] = r[1].replace(/<div class="viec">[\s\S]*?<\/div>/, '<div class="viec">' + nn + "</div>");
      return r;
    };
    U.TO.giatoc = function () {
      GT.chuan();
      const r = gia0(),
        l = L(),
        k = l.keTu && tim(l.keTu),
        con = song().length,
        mat = (l.con || []).length - con;
      r[1] =
        "<p><b>Nhà họ " +
        esc(ho()) +
        "</b>: " +
        con +
        " người đang sống" +
        (mat ? ", " + mat + " người đã khuất" : "") +
        ". Nối dõi: " +
        (k ? esc(k.ten) : "chưa chọn") +
        ".</p>" +
        (l.giaThu && l.giaThu.length ? '<p class="gt">Nợ máu: ' + l.giaThu.map((x) => esc(x.ten)).join(", ") + ".</p>" : "") +
        gap("gnk", "Chuyện trong nhà", (l.gnk || []).slice(0, 12).map((x) => '<p class="gt">' + so(x[0]) + " tuổi: " + esc(x[1]) + "</p>").join("") || "<p>Chưa có gì.</p>") +
        r[1];
      return r;
    };
    U.HD.gtT = U.tren((a, b) => (a === "ke" ? GT.datKe(b) : a === "goi" ? GT.goi(b) || "Chưa gọi được" : null));
    U.HD.gtL = U.lam((a, b) => (a === "mai" ? GT.maiMoi(b) : null));
  };
  (root.TKMOD = root.TKMOD || []).push((U) => GT.ui(U));

  root.TKGT = GT;
  if (typeof module !== "undefined") module.exports = GT;
})(typeof window !== "undefined" ? window : globalThis);
