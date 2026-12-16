# Field Validation — FR-002: Memilih Donasi Berulang

> SRS Draft v0.2 belum menetapkan field dan tipe data rinci. Nama berikut adalah informasi konseptual, bukan nama kolom basis data.

| Informasi / field konseptual | Tipe data | Validasi berdasarkan FR | Status |
|---|---|---|---|
| Dukungan donasi berulang pada program/kampanye | Belum ditentukan | Pilihan hanya dapat dilanjutkan jika didukung konfigurasi program | Perlu konfirmasi |
| Aktivasi opsi donasi berulang | Belum ditentukan | Opsi harus dalam kondisi aktif | Perlu konfirmasi |
| Dukungan metode pembayaran | Belum ditentukan | Aturannya belum ditetapkan | Perlu konfirmasi |
| Pilihan donasi berulang oleh donatur | Belum ditentukan | Hanya dapat dipilih jika opsi tersedia | Perlu konfirmasi; penyimpanan pilihan ada di FR-004 |

## Perilaku validasi / kondisi
- Program mendukung dan opsi aktif: tampilkan pilihan donasi berulang.
- Program/kampanye atau metode pembayaran tidak mendukung: jangan tawarkan pilihan donasi berulang dan tampilkan penjelasan.
- Setelah donatur memilih: lanjutkan ke proses pengaturan donasi (FR-003).

## Catatan
Cara pemeriksaan dukungan, sumber konfigurasi, daftar metode pembayaran, dan teks penjelasan belum diputuskan.
