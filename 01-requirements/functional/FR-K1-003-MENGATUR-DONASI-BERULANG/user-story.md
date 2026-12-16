# User Story — FR-003 Mengatur Nominal, Jadwal, dan Peruntukan

**Organisasi:** Baitulmal Tazkia  
**Acuan:** SRS dan BRS Fitur 4 versi 1.0, tanggal acuan 14 November 2026  
**Versi:** 1.0  
**Status:** Draft untuk Review dan Validasi Klien  
**Tanggal:** 25 November 2026

## A. Identitas Kebutuhan
- **ID:** FR-003
- **Aktor utama:** Calon donatur / donatur
- **Tujuan:** Memungkinkan donatur menentukan nominal, jadwal, periode, dan peruntukan donasi berulang serta memastikan isian lengkap dan sesuai format sebelum diteruskan ke proses penyimpanan kesediaan donasi.
- **Pemicu:** Donatur memilih program yang mendukung donasi berulang dan masuk ke tahap pengaturan donasi.
- **Kondisi awal:** Program/kampanye menyediakan pilihan donasi berulang; bidang pengaturan tersedia untuk ditampilkan.
- **Prioritas usulan:** Must Have — perlu persetujuan Baitulmal Tazkia.
- **Tingkat kesulitan usulan:** 3 — Medium.

## B. User Story
Sebagai calon donatur/donatur, saya ingin mengisi atau memilih nominal, jadwal/periode, dan peruntukan donasi berulang, sehingga sistem dapat memeriksa kelengkapan dan format isian sebelum data diteruskan ke FR-004.

## C. Alur Utama
1. Donatur telah memilih program yang mendukung donasi berulang (tahap pemilihan termasuk FR-002).
2. Sistem menampilkan bidang nominal, jadwal/periode, dan peruntukan.
3. Donatur mengisi atau memilih nilai pada bidang yang tersedia.
4. Sistem memvalidasi kelengkapan dan format isian.
5. Jika data valid, sistem mengizinkan donatur melanjutkan ke FR-004.

## D. Alur Alternatif
Jika bidang wajib kosong atau format/nilai tidak sesuai:
- Sistem menolak kelanjutan proses.
- Sistem menampilkan pesan perbaikan yang dapat dipahami.
- Donatur memperbaiki isian sebelum melanjutkan.

Jenis bidang wajib, batas nilai, dan isi pesan masih perlu dikonfirmasi.

## E. Batasan Ruang Lingkup
FR-003 hanya mencakup pengisian dan validasi nominal, jadwal/periode, dan peruntukan. Pemilihan program/opsi donasi berulang termasuk FR-002. Penyimpanan kesediaan, jadwal, dan persetujuan termasuk FR-004. Pembayaran, pengingat, notifikasi, jeda, dan pembatalan berada pada FR lain.

## F. Kriteria Penerimaan
- [ ] Sistem menampilkan bidang nominal, jadwal/periode, dan peruntukan setelah donatur memilih donasi berulang.
- [ ] Donatur dapat mengisi atau memilih nilai pada bidang yang tersedia.
- [ ] Sistem memeriksa kelengkapan dan format data.
- [ ] Data valid dapat diteruskan ke FR-004.
- [ ] Data tidak valid/tidak lengkap tidak dapat diteruskan dan sistem menampilkan pesan perbaikan.

## G. NFR Terkait
- **Keamanan:** Data donatur dilindungi dari akses tidak berwenang (NFR-001).
- **Kemudahan penggunaan:** Bidang dan pesan validasi mudah dipahami (NFR-004).
- **Tampilan:** Antarmuka mengikuti navy blue dan putih (NFR-006).
- **Kinerja:** Validasi ditampilkan dalam waktu wajar; target respons belum ditetapkan.

## H. Prioritas dan Kesulitan
- **MoSCoW:** Must Have — usulan berdasarkan BR-002 dan BR-003 yang berprioritas Tinggi; perlu persetujuan klien.
- **Kesulitan:** 3 — Medium karena melibatkan beberapa input dan validasi; dapat berubah setelah aturan rinci disepakati.

## I. Hal yang Perlu Dikonfirmasi
1. Apakah nominal dipilih dari daftar atau diisi bebas? Apakah ada batas minimum dan maksimum?
2. Pilihan jadwal/periode apa saja yang tersedia dan kapan tanggal mulai ditentukan?
3. Daftar peruntukan apa saja yang dapat dipilih dan siapa pengelolanya?
4. Apakah pilihan berbeda menurut program/kampanye atau metode pembayaran?
5. Bidang mana yang wajib diisi dan bagaimana aturan validasinya?
6. Apa isi pesan kesalahan/perbaikan yang diinginkan?
7. Apakah tombol lanjut berada di akhir FR-003 dan meneruskan data ke FR-004?

## J. Status Dokumen
Draft untuk Review dan Validasi Klien; belum menjadi baseline implementasi. Nilai nominal, pilihan periode, daftar peruntukan, tipe data, dan aturan validasi rinci belum ditetapkan.
