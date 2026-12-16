# User Story — HIDDEN-FR Rekapitulasi Tahunan Pembayaran Zakat

**ID Requirement:** HIDDEN-FR  
**Nama Fitur:** Rekapitulasi Tahunan Pembayaran Zakat untuk Administrasi Perpajakan  
**Modul:** Akun Donatur dan Bukti Pembayaran Zakat  
**Status:** Usulan / Belum Disetujui  
**Prioritas:** Menunggu Konfirmasi

## 1. User Story

Sebagai donatur yang terdaftar, saya ingin melihat dan mengunduh rekapitulasi tahunan transaksi pembayaran zakat yang berhasil pada tahun tertentu, sehingga saya dapat mengetahui total kontribusi zakat tahunan saya dan menggunakan dokumen tersebut sebagai informasi pendukung untuk keperluan administrasi perpajakan.

## 2. Deskripsi Fitur

Fitur ini memungkinkan donatur yang telah terdaftar untuk melihat dan mengunduh ringkasan transaksi pembayaran zakat yang berhasil dalam satu tahun kalender tertentu.

Sistem mengambil data transaksi donasi dari subsistem Penerimaan Donasi melalui API yang telah diotorisasi. Data yang diperoleh akan divalidasi dan disaring agar hanya mencakup transaksi dengan status berhasil yang telah dikonfirmasi.

Selanjutnya, sistem menghitung jumlah seluruh transaksi berhasil dan total nominal pembayaran zakat selama tahun yang dipilih.

Dokumen rekapitulasi tahunan memuat nomor referensi transaksi, tanggal transaksi, alokasi donasi, nominal transaksi, jumlah transaksi berhasil, dan total kontribusi zakat selama satu tahun.

Dokumen ini ditujukan sebagai informasi pendukung administrasi perpajakan. Dokumen tersebut bukan merupakan bukti potong pajak resmi dan tidak menjamin bahwa pembayaran zakat dapat dikurangkan dari kewajiban pajak.

## 3. Kriteria Penerimaan (Acceptance Criteria)

### AC-01 — Autentikasi Donatur

- Donatur harus masuk ke dalam aplikasi sebelum dapat mengakses fitur rekapitulasi tahunan.
- Donatur hanya dapat mengakses data transaksi pembayaran zakat miliknya sendiri.
- Sistem harus menolak akses tidak sah terhadap data transaksi milik donatur lain.

### AC-02 — Pemilihan Periode Tahunan

- Donatur dapat memilih tahun kalender untuk membuat rekapitulasi tahunan.
- Sistem harus memvalidasi tahun yang dipilih.
- Periode laporan mencakup tanggal 1 Januari sampai dengan 31 Desember pada tahun yang dipilih.
- Sistem harus menolak tahun yang tidak valid atau tidak didukung.

### AC-03 — Pengambilan Data Transaksi

- Sistem mengambil data transaksi dari subsistem Penerimaan Donasi melalui API yang telah diotorisasi.
- Sistem menggunakan identitas akun donatur yang sedang masuk untuk mengambil data transaksi yang sesuai.
- Sistem tidak boleh mengandalkan salinan data transaksi yang sudah kedaluwarsa atau dikelola secara terpisah.
- Data transaksi yang diperoleh harus divalidasi sebelum diproses.

### AC-04 — Validasi Transaksi

- Hanya transaksi dengan status berhasil yang telah dikonfirmasi yang dapat dimasukkan ke dalam rekapitulasi.
- Transaksi dengan status tertunda, gagal, dan dibatalkan tidak boleh dimasukkan.
- Pemetaan status transaksi harus mengikuti kesepakatan yang ditentukan dalam kontrak API.
- Transaksi di luar periode laporan yang dipilih harus dikecualikan.

### AC-05 — Perhitungan Rekapitulasi Tahunan

