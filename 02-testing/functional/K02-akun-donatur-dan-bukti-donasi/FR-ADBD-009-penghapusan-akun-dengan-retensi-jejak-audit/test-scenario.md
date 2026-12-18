# TS-ADBD-009 Test Scenario Penghapusan Akun dengan Retensi Jejak Audit (FR-ADBD-009)

Status: DRAF. Dasar: acceptance criteria pada `user-story.md` dan aturan validasi pada `field-validation.md`. Kolom "Hasil aktual" dan "Status uji" diisi saat pengujian. Data uji: data sintetis.

| ID | Teknik | Skenario | Hasil diharapkan | Hasil aktual | Status uji |
|---|---|---|---|---|---|
| TS-ADBD-009-01 | Benar (Right) | Donatur yang sudah login memilih menu hapus akun | Sistem menampilkan daftar data yang dihapus dan data yang tetap disimpan | | Belum diuji |
| TS-ADBD-009-02 | Kebalikan (Inverse) | Donatur tidak mencentang `paham_dampak` lalu mencoba melanjutkan penghapusan | Ditolak dengan pesan wajib mencentang pernyataan pemahaman dampak | | Belum diuji |
| TS-ADBD-009-03 | Benar (Right) | Donatur mencentang `paham_dampak` dan konfirmasi ulang berhasil (OTP valid atau token Google valid milik akun aktif) | Identitas login dihapus, relasi diputus, semua sesi ditutup, akun tidak bisa dipakai masuk | | Belum diuji |
| TS-ADBD-009-04 | Kebalikan (Inverse) | Konfirmasi ulang gagal karena `kode_otp` salah/kedaluwarsa atau `id_token_google` tidak sah/akun berbeda | Ditolak dengan pesan gagal konfirmasi; akun, relasi, dan sesi tidak berubah | | Belum diuji |
| TS-ADBD-009-05 | Kebalikan (Inverse) | Simulasi penyimpanan log audit gagal saat memproses penghapusan akun | Penghapusan dibatalkan; akun dan relasi tetap utuh | | Belum diuji |
| TS-ADBD-009-06 | Silang (Cross-check) | Memeriksa catatan donasi di K01 dan bukti donasi yang sudah terbit setelah akun dihapus | Jumlah dan isi catatan donasi di K01 serta bukti donasi lama tetap sama | | Belum diuji |
| TS-ADBD-009-07 | Kebalikan (Inverse) | Pengguna mendaftar lagi memakai nomor telepon atau akun Google yang sama setelah penghapusan | Terbentuk akun baru; penyatuan lama tidak dipakai otomatis | | Belum diuji |
| TS-ADBD-009-08 | Batas (Boundary) | Mengirim `kode_otp` 5 digit, 6 digit sah, 7 digit, serta OTP berusia > 5 menit | Hanya 6 digit valid dalam batas waktu yang diterima; selain itu ditolak | | Belum diuji |
| TS-ADBD-009-09 | Silang (Cross-check) | Memeriksa isi entri log audit penghapusan akun | Log audit tercatat tanpa memuat nilai `kode_otp` maupun token | | Belum diuji |
