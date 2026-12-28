# NFR-K09-S5: RBAC & Kontrol Akses Endpoint Internal / Lintas Scope
- **Kategori:** Security
- **Referensi TS:** `FR-UMUM-01` (`TS-UMUM01-010`), `FR-K9-005` (`TC-K9-005-009`, `010`, `013-020`)
- **Kebutuhan:**
  - Endpoint internal wajib menolak permintaan tanpa token atau token kedaluwarsa dengan `HTTP 401 Unauthorized`.
  - Akses di luar peran/scope wajib ditolak di sisi server dengan `HTTP 403 Forbidden` (meski DOM/URL dimanipulasi).
- **Kriteria Penerimaan:** 100% penolakan server-side untuk kasus `401` dan `403`.
