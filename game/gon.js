/* Thiên Khuyết: dọn gọn. Bớt mục trùng nhau, gom chuyện cùng loại vào một chỗ, giấu việc chưa đủ thân để làm.
   Nạp sau cùng trong các file giao diện nên thấy bảng đã dựng xong; chỉ lược bớt nút, không bỏ cơ chế nào. */
(function (root) {
  "use strict";
  const G = root.TKG, W = root.TKW, S = () => G.state(), L = () => S() && S().L;
  const loi = (e) => { if (root.TKLT) root.TKLT.ghiLoi(e, "dọn gọn"); };

  /* chỗ có tộc khác: bốn việc gom về một dòng */
  const vt0 = W.viecTai; let toc = {};
  W.viecTai = function (n) {
    const r = vt0.apply(this, arguments);
    try {
      r.K = r.K.filter((x) => x[2] !== "v16chao" && x[2] !== "tnBang"); const a = r.K.filter((x) => /^vl(Ke|Bieu|Mua|Hoc)$/.test(x[2]));
      if (a.length > 1) { toc[n.id] = a; const i = r.K.indexOf(a[0]); r.K = r.K.filter((x) => !a.includes(x)); r.K.splice(Math.min(i, 3), 0, ["Qua lại với " + String(a.find((x) => x[2] === "vlKe") ? a.find((x) => x[2] === "vlKe")[0].replace(/^.*? của /, "") : "người bản địa"), "Nghe chuyện, biếu quà, học nghề", "ui:toc", [n.id], 0]); }
    } catch (e) { loi(e); } return r;
  };

  (root.TKMOD = root.TKMOD || []).push((U) => {
    const { TO, nut, esc } = U;
    const boc = (k, f) => { const g = TO[k]; if (g) TO[k] = function () { const r = g.apply(this, arguments); try { if (Array.isArray(r) && typeof r[1] === "string") { const t = document.createElement("template"); t.innerHTML = r[1]; f(t.content, arguments, r); r[1] = t.innerHTML; } } catch (e) { loi(e); } return r; }; };
    const nutD = (g, a) => g.querySelector('[data-a="' + a + '"]');
    /* gập lại cho đúng số sau khi bớt nút */
    const gap = (g) => g.querySelectorAll("details.them").forEach((d) => { const v = d.previousElementSibling, h = d.querySelector(".viec"), nho = d.querySelector("summary small"); if (!h || !nho) return; if (v && v.classList.contains("viec")) while (h.children.length && v.children.length < 5) v.appendChild(h.children[0]); if (!h.children.length) d.remove(); else nho.textContent = h.children.length; });

    boc("ng", (g) => {
      ["v15ruou", "v15doi", "v16co", "v16don"].forEach((k) => g.querySelectorAll('[data-a^="viecm|' + k + '|"]').forEach((b) => b.remove()));
      const het = g.querySelector('[data-a^="viecm|v16het|"]'), ds = [...g.querySelectorAll(".viec button")];
      if (het) { het.childNodes.forEach((c) => { if (c.nodeType === 3 && /Làm hết/.test(c.data)) c.data = "Trò chuyện"; }); const m = het.querySelector("small"); if (m) m.textContent = "Mời rượu, hỏi thăm, giúp chuyện riêng"; ds.forEach((b) => { if (b !== het && /^Trò chuyện/.test(b.textContent)) b.remove(); }); }
      ds.forEach((b) => { if (/^Tặng (?!.*linh thạch)/.test(b.textContent) && !/Đúng thứ/.test(b.textContent)) b.remove(); });
      /* việc còn khoá thì chỉ để lại việc gần nhất */
      const khoa = ds.filter((b) => b.disabled && /Cần \d+ hảo cảm/.test(b.textContent)).sort((a, b) => +/Cần (\d+)/.exec(a.textContent)[1] - +/Cần (\d+)/.exec(b.textContent)[1]); khoa.slice(1).forEach((b) => b.remove()); gap(g);
    });

    TO.toc = (id) => { const n = W.noiId(id), a = toc[id] || []; return [n ? n.ten : "Người bản địa", '<div class="viec mot">' + a.map((x) => nut("viecm|" + x[2] + "|" + (x[3] || []).join("|"), esc(x[0]), esc(x[1]), { tat: !!x[4] })).join("") + "</div>" + nut("moTo|diem|" + id, "Quay lại", "", { cl: "nut nhat" })]; };
    boc("bangt", (g) => { const t = document.createElement("template"); t.innerHTML = '<div class="viec mot">' + nut("viecm|tnBang", "Bảng truy nã", (L().acdanh || 0) >= 30 ? "Có cả tên ngươi trên đó" : "Bắt kẻ ác lấy thưởng") + "</div>"; const q = g.querySelector(".nut.nhat"); g.insertBefore(t.content, q && q.parentNode === g ? q : null); });

    /* Thêm: chỉ còn việc của kiếp này. Chuyện thiên hạ về Thế cục, chuyện nhiều kiếp về một trang */
    const THIEN = ["moTo|bang", "moTo|chuong", "moTo|vangioi"], KIEP = ["moTo|ketcuc", "moTo|dongkiep"]; let thien = [], kiep = [];
    boc("them", (g) => {
      const lay = (a) => a.map((k) => nutD(g, k)).filter(Boolean).map((b) => { const h = b.outerHTML; b.remove(); return h; }); thien = lay(THIEN); kiep = lay(KIEP); const lu = nutD(g, "moTo|luat"); if (lu) lu.remove();
      const cu = nutD(g, "moTo|cheat"), t = document.createElement("template"); t.innerHTML = nut("moTo|kiepkiep", "Kiếp trước, kiếp sau", "Dòng kiếp, kết cục, luân hồi"); if (cu) cu.parentNode.insertBefore(t.content, cu); g.querySelectorAll(".viec").forEach((v) => { if (!v.children.length) v.remove(); });
      const vt = nutD(g, "moTo|vantuong"); if (vt) vt.parentNode.insertBefore(vt, vt.parentNode.firstChild);
      const moc = [...g.querySelectorAll("button")].filter((b) => b.disabled && /Động phủ|Tông môn/.test(b.textContent)); moc.forEach((b) => b.remove());
    });
    TO.kiepkiep = () => { TO.them(); const s = S(), so = U.so; return ["Kiếp trước, kiếp sau", '<div class="viec">' + kiep.join("") + nut("moTo|lh", "Luân hồi", so(s.W.diem) + " điểm để mua phúc duyên") + nut("moTo|suutap", "Sưu tập", "Những gì đã từng gặp") + "</div>" + nut("moTo|them", "Quay lại", "", { cl: "nut nhat" })]; };
    boc("thecuc", (g) => { TO.them(); if (!thien.length) return; const t = document.createElement("template"); t.innerHTML = '<div class="viec" style="margin-bottom:20px">' + thien.join("") + "</div>"; const d = t.content.querySelector("button"); if (thien.length % 2 && d) d.style.gridColumn = "1/-1"; g.insertBefore(t.content, g.firstChild); });
    /* mở từ đâu thì quay về đó */
    const ve = (k, toi) => boc(k, (g) => { if (!L() || !L().tgs) return; g.querySelectorAll('[data-a="moTo|them"],[data-a="moTo|menu"]').forEach((b) => { if (/Quay lại/.test(b.textContent)) b.setAttribute("data-a", "moTo|" + toi); }); });
    ["bang", "chuong", "vangioi"].forEach((k) => ve(k, "thecuc")); ["ketcuc", "dongkiep", "lh", "suutap"].forEach((k) => ve(k, "kiepkiep"));
    boc("menu", (g) => { if (!L() || !L().tgs) return; ["moTo|lh", "moTo|suutap", "moTo|cheat"].forEach((k) => { const b = nutD(g, k), h = b && b.closest(".kh"); if (h) h.remove(); }); });
  });
})(typeof window !== "undefined" ? window : globalThis);
