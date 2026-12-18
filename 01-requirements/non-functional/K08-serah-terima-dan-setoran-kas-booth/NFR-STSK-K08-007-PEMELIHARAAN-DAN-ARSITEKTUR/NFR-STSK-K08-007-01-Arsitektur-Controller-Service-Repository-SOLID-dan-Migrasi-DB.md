# NFR-STSK-K08-007-01: Arsitektur Controller–Service–Repository, SOLID & Migrasi DB Terversi

| Atribut | Keterangan |
|---|---|
| **ID NFR** | `NFR-STSK-K08-007-01` |
| **ID SRS Acuan** | `NFR-05`, Bab 1.6, Bab 3.6 (Batasan Desain) (`SKPL-BMTZ-K08-2026-v1.1`) |
| **Kategori** | Pemeliharaan, Observabilitas & Arsitektur (`NFR-STSK-K08-007`) |
| **Prioritas** | Tinggi (Must — sesuai `NFR-05` Bab 1.8) |
| **Status** | Draft v1.1 (Selaras `SKPL-BMTZ-K08-2026-v1.1`) |
| **Sumber FR** | Seluruh modul & layanan (`FR-01` s.d. `FR-08`, RTM Bab 5.2) |
| **Standar Acuan** | Prinsip SOLID, Layered Architecture (*Controller–Service–Repository*), CMMI-DEV v1.3 Tingkat 3 |
| **Metode Verifikasi** | **T** (Test/Uji), **I** (Inspeksi) |

---

## 1. Kebutuhan Tercatat di SRS & FR

- **Pemisahan Lapisan Arsitektur Wajib (Bab 1.6 & 3.6):**
  - Kode wajib memisahkan lapisan **Controller**, **Service**, dan **Repository** dengan **Dependency Injection** serta mematuhi prinsip **SOLID**.
  - **Logika bisnis dilarang berada di Controller** (Controller hanya menangani *routing*, validasi skema masukan/DTO, dan pemetaan respons HTTP).
  - **Query basis data dilarang berada di Service** (akses data hanya melalui antarmuka/kelas Repository).
- **Migrasi Basis Data Otomatis & Terversi (Bab 3.6):** Seluruh perubahan skema basis data (termasuk tabel `sesi_booth_ringkasan`, `serah_terima_kas`, `rincian_pecahan_kas`, `setoran_bank`, `selisih_kas`, `audit_log` dan seluruh *constraint*) wajib dikelola secara otomatis dan terversi (misalnya **Flyway**) sehingga dapat dibangun ulang dari kondisi basis data kosong hingga skema terbaru tanpa skrip manual terpisah.

---

## 2. Ukuran / Kriteria Terukur & Aturan Teknis

- **0 Pelanggaran Batas Lapisan:** Pada peninjauan kode (*code review*) dan analisis statis, 0 kelas Controller mengandung perhitungan selisih/pencocokan/aturan bisnis, dan 0 kelas Service (`BoothSessionSyncService`, `HandoverService`, `CashMatchingService`, `DepositService`, `ReconciliationService`, `DiscrepancyService`) menjalankan kueri SQL langsung tanpa melalui Repository.
- **100% Reproduksibilitas Migrasi:** Eksekusi migrasi otomatis (mis. Flyway) pada basis data kosong berjalan sukses (exit code 0) dari versi awal hingga versi terakhir secara deterministik.

---

## 3. Metode Verifikasi

- **T (Test):** Jalankan migrasi otomatis pada basis data kosong (termasuk pada *pipeline CI*) dan pastikan seluruh tabel, indeks, serta *unique constraint* (`setoran_bank.id_mutasi_bank`, dll.) terbentuk tanpa galat.
- **I (Inspeksi):** Tinjau struktur paket/kelas backend (`Controller`, `Service`, `Repository`), pemakaian Dependency Injection, dan urutan file migrasi terversi.

---

## 4. Isu Terbuka / Menunggu Finalisasi FR & Konfirmasi

- Penetapan *tech stack* implementasi final Kelompok 8 (bahasa/framework dan tool migrasi yang digunakan pada minggu konstruksi 9–16).
