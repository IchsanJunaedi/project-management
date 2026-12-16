# User Story — FR-002 Memilih Donasi Berulang

Sebagai calon donatur/donatur, saya ingin memilih opsi donasi berulang ketika program/kampanye mendukung dan opsi diaktifkan agar saya dapat melanjutkan ke pengaturan donasi.

## Ruang lingkup
- Sistem memeriksa dukungan dan aktivasi opsi donasi berulang.
- Opsi hanya ditampilkan jika didukung dan aktif.
- Pemilihan nominal, jadwal/periode, dan peruntukan berada di FR-003.
- Penyimpanan kesediaan donasi dan jadwal berada di FR-004.

## Alur utama
1. Donatur membuka halaman kampanye (FR-001).
2. Sistem menampilkan opsi donasi yang tersedia.
3. Sistem memeriksa dukungan program/kampanye dan status aktivasi.
4. Sistem menampilkan pilihan donasi berulang jika tersedia.
5. Donatur memilih opsi donasi berulang.
6. Sistem melanjutkan ke pengaturan donasi (FR-003).

## Alur alternatif
Jika program atau metode pembayaran tidak mendukung, sistem tidak menawarkan pilihan donasi berulang dan memberikan penjelasan. Isi penjelasan dan langkah lanjut perlu dikonfirmasi.

## Kriteria penerimaan
- Opsi hanya dapat dilanjutkan jika konfigurasi program mendukung.
- Opsi hanya ditampilkan jika didukung dan aktif.
- Donatur dapat memilih opsi yang ditampilkan dan menuju FR-003.
- Jika tidak didukung, opsi tidak ditawarkan dan penjelasan diberikan.
