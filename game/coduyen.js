/* Thiên Khuyết: thế giới mở tự do (bỏ đường ray 20 quyển), mốc bí cảnh theo lứa tuổi và cơ duyên 3 tầng trong bí cảnh. */
(function (root) {
  "use strict";
  const G = root.TKG || require("./engine.js"), W = root.TKW || G.W, D = root.TKD || require("./data.js");
  const S = () => G.state(), L = () => S() && S().L, T = () => W && W.T && W.T(), ri = G.ri, pick = G.pick, rnd = () => G.rnd(), may = (p) => rnd() * 100 < p;
  const kq = (txt, ch, o) => G.kq(txt, ch || [], o);

  /* Tắt ép buộc đường ray 20 quyển ở đời tự do */
  if (typeof G.boTruyen === "undefined") G.boTruyen = true;

  /* 5 Đại Truyền Thừa Ẩn (Tầng 3 Bí Cảnh) — có mạch truyện tiếp nối theo cảnh giới */
  const TRUYEN_THUA = {
    kiemto: {
      ten: "Tàn Hồn Kiếm Tổ",
      mo: "Một sợi kiếm ý vạn cổ thức tỉnh dưới đáy bí cảnh, nhận ra cốt cách kiên định của ngươi. Lão dặn: tới khi đủ sức bước vào Thượng Giới, hãy chém đứt bia đá phản đồ giúp lão.",
      qua: "atk+10 bao+6",
      sk: "tamkiem"
    },
    danton: {
      ten: "Nghịch Mệnh Đan Đỉnh",
      mo: "Ngươi vốn không có căn cốt hoàn mỹ — nhưng chính kinh mạch rối loạn ấy lại hợp với lò đan cấm kỵ thời cổ! Chiếc đỉnh đen hoá thành ấn ký trong đan điền, biến tạp khí thành lửa luyện đan.",
      qua: "hp+8",
      danPlus: 35,
      nangCan: 1
    },
    cothan: {
      ten: "Cổ Thần Huyết Ấn",
      mo: "Một giọt máu vàng rơi vào mi tâm, thân thể ngươi vang lên tiếng trống sấm. Kẻ nằm dưới đài đá cười khẽ: \"Mượn thân ngươi một vạn năm, tới Nguyên Anh ta sẽ đòi lại.\"",
      qua: "hp+18 atk+12",
      henDoa: 1
    },
    thanhlien: {
      ten: "Thanh Liên Đạo Chủng",
      mo: "Hạt sen xanh non nảy mầm giữa đan điền, toả hơi mát xua sạch tà niệm. Mỗi lần độ đại kiếp, cánh sen sẽ nở thêm một tầng hộ mệnh.",
      qua: "hoi+4 loikiep+12 van+3",
      senCanh: 1
    },
    tinhlo: {
      ten: "Tinh Không Cổ Lệnh",
      mo: "Một mảnh lệnh bài lạnh lẽo mang hoa văn tinh đồ lăn ra khỏi khe đá. Trên mặt lệnh khắc một đường dẫn thẳng tới tầng thứ năm: Hỗn Độn Tinh Hải.",
      qua: "xp+35 van+5",
      moTinhHai: 1
    }
  };

  /* Sự kiện thế giới theo mốc tuổi (ai cũng cùng bước vào lứa tuổi & bí cảnh như nhau) */
  const MOC_TUOI = [18, 30, 55, 110, 220];
  function kiemMocTuoi() {
    const l = L(), t = T();
    if (!l || !l.loCan || !t || t.bc || l.pn || l.lyDo) return;
    l.mocTuoiDa = l.mocTuoiDa || {};
    for (const m of MOC_TUOI) {
      if (l.tuoi >= m && !l.mocTuoiDa[m]) {
        l.mocTuoiDa[m] = 1;
        const bis = t.noi.filter((n) => n.k === "bi" && !n.mat);
        const bi = bis.find((n) => t.thang >= n.mo && t.thang <= n.mo + 9) || bis[0];
        if (bi) {
          bi.mo = Math.floor(t.thang);
          bi.an = 0;
          W.tin("Mốc " + m + " tuổi: " + bi.ten + " mở cửa sớm, tu sĩ cùng lứa bốn phương đổ về tranh cơ duyên!", 1);
          l.biMoi = bi.id;
        }
        break;
      }
    }
  }

  /* Tiếp nối mạch truyện Đại Truyền Thừa ở các cảnh giới sau */
  function kiemTruyenThua() {
    const l = L();
    if (!l || !l.truyenThua || l.lyDo || l.pn) return;
    const tt = l.truyenThua;
    if (tt.id === "cothan" && l.r >= 3 && tt.buoc === 1) {
      tt.buoc = 2;
      S().hang.push({
        k: "chon", bg: "loi", ten: "Lời hẹn của Cổ Thần",
        txt: "Huyết ấn nơi mi tâm nóng rực! Tàn hồn Cổ Thần đứng dậy trong thức hải ngươi, đòi mượn thân thể đoạt xá.",
        lua: [
          ["Vận trọn Nguyên Anh phản phệ, nuốt ngược huyết ấn!", "Đánh trận sống còn, thắng được công/máu +15%", "cdThua", ["cothan", 0], 0],
          ["Chia sẻ một phần thần niệm để lập khế ước", "Công +8%, mất 10% máu", "cdThua", ["cothan", 1], 0]
        ]
      });
    } else if (tt.id === "thanhlien" && l.r >= tt.buoc * 3 && tt.buoc < 4) {
      tt.buoc++;
      l.vv.hp = (l.vv.hp || 0) + 6;
      l.danDoc = Math.max(0, (l.danDoc || 0) - 25);
      W.tin("Thanh Liên Đạo Chủng trong đan điền nở thêm cánh thứ " + tt.buoc + "!", 1);
    } else if (tt.id === "kiemto" && l.r >= 9 && tt.buoc === 1) {
      tt.buoc = 2;
      l.vv.atk = (l.vv.atk || 0) + 12;
      S().hang.push({
        k: "kq", bg: "bg_q_tiendinh".replace(/^bg_/, ""),
        txt: "Vừa đặt chân lên Tiên Giới, tàn hồn Kiếm Tổ bỗng chỉ về phía xa — đạo kiếm ý năm xưa đã hoá thành một toà bia đá nứt giữa mây vàng. Ngươi nhớ ra lời hứa cũ.",
        ch: [["Kiếm Tổ truyền thừa cộng hưởng: công +12%", 1], ["Mở manh mối kẻ phản đồ ở Tiên Giới", 1]]
      });
    }
  }

  G.cdThua = function (id, chon) {
    const l = L(); if (!l) return null;
    if (id === "cothan") {
      if (chon === 0) {
        return W.danh({ ten: "Tàn Hồn Cổ Thần", anh: "q_quy", lv: G.lv(), kho: 0.96, trum: 1, h: "ma", loai: "yeu" }, "cdCoThan", []);
      }
      l.vv.atk = (l.vv.atk || 0) + 8;
      l.mau = Math.max(0.2, l.mau - 0.1);
      return kq("Ngươi ghìm lại một nửa thức hải. Cổ Thần hừ lạnh rồi im lặng — từ nay cả hai cùng tồn tại, cùng phòng bị nhau.", [["Công kích +8%", 1], ["Khế ước với Cổ Thần", 1]]);
    }
    return G.tiep();
  };
  if (W && W.sau) {
    W.sau.cdCoThan = (d, ch) => {
      const l = L(); l.vv.atk = (l.vv.atk || 0) + 15; l.vv.hp = (l.vv.hp || 0) + 15;
      return kq("Ngươi nghiền nát tàn niệm Cổ Thần, nuốt trọn huyết ấn thượng cổ vào Nguyên Anh!", ch.concat([["Đoạt ngược Đạo Quả Cổ Thần: công, máu +15%", 1]]));
    };
  }

  const qua0 = W.qua;
  W.qua = function (m, nhe) {
    const r = qua0.apply(this, arguments);
    kiemMocTuoi();
    kiemTruyenThua();
    return r;
  };

  /* Gắn nút Cảm ứng cấm chế 3 tầng vào bia / đạo vận / đài đạo quả trong bí cảnh */
  const viecBi0 = W.viecBi;
  W.viecBi = function (n) {
    const a = viecBi0.apply(this, arguments);
    const t = T();
    if (t && t.bc && !n.camUng && ["bia", "van", "tamb"].includes(n.k)) {
      a.push(["Cảm ứng cấm chế tầng sâu", "Tuỳ linh căn, thể chất, tín vật & phúc duyên", "biCamUng", [n.id], 0]);
    }
    return a;
  };

  /* Cơ chế 3 tầng cơ duyên: ai cũng vào chung bí cảnh, phẩm chất & duyên quyết định có thấy cốt truyện ẩn không */
  W.f = W.f || {};
  W.f.biCamUng = function (id) {
    const t = T(), l = L(), n = W.noiId(id);
    if (!t || !n || n.camUng) return kq("Cấm chế nơi này đã khép lại sau lần dò trước.", []);
    n.camUng = 1;
    const bac = (D.LC[l.lc] || { bac: 1 }).bac;
    const maxTp = Math.max(0, ...(l.tp || []).map((k) => (D.TP[k] ? D.TP[k][1] : 0)));
    const ngo = l.ngoTinh || 8;
    const van = G.st().van || 0;
    const pheNghich = !!(D.LC[l.lc] && D.LC[l.lc].xau && (l.ll || 0) >= 35);
    const coTinVat = !!l.tinVat;
    const score = bac * 4 + maxTp * 3 + Math.round(ngo * 0.7) + Math.round(van * 0.5) + (coTinVat ? 8 : 0) + (pheNghich ? 10 : 0);

    if (score >= 32 && !l.truyenThua) {
      let tid = pick(["kiemto", "thanhlien", "tinhlo", "cothan"]);
      if (pheNghich || l.tinVat === "dan_lo") tid = "danton";
      else if (l.tinVat === "kiem_gay") tid = "kiemto";
      else if (l.tinVat === "ngoc_co") tid = "tinhlo";
      const tt = TRUYEN_THUA[tid];
      l.truyenThua = { id: tid, buoc: 1, ten: tt.ten };
      const ch = G.ap(tt.qua);
      if (tt.danPlus) { l.vv.dan = (l.vv.dan || 0) + tt.danPlus; ch.push(["Luyện đan +" + tt.danPlus + "%", 1]); }
      ch.unshift(["Đại Truyền Thừa (Tầng 3): " + tt.ten, 1]);
      if (tt.sk && D.C[tt.sk]) ch.push([G.hocSach(tt.sk), 1]);
      if (tt.nangCan) {
        const ks = Object.keys(D.LC), idx = ks.indexOf(l.lc);
        if (idx >= 0 && idx < ks.length - 1) { l.lc = ks[idx + 1]; ch.push(["Cải tạo căn cốt: lên " + D.LC[l.lc].ten, 1]); }
      }
      if (l.tinVat) ch.push(["Cộng hưởng tín vật tuổi thơ: " + G.tenTinVat(l.tinVat), 1]);
      l.danDoc = Math.max(0, (l.danDoc || 0) - 25);
      return kq("Mặt đá nứt toác! Một lối bậc thềm phát ánh ngọc hiện ra dưới chân — **cấm chế thượng cổ nhận ra căn cốt của ngươi**.\n\n" + tt.mo, ch, { bg: "dotpha" });
    }
    if (score >= 18) {
      return {
        k: "chon", bg: "bequan", ten: "Mật thất nội điện (Tầng 2)",
        txt: "Linh quang trên bia cổ gợn sóng rồi mở ra một gian mật thất yên tĩnh sau vách đá. Bên trong có ba vật còn nguyên vẹn.",
        lua: [
          ["Tẩy tủy linh dịch", "Thuần độ linh căn +8, sạch đan độc, tu vi +40", "cdNoiDien", ["tay"]],
          ["Bí tịch cổ tu", "Lĩnh ngộ công pháp hợp căn cốt", "cdNoiDien", ["sach"]],
          ["Thu lấy di bảo cổ", "Nhận pháp bảo phẩm cao hơn cảnh giới", "cdNoiDien", ["do"]]
        ]
      };
    }
    const ch = G.ap("nl:thao+2 lt+65");
    return kq("Cấm chế trơ trơ như đá nguội, chỉ nhả ra một ít dược thảo và linh thạch rơi vãi bên ngoài. Duyên chưa tới, cưỡng cầu vô ích — nhưng người khác chưa chắc cũng gặp như ngươi.", ch, { bg: "mo" });
  };
  G.cdNoiDien = function (k) {
    const l = L(); if (!l) return null;
    if (k === "tay") {
      l.thuan = Math.min(100, (l.thuan || 50) + 8);
      l.danDoc = 0;
      l.xp = Math.min(100, l.xp + 40);
      return kq("Linh dịch mát lạnh gột sạch cặn đan, kinh mạch sáng trong như nước thu.", [["Thuần độ +8 (lên " + l.thuan + ")", 1], ["Xoá sạch đan độc", 1], ["Tu vi +40", 1]], { bg: "dotpha" });
    }
    if (k === "sach") {
      const s = G.hocSach(G.sachRoll(Math.min(5, 1 + Math.floor(l.r / 4) + 1)));
      return kq("Trên bệ đá là một thẻ ngọc xanh. Thần thức vừa chạm vào, cả bộ công pháp khắc sâu vào trí nhớ.", [[s, 1]], { bg: "thuvien" });
    }
    const m = G.nhanDo(G.taoDo(G.phamRoll(1)));
    return kq("Hộp gỗ mục vỡ tan, để lộ một kiện cổ bảo vẫn còn ánh hàn quang.", [[m.ten, 1, m.ph]], { bg: "bequan" });
  };

  /* Thay thanh nhắc đường ray 20 quyển bằng "Thiên Cơ Chỉ Nam" mở hoàn toàn */
  const NQ = root.TKNQ;
  if (NQ) {
    const dmCu = NQ.dongMuc;
    NQ.dongMuc = function (esc) {
      const l = L(), t = T();
      if (!l || !t || t.bc || l.pn) return dmCu ? dmCu(esc) : "";
      if (!l.tuDo) return dmCu ? dmCu(esc) : "";
      if (l.xp >= 100) {
        const vg = G.vuong();
        if (vg === "") return '<button class="hmuc nong" data-a="dotPha"><small>Thiên cơ · Tự do</small>Tu vi đã đầy — ' + (l.t >= 3 ? 'Độ kiếp ' + D.R[l.r + 1] : 'Đột phá ngay') + '</button>';
        return '<button class="hmuc" data-a="moTo|sonha"><small>Cảnh giới vướng</small>' + esc(vg) + '</button>';
      }
      const biMo = t.noi.find((n) => n.k === "bi" && !n.mat && !n.an && t.thang >= n.mo && t.thang <= n.mo + 9);
      if (biMo) return '<button class="hmuc nong" data-a="dichM|n:' + biMo.id + '"><small>Bí cảnh đang mở</small>' + esc(biMo.ten) + ' — tranh cơ duyên</button>';
      const cuc = (t.cuc || []).find((c) => c.biet && !c.xong && c.noi);
      if (cuc) { const n = W.noiId(cuc.noi); if (n) return '<button class="hmuc" data-a="dichM|n:' + n.id + '"><small>Thiên hạ đại sự</small>' + esc(W.tenCuc ? W.tenCuc(cuc) : n.ten) + '</button>'; }
      if ((l.ll || 0) < 15) {
        const moi = t.noi.filter((n) => !n.an && !n.mat && !n.th && W.muc(n.lv) <= 1).sort((a, b) => W.xa(a, t) - W.xa(b, t))[0];
        if (moi) return '<button class="hmuc" data-a="dichM|n:' + moi.id + '"><small>Cần lịch luyện</small>Thăm ' + esc(moi.ten) + ' giải khốn cảnh</button>';
      }
      return '<button class="hmuc" data-a="moTo|sonha"><small>' + esc(D.TENGIOI[t.g] || "Nhân Giới") + ' · Tự do</small>' + (l.truyenThua ? esc(l.truyenThua.ten) + " · " : "") + 'Mở Sơn Hà Đồ toàn cõi</button>';
    };
  }
  root.TKCD = { TRUYEN_THUA };
})(typeof window !== "undefined" ? window : globalThis);