- Sistem menampilkan tahun laporan yang dipilih.
- Sistem menampilkan detail transaksi yang memenuhi kriteria.
- Sistem menghitung jumlah transaksi berhasil yang unik.
- Sistem menghitung total nominal pembayaran zakat yang berhasil.
- Sistem harus mencegah transaksi duplikat agar tidak dihitung lebih dari satu kali.
- Total tahunan harus sesuai dengan hasil penjumlahan seluruh transaksi yang ditampilkan.
- Sistem menampilkan pemberitahuan apabila tidak ditemukan transaksi yang memenuhi kriteria.

### AC-06 — Pembuatan dan Pengunduhan Dokumen

- Donatur dapat mengunduh dokumen rekapitulasi tahunan.
- Dokumen yang diunduh harus memuat informasi yang sama dengan informasi yang ditampilkan pada website.
- Dokumen harus mencantumkan tahun laporan yang dipilih dan tanggal pembuatan dokumen.
- Dokumen harus mencantumkan keterangan bahwa dokumen tersebut merupakan rekapitulasi pembayaran zakat tahunan dan bukan bukti potong pajak resmi.
- Format dokumen harus mengikuti format yang telah disetujui oleh pihak BMTZ.

### AC-07 — Penanganan Kesalahan API

- Sistem menampilkan pemberitahuan kesalahan apabila API Penerimaan Donasi tidak dapat diakses.
- Sistem tidak boleh menghasilkan dokumen yang tidak akurat berdasarkan data transaksi yang tidak lengkap atau belum terverifikasi.
- Sistem tidak boleh menampilkan data cache yang sudah kedaluwarsa seolah-olah merupakan rekapitulasi terbaru.
- Donatur dapat mencoba kembali permintaan setelah layanan API tersedia.

### AC-08 — Privasi dan Keamanan Data

- Donatur hanya dapat mengakses rekapitulasi tahunan miliknya sendiri.
- Sistem harus menerapkan mekanisme autentikasi dan otorisasi.
- Identitas akun harus diperoleh dari sesi pengguna yang telah terautentikasi.
- Sistem hanya menampilkan informasi transaksi yang relevan.

## 4. Skenario Utama (Main Success Scenario)

1. Donatur masuk ke dalam aplikasi.
2. Donatur membuka halaman Rekapitulasi Tahunan Pembayaran Zakat.
3. Sistem menampilkan pilihan tahun yang tersedia.
4. Donatur memilih tahun kalender yang diinginkan.
5. Sistem mengambil data transaksi milik donatur melalui API Penerimaan Donasi.
6. Sistem memvalidasi data transaksi yang diperoleh.
7. Sistem menyaring transaksi yang memiliki status berhasil dan telah dikonfirmasi.
8. Sistem menghapus transaksi duplikat berdasarkan nomor referensi transaksi.
9. Sistem menghitung jumlah transaksi berhasil dan total pembayaran zakat tahunan.
10. Sistem menampilkan hasil rekapitulasi tahunan.
11. Donatur memilih tombol Unduh.
12. Sistem membuat dan menyediakan dokumen rekapitulasi tahunan untuk diunduh.

## 5. Skenario Alternatif dan Pengecualian

### A. Tidak Ada Transaksi Berhasil

1. Donatur memilih tahun laporan.
2. Sistem mengambil data transaksi.
3. Sistem tidak menemukan transaksi dengan status berhasil.
4. Sistem menampilkan pemberitahuan bahwa tidak terdapat transaksi yang memenuhi kriteria.
5. Sistem tidak membuat dokumen yang dapat memberikan informasi menyesatkan.

### B. Layanan API Mengalami Gangguan

1. Donatur meminta rekapitulasi tahunan.
2. API Penerimaan Donasi tidak dapat diakses atau memberikan respons yang tidak valid.
3. Sistem menghentikan proses pembuatan dokumen.
4. Sistem menampilkan pemberitahuan mengenai gangguan layanan.
5. Donatur dapat mencoba kembali permintaan di lain waktu.

