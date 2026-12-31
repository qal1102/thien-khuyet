/* Thiên Khuyết: đài trắc linh (giữ tay lên đá) và màn chọn thiên phú chia phẩm. */
(function (root) {
  "use strict";
  (root.TKMOD = root.TKMOD || []).push((U) => {
    const { TO, HD, MAN, nut, esc, so, dat, datNen, datHinh, hinhTa, dinh, chu, gap, sang, nhac, ve, luu } = U, G = root.TKG, D = root.TKD, AM = root.TKN, S = () => G.state(), i = (k) => (root.TKBT ? root.TKBT.i(k) : ""), giam = matchMedia("(prefers-reduced-motion: reduce)");
    const man = document.querySelector("#man"), nhan = (x) => String(Math.round(x * 100) / 100).replace(".", ","), TAC = ["", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín"];
    const cao = (t) => (t >= 90 ? "hơn một thước" : TAC[Math.max(1, Math.min(9, Math.round(t / 10)))] + " tấc");
    const mauHe = (h) => (S().L.diHe ? D.DI[S().L.diHe][5] : D.HM[h]), mauLc = () => { const L = S().L; return ["thien", "dibien"].includes(L.lc) ? mauHe(L.he) : D.LCM[D.LC[L.lc].bac]; };
    const heChip = () => { const L = S().L; return '<div class="hel">' + (L.diHe ? '<span style="--h:' + D.DI[L.diHe][5] + '">' + i(D.DI[L.diHe][1]) + D.DI[L.diHe][0] + "</span>" : L.hes.map((h) => '<span style="--h:' + D.HM[h] + '">' + i(h) + D.H[h] + "</span>").join("")) + "</div>"; };
    const duoc = () => {
      const L = S().L, l = D.LC[L.lc], r = [["Tốc độ tu luyện", "×" + nhan(l.xp * (0.9 + L.thuan * 0.002))]], s = G.tuongSinh();
      if (l.he) r.push([L.diHe ? "Sát thương hệ " + D.H[L.he] : L.hes.length > 1 ? "Sát thương mỗi hệ đang có" : "Sát thương hệ " + D.H[L.he], "+" + G.heLc() + "%"]);
      if (L.diHe) r.push([D.DI[L.diHe][4], ""]);
      if (L.lc === "thien") r.push(["Tới Kết Đan không vướng bình cảnh", "thiên lôi −40%"]);
      if (s) r.push([s === 5 ? "Ngũ hành tuần hoàn, mỗi lượt hồi 1% máu" : "Ngũ hành tương sinh " + s + " cặp", "tu vi +" + s * 3 + "%"]);
      if (l.xau) r.push(["Trời lấy đi rồi trả lại: thiên phú phẩm cao dễ gặp hơn", ""], ["Tới Nguyên Anh có một con đường khác", ""]);
      return '<ul class="lcd">' + r.map((x) => "<li><span>" + x[0] + "</span>" + (x[1] ? "<b>" + x[1] + "</b>" : "") + "</li>").join("") + "</ul>";
    };
    const bangLc = () => { const L = S().L; return gap("banglc", "Linh căn chia bậc ra sao", '<div class="blc">' + Object.keys(D.LC).reverse().map((k) => { const l = D.LC[k]; return '<div class="' + (k === L.lc ? "toi" : "") + '" style="--p:' + D.LCM[l.bac] + '"><b>' + l.ten + "</b><small>" + l.tom + "</small><em>×" + nhan(l.xp) + "</em><i>" + nhan(l.tl) + "%</i></div>"; }).join("") + "</div>"); };
    const thuanBar = () => { const L = S().L; return '<div class="thuan"><span>Thuần độ</span><u><i style="transform:scaleX(' + L.thuan / 100 + ')"></i><s style="left:40%"></s><s style="left:70%"></s><s style="left:90%"></s></u><b>' + G.phamThuan(L.thuan) + "</b></div>"; };

    /* ---------- đài trắc linh ---------- */
    const LOI = { phe: ["Đá ấm lên một chút.", "Màu nào cũng đứt giữa chừng.", "Có tiếng cười ở hàng sau."], tap: ["Bốn năm màu chen nhau.", "Màu này đè màu kia.", "Người ghi sổ đã nhìn sang người tiếp theo."], tam: ["Ba vệt sáng quấn vào nhau.", "Chậm, nhưng không đứt.", "Có người ghi tên ngươi vào sổ."], song: ["Hai luồng sáng dựng lên.", "Càng lúc càng thẳng.", "Hàng ghế trưởng lão có người ngồi thẳng dậy."], dibien: ["Màu này... không có trong năm hệ.", "Đá kêu lên một tiếng.", "Cả quảng trường im phăng phắc."], thien: ["Chỉ có một màu.", "Một màu, mà chói tới mức phải che mắt.", "Các trưởng lão cùng đứng bật dậy."], hondon: ["Năm màu, màu nào cũng chói.", "Chúng đang hoà làm một.", "Mặt đá bắt đầu rạn ra."], thaiso: ["Đá không sáng. Trời thì tối dần.", "Chim muông im hết.", "Có người quỳ xuống, không hiểu vì sao."] };
    let vong = 0;
    MAN.trac = (c) => {
      const L = S().L; G.chuanLc(); datNen("tracda"); datHinh(null); cancelAnimationFrame(vong); if (c.xong) return ketTrac();
      dat('<div class="tl0" style="--m:' + mauLc() + '"><canvas></canvas><div class="tlt"><b>Đài trắc linh</b><p>"Người tiếp theo, ' + esc(L.ten) + '."</p></div><div class="tlth" aria-hidden="true"><s>1 thước</s><s>9 tấc</s><s>6 tấc</s><s>3 tấc</s></div><div class="run">' + ["kim", "moc", "thuy", "hoa", "tho"].map((h, n) => '<i data-h="' + h + '" style="--h:' + D.HM[h] + ";--n:" + n + '">' + i(h) + "</i>").join("") + '</div><button class="tay" aria-label="Giữ tay lên đá trắc linh"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46"/><circle class="v" cx="50" cy="50" r="46"/></svg>' + i("tay") + '</button><p class="cho">Đặt tay lên đá, giữ yên</p><button class="nho bo" data-a="tracBo">Bỏ qua</button></div>', "trac2");
      const o = man.querySelector(".tl0"), cv = o.querySelector("canvas"), tay = o.querySelector(".tay"), cho = o.querySelector(".cho"), v = o.querySelector(".v"), x = cv.getContext("2d"), q = Math.min(2, devicePixelRatio || 1);
      let W = 0, H = 0, p = 0, giu = 0, tu = 0, cham = 0, truoc = 0, buoc = -1, hat = [], xong = 0;
      const co = () => { W = o.clientWidth; H = o.clientHeight; cv.width = W * q; cv.height = H * q; }; co();
      const hes = L.lc === "phe" ? L.hes : L.hes.filter((h) => h !== "loi" && h !== "ma"), mau = L.diHe ? [D.DI[L.diHe][5]] : L.lc === "thaiso" ? ["#ffe27a", "#fff6d8"] : L.hes.map((h) => D.HM[h]), tran = { thien: 1.18, hondon: 1.1, thaiso: 1.35 }[L.lc] || 1, dich = (L.lc === "phe" ? 0.12 : 0.18 + 0.72 * (L.thuan / 100)) * tran;
      const noi = (t) => { if (cho.textContent !== t) { cho.textContent = t; cho.classList.remove("doi"); void cho.offsetWidth; cho.classList.add("doi"); } };
      const nhan2 = () => { giu = 1; if (AM.mo) AM.mo(S().opt); tay.classList.add("an"); cham = performance.now(); }, tha = () => { if (!giu || tu) return; giu = 0; tay.classList.remove("an"); if (!xong) noi(performance.now() - cham < 260 ? "Giữ tay trên đá, đừng nhấc" : "Tay vừa rời, ánh sáng tụt xuống ngay"); };
      tay.addEventListener("pointerdown", (e) => { e.preventDefault(); try { tay.setPointerCapture(e.pointerId); } catch (_) {} nhan2(); }); ["pointerup", "pointercancel", "lostpointercapture"].forEach((k) => tay.addEventListener(k, tha)); tay.addEventListener("contextmenu", (e) => e.preventDefault()); tay.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && !tu) { e.preventDefault(); tu = 1; nhan2(); } });
      HD.tracBo = () => { c.xong = 1; luu(); cancelAnimationFrame(vong); ketTrac(); };
      const ve1 = (t) => {
        if (!o.isConnected) return; const dt = Math.min(0.05, (t - (truoc || t)) / 1000); truoc = t; if (W !== o.clientWidth || H !== o.clientHeight) co();
        p = Math.max(0, Math.min(1, p + (giu ? dt / 3.6 : -dt / 1.1))); v.style.strokeDashoffset = 289.1 * (1 - p);
        const b = p < 0.12 ? -1 : p < 0.42 ? 0 : p < 0.74 ? 1 : 2; if (giu && b > buoc) { buoc = b; noi(LOI[L.lc][b]); }
        o.querySelectorAll(".run i").forEach((e) => { const n = hes.indexOf(e.dataset.h), s = n >= 0 && p > 0.14 + (n * 0.42) / Math.max(1, hes.length), cu = e.classList.contains("on"); if (s !== cu) { e.classList.toggle("on", s); if (s) { AM.keu("tich"); AM.rung(18); } } });
        o.style.setProperty("--p", p);
        const r = tay.getBoundingClientRect(), g = o.getBoundingClientRect(), cx = r.left - g.left + r.width / 2, cy = r.top - g.top + r.height / 2, tren = H * 0.1, dai = (cy - tren) * dich, k = p * p * (3 - 2 * p), h = dai * k, n = mau.length;
        x.setTransform(q, 0, 0, q, 0, 0); x.clearRect(0, 0, W, H); if (p > 0.02) {
          x.globalCompositeOperation = "lighter"; const rong = Math.min(W * 0.17, 70) * (L.lc === "thien" || L.lc === "thaiso" ? 1.2 : 1);
          for (let j = 0; j < n; j++) {
            const lech = n === 1 ? 0 : (j - (n - 1) / 2) * (rong * 1.7) / n, run = L.lc === "phe" ? 0.35 + 0.65 * Math.abs(Math.sin(t / 90 + j * 2)) : L.lc === "tap" ? 0.6 + 0.4 * Math.abs(Math.sin(t / 160 + j)) : 0.92 + 0.08 * Math.sin(t / 70 + j), hj = h * (n === 1 ? 1 : 0.78 + 0.22 * Math.sin(j * 2.4 + 1)), w = rong / Math.sqrt(n);
            const gr = x.createLinearGradient(0, cy, 0, cy - hj); gr.addColorStop(0, mau[j] + "ee"); gr.addColorStop(0.7, mau[j] + "99"); gr.addColorStop(1, mau[j] + "00");
            for (const [z, a] of [[1.9, 0.16], [1, 0.34], [0.34, 0.75]]) { x.globalAlpha = a * run * Math.min(1, p * 3); x.fillStyle = gr; x.beginPath(); const s = Math.sin(t / 600 + j * 1.7) * 7; x.moveTo(cx + lech - w * z * 0.5, cy); x.bezierCurveTo(cx + lech - w * z * 0.62, cy - hj * 0.4, cx + lech * 1.15 + s - w * z * 0.4, cy - hj * 0.8, cx + lech * 1.1 + s, cy - hj); x.bezierCurveTo(cx + lech * 1.15 + s + w * z * 0.4, cy - hj * 0.8, cx + lech + w * z * 0.62, cy - hj * 0.4, cx + lech + w * z * 0.5, cy); x.fill(); }
          }
          x.globalAlpha = 0.5 * p; const o2 = x.createRadialGradient(cx, cy, 6, cx, cy, 120); o2.addColorStop(0, mau[0] + "cc"); o2.addColorStop(1, mau[0] + "00"); x.fillStyle = o2; x.fillRect(cx - 130, cy - 130, 260, 260);
          if (giu && !giam.matches && hat.length < 70) hat.push({ x: cx + (Math.random() - 0.5) * rong * 1.6, y: cy - Math.random() * h * 0.5, v: 60 + Math.random() * 150, r: 0.8 + Math.random() * 1.9, s: 1, m: mau[(Math.random() * n) | 0] });
          hat = hat.filter((e) => { e.y -= e.v * dt; e.s -= dt * 0.9; if (e.s <= 0) return 0; x.globalAlpha = e.s; x.fillStyle = e.m; x.beginPath(); x.arc(e.x, e.y, e.r, 0, 7); x.fill(); return 1; }); x.globalCompositeOperation = "source-over"; x.globalAlpha = 1;
          if (["dibien", "hondon"].includes(L.lc) && p > 0.72) { x.strokeStyle = "#fff"; x.lineWidth = 1.4; x.globalAlpha = (p - 0.72) * 3; for (let j = 0; j < (L.lc === "hondon" ? 6 : 2); j++) { x.beginPath(); let a = cx + Math.sin(j * 9.1) * 60, y = cy - 40; x.moveTo(a, y); for (let m = 0; m < 9; m++) { a += Math.sin(j * 3.3 + m * 2.1) * 15; y -= (cy - tren) * 0.1; if ((m + 1) / 9 > (p - 0.72) * 3.7) break; x.lineTo(a, y); } x.stroke(); } x.globalAlpha = 1; }
        }
        if (p >= 1 && !xong) { xong = 1; c.xong = 1; luu(); const l = D.LC[L.lc]; sang(mauLc()); AM.keu(l.xau ? "hong" : l.bac >= 4 ? "hiem" : "len"); AM.rung(l.bac >= 4 ? [60, 50, 120] : 60); if (l.bac >= 4 && !giam.matches) man.classList.add("rungda"); setTimeout(() => { man.classList.remove("rungda"); if (S().canh === c) ketTrac(1); }, 620); return; }
        vong = requestAnimationFrame(ve1);
      };
      vong = requestAnimationFrame(ve1); if (S().opt.tuTrac) nhan2();
    };
    function ketTrac(moi) {
      const L = S().L, l = D.LC[L.lc];
      dat('<div class="tlk" style="--m:' + mauLc() + ";--p:" + D.LCM[l.bac] + '"><div class="khung"><div class="cotq' + (moi ? " moi" : "") + (L.diHe || L.hes.length === 1 ? " mot" : "") + '" aria-hidden="true">' + (L.diHe ? [D.DI[L.diHe][5]] : L.hes.map((h) => D.HM[h])).map((m, n) => '<i style="--h:' + m + ";--n:" + n + ";--c:" + (L.lc === "phe" ? 0.16 : 0.3 + (0.62 * L.thuan) / 100) + '"></i>').join("") + '</div><div class="tlb"><small class="bac">Bậc ' + (l.bac + 1) + " trên 8</small><h2>" + G.tenLc() + "</h2>" + (L.diHe ? "<p>Dị linh căn, " + D.DI[L.diHe][2] + "</p>" : "<p>" + l.tom + "</p>") + heChip() + thuanBar() + '<p class="ke2">' + l.mo + (L.lc === "phe" || L.lc === "thaiso" ? "" : " Cột sáng cao " + cao(L.thuan) + ".") + "</p>" + duoc() + bangLc() + '</div></div><button class="nut" data-a="tiep">Rút tay về</button></div>', "trac3");
      if (root.TKBT) root.TKBT.trang(man);
    }

    /* ---------- thiên phú ---------- */
    let chon = [], cuDs = "";
    const PH = (p) => (p < 0 ? ["Khuyết", "#d8705f"] : [D.PH[p], D.PM[p]]);
    const the1 = (k, n, moi) => { const t = D.TP[k], p = PH(t[1]), L = S().L, tu = t[4] && L.tp.includes(t[4]) ? D.TP[t[4]][0] : G.goc(k).filter((x) => L.tp.includes(x)).map((x) => D.TP[x][0])[0]; return '<button class="tpc p' + Math.max(-1, t[1]) + (moi ? " lat" : "") + '" style="--p:' + p[1] + ";--n:" + n + '" data-a="tp|' + k + '" aria-pressed="' + chon.includes(k) + '"><i class="ph">' + p[0] + "</i><b>" + esc(t[0]) + "</b><span>" + esc(t[3]) + "</span>" + (G.hopCan(k) ? '<em>Hợp linh căn, mạnh thêm 3 phần</em>' : "") + (tu ? "<em>Nâng lên từ " + esc(tu) + "</em>" : "") + "</button>"; };
    const bangTp = (sinh) => { const w = G.tyLeTp(sinh); return gap("bangtp", "Thiên phú chia bảy phẩm", '<div class="blc tpb">' + D.PH.map((p, n) => '<div style="--p:' + D.PM[n] + '"><b>' + p + "</b><small>" + ["Hơn người thường một chút", "Đủ để người ta nhớ tên", "Tông môn nào cũng muốn", "Trăm năm có một", "Nghìn năm có một, kèm luật riêng", "Trong truyện thường là nhân vật chính", "Sách không ghi, vì người ghi không tin"][n] + "</small><i>" + nhan(Math.round(w[n] * 10) / 10) + "%</i></div>").join("") + '<div style="--p:#d8705f"><b>Khuyết</b><small>Được một, mất một. Chọn hay không tuỳ ngươi</small><i></i></div></div><p>Cùng một dòng thì phẩm cao thay cho phẩm thấp. Trùng hệ với linh căn thì phần hệ mạnh thêm ba phần.</p>'); };
    MAN.tp = (c) => {
      const L = S().L, moi = cuDs !== c.ds.join(); cuDs = c.ds.join(); chon = (c.chon || []).filter((k) => c.ds.includes(k)); datNen(c.dau ? "tracda" : "bequan"); datHinh(null);
      const y = man.dataset.lop === "tp2" && man.querySelector(".khung") ? man.querySelector(".khung").scrollTop : 0;
      dat(dinh(c.dau ? "Thiên phú" : "Đốn ngộ", c.dau ? "Trời sinh, chọn " + c.n + " trong " + c.ds.length : c.nen ? "Nền vững nên thấy thêm một đường. Chọn một" : "Chọn một, theo ngươi cả đời") + '<div class="khung"><div class="tpl">' + c.ds.map((k, n) => the1(k, n, moi)).join("") + "</div>" + bangTp(c.dau) + "</div>" + (c.n > 1 ? '<div class="hang tpn">' + (c.dau && c.doi !== undefined ? '<button class="nut nhat" data-a="tpDoi"' + (c.doi > 0 && chon.length < c.ds.length ? "" : " disabled") + ">Đổi quẻ<small>còn " + c.doi + " lần</small></button>" : "") + '<button class="nut" data-a="tpXong"' + (chon.length < c.n ? " disabled" : "") + ">Nhận " + chon.length + "/" + c.n + "</button></div>" : ""), "tp2");
      const k = man.querySelector(".khung"); if (k) k.scrollTop = y; if (moi) { const t = Math.max(...c.ds.map((x) => D.TP[x][1])); if (t >= 4) { sang(D.PM[t]); AM.keu("hiem"); AM.rung([40, 40, 80]); } else AM.keu("tich"); }
    };
    HD.tp = (k) => { const c = S().canh; if (!c || c.k !== "tp") return; if (c.n === 1) { AM.keu("len"); G.chonTp([k]); return ve(); } const n = chon.indexOf(k); if (n >= 0) chon.splice(n, 1); else if (chon.length < c.n) chon.push(k); else return nhac("Đủ rồi, bỏ bớt một cái trước đã."); AM.keu("tich"); c.chon = chon.slice(); luu(); MAN.tp(c); };
    HD.tpXong = () => { const a = chon; chon = []; AM.keu("len"); G.chonTp(a); ve(); };
    HD.tpDoi = () => { if (G.doiTp(chon)) { luu(); MAN.tp(S().canh); } };

    /* ---------- trang bản thân ---------- */
    const than0 = TO.than;
    TO.than = (...a) => {
      const r = than0(...a), L = S().L; if (!L) return r; G.chuanLc();
      const extraAn = (L.tinVat && G.tenTinVat ? '<p class="gt">Tín vật mang theo: <b>' + esc(G.tenTinVat(L.tinVat)) + '</b></p>' : '') + '<p class="gt">Ngộ tính: <b>' + (L.ngoTinh || 8) + '</b></p>';
      const hiddenHtml = '<h3>Căn cốt & Linh căn</h3><div class="tlb nho2"><p><b>??? — Chưa thức tỉnh</b></p><p class="gt">Chưa trắc linh — cần gặp cơ duyên, đại năng chỉ điểm, hoặc bước lên Đài Trắc Linh mới rõ linh căn &amp; thể chất thật sự.</p>' + extraAn + '</div>';
      const reTp = /<h3>Thiên phú<\/h3><div class="ds">[\s\S]*?<\/div>(?=<h3>|<p>|$)/;
      if (L.loCan === 0) {
        r[1] = r[1].includes("§TP§") ? r[1].replace("§TP§", hiddenHtml) : r[1].replace(reTp, hiddenHtml);
        return r;
      }
      const tp = G.xepTp(L.tp.filter((k) => D.TP[k]));
      const phuThem = (L.ngoTinh ? '<p class="gt">Ngộ tính: <b>' + L.ngoTinh + '</b>' + (L.tinVat && G.tenTinVat ? ' · Tín vật: <b>' + esc(G.tenTinVat(L.tinVat)) + '</b>' : '') + (L.truyenThua ? ' · Truyền thừa: <b>' + esc(L.truyenThua.ten) + '</b>' : '') + (L.suPhuAn ? ' · Sư phụ ẩn thế: <b>' + esc(L.suPhuAn.ten) + '</b>' : '') + '</p>' : '');
      const fullHtml = '<h3>Linh căn</h3><div class="tlb nho2" style="--m:' + mauLc() + ";--p:" + D.LCM[D.LC[L.lc].bac] + '"><h4>' + G.tenLc() + "<small>Bậc " + (D.LC[L.lc].bac + 1) + "/8</small></h4>" + heChip() + thuanBar() + duoc() + phuThem + bangLc() + '</div><h3>Thiên phú</h3><div class="tpl nho2">' + tp.map((k) => { const t = D.TP[k], p = PH(t[1]); return '<div class="tpc p' + t[1] + '" style="--p:' + p[1] + '"><i class="ph">' + p[0] + "</i><b>" + esc(t[0]) + "</b><span>" + esc(t[3]) + "</span>" + (G.hopCan(k) ? "<em>Hợp linh căn</em>" : "") + "</div>"; }).join("") + "</div>";
      r[1] = r[1].includes("§TP§") ? r[1].replace("§TP§", fullHtml) : r[1].replace(reTp, "§").replace("§", fullHtml);
      return r;
    };
  });
})(typeof window !== "undefined" ? window : globalThis);
