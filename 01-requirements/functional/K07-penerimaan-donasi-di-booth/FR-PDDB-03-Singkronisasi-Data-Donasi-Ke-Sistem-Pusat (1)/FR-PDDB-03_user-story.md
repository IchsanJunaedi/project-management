# FR-PDDB-03 — Sinkronisasi Data Donasi ke Sistem Pusat

| Informasi | Keterangan |
|---|---|
| ID Requirement | FR-PDDB-03 (di dokumen requirement: FR-003) |
| Subsistem | Penerimaan Donasi Luring — Baitulmaal Tazkia (BMTZ) |
| Referensi | SRS BMTZ-SRS-OFFLINE-001 v1.1.0; pemetaan SRS Master FR-006, FR-007, FR-008; kandidat KP-04 dan KP-05 |
| Modul | TBD |
| Prioritas | TBD |
| Status | Draft |

## 1. Deskripsi

Donasi yang dicatat di perangkat petugas booth saat luring harus dapat dikirim ke sistem pusat ketika koneksi internet tersedia. Pengiriman berjalan otomatis, dapat dipicu manual, menampilkan status jaringan dan antrean, serta mencoba ulang jika gagal. Data tidak boleh hilang selama belum dikonfirmasi diterima sistem pusat.

Penanganan data yang terkirim lebih dari satu kali ada di **FR-PDDB-04**. Penerbitan bukti donasi resmi di luar subsistem ini.

## 2. Aktor

| Aktor | Peran dalam FR ini | Status |
|---|---|---|
| Petugas Booth | Memantau status, menekan sinkronisasi manual, mencoba ulang | Perlu konfirmasi kewenangan |
| Aplikasi Perangkat | Menyimpan antrean, mendeteksi koneksi, mengirim dan mengulang | — |
| Sistem Pusat | Menerima, memvalidasi, menyimpan, dan membalas hasil per donasi | Perlu konfirmasi integrasi |
| Penanggung Jawab Booth | Menerima laporan jika sinkronisasi gagal berulang | Perlu konfirmasi keberadaan peran |

## 3. Prakondisi

1. Petugas sudah login dan ada sesi booth yang terbuka atau sudah ditutup tetapi masih punya donasi belum terkirim.
2. Ada minimal satu donasi tersimpan di perangkat dengan status `PENDING` atau `FAILED`.
3. Setiap donasi sudah memiliki `idempotency_key` dan nomor rujukan lokal (dibuat saat pencatatan, FR-PDDB-01).

## 4. Status Donasi dalam Antrean

| Status | Arti | Tampil sebagai |
|---|---|---|
| `PENDING` | Tersimpan di perangkat, belum dikirim | Menunggu koneksi |
| `SENDING` | Sedang dikirim dalam satu batch | Mengirim… |
| `SYNCED` | Sistem pusat sudah mengonfirmasi menerima | Terkirim |
| `FAILED` | Gagal kirim karena jaringan, timeout, atau server; masih akan dicoba ulang | Gagal kirim, coba lagi |
| `REJECTED` | Ditolak sistem pusat karena data tidak valid; tidak dicoba otomatis | Ditolak |
| `DUPLICATE` / `CONFLICT` | Hasil penanganan duplikat, lihat FR-PDDB-04 | Duplikat / Perlu ditinjau |

## 5. User Story

### US-PDDB-03-01 — Sinkronisasi otomatis saat koneksi pulih

**Sebagai** Petugas Booth, **saya ingin** donasi yang tersimpan di perangkat terkirim otomatis ke sistem pusat saat koneksi tersedia, **agar** saya tidak perlu mengirim satu per satu dan data pusat selalu terbarui.

**Kriteria penerimaan**
1. **Diberikan** ada donasi `PENDING` dan perangkat kembali terhubung, **ketika** koneksi stabil terdeteksi, **maka** pengiriman dimulai otomatis tanpa aksi petugas, dari donasi tertua (urutan waktu catat).
2. Donasi berubah menjadi `SYNCED` hanya setelah sistem pusat membalas bahwa donasi diterima.
3. **Diberikan** sinkronisasi sedang berjalan, **ketika** petugas mencatat donasi baru, **maka** pencatatan tetap berjalan dan donasi baru masuk antrean.
4. **Diberikan** semua donasi terkirim, **maka** jumlah antrean menjadi 0 dan tampil pesan "Sinkronisasi selesai. N donasi terkirim."
5. **Diberikan** aplikasi ditutup atau daya perangkat mati saat pengiriman, **maka** donasi yang belum terkonfirmasi tetap tersimpan dan statusnya kembali `PENDING`.

