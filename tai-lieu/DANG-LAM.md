# Chia việc tối 27/12/2026 (đọc trước khi sửa)

- **Bên này (Claude trong chat) đang giữ:** engine.js, nhanqua.js, nhapmon.js, nhip.js, chuyendai.js, vui18.js, vui19.js, vanlinh.js, truyen.js, quyen.js, machchinh.js, machui.js, ui.js, style.css, index.html, bantay.js, luanhoi.js, kichban.js.
- **Bên Duet giữ phần nhân vật nữ:** mặc theo tính cách, đổi trang phục, sửa mắt lạc. Các file nên đụng: khomat.js, mat.js, nhan.js, bieutuong.js, images.js, img/. Nếu cần sửa ui.js hoặc style.css thì chỉ thêm, ghi rõ ở cuối file này.
- Trước khi cập nhật artifact: lấy phiên bản đang chạy, đọc lại file nào có thể đã bị bên kia sửa, chỉ gửi đúng file mình đổi.
- Giới hạn hình: nhân vật nữ là người trưởng thành, quyến rũ kiểu thời trang (hở vai, xẻ tà, vũ y), không hở hết. Đường Linh Nhi luôn mặc kín và không bao giờ là đạo lữ.

## Mạch đời (đã có trong game)

- quyen.js: 20 quyển, mỗi quyển một câu hỏi, một vật phải có, một kẻ giữ, một lớp sự thật; HQ là các chuyện "Vì năm ... ngươi ...".
- machchinh.js: L.md = { r, b, noi, tin, cb, vat, xong, ke, hq }. b: mo, nm, cd, giua, trum, xong. TKMD.viec() là việc tiếp theo, TKMD.chuanBi() là sáu thứ chuẩn bị.
- machui.js: tấm bìa (cảnh k "quyen"), bảng moTo|mach, khung trên cùng.

## Bàn tay vàng, chơi lại nhiều kiếp (đã có trong game)

- bantay.js: 12 kịch bản, mỗi cái { ten, goi, truc, luat, mo, hoi, cuoi, ket }. Ba kết cục mỗi cái, mở theo điểm trục L.kb.v.
- luanhoi.js: LAO (lão quét sân nhớ), BIEN (26 dị biến) và CAM (dị biến nào không hợp kẻ địch nào), VM (19 số phận đổi được), RE (5 ngả rẽ), THAT (kết thật, cần 12 số phận), CHET (7 kiểu chết), HAU (lời đoạn), KHAC (khắc lời), DS (di sản kiếp trước).
- kichban.js: máy chạy. S.W.lh2 = { lan, da, ket, xem, vm, ... } giữ qua các kiếp. L.kb là bàn tay vàng của kiếp này, mỗi kiếp đúng một cái. Cheat gọi G.kbGod(id). Trúng từ Tiên Tôn trở lên thì các hồi kể liền nhau (G.kbNgay).
- machchinh.js: G.mdRen (dầm mưa sét) khi thân thể chưa chịu nổi thiên kiếp; khung vàng chỉ đúng thứ còn thiếu.
- vui20.js của Duet: chat đã thêm một điều kiện để người kết nghĩa và sư phụ không rơi vào cảnh tán tỉnh. Giữ điều kiện ấy khi sửa tiếp.
- Tên lớp CSS mới: mdkb, mdk3, ds2, kc, tuchon, luat, thk, kn, moi.

# Ghi chú chung cho các phiên cùng sửa game

Cập nhật chiều 27/12/2026.

Thứ tự nạp: ... vui18, vui19, vui20, nhapmon, chuyendai, (tính năng mới đặt ở đây), nhip, cuc, daitran, luatgioi, ..., nhanmach, tiengtam, linhcan, ..., am, ui.

