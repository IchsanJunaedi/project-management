# TS-KZKS-09: Pengujian Pengelolaan Konten Dasar Hukum

| Atribut | Keterangan |
|---|---|
| ID Skenario Uji | `TS-KZKS-09` |
| FR Terkait | `FR-KZKS-09` |
| Aktor | Admin |
| Use Case | `UC-09` |
| Business Requirement | `BR-05` |
| Metode Verifikasi | T, D (Uji & Demonstrasi) |
| Acuan | `SRS_calkulator_Zakat_dan_Ketaatan_Syariah_v1.0.md` (Bagian 3.2.2 &amp; 4) |

## Daftar Kasus Uji

| ID Kasus | Jenis | Prasyarat (Given) | Langkah Pengujian (When) | Hasil yang Diharapkan (Then) |
|---|---|---|---|---|
| `TC-09.1` | Positif (Tambah rujukan baru) | Admin login di panel Kelola Dasar Hukum. | Tambah rujukan lengkap (jenis sumber, judul, ringkasan, tautan, tanggal verifikasi) untuk `Wajib zakat penghasilan`, lalu simpan. | Rujukan tersimpan aktif dan tampil pada hasil perhitungan berikutnya. |
| `TC-09.2` | Negatif (Nonaktifkan rujukan aktif terakhir) | Hanya ada 1 rujukan aktif untuk suatu jenis hasil. | Admin mencoba menonaktifkan rujukan aktif terakhir tersebut. | Sistem menolak penonaktifan dan menampilkan pesan alasan. |
| `TC-09.3` | Negatif (Kolom wajib kosong) | Admin login di formulir tambah rujukan. | Kosongkan kolom Judul lalu klik Simpan. | Sistem menolak penyimpanan dan menyebut kolom yang kurang. |
