/* Thiên Khuyết: biểu tượng, nét trang trí, và các màn của Đạo Ấn với Vạn Tượng Cảnh. */
(function (root) {
  const P = root.TKBTH || {};
  const i = (k, c) => (P[k] ? '<svg class="bt' + (c ? " " + c : "") + '" viewBox="0 0 512 512" aria-hidden="true">' + P[k].split("|").map((d) => '<path d="' + d + '"/>').join("") + "</svg>" : "");
  /* nhãn nút nào đi với hình nào: dò từ trên xuống, trúng dòng đầu tiên thì dùng */
  const NHAN = [
    [/^tiếng tăm/i, "tieng"], [/^linh sủng/i, "thu"], [/^cách chơi/i, "sach"], [/^cài đặt/i, "caidat"], [/^động phủ|^về động phủ/i, "gheda"], [/^vạn tượng/i, "vt"], [/^đạo ấn/i, "an"],
    [/^độ kiếp|^đột phá/i, "loi"], [/^vào |^tiến vào/i, "cua"], [/bế quan|nhập định|đả toạ/i, "bequan"], [/tìm nơi|tìm tới|chỉ đường|đi tiếp|^đi tới/i, "timnoi"], [/quanh/i, "do"],
    [/treo thưởng|bảng việc|nhận việc|nhiệm vụ/i, "bang"], [/phường thị|cửa hàng|chợ|tiệm/i, "cho"], [/hàng hoá|đi buôn|buôn/i, "cuoc"], [/trà|nghe ngóng/i, "tra"], [/tháp/i, "thap"], [/truyền tống|phi thăng/i, "dich2"],
    [/đấu giá/i, "podium"], [/cược|đổ thạch|sòng|cờ bạc/i, "doan"], [/trò chuyện|hỏi|bắt chuyện|chào/i, "hoi"], [/tặng/i, "tang"], [/tỉ thí|thách đấu|khiêu chiến|đánh|giao đấu/i, "kim"], [/cướp|trộm|ra tay/i, "cuop"],
    [/kết nghĩa/i, "ketnghia"], [/đạo lữ|song tu|cưới|hôn/i, "yeu"], [/con cháu|con cái|đặt tên/i, "con"], [/thầy|chỉ điểm|sư phụ|dạy/i, "day"], [/chia tay|rủ đi/i, "chao"], [/sát phạt|chiêu hàng/i, "co"],
    [/luyện đan|^luyện chế|đan/i, "lo"], [/rèn|cường hoá|tế luyện|đúc/i, "che"], [/mặc|tháo|trang bị/i, "mac2"], [/bán|đổi lấy/i, "ban2"], [/khoá/i, "khoa"], [/mua/i, "cuoc"], [/công pháp|bí tịch|tàng kinh|đọc/i, "phap"], [/học|lĩnh ngộ|ngộ/i, "sach"],
    [/luyện nhục thân|luyện thể/i, "tith"], [/linh thú|săn|thú cưng/i, "san"], [/hái|dược|thảo/i, "thao"], [/đào|khoáng|mỏ/i, "dao"], [/thăm dò|lục|tìm/i, "do"], [/cắm cờ|chiếm|đất/i, "chiem"], [/công phá|công đánh|đánh chiếm|xuất chinh/i, "quanco"],
    [/tông|môn phái|phái/i, "tong"], [/gia tộc|tộc|nhà/i, "nha"], [/mưu|cục|kế|gài/i, "cuc"], [/luật|quy củ/i, "luat"], [/xử|phạt/i, "xuli"], [/bảng xếp|thiên kiêu|bảng vàng|hạng/i, "bangvang"], [/thành tựu|sưu tập/i, "bangvang"], [/luân hồi/i, "sinh"], [/đốt thọ|thọ/i, "gio"],
    [/cài đặt/i, "caidat"], [/nhạc|âm thanh/i, "nhac"], [/kho lưu|lưu/i, "luu"], [/cheat|chỉnh/i, "cheat"], [/vạn giới|thế giới|giới/i, "giochi"], [/nghỉ|ngủ|chữa thương|dưỡng thương/i, "nghi"], [/rượu|uống|nhậu/i, "ruou"], [/lễ|cúng|thắp hương|đền/i, "le"], [/mộ|xác|quan tài/i, "mo"],
    [/bỏ chạy|rút|chạy|rời/i, "chay"], [/đỡ|thủ|phòng/i, "khien"], [/máu|hồi/i, "hoimau"], [/hứa|giao ước|khế|ký/i, "dong"], [/nhân mạch|cố nhân/i, "nguoi"], [/thế cục|thiên hạ|thế lực/i, "thecuc"], [/thư|tin/i, "mail"], [/xem|soi/i, "xem"], [/ấn/i, "an"], [/lên đường|đi/i, "timnoi"],
  ];
  P.podium = P.podium || P.bangvang;
  const doTim = (t) => { for (const [r, k] of NHAN) if (r.test(t)) return P[k] ? k : ""; return ""; };
  const TAB = { tui: "tui", phap: "phap", nguoi: "nguoi", thecuc: "thecuc", them: "them" };
  function trang(el) {
    el.querySelectorAll(".viec>button:not(.cobt),.dviec>button:not(.cobt)").forEach((b) => {
      const t = (b.firstChild && b.firstChild.textContent) || "", k = doTim(t) || doTim(b.textContent);
      b.classList.add("cobt");
      if (k) b.insertAdjacentHTML("afterbegin", i(k)); else b.classList.add("kobt");
    });
    el.querySelectorAll(".tab button:not(.cobt)").forEach((b) => { const k = TAB[(b.dataset.a || "").split("|")[1]]; b.classList.add("cobt"); if (k) b.insertAdjacentHTML("afterbegin", i(k)); });
    /* món đồ, công pháp: ô vuông viền màu phẩm, hình theo loại */
    el.querySelectorAll(".kh:not(.covat),.ds>.mon:not(.covat)").forEach((k) => {
      const ph = k.querySelector("i.ph"); if (!ph) return;
      const t = (ph.nextSibling && ph.nextSibling.textContent || "").trim(), m = (k.querySelector("small") || {}).textContent || "", hinh = hinhVat(t, m);
      if (!hinh) return;
      if (ph.parentNode === k) { const s = document.createElement("span"); while (k.firstChild) s.appendChild(k.firstChild); k.appendChild(s); }
      k.classList.add("covat"); k.insertAdjacentHTML("afterbegin", '<span class="ovat" style="--p:' + (ph.style.getPropertyValue("--p") || "#aaa") + '">' + i(hinh) + "<em>" + ph.textContent + "</em></span>");
    });
    el.querySelectorAll(".chs .ch:not(.cobt)").forEach((b) => { b.classList.add("cobt"); const id = (b.dataset.a || "").split("|")[1], c = root.TKG.ct(id), k = id === "phocong" ? "s_phocong" : id === "thu" ? "s_thu" : hinhChieu(id, c); if (P[k]) b.insertAdjacentHTML("afterbegin", i(k)); });
  }
  const VUKHI = [[/phiến/i, "e_moc3"], [/cung|nỏ|tiễn/i, "san"], [/thương|kích|mâu/i, "halberd"], [/đao|nhẫn|rìu|phủ/i, "k3"], [/bút/i, "bang"], [/cầm|tiêu|sáo|linh|chuông/i, "k4"], [/đỉnh|lô|lư/i, "lo"], [/kính|gương/i, "b8"], [/ấn|tháp/i, "thap"], [/phiên|kỳ|cờ/i, "n6"], [/châu|hạt|ngọc/i, "c1"], [/trượng|côn|bổng|tiên/i, "staff"]];
  const LOAIDO = [[/^vũ khí/i, "vk"], [/^pháp bào|^giáp/i, "bao"], [/^phát quan|^mũ|^quan/i, "quan"], [/^(chiến )?hài|^ủng|^giày/i, "giay"], [/^ngọc bội|^ngọc/i, "ngoc"], [/^nhẫn/i, "nhan"]];
  function hinhVat(t, m) {
    for (const [r, k] of LOAIDO) if (r.test(m)) { if (k !== "vk") return k; for (const [q, x] of VUKHI) if (q.test(t)) return P[x] ? x : "kiem"; return "kiem"; }
    const D = root.TKD, id = Object.keys(D.C).find((k) => D.C[k].ten === t), c = id ? D.C[id] : null; if (c) return hinhChieu(id, c);
    const h = m.match(/^Hệ (\S+)/), kh = h && Object.keys(D.H).find((k) => D.H[k] === h[1].replace(/[.,]$/, "")); return kh ? hinhChieu(t, { h: kh }) : "";
  }
  /* chiêu cùng hệ mà khác hình, để liếc là nhận ra */
  const HE = { kim: ["k3", "k5", "k6", "k7", "k8", "k2"], loi: ["l1", "l2", "l4", "l7", "l9", "loi"], hoa: ["h1", "h5", "h6", "h8", "h9", "hoa"], tho: ["t5", "t6", "t7", "t8", "t9"], ma: ["u3", "n3", "n5", "n8", "u6", "ma"], thuy: ["e_thuy1", "e_thuy2", "e_thuy3", "e_thuy4", "thuy"], moc: ["e_moc1", "e_moc2", "e_moc3", "e_moc4", "moc"] };
  function hinhChieu(id, c) { const a = HE[c && c.h]; if (!a) return c && c.h; let h = 5; for (const x of String(id)) h = (h * 33 + x.charCodeAt(0)) >>> 0; return a[h % a.length]; }
  root.TKBT = { i, trang, hinhChieu, co: (k) => !!P[k], doTim };

  (root.TKMOD = root.TKMOD || []).push((U) => {
    const G = root.TKG, W = root.TKW, D = root.TKD, DA = root.TKDA, VT = root.TKVT, AM = root.TKN, { MAN, TO, HD, nut, nho, esc, so, dat, datNen, datHinh, hinhTa, ve, dinh, kh, nhac, sang, bay } = U;
    const S = () => G.state(), A = DA.A;
    const LA = ["I", "II", "III"];
    const mauAn = (o) => (o.p === "bao" ? "#e6c35c" : o.p === "x" ? "#c9b99a" : o.p === "hop" ? "#fff0c0" : DA.DUONG[o.p][1]);
    const hinhAn = (id, c) => '<span class="an ' + (c || "") + " h" + A[id].h + '" style="--m:' + mauAn(A[id]) + '">' + i(id) + "</span>";
    U.hinhAn = hinhAn;
    const tenHiem = (o) => (o.p === "hop" ? "Hợp Đạo" : o.p === "bao" ? "Dị bảo" : ["Thường", "Hiếm", "Tuyệt"][o.h]);
    /* chữ trong ngoặc nhọn đã thay bằng số của cấp sẽ nhận */
    const loiMo = (id, l, cu) => { const o = A[id]; let t = esc(DA.loiAn(id, l)); if (cu && o.x[0]) t = esc(o.mo).replace(/\{x\}/g, '<s>' + String(o.x[cu - 1]).replace(".", ",") + "</s> <b>" + String(o.x[l - 1]).replace(".", ",") + "</b>"); else if (o.x[0]) t = esc(o.mo).replace(/\{x\}/g, "<b>" + String(o.x[l - 1]).replace(".", ",") + "</b>"); return t; };
    /* bấm ấn này thì đường đạo chạm mốc nào */
    const cham = (id) => { const o = A[id]; if (o.p === "hop") return "Kết hợp " + o.q.map((p) => DA.DUONG[p][0]).join(" với "); const d = DA.DUONG[o.p]; if (!d) return ""; const t = DA.tang(o.p) + 1, m = DA.MOC.indexOf(t), sau = DA.MOC.find((x) => x > t); return '<em style="color:' + d[1] + '">' + d[0] + " " + t + (sau ? "/" + sau : "") + "</em>" + (m >= 0 ? '<strong>Khai mở: ' + DA.CONG[o.p][m] + "</strong>" : ""); };
    const thanhDao = () => { const a = Object.keys(DA.DUONG).map((p) => [p, DA.tang(p)]).filter((x) => x[1]).sort((x, y) => y[1] - x[1]); return a.length ? '<div class="tdao">' + a.map(([p, n]) => '<span style="--m:' + DA.DUONG[p][1] + '"' + (n >= 3 ? ' class="mo"' : "") + ">" + i("d_" + p) + n + "</span>").join("") + "</div>" : ""; };

    /* ---------- chọn một trong ba ---------- */
    let daAn = null, dangChon = false;
    MAN.daoan = (c) => {
      const L = S().L, co = DA.co(), moi = daAn !== c, vt = c.vtc && L.vtc; daAn = c; dangChon = false;
      datNen(vt ? "vt" + (Math.min(2, vt.tang) + 1) : c.nen || "daoan"); datHinh(null);
      const doi = vt ? vt.doi : DA.da().doi, hang = S().hang.filter((q) => q.k === "daoan").length;
      if (moi) AM.keu(c.ds.some((x) => A[x].h >= 2) ? "hiem" : "tich");
      dat(dinh("Đạo Ấn", hang ? "Còn " + (hang + 1) + " lần chọn" : "Chọn một, theo ngươi " + (vt ? "tới hết chuyến" : "cả đời")) + '<div class="khung chonan"><p class="ke">' + esc(c.loi) + "</p>" + thanhDao() + '<div class="ans">' + c.ds.map((id, j) => {
        const o = A[id], cu = co[id] || 0, l = Math.min(o.max || 3, cu + 1);
        return '<button class="thean h' + o.h + (moi ? "" : " yen") + '" style="--m:' + mauAn(o) + ";--i:" + j + '" data-a="chonAn|' + id + '">' + hinhAn(id) + "<span><b>" + esc(o.ten) + (o.max === 1 ? "" : " " + LA[l - 1]) + '</b><small class="loai">' + tenHiem(o) + (cu ? ", đang có cấp " + cu : "") + "</small><i>" + loiMo(id, l, cu) + "</i>" + cham(id) + "</span></button>";
      }).join("") + '</div><div class="hang">' + nut("doiAn", "Đổi ba ấn khác", "Còn " + doi + " lần", { cl: "nut nhat", tat: !(doi > 0) }) + nut("boAn", "Bỏ qua", vt ? "" : "Lấy chút tu vi", { cl: "nut nhat" }) + "</div></div>", "daoan");
    };
    const xongChon = (f, b) => { if (dangChon) return; dangChon = true; const th = document.querySelectorAll(".thean"); if (!S().opt.dong || !th.length) { f(); return ve(); } th.forEach((e) => e.classList.add(e === b ? "lay" : "bo")); setTimeout(() => { f(); ve(); }, 420); };
    HD.chonAn = (id) => { const b = document.querySelector('.thean[data-a="chonAn|' + id + '"]'); AM.keu(A[id].h >= 2 ? "len" : "tich"); if (AM.rung) AM.rung(A[id].h >= 2 ? [30, 20, 60] : 20); if (A[id].h >= 1) sang(mauAn(A[id])); xongChon(() => { if (S().canh && S().canh.k === "daoan") G.anChon(id); }, b); };
    HD.doiAn = () => { if (dangChon) return; daAn = null; G.anDoi(); ve(); };
    HD.boAn = () => { if (dangChon) return; G.anBo(); ve(); };

    /* ---------- tờ Đạo Ấn ---------- */
    const hangAn = (id, l) => '<div class="han">' + hinhAn(id, "nho2") + "<span><b>" + esc(A[id].ten) + (A[id].max === 1 ? "" : " " + LA[l - 1]) + "</b><small>" + loiMo(id, l) + "</small></span></div>";
    TO.daoan = () => {
      const co = DA.co(), a = Object.keys(DA.DUONG).map((p) => [p, DA.tang(p)]).sort((x, y) => y[1] - x[1]), L = S().L, r = Object.keys(co).filter((k) => ["bao", "x", "hop"].includes(A[k].p));
      return ["Đạo Ấn", (L.vtc ? '<p>Trong Vạn Tượng Cảnh, ấn của đời thật lặng đi. Dưới đây là những thứ nhặt được trong chuyến này.</p>' : "<p>Mỗi lần lên một bậc thì chọn một ấn. Đi sâu một đường thì khai mở cộng hưởng ở mốc 3, 6 và 10. Hai đường cùng đủ 3 thì có thể gặp Hợp Đạo.</p>") + (r.length ? r.map((k) => hangAn(k, 1)).join("") : "") +
        a.map(([p, n]) => { const d = DA.DUONG[p], c = Object.keys(co).filter((k) => A[k].p === p); return '<details class="duong" data-g="d' + p + '"' + (n ? " open" : "") + ' style="--m:' + d[1] + '"><summary>' + i("d_" + p) + "<span><b>" + d[0] + "</b><small>" + d[2] + '</small></span><em>' + n + '</em></summary><div class="mocs">' + DA.CONG[p].map((x, j) => '<div class="' + (n >= DA.MOC[j] ? "dat" : "") + '"><b>' + DA.MOC[j] + "</b>" + x + "</div>").join("") + "</div>" + c.map((k) => hangAn(k, co[k])).join("") + "</details>"; }).join("") + nut("moTo|daotang", "Đạo Tàng", "Mở những ấn còn khoá", { cl: "nut nhat" })];
    };
    TO.daotang = () => {
      const w = DA.WD(), k = Object.keys(A).filter((x) => A[x].kh), g = VT.GIAMO + Object.keys(w.mo).length * 15, thay = Object.keys(w.thay).filter((x) => A[x] && !["bao", "x"].includes(A[x].p)).length, tong = Object.keys(A).filter((x) => !["bao", "x"].includes(A[x].p)).length;
      return ["Đạo Tàng", "<p>Ngộ kiếm được trong Vạn Tượng Cảnh, giữ qua mọi kiếp. Ấn đã mở thì kiếp nào cũng có thể gặp.</p><div class=\"cs3\"><div><b>" + w.ngo + "</b><span>Ngộ đang có</span></div><div><b>" + g + "</b><span>Giá mở ấn kế</span></div><div><b>" + thay + "/" + tong + "</b><span>Ấn đã thấy</span></div></div>" +
        k.map((x) => '<div class="han' + (w.mo[x] ? "" : " khoa") + '">' + hinhAn(x, "nho2") + "<span><b>" + esc(A[x].ten) + "</b><small>" + DA.DUONG[A[x].p][0] + ". " + loiMo(x, 1) + "</small></span>" + (w.mo[x] ? '<em class="roi">Đã mở</em>' : nho("moAnKh|" + x, "Mở", { tat: w.ngo < g })) + "</div>").join("")];
    };
    HD.moAnKh = (x) => { const r = G.datMo(x); if (r) { AM.keu("hiem"); nhac(r); } U.veTo(); U.luu(); };

    /* ---------- Vạn Tượng Cảnh ---------- */
    let uyChon = 0;
    TO.vantuong = () => {
      const w = VT.WV(), L = S().L, d = VT.duocVao(); uyChon = Math.min(uyChon, w.uyMax);
      return ["Vạn Tượng Cảnh", '<div class="anhn cao" style="background-image:linear-gradient(180deg,transparent 45%,var(--muc2)),url(' + U.url("bg_vt1") + ')"></div><p>Một cánh cửa đứng giữa trời đất, không thuộc giới nào. Bên trong, đường rẽ mỗi lần mỗi khác, và mọi thứ mạnh yếu đều soi theo người bước vào.</p><ul class="gach"><li>Vào tay trắng: ấn của đời thật lặng đi, nhặt ấn mới dọc đường mà ghép.</li><li>Ba tầng, mỗi tầng một trùm. Hạ trùm xong thì chọn: xuống tiếp hay mang của về.</li><li>Ngã xuống không mất mệnh, chỉ rơi hơn nửa số của.</li><li>Ra khỏi cửa được giữ một ấn mang về đời thật.</li></ul>' +
        '<div class="cs3"><div><b>' + w.sau + "</b><span>Tầng sâu nhất</span></div><div><b>" + w.thang + "</b><span>Lần đi hết</span></div><div><b>" + DA.WD().ngo + "</b><span>Ngộ</span></div></div>" +
        '<h3>Thiên Uy</h3><p class="gt">' + (w.uyMax ? "Càng cao địch càng khó, của và Ngộ càng nhiều. Đi hết ba tầng ở mức cao nhất thì mở mức kế." : "Đi hết ba tầng một lần thì mở mức đầu tiên.") + '</p><div class="loc uy">' + Array.from({ length: w.uyMax + 1 }, (_, n) => nut("uyVt|" + n, String(n), "", { p: uyChon === n })).join("") + "</div>" + (uyChon ? '<ul class="gach">' + VT.UY.slice(0, uyChon).map((x) => "<li>" + x + "</li>").join("") + "</ul>" : "") +
        nut("vaoVt", "Bước qua cửa", d ? "" : L.lyDo ? "" : "Xong việc trước mắt đã", { cl: "nut", tat: !d }) + '<div class="hang" style="margin-top:8px">' + nut("ngayVt", "Cửa hôm nay", w.ngay === VT.ngayNay() ? "Kỷ lục " + w.ngayD + " điểm" : "Bản đồ chung cho cả ngày", { cl: "nut nhat", tat: !d }) + nut("moTo|daotang", "Đạo Tàng", "Dùng Ngộ mở ấn", { cl: "nut nhat" }) + "</div>" + '<h3>Cột mốc</h3><p class="gt">Đã đạt ' + VT.MOCV.filter((m) => (w.moc || {})[m[0]]).length + "/" + VT.MOCV.length + '. Mỗi cột mốc thưởng Ngộ một lần, giữ qua mọi kiếp.</p><div class="cmoc">' + VT.MOCV.slice().sort((a, b) => ((w.moc || {})[a[0]] ? 1 : 0) - ((w.moc || {})[b[0]] ? 1 : 0)).map((m) => '<div class="' + ((w.moc || {})[m[0]] ? "xong" : "") + '"><b>' + m[1] + "</b><small>" + m[2] + "</small><em>" + ((w.moc || {})[m[0]] ? "Đã đạt" : "+" + m[3]) + "</em></div>").join("") + "</div>"];
    };
    HD.uyVt = (n) => { uyChon = +n; U.veTo(); };
    HD.vaoVt = () => { U.dong(); U.loang(() => { if (G.vtVao(uyChon) === null) nhac("Chưa vào được lúc này."); ve(); }); };
    HD.ngayVt = () => { U.dong(); U.loang(() => { if (G.vtNgay() === null) nhac("Chưa vào được lúc này."); ve(); }); };

    const TENO = { tran: ["a_tran", "Trận", "#cfc6b4"], tinh: ["a_tinh", "Tinh anh", "#ff8a6e"], ngo: ["a_ngo", "Kỳ ngộ", "#9fd0c4"], cho: ["a_cho", "Chợ", "#e6c35c"], bau: ["a_bau", "Bảo vật", "#ffd76a"], nghi: ["a_nghi", "Nghỉ chân", "#8fd06a"], trum: ["a_trum", "Trùm", "#ff5a46"] };
    const dauVt = (v) => '<div class="vtd"><div class="vtt"><b>Tầng ' + (v.tang + 1) + "</b><small>" + (v.ngay ? "Cửa hôm nay" : "Thiên Uy " + v.uy) + '</small></div><div class="vtm"><u class="mau"><i style="transform:scaleX(' + S().L.mau.toFixed(3) + ')"></i><s>Máu ' + Math.round(S().L.mau * 100) + '%</s></u><div class="vtc"><span>' + i("vun") + v.vun + "</span><span>" + i("a_tran") + v.thang + '</span></div></div><button class="tron" data-a="moTo|daoan" aria-label="Ấn đang có">' + i("an") + '</button><button class="tron" data-a="moTo|vtmenu" aria-label="Rời cảnh">' + i("chay") + "</button></div>";
    const daiAn = (v) => { const a = Object.keys(v.an); return a.length ? '<div class="daian">' + a.map((k) => '<button data-a="xemAn|' + k + '" aria-label="' + esc(A[k].ten) + '">' + hinhAn(k, "nho2") + (v.an[k] > 1 ? "<em>" + v.an[k] + "</em>" : "") + "</button>").join("") + "</div>" : ""; };
    MAN.vtban = () => {
      const v = S().L.vtc, duoc = VT.toiDuoc().map(String), H = VT.HANG + 1, C = VT.COT, X = (c) => 14 + (c * 72) / (C - 1), Y = (h) => 100 - ((h + 0.6) * 100) / (H + 0.25);
      datNen("vt" + (Math.min(2, v.tang) + 1)); datHinh(null);
      const lech = (h, c) => { const s = Math.sin((h * 7.3 + c * 13.7 + (v.hat % 97)) * 1.7) * 3.2; return X(c) + s; };
      let d = "", o = "";
      v.map.forEach((r, h) => r.forEach((q, c) => {
        if (!q) return;
        const day = v.h === h && v.c === c, toi = !v.trumXong && h === v.h + 1 && duoc.includes(String(c));
        (h === VT.HANG - 1 ? ["trum"] : q.n).forEach((c2) => { const x1 = lech(h, c), x2 = c2 === "trum" ? 50 : lech(h + 1, c2), y1 = Y(h), y2 = Y(h + 1), di = q.qua && (c2 === "trum" ? v.oTrum : v.map[h + 1][c2].qua), mo = day && !di; d += '<path class="' + (di ? "di" : mo ? "mo" : "") + '" d="M' + x1.toFixed(1) + " " + y1.toFixed(1) + " Q" + ((x1 + x2) / 2 + (x2 - x1) * 0.15).toFixed(1) + " " + ((y1 + y2) / 2 + 1).toFixed(1) + " " + x2.toFixed(1) + " " + y2.toFixed(1) + '"/>'; });
        const t = TENO[q.k]; o += '<button class="vto o_' + q.k + (q.qua ? " qua" : "") + (day ? " day" : "") + (toi ? " toi" : "") + '" style="left:' + lech(h, c).toFixed(1) + "%;top:" + Y(h).toFixed(1) + "%;--m:" + t[2] + '" data-a="' + (toi ? "diVt|" + c : "tenVt|" + q.k) + '" aria-label="' + t[1] + (toi ? ", đi được" : "") + '">' + i(t[0]) + (toi ? "<b>" + t[1] + "</b>" : "") + "</button>";
      }));
      const tr = duoc.includes("trum"); o += '<button class="vto o_trum' + (tr ? " toi" : "") + '" style="left:50%;top:' + Y(VT.HANG).toFixed(1) + "%;--m:" + TENO.trum[2] + '" data-a="' + (tr ? "diVt|trum" : "tenVt|trum") + '" aria-label="Trùm">' + i("a_trum") + "<b>" + VT.TRUM[Math.min(2, v.tang)][(v.hat + v.tang) % 2][0] + "</b></button>";
      dat(dauVt(v) + '<div class="vtb"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' + d + "</svg>" + o + "</div>" + daiAn(v), "vtban");
    };
    HD.diVt = (c) => { AM.keu("tich"); const f = () => { G.vtDi(c); ve(); }; const v = S().L.vtc, k = c === "trum" ? "trum" : (v.map[v.h + 1][c] || {}).k; ["tran", "tinh", "trum"].includes(k) ? U.loang(f) : f(); };
    HD.tenVt = (k) => nhac(TENO[k][1] + { tran: ": thắng thì chọn một ấn", tinh: ": khó hơn nhiều, thắng được ấn Hiếm, có khi thêm dị bảo", ngo: ": không biết trước chuyện gì", cho: ": mua ấn, dị bảo, hồi máu bằng vụn", bau: ": chọn một dị bảo", nghi: ": hồi máu, hoặc mài một ấn lên cấp", trum: ": hạ được thì chọn đi tiếp hay mang của về" }[k]);
    TO.xemAn1 = (k) => [A[k].ten, '<div class="xeman">' + hinhAn(k, "to2") + "<p>" + tenHiem(A[k]) + (DA.DUONG[A[k].p] ? ", " + DA.DUONG[A[k].p][0] : "") + "</p><p><b>" + loiMo(k, Math.max(1, DA.co()[k] || 1)) + "</b></p></div>"];
    HD.xemAn = (k) => U.moTo("xemAn1", k);
    TO.vtmenu = () => { const v = S().L.vtc; if (!v) return ["Vạn Tượng Cảnh", "<p>Ngươi đang ở ngoài.</p>"]; return ["Rời cảnh", "<p>Của mang theo lúc này: <b>" + VT.chuCua() + "</b>. Bẻ ngọc truyền tống bây giờ thì chỉ mang ra được sáu phần. Muốn trọn vẹn thì hạ trùm tầng này đã.</p>" + nut("boVt", "Bẻ ngọc, rời khỏi đây", "", { cl: "nut" }) + '<div style="height:8px"></div>' + nut("dong", "Ở lại", "", { cl: "nut nhat" })]; };
    HD.boVt = () => { U.dong(); G.vtBo(); ve(); };
    MAN.vtcho = () => {
      const v = S().L.vtc, c = v && v.cho; if (!c) { S().canh = null; return ve(); } datNen("vtcho"); datHinh(null);
      const mon = (l, k) => k.map(([id, g, het]) => '<button class="thean yen h' + A[id].h + (het ? " het" : "") + '" style="--m:' + mauAn(A[id]) + '" data-a="muaVt|' + l + "|" + id + '"' + (het || v.vun < g ? " disabled" : "") + ">" + hinhAn(id) + "<span><b>" + esc(A[id].ten) + (A[id].max === 1 ? "" : " " + LA[Math.min(2, DA.co()[id] || 0)]) + '</b><small class="loai">' + tenHiem(A[id]) + (DA.DUONG[A[id].p] ? ", " + DA.DUONG[A[id].p][0] : "") + "</small><i>" + loiMo(id, Math.min(A[id].max || 3, (DA.co()[id] || 0) + (het ? 0 : 1)) || 1) + '</i></span><strong class="gia">' + (het ? "Đã lấy" : i("vun") + g) + "</strong></button>").join("");
      dat(dinh("Chợ bóng", "Người bán không có bóng. Ngươi có " + v.vun + " vụn") + '<div class="khung chonan cho"><div class="ans">' + mon("an", c.an) + mon("bao", c.bao) + '</div><div class="hang">' + nut("muaVt|hoi", "Chén thuốc, " + c.hoi + " vụn", c.hoiX ? "Uống rồi" : "Hồi 30% máu", { cl: "nut nhat", tat: c.hoiX || v.vun < c.hoi || S().L.mau >= 0.995 }) + nut("muaVt|mai", "Thợ mài, " + c.mai + " vụn", c.maiX ? "Mài rồi" : "Một ấn ngẫu nhiên lên cấp", { cl: "nut nhat", tat: c.maiX || v.vun < c.mai }) + "</div>" + nut("roiCho", "Đi tiếp", "", { cl: "nut" }) + "</div>", "daoan");
    };
    HD.muaVt = (k, id) => { const r = G.vtMua(k, id); if (r) { AM.keu("hiem"); nhac(r); } else nhac("Chưa mua được."); const b = document.querySelector(".khung"), y = b ? b.scrollTop : 0; ve(); const b2 = document.querySelector(".khung"); if (b2) b2.scrollTop = y; };
    HD.roiCho = () => { G.vtRoiCho(); ve(); };
    MAN.vtgiu = (c) => {
      datNen("vankiem"); hinhTa("lech"); const o = DA.da().co;
      dat(dinh("Mang về", "Một dấu ấn chịu theo ngươi ra ngoài") + '<div class="khung chonan"><p class="ke">Những dấu ấn trong chuyến đi đang nhạt dần. Ngươi chỉ kịp nắm lấy một.</p><div class="luoian">' + c.ds.map((k) => '<button data-a="giuVt|' + k + '">' + hinhAn(k) + "<b>" + esc(A[k].ten) + "</b><small>" + ((o[k] || 0) >= (A[k].max || 3) ? "đã đủ cấp, đổi lấy tu vi" : o[k] ? "lên cấp " + (o[k] + 1) : DA.DUONG[A[k].p] ? DA.DUONG[A[k].p][0] : "Hợp Đạo") + "</small></button>").join("") + "</div></div>", "daoan");
    };
    HD.giuVt = (k) => { AM.keu("len"); sang(mauAn(A[k])); G.vtGiu(k); ve(); };

    /* ---------- lối vào ---------- */
    U.nutBen = () => { const L = S().L, n = Object.values(DA.da().co).length; return L.tgs && !W.T().bc ? '<button class="tron vt" data-a="moTo|vantuong" aria-label="Vạn Tượng Cảnh">' + i("vt") + "</button>" + '<button class="tron" data-a="moTo|daoan" aria-label="Đạo Ấn, đang có ' + n + '">' + i("an") + "</button>" + '<button class="tron" data-a="bienGioi" aria-pressed="' + !!S().opt.bien + '" aria-label="Địa bàn các thế lực">' + i("chiem") + "</button>" : ""; };
    HD.bienGioi = () => { const o = S().opt; o.bien = !o.bien; ve(); if (o.bien) nhac("Mỗi màu là một thế lực, viền sáng là biên giới. Vàng là đất của ngươi. Tên từng phe ở Thế cục."); U.luu(); };
    const them0 = TO.them; TO.them = (...a) => { const r = them0(...a); r[1] = r[1].replace('<div class="viec">', '<div class="viec">' + nut("moTo|vantuong", "Vạn Tượng Cảnh", VT.WV().sau ? "Sâu nhất tầng " + VT.WV().sau : "Bí cảnh ngã rẽ", { cl: "bi" }) + nut("moTo|daoan", "Đạo Ấn", DA.tenDao() || "Chưa có đường", {})); return r; };

    /* ---------- cheat: ấn, Ngộ, Vạn Tượng ---------- */
    let muAn = false;
    const cheat0 = TO.cheat, mu0 = HD.muCheat;
    HD.muCheat = (k) => { muAn = k === "an"; if (muAn) return U.veTo(); return mu0(k); };
    TO.cheat = (...a) => {
      const r = cheat0(...a), L = S().L; if (!L || !L.da) return r;
      const j = r[1].indexOf("</div>"), dau = r[1].slice(0, j), nutAn = nut("muCheat|an", "Đạo Ấn", "", { p: muAn });
      if (!muAn) { r[1] = dau + nutAn + r[1].slice(j); return r; }
      const co = L.vtc ? L.vtc.an : L.da.co, w = DA.WD(), c = (a, t, p) => U.chip("anCh|" + a, t, p);
      const nhom = Object.keys(DA.DUONG).map((p) => [DA.DUONG[p][0], Object.keys(A).filter((x) => A[x].p === p)]).concat([["Hợp Đạo", Object.keys(A).filter((x) => A[x].p === "hop")]], L.vtc ? [["Dị bảo", Object.keys(A).filter((x) => A[x].p === "bao")]] : []);
      r[1] = dau.replace(/aria-pressed="true"/g, 'aria-pressed="false"') + nutAn + "</div>" + "<p>" + (L.vtc ? "Đang ở trong Vạn Tượng Cảnh, ấn chỉnh ở đây chỉ sống trong chuyến này." : "Bấm một ấn để lên cấp, quá cấp cao nhất thì bỏ.") + "</p>" + U.chips(c("ngo|500", "Ngộ +500, đang có " + w.ngo) + c("mo", "Mở hết ấn khoá") + c("uy", "Mở Thiên Uy tới 15") + c("doi", "Đổi ấn +10") + (L.vtc ? c("vun", "Vụn +500") + c("mau", "Đầy máu") : "") + c("xoa", "Bỏ hết ấn")) + nhom.map(([t, x], n) => U.gap("anc" + n, t, U.chips(x.map((k) => c("an|" + k, A[k].ten + (co[k] ? " " + (A[k].max === 1 ? "" : LA[co[k] - 1]) : ""), !!co[k])).join("")))).join("");
      return r;
    };
    HD.anCh = (k, v) => {
      const L = S().L, w = DA.WD(), co = L.vtc ? L.vtc.an : L.da.co;
      if (k === "ngo") w.ngo += +v; else if (k === "mo") Object.keys(A).forEach((x) => { if (A[x].kh) w.mo[x] = 1; }); else if (k === "uy") VT.WV().uyMax = VT.UY.length; else if (k === "doi") { if (L.vtc) L.vtc.doi += 10; else DA.da().doi = (DA.da().doi || 0) + 10; }
      else if (k === "vun" && L.vtc) L.vtc.vun += 500; else if (k === "mau") L.mau = 1; else if (k === "xoa") Object.keys(co).forEach((x) => delete co[x]);
      else if (k === "an" && A[v]) { const n = (co[v] || 0) + 1; if (n > (A[v].max || 3)) delete co[v]; else co[v] = n; }
      DA.boNho(); U.veTo(); U.luu();
    };
    const luat0 = TO.luat;
    TO.luat = (...a) => { const r = luat0(...a); r[1] = "<p><b>Đạo Ấn.</b> Mỗi lần lên một bậc thì chọn một trong ba ấn. Cùng một đường thì cộng hưởng ở mốc 3, 6, 10; hai đường cùng đủ 3 thì có thể gặp Hợp Đạo. Bấm biểu tượng tấm ấn trên bản đồ để xem.</p><p><b>Vạn Tượng Cảnh.</b> Cánh cửa tím trên bản đồ. Vào tay trắng, chọn ngã rẽ, nhặt ấn và dị bảo mà ghép, hạ trùm rồi quyết đi tiếp hay mang của về. Ngã xuống không mất mệnh. Ngộ kiếm được giữ qua mọi kiếp.</p><p><b>Dị năng.</b> Từ Kết Đan, kẻ địch có thêm bản lĩnh riêng, hiện dưới tên nó. Chạm vào để đọc.</p>" + r[1]; return r; };

    /* ---------- trong trận: hàng trạng thái, dị năng ---------- */
    U.thaiTran = (T, ai) => { if (!T.a) return ""; const t = DA.thai(T)[ai]; return '<div class="tthai ' + (ai === "ta" ? "cta" : "cdich") + '">' + t.map((x) => '<button data-a="noiTt|' + esc(x[2] || x[0]) + '" style="--m:' + x[1] + '">' + esc(x[0]) + "</button>").join("") + "</div>"; };
    HD.noiTt = (t) => nhac(t);
  });
})(typeof window !== "undefined" ? window : globalThis);
