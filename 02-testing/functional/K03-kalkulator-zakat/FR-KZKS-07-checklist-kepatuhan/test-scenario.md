# TS-KZKS-07: Pengujian Checklist Kepatuhan dan Panduan Penyaluran

| Atribut | Keterangan |
|---|---|
| ID Skenario Uji | `TS-KZKS-07` |
| FR Terkait | `FR-KZKS-07` |
| Aktor | Muzaki |
| Use Case | `UC-05` |
| Business Requirement | `BR-03` |
| Metode Verifikasi | T, D (Uji & Demonstrasi) |
| Acuan | `SRS_calkulator_Zakat_dan_Ketaatan_Syariah_v1.0.md` (Bagian 3.2.2 &amp; 4) |

## Daftar Kasus Uji

| ID Kasus | Jenis | Prasyarat (Given) | Langkah Pengujian (When) | Hasil yang Diharapkan (Then) |
|---|---|---|---|---|
| `TC-07.1` | Positif (Status Wajib zakat) | Hasil perhitungan berstatus `Wajib zakat`. | Lihat bagian Checklist Kepatuhan pada halaman hasil. | Checklist 3 langkah (`Hitung`, `Bayar`, `Salurkan ke lembaga resmi`) tampil dengan langkah `Hitung` otomatis tercentang selesai. |
| `TC-07.2` | Simpan progres pengguna login | Muzaki login dan hasil berstatus `Wajib zakat`. | Tandai langkah `Bayar`, lalu muat ulang atau buka kembali halaman. | Progres `2 dari 3 (67%)` tetap tersimpan. |
| `TC-07.3` | Status Belum wajib zakat | Hasil perhitungan berstatus `Belum wajib zakat`. | Lihat halaman hasil. | Checklist kepatuhan tidak tampil, namun panduan penyaluran umum tetap dapat dibuka. |
