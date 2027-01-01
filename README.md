# Tập Viết – Tạo phiếu luyện chữ

Ứng dụng web chạy ngay trên trình duyệt, dùng để tạo phiếu tập viết cho trẻ trên khổ A4.

- 6 phần: **Luyện nét**, **Chữ cái**, **Vần**, **Câu, bài thơ**, **Chữ số, làm toán**, **Ôn tập theo tuần**
- Làm phiếu theo 4 bước: chọn nội dung → bài tập → trang giấy → in
- Bài tập 3 mức Dễ, Vừa, Khó, có trang đáp án cho ba mẹ
- Chữ tô dạng **chữ mờ** hoặc **nét đứt**, có chấm đỏ chỗ đặt bút và mũi tên hướng nét
- Giấy vở 4 ô li, 5 ô li, giấy trắng; phông HP001, UNI Tập viết, Borel hoặc phông từ máy
- In trực tiếp, hoặc tải PDF / PNG / JPG
- **Hoàn tác / Làm lại** (Ctrl+Z, Ctrl+Y); phiếu lỡ xoá lấy lại được trong 30 ngày
- Thêm bài mẫu mới hoặc sửa bài có sẵn ngay trong app (phần **Câu, bài thơ**), chép ra để dán vào `data/thu-vien.js`
- Lưu phiếu trên máy (bấm **Lưu phiếu** hoặc bật **Tự lưu**), gộp nhiều phiếu để in chung một lần

Phiếu chỉ nằm trong trình duyệt trên máy. Vào **Phiếu của tôi → Sao lưu ra file** để giữ thêm một bản.

## Dùng thử
Mở file `index.html` bằng Chrome hoặc Edge, hoặc truy cập trang GitHub Pages của repo.

## Cài như app (PWA)
Khi mở qua link GitHub Pages (https), app có thể cài lên máy và dùng không cần mạng:
- **Chrome / Edge (PC, Android):** bấm nút **Cài app** ở trang đầu, hoặc biểu tượng cài đặt ở thanh địa chỉ.
- **iPhone / iPad (Safari):** bấm **Chia sẻ** → **Thêm vào MH chính**.

Khi phát hành bản mới, hãy đổi `VERSION` trong `sw.js` (ví dụ `tapviet-v23`) để người dùng nhận thông báo “Đã có phiên bản mới”.

## Cấu trúc
```
index.html            # giao diện + xử lý (không cần sửa)
data/thu-vien.js      # ⭐ DỮ LIỆU: chữ cái, vần + từ ghép, bài Câu·Thơ — sửa/bổ sung ở đây
fonts/                # các phông chữ (HP001, UNI Tập viết, Borel, Be Vietnam Pro cho giao diện)
manifest.webmanifest  # thông tin cài đặt PWA
sw.js                 # service worker: lưu app để dùng offline
icons/                # biểu tượng app
```

## Tự bổ sung dữ liệu
Mở `data/thu-vien.js` (trên GitHub bấm biểu tượng ✏️ *Edit*), thêm dòng theo mẫu có ghi chú sẵn trong file, rồi *Commit changes*.
Sau đó đổi `VERSION` trong `sw.js` (vd. `tapviet-v23`) để máy đã cài app nhận bản mới.
