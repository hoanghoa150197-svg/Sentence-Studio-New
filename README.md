# Sentence Studio V1.2
Web tĩnh độc lập luyện chép câu Anh–Trung. Không cần npm install hay build để chạy.

## GitHub Pages
1. Giải nén ZIP. Tạo repository mới `Sentence-Studio`, không dùng repo Word Studio cũ.
2. Upload toàn bộ nội dung thư mục (index.html, modules, assets, docs, manifest, sw.js...), không chỉ index.html.
3. Settings → Pages → Deploy from a branch → main / (root) → Save.
4. Mở URL Pages qua HTTPS. PWA chỉ hoạt động sau lần tải online thành công. Cài từ menu trình duyệt nếu hỗ trợ.

## Chạy thử trên Windows
Mở terminal trong thư mục giải nén, chạy `py -m http.server 8000` (cần Python), mở http://localhost:8000. Hoặc dùng VS Code Live Server. Không mở index.html bằng file:// vì ES modules và service worker yêu cầu HTTP/HTTPS.

## Học
Chọn English / 中文 → Bài học của tôi → Chủ đề → Thiết lập học tập. Mặc định đảo từ, chép 3 lần. Nhập câu và Enter. Bật/tắt nghĩa, đáp án, phiên âm, gợi ý. Đã thuộc chỉ bỏ qua vòng hiện tại. Học lại mở vòng mới. Danh sách câu cho phép chọn phạm vi và bấm Cập nhật câu cần học. 40 câu mẫu có sẵn.

## Nhập dữ liệu
Excel .xlsx (sheet đầu, cột A/B/C: câu, IPA/Pinyin, nghĩa), CSV hoặc TSV. Header tùy chọn. Google Sheets phải công khai hoặc xuất CSV; nếu CORS chặn, tải CSV về nhập. Không hỗ trợ .xls, workbook phức tạp hay nhập công thức chưa tính. Không cần CDN cho XLSX trên trình duyệt hiện đại hỗ trợ DecompressionStream.

## Lưu trữ / cloud
Bắt buộc đăng nhập Supabase trước khi mở giao diện. Đăng ký bằng email/mật khẩu, xác nhận email nếu Supabase yêu cầu. Không có chế độ khách. Cần mạng để xác minh tài khoản khi mở ứng dụng; mất mạng không thể bắt đầu phiên mới. Dữ liệu học lưu local theo tài khoản. Sao lưu JSON thường xuyên. Supabase dùng cấu hình publishable key từ ứng dụng gốc, app_id `sentence_studio_v1`; xác minh RLS, quyền và RPC `ecosystem_save_cas` trước dùng thật. Không tự chuyển dữ liệu khách vào tài khoản; xuất/nhập JSON để chuyển. Sync thủ công, có CAS và sao lưu. Chưa kiểm thử backend; nếu lỗi đăng nhập, ứng dụng giữ khóa. Trong Supabase Auth bật Email provider, Allow new users to sign up và thêm URL GitHub Pages chính xác vào Redirect URLs. GitHub Pages công khai mã nguồn và dữ liệu mẫu; bảo vệ dữ liệu cloud bằng RLS, không đưa bí mật vào mã nguồn. Dữ liệu khách cũ vẫn giữ trên trình duyệt, có thể xuất sau đăng nhập. Giọng hệ thống phụ thuộc thiết bị; Kokoro EN cần mạng và mô hình. Offline không bảo đảm phát âm.

## QA / phát triển
`npm test` chạy 5 unit tests (Node 22). Xem docs/SPEC.md, ARCHITECTURE.md, TASKS.md, TRACEABILITY.md, CHANGELOG.md. Browser acceptance bị chặn bởi chính sách môi trường, cần thử trên máy bạn. Khi cập nhật hãy tăng CACHE trong sw.js.

