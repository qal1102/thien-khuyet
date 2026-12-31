/* Thiên Khuyết: phần nhìn của mạch đời. Tấm bìa mở quyển, bảng Mạch đời, hộp việc tiếp theo, chỗ đánh dấu trên bản đồ, menu mở dần. */
(function (root) {
  "use strict";
  (root.TKMOD = root.TKMOD || []).push((U) => {
    const G = root.TKG, W = root.TKW, D = root.TKD, H = root.TKMD, AM = root.TKN, { esc, so, nut, nho, kh, gap, TO, HD, MAN, dat, datNen, datHinh, co, url, lam, avaNv } = U;
    if (!H) return;
    const S = () => G.state(), L = () => S() && S().L, chu = (t) => esc(G.chu(t)), tranh = (q) => (co("bg_q_" + q.tranh) ? "bg_q_" + q.tranh : "bg_" + (q.nen || "vankiem"));

    /* ---------- tấm bìa ---------- */
    MAN.quyen = (c) => {
      const q = H.Q[c.r] || H.Q[19]; datHinh(null); datNen(co("bg_q_" + q.tranh) ? "q_" + q.tranh : c.bg); if (AM && AM.keu) AM.keu("len");
      let i = 0; const tu = String(c.ten).split(" ").map((x) => '<span style="--i:' + i++ + '">' + esc(x) + "</span>").join(" ");
      dat('<button class="bia" data-a="tiep"><small>Quyển ' + (c.r + 1) + '</small><h1 aria-label="' + esc(c.ten) + '">' + tu + "</h1><i></i><p>" + chu(c.cau) + "</p><em>Chạm để mở</em></button>", "quyen");
    };

    /* ---------- bảng Mạch đời ---------- */
    const TT = { do: "Bỏ dở", xong: "Đã xong", cu: "Đã qua" };
    TO.mach = () => {
      const l = L(), m = H.khoi(); H.soat(); const q = H.cq(), r = m.r, v = H.viec() || { tx: "Ra khỏi bí cảnh đã", a: "" }, n = Math.min(9, l.manh || 0), boss = q.trum && G.chuong(r).boss && G.nv(G.chuong(r).boss.ai);
      let h = '<div class="mdb" style="background-image:url(' + url(tranh(q)) + ')"><small>Quyển ' + (r + 1) + " trên 20</small><b>" + esc(H.tenQ(r)) + "</b><p>" + chu(q.cau) + '</p><div class="mdm" aria-label="Mảnh trời ' + n + ' trên 9">' + Array.from({ length: 9 }, (_, i) => '<i class="' + (i < n ? "co1" : "") + '"></i>').join("") + "<span>Mảnh trời " + n + "/9</span></div></div>";
      h += '<div class="viec mot">' + nut(v.a, "<small>Việc tiếp theo</small>" + esc(v.tx), "", { cl: "lon mdv", tat: !v.a || v.a === "moTo|mach" }) + "</div>";
      if (q.vat) {
        const mach = q.can5 || q.ghe, LG = root.TKLG, du = mach ? (q.can5 ? !LG.canMach() : !LG.canGhe()) : m.vat;
        h += "<h3>Cần có để lên " + esc(D.R[r + 1] || "") + '</h3><div class="ds">' + kh("<b>" + esc(q.vat[0]) + "</b>", esc(q.vat[1]), du ? '<b class="mdok">Đã có</b>' : mach ? nho("moTo|" + (q.can5 ? "linhmach" : "ghetien"), "Cách khác") : r < 10 ? nho("mach|mua", "Mua " + so(H.giaCho()), { tat: l.lt < H.giaCho() }) : '<b class="mdno">Chưa có</b>') + "</div>";
      }
      if (boss && m.b !== "xong" && m.b !== "mo" && m.b !== "nm") {
        const a = H.chuanBi(), x = a.filter((y) => y.x).length, db = H.uoc(1), hn = H.conHan();
        h += '<h3>Chuẩn bị đánh ' + esc(boss.ten) + '</h3><p class="mdu"><b class="db d' + db[1] + '">' + db[0] + "</b> Đã chuẩn bị " + x + "/6" + (hn !== null ? ". Còn " + hn + " lượt" : "") + '</p><div class="mdc">' + a.map((y) => '<div class="mdh' + (y.x ? " roi" : "") + '"><u></u><span>' + esc(y.ten) + "<small>" + esc(y.mo) + "</small></span>" + (y.x || !y.nut ? "" : nho(y.nut[0], y.nut[1])) + "</div>").join("") + "</div>";
      }
      const kp = m.b === "xong" && r < 19 && l.t >= 2 ? H.kiep() : null;
      if (kp) h += "<h3>Trước lúc độ kiếp</h3><p class=\"mdu\"><b class=\"db d" + (kp.con > 45 ? 4 : kp.con > 15 ? 3 : kp.con > 0 ? 1 : 0) + '">' + (kp.con > 0 ? "Còn " + kp.con + "% máu" : "Không chịu nổi") + "</b> nếu gồng đỡ cả " + kp.n + ' đạo lôi</p><div class="mdc">' + kp.ds.map((y) => '<div class="mdh' + (y[1] ? " roi" : "") + '"><u></u><span>' + esc(y[0]) + "</span>" + (y[1] || !y[2] ? "" : nho(y[2][0], y[2][1])) + "</div>").join("") + "</div>" + (kp.con <= 15 ? "<p><small>Mặc đồ có máu và kháng lôi, luyện thêm công pháp, chọn nơi linh khí đậm rồi hẵng độ kiếp.</small></p>" : "");
      if (root.TKKBM) h += kbHtml();
      const cast = Object.entries(q.cast || {});
      if (cast.length) h += "<h3>Người trong quyển này</h3><div class=\"ds\">" + cast.map(([k, t]) => { const p = G.nv(k); if (!p) return ""; return '<div class="kh ngh">' + avaNv(k) + "<span>" + esc(p.ten) + "<small>" + chu(t) + "</small></span></div>"; }).join("") + "</div>";
      const biet = []; for (let i = 0; i <= Math.min(18, r); i++) if (i < r || m.b === "xong") { if (m.xong[i] && H.Q[i].biet) biet.push(["Quyển " + (i + 1), H.Q[i].biet, m.xong[i]]); }
      if (biet.length) h += gap("mdbiet", "Những điều đã biết về trời (" + biet.filter((x) => x[2] !== "do").length + ")", '<ol class="mdl">' + biet.map((x) => "<li><small>" + x[0] + "</small>" + (x[2] === "do" ? "Chuyện còn dở, ngươi đã bỏ lỡ." : esc(x[1])) + "</li>").join("") + "</ol>");
      const ke = m.ke.filter((x) => x[3] !== 1).slice(-24).reverse(); let cu = -1;
      if (ke.length) h += gap("mdke", "Đường đã đi", '<div class="mdt">' + ke.map((x) => { const d = x[1] !== cu ? "<h4>" + esc(H.tenQ((cu = x[1]))) + "</h4>" : ""; return d + '<p class="k' + x[3] + '"><small>Năm ' + so(x[0]) + "</small>" + esc(G.chu(x[2])) + "</p>"; }).join("") + "</div>");
      return ["Mạch đời", h];
    };
    /* ---------- bàn tay vàng trong bảng Mạch đời ---------- */
    const KM = root.TKKBM;
    function kbHtml() {
      const l = L(), k = l.kb; if (!k) return ""; const b = KM.KB[k.id], x = KM.lh(), n = b.hoi.length + 1, cr = KM.canR(), v = Math.max(-8, Math.min(8, k.v)); let h = '<h3>Bàn tay vàng</h3><div class="mdkb"><b>' + esc(b.ten) + "</b><p>" + esc(b.luat) + '</p><div class="trc"><span' + (v < 0 ? ' class="on"' : "") + ">" + esc(b.truc[0]) + '</span><u><i style="left:' + Math.round((v + 8) / 16 * 100) + '%"></i></u><span' + (v > 0 ? ' class="on"' : "") + ">" + esc(b.truc[1]) + "</span></div>";
      h += "<p>" + (k.xong ? "Đã tới kết cục: " + esc(b.ket[k.xong][0]) + "." : k.i < b.hoi.length ? "Hồi " + (k.i + 1) + "/" + n + (cr > l.r ? ", chờ tới " + esc(D.R[cr]) : ", đang chờ ngươi") + "." : "Hồi cuối" + (cr > l.r ? ", chờ tới " + esc(D.R[cr]) : ", đang chờ ngươi") + ".") + '</p><div class="mdk3">' + Object.keys(b.ket).map((e) => '<span class="' + (x.ket[k.id + ":" + e] ? "co1" : "") + '">' + (x.ket[k.id + ":" + e] ? esc(b.ket[e][0]) : "Kết cục ẩn") + "</span>").join("") + "</div></div>";
      if (KM.ngay()) h += '<div class="viec mot">' + nut("kbngay", KM.demHoi(), "Nghe tiếp ngay tại đây") + "</div>";
      const bn = KM.binh(); if (bn !== null) h += bn === 0 ? "<p>Bình đã đọng một giọt nước xanh. Tưới vào đâu?</p><div class=\"chips\">" + [["hoixuan", "Hồi Xuân Đan"], ["tukhi", "Tụ Khí Đan"], ["phacanh", "Độ Kiếp Đan"], ["thao", "Linh thảo"]].map((z) => U.chip("binh|" + z[0], z[1])).join("") + "</div>" : "<p><small>Bình nhỏ còn " + bn + " lượt nữa mới đọng nước.</small></p>";
      if (KM.nhap()) h += '<div class="viec mot">' + nut("nhapbut", "Viết nháp trận này", "Chết nháp ba lần để biết chỗ hở của địch") + "</div>";
      return h;
    }
    HD.binh = lam((k) => G.kbBinh(k)); HD.nhapbut = lam(() => G.kbNhap()); HD.kbngay = lam(() => G.kbNgay());

    /* ---------- màn kết cục ---------- */
    MAN.ketmoi = (c) => { const KET = KM.moiKet().reduce((a, x) => a + x.ds.length, 0), n = Object.keys(KM.lh().ket).length; datHinh(null); datNen(c.bg || "muagat"); if (AM && AM.keu) AM.keu("hiem"); let i = 0; dat('<button class="bia kc" data-a="tiep"><small>' + (c.moi ? "Kết cục mới" : "Kết cục") + '</small><h1 aria-label="' + esc(c.ten) + '">' + String(c.ten).split(" ").map((x) => '<span style="--i:' + i++ + '">' + esc(x) + "</span>").join(" ") + "</h1><i></i><p>Đã gặp " + n + " trên " + KET + " kết cục.</p>" + (c.disan ? '<p class="ds2">' + esc(c.disan) + ".</p>" : "") + "<em>Chạm để tiếp</em></button>", "quyen"); };
    TO.ketcuc = () => {
      const x = KM.lh(), a = KM.moiKet(), tong = a.reduce((s, y) => s + y.ds.length, 0), co1 = a.reduce((s, y) => s + y.ds.filter((z) => x.ket[z[0]]).length, 0), vm = Object.keys(x.vm).length;
      const doi = Object.keys(KM.LH.VM).filter((r) => x.vm[r]), duoc = Object.keys(KM.LH.VM).filter((r) => !x.vm[r] && x.xem[r]);
      let h = "<p>Đã sống " + x.lan + " kiếp, gặp " + co1 + " trên " + tong + ' kết cục.</p><div class="thk"><i style="width:' + Math.round(co1 / tong * 100) + '%"></i></div>';
      h += "<h3>Sổ vận mệnh " + vm + "/19</h3><p>" + (vm >= 12 ? "Đã đủ mười hai người. Tới quyển mười chín, kết thật sẽ mở ra." : "Từ kiếp thứ hai, gặp lại kẻ địch của một quyển đã đi hết thì đổi được số phận người ấy. Đủ mười hai người, quyển mười chín mở ra kết thật.") + "</p>";
      if (doi.length || duoc.length) h += '<div class="chips">' + doi.map((r) => '<span class="chip">' + esc(KM.LH.VM[r][1]) + "</span>").join("") + duoc.map((r) => '<span class="chip chua">Quyển ' + (+r + 1) + " còn đổi được</span>").join("") + "</div>";
      const chua = [];
      a.forEach((g) => { const n = g.ds.filter((z) => x.ket[z[0]]).length, tay = KM.DS_ID.find((k) => KM.KB[k].ten === g.nhom); if (tay && !n && !x.da.includes(tay)) { chua.push(tay); return; } h += "<h3>" + esc(g.nhom) + " " + n + "/" + g.ds.length + '</h3><div class="chips">' + g.ds.map((z) => '<span class="chip' + (x.ket[z[0]] ? "" : " chua") + '">' + (x.ket[z[0]] ? esc(z[1]) + (x.ket[z[0]] > 1 ? " ×" + x.ket[z[0]] : "") : "???") + "</span>").join("") + "</div>"; });
      if (chua.length) h += "<h3>Còn ẩn</h3><p>" + chua.length + " bàn tay vàng ngươi chưa từng trúng, mỗi cái ba kết cục.</p>";
      return ["Kết cục", h];
    };
    HD.mach = lam((k) => (k === "mo" ? G.mdMoQ() : k === "tin" ? G.mdLam("tin") : k === "mua" ? G.mdMua() : null));

    /* ---------- hộp vàng trên cùng: luôn nói việc tiếp theo ---------- */
    const NQ = root.TKNQ, d0 = NQ && NQ.dongMuc;
    if (d0) NQ.dongMuc = function (e) {
      const t = W.T(); if (!t || t.bc) return d0.apply(this, arguments);
      let v; try { v = H.viec(); } catch (er) { if (root.TMLOI) throw er; } if (!v) return d0.apply(this, arguments);
      return '<div class="hmd"><button class="hmuc' + (v.nong ? " nong" : " nm1") + '" data-a="' + v.a + '"><small>' + esc(v.nho) + "</small>" + esc(v.tx) + '</button><button class="hmb" data-a="moTo|mach" aria-label="Mở bảng Mạch đời"><svg viewBox="0 0 24 24"><path d="M12 6c-2-1.6-4.600-2-8-2v14c3.400 0 6 .4 8 2 2-1.600 4.600-2 8-2V4c-3.400 0-6 .4-8 2zM12 6v14"/></svg></button></div>';
    };

    /* sổ việc không nhắc lại chuyện đã nằm trong mạch đời */
    const sv = TO.soviec;
    TO.soviec = function () {
      const r = sv.apply(this, arguments); if (!Array.isArray(r)) return r; const v = H.viec(); if (!v) return r;
      r[1] = '<div class="viec mot">' + nut("moTo|mach", "<small>" + esc(v.nho) + "</small>" + esc(v.tx), "", { cl: "lon mdv" }) + "</div>" + String(r[1] || "").replace(/<h3>Chuyện dài<\/h3><div class="ds">[\s\S]*?<\/div><\/div>/, H.ban() ? "" : "$&");
      return r;
    };

    /* menu mở dần theo đường đi, để lúc đầu khỏi ngợp */
    const MO = { vantuong: 1, linhsung: 1, vangioi: 1, bang: 1, chuong: 0 }, them0 = TO.them;
    TO.them = function () {
      const r = them0.apply(this, arguments), l = L(); let an = 0; const cu = l.md && Object.values(l.md.xong).includes("cu");
      r[1] = r[1].replace(/<button data-a="moTo\|(\w+)[\s\S]*?<\/button>/g, (x, k) => (MO[k] && l.r < MO[k] && !cu && !G.gm("luon") ? (an++, "") : x)).replace('<div class="viec">', '<div class="viec">' + nut("moTo|mach", "Mạch đời", "Quyển " + (l.r + 1) + ": " + esc(H.tenQ(l.r))) + (KM ? nut("moTo|ketcuc", "Kết cục", Object.keys(KM.lh().ket).length + " đã gặp, " + Object.keys(KM.lh().vm).length + "/19 số phận") : ""));
      if (an) r[1] += "<p><small>Lên Trúc Cơ sẽ mở thêm " + an + " mục.</small></p>";
      return r;
    };
    root.TKMDUI = 1;
  });
})(typeof window !== "undefined" ? window : globalThis);
