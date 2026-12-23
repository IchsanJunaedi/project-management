# TS-ADBD-006 Test Scenario Penyatuan Donasi Lintas Kanal Bertingkat dan Antrean Konfirmasi (FR-ADBD-006)

Status: DRAF. Dasar: acceptance criteria pada `user-story.md` dan aturan validasi pada `field-validation.md`. Kolom "Hasil aktual" dan "Status uji" diisi saat pengujian. Data uji: data sintetis.

| ID | Teknik | Skenario | Hasil diharapkan | Hasil aktual | Status uji |
|---|---|---|---|---|---|
| TS-ADBD-006-01 | Benar (Right) | Donasi dari K01 diterima dengan `email` atau `nomor_telepon` yang sama persis dengan kontak terverifikasi satu akun | Donasi disatukan otomatis dan `dasar_kecocokan` disimpan | | Belum diuji |
| TS-ADBD-006-02 | Kebalikan (Inverse) | Donasi diterima dengan `nomor_telepon` sama tetapi kontak pada akun belum diverifikasi | Donasi tidak disatukan otomatis | | Belum diuji |
| TS-ADBD-006-03 | Benar (Right) | Data donasi hanya mirip (nama serupa dan sebagian kontak sama) atau satu kontak cocok dengan dua akun | Donasi masuk ke antrean konfirmasi | | Belum diuji |
| TS-ADBD-006-04 | Benar (Right) | Item di antrean dikonfirmasi donatur ("Ya, donasi saya") atau diputuskan petugas ("Satukan" dengan alasan valid) | Donasi disatukan ke akun dan log audit tercatat | | Belum diuji |
| TS-ADBD-006-05 | Kebalikan (Inverse) | Item di antrean dinyatakan berbeda oleh donatur ("Bukan") atau ditolak petugas ("Tolak" dengan alasan valid) | Donasi tetap terpisah dari akun dan alasan keputusan tercatat | | Belum diuji |
| TS-ADBD-006-06 | Kebalikan (Inverse) | Mencoba menyatukan atau mengonfirmasi donasi yang sudah disatukan ke akun lain | Ditolak dengan pesan "Donasi sudah disatukan ke akun lain." | | Belum diuji |
| TS-ADBD-006-07 | Kebalikan (Inverse) | Petugas membatalkan penyatuan yang keliru dengan mengisi `alasan_batal` yang valid | Donasi dilepas dari riwayat akun dan log pembatalan tercatat | | Belum diuji |
| TS-ADBD-006-08 | Batas (Boundary) | Mengisi `alasan` / `alasan_batal` 0 karakter (kosong), 1 karakter, 500 karakter, dan 501 karakter | 1 dan 500 karakter diterima; kosong dan 501 karakter ditolak | | Belum diuji |
| TS-ADBD-006-09 | Batas (Boundary) | Petugas membatalkan `id_penyatuan` yang sudah berstatus dibatalkan | Ditolak dengan pesan "Penyatuan sudah dibatalkan. Muat ulang halaman." | | Belum diuji |
| TS-ADBD-006-10 | Silang (Cross-check) | Membandingkan catatan donasi pada modul K01 sebelum dan sesudah penyatuan serta pembatalan di K02 | Catatan donasi K01 tetap utuh dan tidak berubah; K02 hanya mengelola relasi | | Belum diuji |
