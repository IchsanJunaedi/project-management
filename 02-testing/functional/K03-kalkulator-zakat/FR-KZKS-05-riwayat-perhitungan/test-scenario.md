# TS-KZKS-05: Pengujian Riwayat Perhitungan

| Atribut | Keterangan |
|---|---|
| ID Skenario Uji | `TS-KZKS-05` |
| FR Terkait | `FR-KZKS-05` |
| Aktor | Muzaki (login) |
| Use Case | `UC-06` |
| Business Requirement | `BR-01` |
| Metode Verifikasi | T, D (Uji & Demonstrasi) |
| Acuan | `SRS_calkulator_Zakat_dan_Ketaatan_Syariah_v1.0.md` (Bagian 3.2.2 &amp; 4) |

## Daftar Kasus Uji

| ID Kasus | Jenis | Prasyarat (Given) | Langkah Pengujian (When) | Hasil yang Diharapkan (Then) |
|---|---|---|---|---|
| `TC-05.1` | Positif (Tampil urutan terbaru) | Muzaki login dan memiliki 3 riwayat perhitungan. | Buka halaman Riwayat. | 3 entri tampil memuat tanggal, jenis zakat, status, dan nominal zakat dengan urutan terbaru di atas. |
| `TC-05.2` | Pengguna tanpa login | Pengguna belum login. | Lakukan perhitungan zakat. | Hasil tampil tetapi tidak tersimpan ke riwayat, dan sistem menawarkan masuk untuk menyimpan. |
| `TC-05.3` | Isolasi data antar pengguna | Pengguna A dan B masing-masing memiliki riwayat. | Login sebagai pengguna A dan buka Riwayat. | Hanya riwayat milik pengguna A yang tampil; data B tidak muncul. |
| `TC-05.4` | Snapshot parameter pada riwayat lama | Pengguna A memiliki riwayat lama, lalu Admin mengubah harga emas. | Buka detail entri riwayat lama milik pengguna A. | Rincian perhitungan tetap menggunakan harga emas saat perhitungan tersebut dibuat. |
