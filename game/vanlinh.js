/* Thiên Khuyết: Vạn Giới Chí. Chủng tộc, muôn loài, sử cũ, toái phiến, chiến sự giữa các tộc. Nối vào thế giới mở. */
(function (root) {
  const D = root.TKD || require('./data.js'), G = root.TKG || require('./engine.js'), W = root.TKW || require('./gioi.js');
  if (!root.TKW) require('./gioi2.js');
  const V = {};
  const S = () => G.state(), L = () => S().L, T = () => W.T(), ri = G.ri, pick = G.pick, rnd = () => G.rnd(), may = p => rnd() * 100 < p, kep = (x, a, b) => Math.max(a, Math.min(b, x));
  const kq = (t, ch, o) => G.kq(t, ch || [], Object.assign({ bg: W.nenDay() }, o)), so = G.so, gia = () => G.giaTri(), f = W.f, sau = W.sau;
  const chon = (txt, lua, o) => { S().canh = Object.assign({ k: 'chon', tg: 1, bg: W.nenDay(), txt, lua }, o); return S().canh; }, l_ = (a, b, id, ...x) => [a, b, 'tgLam', [id, ...x]];

  /* ---------- vật liệu mới ---------- */
  /* không đếm vào các phép rút ngẫu nhiên cũ, chỉ có qua săn, buôn, các tộc */
  const VAT = V.VAT = {
    dalong: ['Đá Lòng Núi', 'đặc sản'], longvu: ['Lông Tuyết Vũ', 'đặc sản'], chau: ['Lân Châu', 'đặc sản'], muoihoa: ['Muối Lửa', 'đặc sản'], mattho: ['Mật Ngàn Hoa', 'đặc sản'], nenhon: ['Nến Dẫn Hồn', 'đặc sản'],
    nanh: ['Nanh Sói Bạc', 'yêu'], dahu: ['Da Hổ Trắng', 'yêu'], matmang: ['Mật Mãng', 'yêu'], tohuyet: ['Tơ Huyết', 'yêu'], vaygiao: ['Vảy Lôi Giao', 'yêu'], loithu: ['Lõi Thụ Yêu', 'yêu'],
    cotphan: ['Cốt Phấn', 'yêu'], amtinh: ['Âm Tinh', 'yêu'], duoiho: ['Đuôi Hồ', 'yêu'], lexa: ['Lệ Xà Nữ', 'yêu'], kiemhon: ['Kiếm Hồn Thiết', 'yêu'], taphu: ['Tà Phù', 'yêu']
  };
  for (const k in VAT) if (!D.NL[k]) Object.defineProperty(D.NL, k, { value: VAT[k], enumerable: false, configurable: true });

  /* ---------- sáu tộc người ---------- */
  const TOC = V.TOC = {
    thach: { ten: 'Thạch Cốt tộc', dat: ['nui'], lang: 'Bảo', nghe: 'thợ rèn trong lòng núi',
      mo: 'Xương hoá đá từ lúc lọt lòng, sống trong lòng núi, rèn sắt bằng hơi thở. Không nói dối, nhưng cũng ít khi nói.',
      thich: ['sat', 'chau', 'nenhon'], san: 'dalong', thu: 'vu', bt: ['Thạch Cốt Thân', { hp: 12 }, 'Khí huyết +12%'],
      chao: ['Ông già đá gõ búa xuống đe ba tiếng. Ở đây, thế là chào.', 'Trẻ con Thạch Cốt ngồi gặm đá cuội như gặm kẹo, nhìn ngươi không chớp.'] },
    vu: { ten: 'Linh Vũ tộc', dat: ['tuyet', 'nui'], lang: 'Trại', nghe: 'người giữ lời thề trên tuyết',
      mo: 'Lưng mọc lông vũ trắng nhưng không còn cánh. Họ thề một lần trong đời, và chưa ai thấy họ nuốt lời.',
      thich: ['lien', 'mattho'], san: 'longvu', thu: 'thach', bt: ['Vũ Ảnh Bộ', { ne: 6 }, 'Né tránh +6'],
      chao: ['Một thiếu nữ Linh Vũ phủi tuyết trên vai ngươi rồi mới cho vào trại.', 'Người gác trại hỏi ngươi đã từng thất hứa chưa. Ngươi phải trả lời thật.'] },
    lan: { ten: 'Thuỷ Lân tộc', dat: ['dam', 'dong'], lang: 'Thuỷ Trại', nghe: 'dân đầm sương mò ngọc',
      mo: 'Da có vảy mỏng như sương, thở được dưới nước. Họ đếm tuổi bằng số lần nước đầm dâng.',
      thich: ['ngoc', 'longvu'], san: 'chau', thu: 'da', bt: ['Lân Giáp', { giam: 5 }, 'Giảm sát thương +5%'],
      chao: ['Nhà sàn trên mặt đầm, cầu tre nối nhau như mạng nhện.', 'Một lão Lân ngâm nửa người dưới nước, gật đầu chào, rồi lặn mất.'] },
    da: { ten: 'Hoả Đà tộc', dat: ['sa'], lang: 'Doanh', nghe: 'dân du mục cưỡi lạc đà lửa',
      mo: 'Đi theo đàn lạc đà có lửa trong bướu, buôn muối và hương liệu qua ba sa mạc. Coi nước là của chung trời đất.',
      thich: ['dan', 'dalong'], san: 'muoihoa', thu: 'lan', bt: ['Hoả Đà Huyết', { atk: 10 }, 'Công kích +10%'],
      chao: ['Lửa trại cháy xanh vì rắc Muối Lửa. Họ mời ngươi ngồi, không hỏi tên.', 'Một con lạc đà phun ra một đốm lửa nhỏ. Chủ nó cười, bảo nó thích ngươi.'] },
    yeu: { ten: 'Bích Lâm yêu dân', dat: ['rung'], lang: 'Cốc', nghe: 'yêu hoá hình giữ rừng',
      mo: 'Yêu thú tu thành hình người, sống trong rừng già. Họ coi mình là con của linh khí rơi xuống từ Thiên Khuyết. Ghét kẻ săn yêu trong rừng.',
      thich: ['thao', 'muoihoa'], san: 'mattho', thu: 'minh', bt: ['Mộc Linh Tức', { xp: 10 }, 'Tốc tu luyện +10%'],
      chao: ['Có cái đuôi lấp ló sau gốc cây. Khi ngươi nhìn lại thì chỉ còn tiếng cười.', 'Già làng là một con hươu sừng bạc, nói tiếng người còn hơi ngọng.'] },
    minh: { ten: 'U Minh tộc', dat: ['ma'], lang: 'Thành', nghe: 'người canh ngục dưới Ma Thổ',
      mo: 'Sống ở ranh giới sống chết, nói chuyện với người đã khuất như với hàng xóm. Đời đời canh một thứ dưới đáy Ma Thổ.',
      thich: ['hon'], san: 'nenhon', thu: 'yeu', bt: ['Minh Nhãn', { bao: 6 }, 'Bạo kích +6'],
      chao: ['Đèn lồng giấy treo kín phố, mỗi cái ghi một cái tên đã chết.', 'Người U Minh nhìn qua vai ngươi, như nhìn ai đó đang đứng sau.'] }
  };
  /* Thanh Mai Thôn của Thuỷ Lân tộc thành Thanh Mai Thuỷ Trại */
  V.tenLang = (ten, lang) => { const g = ten.replace(/ (Thôn|Trấn|Phô|Thành|Trang|Xã|Phường)$/, ''); return g + ' ' + lang; };
  const tocCua = n => n && n.toc && TOC[n.toc];
  V.dk = k => (L().toc || {})[k] || 0;
  V.muc = v => v >= 60 ? 'Thân như người nhà' : v >= 30 ? 'Tin cậy' : v > -15 ? 'Xa lạ' : v > -40 ? 'Nghi kỵ' : 'Thù địch';
  const themDk = (k, v, ch) => { const l = L(); l.toc = l.toc || {}; const a = l.toc[k] || 0; l.toc[k] = kep(a + v, -100, 100); if (ch && l.toc[k] !== a) ch.push([TOC[k].ten + (v > 0 ? ' quý ngươi thêm' : ' ghét ngươi thêm'), v > 0]);
    if (v > 0 && TOC[k].thu) { const e = TOC[k].thu, b = l.toc[e] || 0; l.toc[e] = kep(b - Math.ceil(v / 3), -100, 100); if (ch && l.toc[e] < b) ch.push([TOC[e].ten + ' không vui vì ngươi thân với kẻ thù của họ', 0]); } };
  V.themDk = themDk;

  /* ---------- muôn loài: số lượng, chuỗi thức ăn ---------- */
  const SINH = V.SINH = {
    lang: { ve: 'nanh', an: ['ho'], moi: 'Bầy đàn, ăn gì cũng được. Không có hổ thì sinh sôi như cỏ.' },
    ho: { ve: 'dahu', moi: 'Chúa sơn lâm, ăn Yêu Lang. Săn hết hổ thì sói tràn xuống làng.' },
    xa: { ve: 'matmang', moi: 'Nuốt Huyết Nhện. Mật quý, chất độc còn quý hơn.' },
    nhen: { ve: 'tohuyet', an: ['xa'], moi: 'Giăng tơ cả cánh rừng khi không còn mãng xà.' },
    giao: { ve: 'vaygiao', moi: 'Thuỷ Lân tộc thờ Lôi Giao. Giết nhiều thì họ để tang.' },
    cay: { ve: 'loithu', moi: 'Cây già thành yêu, giữ đất rừng. Bích Lâm coi là tổ tiên.' },
    cot: { ve: 'cotphan', moi: 'Xương người chết không yên. Chiến tranh càng nhiều, chúng càng đông.' },
    quy: { ve: 'amtinh', moi: 'Sinh ra từ oán khí ở Ma Thổ. U Minh tộc chăn chúng như chăn trâu.' },
    hoyeu: { ve: 'duoiho', moi: 'Hồ ly tu trên tuyết, đuôi càng nhiều càng khó bắt.' },
    diep: { ve: 'lexa', moi: 'Nửa người nửa rắn ở đầm sâu. Nước mắt kết thành ngọc.' },
    linh: { ve: 'kiemhon', moi: 'Kiếm của người chết trận tự thành linh. Núi nào nhiều mộ thì nhiều.' },
    matu: { ve: 'taphu', moi: 'Tu sĩ lạc đạo, hút máu người sống. Không phải thú, nhưng cũng chẳng còn là người.' }
  };
  V.tinhTrang = x => x >= 140 ? 'Tràn lan' : x >= 85 ? 'Đông đúc' : x >= 50 ? 'Vừa phải' : x >= 22 ? 'Thưa thớt' : 'Sắp tuyệt';
  const sinh = t => { if (!t.sinh) { t.sinh = {}; for (const k in SINH) t.sinh[k] = ri(80, 115); } return t.sinh; };

  /* ---------- sử cũ: sáu bia, sáu lời kể của sáu tộc ---------- */
  const SU = V.SU = [
    ['Trời chín tầng', 'Thuở chưa có tu sĩ, trời đậy kín như nắp vạc. Chín vị Thiên Chủ mỗi người giữ một tầng, linh khí không lọt xuống đất được một giọt. Người dưới đất sống trăm năm rồi chết như cỏ.'],
    ['Kẻ xé trời', 'Vị giữ tầng thứ chín thương người dưới đất. Ông xé tầng trời của mình, ôm mảnh trời nhảy xuống. Từ lỗ thủng ấy linh khí đổ xuống như thác. Đời sau gọi ông là Khuyết Đế, gọi lỗ thủng là Thiên Khuyết.'],
    ['Phá Thiên chi chiến', 'Tám vị Thiên Chủ còn lại xuống bắt kẻ phản. Trận ấy đánh ba trăm năm, mỗi tộc dưới đất phải chọn một phe. Núi đổ thành biển, biển cạn thành sa mạc.'],
    ['Xích trói', 'Khuyết Đế bị bắt, bị xích dưới đáy Ma Thổ. Xích rèn bằng sắt lòng núi, bện bằng lông cánh, khoá bằng một lời thề. Văn khắc không nói ai đã thề.'],
    ['Chín mảnh trời', 'Mảnh trời Khuyết Đế ôm xuống vỡ thành chín mảnh, rơi khắp ba giới. Ai gom đủ chín mảnh thì vá được trời. Có bia khắc thêm một dòng, đã bị đục mất một nửa: "...hoặc xé được tầng thứ..."'],
    ['Lời cuối', 'Dòng khắc cuối cùng còn mới, như có người khắc thêm sau này: "Khuyết Đế chưa chết. Linh khí mỗi năm dày thêm là vì xích đang mòn."'],
    ['Thạch Cốt kể', '"Tổ tiên ta rèn xích. Ta không hỏi vì sao. Linh Vũ tộc cắt cánh cho ta bện xích, ta hứa rèn trả họ đôi cánh bằng tinh kim. Ba nghìn năm rồi, lò chưa đủ nóng." Ông già đá nói xong thì quay đi, không cho ngươi thấy mặt.', 'thach'],
    ['Linh Vũ kể', '"Bọn ta cắt cánh vì một lời thề, không phải vì sợ. Thạch Cốt hứa trả cánh. Linh Vũ không bao giờ nuốt lời, nên bọn ta không hiểu sao người khác lại nuốt được."', 'vu'],
    ['Thuỷ Lân kể', '"Mảnh trời đầu tiên rơi xuống đầm của ta. Ông bà ta giấu nó dưới đáy nước. Hoả Đà tộc đào cạn ba cái hồ để tìm. Từ đó hai tộc không uống chung một dòng nước."', 'lan'],
    ['Hoả Đà kể', '"Nước rơi từ trời thì là của trời đất, không ai được giữ riêng. Tổ tiên ta theo Khuyết Đế, vì ông là người duy nhất chịu chia." Người kể rót cho ngươi một chén nước, rất ít, rất trịnh trọng.', 'da'],
    ['Bích Lâm kể', '"Rừng này mọc lên từ linh khí đổ xuống. Bọn ta là con của Thiên Khuyết, như các ngươi. Vậy mà người đi qua rừng nào cũng moi đan bọn ta ra để nuốt."', 'yeu'],
    ['U Minh kể', '"Đêm nào bọn ta cũng nghe tiếng xích dưới đáy Ma Thổ. Mỗi lần có kẻ độ kiếp thành công ở đâu đó, xích lại mòn thêm một chút. Ngươi nghĩ thử xem, đạo hữu."', 'minh']
  ];
  V.MANH = 9;

  /* ---------- gắn tộc vào thế giới ---------- */
  const dan = W.dan;
  V.ganToc = t => {
    if (!t || t.bc || t.tocXong) return; t.tocXong = 1; sinh(t);
    const lang = t.noi.filter(n => ['thon', 'tran'].includes(n.k) && !n.que);
    Object.keys(TOC).forEach(k => {
      const o = TOC[k], a = lang.filter(n => !n.toc && o.dat.includes(n.e));
      const n = a.length ? pick(a) : pick(lang.filter(q => !q.toc)); if (!n) return;
      n.toc = k; n.ten = V.tenLang(n.ten, o.lang);
      if (a.length > 2 && may(60)) { const m = pick(a.filter(q => q !== n && !q.toc)); if (m) { m.toc = k; m.ten = V.tenLang(m.ten, o.lang); } }
    });
    t.ng.forEach(p => { const n = W.noiId(p.o, t); if (n && n.toc && !p.toc && !p.q) p.toc = n.toc; });
    /* thế lực mang mối thù của tộc mình */
    t.phe.forEach(F => { const c = {}; t.noi.filter(n => n.phe === F.id && n.toc).forEach(n => { c[n.toc] = (c[n.toc] || 0) + 1; }); const k = Object.keys(c).sort((a, b) => c[b] - c[a])[0]; if (k) F.toc = k; });
    t.phe.forEach(F => { if (!F.toc) return; const e = t.phe.find(q => q.toc === TOC[F.toc].thu); if (e) { F.thu = e.id; e.thu = F.id; } });
    /* các bia sử nằm ở di tích và cổ mộ */
    const di = t.noi.filter(n => ['di', 'mo'].includes(n.k)); let i = 0; di.forEach(n => { n.bia = (i++ % 6) + 1; });
    /* toái phiến nằm ở nơi sâu nhất */
    const sau2 = t.noi.filter(n => ['di', 'cam', 'bi'].includes(n.k)).sort((a, b) => b.lv - a.lv).slice(0, 2); sau2.forEach(n => { n.manh = 1; });
  };
  const tg0 = W.taoGioi; W.taoGioi = function (g) { const t = tg0.apply(this, arguments); V.ganToc(t); return t; };
  const tn0 = W.taoNg; W.taoNg = function (o) { const p = tn0.apply(this, arguments); const n = o && o.o && W.noiId(o.o); if (n && n.toc && !p.toc) p.toc = n.toc; return p; };
  const vn0 = W.vaiNg; W.vaiNg = p => (p.toc ? TOC[p.toc].ten + ', ' : '') + vn0(p);

  /* ---------- việc ở làng các tộc, di tích ---------- */
  const vt0 = W.viecTai; W.viecTai = function (n) {
    const r = vt0.apply(this, arguments), l = L(), t = T(); if (!t || t.bc) return r; V.ganToc(t);
    const v = (a, ten, mo, id, args, tat) => a.push([ten, mo || '', id, args || [], tat ? 1 : 0]);
    const o = tocCua(n);
    if (o) {
      const k = n.toc, d = V.dk(k);
      if (n.vay && n.vay.den > t.thang) v(r.A, 'Giữ ' + n.ten, TOC[n.vay.ke].ten + ' đang kéo tới. Còn ' + W.khoang(n.vay.den - t.thang), 'vlGiu', [n.id]);
      if (d <= -40) v(r.K, 'Dân làng đóng cửa với ngươi', 'Họ coi ngươi là kẻ thù', 'vlTho', [n.id], 1);
      else {
        v(r.K, 'Nghe chuyện cổ của ' + o.ten, (l.suDoc || []).includes(SU.findIndex(s => s[2] === k)) ? 'Đã nghe rồi' : d < 0 ? 'Cần họ bớt nghi ngươi' : 'Một đoạn sử theo lời họ kể', 'vlKe', [n.id], d < 0 || (l.suDoc || []).includes(SU.findIndex(s => s[2] === k)));
        const co = o.thich.filter(x => (l.nl[x] || 0) >= 2);
        v(r.K, 'Biếu quà', co.length ? 'Họ thích ' + co.map(x => D.NL[x][0]).join(', ') + ', mỗi thứ 2' : 'Họ thích ' + o.thich.map(x => D.NL[x][0]).join(', '), 'vlBieu', [n.id], !co.length || n.bieuT > t.thang);
        v(r.K, 'Đổi ' + D.NL[o.san][0], d >= 30 ? so(Math.round(60 * gia())) + ' linh thạch, đặc sản chỉ làng này có' : 'Cần họ tin cậy (30), đang ' + d, 'vlMua', [n.id], d < 30 || l.lt < 60 * gia());
        const ve = Object.keys(TOC).filter(q => q !== k && TOC[q].thu !== k && TOC[q].san && (l.nl[TOC[q].san] || 0) >= 1 && o.thich.includes(TOC[q].san));
        if (ve.length) v(r.K, 'Bán ' + D.NL[TOC[ve[0]].san][0] + ' cho họ', 'Hàng phương xa, họ trả gấp ba', 'vlBan', [n.id, TOC[ve[0]].san]);
        v(r.K, 'Học ' + o.bt[0], (l.tocHoc || {})[k] ? 'Đã học' : d >= 60 ? o.bt[2] + ', vĩnh viễn' : 'Cần họ coi như người nhà (60), đang ' + d, 'vlHoc', [n.id], d < 60 || (l.tocHoc || {})[k]);
        if (n.can && n.can.han > t.thang) v(r.B, 'Làng cần ' + D.NL[n.can.nl][0], (l.nl[n.can.nl] || 0) + '/' + n.can.n + ', còn ' + W.khoang(n.can.han - t.thang), 'vlNop', [n.id], (l.nl[n.can.nl] || 0) < n.can.n);
      }
    }
    if (n.bia && !n.biaDoc) v(r.K, 'Đọc văn khắc cổ', 'Chữ trên vách đá đã mờ', 'vlBia', [n.id]);
    return r;
  };
  const lay = (k, n) => { const l = L(); l.nl[k] = Math.max(0, (l.nl[k] || 0) - n); };
  const docSu = (i, ch) => { const l = L(), w = S().W; l.suDoc = l.suDoc || []; if (l.suDoc.includes(i)) return; l.suDoc.push(i); w.su = w.su || []; const moi = !w.su.includes(i); if (moi) w.su.push(i); l.vv.xp = (l.vv.xp || 0) + 2; ch.push(['Sử cũ ' + l.suDoc.length + '/' + SU.length + (moi ? ', ghi vào Vạn Giới Chí' : ''), 1], ['Ngộ tính: tốc tu +2%', 1]); if (w.su.length >= SU.length && !w.suDu) { w.suDu = 1; ch.push(['Ghép đủ sử Thiên Khuyết, kiếp sau vẫn nhớ', 1]); } };
  f.vlKe = id => { const n = W.noiId(id), k = n.toc, i = SU.findIndex(s => s[2] === k), ch = []; W.qua(.3, 1); if (S().canh) return S().canh; docSu(i, ch); themDk(k, 3, ch); return kq(SU[i][1], ch); };
  f.vlBia = id => { const n = W.noiId(id), ch = []; n.biaDoc = 1; W.qua(.2, 1); if (S().canh) return S().canh; const l = L(); let i = n.bia - 1; for (let j = 0; j < 6 && (l.suDoc || []).includes(i); j++) i = (i + 1) % 6; docSu(i, ch); return kq('“' + SU[i][0] + '.” ' + SU[i][1], ch); };
  f.vlBieu = id => { const n = W.noiId(id), o = TOC[n.toc], l = L(), t = T(), ch = []; const x = o.thich.find(q => (l.nl[q] || 0) >= 2); if (!x) return null; lay(x, 2); n.bieuT = t.thang + 6; themDk(n.toc, 12, ch); ch.unshift(['Biếu ' + D.NL[x][0] + ' ×2', 1]); return kq(pick(o.chao) + ' Họ nhận quà bằng hai tay.', ch); };
  f.vlMua = id => { const n = W.noiId(id), o = TOC[n.toc], l = L(), g = Math.round(60 * gia()); if (l.lt < g || V.dk(n.toc) < 30) return null; l.lt -= g; l.nl[o.san] = (l.nl[o.san] || 0) + 1; return kq('Họ gói ' + D.NL[o.san][0] + ' trong ba lớp lá, dặn đi dặn lại đừng để ướt.', [['Mất ' + so(g) + ' linh thạch', 0], [D.NL[o.san][0] + ' ×1', 1], ['Tộc nào thích món này sẽ trả gấp ba', 1]]); };
  f.vlBan = (id, x) => { const n = W.noiId(id), l = L(), ch = []; if (!(l.nl[x] >= 1)) return null; lay(x, 1); const g = Math.round(180 * gia()); l.lt += g; ch.push(['Linh thạch +' + so(g), 1]); themDk(n.toc, 5, ch); return kq('Họ xoay món hàng trong tay rất lâu, như thể nó từ một đời khác tới. Rồi trả tiền không mặc cả.', ch); };
  f.vlHoc = id => { const n = W.noiId(id), o = TOC[n.toc], l = L(); l.tocHoc = l.tocHoc || {}; if (l.tocHoc[n.toc] || V.dk(n.toc) < 60) return null; l.tocHoc[n.toc] = 1; for (const s in o.bt[1]) l.vv[s] = (l.vv[s] || 0) + o.bt[1][s]; W.qua(2, 1); G.ghi('Học ' + o.bt[0] + ' của ' + o.ten + '.'); return kq('Họ dạy ngươi suốt hai tháng, không giấu nghề. Cuối cùng già làng nói: "Từ nay ngươi là nửa người ' + o.ten + '. Đừng làm bọn ta xấu hổ."', [[o.bt[0] + ': ' + o.bt[2] + ' vĩnh viễn', 1]]); };
  f.vlNop = id => { const n = W.noiId(id), l = L(), c = n.can, ch = []; if (!c || (l.nl[c.nl] || 0) < c.n) return null; lay(c.nl, c.n); n.can = null; ch.push(...G.ap('lt+' + (60 + c.n * 25))); themDk(n.toc, 9, ch); return kq('Cả làng ra đón. Mùa này sẽ không ai phải chết rét, chết đói hay chết vì thiếu thuốc.', ch); };
  f.vlTho = () => null;
  f.vlGiu = id => { const n = W.noiId(id); if (!n || !n.vay) return null; const e = n.vay.ke; return W.danh({ ten: 'Chiến binh ' + TOC[e].ten, anh: pick(['tuongquan', 'n_hk', 'satthu']), lv: kep(n.lv + 2, 0, 79), kho: .95, loai: 'nguoi', tinh: 1 }, 'vlGiuXong', [id]); };
  sau.vlGiuXong = (d, ch, id) => { const n = W.noiId(id); if (!n || !n.vay) return kq(d.ten + ' ngã xuống.', ch); const e = n.vay.ke; n.vay = null; themDk(n.toc, 18, ch); ch.push(...G.ap('danhvong+6')); W.tin(TOC[e].ten + ' rút khỏi ' + n.ten + '. Người ta nói có một tu sĩ lạ đứng chắn ở cổng làng.', 1); return kq('Đám chiến binh rút đi, kéo theo người bị thương. ' + TOC[n.toc].ten + ' đốt lửa ăn mừng tới sáng, và gọi tên ngươi trong bài hát.', ch); };

  /* ---------- săn: đúng loài, đúng vật liệu, ảnh hưởng chuỗi thức ăn ---------- */
  f.san = function () { const t = T(), e = W.dat(t, t.x, t.y), c = (W.C.THUVUNG || {})[e] || ['lang'], sv = sinh(t); const tong = c.reduce((a, q) => a + (sv[q] || 50), 0); let x = rnd() * tong, q = c[0]; for (const k of c) { x -= sv[k] || 50; if (x <= 0) { q = k; break; } } V._q = q; V._e = e; const n = ri(1, 2); W.qua(.5, 1); if (S().canh) return S().canh;
    return W.danh({ ten: pick(D.TIENTO) + ' ' + D.QUAI[q][0], anh: D.QUAI[q][1], lv: kep(W.lvVung(t.x, t.y) + ri(-1, 1), 0, 79), kho: .8 + n * .05, loai: q === 'matu' ? 'nguoi' : 'yeu' }, 'sanXong', []); };
  const sx0 = sau.sanXong; sau.sanXong = function (d, ch) { const t = T(), q = V._q; V._q = null; if (q && SINH[q] && t && !t.bc) { const sv = sinh(t); sv[q] = Math.max(0, sv[q] - ri(8, 14)); ch.push(...G.ap('nl:' + SINH[q].ve + '+1')); if (sv[q] < 22) ch.push([D.QUAI[q][0] + ' ở vùng này sắp tuyệt', 0]); if (V._e === 'rung') themDk('yeu', -3, ch); if (q === 'giao') themDk('lan', -6, ch); if (q === 'cay') themDk('yeu', -4, ch); } return sx0.apply(this, arguments); };

  /* ---------- di tích sâu nhất giấu toái phiến ---------- */
  const th0 = f.thamHiem; f.thamHiem = function (id) { const n = W.noiId(id), r = th0.apply(this, arguments); if (n && n.manh && (n.sau || 0) >= 3) { n.manh = 0; V.nhanManh('Dưới lớp đá ở phòng trong cùng, có một mảnh gì đó sáng như trời lúc rạng đông.'); } return r; };
  V.nhanManh = txt => { const l = L(), w = S().W; if ((l.manh || 0) >= V.MANH) { S().hang.push({ k: 'kq', txt, ch: G.ap('atk+3 hp+3 van+2') }); return; } l.manh = (l.manh || 0) + 1; w.manhMax = Math.max(w.manhMax || 0, l.manh); l.vv.atk = (l.vv.atk || 0) + 5; l.vv.hp = (l.vv.hp || 0) + 5; const ch = [['Thiên Khuyết Toái Phiến ' + l.manh + '/' + V.MANH, 1], ['Công kích, khí huyết +5% vĩnh viễn', 1]];
    if (l.manh >= V.MANH && !l.boThien) { l.boThien = 1; l.menh = Math.min(3 + (w.lh.menh || 0), l.menh + 1); Object.keys(TOC).forEach(k => themDk(k, 20)); ch.push(['Đủ chín mảnh trời. Sáu tộc đều nghe tin', 1]); G.ghi('Gom đủ chín mảnh Thiên Khuyết.'); }
    W.tin(l.ten + ' đoạt được một mảnh Thiên Khuyết. Ba giới bắt đầu chú ý.', 1); S().hang.push({ k: 'kq', txt, ch }); };
  /* hạ lão quái, đối thủ truyền kiếp chịu thua: cũng có mảnh trời */
  const st0 = W.sauThang; W.sauThang = function (d, dl, ch) { const p = d.bienId && W.ngId(d.bienId), daiNang = p && p.dn && !p.chet; st0.apply(this, arguments); if (daiNang && !p.manhRoi) { p.manhRoi = 1; V.nhanManh(p.ten + ' gục xuống. Trong ngực áo lão rơi ra một mảnh sáng mà lão đã giữ cả ngàn năm.'); } if (p && p.dt === 2 && !p.manhRoi) { p.manhRoi = 1; V.nhanManh(p.ten + ' tháo ở cổ ra một mảnh sáng, đặt vào tay ngươi: "Ta giữ nó để thắng ngươi. Giờ thì không cần nữa."'); } };

  /* ---------- một năm: muôn loài sinh sôi, các tộc gây chiến ---------- */
  const mn0 = W.motNam; W.motNam = function (k) {
    const r = mn0.apply(this, arguments), t = T(), l = L(); if (!t || t.bc) return r; V.ganToc(t); const sv = sinh(t), lang = t.noi.filter(n => n.toc && !n.mat);
    for (const q in sv) { sv[q] += (100 - sv[q]) * .22 * Math.min(2, k); SINH[q].an && SINH[q].an.forEach(z => { if (sv[z] < 50) sv[q] += (50 - sv[z]) * .35 * Math.min(2, k); }); sv[q] = kep(sv[q], 0, 190); }
    if (sv.lang > 140 && may(40 * Math.min(2, k))) { const n = pick(lang.length ? lang : t.noi.filter(dan)); if (n) { W.tin('Không còn hổ trấn núi, bầy Yêu Lang tràn xuống ' + n.ten + '. Gia súc chết sạch trong một đêm.', 1); if (n.toc) n.can = { nl: 'nanh', n: 4, han: t.thang + 24 }; } }
    if (sv.nhen > 140 && may(30 * Math.min(2, k))) W.tin('Rừng phía xa trắng xoá tơ nhện. Người hái thuốc không dám vào nữa.', 1);
    if (sv.giao < 22 && !t.giaoTang) { t.giaoTang = 1; W.tin('Lôi Giao gần như tuyệt tích. Thuỷ Lân tộc thả đèn để tang suốt bốn mươi chín ngày.', 1); }
    /* làng các tộc cần vật liệu */
    lang.forEach(n => { if (!n.can && may(18 * Math.min(2, k))) { const q = pick(Object.keys(SINH)); n.can = { nl: SINH[q].ve, n: ri(2, 4), han: t.thang + ri(20, 40) }; } });
    /* tộc gây chiến với kẻ thù cũ */
    if (may(14 * Math.min(2, k))) { const n = pick(lang.filter(q => !q.vay)); if (n) { const e = TOC[n.toc].thu || Object.keys(TOC).find(q => TOC[q].thu === n.toc); if (e) { n.vay = { ke: e, den: t.thang + ri(4, 8) }; W.tin(TOC[e].ten + ' kéo quân đánh ' + n.ten + '. Mối thù từ thời Phá Thiên lại cháy lên.', 1); } } }
    lang.forEach(n => { if (n.vay && n.vay.den <= t.thang) { const e = n.vay.ke; n.vay = null; W.tin(n.ten + ' bị ' + TOC[e].ten + ' đốt mất một nửa. Người sống sót bỏ đi về phía núi.', 1); sv.cot = Math.min(190, sv.cot + 20); n.can = { nl: pick(TOC[n.toc].thich), n: 3, han: t.thang + 30 }; } });
    /* ai độ kiếp thì xích mòn */
    if (may(6 * Math.min(2, k)) && l.r >= 3) W.tin('Đêm qua cả vùng Ma Thổ nghe tiếng xích kéo lê dưới đất. U Minh tộc thắp thêm đèn.', 1);
    return r;
  };

  /* ---------- trang Vạn Giới Chí ---------- */
  V.trang = (nut, esc, tab) => {
    const l = L(), t = T(), w = S().W; tab = tab || 'toc'; const sv = t && !t.bc ? sinh(t) : {};
    let h = '<div class="chon ba">' + [['toc', 'Chủng tộc'], ['sinh', 'Muôn loài'], ['su', 'Sử cũ'], ['vat', 'Vật liệu']].map(x => nut('moTo|vangioi|' + x[0], x[1], '', { p: tab === x[0] })).join('') + '</div>';
    if (tab === 'toc') h += Object.keys(TOC).map(k => { const o = TOC[k], d = V.dk(k), n = t && t.noi.find(q => q.toc === k && !q.an); return '<p><b>' + esc(o.ten) + '</b> · ' + V.muc(d) + ' (' + d + ')<br>' + esc(o.mo) + '<br><small>Thích: ' + o.thich.map(x => D.NL[x][0]).join(', ') + '. Đặc sản: ' + D.NL[o.san][0] + '. Cựu thù: ' + (o.thu ? TOC[o.thu].ten : 'không') + '. Bí thuật: ' + o.bt[0] + ' (' + o.bt[2] + ')' + (n ? '. Làng gần: ' + esc(n.ten) : '') + '</small></p>'; }).join('');
    else if (tab === 'sinh') h += '<p><small>Săn loài nào thì loài đó vắng. Vắng thú dữ thì thú khác tràn ra.</small></p>' + Object.keys(SINH).map(q => '<p><b>' + esc(D.QUAI[q][0]) + '</b> · ' + (sv[q] === undefined ? '?' : V.tinhTrang(sv[q])) + '<br><small>' + esc(SINH[q].moi) + ' Lấy được: ' + D.NL[SINH[q].ve][0] + '.</small></p>').join('');
    else if (tab === 'vat') { const co = Object.keys(VAT).filter(k => l.nl[k] > 0); h += co.length ? '<div class="nl">' + co.map(k => '<span>' + VAT[k][0] + ' <b>' + l.nl[k] + '</b></span>').join('') + '</div>' : '<p><small>Chưa có gì. Săn thú ở từng vùng, đổi đặc sản ở làng các tộc.</small></p>'; }
    else h += '<p><small>Đọc ở di tích, cổ mộ, và nghe các tộc kể. Đã biết ' + (w.su || []).length + '/' + SU.length + '. Toái phiến kiếp này: ' + (l.manh || 0) + '/' + V.MANH + '.</small></p>' + SU.map((s, i) => (w.su || []).includes(i) ? '<p><b>' + esc(s[0]) + '</b><br>' + esc(s[1]) + '</p>' : '<p><b>???</b><br><small>' + (s[2] ? 'Phải nghe ' + TOC[s[2]].ten + ' kể' : 'Văn khắc ở một di tích chưa tới') + '</small></p>').join('');
    return ['Vạn Giới Chí', h];
  };

  root.TKVL = G.VL = V; if (typeof module !== 'undefined') module.exports = V;
})(typeof window !== 'undefined' ? window : globalThis);
