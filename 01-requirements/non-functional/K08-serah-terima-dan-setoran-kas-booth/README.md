# [DRAFT v1.1] Spesifikasi Non-Functional Requirements (NFR) — Subsistem Serah Terima dan Setoran Kas Booth (Kelompok 8)

> **Status Dokumen:** **Draft v1.1** *(selaras penuh dengan SRS resmi `SKPL-BMTZ-K08-2026-v1.1` + dokumen aktif `FR-STKB-02`, `FR-STKB-03`, `FR-05`, dan `FR-06`; tinggal penyelarasan detail minor saat berkas `user-story.md`/`field-validation.md` untuk `FR-01`, `FR-04`, `FR-07`, dan `FR-08` di-push)*  
> **Kode Subsistem:** `K08-serah-terima-dan-setoran-kas-booth` (Modul K6 Penerimaan Donasi Luring — Baitulmal Tazkia)  
> **Sumber Acuan:**
> - **SRS Resmi Kelompok 8:** `SKPL-BMTZ-K08-2026-v1.1` (ISO/IEC/IEEE 29148:2018 — `FR-01` s.d. `FR-08`, `NFR-01` s.d. `NFR-05`, `USA-01`, `USA-02`, `IF-01` s.d. `IF-03`)
> - **Dokumen FR Aktif di Repo:**
>   - `FR-STKB-02` ([user-story.md](../../functional/K08-serah-terima-dan-setoran-kas-booth/FR-STKB-02-Serah-Terima-Kas-Tahap-1/user-story.md), [field-validation.md](../../functional/K08-serah-terima-dan-setoran-kas-booth/FR-STKB-02-Serah-Terima-Kas-Tahap-1/field-validation.md))
>   - `FR-STKB-03` ([user-story.md](../../functional/K08-serah-terima-dan-setoran-kas-booth/FR-STKB-03-Pencocokan-Uang-Tunai-Fisik/user-story.md), [field-validation.md](../../functional/K08-serah-terima-dan-setoran-kas-booth/FR-STKB-03-Pencocokan-Uang-Tunai-Fisik/field-validation.md))
>   - `FR-05` & `FR-06` ([user-story.md](../../functional/K08-serah-terima-dan-setoran-kas-booth/user-story.md), [field-validation.md](../../functional/K08-serah-terima-dan-setoran-kas-booth/field-validation.md))

---

## 1. Tujuan & Pemetaan ke SRS Resmi (`SKPL-BMTZ-K08-2026-v1.1`)

Dokumen induk ini merinci seluruh *Non-Functional Requirements* (NFR) untuk **Subsistem Serah Terima dan Setoran Kas Booth (Kelompok 8)** yang memetakan langsung seluruh kebutuhan non-fungsional pada SRS `SKPL-BMTZ-K08-2026-v1.1` (`NFR-01` s.d. `NFR-05`, `USA-01`, `USA-02`, `IF-01` s.d. `IF-03`, Bab 1.6, 3.5, 3.6, 3.7) serta penguatan validasi teknis dari dokumen aktif `FR-STKB-02`, `FR-STKB-03`, `FR-05`, dan `FR-06`.

Setiap kategori dipecah ke subdirektori terpisah dan setiap berkas butir NFR terstruktur ke dalam 4 bagian (Kebutuhan Tercatat di SRS & FR, Ukuran/Kriteria Terukur, Metode Verifikasi **T/I/D**, serta Isu Terbuka) agar siap dipetakan **1-berbanding-1** ke skenario pengujian di `02-testing/non-functional/K08-serah-terima-dan-setoran-kas-booth/`.

---

## 2. Daftar Kategori NFR

