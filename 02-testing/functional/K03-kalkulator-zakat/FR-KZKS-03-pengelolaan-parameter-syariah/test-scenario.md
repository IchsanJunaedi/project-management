# TS-KZKS-03: Pengujian Pengelolaan Parameter Syariah

| Atribut | Keterangan |
|---|---|
| ID Skenario Uji | `TS-KZKS-03` |
| FR Terkait | `FR-KZKS-03` |
| Aktor | Admin |
| Use Case | `UC-08` |
| Business Requirement | `BR-04` |
| Metode Verifikasi | T, D (Uji & Demonstrasi) |
| Acuan | `SRS_calkulator_Zakat_dan_Ketaatan_Syariah_v1.0.md` (Bagian 3.2.2 &amp; 4) |

## Daftar Kasus Uji

| ID Kasus | Jenis | Prasyarat (Given) | Langkah Pengujian (When) | Hasil yang Diharapkan (Then) |
|---|---|---|---|---|
| `TC-03.1` | Positif (Ubah harga emas berlaku hari ini) | Login sebagai Admin; harga emas saat ini Rp1.500.000. | Ubah harga emas menjadi Rp1.600.000 dengan tanggal berlaku hari ini dan alasan terisi, lalu simpan. | Perhitungan berikutnya memakai nisab Rp136.000.000 dan riwayat perhitungan lama tidak berubah. |
| `TC-03.2` | Negatif (Masukan tidak valid) | Login sebagai Admin. | Masukkan harga emas 0, negatif, atau huruf, lalu klik Simpan. | Sistem menolak dengan pesan `Harga harus lebih dari 0`. |
| `TC-03.3` | Tanggal berlaku masa depan | Admin menyimpan parameter baru dengan tanggal berlaku masa depan. | Lakukan perhitungan sebelum tanggal berlaku tiba. | Sistem masih menggunakan nilai parameter lama. |
| `TC-03.4` | Pembatasan akses peran (RBAC) | Login sebagai Muzaki (bukan Admin). | Akses halaman atau endpoint API pengelolaan parameter. | Sistem menolak permintaan dengan kode HTTP `403 Forbidden`. |
