# Sentence Studio V1.4.2 — UI/UX Optimization

Theo MASTER PROMPT UI/UX DESIGN OPTIMIZATION V1.0.

## 1. Đánh giá mã nguồn cũ
- Sidebar rộng 300px, nhiều tùy chọn luôn mở; màn hình nhỏ phải cuộn qua toàn bộ thiết lập trước khi học.
- Thống kê bốn card có nền riêng, cạnh tranh với vùng luyện tập; nút chính và phụ chưa phân cấp rõ.
- Giao diện tích lũy căn giữa theo lớp practice chung; cần bố cục đọc/nhập câu theo chiều dọc.
- Phiên âm cần dễ đọc hơn, giữ nguyên cơ chế ghost editor và ô nhập thật.

## 2. Phân cấp
- Cấp 1: câu, nghĩa, phiên âm, gợi ý, vùng nhập, kiểm tra, điều hướng vòng/câu.
- Cấp 2: bài học, chủ đề, chế độ, số lần chép, nghe/dừng, tiến độ và danh sách câu.
- Cấp 3: quản lý bài, tùy chọn nâng cao, phát âm và nhập dữ liệu; dùng details/summary, không xóa thao tác.

## 3. Design system
- Nền sáng #f5f7f6, bề mặt trắng, chữ #182d27, nhấn xanh #176b52; dark theme dùng token riêng.
- Font hệ thống Segoe UI/Inter và fallback chữ Hán; chữ UI 12–16px, nghĩa 20–27px, câu gốc 22–30px, IPA/Pinyin thường 12–14px.
- Nhịp spacing 4/8/12/16/24/32px; radius chủ yếu 8–10px; hạn chế shadow và gradient.
- Sidebar 252px desktop, 230px tablet ngang, màn hình <=800px mặc định thu gọn và có nút mở. Tab xuống dòng; bảng rộng cuộn trong vùng bảng trên mobile.
- Nút chính nền đậm, nút phụ nền trung tính, thao tác nguy hiểm màu trạng thái; focus-visible rõ; reduced motion.

## 4. Triển khai
- CSS dùng chung cho đăng nhập, thanh điều hướng, bài học, luyện chép, tích lũy, flashcard, dịch, thống kê, danh sách và dialog.
- Sidebar có bốn nhóm thu gọn; trạng thái mở được giữ qua render trong phiên.
- Tiến độ gọn; bài khóa căn trái; tăng kích thước vùng nhập; không thay thuật toán hoặc hình học lớp ký tự ghost.
- Bổ sung nhãn trợ năng cho nút sidebar/theme, trạng thái tab/ngôn ngữ; cập nhật phiên bản và cache PWA.
- Không đổi schema, storage key, auth/sync logic, thuật toán học, xử lý IPA/Pinyin, nhập dữ liệu.

## 5. Kiểm tra
- npm test: 34/34 đạt; node --check modules/app.js đạt.
- Đã thử chạy Chromium nhưng điều hướng tới trang thử nghiệm bị chặn (ERR_BLOCKED_BY_ADMINISTRATOR). Chưa xác nhận bố cục thực tế, thao tác bàn phím, mobile, dark theme, Supabase thật hoặc cập nhật PWA trên thiết bị. Cần kiểm tra trực tiếp sau triển khai; không coi kiểm thử đơn vị là kiểm thử UI hoàn chỉnh.