## V1.2 — Supabase Auto Sync (thay thế phần cloud V1.1 ở trên)
Giữ nguyên project, APP_ID sentence_studio_v1 và khóa Local cũ. Bắt buộc đăng nhập. Máy mới tải Cloud trước khi mở; tự lưu sau 900 ms, kiểm tra Cloud mỗi 30 giây khi trang hiện, thử lại khi online. Nếu cả hai bản chưa có baseline chung, yêu cầu chọn bản giữ; sao lưu trước khi chọn. Không hợp nhất từng câu. Không tự gán dữ liệu guest. Đổi mật khẩu dùng current_password; chưa hỗ trợ mã nonce khi server yêu cầu reauthentication. Phiên sessionStorage, duplicate tab chưa kiểm thử. LocalStorage không mã hóa; quota có thể giới hạn dữ liệu và metadata baseline. Dữ liệu đang nhập chưa xác nhận có thể bị ảnh hưởng khi tự tải Cloud. Cần Internet lúc mở. Không bảo đảm khôi phục bản nháp chưa lưu.
SQL: nếu bảng ecosystem_app_data và RPC ecosystem_save_cas tương thích đã tồn tại, không chạy SQL. schema-check.sql chỉ đọc để kiểm tra. schema-new-only.sql chỉ dành cho project chưa có cả hai đối tượng, có guard chống ghi đè; không chạy nếu đã tồn tại một trong hai. Không dùng studio_state của AI Skill Studio. Chưa kiểm tra DB thật/RLS/RPC hay luồng trình duyệt. Cập nhật toàn bộ ZIP hoặc modules/app.js, cloud.js, sync.js, sw.js. Sau khi deploy Ctrl+F5, đăng nhập và kiểm tra trạng thái. Nếu lỗi RPC/bảng, gửi kết quả schema-check.sql. Không chạy SQL cũ của AI Skill Studio.

## V1.2.1 — Sync Fix
Giữ nguyên APP_ID, Project, schema và khóa Local. Không cần SQL mới cho bản sửa frontend nếu schema hiện tại tương thích. Sửa so sánh JSON theo nội dung, xếp hàng các yêu cầu, kiểm tra Cloud khi focus/visibility/online và mỗi 15 giây khi hiển thị. Thiết bị mới không tạo bản mặc định nếu lần đọc Cloud đầu thất bại; nhấn Thử kết nối lại. Hoãn tải Cloud nếu đang nhập hoặc chọn câu chưa lưu; xung đột thực sự vẫn yêu cầu chọn bản sau khi sao lưu. Service Worker cache V1.2.1, ưu tiên mạng. Mã lỗi backend hiển thị chi tiết hơn. Sao lưu JSON trên cả hai thiết bị trước khi cập nhật; upload toàn bộ ZIP vào repo hiện có, mở lại cả hai thiết bị, kiểm tra V1.2.1 trong Tài khoản & sao lưu. Nếu có xung đột từ V1.2, không tự chọn bản giữ; kiểm tra và sao lưu cả hai bản trước. Chạy schema-check.sql (chỉ đọc) nếu lỗi bảng/RPC, gửi kết quả để kiểm tra tương thích; không chạy schema-new-only.sql nếu có bảng hoặc RPC. Chưa kiểm thử backend thật, trình duyệt/mobile, duplicate tab hay quota. Không hợp nhất từng câu; bản nháp không được đồng bộ. 15 unit tests gồm 5 chức năng học và 10 đồng bộ mô phỏng. Nếu lỗi phiên đầu, cần Internet và tải lại.

## V1.2.2 — Auto Update & Sync Recovery
- Sao lưu JSON từ Chrome thường và điện thoại trước khi cập nhật; đóng các tab Sentence Studio khác. Upload toàn bộ ZIP vào repository Sentence-Studio hiện tại. Chờ GitHub Pages deploy thành công.
- Nếu Chrome thường vẫn hiện giao diện cũ: mở trực tiếp `https://hoanghoa150197-svg.github.io/Sentence-Studio/recover-cache.html?v=1.2.2` (nếu dùng repo khác, thay bằng URL tương ứng). Nhấn Phục hồi và mở phiên bản mới. Trang này không cần tải module ứng dụng cũ, chỉ gỡ SW đúng scope và xóa cache có tên phiên bản Sentence Studio; không xóa LocalStorage, IndexedDB, token hay Cloud. Nếu không mở được, kiểm tra deploy, dùng DevTools Bypass for network và tải lại. Không dùng Clear site data cho toàn origin.
- Kiểm tra chữ V1.2.2 trên header và Tài khoản & sao lưu. Mục này có Kiểm tra cập nhật, Khôi phục kết nối đồng bộ (đọc Cloud, hiển thị revision và thử sync CAS bình thường), Xóa cache ứng dụng (mở trang phục hồi). Không tự xóa baseline hoặc ép ghi đè. Nếu có xung đột, sao lưu cả hai và quyết định bản giữ; không tự hợp nhất. Nếu Local cũ khác Cloud, cập nhật cache không tự giải quyết khác biệt dữ liệu.
- Tự kiểm tra version.json khi mở, focus, online, mỗi 60 giây khi hiển thị; cập nhật SW không dùng HTTP cache, tài nguyên module/CSS có query phiên bản. Khi có phiên bản mới, thông báo và cho phép tải lại có xác nhận để tránh mất bản nháp. Không cưỡng bức tải lại giữa lúc học. Các bản phát hành sau phải tăng version.json, VERSION, query module/CSS và CACHE/FILES trong SW đồng bộ (có test kiểm tra import).
- Giữ nguyên project, APP_ID, bảng, RPC, khóa dữ liệu; không cần SQL mới. Vẫn cần mạng để đăng nhập, sync snapshot JSON. Không thay đổi logic lựa chọn xung đột. Cache recovery không xóa dữ liệu lưu nhưng bản nháp chưa lưu có thể mất khi tải lại.
- Kiểm thử Node: 20 tests (15 cũ, 5 mới về phiên bản/cache/SW mô phỏng/import). Chưa kiểm thử Chrome thật, mobile, Supabase thật hay triển khai GitHub Pages. Một lần phục hồi thủ công có thể cần thiết vì worker V1.1 cache-first có thể giữ HTML cũ và không chạy logic mới.

