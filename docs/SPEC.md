# Sentence Studio V1.0 — Đặc tả đã thống nhất

Ứng dụng web tĩnh độc lập cho tiếng Anh và tiếng Trung, không chỉnh sửa hai Word Studio gốc. Local-first; GitHub Pages/PWA. Dữ liệu của mỗi ngôn ngữ và bài học tách riêng. Mặc định 20 câu mẫu mỗi ngôn ngữ lấy từ hai Excel do người dùng tạo trước đó.

## Phạm vi và quy tắc nghiệm thu
- F01 Bài học của tôi: tạo, đổi tên, nhân bản nội dung (không sao chép điểm), xóa có xác nhận; chủ đề là trường của câu; chọn bài/chủ đề/câu. Mỗi bài có thiết lập và thống kê riêng.
- F02 Thiết lập học tập: nhìn chép, đảo từ, tự nhớ, nghe chép; thứ tự thường/ngẫu nhiên; 1/3/5/10/20/30 lần đúng; nghĩa, phiên âm, gợi ý, đáp án bật tắt độc lập. Đổi số lần, phạm vi hoặc thứ tự bắt đầu phiên mới.
- F03 Luyện chép: kiểm tra bằng câu mẫu, Enter hoặc nút; sai không mất lượt đúng; đủ số lần tự chuyển nếu bật; đánh dấu Đã thuộc chỉ bỏ qua vòng hiện tại, vòng mới phục hồi toàn bộ câu được chọn. Tiến độ lưu cục bộ. Mặc định không phân biệt hoa/thường, dấu câu thông dụng; nghiêm ngặt giữ hoa/thường và dấu câu, vẫn chuẩn hóa Unicode, dấu nháy và khoảng trắng.
- F04 Gợi ý: đảo ngẫu nhiên toàn bộ token, bảo toàn từ trùng; tránh thứ tự gốc khi có thể; tùy chọn đảo lại mỗi lần đúng. Tiếng Trung dùng Intl.Segmenter, tùy chọn từng chữ, cho sửa tách bằng dấu /; Pinyin dưới cụm chỉ khi đối chiếu được từng âm tiết. Nhập chữ Hán hoặc Pinyin (có thanh, khớp mẫu).
- F05 Phát âm: giọng hệ thống, Kokoro tiếng Anh qua CDN; tốc độ, nghỉ, 1/10/vô hạn, tự đọc khi đúng hoặc câu mới, dừng; với tự chuyển ở lượt cuối, chế độ vô hạn chỉ đọc một lần để không mắc kẹt.
- F06 Nhập: Excel XLSX (sheet đầu, A/B/C), CSV/TSV, Google Sheets công khai qua CSV, thủ công; xem trước, bỏ trùng và thiếu câu/nghĩa. Không đồng bộ liên tục với Sheets.
- F07 Danh sách: tìm kiếm, sửa/xóa, di chuyển, chọn tất cả/bỏ chọn/cập nhật; cùng phạm vi cho luyện chép, flashcard, dịch; cuộn nội bộ nếu >50 dòng.
- F08 Flashcard: lật, nghe, đánh giá nhớ/chưa nhớ. F09 Luyện dịch hai chiều: kiểm tra mẫu, hiện đáp án; không đánh giá các bản dịch tương đương bằng AI.
- F10 Thống kê: đúng/sai, vòng, tiến độ, số lỗi tích lũy theo câu; reset chỉ thống kê chép trong phạm vi đang chọn.
- F11 Local storage, JSON backup/restore, theme, responsive, PWA; Supabase dùng cùng cấu hình công khai và app_id riêng, đồng bộ thủ công CAS và sao lưu khi thay thế. Guest và user có khóa local riêng. Cần xác minh schema/RLS/RPC thực tế trước sử dụng dữ liệu quan trọng.

## Ngoài phạm vi / giới hạn
SRS, AI giải thích, viết nét Hán, tự đánh giá bản dịch đồng nghĩa, audio Google và các giọng dịch vụ riêng không có trong bản này. Kokoro/Sheets/Supabase cần mạng. Không bảo đảm Pinyin tự tách chính xác mọi câu; có thể chỉnh thủ công. Không có kiểm thử dịch vụ cloud hoặc UI end-to-end thành công trong môi trường hiện tại. Không tự nhận là bản phát hành đã kiểm thử đầy đủ.


F12 (V1.1): Bắt buộc xác minh Supabase trước khi tải module app; đăng ký, đăng nhập, xác nhận email, đặt lại mật khẩu, đăng xuất; không có guest fallback. Dữ liệu học theo user ID; dữ liệu khách cũ giữ nguyên, xuất thủ công. Mở phiên mới cần mạng. GitHub Pages không bảo mật mã nguồn tĩnh.