### US-PDDB-03-02 — Memantau status jaringan dan antrean (KP-04)

**Sebagai** Petugas Booth, **saya ingin** melihat status jaringan dan isi antrean sinkronisasi, **agar** saya tahu donasi mana yang sudah dan belum sampai ke sistem pusat.

**Kriteria penerimaan**
1. Indikator **Online / Luring** selalu tampil di header dan berubah dalam waktu singkat (usulan: ≤ 5 detik) setelah koneksi berubah.
2. Header menampilkan jumlah donasi yang belum terkirim.
3. Halaman Sinkronisasi menampilkan: jumlah antrean, jumlah gagal, waktu sinkronisasi terakhir yang berhasil, serta daftar donasi dengan nomor rujukan, nominal, metode, jam catat, dan status.
4. Donasi `FAILED` dan `REJECTED` ditandai warna berbeda dari yang menunggu.

### US-PDDB-03-03 — Sinkronisasi manual

**Sebagai** Petugas Booth, **saya ingin** menekan tombol "Sinkronkan sekarang", **agar** saya dapat memastikan data terkirim sebelum menutup sesi atau meninggalkan booth.

**Kriteria penerimaan**
1. Tombol aktif hanya jika perangkat online dan antrean tidak kosong.
2. **Diberikan** perangkat luring, **ketika** petugas menekan tombol, **maka** tampil pesan "Tidak ada koneksi. Data tetap aman di perangkat." dan tidak ada pengiriman.
3. Selama proses berjalan tombol nonaktif (mencegah dua proses sekaligus) dan tampil progres "Mengirim X dari Y".
4. Setelah selesai tampil ringkasan: berapa diterima, duplikat, ditolak, dan gagal.

### US-PDDB-03-04 — Percobaan ulang otomatis untuk pengiriman gagal (KP-05)

**Sebagai** Petugas Booth, **saya ingin** sistem mencoba ulang pengiriman yang gagal, **agar** gangguan sesaat tidak membuat saya mengulang pekerjaan.

**Kriteria penerimaan**
1. **Diberikan** pengiriman gagal karena koneksi terputus, timeout, atau galat server (5xx), **maka** donasi berstatus `FAILED`, tetap di antrean, dan dijadwalkan dicoba ulang.
2. Jeda antar percobaan bertahap (usulan: 30 detik, 1, 2, 5, 10 menit) dengan batas maksimal percobaan (usulan: 5 kali).
3. Setiap percobaan ulang memakai `idempotency_key` yang sama dengan pengiriman pertama sehingga tidak membuat data ganda (lihat FR-PDDB-04).
4. Jumlah percobaan, waktu percobaan terakhir, dan penyebab gagal tercatat per donasi.
5. **Diberikan** batas percobaan habis, **maka** tampil tanda "Perlu tindakan" dan saran: coba lagi manual atau lapor ke Penanggung Jawab Booth. Data tidak dihapus.

### US-PDDB-03-05 — Coba lagi manual dan melihat penyebab gagal

**Sebagai** Petugas Booth, **saya ingin** melihat penyebab gagal dan mencoba ulang donasi tertentu, **agar** saya bisa menangani masalah tanpa menunggu jadwal otomatis.

**Kriteria penerimaan**
1. Setiap baris `FAILED` menampilkan penyebab dalam bahasa yang mudah dipahami (misalnya "Server tidak merespons").
2. Tombol "Coba lagi" per baris mengirim ulang donasi itu saja; aktif hanya saat online.
3. Hasil coba lagi langsung memperbarui status baris tersebut.

### US-PDDB-03-06 — Donasi ditolak sistem pusat

**Sebagai** Petugas Booth, **saya ingin** tahu jika sistem pusat menolak suatu donasi karena datanya tidak valid, **agar** masalahnya bisa dilaporkan dan diperbaiki, bukan dicoba berulang tanpa hasil.

**Kriteria penerimaan**
1. Donasi yang ditolak (kesalahan validasi 4xx) berstatus `REJECTED`, tidak dicoba ulang otomatis, dan tidak dihapus dari perangkat.
2. Alasan penolakan ditampilkan (kode dan pesan singkat).
3. Donasi `REJECTED` ikut tampil di ringkasan penutupan sebagai "belum tersinkron" sampai ditangani. Cara penanganannya perlu dikonfirmasi.

