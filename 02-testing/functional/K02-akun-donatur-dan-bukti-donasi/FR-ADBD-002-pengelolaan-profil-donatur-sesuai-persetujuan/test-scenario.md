# TS-ADBD-002 Test Scenario Pengelolaan Profil Donatur Sesuai Persetujuan (FR-ADBD-002)

Status: DRAF. Dasar: acceptance criteria pada `user-story.md` dan aturan validasi pada `field-validation.md`. Kolom "Hasil aktual" dan "Status uji" diisi saat pengujian. Data uji: data sintetis.

| ID | Teknik | Skenario | Hasil diharapkan | Hasil aktual | Status uji |
|---|---|---|---|---|---|
| TS-ADBD-002-01 | Benar (Right) | Donatur membuka halaman profil saat persetujuan data versi terbaru belum diberikan | Halaman persetujuan data tampil lebih dulu sebelum data profil | | Belum diuji |
| TS-ADBD-002-02 | Benar (Right) | Donatur mencentang persetujuan data (`persetujuan_data = true`) lalu melanjutkan | Versi dan waktu persetujuan tercatat; halaman profil tampil | | Belum diuji |
| TS-ADBD-002-03 | Kebalikan (Inverse) | Donatur tidak mencentang persetujuan data lalu mencoba melanjutkan | Ditolak dengan pesan wajib mencentang; data profil tidak diproses | | Belum diuji |
| TS-ADBD-002-04 | Benar (Right) | Donatur mengubah alamat dengan isian valid lalu menyimpan | Perubahan tersimpan dan tercatat (field, waktu, pelaku) | | Belum diuji |
| TS-ADBD-002-05 | Kebalikan (Inverse) | Donatur mengosongkan `nama_lengkap` lalu menyimpan | Ditolak dengan pesan galat per field; data profil lama tetap | | Belum diuji |
| TS-ADBD-002-06 | Benar (Right) | Donatur mengganti `email` atau `nomor_telepon` lalu memasukkan `kode_otp` 6 digit yang benar | Kontak baru tersimpan sebagai terverifikasi | | Belum diuji |
| TS-ADBD-002-07 | Kebalikan (Inverse) | Donatur mengganti kontak lalu memasukkan `kode_otp` salah atau kedaluwarsa (> 5 menit) | Ditolak dengan pesan galat OTP; kontak lama tetap berlaku | | Belum diuji |
| TS-ADBD-002-08 | Kebalikan (Inverse) | Donatur mengisi `email` atau `nomor_telepon` yang sudah dipakai akun lain lalu menyimpan | Ditolak dengan pesan kontak tidak valid atau sudah dipakai | | Belum diuji |
| TS-ADBD-002-09 | Batas (Boundary) | Mengisi `nama_lengkap` 100 vs 101 karakter dan `alamat` 255 vs 256 karakter | 100 dan 255 karakter diterima; 101 dan 256 karakter ditolak | | Belum diuji |
| TS-ADBD-002-10 | Batas (Boundary) | Mengisi `nomor_telepon` 7 digit, 8 digit, 15 digit, dan 16 digit | 8 dan 15 digit diterima; 7 dan 16 digit ditolak | | Belum diuji |
| TS-ADBD-002-11 | Batas (Boundary) | Memasukkan OTP salah hingga 5 kali dan meminta kirim ulang OTP ke-4 dalam 15 menit | Ditolak sesuai batas percobaan dan batas kirim ulang (`[USULAN]`) | | Belum diuji |
| TS-ADBD-002-12 | Silang (Cross-check) | Membandingkan profil tersimpan dengan bukti donasi yang sudah terbit sebelum perubahan profil | Profil memuat data terbaru, sedangkan bukti donasi lama tetap tidak berubah | | Belum diuji |