| Kode Kategori | Direktori | Cakupan ID SRS | Fokus Utama | Prioritas | Jumlah Butir |
|---|---|---|---|---|:---:|
| `NFR-STSK-K08-001` | [NFR-STSK-K08-001-KEAMANAN/](./NFR-STSK-K08-001-KEAMANAN/README.md) | `NFR-03`, `IF-03`, Bab 1.6, 3.7 | Google OIDC + TOTP, RBAC (`HTTP 403`), pemisahan tugas, wajib data sintetis (UU PDP), masking rekening, keamanan unggah bukti ≤ 5 MB | Must | 3 |
| `NFR-STSK-K08-002` | [NFR-STSK-K08-002-AKURASI-DAN-INTEGRITAS-DATA/](./NFR-STSK-K08-002-AKURASI-DAN-INTEGRITAS-DATA/README.md) | `NFR-04`, Bab 3.5, `TC-03`, `TC-06` | `id_mutasi_bank UNIQUE` atomik (`HTTP 422`), aritmetika rupiah & pecahan uang tanpa *floating-point*, konfirmasi dua pihak, anti-hapus selisih kas | Must | 3 |
| `NFR-STSK-K08-003` | [NFR-STSK-K08-003-KEANDALAN-DAN-TOLERANSI-KESALAHAN/](./NFR-STSK-K08-003-KEANDALAN-DAN-TOLERANSI-KESALAHAN/README.md) | `NFR-04`, `IF-01`, `IF-02` | Timeout API hulu ≤ 2 detik, idempotency & *retry* aman (K07/K06), transaksi ACID *rollback* 100%, dan *graceful degradation* | Must | 2 |
| `NFR-STSK-K08-004` | [NFR-STSK-K08-004-PERFORMA-DAN-KAPASITAS/](./NFR-STSK-K08-004-PERFORMA-DAN-KAPASITAS/README.md) | `NFR-01`, `NFR-02` | Respons p95 ≤ 2,0 detik (50 pengguna konkuren), kapasitas ≥ 50.000 serah terima & 200.000 audit log/tahun (degradasi ≤ 20%) | Must | 2 |
| `NFR-STSK-K08-005` | [NFR-STSK-K08-005-KEGUNAAN-DAN-AKSESIBILITAS/](./NFR-STSK-K08-005-KEGUNAAN-DAN-AKSESIBILITAS/README.md) | `USA-01`, `USA-02` | Alur mobile ≤ 3 langkah (viewport ≥ 360 px tanpa gulir horizontal), pesan Bahasa Indonesia solutif bebas *stack trace*, ringkasan & filter | Must | 2 |
| `NFR-STSK-K08-006` | [NFR-STSK-K08-006-AUDITABILITAS-DAN-INTEROPERABILITAS/](./NFR-STSK-K08-006-AUDITABILITAS-DAN-INTEROPERABILITAS/README.md) | `IF-01`, `IF-02`, Bab 1.3, 3.5, 3.6 | Audit trail *append-only* ISO 8601 WIB (retensi ≥ 5 tahun), kontrak OpenAPI v1 tanpa *cross-DB FK* (K07 & K06; tanpa kelompok hilir) | Must | 2 |
| `NFR-STSK-K08-007` | [NFR-STSK-K08-007-PEMELIHARAAN-DAN-ARSITEKTUR/](./NFR-STSK-K08-007-PEMELIHARAAN-DAN-ARSITEKTUR/README.md) | `NFR-05`, Bab 1.6, 3.6 | Arsitektur *Controller–Service–Repository* + DI & SOLID, migrasi Flyway, *health check*, *global error handler*, *unit test coverage* | Must | 2 |

**Total:** 7 Kategori, **16 Butir NFR (Draft v1.1)**.

---

## 3. Matriks Ketertelusuran (*Traceability Matrix*) ke SRS & Functional Requirement

