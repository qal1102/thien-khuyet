/* Kho mặt có nhãn: chọn mặt theo giới, tuổi, tóc, khuôn mặt, mắt; con cháu thừa hưởng nét cha mẹ; lớn lên thì đổi mặt cùng nét. */
(function (root) {
  const KM = root.TKKM = {};
  const NHAN0 = root.TKF && !root.TKF.dung ? root.TKF : null; if (NHAN0) root.TKNH = NHAN0; /* giữ nhãn lại: mat.js nạp sau sẽ dùng tên TKF cho hàm dựng mặt */
  const NHAN = () => root.TKNH || (root.TKF && !root.TKF.dung ? root.TKF : {});
  const co = k => !!(root.TKI && root.TKI.co.includes(k));
  const BAC = ['be', 'thieu', 'tt', 'trung', 'gia'];
  KM.bac = t => t < 12 ? 'be' : t < 18 ? 'thieu' : t < 40 ? 'tt' : t < 62 ? 'trung' : 'gia';
  const bam = s => { let h = 7; for (const x of String(s)) h = (h * 31 + x.charCodeAt(0)) >>> 0; return h; };
  KM.nhan = k => NHAN()[k] || null;
  /* chọn mặt hợp nhất; o = { gt, bac, toc, mat, mat2, phe, tranh: [khoá đang dùng], h: chuỗi để cố định lựa chọn } */
  KM.chon = o => {
    const F = NHAN(), b = BAC.indexOf(o.bac), dung = new Set(o.tranh || []);
    let tot = -1e9, ds = [];
    for (const k in F) {
      const n = F[k]; if (n[0] !== o.gt || !co(k) || !/^(l[mf]|p[fm]|hh[fm]|cp[fm])\d/.test(k)) continue; /* chỉ lấy mặt trong kho, không lấy mặt nhân vật có tên hay mặt nhân vật chính */
      const lech = Math.abs(BAC.indexOf(n[1]) - b); if (lech > 1) continue;
      let d = -lech * 6;
      if (o.toc && n[2] === o.toc) d += 4;
      if (o.mat && n[3] === o.mat) d += 2;
      if (o.mat2 && n[4] === o.mat2) d += 2;
      if (o.phe) d += n[5] === o.phe ? 5 : -3; else if (n[5]) d -= 4;
      if (dung.has(k)) d -= 7;
      if (d > tot) { tot = d; ds = [k]; } else if (d === tot) ds.push(k);
    }
    return ds.length ? ds[bam(o.h || '') % ds.length] : null;
  };
  /* nét của con: mỗi nét lấy của cha hoặc mẹ, cố định theo id đứa con */
  KM.ditruyen = (a, b, h) => {
    const x = KM.nhan(a), y = KM.nhan(b), r = bam(h), out = {};
    ['toc', 'mat', 'mat2'].forEach((t, i) => { const p = ((r >> (i * 3)) & 1) ? x : y, q = p === x ? y : x; out[t] = (p && p[i + 2]) || (q && q[i + 2]) || null; });
    return out;
  };
  /* mặt người thường theo tuổi: giữ nét cũ khi sang tuổi mới */
  KM.theoTuoi = (p, tranh) => {
    const n = KM.nhan(p.anh), b = KM.bac(p.tu || 25);
    if (n && n[1] === b && co(p.anh)) return p.anh;
    if (!n && co(p.anh)) return p.anh;
    return KM.chon({ gt: p.gt, bac: b, toc: n && n[2], mat: n && n[3], mat2: n && n[4], phe: n && n[5], tranh, h: p.id }) || p.anh;
  };

  /* con cháu người chơi: kho mặt riêng, khoá c + giới + số + a (dưới 12), b (12 tới 17), c (từ 18). NPC không bốc trúng vì KM.chon chỉ lấy l/p/hh/cp.
     Mặt của mỗi đứa tính lại được từ danh sách con theo thứ tự sinh, không ghi gì vào save: cùng save thì luôn ra cùng một mặt, lớn lên chỉ đổi tuổi của mặt ấy.
     Chọn mặt hợp tóc, dáng mặt, mắt của cha lẫn mẹ; anh chị em cùng đời không trùng mặt khi kho còn đủ. */
  const CON = /^c([mf])(\d+)([abc])$/;
  KM.conBac = t => t < 12 ? 'a' : t < 18 ? 'b' : 'c';
  KM.laCon = k => CON.test(k || '');
  KM.conKho = gt => { const s = {}; ((root.TKI && root.TKI.co) || []).forEach(k => { const m = CON.exec(k); if (m && m[1] === gt) (s[m[2]] ||= new Set()).add(m[3]); }); return Object.keys(s).filter(n => s[n].size === 3).map(n => gt + n).sort((a, b) => +a.slice(1) - +b.slice(1)); };
  const netK = k => { const n = k && KM.nhan(k); return n ? [n[2], n[3], n[4]] : null; };
  const anhMe = me => { try { const G = root.TKG, m = me && G && G.nv ? G.nv(me) : null; return m && m.anh; } catch (e) { return null; } };
  let nho = { ma: '', bang: {} };
  /* bảng id con → mặt (vd 'f3'), tính theo thứ tự sinh */
  KM.conMat = (L, mcK) => {
    const ds = (L && L.con) || [], ma = ds.map(c => [c.id, c.gt, c.pa || '', c.me || ''].join(':')).join('|') + '#' + mcK;
    if (ma === nho.ma) return nho.bang;
    const bang = {}, doi = {}, W8 = [4, 2, 2];
    for (const c of ds) {
      doi[c.id] = c.pa && doi[c.pa] ? doi[c.pa] + 1 : 1;
      const kho = KM.conKho(c.gt === 'f' ? 'f' : 'm'); if (!kho.length) continue;
      const pm = (c.pa ? [bang[c.pa] && 'c' + bang[c.pa] + 'c'] : [mcK, anhMe(c.me)]).map(netK).filter(Boolean);
      let tot = -1e9, chon = [];
      for (const id of kho) {
        const n = netK('c' + id + 'c'); if (!n) continue;
        const khop = pm.map(p => p.map((v, i) => v && v === n[i] ? W8[i] : 0));
        let d = 0; for (let i = 0; i < 3; i++) d += Math.max(0, ...khop.map(x => x[i]));
        if (khop.length > 1 && khop.every(x => x.some(Boolean))) d += 3; /* có nét của cả hai */
        const ic = ds.indexOf(c); ds.forEach((x, j) => { if (j >= ic || bang[x.id] !== id) return; d -= doi[x.id] === doi[c.id] ? 40 - Math.min(15, ic - j) : 12; }); /* hết mặt thì trùng với đứa sinh cách xa nhất, để hai đứa ít khi cùng lứa tuổi; khác đời mà trùng thì như người nhà giống nhau */
        if (d > tot) { tot = d; chon = [id]; } else if (d === tot) chon.push(id);
      }
      if (chon.length) bang[c.id] = chon[bam(String(c.id) + ':' + (L.ten || '')) % chon.length];
    }
    nho = { ma, bang }; return bang;
  };
  /* khoá ảnh cho một đứa con theo tuổi hiện tại; null nếu kho chưa có */
  KM.matCon = (c, L, mcK) => {
    if (!c || !L || !L.con) return null;
    const id = KM.conMat(L, mcK || L.anh)[c.id], k = id && 'c' + id + KM.conBac(c.tuoi || 0);
    return k && co(k) ? k : null;
  };
  /* ui.js (matCon) gọi KM.chon với h là id đứa con khi nó từ 9 tuổi: trả mặt trong kho con cháu */
  const chonGoc = KM.chon;
  KM.chon = function (o) {
    try {
      if (o && /^c\d+$/.test(String(o.h))) { const G = root.TKG, S = G && G.state && G.state(), L = S && S.L, c = L && L.con && L.con.find(x => x.id === o.h); if (c) { const k = KM.matCon(c, L); if (k) return k; } }
    } catch (e) {}
    return chonGoc.apply(this, arguments);
  };

  // Gói ảnh: TKI.goi = { khoá: 'goi_x' }, img/goi_x.json = { khoá: 'data:image/webp;base64,...', khoá_m: ... }.
  // Đổi 'img/khoá.webp' sang ảnh trong gói khi game nạp hình, nên ui.js không phải sửa gì. Mỗi gói chỉ tải khi cần.
  (function () {
    const I = root.TKI || {}, GOI = I.goi || {};
    if (!Object.keys(GOI).length || typeof document === 'undefined' || typeof HTMLImageElement === 'undefined') return;
    const nap = {}, tai = g => nap[g] || (nap[g] = fetch('img/' + g + '.json').then(r => r.ok ? r.json() : {}).catch(() => ({})));
    const RX = /(?:^|\/)img\/([a-z]+\d+)(_m)?\.webp(?:\?.*)?$/;
    const khoa = v => { const m = RX.exec(String(v || '')); return m && GOI[m[1]] ? [m[1] + (m[2] || ''), GOI[m[1]]] : null; };
    const d = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src');
    if (!d || !d.set) return;
    const dat = (el, v, k) => tai(k[1]).then(p => d.set.call(el, (p && p[k[0]]) || v));
    Object.defineProperty(HTMLImageElement.prototype, 'src', {
      configurable: true, enumerable: d.enumerable,
      get() { return d.get.call(this); },
      set(v) { const k = khoa(v); if (!k) return d.set.call(this, v); dat(this, v, k); }
    });
    const sa = Element.prototype.setAttribute;
    Element.prototype.setAttribute = function (n, v) {
      if (n === 'src' && this instanceof HTMLImageElement) { const k = khoa(v); if (k) return dat(this, v, k); }
      return sa.call(this, n, v);
    };
    const quet = n => {
      if (!n || n.nodeType !== 1) return;
      const ds = n.tagName === 'IMG' ? [n] : (n.getElementsByTagName ? n.getElementsByTagName('img') : []);
      for (const e of ds) { const v = e.getAttribute('src'), k = khoa(v); if (k && !e.__goi) { e.__goi = 1; dat(e, v, k); } }
    };
    const theo = () => new MutationObserver(ms => { for (const m of ms) m.addedNodes.forEach(quet); }).observe(document.documentElement, { childList: true, subtree: true });
    if (document.documentElement) theo(); else document.addEventListener('DOMContentLoaded', theo);
    KM.goi = tai;
  })();
})(typeof window !== 'undefined' ? window : globalThis);
