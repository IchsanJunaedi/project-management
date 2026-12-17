# [DRAFT v1.1] Daftar Pengujian Non-Functional Requirements (NFR Testing) — Kelompok 8

> **Kode Subsistem:** `K08-serah-terima-dan-setoran-kas-booth` (Serah Terima dan Setoran Kas Booth — Baitulmal Tazkia)  
> **Sumber Acuan:** [01-requirements/non-functional/K08-serah-terima-dan-setoran-kas-booth/README.md](../../../01-requirements/non-functional/K08-serah-terima-dan-setoran-kas-booth/README.md) dan SRS `SKPL-BMTZ-K08-2026-v1.1`

Dokumen ini merupakan indeks skenario pengujian non-fungsional untuk **Subsistem Serah Terima dan Setoran Kas Booth (Kelompok 8)**, memetakan setiap butir NFR dengan rasio **1-berbanding-1** (total **16 skenario uji** dalam **7 kategori**).

---

## Metode Verifikasi

- **T (Test / Uji):** Pengujian otomatis atau manual (unit test, integration test, load test `k6`/JMeter, contract test, security test) terhadap perilaku dan metrik sistem.
- **I (Inspeksi):** Peninjauan kode, skrip migrasi DB, konfigurasi keamanan (`OIDC`/`TOTP`/`RBAC`), header TLS, atau laporan pipeline CI.
- **D (Demonstrasi):** Simulasi langsung bersama pengguna/stakeholder (UAT mobile 3 langkah, penanganan gangguan layanan hulu, dan kejelasan UI).

---

## Struktur Folder & Daftar Skenario Uji

| Kategori | Cakupan Skenario | NFR Terkait | ID SRS / TC Acuan | Jumlah |
|---|---|---|---|:---:|
| `NFR-STSK-K08-001-KEAMANAN/` | [`TS-STSK-K08-001-01`](./NFR-STSK-K08-001-KEAMANAN/TS-STSK-K08-001-01-Autentikasi-Otorisasi-RBAC-dan-Pemisahan-Tugas.md), [`02`](./NFR-STSK-K08-001-KEAMANAN/TS-STSK-K08-001-02-Perlindungan-Data-Rekening-Enkripsi-dan-UU-PDP.md), [`03`](./NFR-STSK-K08-001-KEAMANAN/TS-STSK-K08-001-03-Keamanan-Unggah-dan-Akses-Bukti-Setor.md) | `NFR-STSK-K08-001-01` s.d. `03` | `NFR-03`, `IF-03`, `TC-05`, `TC-08` | 3 |
| `NFR-STSK-K08-002-AKURASI-DAN-INTEGRITAS-DATA/` | [`TS-STSK-K08-002-01`](./NFR-STSK-K08-002-AKURASI-DAN-INTEGRITAS-DATA/TS-STSK-K08-002-01-Anti-Duplikasi-Mutasi-dan-Pencocokan-Atomik.md), [`02`](./NFR-STSK-K08-002-AKURASI-DAN-INTEGRITAS-DATA/TS-STSK-K08-002-02-Akurasi-Nominal-Rupiah-Pecahan-Uang-dan-Selisih-Kas.md), [`03`](./NFR-STSK-K08-002-AKURASI-DAN-INTEGRITAS-DATA/TS-STSK-K08-002-03-Integritas-Siklus-Status-Konfirmasi-Dua-Pihak-dan-Larangan-Hapus.md) | `NFR-STSK-K08-002-01` s.d. `03` | `NFR-04`, `TC-02`, `TC-03`, `TC-04`, `TC-06`, `TC-07` | 3 |
| `NFR-STSK-K08-003-KEANDALAN-DAN-TOLERANSI-KESALAHAN/` | [`TS-STSK-K08-003-01`](./NFR-STSK-K08-003-KEANDALAN-DAN-TOLERANSI-KESALAHAN/TS-STSK-K08-003-01-Idempotency-dan-Retry-Integrasi-API-Hulu.md), [`02`](./NFR-STSK-K08-003-KEANDALAN-DAN-TOLERANSI-KESALAHAN/TS-STSK-K08-003-02-Atomisitas-Penyimpanan-dan-Penanganan-Galat-Terkendali.md) | `NFR-STSK-K08-003-01` s.d. `02` | `NFR-04`, `IF-01`, `IF-02`, `TC-01` | 2 |
| `NFR-STSK-K08-004-PERFORMA-DAN-KAPASITAS/` | [`TS-STSK-K08-004-01`](./NFR-STSK-K08-004-PERFORMA-DAN-KAPASITAS/TS-STSK-K08-004-01-Waktu-Respons-Antarmuka-Unggah-Bukti-dan-Pencocokan.md), [`02`](./NFR-STSK-K08-004-PERFORMA-DAN-KAPASITAS/TS-STSK-K08-004-02-Kapasitas-Data-Konkurensi-dan-Performa-Rekap-Rekonsiliasi.md) | `NFR-STSK-K08-004-01` s.d. `02` | `NFR-01`, `NFR-02` | 2 |
| `NFR-STSK-K08-005-KEGUNAAN-DAN-AKSESIBILITAS/` | [`TS-STSK-K08-005-01`](./NFR-STSK-K08-005-KEGUNAAN-DAN-AKSESIBILITAS/TS-STSK-K08-005-01-Kejelasan-Status-Filter-dan-Ringkasan-Sebelum-Simpan.md), [`02`](./NFR-STSK-K08-005-KEGUNAAN-DAN-AKSESIBILITAS/TS-STSK-K08-005-02-Validasi-Inline-Pesan-Jelas-dan-Lokalisasi-Indonesia.md) | `NFR-STSK-K08-005-01` s.d. `02` | `USA-01`, `USA-02` | 2 |
| `NFR-STSK-K08-006-AUDITABILITAS-DAN-INTEROPERABILITAS/` | [`TS-STSK-K08-006-01`](./NFR-STSK-K08-006-AUDITABILITAS-DAN-INTEROPERABILITAS/TS-STSK-K08-006-01-Jejak-Audit-Append-Only-Permanen-dan-Rekap-Rekonsiliasi.md), [`02`](./NFR-STSK-K08-006-AUDITABILITAS-DAN-INTEROPERABILITAS/TS-STSK-K08-006-02-Kontrak-API-Otonom-Lintas-Subsistem-K07-dan-K06.md) | `NFR-STSK-K08-006-01` s.d. `02` | `IF-01`, `IF-02`, `TC-01`, `TC-06`, `TC-08` | 2 |
| `NFR-STSK-K08-007-PEMELIHARAAN-DAN-ARSITEKTUR/` | [`TS-STSK-K08-007-01`](./NFR-STSK-K08-007-PEMELIHARAAN-DAN-ARSITEKTUR/TS-STSK-K08-007-01-Arsitektur-Controller-Service-Repository-SOLID-dan-Migrasi-DB.md), [`02`](./NFR-STSK-K08-007-PEMELIHARAAN-DAN-ARSITEKTUR/TS-STSK-K08-007-02-Health-Check-Global-Error-Handler-dan-Cakupan-Unit-Test.md) | `NFR-STSK-K08-007-01` s.d. `02` | `NFR-05`, `USA-02` | 2 |