File mới trong ngày:
- nhanmach.js: bảng Nhân mạch chia ô (đạo lữ, nhà, sư phụ, kết nghĩa, đồ đệ, bằng hữu, người quen, kẻ thù).
- linhcan.js: màn đặt tay lên đá trắc linh, 8 bậc linh căn, thiên phú 7 phẩm.
- nhapmon.js: năm đầu (L.nm). Vào tông có 8 bước, tán tu có 5 bước.
- chuyendai.js: chuyện dài theo đại cảnh giới (L.cd, L.cdX, L.cdK). Thêm chuyện mới: thêm một mục vào H.A, mỗi hồi có t (tên), o (loại nơi), x (lời kể), l (các lựa chọn).
- tiengtam.js: bảng Tiếng tăm. G.ghi giờ lưu [tuổi, chữ, năm, cảnh giới].

Tên lớp CSS đã dùng, đừng đặt trùng: ta, co, tran, nha, yeu, cot, cotq, tron, tins, tsu, ttd, trc, stoi.

## Duet, tối 27/12 (bản gom để test)

- Hai luồng Duet (cơ chế, vẽ mặt) đang dừng. Không còn ai bên Duet sửa code cho tới khi anh bảo.
- gioi.js: W.qh(p) trả 0 khi p rỗng. Trước đó bản đồ vỡ (veMocs) khi một người đang đi đường trên bản đồ đã chết, màn đứng nguyên ở lựa chọn cũ.
- vui17 giữ: giam 5.3, ngo 6, uy 0.105 (bù linh căn mới, đo bằng bộ module cũ ~3%). Chưa đo lại với bàn tay vàng và mạch đời.
- Từ 27/12 anh chốt: cân bằng độ khó (tỉ lệ lên đỉnh, vui17, linh căn, bàn tay vàng) do bên này (Claude trong chat) lo. Duet không chỉnh số độ khó nữa; vui17 cũng thuộc bên này từ giờ.

## Chat, đêm 27/12 (phá game, cân lại độ khó, kẻ gây sự)

- File mới duongdi.js (nạp sau kichban.js): luật kẻ gây sự (W.choSan, W.conDuoi, W.choChan, tối đa một kẻ đuổi, có lý do, có hạn 8 tháng) và người qua lại trên bản đồ (lớp qdl, qdi, qnoi, dung). Hai mục mới trong menu: S.opt.gay (khong, it, vua), S.opt.nguoi (tat, it, dong).
- nhip.js: giữa hai chuyện tự tới phải có 2 tới 3 việc do người chơi làm; chuyện lặp quá dày thì bỏ. Cảnh bắt buộc phải giữ thì đặt c.giu = 1.
- daoan.js: G.thuTran(o, n) chạy trước n trận trên bản sao, không động vào người chơi. G.coThang(o) là cơ hội thắng thật, đo riêng từng bộ chiêu (L.doR). G.duBao dùng số ấy, nên chữ "Ngang sức" giờ là khoảng 50 tới 78%. Địch mạnh theo hệ số ấn, trùm có Đạo vận hộ thân, không bị choáng liên tiếp, đánh quá 8 lượt thì nổi cuồng.
- machchinh.js: trùm cuối quyển tự cân (L.md.can) theo số thứ chuẩn bị 0 tới 6, số lần đã thua và độ khó. Thua trùm lần đầu ở bốn đại cảnh giới đầu không mất mệnh hồn (G.thuaTrum). Quyển 1 là tỉ thí.
- vui17.js: bình cảnh thấp nhất 30%, ngộ 9, tẩu hoả chỉ dễ xảy ra khi đang bị thương hoặc đan độc cao.
- Đo bằng người chơi máy không bơm gì (28 đời): thua khoảng 1 trong 5 trận, hơn nửa số đời lên tới đỉnh, số còn lại dừng giữa đường.

## Chat, khuya 27/12: khó hơn, bản đồ lớn, vật để chạm, kiếp nạn, con cái

