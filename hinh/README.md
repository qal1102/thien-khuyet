# Vẽ hình bằng Nano Banana

194 hình, gói trong 137 lần vẽ: 5 hình mẫu, 123 hình lẻ, 9 tấm nhiều hình.

Yêu cầu nhẹ: nhìn ra đúng cảnh, hợp tông là lấy, hỏng rõ mới vẽ lại, tối đa hai lần. Xem mục "Mức yêu cầu" trong `README.md` ở gốc repo.

## Làm theo thứ tự

1. Vẽ năm hình mẫu trong `kich-ban/0-hinh-mau.md`, lưu vào `hinh/mau/`. Nét vẽ của cả game theo năm hình này, nên chăm nó hơn các hình khác một chút.
2. Mở kịch bản của lô mình nhận, ví dụ `kich-ban/A.md`.
3. Với từng hình: đính kèm hình mẫu ghi ở đầu lô, dán nguyên khối câu lệnh, chọn đúng khổ, độ phân giải 1K là đủ.
4. So với dòng **Người xem phải thấy**. Chưa ra ý đó thì sửa tiếp trong cùng cuộc trò chuyện, mỗi lần đổi một thứ và chốt bằng câu `Keep everything else exactly the same.`
5. Lưu bản thô vào `hinh/tho/<khoá>.png`, tấm nhiều hình thì `hinh/tho/<mã tấm>.png`.
6. Xử lý và ghi vào game:

```bash
pip install pillow numpy opencv-python-headless
python3 hinh/xu.py con A      # còn thiếu hình nào
python3 hinh/xu.py lam A      # thu nhỏ, lưu vào game/img
python3 hinh/xu.py tam K1     # tách một tấm nhiều hình
python3 hinh/xu.py bang A     # ghép tấm xem nhanh cả lô
python3 hinh/xu.py ghi A      # ghi khoá vào game/images.js
```

7. Gắn vào game theo dòng "Gắn vào game" ở đầu lô, rồi mở game xem tận mắt trên khung 390 x 844.

## Chọn bản Nano Banana

- Lô H, I, K, L cần **nền trong suốt**. Theo hướng dẫn của Google, Nano Banana 3 xuất được PNG trong suốt; dùng bản đó thì bật đúng chế độ nền trong suốt.
- Bản cũ hơn không có nền trong suốt thì đổi câu `on a transparent background` thành `on a plain flat light grey background`. `xu.py` sẽ tự tách nền, xem mục cuối.
- Bật mức suy nghĩ cao cho tấm nhiều hình, vì cần xếp đúng thứ tự ô.

## Luật của đạo diễn

- **Không bao giờ lộ mặt nhân vật chính.** Người chơi tự chọn mặt, tự chọn nam nữ. Nhân vật chính luôn quay lưng, ở xa, hoặc khuất trong bóng.
- **Một hình một ý.** Người xem liếc một giây phải hiểu.
- **Phần tư dưới của cảnh nên tối và yên**, vì chữ của game nằm ở đó.
- **Không có chữ nào trong hình**, kể cả chữ giả. Biển hiệu, bia mộ, thư từ để trống.
- **Mặt người phải lành:** hai mắt cùng cỡ, thẳng hàng, nhìn cùng một chỗ; không thừa tay.
- **Người đẹp theo tính cách**, mỗi người một khuôn mặt, một kiểu áo. Không làm mười gương mặt búp bê giống nhau. Tất cả là người trưởng thành và mặc đủ áo.
- **Không dùng hình của game khác làm mẫu**, không nhắc tên hoạ sĩ, phim, truyện trong câu lệnh.
- Hình có dấu hiệu của công cụ ở góc thì chạy `xu.py lam <khoá> --logo` để cắt mép dưới.

## Hình hỏng thì sửa câu lệnh ở đâu

Sửa trong `hinh/ds-hinh.json`. File trong `kich-ban/` chỉ để đọc cho tiện, sửa cả hai nếu thay đổi lớn.

## Dung lượng

Cảnh dưới 90 KB, yêu thú và chân dung dưới 80 KB, hình nhỏ dưới 12 KB. Artifact đang có 498 file, gần chạm trần, nên hình nhỏ (lô K, L) phải gói vào một file JSON như lô đó ghi, không để rời.

## Khi không có nền trong suốt

`xu.py` tách nền bằng ISNet. Cần thêm `pip install onnxruntime` và file `isnet-general-use.onnx` tải từ trang phát hành của [rembg](https://github.com/danielgatis/rembg/releases/tag/v0.0.0), để ở `hinh/may/isnet.onnx`.

Nguồn tham khảo cách viết câu lệnh: [hướng dẫn Nano Banana của Google Cloud](https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-nano-banana), [tài liệu tạo hình của Gemini](https://ai.google.dev/gemini-api/docs/image-generation).