### US-PDDB-03-07 — Peringatan belum tersinkron saat menutup sesi

**Sebagai** Petugas Booth, **saya ingin** diberi tahu bila masih ada donasi belum terkirim saat menutup sesi, **agar** saya tahu ringkasan penutupan belum final.

**Kriteria penerimaan**
1. Layar tutup sesi menampilkan jumlah donasi belum tersinkron dan tombol "Sinkronkan dulu".
2. Sesi tetap dapat ditutup walau masih ada antrean (usulan; perlu konfirmasi), dan ringkasan diperbarui setelah sinkronisasi selesai.
3. Perhitungan ringkasan per metode pembayaran adalah cakupan FR-PDDB-06.

## 6. Aturan Bisnis (usulan)

| ID | Aturan |
|---|---|
| BR-003-01 | Donasi tidak boleh dihapus dari perangkat sebelum sistem pusat mengonfirmasi menerima. |
| BR-003-02 | Pengiriman mengikuti urutan waktu catat (tertua lebih dulu). |
| BR-003-03 | Setiap pengiriman dan pengiriman ulang untuk donasi yang sama memakai `idempotency_key` yang sama. |
| BR-003-04 | Kegagalan jaringan dan galat server dicoba ulang otomatis; penolakan validasi tidak. |
| BR-003-05 | Sinkronisasi tidak menghalangi pencatatan donasi baru. |
| BR-003-06 | Hasil sinkronisasi (waktu, jumlah percobaan, penyebab gagal) tercatat per donasi. |

## 7. Di Luar Cakupan FR Ini

- Pencatatan donasi di perangkat (FR-PDDB-01) dan pengelolaan sesi (FR-PDDB-02).
- Penanganan kiriman ganda dan konflik data (FR-PDDB-04).
- Tanda terima sementara (FR-PDDB-05) dan ringkasan penutupan (FR-PDDB-06).
- Bukti donasi resmi (subsistem Akun Donatur dan Bukti Donasi).
- Serah terima dan selisih kas.

## 8. Skenario Pengujian

| ID | Skenario | Hasil yang diharapkan |
|---|---|---|
| TS-003-01 | 3 donasi `PENDING`, koneksi pulih | Ketiganya terkirim otomatis, status `SYNCED`, antrean 0 |
| TS-003-02 | Tekan "Sinkronkan sekarang" saat luring | Pesan tidak ada koneksi, data tetap `PENDING` |
| TS-003-03 | Koneksi putus di tengah batch | Donasi terkonfirmasi `SYNCED`, sisanya kembali `PENDING`/`FAILED`, tidak ada yang hilang |
| TS-003-04 | Server timeout 3 kali lalu pulih | Dicoba ulang bertahap dengan key sama; akhirnya `SYNCED`; tidak ada data ganda |
| TS-003-05 | Timeout melewati batas percobaan | Status `FAILED` + "Perlu tindakan"; data tetap ada |
| TS-003-06 | Sistem pusat menolak donasi (nominal tidak valid) | `REJECTED` dengan alasan; tidak dicoba otomatis |
| TS-003-07 | Aplikasi ditutup paksa saat mengirim | Setelah dibuka, donasi belum terkonfirmasi tetap tersimpan dan dikirim ulang |
| TS-003-08 | Catat donasi baru saat sinkronisasi berjalan | Donasi baru masuk antrean, proses tidak terganggu |
| TS-003-09 | Tutup sesi dengan 2 donasi belum terkirim | Peringatan tampil; ringkasan diperbarui setelah sinkron |

## 9. Hal yang Perlu Dikonfirmasi

1. Jeda dan batas percobaan ulang (angka di atas hanya usulan).
2. Ukuran batch pengiriman dan apakah pengiriman satu per satu atau per kelompok.
3. Apakah sesi boleh ditutup saat masih ada donasi belum tersinkron.
4. Cara menangani donasi `REJECTED` dan siapa yang berwenang.
5. Kewenangan petugas dan Penanggung Jawab Booth untuk sinkronisasi manual dan coba lagi.
6. Kontrak integrasi dengan sistem pusat (format permintaan dan respons, autentikasi).
7. Apakah data pribadi donatur di perangkat dihapus setelah `SYNCED` (terkait SRS Master FR-014).