- Thứ tự nạp thêm sau duongdi: thegioi, vatdata, vathinh (chỉ trình duyệt), vatthe, kiepnan, rồi mới machui, ui.
- thegioi.js: mọi giới rộng 2200 × 3000 (t.ox, t.oy là chỗ đặt vùng giữa cũ). Bản lưu cũ tự nới khi nạp. W.vung(t, x, y): -1 là giữa, 0 tới 7 là tám vùng ngoài. ui.js vẽ nền theo ô (oNen, veTiep, veO).
- vatdata.js + vatthe.js: 39 loại vật sinh theo ô 64, trạng thái ở t.vt; động từ chung theo chất liệu (THE). Biến toàn cục là TKVX (TKVT đã là của vantuong.js). Tám kỳ quan KQ. Người qua đường chạm được (TKVX.moNguoi).
- vathinh.js: hình từ game-icons.net, giấy phép CC BY 3.0, giữ dòng ghi nguồn.
- kiepnan.js: TKKN.N là 11 kiếp nạn, mỗi cái { dk, mo, diem, lua, xu, no, noXu, thang, thua }. Trạng thái ở L.nan = { cho, dang, xong, n }, mỗi lúc một chuyện, chừng 13 tới 24 lượt mới có chuyện sau. l.canhBao làm điềm báo nói thẳng hơn.
- Con cái: G.lcTruyen (cha lẫn mẹ cộng cảnh giới), TKKN.tiLeCon (càng cao càng khó). Con bị giết thì kẻ giết là một NPC thật, p.giet = tên con; giết được hắn thì có cảnh ở mộ.
- Cướp và kẻ đuổi gần như không rơi đồ nữa.
- Tên lớp CSS mới: dato, vtg, vat0, vat1, loin.

## Chat, 23:50 27/12: dòng kiếp

- nghich.js (sau bantay): kịch bản "Trọng sinh về kiếp trước" (id nghichdong, an: 1 nên không rút ngẫu nhiên), các hồi dựng từ L.nd.su.
- dongkiep.js (sau kiepnan): TKDK. Chết thì thế giới cất vào S.W.dk.tg (co, hd, g1, g2), kiếp sau W.taoGioi dựng lại chính thế giới ấy và cho trôi thêm năm. p.kc là dây nối kiếp trước, L.dk là cách sang kiếp, L.tue là túc tuệ 0 tới 100. Nơi có n.mk là mộ hoặc miếu của một kiếp cũ.
- Nút Sang kiếp sau gọi TKDK.quaCau: uống cạn, nhấp, đổ, đi ngược cầu.
- Tên lớp CSS mới: dkcho, dkd, dkt, dkb, dkk.

## Chat, 28/12: tán tu và tông môn

- langdata.js (lời kể) và langkhach.js (máy, biến toàn cục TKLKH), nạp sau dongkiep.js.
  - LK: 10 tán tu có chuyện dài ba hồi. DUONG: 12 chuyện ngắn dọc đường. TONG: 14 cảnh trong tông. NHA: 6 cảnh khi có từ hai người ở cùng.
  - Trạng thái ở L.lk = { p: { id: { h, den, het } }, nha: [id], ... }. Người đang mang chuyện có p.lk, tán tu thả thêm có p.tt, người ở cùng có p.cung và p.di = 1.
  - Hồi cuối có bốn lối: mời về ở cùng, nói lòng mình (thành đạo lữ, qua W.f.luNg), kết nghĩa, tiễn đi.
- vui14.js: tông của mình 16 đệ tử, tông đã tới 8, Hợp Hoan 10, tông chưa tới 5. Xuất thêm TKV14.
- Bản đồ: tối đa 7 tán tu có mặt thật đi lại (lớp qdi qco, có viền vàng là qchuyen). Chạm vào là gặp đúng người ấy.
- Hình mới của Duet: chỉ cần thêm ảnh có khoá lf, lm, pf, pm, cpf, cpm, hhf, hhm kèm số vào images.js và ghi nhãn trong nhan.js. Người mới sinh tự lấy mặt qua TKKM.chon, không phải sửa gì ở langkhach.js.
- Tên lớp CSS mới: qco, qchuyen, nmcung. Đừng dùng lớp co cho việc khác: nó đã có clip-path.

## Chat, 28/12: làm nhẹ. ĐỌC TRƯỚC KHI SỬA CODE

