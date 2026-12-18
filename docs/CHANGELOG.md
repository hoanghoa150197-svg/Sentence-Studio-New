## V1.4.4 – Independent practice eyes

- Original reading and original text toggle separately; shuffled words retain their own readings and toggle together.
- Compact spacing, centered hint heading and aligned eye controls.
- Cumulative practice and data schema unchanged.

## V1.4.3 – Compact practice UI

- Replace inline practice checkboxes with adjacent eye controls for meaning, answer, IPA/Pinyin and shuffled hints.
- Preserve layout and draft when toggling visibility.
- Reduce vertical spacing and typography in sentence practice.
- Place pronunciation directly below the source sentence in cumulative copy mode; avoid duplicate Pinyin in Pinyin-entry mode.
- Update PWA cache and runtime version.

# V1.0.0 — 2026-12-13
Initial standalone bilingual release candidate. Includes 40 sample sentences, sentence shuffle, four practice modes, lesson management, learning/audio settings, import, flashcards, translation, statistics, backup, PWA and optional cloud adapter. Browser and cloud acceptance pending. No SRS in V1.0.


V1.1: Bắt buộc đăng nhập, đăng ký, quên mật khẩu, khóa khi chưa xác thực; bỏ chế độ khách; xuất dữ liệu khách cũ; cập nhật cache PWA.

## V1.2
Auto sync snapshot, tải Cloud khi đăng nhập, revision baseline, thao tác giữ bản có xác nhận, chuyển guest, đổi mật khẩu, SQL kiểm tra và cache mới. Backend/browser chưa xác minh.

## V1.2.1
- Fix snapshot comparison, queued sync, initial read safety, foreground refresh, and service worker caching.
- Added five simulated sync regression tests; backend and device acceptance pending.

## 1.2.2
Versioned browser modules and stylesheet, network-only release manifest, early SW registration with updateViaCache none, scoped cache cleanup, standalone recovery page, version banner, manual sync diagnostics. No SQL or data key changes. No forced reload mid-lesson. Browser and live Supabase acceptance pending.

## V1.3.0 — Phiên âm từng từ
- IPA/Pinyin phía trên từ trong đáp án và gợi ý đảo từ; phiên âm đi theo vị trí gốc.
- Tạo phiên âm khi thêm/sửa câu, nhập dữ liệu và bổ sung câu thiếu trong chủ đề.
- IPA dùng từ điển tích hợp từ Shadowing EN, tra trực tuyến khi cần; Pinyin dùng Pinyin Pro như Shadowing CN.
- Không ghi đè phiên âm có sẵn trong nhập hàng loạt. Dữ liệu không đổi schema; tăng phiên bản cache.
- Pinyin cần mạng để tải thư viện; phiên âm từ điển không thay thế kiểm tra ngữ cảnh.

## V1.4.0 – Luyện bài khóa
- Tab riêng với chép từng câu, toàn phần, cuốn chiếu, theo nhóm và kết hợp.
- Mặc định kết hợp từng câu + cuốn chiếu 3 câu + toàn bài; một lượt đúng mỗi vòng.
- Giữ thứ tự câu được chọn, hỗ trợ nhìn chép, đảo từ, nhìn nghĩa, nghe chép, tự nhớ; Hán tự và Pinyin.
- Kiểm tra từng câu trong phạm vi, chỉ chuyển vòng khi đủ lượt đúng; ôn lại câu sai.
- Tiến độ riêng theo bài học trong JSON đồng bộ hiện có; không thay đổi schema Supabase.
- Chưa kiểm thử đăng nhập / đồng bộ thực tế hoặc trình duyệt trên thiết bị người dùng.

## V1.4.1 – Gợi ý chữ mờ trong luyện bài khóa
- Thêm chế độ Gợi ý chữ mờ cho mọi phương thức tích lũy: mỗi câu chỉ có một textarea thật, lớp hiển thị mờ/đậm dùng cùng vị trí ký tự. Chữ sai màu đỏ, xóa khôi phục chữ mờ, ký tự thừa hiện đỏ.
- IPA/Pinyin phía trên từng mục gợi ý đảo từ và trong vùng nhập chữ mờ. Khi nhập chữ Hán, Pinyin theo từng chữ. Hỗ trợ tách Pinyin viết liền đã lưu nếu xác định được duy nhất; báo thiếu nếu không căn được, không đoán phiên âm.
- Tiếng Anh tự chuẩn hóa chữ hoa/thường theo đáp án ngay khi gõ đúng trong chế độ chữ mờ, kể cả khi bật kiểm tra nghiêm ngặt; các quy tắc nghiêm ngặt khác giữ nguyên. Không sửa giá trị đang nhập của IME trong quá trình composition.
- Tùy chỉnh độ đậm 10–70% (mặc định 25%) và hiện/ẩn phiên âm; hai thiết lập này không đặt lại vòng hoặc nội dung đang nhập. Khi nhập Pinyin làm đáp án, không lặp lại cùng Pinyin ở dòng phiên âm.
- Giữ phần trả lời đã đạt yêu cầu đến khi chuyển vòng; giữ cơ chế lưu tiến độ riêng của V1.4.0. Không thay schema SQL, khóa lưu tài khoản, cơ chế đăng nhập và đồng bộ.
- Cập nhật phiên bản PWA và danh sách cache cho module mới.
- Kiểm thử: 34/34 Node tests; smoke test Chromium với tài khoản/cloud giả lập, viewport 390×844 và 1440×1000, bao gồm mô phỏng composition. Chưa kiểm thử Supabase thật, Safari/iOS, bộ gõ hệ điều hành thật hoặc âm thanh trên thiết bị thật.

## V1.4.2 — UI/UX optimization
- Compact sidebar, progressive disclosure, focused practice area, responsive and keyboard focus styling. See `UI-UX-OPTIMIZATION-V1.4.2.md`.