### V1.4.0 – Luyện bài khóa
Chọn bài học và các câu cần luyện, giữ đúng thứ tự trong danh sách rồi mở tab **Luyện bài khóa**. Mặc định học từng câu, sau đó cuốn chiếu 3 câu, cuối cùng viết toàn bài (mỗi câu một ô). Có thể đổi phương thức, số câu, số lượt đúng, chế độ gợi ý và kiểm tra nghiêm ngặt trong thiết lập riêng. Bấm Kiểm tra cả vòng, sửa câu sai và kiểm tra lại; chỉ khi đủ số lượt đúng mới chuyển vòng. Khi hoàn thành có thể ôn lại câu sai. Đổi thiết lập sẽ khởi động lại tiến độ tích lũy; tiến độ luyện câu cũ không bị thay thế. Dữ liệu đồng bộ dùng schema cũ. Nên xuất JSON trước khi nâng cấp và triển khai cùng đường dẫn GitHub Pages hiện tại. Không cần chạy SQL mới.

### V1.4.1 – Gợi ý chữ mờ và phiên âm từng từ

1. Đăng nhập, chọn English hoặc 中文, chọn bài học và tab **Luyện bài khóa**.
2. Mở **Thiết lập luyện bài khóa**, chọn phương thức tích lũy như trước. Trong **Chế độ**, chọn **Gợi ý đảo từ** hoặc **Gợi ý chữ mờ**. Tùy chọn **Hiện IPA/Pinyin trên đầu mỗi từ** bật mặc định.
3. Ở chế độ chữ mờ, nhấn trực tiếp vào ô có câu mẫu rồi gõ. Chữ đúng hiện rõ đúng vị trí chữ mẫu, chữ sai màu đỏ, phần chưa nhập vẫn mờ. Ví dụ `i WAKE` tự thành `I wake` khi đáp án là `I wake up at six.`. Phần mẫu không được tính là dữ liệu đã nhập.
4. Thanh **Độ đậm chữ mờ** chỉnh 10–70%, mặc định 25%. Hiện/ẩn phiên âm và điều chỉnh độ mờ không làm mất tiến độ hay câu đang nhập. Thay đổi phương thức/chế độ vẫn áp dụng quy tắc đặt lại của V1.4.0.
5. Với tiếng Trung, chọn nhập chữ Hán để có Pinyin mờ trên từng chữ. Nếu chọn nhập Pinyin, Pinyin là đáp án mẫu, không lặp một dòng phiên âm giống hệt. Nếu IPA/Pinyin thiếu hoặc không thể căn chính xác, ứng dụng thông báo để bạn dùng chức năng tạo/chỉnh phiên âm có sẵn trong danh sách câu.
6. Nhấn **Kiểm tra cả vòng** sau khi viết đủ các câu. Khi đủ số lần đúng, nội dung đã gõ giữ rõ nét cho đến khi bấm **Vòng tiếp theo**. Chế độ nghiêm ngặt vẫn yêu cầu dấu câu; chữ hoa/thường tiếng Anh ở chế độ chữ mờ không bị tính sai.

Cập nhật: sao lưu JSON rồi thay các file từ ZIP trong repository hiện tại. Không cần chạy SQL mới. Giữ nguyên URL web và tài khoản. Sau khi triển khai, kiểm tra dòng phiên bản V1.4.1 hoặc dùng cơ chế cập nhật/phục hồi cache sẵn có.

Kiểm thử tự động: `npm test` (34 tests). Smoke test trình duyệt dùng mock tài khoản và Cloud, kiểm tra desktop/mobile viewport, gõ, xóa, hoa/thường, độ mờ, hiện/ẩn phiên âm, xuống dòng, nhiều câu, Pinyin và sự kiện composition giả lập. Chưa xác minh trên thiết bị di động thật, Safari/iOS, bàn phím IME thật hoặc Supabase thật.
