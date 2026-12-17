# TS-KZKS-06: Pengujian Cek Ketaatan Syariah

| Atribut | Keterangan |
|---|---|
| ID Skenario Uji | `TS-KZKS-06` |
| FR Terkait | `FR-KZKS-06` |
| Aktor | Muzaki |
| Use Case | `UC-04` |
| Business Requirement | `BR-02, BR-03` |
| Metode Verifikasi | T (Uji) |
| Acuan | `SRS_calkulator_Zakat_dan_Ketaatan_Syariah_v1.0.md` (Bagian 3.2.2 &amp; 4) |

## Daftar Kasus Uji

| ID Kasus | Jenis | Prasyarat (Given) | Langkah Pengujian (When) | Hasil yang Diharapkan (Then) |
|---|---|---|---|---|
| `TC-06.1` | Positif (Semua aturan R-01 s.d. R-06 lulus) | Perhitungan maal valid, harga emas diperbarui 5 hari lalu, dan versi rumus berstatus `Disahkan`. | Jalankan perhitungan dan periksa bagian cek ketaatan syariah. | Status `Sesuai` tampil dan seluruh enam aturan (`R-01` s.d. `R-06`) tercatat lulus. |
| `TC-06.2` | Gagal R-05 (Batas usia harga > 30 hari) | Harga emas terakhir diperbarui 31 atau 45 hari lalu (batas bawaan 30 hari). | Jalankan perhitungan zakat. | Status `Perlu Ditinjau` tampil dengan alasan `Harga emas belum diperbarui lebih dari 30 hari`. |
| `TC-06.3` | Gagal R-03 (Jenis harta tidak dikenal) | Pengguna memilih jenis harta `lainnya`. | Jalankan perhitungan dan lihat hasil. | Status `Perlu Ditinjau` tampil dengan alasan `R-03`. |
| `TC-06.4` | Gagal R-02 (Tanggal mulai haul kosong) | Pengguna menghitung zakat maal dengan tanggal mulai haul kosong. | Jalankan perhitungan. | Status `Perlu Ditinjau` tampil dengan alasan `R-02` dan hasil tidak dinyatakan wajib. |
| `TC-06.5` | Gagal R-06 (Belum ada rumus Disahkan) | Tidak ada versi rumus berstatus `Disahkan`. | Jalankan perhitungan dan lihat hasil. | Status `Perlu Ditinjau` tampil dengan alasan `R-06`. |
