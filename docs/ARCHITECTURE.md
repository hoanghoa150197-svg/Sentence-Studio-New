# Technical Plan / Architecture
ES modules, static HTML/CSS, no build step. No server required for core.
- core.js: domain model, tokenization, shuffle, session transitions, normalization, CSV.
- seed.js: initial datasets from 2 Excel files.
- storage.js: validation, storage namespaces, backup.
- speech.js: speech adapter and cancellation generation.
- xlsx.js: local ZIP/OOXML reader (first sheet only).
- cloud.js: optional Supabase auth/read/CAS, separate app id.
- app.js: view rendering and event handlers; depends on the above modules. Dynamic imports for XLSX/cloud.
- sw.js: caches local static assets; no cloud cache.
Data model: state -> en/zh -> lessons -> items (id,text,phon,meaning,topic,custom), selected ids, settings, session, stats, ratings. One session per lesson; topic filter sets scope. No mutation of existing Word Studio storage keys. Cloud sync is manual, not automatic merge.
ADR-01: One bilingual web app, separate namespaces by language. ADR-02: exact reference checking, no AI dependency. ADR-03: local-first, optional cloud. ADR-04: use Intl.Segmenter plus manual override, not character-only. ADR-05: revision CAS instead of unconditional remote overwrite.


V1.1: auth.js → cloud.js → auth-context.js → dynamic import app.js sau getUser thành công. HTML mặc định hidden/inert; đăng xuất khóa giao diện và tải lại.
