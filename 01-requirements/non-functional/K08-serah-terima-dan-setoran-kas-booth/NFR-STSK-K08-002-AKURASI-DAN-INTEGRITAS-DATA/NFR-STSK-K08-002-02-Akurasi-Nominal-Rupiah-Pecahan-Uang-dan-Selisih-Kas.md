# NFR-STSK-K08-002-02: Akurasi Nominal Rupiah, Pecahan Uang & Perhitungan Selisih

| Atribut | Keterangan |
|---|---|
| **ID NFR** | `NFR-STSK-K08-002-02` |
| **ID SRS Acuan** | Bab 3.2 (`FR-02`, `FR-03`, `FR-04`, `FR-06`), Bab 3.5 (`rincian_pecahan_kas`), `TC-03` (`SKPL-BMTZ-K08-2026-v1.1`) |
| **Kategori** | Akurasi & Integritas Data (`NFR-STSK-K08-002`) |
| **Prioritas** | Tinggi (Must) |
| **Status** | Draft v1.1 (Selaras `SKPL-BMTZ-K08-2026-v1.1` & `FR-05`/`FR-06`) |
| **Sumber FR** | `FR-01` s.d. `FR-08` (`field-validation.md` Bagian A, C, D; `TC-03`) |
| **Standar Acuan** | Integritas Akuntansi Keuangan (Exact Fixed-Point / Integer Arithmetic) |
| **Metode Verifikasi** | **T** (Test/Uji), **I** (Inspeksi) |

---

## 1. Kebutuhan Tercatat di SRS & FR

- **Larangan *Floating-Point* pada Nominal Keuangan (`field-validation.md` Bagian D):** Seluruh nominal setoran, pecahan uang, mutasi, dan selisih wajib disimpan dengan tipe `DECIMAL` atau `INTEGER` rupiah — **bukan** *floating-point*.
- **Invarian Rincian Pecahan Uang (Bab 3.5 & 3.9, `FR-02`, `FR-03`, `FR-04`):**
  - Setiap baris `rincian_pecahan_kas` menyimpan `nominal_pecahan`, `jumlah_lembar_keping`, dan `subtotal` (`nominal_pecahan × jumlah_lembar_keping`).
  - Total seluruh `subtotal` pada `rincian_pecahan_kas` **wajib sama persis** dengan `nominal_total` pada `serah_terima_kas` (contoh payload Bab 3.9: `18 × 100.000 + 13 × 50.000 = 2.450.000`).
- **Deteksi Selisih Otomatis (`FR-03`, `TC-03`):** Perbandingan otomatis `total_fisik` terhadap `total_tunai_tercatat` sesi booth menetapkan `SESUAI` bila sama, atau `SELISIH` beserta besarnya selisih lebih/kurang secara otomatis (contoh `TC-03`: sesi `Rp 2.500.000` vs fisik `Rp 2.450.000` → selisih kurang `Rp 50.000`).
- **Aturan Pencocokan Mutasi Kredit (`FR-06` Bagian C):** Hanya mutasi masuk/kredit (`Amount > 0`) dengan rekening tujuan & nominal cocok persis yang dapat dipasangkan; selisih biaya bank tidak boleh memakai toleransi tersembunyi; kandidat ganda/ambigu wajib masuk `Perlu Pemeriksaan`.

---

## 2. Ukuran / Kriteria Terukur & Aturan Teknis

- **0 Kesalahan Pembulatan (Selisih Matematis = Rp0):** Seluruh perhitungan subtotal pecahan, selisih kas, nominal setoran, dan agregasi rekap rekonsiliasi (`FR-08`) memiliki akurasi **100%** menggunakan `BIGINT` / `DECIMAL(18,2)`.
- **Validasi Input Pecahan & Nominal:** `nominal_setor > 0`, `jumlah_lembar_keping >= 0` (bilangan bulat), dan `nominal_pecahan` berasal dari daftar pecahan Rupiah sah; ketidakcocokan antara `total_fisik` payload dan penjumlahan `rincian_pecahan` di server wajib ditolak (`HTTP 422`).
- **Integritas Master Rekening (`FR-05`):** Nama bank, nomor rekening, dan pemilik rekening otomatis mengikuti master rekening aktif (tidak diketik bebas).

---

## 3. Metode Verifikasi

- **T (Test):** Jalankan `TC-03` (sesi Rp 2.500.000 vs fisik Rp 2.450.000 → selisih kurang Rp 50.000), uji skenario selisih lebih & pas Rp0, uji manipulasi `total_fisik` tidak cocok dengan penjumlahan `rincian_pecahan`, serta uji mutasi debit dan nominal selisih Rp1 pada `FR-06`.
- **I (Inspeksi):** Verifikasi skema migrasi DB dan kelas domain (`SerahTerimaKas`, `RincianPecahanKas`, `SetoranBank`, `MutasiRekening`) bebas dari tipe `float`/`double`.

---

## 4. Isu Terbuka / Menunggu Finalisasi FR & Konfirmasi

- Daftar baku denominasi pecahan uang Rupiah (kertas & koin) yang ditampilkan pada UI `FR-02`/`FR-04` (menunggu `field-validation.md` Modul 1).
- Rentang toleransi hari tanggal setoran vs mutasi dan aturan resmi bila ada biaya administrasi bank pada `FR-06`.
