# Field Validation — FR-003 Mengatur Nominal, Jadwal, dan Peruntukan

**Versi:** 1.0  
**Status:** Draft untuk Review dan Validasi Klien

> Tipe data dan aturan rinci belum ditetapkan dalam SRS/BRS. Jangan menganggap usulan di bawah sebagai keputusan implementasi.

| Field | Tipe Data | Validasi / Aturan Awal | Status |
|---|---|---|---|
| Nominal donasi | Belum ditentukan | Kelengkapan dan format diperiksa; batas minimum/maksimum belum ditetapkan. | Perlu konfirmasi: pilihan atau isian bebas, batas nilai, mata uang. |
| Jadwal/periode donasi | Belum ditentukan | Kelengkapan dan format diperiksa. | Perlu konfirmasi: daftar periode, frekuensi, tanggal mulai. |
| Peruntukan donasi | Belum ditentukan | Kelengkapan dan format diperiksa. | Perlu konfirmasi: daftar peruntukan dan pengelola daftar. |
| Pesan validasi | Teks | Pesan jelas dan membantu donatur memperbaiki isian. | Perlu konfirmasi isi dan bentuk pesan. |

## Aturan Validasi Konseptual
1. Sistem memeriksa kelengkapan bidang yang nantinya ditetapkan wajib.
2. Sistem memeriksa format nilai sesuai aturan yang nantinya disepakati.
3. Jika valid, sistem mengizinkan proses diteruskan ke FR-004.
4. Jika tidak lengkap atau tidak sesuai, sistem menolak kelanjutan proses dan menampilkan pesan perbaikan.

## Hal yang Belum Ditentukan
- Nominal minimum/maksimum, mata uang, serta pilihan nominal.
- Daftar periode/frekuensi dan tanggal mulai.
- Daftar peruntukan dan pihak pengelolanya.
- Bidang wajib serta aturan validasi rinci.
- Teks pesan kesalahan dan perilaku tombol lanjut.
