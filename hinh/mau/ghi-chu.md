# Ghi chú năm hình mẫu (V02)

Tất cả năm hình lưu tại `hinh/mau/` để đính kèm làm chuẩn nét vẽ cho các lô sau.

## Danh sách file

| File | Kích thước | Tỉ lệ | Kênh màu | Nền | Lần vẽ |
|---|---|---|---|---|---|
| `mau_canh.png` | 832 × 1248 | 2:3 | RGB | Đặc (cảnh đầy) | 1 (đổi JPG → PNG) |
| `mau_quai.png` | 832 × 1248 | 2:3 | RGBA | Trong suốt thật (~69,4% alpha < 20) | 1 |
| `mau_nguoi.png` | 864 × 1152 | 3:4 (gần nhất 4:5) | RGB | Xám nhạt nguội đồng nhất | 2 (đổi JPG → PNG) |
| `mau_vat.png` | 1024 × 1024 | 1:1 | RGBA | Trong suốt thật (~71,8% alpha < 20) | 1 |
| `mau_moc.png` | 1024 × 1024 | 1:1 | RGBA | Trong suốt thật (~59,7% alpha < 20) | 1 |

Lưu ý kỹ thuật:
- Ba hình `mau_quai`, `mau_vat`, `mau_moc` có kênh alpha trong suốt thật (đã kiểm trên nền xanh đậm `#1a282c`, không có viền trắng hay bóng đổ).
- `mau_nguoi` dùng tỉ lệ `3:4` vì công cụ tạo hình không hỗ trợ `4:5`; khi chạy `hinh/xu.py` (`CO["nguoi"] = (682, 800)`), tỉ lệ `3:4` vẫn lọt gọn trong khung, không bị cắt đầu hay vai.

## Kiểm tông cạnh hình game hiện có

Đã đặt cả 5 hình cạnh `game/img/bg_q_troi.webp`, `game/img/bg_q_dinhtroi.webp` và `game/img/lf000.webp`–`lf002.webp` trên nền `#1a282c`:
- `mau_canh`: hợp tông xanh đậm – ánh đèn ấm – đường chân trời màu đồng với `bg_q_troi` và `bg_q_dinhtroi`; lữ khách quay lưng không lộ mặt; biển đình để trống; phần tư dưới tối và yên.
- `mau_quai`: quay trái, đủ thân không bị cắt, 4 chân cân đối, khói đen dọc sống lưng tách nền sạch, bóng hình rõ.
- `mau_vat`: đỉnh đồng 3 chân có gỉ xanh đồng điệu màu teal của game, ánh sáng từ trên trái, khói trắng rõ trên nền tối, không chữ.
- `mau_moc`: khách điếm 2 tầng mái ngói, lồng đèn đỏ, hình khối gọn vẫn đọc rõ ở cỡ 60 px.
- `mau_nguoi`: bản vẽ lần 1 dùng nguyên câu lệnh gốc cho ra nét mặt phương Tây, tóc nâu, chưa hợp đặt cạnh `lf000`–`lf002` và bối cảnh tiên hiệp Trung Hoa (đặc biệt khi dùng làm mẫu cho cả lô M). Đã vẽ lại 1 lần để đổi sang gương mặt Á Đông, tóc đen búi vải, áo giao lĩnh hữu nhậm nâu, nền xám nhạt nguội. Mắt cân, có tàn nhang và kết cấu da tự nhiên, không búp bê, người trưởng thành mặc đủ áo.

## Câu lệnh cuối cùng

- `mau_canh`, `mau_quai`, `mau_vat`, `mau_moc`: dùng nguyên văn trong `hinh/kich-ban/0-hinh-mau.md`.
- `mau_nguoi` (đã sửa khi vẽ lại lần 1):

```text
A 28-year-old Chinese wandering doctor in a xianxia world, East Asian features, dark black hair tied loosely back in a simple cloth bun with a few stray strands, light freckles across the nose, tired kind dark eyes, wearing a modest worn brown cross-collar hanfu robe with sleeves tied up by a white cord. This picture sets how skin, eyes, hair and cloth are painted for all portraits.

Half-length character portrait, head and both shoulders fully inside the picture, head in the upper half, three-quarter view, eyes looking at the viewer, on a plain neutral cool-light-grey background, vertical 4:5 composition. Rich digital gouache with subtle painterly brushwork (matching traditional Chinese xianxia game art), soft cool key light from the upper left, natural skin with subtle texture, individual face with small imperfections, both eyes the same size, level, and looking at the same point. Fully dressed adult. Avoid: doll face, airbrushed skin, identical beauty features, Western/European facial features, extra fingers, text, logo, watermark.
```
