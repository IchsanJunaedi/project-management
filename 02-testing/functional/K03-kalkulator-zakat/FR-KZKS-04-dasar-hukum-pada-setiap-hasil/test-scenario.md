# TS-KZKS-04: Pengujian Dasar Hukum pada Setiap Hasil

| Atribut | Keterangan |
|---|---|
| ID Skenario Uji | `TS-KZKS-04` |
| FR Terkait | `FR-KZKS-04` |
| Aktor | Muzaki |
| Use Case | `UC-03` |
| Business Requirement | `BR-05` |
| Metode Verifikasi | T, D (Uji & Demonstrasi) |
| Acuan | `SRS_calkulator_Zakat_dan_Ketaatan_Syariah_v1.0.md` (Bagian 3.2.2 &amp; 4) |

## Daftar Kasus Uji

| ID Kasus | Jenis | Prasyarat (Given) | Langkah Pengujian (When) | Hasil yang Diharapkan (Then) |
|---|---|---|---|---|
| `TC-04.1` | Positif (Rujukan aktif tersedia) | Terdapat minimal 1 rujukan aktif untuk jenis hasil `Wajib zakat` penghasilan. | Lakukan perhitungan zakat penghasilan hingga tampil hasil `Wajib zakat`. | Minimal 1 rujukan aktif tampil lengkap dengan jenis sumber, judul/nomor rujukan, ringkasan, dan tanggal verifikasi. |
| `TC-04.2` | Fallback (Belum ada rujukan aktif) | Tidak ada rujukan aktif untuk suatu jenis hasil. | Lakukan perhitungan yang menghasilkan jenis hasil tersebut. | Hasil perhitungan tetap tampil dengan keterangan `Dasar hukum belum tersedia` dan kejadian dicatat. |
| `TC-04.3` | Rujukan dinonaktifkan | Admin menonaktifkan salah satu rujukan dasar hukum. | Lakukan perhitungan baru pada jenis hasil terkait. | Rujukan yang dinonaktifkan tidak muncul pada hasil perhitungan. |
