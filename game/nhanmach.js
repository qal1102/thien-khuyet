/* Thiên Khuyết: bảng Nhân mạch chia ô. Đạo lữ một ô, gia đình một ô, còn lại gom theo mối quan hệ, bấm vào mới mở danh sách. */
(function (root) {
  "use strict";
  (root.TKMOD = root.TKMOD || []).push((U) => {
    const { TO, HD, nut, esc, so, avaDe, avaCon, avaNv, avaNg } = U, W = root.TKW, G = root.TKG, X = root.TKX, D = root.TKD, S = () => G.state(), i = (k) => (root.TKBT ? root.TKBT.i(k) : "");
    const noi = (p) => { const L = S().L, n = p && p.o && W.noiId(p.o); if (p && L.ban === (p.q || p.id)) return [1, "Đang đi cùng ngươi"]; if (!p) return [0, ""]; if (!W.T().ng.includes(p)) return [0, "Ở giới khác"]; return W.gapDuoc(p) ? [1, "Đang ở đây"] : [0, p.di ? "Đang trên đường" : n ? n.ten : ""]; };
    const canh = (p) => G.canh(Math.floor(p.lv / 4), p.lv % 4);
    const muNv = (k) => { const L = S().L, n = G.nv(k), p = W.ngId("q_" + k), o = noi(p); return { a: "nv|" + k, id: k, ten: n.ten, phu: n.vai, q: L.ql[k] || 0, gan: o[0], o: o[1], anh: (c) => avaNv(k, c) }; };
    const muNg = (p) => { if (p.q) return muNv(p.q); const o = noi(p); return { a: "ng|" + p.id, id: p.id, ten: p.ten, phu: canh(p) + (p.chu ? ", đứng đầu " + ((W.pheId(p.phe) || {}).ten || "một phương") : ""), q: W.qh(p), gan: o[0], o: o[1], anh: (c) => avaNg(p.id, c), p }; };
    const mu = (id) => { const p = W.ngId(id); return p ? muNg(p) : X.NV[id] ? muNv(id) : null; };
    const xep = (a) => a.sort((x, y) => y.gan - x.gan || y.q - x.q);

    /* gom mọi người vào đúng một nhóm, không ai đứng hai chỗ */
    function gom() {
      const L = S().L, co = new Set(), r = { lu: [], su: [], nghia: [], de: [], ban: [], quen: [], thu: [], mat: [] }, moi = (L.tgs || []).filter(Boolean), day = moi.length ? moi[L.tg === 3 ? L.tgVe : L.tg] || moi[0] : { ng: [] };
      const vao = (n, m) => { if (m && !co.has(m.id)) { co.add(m.id); r[n].push(m); } };
      L.lu.forEach((id) => vao("lu", mu(id)));
      if (L.su2) { const p = W.ngId(L.su2); if (p && !p.chet) vao("su", muNg(p)); }
      moi.forEach((t) => t.ng.forEach((p) => { if (p.nghia && !p.chet) vao("nghia", muNg(p)); }));
      const nv = G.moQuen(); if (nv.includes("linhnhi")) vao("nghia", muNv("linhnhi"));
      const chia = (m, th) => vao(th || m.q <= -20 ? "thu" : m.q >= 40 ? "ban" : "quen", m);
      nv.forEach((k) => chia(muNv(k)));
      day.ng.forEach((p) => { if (!p.q && !p.chet && (p.gapT !== undefined || p.nho.length || p.tucdich || Math.abs(p.qh) >= 15)) chia(muNg(p), p.tucdich); });
      r.de = (L.de || []).map((d) => ({ a: "de|" + d.id, id: d.id, ten: d.ten, phu: "Cấp " + d.lv + ", " + D.LC[d.lc].ten, q: d.trung, gan: d.di ? 0 : 1, o: d.di ? "Đang xuống núi" : "", anh: (c) => avaDe(d, c), dv: "Trung thành" }));
      (L.giaThu || []).forEach((x) => r.thu.push({ id: "gt" + x.ten, ten: x.ten, phu: "Nợ máu với nhà ngươi", q: -100, gan: 0, o: "" }));
      (L.thuDich || []).forEach((x, n) => r.thu.push({ id: "td" + n, ten: x.ten, phu: "Từng được ngươi tha mạng", q: -50, gan: 0, o: "" }));
      (L.luMat || []).forEach((id) => { const n = X.NV[id], p = W.ngId(id); if (n || p) r.mat.push({ id, ten: (p || n).ten, phu: "Đạo lữ đã khuất", q: 0, gan: 0, o: "", anh: (c) => (p ? avaNg(id, c) : avaNv(id, c)) }); });
      (L.con || []).filter((c) => c.chet).forEach((c) => r.mat.push({ a: "con|" + c.id, id: c.id, ten: c.ten, phu: "Con cháu, mất lúc " + so(Math.floor(c.tuoi)) + " tuổi", q: 0, gan: 0, o: "", anh: (k) => avaCon(c, k) }));
      moi.forEach((t) => t.ng.forEach((p) => { if (p.chet && (p.nghia || p.id === L.su2 || p.qh >= 40) && !(L.luMat || []).includes(p.id)) r.mat.push({ id: p.id, ten: p.ten, phu: p.nghia ? "Kết nghĩa, đã khuất" : p.id === L.su2 ? "Sư phụ, đã khuất" : "Bằng hữu, đã khuất", q: 0, gan: 0, o: "", anh: (c) => avaNg(p.id, c) }); }));
      ["lu", "su", "nghia", "de", "ban", "quen"].forEach((k) => xep(r[k])); r.thu.sort((x, y) => x.q - y.q); return r;
    }
    const NHOM = { lu: ["yeu", "Đạo lữ", ""], su: ["day", "Sư phụ", "Chưa bái ai làm thầy"], nghia: ["ketnghia", "Kết nghĩa", "Thân tới 70 thì kết nghĩa được"], de: ["con", "Đồ đệ", "Chưa thu ai"], ban: ["hoi", "Bằng hữu", "Chưa thân với ai"], quen: ["nguoi", "Người quen", "Đi nhiều sẽ gặp nhiều"], thu: ["cuop", "Kẻ thù", "Chưa ai thù ghét ngươi"], mat: ["mo", "Cố nhân đã khuất", ""] };
    const dau = (k, t, p) => '<div class="nmd">' + i(k) + "<b>" + t + "</b>" + (p ? "<small>" + p + "</small>" : "") + "</div>";
    const so2 = (q) => '<b class="' + (q >= 40 ? "tot" : q <= -20 ? "xau" : "") + '">' + (q > 0 ? "+" : "") + q + "</b>";
    const hang = (m) => (m.a ? '<button class="kh ngh" data-a="moTo|' + m.a + '">' : '<div class="kh ngh">') + (m.anh ? m.anh() : '<span class="ava trien">' + esc(m.ten.split(" ").pop().charAt(0)) + "</span>") + "<span>" + esc(m.ten) + "<small>" + esc(m.phu) + "</small>" + (m.o ? '<small class="' + (m.gan ? "gan" : "") + '">' + esc(m.o) + "</small>" : "") + "</span>" + (m.q ? so2(m.q) : "<b></b>") + (m.a ? "</button>" : "</div>");

    const oLu = (a) => '<div class="nmh nmyeu">' + dau("yeu", "Đạo lữ", a.length > 1 ? a.length + " người" : "") + (a.length ? '<div class="nml' + (a.length === 1 ? " mot" : "") + '">' + a.map((m) => '<button data-a="moTo|' + m.a + '">' + m.anh("to2") + "<span><b>" + esc(m.ten) + "</b><small>" + esc(m.phu) + "</small>" + (m.o ? '<small class="' + (m.gan ? "gan" : "") + '">' + esc(m.o) + "</small>" : "") + '<u><i style="transform:scaleX(' + Math.max(0, Math.min(1, m.q / 100)) + ')"></i></u></span></button>').join("") + "</div>" : "<p>Còn lẻ bóng. Thân tới 100 hảo cảm thì ngỏ lời được.</p>") + "</div>";
    const oNha = (a) => {
      const L = S().L, song = (L.con || []).filter((c) => !c.chet), dd = song.filter((c) => !c.pa || !song.some((x) => x.id === c.pa)), ds = dd.slice(0, 8), chau = song.length - ds.length, ho = esc(L.ten.split(" ")[0]), tt = D.THANTHE[L.than], gn = (L.gnk || [])[0];
      return '<div class="nmh nmnha">' + dau("nha", "Nhà họ " + ho, song.length ? song.length + " con cháu" : tt ? tt[0] : "") + (ds.length ? '<div class="nmc">' + ds.map((c) => '<button data-a="moTo|con|' + c.id + '">' + avaCon(c) + "<b>" + esc(c.ten) + "</b><small>" + (L.keTu === c.id ? "<em>Nối dõi</em>, " : "") + so(Math.floor(c.tuoi)) + " tuổi</small>" + (c.bo || c.di ? "<small>" + (c.bo ? "Bỏ nhà đi" : "Đi xa") + "</small>" : "") + "</button>").join("") + "</div>" + (gn ? '<p class="gt">' + so(gn[0]) + " tuổi: " + esc(gn[1]) + "</p>" : "") : "<p>" + (a.length ? "Chưa có con. Song tu với đạo lữ thì có cơ hội." : "Nhà mới có mình ngươi. Có đạo lữ rồi hãy tính chuyện con cái.") + "</p>") + (L.con.length ? nut("moTo|giatoc", "Gia phả", chau > 0 ? "Còn " + chau + " người nữa" : "Dạy con, thăm nhà, chọn người nối dõi", { cl: "nut nhat" }) : "") + "</div>";
    };
    const oNhom = (k, a) => {
      const n = NHOM[k], gan = k === "de" ? 0 : a.filter((m) => m.gan).length, mot = a.length === 1 && a[0].a;
      const trong = dau(n[0], n[1], a.length ? so(a.length) : "") + (a.length ? '<span class="nmm">' + a.slice(0, 5).map((m) => (m.anh ? m.anh() : '<span class="ava trien">' + esc(m.ten.split(" ").pop().charAt(0)) + "</span>")).join("") + "</span><small>" + (gan ? '<em class="gan">' + gan + " người ở đây</em>" : esc(a.slice(0, 2).map((m) => m.ten).join(", ")) + (a.length > 2 ? "…" : "")) + "</small>" : "<small>" + n[2] + "</small>");
      return a.length ? '<button class="nmt' + (k === "thu" ? " thu" : "") + '" data-a="moTo|' + (mot ? a[0].a : "nhom|" + k) + '">' + trong + "</button>" : '<div class="nmt rong">' + trong + "</div>";
    };

    TO.nguoi = () => { const r = gom(); return ["Nhân mạch", '<div class="nm" data-nm="nguoi">' + oLu(r.lu) + oNha(r.lu) + '<div class="nmo">' + ["su", "nghia", "de", "ban", "quen", "thu"].map((k) => oNhom(k, r[k])).join("") + (r.mat.length ? oNhom("mat", r.mat) : "") + "</div></div>"]; };
    TO.nhom = (k) => {
      const a = gom()[k] || [], n = NHOM[k] || NHOM.quen, gan = a.filter((m) => m.gan), xa = a.filter((m) => !m.gan), ds = (x) => '<div class="ds">' + x.slice(0, 60).map(hang).join("") + "</div>";
      return [n[1], '<div data-nm="nhom|' + k + '">' + (k === "de" && a.length ? '<div class="viec mot">' + nut("viecm|v17de", "Giảng cho hết đồ đệ", "Một lượt, tất cả cùng tiến") + "</div>" : "") + (k === "de" || !gan.length || !xa.length ? ds(a) : "<h3>Đang ở đây</h3>" + ds(gan) + "<h3>Ở nơi khác</h3>" + ds(xa)) + (a.length ? "" : "<p>" + (n[2] || "Chưa có ai.") + "</p>") + nut("moTo|nguoi", "Quay lại", "", { cl: "nut nhat" }) + "</div>"];
    };
    /* mở một người từ Nhân mạch thì quay lại đúng ô vừa đứng */
    const tu = () => { const e = document.querySelector("#to [data-nm]"); return e ? e.dataset.nm : ""; };
    ["ng", "nv", "con", "de"].forEach((k) => { const f = TO[k]; if (f) TO[k] = (...a) => { const t = tu(), r = f(...a); if (!t || !Array.isArray(r)) return r; r[1] = r[1].replace(/<button[^>]*data-a="moTo\|(nguoi|giatoc)"[^>]*>\s*(<span>)?Quay lại[\s\S]*?<\/button>/, "") + '<div data-nm="' + t + '" class="nmq">' + nut("moTo|" + t, "Quay lại", "", { cl: "nut nhat" }) + "</div>"; return r; }; });
    root.TKNM = { gom };
  });
})(typeof window !== "undefined" ? window : globalThis);
