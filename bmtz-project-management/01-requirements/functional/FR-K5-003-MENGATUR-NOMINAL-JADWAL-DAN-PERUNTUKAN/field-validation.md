# Field Validation — FR-003: Mengatur Nominal, Jadwal, dan Peruntukan

> Aturan di bawah adalah validasi awal sesuai FR-003. Nilai dan aturan rinci belum ditetapkan di SRS/BRS.

| Field | Tipe data | Validasi / aturan awal | Status |
|---|---|---|---|
| Nominal donasi | Belum ditentukan | Kelengkapan dan format diperiksa; batas minimum/maksimum belum ditetapkan | Perlu konfirmasi |
| Jadwal/periode donasi | Belum ditentukan | Kelengkapan dan format diperiksa | Perlu konfirmasi |
| Peruntukan donasi | Belum ditentukan | Kelengkapan dan format diperiksa | Perlu konfirmasi |
| Pesan validasi | Teks | Jelas dan membantu donatur memperbaiki isian | Perlu konfirmasi |

## Perilaku validasi
- Jika data lengkap dan formatnya valid: izinkan donatur melanjutkan ke FR-004.
- Jika bidang wajib kosong atau format/nilai tidak sesuai: tahan proses dan tampilkan pesan perbaikan.
- Setelah data diperbaiki: validasi dapat dilakukan kembali.

## Catatan
Belum ditentukan apakah nominal berupa pilihan atau isian bebas, batas nominal, pilihan periode, tanggal mulai, daftar peruntukan, serta bidang mana yang wajib diisi.