### C. Tahun Laporan Tidak Valid

1. Donatur memilih tahun yang tidak valid atau tidak didukung.
2. Sistem memvalidasi tahun yang dipilih.
3. Sistem menolak pilihan tersebut.
4. Sistem meminta donatur memilih tahun yang valid.

### D. Akses Tidak Sah

1. Seorang donatur mencoba mengakses data transaksi milik donatur lain.
2. Sistem memvalidasi identitas akun yang sedang masuk.
3. Sistem mendeteksi adanya akses yang tidak sah.
4. Sistem menolak permintaan dan mencegah data ditampilkan maupun diunduh.

## 6. Aturan Bisnis (Business Rules)

- Fitur hanya dapat digunakan oleh donatur yang telah terautentikasi.
- Rekapitulasi tahunan dibuat untuk satu tahun kalender dalam satu kali proses.
- Hanya transaksi pembayaran zakat dengan status berhasil yang telah dikonfirmasi yang dapat dimasukkan.
- Data transaksi harus berasal dari API Penerimaan Donasi yang telah diotorisasi.
- Nomor referensi transaksi harus unik untuk mencegah perhitungan ganda.
- Total pembayaran zakat tahunan dihitung hanya berdasarkan transaksi yang memenuhi kriteria.
- Sistem tidak boleh membuat dokumen berdasarkan data transaksi yang tidak lengkap atau belum terverifikasi.
- Rekapitulasi tahunan tidak boleh dinyatakan sebagai bukti potong pajak resmi.
- Format akhir dokumen dan persyaratan administrasi perpajakan harus mendapatkan persetujuan dari pihak BMTZ yang berwenang.

## 7. Asumsi dan Hal yang Perlu Dikonfirmasi

Hal-hal berikut masih memerlukan pembahasan dan konfirmasi lebih lanjut:

- Kontrak API antara subsistem Akun Donatur dan subsistem Penerimaan Donasi.
- Status transaksi yang secara resmi dikategorikan sebagai berhasil.
- Kategori zakat yang akan dimasukkan ke dalam rekapitulasi tahunan.
- Ketentuan periode laporan dan zona waktu yang digunakan.
- Batas maksimal tahun transaksi historis yang dapat dipilih.
- Format dokumen yang dibutuhkan, misalnya PDF.
- Informasi identitas donatur yang harus dicantumkan dalam dokumen.
- Kebutuhan tanda tangan institusi, validasi, atau stempel resmi.
- Kesesuaian format dokumen dengan persyaratan administrasi perpajakan yang dituju.
- Waktu respons API, mekanisme pagination, mekanisme percobaan ulang, dan batas maksimal volume transaksi.
- Jangka waktu penyimpanan dokumen dan kebutuhan audit.

## 8. Batasan Ruang Lingkup (Scope Limitation)

Fitur ini hanya menyediakan ringkasan tahunan atas catatan pembayaran zakat yang berhasil.

Fitur ini tidak mencakup:

- Pembuatan bukti potong pajak resmi.
- Jaminan bahwa pembayaran zakat dapat mengurangi kewajiban pajak.
- Penggantian dokumen resmi yang diwajibkan oleh otoritas perpajakan.
- Perubahan terhadap transaksi pembayaran donasi yang sudah ada.
- Pembuatan basis data transaksi independen di luar subsistem Penerimaan Donasi.
- Penentuan kelayakan perpajakan masing-masing donatur.

## 9. Status Requirement

**USULAN — BELUM DISETUJUI / BELUM DITETAPKAN SEBAGAI BASELINE**

Hidden-FR ini merupakan usulan fitur tambahan yang belum memperoleh persetujuan resmi dari pemangku kepentingan proyek terkait.

Requirement ini belum boleh dianggap sebagai kebutuhan fungsional yang telah disetujui atau wajib diimplementasikan sebelum proses persetujuan selesai.vv