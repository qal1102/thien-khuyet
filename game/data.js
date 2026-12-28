/* Thiên Khuyết: dữ liệu thế giới. */
(function (root) {
  const D = root.TKD = {};
  D.R = ['Luyện Khí', 'Trúc Cơ', 'Kết Đan', 'Nguyên Anh', 'Hoá Thần', 'Luyện Hư', 'Hợp Thể', 'Đại Thừa', 'Độ Kiếp', 'Chân Tiên', 'Huyền Tiên', 'Kim Tiên', 'Thái Ất', 'Đại La', 'Tiên Vương', 'Tiên Đế', 'Đạo Tổ', 'Hỗn Nguyên', 'Siêu Thoát', 'Vĩnh Hằng'];
  D.T = ['sơ kỳ', 'trung kỳ', 'hậu kỳ', 'đại viên mãn'];
  D.THO = [120, 260, 520, 1100, 2400, 5000, 1e4, 24000, 5e4, 1e5, 2e5, 4e5, 8e5, 15e5, 3e6, 6e6, 12e6, 3e7, 1e8, 1e9];
  D.GIOI = r => r < 5 ? 0 : r < 9 ? 1 : 2;
  D.TENGIOI = ['Nhân Giới', 'Linh Giới', 'Tiên Giới'];
  D.H = { kim: 'Kim', moc: 'Mộc', thuy: 'Thuỷ', hoa: 'Hoả', tho: 'Thổ', loi: 'Lôi', ma: 'Ma' };
  D.HM = { kim: '#e8dcae', moc: '#7fce7c', thuy: '#6fb6ee', hoa: '#ff7a45', tho: '#d3a05c', loi: '#b69cff', ma: '#e0405e' };
  D.KHAC = { kim: 'moc', moc: 'tho', tho: 'thuy', thuy: 'hoa', hoa: 'kim', loi: 'ma' };
  D.PH = ['Phàm', 'Linh', 'Huyền', 'Địa', 'Thiên', 'Tiên', 'Hỗn Độn'];
  D.PM = ['#a9aca6', '#7fce7c', '#6fb6ee', '#c08cf5', '#ffb03a', '#ff5a48', '#ffe27a'];
  D.PHH = [.10, .18, .28, .42, .60, .85, 1.2];

  /* linh căn: ít hệ thì tinh, nhiều hệ thì loãng. Dị là hai ba hệ hoà lại thành hệ khác, không nhanh bằng Thiên nhưng đánh nhau thì dữ hơn.
     n: số hệ, tl: tỉ lệ trong trăm người có linh căn, xp: tốc độ tu luyện, he: sát thương mỗi hệ đang có */
  D.LC = {
    phe: { ten: 'Phế Linh Căn', bac: 0, n: [5, 5], tl: 9, xp: .7, he: 0, xau: 1, tom: 'Năm hệ đứt đoạn, linh khí vào rồi lại trôi ra', mo: 'Đá trắc linh chỉ ấm lên một chút, rồi thôi. Có người bật cười trước, rồi cả quảng trường cười theo. Sáng nay ba nghìn đứa trẻ tới trắc linh, bảy mươi mốt đứa có linh căn. Ngươi đứng thứ bảy mươi mốt.' },
    tap: { ten: 'Ngụy Linh Căn', bac: 1, n: [4, 5], tl: 27, xp: .85, he: 5, xau: 1, tom: 'Bốn, năm hệ lẫn lộn, hệ nào cũng loãng', mo: 'Bốn năm màu sáng lên một lượt, màu nào cũng nhợt. Người trắc linh ngáp một cái. Ba nghìn đứa trẻ, chỉ bảy mươi mốt đứa có linh căn, mà quá nửa trong số ấy là loại này.' },
    tam: { ten: 'Chân Linh Căn', bac: 2, n: [3, 3], tl: 26, xp: 1, he: 8, tom: 'Ba hệ, đủ dùng, hợp phần lớn công pháp', mo: 'Ba vệt sáng quấn lấy nhau, không mạnh, nhưng vững. Đủ để có tên trong sổ ngoại môn. Hai nghìn chín trăm đứa trẻ khác đã lên xe bò về quê.' },
    song: { ten: 'Địa Linh Căn', bac: 3, n: [2, 2], tl: 18, xp: 1.2, he: 13, tom: 'Hai hệ, tông môn nào cũng nhận', mo: 'Hai luồng sáng dựng lên, thẳng như hai thanh kiếm. Hàng ghế trưởng lão có người gật đầu. Ba nghìn đứa trẻ sáng nay, được như ngươi có bốn.' },
    dibien: { ten: 'Dị Linh Căn', bac: 4, n: [1, 1], tl: 8, xp: 1.5, he: 28, tom: 'Hai ba hệ hoà lại, biến thành hệ khác. Đánh nhau một người bằng ba', mo: 'Đá trắc linh nứt một đường. Màu ấy không có trong năm hệ.' },
    thien: { ten: 'Thiên Linh Căn', bac: 5, n: [1, 1], tl: 8.5, xp: 1.8, he: 24, tom: 'Một hệ tinh thuần, tới Kết Đan không vướng bình cảnh', mo: 'Một cột sáng, chỉ một màu, đâm thẳng lên trời. Các trưởng lão bắt đầu xắn tay áo giành người.' },
    hondon: { ten: 'Hỗn Độn Linh Căn', bac: 6, n: [5, 5], tl: 2.8, xp: 2.1, he: 22, tom: 'Đủ năm hệ, hệ nào cũng tinh', mo: 'Năm màu cùng sáng, sáng tới mức hoà làm một. Đá trắc linh hoá thành tro. Lão tổ bế quan ba trăm năm mở mắt.' },
    thaiso: { ten: 'Thái Sơ Đạo Căn', bac: 7, n: [7, 7], tl: .7, xp: 2.7, he: 32, tom: 'Có trước cả năm hệ. Trong sách cổ chỉ ghi đúng một dòng', mo: 'Mặt trời ban ngày bỗng tối. Muôn thú trong vạn dặm cùng quỳ xuống một hướng.' }
  };
  D.LCM = ['#8f948e', '#a9aca6', '#7fce7c', '#6fb6ee', '#c08cf5', '#ffb03a', '#ff5a48', '#ffe27a'];
  D.DI = { loi: ['Lôi', 'loi', 'Thổ và Thuỷ hoà lại mà thành', { bao: 6 }, 'Bạo kích +6%', '#b69cff'], bang: ['Băng', 'thuy', 'Kim và Thuỷ hoà lại mà thành', { choangx: 10 }, 'Mỗi đòn 10% làm địch cứng người', '#bfe9ff'], phong: ['Phong', 'moc', 'Mộc và Thuỷ hoà lại mà thành', { ne: 8 }, '8% né hoàn toàn một đòn', '#a8f0d0'], am: ['Ám', 'ma', 'Hoả và Thổ tắt đi mà thành', { hut: 6 }, 'Hút máu +6%', '#e0405e'] };
  D.THUAN = [['Hạ phẩm', 40], ['Trung phẩm', 70], ['Thượng phẩm', 90], ['Cực phẩm', 101]];
  D.SINH = { moc: 'hoa', hoa: 'tho', tho: 'kim', kim: 'thuy', thuy: 'moc' };
  D.TONG = {
    kiem: { ten: 'Thanh Vân Kiếm Tông', h: 'kim', bg: 'vankiem', mo: 'Một kiếm phá vạn pháp. Công kích +12%.', st: { atk: 12 }, ch: 'thanhvan' },
    dan: { ten: 'Đan Hà Cốc', h: 'moc', bg: 'tanglam', mo: 'Đan đạo đứng đầu thiên hạ. Khí huyết +15%, đan dược mạnh gấp rưỡi.', st: { hp: 15, dan: 50 }, ch: 'thanhmoc' },
    loi: { ten: 'Thiên Lôi Điện', h: 'loi', bg: 'baithi', mo: 'Tu lôi pháp, độ kiếp như ăn cơm. Bạo kích +8%, thiên lôi giảm 25%.', st: { bao: 8, loikiep: 25 }, ch: 'chuongtam' },
    ma: { ten: 'Huyết Sát Ma Tông', h: 'ma', bg: 'mo', mo: 'Đồng môn cũng giết. Hút máu +8%, thắng trận nào cũng thêm tu vi.', st: { hut: 8, chien: 1 }, ch: 'huyetthu' }
  };

  /* công pháp: uy = hệ số đánh, lk = linh lực, hc = số lượt hồi */
  const C = D.C = {
    phocong: { ten: 'Phổ công', h: null, ph: 0, uy: 1, lk: -18, hc: 0, mo: 'Đánh thường, hồi 18 linh lực.' },
    thu: { ten: 'Hộ thể', h: null, ph: 0, uy: 0, lk: -28, hc: 0, thu: 1, mo: 'Chặn 65% sát thương lượt này, hồi 28 linh lực. Dùng khi địch tụ lực.' },
    thanhvan: { ten: 'Thanh Vân Kiếm Quyết', h: 'kim', ph: 1, uy: 1.75, lk: 30, hc: 0 }, vankiem: { ten: 'Vạn Kiếm Quy Tông', h: 'kim', ph: 4, uy: .72, lan: 6, lk: 60, hc: 3 },
    nhatkiem: { ten: 'Nhất Kiếm Đoạn Sơn', h: 'kim', ph: 2, uy: 2.4, lk: 42, hc: 1, xuyen: 1 }, tamkiem: { ten: 'Vô Ngã Kiếm Tâm', h: 'kim', ph: 3, uy: 0, lk: 30, hc: 5, tang: { atk: 50, bao: 25, l: 3 } }, truytien: { ten: 'Tru Tiên Nhất Trảm', h: 'kim', ph: 5, uy: 4.6, lk: 80, hc: 4, ketlieu: 1 },
    thanhmoc: { ten: 'Thanh Mộc Trường Sinh Công', h: 'moc', ph: 1, uy: .9, lk: 32, hc: 2, hoi: 18 }, daydoc: { ten: 'Vạn Độc Đằng', h: 'moc', ph: 2, uy: .8, lk: 34, hc: 2, doc: [.55, 4] }, khophung: { ten: 'Khô Mộc Phùng Xuân', h: 'moc', ph: 3, uy: 0, lk: 45, hc: 5, hoi: 45, giai: 1 }, thegioithu: { ten: 'Kiến Mộc Thông Thiên', h: 'moc', ph: 5, uy: 2.6, lk: 70, hc: 4, hoi: 35, tang: { atk: 30, l: 3 } },
    bangtram: { ten: 'Huyền Băng Trảm', h: 'thuy', ph: 1, uy: 1.45, lk: 30, hc: 1, dong: 25 }, thuyken: { ten: 'Huyền Thuỷ Giáp', h: 'thuy', ph: 2, uy: 0, lk: 34, hc: 4, khien: 30 }, thienha: { ten: 'Thiên Hà Trút Ngược', h: 'thuy', ph: 3, uy: 2.7, lk: 50, hc: 2, giam: [25, 2] }, vanlybang: { ten: 'Vạn Lý Băng Phong', h: 'thuy', ph: 4, uy: 2.2, lk: 64, hc: 5, dong: 90 },
    hoadan: { ten: 'Liệt Diễm Chưởng', h: 'hoa', ph: 1, uy: 1.3, lk: 28, hc: 0, doc: [.25, 2] }, phanthien: { ten: 'Phần Thiên Chử Hải', h: 'hoa', ph: 3, uy: 2.5, lk: 52, hc: 2, doc: [.5, 3] }, noliencung: { ten: 'Hồng Liên Nghiệp Hoả', h: 'hoa', ph: 4, uy: 1.6, lk: 58, hc: 3, doc: [1.1, 4] }, daotam: { ten: 'Phượng Hoàng Niết Bàn', h: 'hoa', ph: 5, uy: 3, lk: 76, hc: 5, hoi: 30, doc: [.6, 3] },
    thachquyen: { ten: 'Bàn Sơn Quyền', h: 'tho', ph: 1, uy: 1.5, lk: 28, hc: 0, khien: 6 }, kimcang: { ten: 'Bất Động Minh Vương Thân', h: 'tho', ph: 3, uy: 0, lk: 40, hc: 5, khien: 38, phan: [40, 3] }, dialiet: { ten: 'Địa Liệt Thiên Băng', h: 'tho', ph: 3, uy: 2.4, lk: 50, hc: 3, choang: 45 }, thaicotran: { ten: 'Trấn Thế Thần Sơn', h: 'tho', ph: 5, uy: 3.6, lk: 78, hc: 4, choang: 70, khien: 20 },
    chuongtam: { ten: 'Chưởng Tâm Lôi', h: 'loi', ph: 1, uy: 1.55, lk: 30, hc: 0, baoth: 15 }, ngulloi: { ten: 'Ngũ Lôi Chính Pháp', h: 'loi', ph: 3, uy: .62, lan: 5, lk: 50, hc: 2, baoth: 15 }, loitoc: { ten: 'Lôi Ảnh Thuấn Bộ', h: 'loi', ph: 2, uy: .9, lk: 26, hc: 4, them: 1 }, cuutieu: { ten: 'Cửu Tiêu Thần Lôi', h: 'loi', ph: 5, uy: 4.1, lk: 80, hc: 4, choang: 60, baoth: 25 },
    huyetthu: { ten: 'Huyết Sát Thủ', h: 'ma', ph: 1, uy: 1.45, lk: 28, hc: 0, hut: 35 }, phehon: { ten: 'Phệ Hồn Đại Pháp', h: 'ma', ph: 3, uy: 2.1, lk: 48, hc: 2, hut: 60 }, huyetbao: { ten: 'Nhiên Huyết Cấm Thuật', h: 'ma', ph: 2, uy: 0, lk: 10, hc: 5, dot: 15, tang: { atk: 80, l: 3 } }, thonthien: { ten: 'Thôn Thiên Ma Công', h: 'ma', ph: 5, uy: 3.4, lk: 76, hc: 4, hut: 80, giam: [35, 3] }, vanhon: { ten: 'Vạn Hồn Phiên', h: 'ma', ph: 4, uy: .8, lan: 4, lk: 58, hc: 3, hut: 25, doc: [.5, 3] }
  };
  for (const k in C) { const c = C[k]; if (c.mo) continue; const m = []; if (c.uy) m.push('Gây ' + Math.round(c.uy * 100) + '% công kích' + (c.lan ? ' × ' + c.lan + ' đòn' : '')); if (c.hoi) m.push('hồi ' + c.hoi + '% máu'); if (c.khien) m.push('khiên ' + c.khien + '% máu'); if (c.doc) m.push('thiêu ' + Math.round(c.doc[0] * 100) + '% mỗi lượt, ' + c.doc[1] + ' lượt'); if (c.dong) m.push(c.dong + '% đóng băng'); if (c.choang) m.push(c.choang + '% choáng'); if (c.hut) m.push('hút ' + c.hut + '% thành máu'); if (c.tang) m.push((c.tang.atk ? 'công +' + c.tang.atk + '%' : '') + (c.tang.bao ? ', bạo +' + c.tang.bao + '%' : '') + ' trong ' + c.tang.l + ' lượt'); if (c.giam) m.push('địch yếu ' + c.giam[0] + '%, ' + c.giam[1] + ' lượt'); if (c.phan) m.push('phản ' + c.phan[0] + '% sát thương'); if (c.dot) m.push('đốt ' + c.dot + '% máu của mình'); if (c.xuyen) m.push('xuyên khiên'); if (c.ketlieu) m.push('địch dưới 30% máu thì gấp đôi'); if (c.them) m.push('được đánh thêm một lượt'); if (c.baoth) m.push('bạo +' + c.baoth + '%'); if (c.giai) m.push('giải hết trạng thái xấu'); c.mo = m.join(', ').replace(/^./, x => x.toUpperCase()) + '.'; }

  /* thiên phú: [tên, phẩm 0 tới 6, chỉ số, mô tả, nâng lên từ thiên phú nào]. Phẩm −1 là mệnh khuyết, được một mất một. */
  D.TP = {
    can: ['Cần Cù Bù Thông Minh', 0, { xp: 10 }, 'Tu vi nhận được +10%.'],
    khoe: ['Khoẻ Như Trâu', 0, { atk: 7, hp: 5 }, 'Công kích +7%, khí huyết +5%.'],
    daday: ['Da Dày Thịt Béo', 0, { hp: 11 }, 'Khí huyết +11%.'],
    tinhmat: ['Mắt Tinh Từ Bé', 0, { bao: 5 }, 'Bạo kích +5%.'],
    channhanh: ['Chân Nhanh Hơn Não', 0, { ne: 5 }, '5% né hoàn toàn một đòn.'],
    hoidai: ['Hơi Dài', 0, { lkh: 3 }, 'Mỗi lượt hồi thêm 3 linh lực.'],
    nhatcua: ['Hay Nhặt Được Tiền', 0, { lt: 25 }, 'Linh thạch nhận được +25%.'],
    totien: ['Tổ Tiên Phù Hộ', 0, { van: 4 }, 'Khí vận +4.'],
    uanhin: ['Ưa Nhìn', 0, { mi: 4 }, 'Mị lực +4.'],
    nemthuoc: ['Nếm Thuốc Từ Bé', 0, { dan: 20 }, 'Đan dược mạnh thêm 20%.'],
    ngotinh: ['Quá Mục Bất Vong', 1, { xp: 20 }, 'Tu vi nhận được +20%.', 'can'],
    taiphu: ['Nhà Có Mỏ', 1, { lt: 60 }, 'Linh thạch nhận được +60%.', 'nhatcua'],
    nhanduyen: ['Đào Hoa Kiếp', 1, { mi: 8 }, 'Mị lực +8. Người ta dễ mến ngươi hơn.', 'uanhin'],
    thocu: ['Rùa Già Chuyển Thế', 1, { tho: 60 }, 'Thọ nguyên +60%.'],
    songtu: ['Âm Dương Hợp Hoan', 1, { songtu: 1 }, 'Song tu với đạo lữ được gấp đôi tu vi.'],
    tru: ['Trảm Yêu Trừ Ma', 1, { yeu: 25 }, 'Sát thương lên yêu thú và ma tu +25%.'],
    khatmau: ['Khát Máu', 1, { hut: 5 }, 'Hút máu +5%.'],
    danhim: ['Da Nhím', 1, { phan: 12 }, 'Phản lại 12% sát thương phải chịu.'],
    hieuchien: ['Càng Đánh Càng Ngộ', 1, { chien: 1, atk: 5 }, 'Thắng trận nào cũng thêm tu vi. Công kích +5%.'],
    kim1: ['Kiếm Cốt', 1, { h_kim: 15 }, 'Sát thương hệ Kim +15%.'],
    moc1: ['Cây Cỏ Quen Hơi', 1, { h_moc: 15 }, 'Sát thương hệ Mộc +15%.'],
    thuy1: ['Thuỷ Linh Thể', 1, { h_thuy: 15 }, 'Sát thương hệ Thuỷ +15%.'],
    hoa1: ['Máu Nóng', 1, { h_hoa: 15 }, 'Sát thương hệ Hoả +15%.'],
    tho1: ['Chân Bám Đất', 1, { h_tho: 15 }, 'Sát thương hệ Thổ +15%.'],
    loi1: ['Sét Đánh Không Chết', 1, { h_loi: 15 }, 'Sát thương hệ Lôi +15%.'],
    ma1: ['Nửa Dòng Máu Lạ', 1, { h_ma: 15 }, 'Sát thương hệ Ma +15%.'],
    kiemtam: ['Kiếm Tâm Thông Minh', 2, { h_kim: 26 }, 'Sát thương hệ Kim +26%.', 'kim1'],
    moclinh: ['Vạn Mộc Chi Thể', 2, { h_moc: 26, hoi: 2 }, 'Hệ Mộc +26%, mỗi lượt hồi 2% máu.', 'moc1'],
    bangco: ['Băng Cơ Ngọc Cốt', 2, { h_thuy: 26, giam: 3 }, 'Hệ Thuỷ +26%, giảm 3% sát thương phải chịu.', 'thuy1'],
    hoalinh: ['Hoả Linh Thánh Thể', 2, { h_hoa: 26, bst: 10 }, 'Hệ Hoả +26%, bạo thương +10%.', 'hoa1'],
    thothe: ['Hoàng Thổ Bá Thể', 2, { h_tho: 26, hp: 8 }, 'Hệ Thổ +26%, khí huyết +8%.', 'tho1'],
    sat: ['Sát Phạt Quả Đoán', 2, { ket: 60 }, 'Địch dưới 30% máu chịu thêm 60% sát thương.'],
    tienthu: ['Tiên Hạ Thủ Vi Cường', 2, { mo: 100 }, 'Đòn đầu tiên mỗi trận gấp đôi.'],
    bacuong: ['Bá Vương Chi Lực', 2, { atk: 18 }, 'Công kích +18%.', 'khoe'],
    linhmach: ['Linh Hải Vô Lượng', 2, { lkh: 8 }, 'Mỗi lượt hồi thêm 8 linh lực.', 'hoidai'],
    nhanhnhen: ['Phong Lôi Bộ', 2, { ne: 12 }, '12% né hoàn toàn một đòn.', 'channhanh'],
    phanphe: ['Dĩ Bỉ Chi Đạo', 2, { phan: 24 }, 'Phản lại 24% sát thương phải chịu.', 'danhim'],
    baothan: ['Nhất Kích Tất Sát', 2, { bst: 45 }, 'Sát thương bạo kích +45%.'],
    nhanhtay: ['Thiên Nhãn Thông', 2, { bao: 12 }, 'Bạo kích +12%.', 'tinhmat'],
    khivan: ['Khí Vận Gia Thân', 2, { van: 9 }, 'Khí vận +9. Đồ rơi dễ lên phẩm hơn.', 'totien'],
    quyche: ['Cẩu Đạo Chân Giải', 2, { hp: 12, giam: 8 }, 'Khí huyết +12%, giảm 8% sát thương phải chịu. Sống dai mới là vương đạo.', 'daday'],
    phevat: ['Phế Vật Quật Khởi', 2, { phe: 1 }, 'Mỗi lần thua, mọi chỉ số vĩnh viễn +5%.'],
    loikiep: ['Lôi Kiếp Thối Thể', 2, { loikiep: 35 }, 'Thiên lôi khi độ kiếp yếu đi 35%.'],
    dandao: ['Đan Linh Chi Thể', 2, { dan: 60, hp: 5 }, 'Đan dược mạnh thêm 60%, khí huyết +5%.', 'nemthuoc'],
    loithe: ['Cửu Thiên Lôi Thể', 3, { h_loi: 34, bao: 5 }, 'Hệ Lôi +34%, bạo kích +5%.', 'loi1'],
    mathe: ['Thiên Sinh Ma Cốt', 3, { h_ma: 34, hut: 5 }, 'Hệ Ma +34%, hút máu +5%.', 'ma1'],
    batu: ['Bất Diệt Kim Thân', 3, { hp: 28 }, 'Khí huyết +28%.', 'quyche'],
    haucan: ['Hậu Tích Bạc Phát', 3, { dai: 8 }, 'Mỗi lượt trong trận, công kích +8%.'],
    canduong: ['Tuyệt Cảnh Phùng Sinh', 3, { cung: 70 }, 'Dưới 35% máu, công kích +70%.'],
    daocot: ['Trời Sinh Đạo Cốt', 3, { xp: 40 }, 'Tu vi nhận được +40%.', 'ngotinh'],
    thienkieu: ['Thiên Kiêu Bất Bại', 3, { atk: 14, hp: 14, bao: 6 }, 'Công, khí huyết +14%, bạo kích +6%.', 'bacuong'],
    huyetthe: ['Huyết Hải Phù Đồ', 3, { hut: 13 }, 'Hút máu +13%.', 'khatmau'],
    taithan: ['Thần Tài Gõ Cửa', 3, { lt: 120, giam_gia: 15 }, 'Linh thạch nhận được +120%, mua gì cũng rẻ hơn 15%.', 'taiphu'],
    khuynhthe: ['Khuynh Quốc Khuynh Thành', 3, { mi: 18 }, 'Mị lực +18. Đi tới đâu cũng có người bưng trà.', 'nhanduyen'],
    khienthe: ['Huyền Quy Hộ Thể', 3, { khdau: 25, giam: 5 }, 'Vào trận có sẵn khiên bằng 25% máu, giảm 5% sát thương.'],
    song: ['Mệnh Cứng Như Đá', 4, { song: 1, hp: 8 }, 'Mỗi trận một lần, chết thì sống lại với 35% máu. Khí huyết +8%.'],
    thontinh: ['Thôn Phệ Huyết Mạch', 4, { thon: 1, hut: 5 }, 'Mỗi trận thắng, công kích vĩnh viễn +0,4%. Hút máu +5%.'],
    kim3: ['Vô Thượng Kiếm Thể', 4, { h_kim: 48, bao: 8, mo: 50 }, 'Hệ Kim +48%, bạo kích +8%, đòn đầu mỗi trận +50%.', 'kiemtam'],
    moc3: ['Kiến Mộc Trường Sinh Thể', 4, { h_moc: 48, hoi: 4, tho: 60 }, 'Hệ Mộc +48%, mỗi lượt hồi 4% máu, thọ nguyên +60%.', 'moclinh'],
    thuy3: ['Thái Âm Huyền Băng Thể', 4, { h_thuy: 48, choangx: 12 }, 'Hệ Thuỷ +48%, mỗi đòn 12% làm địch cứng người.', 'bangco'],
    hoa3: ['Chí Dương Phần Thiên Thể', 4, { h_hoa: 48, thieu: 1 }, 'Hệ Hoả +48%, đòn nào cũng châm lửa thiêu địch.', 'hoalinh'],
    tho3: ['Hậu Thổ Hoàng Thể', 4, { h_tho: 48, khdau: 25 }, 'Hệ Thổ +48%, vào trận có sẵn khiên bằng 25% máu.', 'thothe'],
    loi3: ['Cửu Tiêu Lôi Đế Thể', 4, { h_loi: 50, bao: 8, loikiep: 30 }, 'Hệ Lôi +50%, bạo kích +8%, thiên lôi yếu đi 30%.', 'loithe'],
    ma3: ['Thái Cổ Ma Thần Thể', 4, { h_ma: 50, hut: 10 }, 'Hệ Ma +50%, hút máu +10%.', 'mathe'],
    nhucthan: ['Nhục Thân Thành Thánh', 4, { hp: 38, giam: 8, phan: 10 }, 'Khí huyết +38%, giảm 8% sát thương, phản lại 10%.', 'batu'],
    phaquan: ['Phá Quân Mệnh Cách', 4, { bao: 16, bst: 55 }, 'Bạo kích +16%, sát thương bạo kích +55%.', 'nhanhtay'],
    hukhong: ['Hư Không Linh Thể', 4, { ne: 18, them2: 10 }, '18% né hoàn toàn một đòn, 10% được đánh thêm một lượt.', 'nhanhnhen'],
    khihai: ['Khí Hải Không Đáy', 4, { lkh: 16, atk: 10 }, 'Mỗi lượt hồi thêm 16 linh lực, công kích +10%.', 'linhmach'],
    ngodao: ['Uống Trà Cũng Đốn Ngộ', 4, { xp: 65 }, 'Tu vi nhận được +65%.', 'daocot'],
    truongsinh: ['Trường Sinh Đạo Thể', 4, { tho: 200, hoi: 3 }, 'Thọ nguyên +200%, mỗi lượt hồi 3% máu.', 'thocu'],
    daode: ['Đại Đế Chi Tư', 5, { atk: 28, hp: 28, xp: 28 }, 'Công, khí huyết, tu vi đều +28%.', 'thienkieu'],
    trongdong: ['Trọng Đồng Khai Thiên', 5, { atk: 26, bao: 18, ne: 10 }, 'Mắt có hai con ngươi. Công +26%, bạo kích +18%, né 10%.', 'phaquan'],
    vanphap: ['Vạn Pháp Quy Thân', 5, { h_kim: 32, h_moc: 32, h_thuy: 32, h_hoa: 32, h_tho: 32, h_loi: 32, h_ma: 32, lkh: 6 }, 'Sát thương mọi hệ +32%, mỗi lượt hồi thêm 6 linh lực.'],
    thienmenh: ['Thiên Mệnh Chi Tử', 5, { van: 22, xp: 30, roi: 1 }, 'Khí vận +22, tu vi +30%, đánh thắng là có đồ rơi.', 'khivan'],
    batdiet: ['Chín Mạng', 5, { song: 2, hp: 20, cung: 50 }, 'Mỗi trận chết được hai lần. Khí huyết +20%, dưới 35% máu thì công +50%.', 'song'],
    hondon: ['Hỗn Độn Đạo Thai', 6, { atk: 40, hp: 40, xp: 40, van: 12 }, 'Công, khí huyết, tu vi +40%, khí vận +12.', 'daode'],
    khaithien: ['Khai Thiên Tích Địa', 6, { atk: 48, ket: 100, mo: 100 }, 'Công +48%, đòn đầu gấp đôi, địch dưới 30% máu chịu gấp đôi.', 'trongdong'],
    vocuc: ['Vô Cực Mệnh Bàn', 6, { van: 25, xp: 75, song: 1, loikiep: 40 }, 'Khí vận +25, tu vi +75%, sống lại một lần mỗi trận, thiên lôi yếu 40%.', 'thienmenh'],
    khacmenh: ['Thiên Sát Cô Tinh', -1, { mi: -8, atk: 24 }, 'Mị lực −8, công kích +24%. Ai thân với ngươi đều gặp xui.'],
    maom: ['Bệnh Từ Trong Trứng', -1, { hp: -20, xp: 45 }, 'Khí huyết −20%, tu vi +45%. Ho ra máu nhưng ngộ tính kinh người.'],
    xuixeo: ['Uống Nước Cũng Sặc', -1, { van: -8, bst: 60, bao: 6 }, 'Khí vận −8, bạo kích +6%, bạo thương +60%.'],
    tham: ['Thấy Tiền Sáng Mắt', -1, { lt: 90, giam: -8 }, 'Linh thạch +90%, chịu thêm 8% sát thương.'],
    doanmenh: ['Thiên Tài Đoản Mệnh', -1, { tho: -45, xp: 90 }, 'Thọ nguyên −45%, tu vi +90%. Trời cho nhiều thì lấy lại sớm.'],
    nghien: ['Nghiện Đánh Nhau', -1, { giam: -10, atk: 16, chien: 1 }, 'Chịu thêm 10% sát thương, công +16%, thắng trận nào cũng thêm tu vi.'],
    thunggao: ['Ăn Sập Tông Môn', -1, { lt: -30, hp: 30 }, 'Linh thạch −30%, khí huyết +30%.'],
    saolanh: ['Sao Chổi Giáng Thế', -1, { loikiep: -25, atk: 12, hp: 12, bao: 6 }, 'Thiên lôi mạnh thêm 25%. Công, khí huyết +12%, bạo kích +6%.']
  };
  D.TPTL = [28, 31, 23, 11.5, 5, 1.2, .3]; /* trong trăm quẻ lúc mới sinh */

  D.BTV = {
    khong: ['Không cần', 'Một thân một kiếm, tự mình giết ra một con đường.'], trungsinh: ['Đại Đế trọng sinh', 'Kiếp trước là Đại Đế, bị phản bội, trọng sinh về năm mười sáu. Tu vi gấp ba, nhớ sẵn bốn môn tuyệt học, công và máu +25%, nhìn trước được kết quả mọi lựa chọn.'],
    hethong: ['Hệ thống ràng buộc', 'Đinh! Có nhiệm vụ, có phần thưởng, và có một cái miệng rất hỗn.'], laogia: ['Lão gia gia trong nhẫn', 'Tàn hồn Tiên Đế ngủ trong nhẫn. Mỗi trận gọi lão ra tay được một lần, đánh bay nửa cây máu.'], thonphe: ['Thôn Thiên Ma Thể', 'Giết ai nuốt nấy: sức mạnh, công pháp, cả linh căn.'],
    phevat: ['Phế vật nghịch tập', 'Không bao giờ hết mệnh. Mỗi lần bị đánh ngã, mọi chỉ số vĩnh viễn +20%.'], khivan: ['Khí vận chi tử', 'Ngã xuống vực cũng nhặt được bí kíp. Mọi đồ rơi cao hơn một phẩm.'], vodich: ['Vô địch lưu', 'Vừa xuất hiện đã là Vĩnh Hằng. Bất tử, một chiêu diệt sạch. Chỉ thấy cô đơn.']
  };

  D.SL = { vk: 'Vũ khí', giap: 'Pháp bào', quan: 'Phát quan', hai: 'Chiến hài', ngoc: 'Ngọc bội', nhan: 'Nhẫn' };
  D.TENDO = { h: { kim: ['Canh Kim', 'Bạch Hổ', 'Thái Bạch', 'Liệt Dương'], moc: ['Thanh Đằng', 'Trường Sinh', 'Bích Lạc', 'Vạn Mộc'], thuy: ['Huyền Băng', 'Hàn Nguyệt', 'Minh Hà', 'Thương Lan'], hoa: ['Xích Viêm', 'Chu Tước', 'Phần Tâm', 'Hồng Liên'], tho: ['Hậu Thổ', 'Bàn Sơn', 'Huyền Hoàng', 'Trấn Nhạc'], loi: ['Tử Tiêu', 'Kinh Lôi', 'Thiên Phạt', 'Lôi Ngục'], ma: ['Phệ Huyết', 'U Minh', 'Tu La', 'Vạn Hồn'] }, sl: { vk: ['Kiếm', 'Đao', 'Thương', 'Phiến', 'Kích'], giap: ['Bào', 'Giáp', 'Y', 'Khải'], ngoc: ['Ngọc Bội', 'Châu', 'Ấn', 'Linh Phù'], nhan: ['Giới', 'Hoàn', 'Trạc'], quan: ['Quan', 'Trâm', 'Miện'], hai: ['Ngoa', 'Hài', 'Lý'] } };
  D.DONG = { atk: ['Công kích', 6, 14], hp: ['Khí huyết', 6, 14], bao: ['Bạo kích', 3, 7], bst: ['Bạo thương', 10, 26], hut: ['Hút máu', 2, 6], giam: ['Giảm sát thương', 2, 6], xp: ['Tu vi', 6, 14], lt: ['Linh thạch', 10, 30], lkh: ['Hồi linh lực', 2, 5], hehop: ['Sát thương hệ', 8, 18] };
  D.THAN = { // thần khí, phẩm Thiên trở lên, có hiệu quả riêng
    trutien: ['Tru Tiên Tàn Kiếm', 'vk', 'kim', { mo: 200 }, 'Đòn đầu tiên mỗi trận gấp ba.'], lietdiem: ['Phần Tịch Thiên Đao', 'vk', 'hoa', { thieu: 1 }, 'Đòn nào cũng châm lửa thiêu địch.'], loichuy: ['Cửu Thiên Lôi Chuỳ', 'vk', 'loi', { choangx: 18 }, 'Mỗi đòn có 18% làm địch choáng.'], phehonphien: ['Phệ Hồn Ma Phiên', 'vk', 'ma', { hut: 18 }, 'Hút máu +18%.'],
    huyenvu: ['Huyền Vũ Trọng Khải', 'giap', 'thuy', { khdau: 40 }, 'Vào trận có sẵn khiên bằng 40% máu.'], battu: ['Bất Tử Phượng Y', 'giap', 'hoa', { song: 1 }, 'Mỗi trận một lần, chết thì sống lại với 35% máu.'], phandien: ['Kính Diện Bảo Y', 'giap', 'tho', { phan: 35 }, 'Phản lại 35% sát thương.'],
    dinhhai: ['Định Hải Thần Châu', 'ngoc', 'thuy', { lkh: 14 }, 'Mỗi lượt hồi thêm 14 linh lực.'], thienmenh: ['Thiên Mệnh Ngọc Tỷ', 'ngoc', 'kim', { atk: 15, hp: 15, van: 6 }, 'Công, máu +15%, khí vận +6.'], hoangtuyen: ['Hoàng Tuyền Dẫn', 'ngoc', 'ma', { ket: 90 }, 'Địch dưới 30% máu chịu thêm 90% sát thương.'],
    thienco: ['Thiên Cơ Quan', 'quan', 'loi', { xp: 35, lkh: 5 }, 'Tu vi +35%, mỗi lượt hồi thêm 5 linh lực.'], nghichlan: ['Nghịch Lân Miện', 'quan', 'thuy', { cung: 90 }, 'Dưới 35% máu, công kích +90%.'], maquan: ['Vạn Ma Triều Tông Quan', 'quan', 'ma', { dai: 10 }, 'Mỗi lượt trong trận, công kích +10%.'],
    dapvan: ['Đạp Vân Ngoa', 'hai', 'moc', { ne: 18 }, '18% né hoàn toàn một đòn.'], suctdia: ['Súc Địa Thành Thốn', 'hai', 'tho', { ne: 8, them2: 12 }, '8% né, 12% được đánh thêm một lượt.'], honglienhai: ['Bộ Bộ Hồng Liên', 'hai', 'hoa', { thieu: 1, ne: 8 }, 'Đòn nào cũng châm lửa, 8% né.'], thienkiem: ['Vô Danh Kiếm Phôi', 'vk', 'kim', { atk: 20, bao: 10 }, 'Công +20%, bạo kích +10%. Kiếm chưa có tên, chờ chủ đặt.'],
    canKhon: ['Càn Khôn Giới', 'nhan', 'tho', { roi: 1 }, 'Lịch luyện luôn rơi thêm một món.'], thoiquang: ['Thời Quang Hoàn', 'nhan', 'loi', { them2: 22 }, '22% được đánh thêm một lượt.'], damvu: ['Vạn Mộc Tâm Hoàn', 'nhan', 'moc', { hoi: 6 }, 'Mỗi lượt hồi 6% máu.']
  };
  D.DAN = { hoixuan: ['Hồi Xuân Đan', 'Trong trận hồi 45% máu.', 60, 1], tukhi: ['Tụ Khí Đan', 'Nuốt vào thêm 45 tu vi.', 70, 1], phacanh: ['Độ Kiếp Đan', 'Tự dùng khi độ kiếp, thiên lôi yếu đi 30%.', 140, 2], bothien: ['Bổ Thiên Đan', 'Hồi một mệnh hồn.', 320, 3], taytuy: ['Tẩy Tuỷ Đan', 'Linh căn lên một bậc.', 700, 4] };

  /* nơi lịch luyện: mỗi giới năm chỗ, chỗ sau khó hơn chỗ trước */
  D.NOI = [
    [{ id: 'hacphong', ten: 'Hắc Phong Lâm', bg: 'tanglam', kho: -1, h: ['moc', 'tho'], mo: 'Rừng già sát chân núi, yêu lang kết đàn.', q: ['lang', 'xa', 'cay'], b: ['Hắc Phong Lang Vương', 'lang'], dac: 'Nhiều linh thạch' }, { id: 'vancot', ten: 'Vạn Cốt Bí Cảnh', bg: 'bequan', kho: 0, h: ['tho', 'ma'], mo: 'Chiến trường thượng cổ, xương trắng chất thành núi.', q: ['cot', 'nhen', 'matu'], b: ['Bạch Cốt Tôn Giả', 'cot'], dac: 'Nhiều pháp bảo' }, { id: 'loitri', ten: 'Lôi Trì Tuyệt Địa', bg: 'baithi', kho: 1, h: ['loi', 'hoa'], mo: 'Sấm đánh quanh năm. Vào mười người, ra một người.', q: ['giao', 'ho', 'linh'], b: ['Tử Lôi Giao Long', 'giao'], dac: 'Nhiều công pháp' }, { id: 'huyetnhat', ten: 'Huyết Nhật Ma Quật', bg: 'mo', kho: 2, h: ['ma'], mo: 'Hang ổ ma tu, gió thổi ra cũng tanh mùi máu.', q: ['matu', 'quy', 'cot'], b: ['Huyết Ma Phân Thân', 'quy'], dac: 'Dễ ra Thiên phẩm' }],
    [{ id: 'khoang', ten: 'Linh Khoáng Hắc Uyên', bg: 'bequan', kho: -1, h: ['tho', 'kim'], mo: 'Mỏ linh thạch của yêu tộc, dưới đáy còn sót lại vài mạch tiên khoáng.', q: ['nhen', 'cot', 'xa'], b: ['Thôn Kim Cổ Trùng', 'nhen'], dac: 'Nhiều linh thạch' }, { id: 'yeuthanh', ten: 'Vạn Yêu Cổ Thành', bg: 'tamphu', kho: 0, h: ['moc', 'hoa'], mo: 'Thành của yêu tộc. Nhân tộc bước vào là hàng hoá.', q: ['ho', 'lang', 'diep'], b: ['Cửu Vĩ Yêu Cơ', 'hoyeu'], dac: 'Nhiều pháp bảo' }, { id: 'hukhong', ten: 'Hư Không Loạn Lưu', bg: 'vothanh', kho: 1, h: ['thuy', 'loi'], mo: 'Mảnh vỡ của thế giới khác trôi lềnh bềnh trong bóng tối.', q: ['giao', 'linh', 'quy'], b: ['Hư Không Côn Bằng', 'giao'], dac: 'Nhiều công pháp' }, { id: 'tuoingai', ten: 'Cổ Đế Lăng', bg: 'nhacu', kho: 2, h: ['kim', 'ma'], mo: 'Mộ của một vị Cổ Đế. Trộm mộ cũng là một loại tu hành.', q: ['cot', 'linh', 'matu'], b: ['Đế Lăng Kiếm Nô', 'linh'], dac: 'Dễ ra Tiên phẩm' }],
    [{ id: 'dieutri', ten: 'Dao Trì Phế Viên', bg: 'tanglam', kho: -1, h: ['moc', 'thuy'], mo: 'Vườn thuốc của Tiên Đình, bỏ hoang từ kỷ nguyên trước.', q: ['cay', 'diep', 'xa'], b: ['Vạn Niên Dược Vương', 'cay'], dac: 'Nhiều đan dược' }, { id: 'tinhkhong', ten: 'Tinh Không Cổ Lộ', bg: 'vothanh', kho: 0, h: ['loi', 'kim'], mo: 'Con đường đế tranh, mỗi vì sao là một bộ hài cốt.', q: ['linh', 'giao', 'ho'], b: ['Thủ Lộ Tinh Linh', 'linh'], dac: 'Nhiều pháp bảo' }, { id: 'taitran', ten: 'Thần Ma Táng Địa', bg: 'mo', kho: 1, h: ['ma', 'hoa'], mo: 'Thần và ma chôn chung một chỗ, tới nay vẫn còn đánh nhau.', q: ['quy', 'cot', 'matu'], b: ['Táng Địa Thần Thi', 'cot'], dac: 'Nhiều công pháp' }, { id: 'thienngoai', ten: 'Thiên Khuyết Phế Tích', bg: 'muagat', kho: 2, h: ['loi', 'ma', 'kim'], mo: 'Chỗ thủng trên trời. Từ đó nhìn ra ngoài, có thứ đang nhìn lại.', q: ['linh', 'quy', 'giao'], b: ['Thiên Ngoại Tà Ma', 'quy'], dac: 'Dễ ra Hỗn Độn phẩm' }]
  ];
  D.QUAI = { hoyeu: ['Hồ Yêu', 'hoyeu'], lang: ['Yêu Lang', 'q_lang'], xa: ['Độc Giác Mãng', 'q_xa'], cay: ['Thụ Yêu', 'q_cay'], cot: ['Khô Lâu Binh', 'q_cot'], nhen: ['Huyết Nhện', 'q_nhen'], matu: ['Tà Tu', 'coma'], giao: ['Lôi Giao', 'q_giao'], ho: ['Bạch Ngạch Hổ', 'q_ho'], linh: ['Kiếm Linh', 'satthu'], quy: ['La Sát Quỷ', 'q_quy'], diep: ['Xà Nữ', 'xanu'] };
  D.TIENTO = ['Ấu niên', 'Cuồng bạo', 'Biến dị', 'Khát máu', 'Trăm năm', 'Ngàn năm', 'Độc nhãn', 'Hoá hình'];

  D.HO = ['Lý', 'Trần', 'Lâm', 'Tiêu', 'Diệp', 'Sở', 'Tần', 'Mạc', 'Hàn', 'Cổ', 'Vân', 'Tô', 'Lục', 'Thẩm', 'Độc Cô', 'Âu Dương', 'Mộ Dung', 'Nam Cung', 'Thượng Quan'];
  D.TENM = ['Vô Trần', 'Trường Không', 'Huyền Phong', 'Kinh Vân', 'Phàm', 'Bắc Thần', 'Thiên Hành', 'Cuồng Sinh', 'Mặc', 'Tử Dạ', 'Nhất Đao', 'Thanh Huyền', 'Vấn Thiên', 'Lăng Tiêu', 'Tinh Hà', 'Hạo Nhiên'];
  D.TENF = ['Thanh Tuyết', 'Nguyệt Dao', 'Khuynh Thành', 'Linh Nhi', 'Mộng Ly', 'Băng Vân', 'Tử Yên', 'Vãn Tình', 'Hồng Y', 'Như Sương', 'Dao Quang', 'Thiển Thiển', 'Ngưng Hương', 'Phi Yến', 'Tịch Nhan'];
  D.HIEU = ['Đoạn Tình Kiếm', 'Huyết Thủ', 'Tiểu Bá Vương', 'Ngọc Diện Tu La', 'Cuồng Đao', 'Bất Bại Thiếu Chủ', 'Thiên Cơ Tử', 'Độc Nương Tử', 'Lãnh Diện Phán Quan', 'Vạn Kiếm Đồng Tử', 'Thần Quyền', 'Vô Ảnh', 'Hoả Vân Tôn Giả', 'Tuyết Nữ', 'Thiết Bố Sam', 'Quỷ Kiến Sầu'];

  D.LH = { // điểm luân hồi mua cho kiếp sau
    cong: ['Chiến ý bất diệt', 'Công kích +6% mỗi bậc', 10], mau: ['Kim thân tàn dư', 'Khí huyết +6% mỗi bậc', 10], ngo: ['Túc tuệ', 'Tu vi +8% mỗi bậc', 10], van: ['Nhân quả thiện', 'Khí vận +3 mỗi bậc', 8], tien: ['Di sản kiếp trước', 'Vào đời có thêm 200 linh thạch mỗi bậc', 5], menh: ['Mệnh hồn cường đại', 'Thêm một mệnh hồn mỗi bậc', 3], tp: ['Linh hồn ghi nhớ', 'Lúc sinh ra chọn thêm một thiên phú mỗi bậc', 2], bao: ['Bảo vật tuỳ thân', 'Vào đời mang theo một pháp bảo Huyền, Địa, Thiên', 3]
  };
  D.KHO = { de: ['Dễ thở', .72], thuong: ['Tiêu chuẩn', .8], kho: ['Nghịch thiên', 1.12] };
  D.BC = { co: ['Cổ giới', 'Tông môn, bí cảnh, phi kiếm. Thế giới tu tiên như trong truyện.'], hd: ['Đô thị hiện đại', 'Sài Gòn, linh khí khôi phục. Đại học Tu Tiên, linh thạch chuyển khoản, phi kiếm phải đội mũ bảo hiểm.'] };
  D.THANTHE = { nong: ['Con nhà nông', { hp: 8 }, 'Khí huyết +8%. Từ bé đã vác được trâu.'], quan: ['Con cháu quan lại', { lt: 25 }, 'Linh thạch +25%, vào đời có sẵn tiền.', 300], mocoi: ['Cô nhi', { atk: 8 }, 'Công kích +8%. Giành ăn với chó hoang mà lớn.'], duoc: ['Con thầy thuốc', { dan: 30 }, 'Đan dược mạnh thêm 30%.'], yeu: ['Bán yêu', { hut: 4, mi: -3 }, 'Hút máu +4%, mị lực −3. Tai hơi nhọn.'], giatoc: ['Gia tộc sa sút', { xp: 8 }, 'Tu vi +8%. Trong nhà còn một cuốn sách không ai đọc được.'] };
  D.TONGHD = { kiem: 'Học viện Kiếm Đạo Sài Gòn', dan: 'Đại học Y Đan', loi: 'Tập đoàn Thiên Lôi', ma: 'Hội Huyết Sát' };
  D.NL = { sat: ['Huyền Thiết', 'khoáng'], ngoc: ['Linh Ngọc', 'khoáng'], tinh: ['Tinh Kim', 'khoáng'], thao: ['Linh Thảo', 'dược'], lien: ['Tuyết Liên', 'dược'], sam: ['Huyết Sâm', 'dược'], dan: ['Yêu Đan', 'yêu'], cot: ['Yêu Cốt', 'yêu'], hon: ['Tàn Hồn', 'yêu'] };
  D.CTDAN = { hoixuan: [{ thao: 2, sam: 1 }, 80], tukhi: [{ thao: 2, dan: 1 }, 75], phacanh: [{ lien: 2, dan: 2, hon: 1 }, 55], bothien: [{ lien: 3, sam: 3, hon: 2 }, 40], taytuy: [{ lien: 4, sam: 4, dan: 4, hon: 3 }, 28] };
  D.CTKHI = { vk: { sat: 3, tinh: 2 }, giap: { cot: 3, sat: 2 }, quan: { ngoc: 2, hon: 2 }, hai: { cot: 2, dan: 2 }, ngoc: { ngoc: 3, tinh: 1 }, nhan: { tinh: 2, hon: 2 } };
  D.PHU = { loi: ['Lôi Phù', 'Nện 250% công kích, bỏ qua khiên.', 90], don: ['Độn Phù', 'Chạy chắc chắn thành công.', 60], kim: ['Kim Cang Phù', 'Khiên 40% máu.', 80] };
  D.THU = { ho: ['Bạch Hổ con', 'q_ho', { atk: 6 }, 'kim'], lang: ['Tiểu Hắc Lang', 'q_lang', { bao: 4 }, 'ma'], giao: ['Tiểu Giao', 'q_giao', { h_loi: 10, hp: 4 }, 'loi'], xa: ['Thanh Xà', 'q_xa', { hut: 3 }, 'moc'] };
  D.HOA = { tinhlien: ['Thanh Liên Tâm Hoả', { h_hoa: 20, dan: 20 }], uminh: ['U Minh Quỷ Hoả', { h_ma: 20, hut: 4 }], tamvi: ['Tam Vị Chân Hoả', { h_hoa: 15, atk: 10 }], nhuocthuy: ['Tam Thiên Nhược Thuỷ', { h_thuy: 20, giam: 5 }], loitri: ['Cửu Tiêu Lôi Dịch', { h_loi: 20, bao: 5 }], hauthosa: ['Hậu Thổ Thần Sa', { h_tho: 20, hp: 10 }], thaibach: ['Thái Bạch Tinh Kim Khí', { h_kim: 20, bst: 20 }], kienmoc: ['Kiến Mộc Linh Chủng', { h_moc: 20, hoi: 3 }] };
  D.Y = { kiemy: ['Kiếm Ý', { atk: 5 }], sinhtu: ['Sinh Tử Ý Cảnh', { hp: 5 }], sat: ['Sát Lục Ý Cảnh', { bst: 14 }], luanhoi: ['Luân Hồi Ý Cảnh', { xp: 8, hoi: .5 }] };
  D.DD = { kiemdao: ['Kiếm Đạo', { atk: 25, bao: 10 }, 'Công +25%, bạo kích +10%.'], thedao: ['Thể Đạo', { hp: 40, giam: 8 }, 'Khí huyết +40%, giảm 8% sát thương.'], thoidao: ['Thời Đạo', { them2: 18, xp: 20 }, '18% đánh thêm một lượt, tu vi +20%.'], tinhdao: ['Tình Đạo', { mi: 15, atk: 12, hp: 12 }, 'Mị lực +15, công và máu +12%. Mỗi đạo lữ cho thêm 5% công.'], madao: ['Ma Đạo', { hut: 12, atk: 20 }, 'Hút máu +12%, công +20%. Chính đạo căm ghét.'], vandao: ['Vạn Đạo Quy Nhất', { atk: 14, hp: 14, bao: 5, xp: 10 }, 'Cái gì cũng thêm một chút.'] };
  D.CTR = { dien: ['Tụ Linh Trận', 'Tu vi bế quan +10% mỗi cấp'], duoc: ['Linh Dược Viên', 'Mỗi lượt có thêm dược liệu'], khi: ['Luyện Khí Các', 'Tỉ lệ rèn và luyện đan +5% mỗi cấp'], kinh: ['Tàng Kinh Các', 'Công kích +3% mỗi cấp'], vo: ['Diễn Võ Trường', 'Khí huyết +3% mỗi cấp, đệ tử mạnh hơn'], kho: ['Linh Khoáng', 'Mỗi lượt có thêm linh thạch'] };
  D.TT = { thang10: ['Tay đã dính máu', 'Thắng 10 trận'], thang100: ['Bách chiến', 'Thắng 100 trận'], bang1: ['Đệ nhất thiên kiêu', 'Đứng đầu một bảng'], thien: ['Có số hưởng', 'Nhặt được thần khí'], nghich: ['Nghịch thiên', 'Đột phá phẩm Nghịch Thiên'], hoathan: ['Rời khỏi chuồng', 'Tới Luyện Hư'], tien: ['Thành tiên', 'Tới Chân Tiên'], cuoi: ['Vĩnh Hằng', 'Đi hết cốt truyện'], daolu3: ['Đào hoa ngập lối', 'Có ba đạo lữ'], tong: ['Khai sơn lập phái', 'Lập tông môn'], vodo: ['Vỡ rồi', 'Đập vỡ một pháp bảo từ Địa phẩm'], phe: ['Phế vật mà mạnh', 'Phế Linh Căn tới Hoá Thần'], thap50: ['Tầng năm mươi', 'Leo tháp tới tầng 50'], ma: ['Ma đầu', 'Ác danh 100'] };
})(typeof window !== 'undefined' ? window : globalThis);
if (typeof module !== 'undefined') module.exports = globalThis.TKD;