| ID Butir NFR | ID SRS | Judul Butir NFR | Verifikasi | FR-01 | FR-02 | FR-03 | FR-04 | FR-05 | FR-06 | FR-07 | FR-08 |
|---|---|---|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| [`NFR-STSK-K08-001-01`](./NFR-STSK-K08-001-KEAMANAN/NFR-STSK-K08-001-01-Autentikasi-Otorisasi-RBAC-dan-Pemisahan-Tugas.md) | `NFR-03`, `IF-03` | Autentikasi Google OIDC, TOTP, RBAC & Pemisahan Tugas | T, I | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [`NFR-STSK-K08-001-02`](./NFR-STSK-K08-001-KEAMANAN/NFR-STSK-K08-001-02-Perlindungan-Data-Rekening-Enkripsi-dan-UU-PDP.md) | `IF-03`, Bab 1.6/3.7 | Perlindungan Rekening, Enkripsi, Data Sintetis & UU PDP | T, I | ✓ | - | - | - | ✓ | ✓ | - | ✓ |
| [`NFR-STSK-K08-001-03`](./NFR-STSK-K08-001-KEAMANAN/NFR-STSK-K08-001-03-Keamanan-Unggah-dan-Akses-Bukti-Setor.md) | `FR-05` | Keamanan Unggah, Penyimpanan & Akses Bukti Setor (≤ 5 MB) | T, I | - | - | - | - | ✓ | - | - | - |
| [`NFR-STSK-K08-002-01`](./NFR-STSK-K08-002-AKURASI-DAN-INTEGRITAS-DATA/NFR-STSK-K08-002-01-Anti-Duplikasi-Mutasi-dan-Pencocokan-Atomik.md) | `NFR-04`, Bab 3.5 | Anti-Duplikasi Mutasi (`UNIQUE`) & Pencocokan Atomik (`422`) | T, I | - | - | - | - | - | ✓ | - | - |
| [`NFR-STSK-K08-002-02`](./NFR-STSK-K08-002-AKURASI-DAN-INTEGRITAS-DATA/NFR-STSK-K08-002-02-Akurasi-Nominal-Rupiah-Pecahan-Uang-dan-Selisih-Kas.md) | Bab 3.5, `TC-03` | Akurasi Nominal Rupiah, Pecahan Uang & Selisih Kas | T, I | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [`NFR-STSK-K08-002-03`](./NFR-STSK-K08-002-AKURASI-DAN-INTEGRITAS-DATA/NFR-STSK-K08-002-03-Integritas-Siklus-Status-Konfirmasi-Dua-Pihak-dan-Larangan-Hapus.md) | `FR-02..07`, Bab 3.5 | Integritas Siklus Status, Konfirmasi Dua Pihak & Anti-Hapus | T, I | - | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [`NFR-STSK-K08-003-01`](./NFR-STSK-K08-003-KEANDALAN-DAN-TOLERANSI-KESALAHAN/NFR-STSK-K08-003-01-Idempotency-dan-Retry-Integrasi-API-Hulu.md) | `IF-01`, `IF-02` | Idempotency, Timeout ≤ 2s & Retry Integrasi API Hulu | T, I | ✓ | - | - | - | - | ✓ | - | - |
| [`NFR-STSK-K08-003-02`](./NFR-STSK-K08-003-KEANDALAN-DAN-TOLERANSI-KESALAHAN/NFR-STSK-K08-003-02-Atomisitas-Penyimpanan-dan-Penanganan-Galat-Terkendali.md) | `NFR-04` | Atomisitas Transaksi ACID (*Rollback* 100%) & Isolasi Galat | T, D | ✓ | ✓ | - | ✓ | ✓ | ✓ | ✓ | ✓ |
| [`NFR-STSK-K08-004-01`](./NFR-STSK-K08-004-PERFORMA-DAN-KAPASITAS/NFR-STSK-K08-004-01-Waktu-Respons-Antarmuka-Unggah-Bukti-dan-Pencocokan.md) | `NFR-01` | Waktu Respons Transaksi p95 ≤ 2,0s (50 User) & Unggah Bukti | T | - | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [`NFR-STSK-K08-004-02`](./NFR-STSK-K08-004-PERFORMA-DAN-KAPASITAS/NFR-STSK-K08-004-02-Kapasitas-Data-Konkurensi-dan-Performa-Rekap-Rekonsiliasi.md) | `NFR-02` | Kapasitas 50.000 Transaksi & 200.000 Audit Log/Tahun | T | ✓ | ✓ | - | ✓ | ✓ | ✓ | ✓ | ✓ |
| [`NFR-STSK-K08-005-01`](./NFR-STSK-K08-005-KEGUNAAN-DAN-AKSESIBILITAS/NFR-STSK-K08-005-01-Kejelasan-Status-Filter-dan-Ringkasan-Sebelum-Simpan.md) | `FR-02..08` | Kejelasan Status, Filter & Ringkasan Sebelum Simpan | T, D | - | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [`NFR-STSK-K08-005-02`](./NFR-STSK-K08-005-KEGUNAAN-DAN-AKSESIBILITAS/NFR-STSK-K08-005-02-Validasi-Inline-Pesan-Jelas-dan-Lokalisasi-Indonesia.md) | `USA-01`, `USA-02` | Alur 3 Langkah Mobile (≥ 360px), Validasi & Bahasa Indonesia | T, I, D | - | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [`NFR-STSK-K08-006-01`](./NFR-STSK-K08-006-AUDITABILITAS-DAN-INTEROPERABILITAS/NFR-STSK-K08-006-01-Jejak-Audit-Append-Only-Permanen-dan-Rekap-Rekonsiliasi.md) | `FR-08`, Bab 3.5 | Jejak Audit *Append-Only* (Retensi ≥ 5 Thn) & Rekap | T, I | - | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [`NFR-STSK-K08-006-02`](./NFR-STSK-K08-006-AUDITABILITAS-DAN-INTEROPERABILITAS/NFR-STSK-K08-006-02-Kontrak-API-Otonom-Lintas-Subsistem-K07-dan-K06.md) | `IF-01`, `IF-02`, Bab 1.3 | Kontrak OpenAPI v1 Otonom (K07 & K06; Tanpa Hilir) | T, I | ✓ | - | - | - | ✓ | ✓ | - | ✓ |
| [`NFR-STSK-K08-007-01`](./NFR-STSK-K08-007-PEMELIHARAAN-DAN-ARSITEKTUR/NFR-STSK-K08-007-01-Arsitektur-Controller-Service-Repository-SOLID-dan-Migrasi-DB.md) | `NFR-05`, Bab 3.6 | Arsitektur *Controller–Service–Repository*, SOLID & Migrasi DB | T, I | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| [`NFR-STSK-K08-007-02`](./NFR-STSK-K08-007-PEMELIHARAAN-DAN-ARSITEKTUR/NFR-STSK-K08-007-02-Health-Check-Global-Error-Handler-dan-Cakupan-Unit-Test.md) | `NFR-05`, `USA-02` | *Health Check*, *Global Error Handler* & *Unit Test Coverage* | T, I | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |

---

## 4. Ringkasan Isu Terbuka & Tindak Lanjut

1. **Kelengkapan Berkas Detail FR di Repo:** Berkas `user-story.md`, `field-validation.md`, `bpmn.xml`, dan `ui-mockup` untuk **`FR-01`**, **`FR-04`**, **`FR-07`**, dan **`FR-08`** masih perlu dilengkapi di folder `01-requirements/functional/K08-serah-terima-dan-setoran-kas-booth/` agar 100% sinkron dengan SRS `SKPL-BMTZ-K08-2026-v1.1` (`FR-STKB-02`, `FR-STKB-03`, `FR-05`, dan `FR-06` sudah tersedia).
2. **Penyelarasan Enum Status & Nama Peran:** Penyatuan istilah antara `SKPL-BMTZ-K08-2026-v1.1` (`MENUNGGU_REKONSILIASI_MUTASI`, `TERCOCOKKAN`, *Bagian Keuangan BMTZ*, *Pimpinan/Auditor*) dan dokumen aktif `FR-05`/`FR-06` (`Draft`, `Menunggu Mutasi`, `Cocok`, `Perlu Pemeriksaan`, `Ditolak`, `Dibatalkan`, *Petugas Keuangan*, *Supervisor*).
3. **Kontrak OpenAPI v1 Lintas Kelompok:** Pengesahan kontrak resmi `IF-01` bersama **Kelompok 7** (target minggu 5, `ASM-01`) dan `IF-02` bersama **Kelompok 6** (`ASM-02`).
4. **Kandidat Change Request (Di Luar Baseline Awal):** `CR-01` (penggabungan otomatis beberapa sesi booth ke satu tiket setor kolektif) dan `CR-02` (notifikasi keterlambatan setoran via *n8n*) dicatat terpisah dan tidak masuk lingkup NFR baseline.
