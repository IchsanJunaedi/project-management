# NFR-Security — K06 BMTZ

## 1. Informasi Dokumen

| Informasi | Keterangan |
|---|---|
| Modul | K06 — Kanal Pembayaran Digital dan Settlement |
| Organisasi | Baitulmal Tazkia (BMTZ) |
| Tim | Kelompok 6 — STMIK Tazkia |
| Kategori | Security (Keamanan) |
| Status | Draf usulan untuk validasi dan konfirmasi BMTZ |
| Acuan | SRS K06 — FR-001 s.d. FR-015 |

## 2. Tujuan

Dokumen ini menetapkan kebutuhan non-fungsional terkait keamanan Modul K06. Persyaratan berfokus pada pembatasan akses pengguna dan layanan, perlindungan komunikasi serta kredensial, validasi callback Payment Gateway Artivisi, dan perlindungan data donatur.

Persyaratan yang secara langsung diturunkan dari kriteria penerimaan SRS ditandai pada kolom **Dasar**. Rincian teknis yang belum ditetapkan dalam SRS merupakan usulan dan perlu dikonfirmasi bersama BMTZ serta pihak terkait.

## 3. Daftar Security Requirements

| ID | Kebutuhan Non-Fungsional | Dasar | Prioritas |
|---|---|---|---|
| NFR-SEC-001 | Sistem harus mewajibkan autentikasi terhadap setiap pengguna dan layanan yang mengakses fitur atau API Modul K06. Permintaan tanpa kredensial yang valid harus ditolak. | Usulan berdasarkan FR-005 dan FR-012 | Must have |
| NFR-SEC-002 | Sistem harus menerapkan otorisasi berbasis peran (*Role-Based Access Control/RBAC*). Pengguna hanya dapat menjalankan fungsi sesuai kewenangannya. Sebagai contoh, FR-005 membatasi pengecekan status manual kepada peran STAF_KEUANGAN atau ADMIN, sedangkan FR-015 menyediakan penelusuran audit bagi pengguna berwenang. | FR-005, FR-015 | Must have |
| NFR-SEC-003 | Komunikasi antara Modul K06, Payment Gateway Artivisi, serta subsistem internal harus menggunakan koneksi terenkripsi HTTPS/TLS untuk melindungi data selama transmisi. | Usulan; perlu konfirmasi standar koneksi integrasi | Must have |
| NFR-SEC-004 | Secret key, API key, token, dan kunci HMAC tidak boleh ditanam langsung di source code atau ditampilkan pada log maupun antarmuka pengguna. Kredensial harus dikelola melalui konfigurasi atau mekanisme penyimpanan rahasia yang sesuai. | Usulan; mendukung validasi signature pada FR-004 | Must have |
| NFR-SEC-005 | Sistem harus memvalidasi signature callback menggunakan HMAC-SHA256 dan kunci rahasia yang sesuai sebelum memproses notifikasi dari Payment Gateway Artivisi. Callback dengan signature tidak valid harus ditolak dan tidak boleh mengubah status transaksi. | FR-004 | Must have |
| NFR-SEC-006 | Sistem hanya boleh mengumpulkan, mengirimkan, menyimpan, dan menampilkan data donatur yang diperlukan untuk proses pembayaran, rekonsiliasi, dan pencatatan donasi. Data contoh pada tahap pengembangan dan pengujian harus menggunakan data sintetis. | FR-013, FR-014; catatan SRS halaman 12 | Must have |
| NFR-SEC-007 | Sistem harus mencatat aktivitas penting yang berkaitan dengan perubahan status tautan, penerimaan callback, serta pencocokan manual. Catatan audit minimal memuat identitas pelaku, waktu tindakan, entitas terkait, dan informasi perubahan sesuai kebutuhan masing-masing proses. | FR-003, FR-006, FR-015 | Must have |
| NFR-SEC-008 | Catatan audit notifikasi dan pencocokan manual harus bersifat *append-only* (hanya dapat ditambahkan), sehingga pengguna aplikasi tidak dapat mengubah atau menghapus catatan yang telah tersimpan. | FR-006, FR-015 | Must have |

## 4. Kriteria Verifikasi

| ID | Cara Verifikasi | Kriteria Lulus |
|---|---|---|
| NFR-SEC-001 | Uji akses API/fitur menggunakan dan tanpa kredensial yang valid. | Akses tanpa autentikasi valid ditolak. |
| NFR-SEC-002 | Uji setiap peran terhadap fungsi yang diizinkan dan tidak diizinkan. | Pengguna hanya dapat mengakses fungsi sesuai kewenangannya. |
| NFR-SEC-003 | Periksa konfigurasi koneksi dan lakukan pengujian komunikasi antar-sistem. | Komunikasi menggunakan HTTPS/TLS. |
| NFR-SEC-004 | Periksa source code, konfigurasi, log, dan respons antarmuka. | Tidak ditemukan kredensial rahasia yang ditanam langsung atau terekspos. |
| NFR-SEC-005 | Kirim callback dengan signature valid dan tidak valid. | Callback valid dapat diproses; callback tidak valid ditolak tanpa mengubah transaksi. |
| NFR-SEC-006 | Periksa field data yang dikumpulkan/dikirim dan data yang digunakan pada lingkungan pengembangan/pengujian. | Data yang diproses sesuai kebutuhan; data uji menggunakan data sintetis. |
| NFR-SEC-007 | Lakukan tindakan yang perlu diaudit, lalu periksa catatan audit. | Informasi pelaku, waktu, entitas, dan perubahan yang dipersyaratkan tercatat. |
| NFR-SEC-008 | Coba mengubah atau menghapus catatan audit melalui antarmuka dan API. | Perubahan dan penghapusan catatan audit ditolak/tidak disediakan. |

## 5. Catatan dan Hal yang Perlu Dikonfirmasi

1. Daftar peran final dan matriks hak akses setiap peran perlu disepakati bersama BMTZ.
2. Versi minimum TLS dan mekanisme pengelolaan secret perlu ditentukan bersama tim teknis.
3. Kebijakan retensi, akses, dan perlindungan log audit perlu dikonfirmasi, termasuk penanganan data pribadi dalam payload callback.
4. Mekanisme validasi HMAC-SHA256 harus disesuaikan dengan dokumentasi resmi Payment Gateway Artivisi.
5. Detail teknis yang belum ditentukan dalam SRS masih berstatus usulan dan tidak boleh dianggap sebagai keputusan final sebelum divalidasi.

## 6. Referensi

- Dokumen SRS K06 — *Kanal Pembayaran Digital dan Settlement*, Baitulmal Tazkia, Kelompok 6 STMIK Tazkia, 17 Desember 2026.
- FR-003 — Pengelolaan Status Aktif/Nonaktif Tautan Pembayaran.
- FR-004 — Sinkronisasi Status Pembayaran Otomatis melalui Webhook.
- FR-005 — Pengecekan Status Transaksi Manual (Inquiry API).
- FR-006 — Pencatatan Log Audit Notifikasi Pembayaran.
- FR-013 — Pencocokan Manual Selisih Settlement dan Transfer Langsung via WhatsApp.
- FR-014 — Pencatatan Donasi Hasil Transfer Langsung ke Kelompok Hulu via API.
- FR-015 — Pencatatan Jejak Audit Permanen untuk Pencocokan Manual.
