/* Kho chân dung gọn nhẹ: ánh xạ xác định về bộ chân dung công bút + khoáng sắc nền tối. Không còn bóp mặt hay quét pixel CPU. */
(function (root) {
  "use strict";
  const KM = (root.TKKM = {});
  /* Shim an toàn cho bất kỳ nơi nào còn gọi window.TKF */
  root.TKF = { co: () => false, dung: (im) => im, khuon: () => null };

  const MALE = ["mc_m1", "mc_m2", "mc_m3", "npc_kiem_m"];
  const FEMALE = ["mc_f1", "mc_f2", "mc_f3", "npc_dan_f", "npc_thuong_f"];
  const BEAST_KEEP = new Set(["q_cay", "q_cot", "q_giao", "q_ho", "q_lang", "q_nhen", "q_quy", "q_xa"]);
  const MAP_EXACT = {
    mc_m1: "mc_m1", mc_m2: "mc_m2", mc_m3: "mc_m3",
    mc_f1: "mc_f1", mc_f2: "mc_f2", mc_f3: "mc_f3",
    tre_nam: "tre_nam", tre_nu: "tre_nu",
    npc_kiem_m: "npc_kiem_m", npc_dan_f: "npc_dan_f", npc_thuong_f: "npc_thuong_f",
    npc_lao_m: "npc_lao_m", npc_kiem_f: "npc_kiem_f", npc_ma_m: "npc_ma_m", npc_ma_f: "npc_ma_f", npc_quan_m: "npc_quan_m",
    nv_linh: "npc_dan_f", nv_bang: "mc_f2", nv_uyen: "mc_f1", nv_hong: "npc_thuong_f",
    huyentran: "mc_m2", nguoigiumo: "mc_m1", ngugia: "mc_m2",
    thietmac: "npc_kiem_m", kiemgia: "npc_kiem_m", n_hk: "npc_kiem_m", n_vd: "mc_m2",
    kimbat: "mc_m3", tuongquan: "mc_m1", quytoc: "npc_kiem_m", dosi: "mc_m2", hoathuong: "mc_m3",
    caibang: "mc_m3", coma: "mc_m1", satthu: "npc_kiem_m", kiemtre: "mc_m2",
    congchua: "npc_dan_f", duocsu: "mc_f1", hoyeu: "mc_f3", kiemnu: "mc_f2", sosach: "mc_f1",
    thuongnhan: "npc_thuong_f", xanu: "npc_thuong_f", q_giaonhan: "mc_m1", tre_be: "tre_nam",
    mc_m4: "mc_m1", mc_m5: "mc_m2", mc_m6: "mc_m3", mc_m7: "npc_kiem_m", mc_m8: "mc_m1", mc_m9: "npc_kiem_m",
    mc_f: "mc_f1", mc_f4: "mc_f2", mc_f5: "mc_f3", mc_f6: "npc_dan_f", mc_f7: "npc_thuong_f", mc_f9: "mc_f2",
  };
  const co = (k) => !!(k && root.TKI && Array.isArray(root.TKI.co) && root.TKI.co.includes(k));
  const bam = (s) => { let h = 7; for (const x of String(s || "")) h = (h * 31 + x.charCodeAt(0)) >>> 0; return h; };
  const pool = (gt) => {
    const base = gt === "f" ? FEMALE : MALE;
    const extras = (root.TKI && root.TKI.co || []).filter((k) => k.startsWith("npc_") && (gt === "f" ? k.endsWith("_f") : k.endsWith("_m")) && !base.includes(k));
    const list = base.concat(extras).filter(co);
    return list.length ? list : base;
  };
  const doanNu = (k) => /^(?:lf|cpf|hhf|pf|cf|mc_f|nv_linh|nv_bang|nv_uyen|nv_hong|congchua|duocsu|hoyeu|kiemnu|sosach|thuongnhan|xanu|tre_nu)|_f$/.test(String(k || ""));

  KM.bac = (t) => (t < 12 ? "be" : t < 18 ? "thieu" : t < 40 ? "tt" : t < 62 ? "trung" : "gia");
  KM.laCon = (k) => /^c([mf])(\d+)([abc])$/.test(k || "");
  KM.conBac = (t) => (t < 12 ? "a" : t < 18 ? "b" : "c");
  KM.nhan = () => null;
  KM.ditruyen = () => ({});
  KM.conKho = () => [];
  KM.conMat = () => ({});

  /* Ánh xạ mọi khoá ảnh cũ/mới sang khoá hợp lệ có thật trong TKI.co */
  KM.anh = (k, gt, tuoi) => {
    if (typeof tuoi === "number" && tuoi < 15) {
      const child = gt === "f" || (!gt && doanNu(k)) ? "tre_nu" : "tre_nam";
      if (co(child)) return child;
    }
    const s = String(k || "");
    if (!s) return pool(gt)[0];
    if (s.startsWith("bg_") || s.startsWith("m_") || s.startsWith("y_") || BEAST_KEEP.has(s)) {
      return co(s) ? s : s;
    }
    if (MAP_EXACT[s] && co(MAP_EXACT[s])) return MAP_EXACT[s];
    if (co(s)) return s;
    const g = gt || (doanNu(s) ? "f" : "m");
    const ds = pool(g);
    return ds[bam(s) % ds.length];
  };

  KM.chon = (o) => {
    o = o || {};
    if (typeof o.tuoi === "number" && o.tuoi < 15) return o.gt === "f" ? "tre_nu" : "tre_nam";
    if (o.bac === "be") return o.gt === "f" ? "tre_nu" : "tre_nam";
    const ds = pool(o.gt === "f" ? "f" : "m");
    const tranh = new Set(o.tranh || []);
    const loc = ds.filter((k) => !tranh.has(k));
    const use = loc.length ? loc : ds;
    return use[bam(o.h || o.gt || "") % use.length];
  };
  KM.theoTuoi = (p, tranh) => {
    if (!p) return "mc_m1";
    return KM.anh(p.anh, p.gt, p.tu);
  };
  KM.matCon = (c) => {
    if (!c) return "tre_nam";
    if ((c.tuoi || 0) < 15) return c.gt === "f" ? "tre_nu" : "tre_nam";
    return KM.chon({ gt: c.gt === "f" ? "f" : "m", h: c.id || c.ten || "" });
  };

  /* Chuẩn hoá bảng C.MAT và X.NV khi module được nạp (Node hoặc trình duyệt) */
  function chuanBang() {
    if (root.TKC && root.TKC.MAT) {
      root.TKC.MAT.m = pool("m");
      root.TKC.MAT.f = pool("f");
    }
    if (root.TKX && root.TKX.NV) {
      for (const id in root.TKX.NV) {
        const n = root.TKX.NV[id];
        if (n && n.anh) n.anh = KM.anh(n.anh, n.gt);
      }
    }
  }
  KM.chuanBang = chuanBang;
  chuanBang();
})(typeof window !== "undefined" ? window : globalThis);
