# FR-008 — Preferensi Kanal Komunikasi dan Notifikasi

**Produk:** Sistem Akun Donatur dan Bukti Donasi — Baitulmal Tazkia (BMTZ)  
**Sumber:** SRS-ID-001 v0.4 (sign-off gabungan, FR-008; prioritas Could), SRS Kelompok 2 v0.3 (draf; FR-ADBD-03), dan Workbook Proyek Kelompok 2.  
**Status dokumen fitur:** Rancangan turunan untuk tugas kelompok; rincian preferensi masih perlu divalidasi.

## User story

Sebagai **donatur yang memiliki akun**, saya ingin **mengatur preferensi kanal komunikasi yang dapat digunakan untuk menerima pesan keluar dan menentukan cara menerima bukti donasi**, sehingga **pesan terkait akun dan bukti donasi dikirim melalui kanal yang sesuai dengan preferensi serta kanal yang tersedia**.

## Ruang lingkup

- Menampilkan dan menyimpan pilihan kanal komunikasi yang didukung layanan notifikasi: email dan SMS yang telah berjalan, serta WhatsApp yang direncanakan sebagai kanal baru.
- Menentukan cara menerima bukti donasi: dikirim melalui email atau diunduh sendiri, mengikuti rancangan formulir pada SRS Kelompok 2.
- Menyediakan status kanal (tersedia/tidak tersedia) agar donatur tidak memilih kanal yang belum siap.
- Preferensi anonim tetap merupakan preferensi tampilan nama, bukan penghapusan identitas internal. Pengaturan anonim bukan fokus utama layar ini dan tidak mengubah data transaksi.
- Hanya pesan keluar. Percakapan masuk dan broadcast/kampanye pemasaran tetap di luar lingkup.

## Acceptance criteria

1. **Melihat preferensi**  
   Given donatur telah login, when membuka halaman Pengaturan Komunikasi, then sistem menampilkan preferensi tersimpan dan status kanal yang tersedia.

2. **Memilih kanal tersedia**  
   Given email atau nomor telepon telah diverifikasi dan kanal terkait aktif, when donatur memilih kanal lalu menyimpan, then sistem menyimpan pilihan untuk akun tersebut.

3. **Kanal tidak siap**  
   Given WhatsApp belum aktif atau template Meta belum disetujui, when donatur membuka pengaturan, then WhatsApp ditandai belum tersedia dan tidak dapat dipilih untuk pengiriman.

4. **Preferensi cara pengiriman bukti**  
   Given donatur memilih Email atau Unduh sendiri, when menyimpan pilihan yang valid, then sistem menyimpan cara pengiriman bukti sesuai pilihan.

5. **Kontak belum terverifikasi**  
   Given alamat email atau nomor telepon belum terverifikasi, when donatur memilih kanal yang memerlukan kontak tersebut, then sistem menolak pilihan atau meminta verifikasi terlebih dahulu; kontak terverifikasi yang lama tidak diganti sebelum verifikasi berhasil.

6. **Kegagalan penyimpanan**  
   Given layanan penyimpanan gagal, when donatur menyimpan perubahan, then sistem menampilkan pesan kegagalan dan tidak menampilkan perubahan sebagai tersimpan.

7. **Pesan keluar gagal dikirim**  
   Given pesan telah diterbitkan ke alur layanan notifikasi, when pengiriman gagal, then status gagal dapat diketahui melalui topic status pengiriman Kafka; sistem menampilkan status yang tersedia dan tidak menyatakan pesan berhasil terkirim.

8. **Batas pesan**  
   Given donatur menggunakan fitur ini, when mencoba mengirim pesan masuk atau membuat broadcast/kampanye, then fungsi tersebut tidak disediakan oleh subsistem ini.

## Alur utama

1. Donatur login dan membuka Pengaturan Komunikasi.
2. Sistem mengambil preferensi akun dan status kanal dari konfigurasi layanan.
3. Donatur memilih kanal yang tersedia dan cara pengiriman bukti.
4. Sistem memvalidasi pilihan terhadap kontak terverifikasi serta status kanal.
5. Sistem menyimpan preferensi.
6. Sistem menampilkan konfirmasi penyimpanan.

## Alur alternatif dan kegagalan

- Kontak belum diverifikasi: tampilkan instruksi verifikasi; jangan mengaktifkan kanal tersebut.
- WhatsApp belum siap: tampilkan status “Belum tersedia”; kanal tidak dapat dipilih.
- Penyimpanan gagal: tampilkan pesan galat dan pertahankan preferensi terakhir yang tersimpan.
- Pengiriman gagal: tampilkan status gagal berdasarkan status layanan notifikasi; jangan mengubahnya menjadi berhasil.

## Catatan batasan dan keputusan terbuka

- SRS kelompok v0.3 menyebut pilihan anonimitas, cara kirim bukti (Email/unduh sendiri), dan kabar program. Namun workbook menyatakan kabar berkala dan kampanye pemasaran berada di luar lingkup. Karena urutan sumber menempatkan workbook di atas dokumen terkait, fitur “kabar program” tidak dimasukkan sebagai pilihan aktif.
- Workbook menyebut email dan SMS telah berjalan; WhatsApp memerlukan aplikasi pengirim baru, API Meta, template yang disetujui Meta, dan topic Kafka status pengiriman.
- SRS kelompok menyebut pengiriman bukti email dan asumsi email aktif; dukungan kanal alternatif untuk bukti belum dipastikan. Karena itu pilihan kanal umum dan cara pengiriman bukti dibedakan.
- Prioritas FR-008 pada SRS gabungan v0.4 adalah **Could**. Ketersediaan produksi mengikuti keputusan BMTZ dan kesiapan integrasi.
