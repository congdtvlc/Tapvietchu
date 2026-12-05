# Tập Viết – Tạo bài luyện chữ nét đứt

Ứng dụng web chạy ngay trên trình duyệt, dùng để tạo bài tập viết cho trẻ trên khổ A4.

- 4 chế độ: **Chữ cái** (hoa/thường, dấu thanh), **Vần** (vần → tiếng → từ), **Câu/Bài thơ** (có ca dao, đồng dao mẫu), **Chữ số** (kèm bài toán cộng, trừ, so sánh, điền số, tách số và trang đáp án)
- Chọn phông HP001 4 hàng / 5 hàng, Borel, hoặc phông từ máy
- Chữ tô dạng **chữ mờ** hoặc **nét đứt một đường**
- Giấy vở 4 ô li, 5 ô li, kẻ 3 dòng, kẻ ngang
- Xuất PDF / PNG / JPG (300 DPI) hoặc in trực tiếp

## Dùng thử
Mở file `index.html` bằng Chrome hoặc Edge, hoặc truy cập trang GitHub Pages của repo.

## Cài như app (PWA)
Khi mở qua link GitHub Pages (https), app có thể cài lên máy và dùng không cần mạng:
- **Chrome / Edge (PC, Android):** bấm nút **Cài app** trên thanh tiêu đề, hoặc biểu tượng cài đặt ở thanh địa chỉ.
- **iPhone / iPad (Safari):** bấm **Chia sẻ** → **Thêm vào MH chính**.

Khi phát hành bản mới, hãy đổi `VERSION` trong `sw.js` (ví dụ `tapviet-v2`) để người dùng nhận thông báo “Đã có phiên bản mới”.

## Cấu trúc
```
index.html            # giao diện + xử lý (không cần sửa)
data/thu-vien.js      # ⭐ DỮ LIỆU: chữ cái, vần + từ ghép, bài Câu·Thơ — sửa/bổ sung ở đây
fonts/                # các phông chữ (HP001, UNI Tập viết, Borel)
manifest.webmanifest  # thông tin cài đặt PWA
sw.js                 # service worker: lưu app để dùng offline
icons/                # biểu tượng app
```

## Tự bổ sung dữ liệu
Mở `data/thu-vien.js` (trên GitHub bấm biểu tượng ✏️ *Edit*), thêm dòng theo mẫu có ghi chú sẵn trong file, rồi *Commit changes*.
Sau đó đổi `VERSION` trong `sw.js` (vd. `tapviet-v4`) để máy đã cài app nhận bản mới.