- index.html giờ chỉ nạp 8 file: goi1.js, images.js, nhan.js, khomat.js, moc.js, mat.js, bieutuong.js, goi2.js. Hai file goi là mã nguồn đã gộp và nén.
- Sửa file hình (images, nhan, khomat, moc, mat, bieutuong, img/) thì có hiệu lực ngay, không phải làm gì thêm.
- Sửa bất kỳ file .js nào khác thì phải chạy lại luu/goi.mjs.txt (bỏ đuôi .txt, cần esbuild) rồi cập nhật cả goi1.js, goi2.js. Không chạy lại thì sửa không có tác dụng.
- Bản đồ đứng yên trước đây chiếm khoảng nửa sức máy, giờ khoảng 4%: bụi chỉ bay ở màn truyện (15 hình mỗi giây), bỏ quầng sáng nhấp nháy ở dấu hỏi và nút chính, người đi đường còn 15, mỗi người một lớp thay vì ba. Mở bảng thì bản đồ dừng (lớp nghi trên #ban).
- Đừng thêm animation chạy vô hạn bằng box-shadow, filter, color hay margin: mỗi cái bắt máy vẽ lại 60 lần mỗi giây. Dùng transform và opacity thôi.
- gon.js (nạp ngay trước ui.js): lược nút trùng ở bảng người, gom chuyện tộc khác vào ui:toc, Thêm còn 9 mục, trang kiepkiep gom dòng kiếp, kết cục, luân hồi, sưu tập. Phong Vân Bảng, Tiếng tăm, Vạn Giới Chí chuyển vào Thế cục.
- Sửa lỗi: hai @keyframes cùng tên tho, cái sau đè cái trước nên nhân vật phồng ra 5% khi thở. Cái ở bàn tay trắc linh đổi tên thành thotay.

## Duet (vẽ mặt), tối 27/12: mặt riêng cho con cháu

- Kho mặt con cháu: khoá `c` + giới + số + tuổi, ví dụ `cf1a`, `cf1b`, `cf1c`, `cm2a`. Đuôi `a` là bé (dưới 12), `b` là thiếu niên (12 tới 17), `c` là từ 18 trở đi. Mỗi số là một người, ba ảnh vẽ cùng hạt giống nên nhìn ra cùng một người. Đồ luôn kín cổ. Nhãn ở nhan.js (trang phục `kin`).
- KM.chon và vui20 chỉ lấy khoá l, p, hh, cp nên NPC không bao giờ bốc trúng mặt con cháu.
- khomat.js: `TKKM.matCon(c, L, mcKey)` trả khoá ảnh đúng tuổi hiện tại của đứa con (null nếu kho chưa có). `TKKM.conMat(L, mcKey)` trả bảng id con → mặt. Mặt tính lại từ L.con theo thứ tự sinh, không ghi gì vào save, nên save cũ tự đổi sang mặt riêng và lớn lên chỉ đổi tuổi của cùng một mặt. Chọn mặt khớp tóc, dáng mặt, mắt của cha lẫn mẹ (con đời đầu: mặt người chơi và G.nv(c.me).anh; cháu: mặt của con là cha/mẹ nó). Anh chị em cùng đời không trùng khi kho còn; hết kho thì trùng với đứa sinh cách xa nhất; khác đời trùng thì như người nhà giống nhau. Không bao giờ rơi về kho NPC.
- Hiện đã nối sẵn: từ 9 tuổi, ui.js matCon gọi TKKM.chon với h = id con, khomat chặn lại và trả mặt con cháu (không nắn bằng bien()). Dưới 9 tuổi ui.js vẫn dùng tre_be.
- Kho hiện có 6 trai (m1 tới m6) và 6 gái (f1 tới f6), tổng 36 ảnh. Thêm người mới chỉ cần thêm khoá c..a/b/c vào images.js và nhan.js, khomat tự nhận.
- **Việc cho bên giữ ui.js (một chỗ):** trong `matCon(c)`, bỏ điều kiện `(c.tuoi||0) >= 9` trước lời gọi `TKKM.chon(...)` để bé dưới 9 tuổi cũng lấy mặt riêng thay cho tre_be. Sửa xong nhớ chạy lại luu/goi.mjs.txt để cập nhật goi2.js.

## Duet (vẽ mặt), 28/12: tán tu và người tông môn, lứa 1

- Thêm 16 mặt người lớn, dùng đúng họ khoá cũ nên NPC mới sinh tự bốc qua TKKM.chon, không cần sửa gì: nữ `lf304`–`lf307`, `cpf10`–`cpf12`, `hhf14`; nam `lm136`–`lm140`, `cpm18`–`cpm20`.
- Nhãn ở nhan.js giữ 8 ô cũ [giới, bậc, tóc, mặt, mắt, phe, trang phục, nhan sắc] và thêm 2 ô cuối: tính (lanh, vui, quyenru, diudang, nghiem, tinhnghich, thanhcao, bian, hunghang, tanac) và nhóm (`tantu` hoặc `tongmon:kiem|dan|phap|hophoan|ma`). Code cũ đọc theo vị trí nên không bị ảnh hưởng; muốn ghép sự kiện theo tính hay nhóm thì đọc `TKF[k][8]`, `TKF[k][9]`.
- Tông môn: cp* có phe `chinhphai`, hhf14 có phe `hophoan`, nên chỉ ra khi gọi chon có phe tương ứng. Tán tu (lf, lm) phe null.
- Ảnh gói: 16 mặt nằm trong 2 file `img/goi_tt1.json`, `img/goi_tt2.json` (khoảng 370 KB và 400 KB, mỗi file 8 mặt kèm mặt nạ). `TKI.goi` trong images.js ghi khoá nào ở gói nào. khomat.js có đoạn tự đổi `img/khoá.webp` và `img/khoá_m.webp` sang ảnh trong gói khi game nạp hình (new Image, setAttribute, innerHTML), nên ui.js, goi1.js, goi2.js không phải sửa và không cần chạy lại goi.mjs. Gói chỉ tải khi lần đầu cần một mặt trong gói đó, nên máy điện thoại không phải tải trước.
- Thêm lứa mới: tạo `img/goi_ttN.json` dạng { khoá: data URI webp, khoá_m: data URI }, thêm khoá vào `TKI.co`, `TKI.goi`, nhan.js, moc.js. Không thêm file .webp lẻ vì artifact sắp chạm trần số file.

## Duet (vẽ mặt), 28/12: tán tu và người tông môn, lứa 2

- Thêm 16 mặt người lớn, cùng cách gói như lứa 1: nam Hợp Hoan `hhm08`–`hhm11`; nam tông môn `cpm21`–`cpm25`; nam tán tu `lm141`–`lm143`; nữ tông môn `cpf13`–`cpf16`. Nằm trong `img/goi_tt3.json` và `img/goi_tt4.json` (khoảng 370 KB và 400 KB).
- Nhóm mới ở ô thứ 10 (`TKF[k][9]`): `tongmon:hophoan`, `tongmon:kiem`, `tongmon:phap` (sư chùa), `tongmon:phu` (phù lục), `tongmon:thu` (ngự thú), `tongmon:hoa` (hoả), `tongmon:bang` (băng cung), `tongmon:vo` (võ đường), `tongmon:hoa2` (hoa cốc).
- Tính mới ở ô thứ 9 (`TKF[k][8]`): xaoquyet, uuto, phongkhoang, hien, tritue, nong, nhut (thêm vào danh sách lứa 1).
- Tuổi trông theo mặt: cpm21 và lm141 là người già (trên 50), cpf16 là mỹ phụ khoảng 38, còn lại 23 đến 35. Nếu có sự kiện theo tuổi thì nên tránh gán hai khoá già cho NPC trẻ.
- Vẽ lại 2 mặt lứa 1 bị cắt đỉnh đầu (`cpm18`, `lm137`), cùng khoá nên không phải sửa gì. lm137 giờ tóc đen dài.
- Tổng gói hiện có: goi_tt1 đến goi_tt4, 32 mặt.
