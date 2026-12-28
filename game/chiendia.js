/* Thiên Khuyết: chỗ đánh.
   Trước trận lớn được chọn nơi dàn quân. Đất nào lợi cho hệ ấy, lợi cho cả hai bên, nên chọn chỗ mình mạnh mà địch không mạnh. */
(function (root) {
  const G = root.TKG || require("./engine.js"),
    D = root.TKD || require("./data.js"),
    DA = root.TKDA || require("./daoan.js");
  const H = {};
  const S = () => G.state(), L = () => S().L;
  /* tên, hệ được lợi, lợi riêng của người chọn, nền, câu tả */
  const DIA = {
    nui: ["Hẻm đá", ["tho", "kim"], "Vào trận có khiên 12% máu", "nui", "Hai vách đá kẹp lại, chỉ vừa ba người đứng ngang."],
    song: ["Bến sông", ["thuy", "loi"], "Mỗi lượt hồi thêm 5 linh lực", "thanh", "Nước ngập mắt cá. Đánh ở đây, ai cũng ướt, chỉ khác là ai quen ướt."],
    rung: ["Rừng rậm", ["moc"], "Địch đánh yếu đi 10%", "rung", "Cây mọc sát tới mức kiếm dài thành ra vướng."],
    dong: ["Đồng cỏ khô", ["hoa"], "Vào trận địch dính 5 Cháy", "chien", "Ba tháng không mưa. Chỉ thiếu một đốm lửa."],
    giong: ["Đỉnh giông", ["loi"], "Cứ ba lượt, sét đánh địch 110% công kích", "loi2", "Mây thấp tới mức giơ kiếm lên là chạm. Không ai dám giơ trước."],
    mo: ["Nghĩa địa cổ", ["ma"], "Vào trận có thêm 2 hồn đánh thay", "co", "Bia đá xiêu vẹo. Có vài tấm khắc tên nhưng để trống năm."],
    tuyet: ["Đèo tuyết", ["thuy", "kim"], "Lượt đầu địch đứng yên", "tuyet", "Tuyết tới đầu gối. Kẻ tới sau phải đi trong dấu chân của kẻ tới trước."],
  };
  H.DIA = DIA;
  const heTa = () => { const o = {}; (L().mang || []).forEach((k) => { const c = G.ct(k); if (c && c.h) o[c.h] = (o[c.h] || 0) + 1; }); return o; };
  H.ba = () => Object.keys(DIA).sort(() => G.rnd() - 0.5).slice(0, 3);
  /* lời gợi ý: đất này hợp ai */
  H.moTa = (k, hDich, biet) => { const d = DIA[k], t = heTa(), n = d[1].reduce((a, h) => a + (t[h] || 0), 0); return d[1].map((h) => D.H[h]).join(", ") + " +25%. " + d[2] + "." + (n ? " Ngươi có " + n + " chiêu hợp." : "") + (biet && d[1].includes(hDich) ? " Địch cũng hợp đất này." : ""); };
  const vao0 = G.vaoTran;
  G.vaoTran = function (o) {
    const c = vao0.apply(this, arguments), k = o && o.dia, d = k && DIA[k], T = c && c.T;
    if (d && T) {
      T.dia = k;
      if (d[1].includes(T.d.h)) T.d.cong *= 1.15;
      if (k === "nui") T.khien += Math.round(T.max * 0.12);
      if (k === "rung") T.d.cong *= 0.9;
      if (k === "tuyet") T.d.choang = 1;
      if (T.a) { if (k === "dong") T.a.chay = (T.a.chay || 0) + 5; if (k === "mo") T.a.hon = (T.a.hon || 0) + 2; }
      if (T.d.y && T.d.y.st) T.d.y.st = Math.round(T.d.cong * T.d.y.he * (1 + T.d.manh) * (1 - G.st().giam / 100));
      c.nen = d[3];
    }
    return c;
  };
  const uoc0 = G.uocSat;
  G.uocSat = function (id, T) {
    const v = uoc0.apply(this, arguments), c = T && T.dia && G.ct(id);
    return c && c.h && DIA[T.dia] && DIA[T.dia][1].includes(c.h) ? v * 1.25 : v;
  };
  const ra0 = G.ra;
  G.ra = function (id) {
    const T = S().canh && S().canh.T, fx = ra0.apply(this, arguments);
    if (!T || !T.dia || T.xong || !fx.length) return fx;
    if (T.dia === "song") T.lk = Math.min(120, T.lk + 5);
    if (T.dia === "giong" && T.a && T.a.n % 3 === 0 && T.d.hp > 1) {
      const v = Math.round(Math.min(T.d.hp - 1, G.st().CONG * 1.1));
      T.d.hp -= v;
      fx.push({ ai: "an", ds: [{ t: "sat", v, ten: "Sét trời", h: "loi", to: 1 }], hp: T.hp, dhp: T.d.hp, kh: T.khien, dkh: T.d.khien, lk: T.lk });
    }
    return fx;
  };
  const thai0 = DA.thai;
  DA.thai = (T) => { const r = thai0(T), d = T.dia && DIA[T.dia]; if (d) r.ta.unshift([d[0], "#cdbb8e", d[1].map((h) => D.H[h]).join(", ") + " +25%. " + d[2]]); return r; };
  root.TKCD = H;
  if (typeof module !== "undefined") module.exports = H;
})(typeof window !== "undefined" ? window : globalThis);
