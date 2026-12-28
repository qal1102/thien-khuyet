/* Thiên Khuyết: độ phóng khoáng của nữ nhân vật.
   Mỗi nữ nhân vật trưởng thành có p.pk từ 0 (kín đáo) tới 4 (rất phóng khoáng), không phụ thuộc môn phái.
   pk quyết định kiểu trang phục (chọn mặt trong kho theo nhãn trang phục) và ảnh hưởng nhẹ tới cách nàng cư xử, tán tỉnh.
   Bên vẽ đọc p.pk và W.PK.ao để vẽ trang phục khớp. */
(function (root) {
  const G = root.TKG || require("./engine.js"),
    W = root.TKW || require("./gioi.js");
  const Q = root.TKNQ || require("./nhanqua.js");
  const S = () => G.state(),
    L = () => S().L,
    T = () => W.T && W.T(),
    rnd = () => G.rnd(),
    pick = G.pick,
    may = (p) => rnd() * 100 < p,
    kep = (x, a, b) => Math.max(a, Math.min(b, x)),
    tc = (k, v) => Q.tc && Q.tc(k, v),
    cd = (k, v) => Q.cd && Q.cd(k, v),
    kq = (...a) => G.kq(...a);
  const lua = (t, m, a) => [t, m, "v20Chon", a];
  const cn = (c) => S().hang.push(Object.assign({ k: "chon", bg: "nhacu" }, c));
  const loi = (e) => {
    if (typeof process !== "undefined" && process.env && process.env.TMLOI) throw e;
  };

  const NHAN = ["kín đáo", "đoan chính", "duyên dáng", "phóng khoáng", "rất phóng khoáng"];
  /* nhãn trang phục trong kho mặt (nhan.js, cột 6) hợp với từng mức */
  const AO = [
    { dao: 5, doan: 4, giap: 3, quan: 3, quy: 1 },
    { doan: 5, quy: 4, dao: 3, thuong: 3, quan: 2 },
    { thuong: 5, quy: 4, bo: 3, doan: 1 },
    { bo: 5, sexy: 4, gocam: 3, quy: 1 },
    { sexy: 5, gocam: 5, bo: 3 },
  ];
  const TA = [
    ["áo cài kín tới cổ, tay áo dài chấm đất", "đạo bào rộng, tóc búi gọn không lọt một sợi", "áo nhiều lớp, khăn voan che nửa mặt"],
    ["váy áo chỉnh tề, thắt lưng gọn gàng", "áo lụa trơn, cổ cao vừa phải", "áo môn phái phẳng phiu, chỉ cài một cây trâm"],
    ["áo lụa ôm eo, tay áo mỏng thấy cả cổ tay", "váy xẻ nhẹ tới bắp chân, đi qua để lại mùi hương", "cổ áo hơi trễ, đeo một chuỗi ngọc"],
    ["áo lụa mỏng ôm sát người, có lớp lót vừa đủ kín", "váy xẻ cao, bước một bước là lộ chân", "vai trần, khoác hờ một lớp sa mỏng"],
    ["sa mỏng nhiều lớp, đứng ngược sáng thì thấy rõ dáng người", "yếm thêu với áo voan khoác ngoài, chẳng ngại ai nhìn", "váy ren ôm trọn đường cong, đi tới đâu người ta ngoái theo tới đó"],
  ];
  W.PK = { nhan: NHAN, ao: AO };

  const laNu = (p) => p && p.gt === "f" && !p.q && !p.chet && (p.tu || 0) >= 18;
  const hhTong = (p) => {
    if (p.hh) return true;
    const f = p.phe && W.pheId && W.pheId(p.phe);
    return !!(f && /Hợp Hoan/.test(f.ten));
  };
  const nhanAnh = (k) => (root.TKKM && root.TKKM.nhan ? root.TKKM.nhan(k) : null);

  /* gieo độ phóng khoáng cho người mới: nghiêng theo tính cách, Hợp Hoan cởi mở hơn, nhưng chính phái vẫn có người rất phóng khoáng */
  function gieo(p) {
    let m = [0, 1, 1, 2, 2, 2, 3, 3, 4][Math.floor(rnd() * 9)];
    const lech = { gian: 0.6, tham: 0.4, cuong: 0.3, si: 0.3, ngao: 0.2, hien: -0.6, nghia: -0.4, lanh: -0.5 }[p.tam] || 0;
    const ve = { lo: 1.2, nghich: 0.6, phu: 0.5, kieu: 0.4, mu: 0.3, ep: -0.9, trang: -0.8, lanh: -0.6 }[p.ve] || 0;
    m += lech + ve + (hhTong(p) ? 1.4 : 0) + (p.dtu && !hhTong(p) ? -0.3 : 0) + (rnd() - 0.5) * 0.8;
    return kep(Math.round(m), 0, 4);
  }
  /* người cũ trong save: đọc từ trang phục mặt đang có, để cách cư xử khớp với hình */
  function tuAnh(p) {
    const n = nhanAnh(p.anh),
      a = n && n[6];
    const r = rnd() < 0.5;
    if (a === "sexy" || a === "gocam") return r ? 4 : 3;
    if (a === "bo") return r ? 3 : 2;
    if (a === "thuong") return r ? 2 : 1;
    if (a === "quy") return r ? 1 : 2;
    if (a === "doan") return r ? 1 : 0;
    if (a === "dao" || a === "giap" || a === "quan") return r ? 0 : 1;
    return null;
  }

  /* chọn mặt trong kho theo độ phóng khoáng: trang phục nặng hơn môn phái */
  function cai() {
  const KM = root.TKKM;
  if (!KM || !KM.chon || KM.chon.v20) return KM;
  {
    const chon0 = KM.chon;
    const co = (k) => !!(root.TKI && root.TKI.co && root.TKI.co.includes(k));
    const BAC = ["be", "thieu", "tt", "trung", "gia"];
    const bam = (s) => {
      let h = 7;
      for (const x of String(s)) h = (h * 31 + x.charCodeAt(0)) >>> 0;
      return h;
    };
    KM.chon = function (o) {
      if (!o || o.pk === undefined || o.pk === null || o.gt !== "f") return chon0.apply(this, arguments);
      const F = root.TKNH || (root.TKF && !root.TKF.dung ? root.TKF : {}),
        b = BAC.indexOf(o.bac),
        dung = new Set(o.tranh || []),
        w = AO[kep(o.pk, 0, 4)];
      let tot = -1e9,
        ds = [];
      for (const k in F) {
        const n = F[k];
        if (n[0] !== "f" || !co(k) || !/^(l[mf]|p[fm]|hh[fm]|cp[fm])\d/.test(k)) continue;
        const lc = Math.abs(BAC.indexOf(n[1]) - b);
        if (lc > 1) continue;
        let d = -lc * 6 + (n[6] ? w[n[6]] || -4 : -1);
        if (o.toc && n[2] === o.toc) d += 2;
        if (o.phe === "hophoan") d += n[5] === "hophoan" ? 3 : 0;
        else if (n[5] === "hophoan") d -= o.pk >= 3 ? 1 : 6;
        if (n[5] === "chinhphai") d += o.phe === "chinhphai" ? [4, 3, 1, -2, -3][o.pk] : -3;
        if (dung.has(k)) d -= 7;
        if (d > tot) {
          tot = d;
          ds = [k];
        } else if (d === tot) ds.push(k);
      }
      return ds.length ? ds[bam(o.h || "") % ds.length] : chon0.apply(this, arguments);
    };
    KM.chon.v20 = 1;
    const tt0 = KM.theoTuoi;
    if (tt0)
      KM.theoTuoi = function (p, tranh) {
        if (!p || p.gt !== "f" || p.pk === undefined) return tt0.apply(this, arguments);
        const n = KM.nhan(p.anh),
          bb = KM.bac(p.tu || 25);
        if (n && n[1] === bb && co(p.anh)) return p.anh;
        return KM.chon({ gt: "f", bac: bb, toc: n && n[2], pk: p.pk, phe: hhTong(p) ? "hophoan" : p.dtu ? "chinhphai" : null, tranh, h: p.id }) || p.anh;
      };
  }
  return KM;
  }
  function doiAo(p, t) {
    const KM = cai();
    if (!KM || !KM.chon || p.pk === undefined) return;
    if (p.hinh || (L().lu || []).includes(p.id) || p.nghia) return; /* người đã quen mặt thì giữ mặt */
    try {
      const a = KM.chon({ gt: "f", bac: KM.bac(p.tu || 25), pk: p.pk, phe: hhTong(p) ? "hophoan" : p.dtu ? "chinhphai" : null, tranh: (t || T()).ng.filter((x) => !x.chet && x !== p).map((x) => x.anh), h: p.id });
      if (a) p.anh = a;
    } catch (e) {
      loi(e);
    }
  }

  const tao0 = W.taoNg;
  W.taoNg = function (o) {
    const p = tao0.apply(this, arguments);
    try {
      if (laNu(p)) {
        p.pk = gieo(p);
        doiAo(p);
      }
    } catch (e) {
      loi(e);
    }
    return p;
  };
  /* đệ tử tông môn được gán vẻ (p.ve) sau khi tạo, nên gieo lại một lần cho khớp vẻ */
  function soat(t) {
    for (const p of t.ng) {
      if (!laNu(p)) continue;
      if (p.pk === undefined) {
        const a = tuAnh(p);
        p.pk = a === null ? gieo(p) : a;
        if (a === null) doiAo(p, t);
      } else if (p.ve && !p.pkVe) {
        p.pkVe = 1;
        const m = gieo(p);
        if (m !== p.pk) {
          p.pk = m;
          doiAo(p, t);
        }
      }
    }
  }

  /* cách cư xử: người cởi mở dễ thân hơn, người kín đáo thân chậm mà chắc */
  const qh0 = W.themQh;
  W.themQh = function (p, v) {
    if (p && !p.q && p.pk !== undefined && v > 0 && L() && L().gt !== "f") v = Math.round(v * [0.85, 0.95, 1, 1.1, 1.2][p.pk]);
    return qh0.apply(this, [p, v].concat([].slice.call(arguments, 2)));
  };

  const v20 = () => (L().v20 = L().v20 || {});
  function chuyen(t) {
    const l = L(),
      nam = Math.floor(l.tuoi),
      v = v20();
    if (l.gt === "f" || nam - (v.nam || -99) < 4) return false;
    const lu = l.lu || [];
    const o = t.ng.filter((p) => laNu(p) && !lu.includes(p.id) && !p.di && !p.nghia && p.id !== l.su2);
    const mo = o.filter((p) => p.pk >= 3 && W.qh(p) >= 35 && W.qh(p) < 90);
    const kin = o.filter((p) => p.pk === 0 && W.qh(p) >= 55);
    const daLu = lu.map((id) => W.ngId(id)).filter((x) => x && !x.chet);
    if (mo.length && may(55)) {
      const p = pick(mo);
      v.nam = nam;
      v.dem = (v.dem || 0) + 1;
      const txt = pick([
        p.ten + " ghé qua, tóc còn ướt, nói là vừa tắm suối nước nóng sau núi, rủ ngươi tối nay đi xem hội đèn.",
        p.ten + " ngồi xuống bàn ngươi, rót rượu vào chén của mình rồi đẩy sang: \"Uống chung một chén mới tính là quen.\"",
        p.ten + " đi ngang qua, cố ý để dải lụa trên vai rơi xuống trước mặt ngươi, rồi đứng chờ xem ngươi có nhặt không.",
      ]);
      cn({
        txt,
        ai: "ng:" + p.id,
        lua: [
          lua("Nhận lời", "Thân hơn, cám dỗ mỹ sắc tăng nhẹ", ["mo", p.id, "nhan"]),
          lua("Trêu lại một câu", "Xem nàng đáp ra sao", ["mo", p.id, "treu"]),
          daLu.length ? lua("Nói thẳng đã có người", "Giữ lòng với " + daLu[0].ten, ["mo", p.id, "co", daLu[0].id]) : lua("Lịch sự từ chối", "Nàng sẽ hơi dỗi", ["mo", p.id, "tu"]),
        ],
      });
      return true;
    }
    if (kin.length && may(45)) {
      const p = pick(kin);
      v.nam = nam;
      v.dem = (v.dem || 0) + 1;
      cn({
        txt: p.ten + " cúi đầu đưa ngươi một chiếc khăn tay thêu đôi chim, nói nhỏ tới mức ngươi phải hỏi lại. Nói xong thì đi thẳng, không dám quay đầu.",
        ai: "ng:" + p.id,
        lua: [lua("Đuổi theo cảm ơn", "Người kín đáo khó mở lòng, một khi mở là thật", ["kin", p.id, "theo"]), lua("Cất khăn vào ngực áo", "Để lần sau gặp hãy nói", ["kin", p.id, "cat"]), lua("Trả lại khăn", "Nàng sẽ không đưa lần thứ hai", ["kin", p.id, "tra"])],
      });
      return true;
    }
    return false;
  }

  G.v20Chon = function (k, id, c, id2) {
    const p = W.ngId(id),
      l = L();
    if (!p || p.chet) return kq("Người ấy đã đi.", []);
    const ai = "ng:" + p.id;
    if (k === "mo") {
      if (c === "nhan") {
        W.themQh(p, 14);
        cd("sac", 2);
        tc("tinh", 2);
        return kq(pick(["Hội đèn kéo tới nửa đêm. " + p.ten + " khoác tay ngươi suốt đường về, tới cổng mới chịu buông.", "Hai người uống chung một chén, rồi thêm chén nữa. " + p.ten + " cười nhiều hơn mọi ngày."]), [["Thân với " + p.ten + " hơn", 1], ["Cám dỗ mỹ sắc tăng", 0]], { ai });
      }
      if (c === "treu") {
        if (may(60)) {
          W.themQh(p, 10);
          return kq(p.ten + " bật cười, đánh khẽ vào vai ngươi: \"Miệng lưỡi cũng được đấy.\"", [["Thân hơn", 1]], { ai });
        }
        W.themQh(p, -4);
        return kq(p.ten + " nhướng mày, nói một câu còn sắc hơn, rồi bỏ đi để ngươi đứng đó.", [["Lần này thua miệng", 0]], { ai });
      }
      if (c === "co") {
        const s = W.ngId(id2);
        W.themQh(p, -5);
        if (s) W.themQh(s, 5);
        tc("tin", 2);
        return kq(p.ten + " ngẩn ra một chút rồi cười: \"" + (s ? s.ten : "Người ấy") + " may thật.\" Chuyện tới tai " + (s ? s.ten : "người nhà") + ", tối ấy cơm có thêm món.", [["Giữ được lòng", 1]], { ai });
      }
      W.themQh(p, -3);
      return kq(p.ten + " bĩu môi: \"Đồ gỗ đá.\" Nhưng hôm sau gặp vẫn chào.", [], { ai });
    }
    if (k === "kin") {
      if (c === "theo") {
        W.themQh(p, 20);
        return kq("Ngươi đuổi kịp ở đầu cầu. " + p.ten + " đỏ mặt tới tận mang tai, nhưng lần này chịu đứng lại nói chuyện, tới khi trăng lên.", [["Thân với " + p.ten + " hơn nhiều", 1]], { ai });
      }
      if (c === "cat") {
        W.themQh(p, 8);
        return kq("Lần sau gặp, " + p.ten + " thấy góc khăn thò ra khỏi ngực áo ngươi, quay mặt đi mà khoé miệng vẫn cong.", [["Thân hơn", 1]], { ai });
      }
      W.themQh(p, -20);
      return kq(p.ten + " nhận lại khăn, cúi chào thật thấp. Từ đó gặp ngươi chỉ chào hỏi, không hơn.", [["Mất một tấm lòng", 0]], { ai });
    }
    return kq("…", []);
  };

  const mn0 = W.motNam;
  W.motNam = function (k) {
    const r = mn0.apply(this, arguments);
    try {
      const l = L(),
        t = T();
      if (l && t && l.nq && !l.ket) {
        soat(t);
        const lu = (l.lu || []).map((id) => W.ngId(id)).filter((x) => x && !x.chet);
        const mo = lu.filter((p) => p.pk >= 4).length;
        if (mo) cd("sac", 0.4 * mo * Math.min(3, k || 1));
        if (!t.bc && S().hang.length <= 4 && may(14 * Math.min(3, k || 1))) chuyen(t);
      }
    } catch (e) {
      loi(e);
    }
    return r;
  };

  /* bảng người: một dòng ăn mặc */
  (root.TKMOD = root.TKMOD || []).push((U) => {
    const ng0 = U.TO.ng;
    if (!ng0) return;
    U.TO.ng = function (id) {
      const r = ng0.apply(this, arguments);
      try {
        const p = W.ngId(id);
        if (Array.isArray(r) && laNu(p) && p.pk !== undefined) {
          const ds = TA[p.pk],
            ta = ds[(String(p.id).charCodeAt(String(p.id).length - 1) || 0) % ds.length];
          const dong = '<p class="gt">Ăn mặc ' + NHAN[p.pk] + ": " + U.esc(ta) + ".</p>";
          const i = r[1].indexOf('<div class="thanh">');
          r[1] = i >= 0 ? r[1].slice(0, i) + dong + r[1].slice(i) : r[1] + dong;
        }
      } catch (e) {
        loi(e);
      }
      return r;
    };
  });

  root.TKV20 = { gieo, tuAnh, soat, chuyen, NHAN, AO };
})(typeof window !== "undefined" ? window : globalThis);
