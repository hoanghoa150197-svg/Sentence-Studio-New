# Traceability / QA
| Requirement | Source | Verification |
|---|---|---|
| F01,F02,F07 | app.js / core.js | Static syntax; manual UI pending |
| F03 | core.js / app.js | Unit: success/failure, count, skip, next round |
| F04 | core.js | Unit: duplicate words, shuffle, Chinese normalization/segmentation |
| F05 | speech.js | Syntax only; audio and CDN not exercised |
| F06 | core.js / xlsx.js / app.js | CSV unit; XLSX and Sheets pending |
| F08,F09,F10 | app.js | Syntax only; UI pending |
| F11 | storage.js / cloud.js / sw.js | Syntax only; live auth, CAS, PWA pending |

Browser attempt: Chromium Playwright navigation to localhost and 127.0.0.1 blocked with ERR_BLOCKED_BY_ADMINISTRATOR. No claim of successful browser E2E. Five Node unit tests passed. No Windows/mobile/device audio testing. Review RLS and new app_id support before syncing. The source references were unpacked and embedded HTML decoded for inspection; two original apps were not modified.


F12 → index.html, auth.js, auth-context.js, cloud.js, app.js, sw.js. Kiểm tra cú pháp và unit test core; kiểm thử Supabase email/login/logout thực tế chưa thực hiện.

V1.2: modules/sync.js + app.js + cloud.js: auto sync, conflict, account controls. Kiểm tra cú pháp và unit test core; chưa kiểm thử Supabase/browser thực tế.

V1.2.2: update detection → modules/update.js, version.json; cache isolation → sw.js, recover-cache.html; sync diagnostics → modules/app.js, modules/sync.js; automated checks → tests/update.test.js. Live browser acceptance pending.
