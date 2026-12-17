# TS-KZKS-08: Pengujian Registrasi dan Login Pengguna

| Atribut | Keterangan |
|---|---|
| ID Skenario Uji | `TS-KZKS-08` |
| FR Terkait | `FR-KZKS-08` |
| Aktor | Muzaki, Admin, Ahli syariah |
| Use Case | `UC-07` |
| Business Requirement | `BR-01` |
| Metode Verifikasi | T, I (Uji & Inspeksi) |
| Acuan | `SRS_calkulator_Zakat_dan_Ketaatan_Syariah_v1.0.md` (Bagian 3.2.2 &amp; 4) |

## Daftar Kasus Uji

| ID Kasus | Jenis | Prasyarat (Given) | Langkah Pengujian (When) | Hasil yang Diharapkan (Then) |
|---|---|---|---|---|
| `TC-08.1` | Positif (Registrasi Muzaki baru) | Email belum terdaftar. | Daftar menggunakan email valid dan kata sandi >= 8 karakter serta centang persetujuan. | Akun dibuat, hash kata sandi tersimpan di basis data, dan tautan verifikasi dikirim. |
| `TC-08.2` | Negatif (Email duplikat) | Email sudah terdaftar sebelumnya. | Lakukan registrasi ulang menggunakan email yang sama. | Sistem menolak dengan pesan `Email sudah terdaftar`. |
| `TC-08.3` | Negatif (Kata sandi salah) | Akun aktif sudah terdaftar. | Login dengan email terdaftar dan kata sandi salah. | Sistem menampilkan pesan umum `Email atau kata sandi salah` tanpa membocorkan bagian yang salah. |
| `TC-08.4` | Negatif (Akun dinonaktifkan) | Akun berstatus nonaktif. | Pemilik akun mencoba login. | Sistem menolak proses login. |
