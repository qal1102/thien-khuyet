/* Thiên Khuyết: ngộ đạo, lĩnh ngộ ý cảnh từ những khoảnh khắc trên đường. */
(function (root) {
  const D = root.TKD || require("./data.js"),
    G = root.TKG || require("./engine.js"),
    W = root.TKW || require("./gioi.js");
  const Q = root.TKNQ || require("./nhanqua.js");
  const V2 = root.TKV2 || (typeof require !== "undefined" ? require("./vui2.js") : null);
  const H = {};
  const S = () => G.state(),
    L = () => S().L,
    T = () => W.T && W.T(),
    rnd = () => G.rnd(),
    pick = G.pick,
    may = (p) => rnd() * 100 < p,
    kep = (x, a, b) => Math.max(a, Math.min(b, x)),
    hang = (c) => S().hang.push(c),
    lua = (t, m, a) => [t, m, "v5Chon", a],
    nq = () => Q.nq();
  const cn = (c) => hang(Object.assign({ k: "chon", bg: "tanglam" }, c));

  /* ý: tên, chỉ số, mỗi bậc cộng bao nhiêu, đơn vị */
  const Y = (H.Y = {
    son: ["Sơn ý", "hp", 3, "khí huyết"],
    thuy: ["Thuỷ ý", "giam", 1.5, "giảm sát thương"],
    hoa: ["Hoả ý", "bst", 5, "bạo thương"],
    phong: ["Phong ý", "ne", 2, "né"],
    loi: ["Lôi ý", "loikiep", 3, "giảm uy lực thiên kiếp"],
  });
  const BAC = ["", "Sơ ngộ", "Tiểu thành", "Đại thành", "Viên mãn"];
  /* ba khoảnh khắc này nối vào ý cảnh có sẵn trong game (9 tầng) */
  const CU = { kiem: "kiemy", sat: "sat", sinh: "sinhtu" };
  const tenY = (k) => (Y[k] ? Y[k][0] : CU[k] && D.Y && D.Y[CU[k]] ? D.Y[CU[k]][0] : "ý cảnh");
  H.BAC = BAC;
  /* khoảnh khắc ngộ đạo: ý, câu mở */
  const KHAC = [
    ["kiem", "Một lão tiều phu bổ củi bên đường. Mỗi nhát rìu chỉ một đường, gỗ tách đôi mà lưỡi rìu không chạm đất."],
    ["kiem", "Hai kiếm khách đấu nhau trên mặt hồ. Kẻ thua ngã xuống, kẻ thắng tra kiếm vào vỏ mà nước không gợn sóng."],
    ["son", "Ngươi ngồi dưới chân một ngọn núi đá. Mưa bão ba ngày ba đêm, núi vẫn ở đó, không nói gì."],
    ["son", "Một gốc tùng mọc trên vách đá dựng đứng, rễ cắm vào khe nứt, gió thổi không đổ."],
    ["thuy", "Mưa rơi trên lá sen. Từng giọt lăn vào giữa lá, gom lại, rồi lá nghiêng xuống, đổ hết vào hồ."],
    ["thuy", "Dòng suối gặp tảng đá thì vòng qua. Trăm năm sau, tảng đá mòn thành hòn cuội."],
    ["hoa", "Đêm cháy rừng. Lửa không chọn cây nào, cứ thế lan, nuốt hết, rồi tắt, để lại đất đen màu mỡ."],
    ["hoa", "Lò rèn đầu làng. Người thợ thổi bễ, lửa từ đỏ thành vàng, từ vàng thành trắng."],
    ["phong", "Gió thổi qua đồng lau. Lau rạp xuống rồi đứng dậy, không cây nào gãy."],
    ["phong", "Một con chim ưng lượn ba vòng trên đầu, không vỗ cánh lần nào, rồi lao xuống như một mũi tên."],
    ["loi", "Sét đánh trúng đỉnh núi cách ngươi trăm trượng. Tai ù đi, nhưng trong khoảnh khắc ấy ngươi thấy rõ đường đi của tia sét."],
    ["loi", "Mây đen kéo tới không báo trước. Một tiếng sấm, rồi cả thung lũng im phăng phắc."],
    ["sat", "Ngươi đi ngang bãi chiến trường cũ. Gió vẫn còn mùi sắt gỉ, xương trắng nằm la liệt dưới cỏ."],
    ["sat", "Con hổ già vờn con nai suốt buổi chiều, rồi chỉ cắn một nhát, đúng chỗ."],
    ["sinh", "Mùa xuân trên đồng cháy năm ngoái. Từ đất đen, từng mầm xanh nhú lên, không cần ai trồng."],
    ["sinh", "Một bà đỡ vừa đón đứa trẻ ra đời. Tiếng khóc đầu tiên vang khắp xóm."],
  ];
  const yc = () => (L().yc = L().yc || { y: {}, mam: [], nam: -99, ap: {} });
  const bac = (k) => (CU[k] ? Math.min(4, Math.floor(((L().y || {})[CU[k]] || 0) / 2.3)) : yc().y[k] || 0);
  H.bac = bac;

  /* cộng chỉ số theo bậc, giữ phần cũ để đổi được */
  H.ap = function () {
    const l = L(),
      c = yc(),
      cu = c.ap || {},
      moi = {};
    for (const k of Object.keys(c.y)) {
      if (CU[k]) {
        /* bản cũ từng có kiếm, sát, sinh riêng: đổi sang ý cảnh có sẵn */
        l.y = l.y || {};
        l.y[CU[k]] = Math.min(9, (l.y[CU[k]] || 0) + 2 * c.y[k]);
        delete c.y[k];
        continue;
      }
      if (!Y[k]) continue;
      const s = Y[k][1];
      if (s === "loikiep") continue;
      moi[s] = (moi[s] || 0) + Y[k][2] * c.y[k];
    }
    if (c.vuc) {
      moi.atk = (moi.atk || 0) + 5;
      moi.hp = (moi.hp || 0) + 5;
    }
    for (const s of new Set(Object.keys(cu).concat(Object.keys(moi)))) l.vv[s] = (l.vv[s] || 0) - (cu[s] || 0) + (moi[s] || 0);
    c.ap = moi;
  };
  const loY0 = G.loY;
  if (loY0)
    G.loY = function (ch) {
      const l = L(),
        h = l && l.yc && l.yc.huong;
      if (h && l.r >= 2 && may(60) && (l.y[h] || 0) < 9) {
        l.y[h] = (l.y[h] || 0) + 1;
        delete l.yc.huong;
        ch.push([D.Y[h][0] + " tầng " + l.y[h], 1]);
        return;
      }
      return loY0.apply(this, arguments);
    };
  /* lôi ý giảm uy thiên kiếp */
  const cb0 = G.chuanBi;
  G.chuanBi = function (c) {
    const o = cb0.apply(this, arguments),
      l = L(),
      b = l && l.yc && l.yc.y.loi;
    if (b) o.push(["Lôi ý " + BAC[b], 1 - 0.03 * b]);
    return o;
  };
  /* ý càng sâu, đọc thế đối thủ càng chuẩn */
  Q.dauThem = () => {
    const c = L().yc;
    if (!c) return 0;
    const y = L().y || {};
    return Math.min(20, (c.y.phong || 0) * 3 + Math.floor(((y.kiemy || 0) + (y.sat || 0)) / 2));
  };

  function moKhac() {
    const l = L(),
      c = yc();
    c.nam = nq().nam;
    const ds = KHAC.filter(([k]) => (CU[k] ? ((L().y || {})[CU[k]] || 0) < 9 : bac(k) < 4)),
      [k, txt] = pick(ds.length ? ds : KHAC),
      b = bac(k),
      co = coNgo(k);
    cn({
      txt: txt + (b ? " " + tenY(k) + " trong người ngươi khẽ động." : ""),
      lua: [
        lua("Ngồi xuống lĩnh ngộ", "Cơ hội " + co + "% chạm tới " + tenY(k) + (CU[k] ? "" : b ? " " + BAC[b + 1] : "") + ". Mất một ít thời gian", ["ngo", k]),
        lua("Ghi nhớ, sau này bế quan nghĩ tiếp", "Giữ lại cảm giác này", ["nho", k]),
        lua("Đi tiếp", "", ["bo", k]),
      ],
    });
  }
  const coNgo = (k) => {
    const l = L(),
      b = bac(k),
      ngo = (G.st().van || 0) * 0.3 + (l.r || 0) * 1.5;
    if (CU[k]) return Math.round(kep(45 - ((l.y || {})[CU[k]] || 0) * 4 + ngo, 5, 70));
    return Math.round(kep(62 - b * 14 + ngo, 8, 85));
  };
  function len(k) {
    const c = yc();
    if (CU[k]) {
      /* không cộng thêm tầng, chỉ định hướng: lần bế quan tới chắc chắn ngộ đúng ý này */
      c.huong = CU[k];
      return ["Lần bế quan tới sẽ ngộ ra " + tenY(k), 1];
    }
    c.y[k] = Math.min(4, (c.y[k] || 0) + 1);
    H.ap();
    G.ghi && G.ghi(Y[k][0] + " đạt " + BAC[c.y[k]]);
    if (c.y[k] === 4) W.tin("Người ta đồn có kẻ đã đưa " + Y[k][0] + " tới viên mãn.", 1);
    return [Y[k][0] + " " + BAC[c.y[k]] + ": " + (Y[k][1] === "loikiep" ? "thiên kiếp yếu đi " + Y[k][2] * c.y[k] + "%" : Y[k][3] + " +" + Y[k][2] * c.y[k] + "%"), 1];
  }

  G.v5Chon = function (c, k) {
    const l = L(),
      kq = G.kq,
      y = yc();
    if (c === "bo") return kq("Ngươi đi tiếp. Có những thứ chỉ đến một lần.", []);
    if (c === "nho") {
      y.mam.push(k);
      if (y.mam.length > 3) y.mam.shift();
      return kq("Ngươi khắc khoảnh khắc ấy vào trong lòng. Bế quan, có lẽ sẽ nghĩ thông.", [["Giữ một mầm " + tenY(k), 1]]);
    }
    if (c === "ngo" || c === "mam") {
      if (c === "ngo") G.luot(undefined, { im: 1 });
      if (c === "mam") y.mam = y.mam.filter((x, i) => i !== y.mam.indexOf(k));
      if (may(coNgo(k) + (c === "mam" ? 10 : 0))) return kq(pick(["Thời gian như ngừng lại. Khi ngươi mở mắt, mặt trời đã lặn hai lần.", "Trong đầu ngươi có thứ gì đó vỡ ra, rồi ghép lại theo một cách khác.", "Ngươi bật cười. Hoá ra đơn giản như vậy."]), [len(k)]);
      if (may(12)) {
        Q.tc && Q.tc("ngao", 1);
        if (root.TKV4 && root.TKV4.doiMa) root.TKV4.doiMa(5);
        return kq("Ngươi cố nắm lấy, nó tuột khỏi tay. Đêm ấy ngươi trằn trọc, lòng bứt rứt.", [["Tâm ma +5", 0]]);
      }
      return kq("Ngươi ngồi tới khi trời tối. Cảm giác ấy đến gần, rồi lại xa. Lần sau vậy.", []);
    }
    if (c === "vuc") {
      y.vuc = k;
      H.ap();
      G.ghi && G.ghi("Dung hợp ý cảnh thành lĩnh vực");
      W.tin("Thiên địa chấn động: có người vừa mở ra lĩnh vực của riêng mình.", 1);
      return kq("Hai luồng ý trong người ngươi quấn lấy nhau, rồi lan ra ngoài cơ thể. Trong vòng mười trượng quanh ngươi, trời đất theo ý ngươi.", [["Lĩnh vực: công kích, khí huyết +5%", 1]]);
    }
    return kq("…", []);
  };

  /* bế quan có mầm thì có cơ hội nghĩ thông */
  const mn0 = W.motNam;
  W.motNam = function (k) {
    const r = mn0.apply(this, arguments);
    try {
      const l = L(),
        t = T();
      if (l && t && !t.bc && l.nq) {
        const c = yc(),
          n = nq(),
          y = Math.min(3, k || 1);
        if (S().hang.length <= 5 && !(n.lan && n.nam - n.lan < 1)) {
          if (c.nam <= n.nam - 4 && may(16 * y)) {
            moKhac();
            n.lan = n.nam;
          } else if (c.mam.length && may(10 * y)) {
            const m = c.mam[0];
            cn({
              txt: "Đang ngồi tĩnh toạ, khoảnh khắc năm xưa bỗng trở lại rõ mồn một. " + tenY(m) + " đang gõ cửa.",
              lua: [lua("Nắm lấy", "Cơ hội " + Math.min(95, coNgo(m) + 10) + "%", ["mam", m]), lua("Để sau", "", ["bo", m])],
            });
            n.lan = n.nam;
          } else if (!c.vuc && l.r >= 9 && Object.values(c.y).filter((b) => b >= 3).length >= 2 && may(12 * y)) {
            const hai = Object.keys(c.y).filter((x) => c.y[x] >= 3).slice(0, 2);
            cn({
              bg: "loi",
              txt: Y[hai[0]][0] + " và " + Y[hai[1]][0] + " trong người ngươi đều đã đại thành, bắt đầu va vào nhau. Ép một bên xuống, hay để chúng hoà làm một?",
              lua: [lua("Dung hợp thành lĩnh vực", "Thiên địa sẽ biết", ["vuc", hai.join("+")]), lua("Đè xuống", "Chưa phải lúc", ["bo", hai[0]])],
            });
            n.lan = n.nam;
          }
        }
      }
    } catch (e) {
      if (typeof process !== "undefined" && process.env && process.env.TMLOI) throw e;
    }
    return r;
  };

  if (V2 && V2.DH) {
    V2.DH.vienman = ["Một Ý Thông Thiên", "Có một ý cảnh đã tới viên mãn", { atk: 2, hp: 2 }, () => Object.values((L().yc || {}).y || {}).some((b) => b >= 4)];
    V2.DH.vuc = ["Lĩnh Vực Chi Chủ", "Mười trượng quanh người là trời đất của riêng mình", { atk: 3, hp: 3 }, () => !!(L().yc || {}).vuc];
  }

  H.ui = function (U) {
    const ch0 = U.TO.chuong;
    U.TO.chuong = function () {
      const r = ch0(),
        c = L().yc;
      if (!c) return r;
      const ds = Object.keys(c.y).filter((k) => c.y[k] && Y[k]);
      if (!ds.length && !c.mam.length) return r;
      const h =
        "<h3>Ý cảnh thiên địa</h3>" +
        (ds.length
          ? '<p class="gt">' + ds.map((k) => "<b>" + Y[k][0] + "</b> " + BAC[c.y[k]]).join(" · ") + (c.vuc ? " · <b>Đã mở lĩnh vực</b>" : "") + "</p>"
          : "") +
        (c.mam.length ? '<p class="gt">Đang giữ cảm giác về ' + c.mam.map(tenY).join(", ") + ". Bế quan có khi nghĩ thông.</p>" : "");
      r[1] = r[1].replace("<h3>Tính cách</h3>", h + "<h3>Tính cách</h3>");
      return r;
    };
  };
  (root.TKMOD = root.TKMOD || []).push((U) => H.ui(U));
  H.tenY = tenY;
  root.TKV5 = H;
  if (typeof module !== "undefined") module.exports = H;
})(typeof window !== "undefined" ? window : globalThis);
