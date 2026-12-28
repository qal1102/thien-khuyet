# Luật làm việc

Áp dụng cho mọi trợ lý AI vào repo này, không riêng Claude.

## Ranh giới

- Làm trên nhánh `nang-cap`. Không đẩy thẳng vào `main`.
- Bản game đang chạy (artifact `cf836687-c2dc-48c5-bced-5a6e82210ba2`) có người khác sửa cùng lúc. Không ghi vào đó. Muốn chơi thử thì chạy `game/` tại chỗ hoặc tạo artifact thử riêng.
- Không sửa `khomat.js`, `mat.js`, `nhan.js`, `bieutuong.js`, `moc.js`. `images.js` chỉ được thêm khoá.
- Chức năng mới viết vào file mới, rồi thêm tên vào danh sách `DS` trong `cong-cu/goi.mjs`. Sửa file cũ càng ít càng tốt.
- Không đưa tên thật, email, khoá truy cập hay bản lưu của người chơi vào repo.

## Cách dựng

`index.html` chỉ nạp `goi1.js`, `goi2.js` và sáu file phần hình. Sửa file `.js` nào khác thì phải gộp lại:

```bash
cd cong-cu && npm install && cd ..
node cong-cu/goi.mjs
python3 -m http.server 8124 --directory game   # mở http://localhost:8124
```

## Quy ước trong code

- Trạng thái: `S = { v, W, L, canh, hang, opt }`. `W` là thế giới sống qua mọi kiếp, `L` là kiếp hiện tại, `canh` là màn đang mở.
- Hiện một cảnh có lựa chọn: `G.kq(chữ, [[tên, mô tả, "tênHàmTrongG", [tham số], tắt], ...], { bg, ai })`.
- Nút trong giao diện dùng `data-a="lệnh|tham số"`. Không viết `onclick` trong HTML.
- Thêm phần giao diện: `(root.TKMOD = root.TKMOD || []).push(U => { ... })`.
- Ngẫu nhiên luôn qua `G.rnd()`, để cùng hạt giống thì ra cùng kết quả.
- Chuyển động lặp vô hạn chỉ dùng `transform` và `opacity`.
- Tên lớp CSS `.co` đã có người dùng, đừng đặt trùng.
- Không tải gì từ máy chủ ngoài.

## Lối viết trong game

- Tiếng Việt như truyện huyền huyễn dịch hay: câu ngắn, có hình ảnh, xưng ngươi và ta. Không dịch từng chữ, không lộ tên kỹ thuật.
- Chữ ngắn. Màn hình điện thoại 390 x 844, mỗi màn chỉ hiện thứ cần, phần dài để sau một lần bấm.
- Hậu quả phải có lý do và có điềm báo. Không để nhân vật phụ bám theo đòi đánh, không biến sự kiện thành chỗ cày đồ.
- Tư chất kém thì khó thật. Không phải ai cũng lên được đỉnh.
- Tình cảm chỉ giữa người từ 18 tuổi trở lên, dừng ở cửa phòng. Đường Linh Nhi là muội muội kết nghĩa, không bao giờ thành đạo lữ.
- Chuyện xấu xảy ra với trẻ nhỏ thì không tả.
- Không chép cốt truyện, câu văn, hình, nhạc hay mã của tác phẩm khác.

## Kiểm trước khi báo xong

```bash
node kiem/nguoi.js 6 1        # chơi như người thật
node kiem/kiep.js 1 8         # nhiều kiếp nối nhau
node kiem/phanut.js 1 20      # phá: nhảy cảnh giới, giết nhân vật, đổi bàn tay vàng
node kiem/lk.js 1             # tán tu và đồng môn
node kiem/nd.js 1 5           # nội dung từng bàn tay vàng, chạy lâu nhất
node kiem/luucu.js            # bản lưu cũ vẫn mở được
```

Phần nào chưa kiểm thì ghi thẳng là chưa kiểm.
