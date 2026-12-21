# Non-Functional Requirements (NFR)
## Modul K06 — Kanal Pembayaran Digital dan Settlement
**Baitulmal Tazkia (BMTZ)**  
**Kelompok 6 — STMIK Tazkia**  
**Status:** Draf usulan untuk validasi dan konfirmasi BMTZ  
**Acuan:** Dokumen SRS K06 — Kebutuhan Fungsional FR-001 s.d. FR-015

---

## 1. Pendahuluan

Dokumen Non-Functional Requirements (NFR) ini menjelaskan kebutuhan kualitas dan batasan operasional untuk Modul K06 — Kanal Pembayaran Digital dan Settlement. NFR melengkapi kebutuhan fungsional FR-001 sampai FR-015 dengan menetapkan kriteria terkait keamanan, kinerja, keandalan, integritas data, kemudahan penggunaan, kompatibilitas, dan pemeliharaan sistem.

NFR pada dokumen ini merupakan **usulan awal** yang disusun berdasarkan alur dan kebutuhan pada SRS K06. Nilai ambang yang belum tercantum dalam SRS perlu dikonfirmasi bersama BMTZ dan pihak Payment Gateway Artivisi sebelum menjadi persyaratan final.

## 2. Daftar Non-Functional Requirements

| ID | Kategori | Kebutuhan Non-Fungsional | Prioritas |
|---|---|---|---|
| NFR-001 | Keamanan | Sistem harus menerapkan autentikasi untuk seluruh pengguna dan layanan yang mengakses fitur Modul K06. | Must have |
| NFR-002 | Keamanan | Sistem harus menerapkan otorisasi berbasis peran (role-based access control/RBAC) agar pengguna hanya dapat mengakses fungsi sesuai kewenangannya. | Must have |
| NFR-003 | Keamanan | Komunikasi antara sistem BMTZ, Payment Gateway Artivisi, dan subsistem internal harus menggunakan koneksi terenkripsi HTTPS/TLS. | Must have |
| NFR-004 | Keamanan | Kredensial, API key, secret key, dan kunci HMAC tidak boleh disimpan dalam source code atau ditampilkan pada log maupun antarmuka pengguna. | Must have |
| NFR-005 | Keamanan | Sistem harus memvalidasi signature/HMAC pada callback webhook sebelum memproses perubahan status transaksi. | Must have |
| NFR-006 | Keamanan & Privasi | Sistem hanya boleh mengumpulkan dan menampilkan data donatur yang diperlukan untuk proses pembayaran, rekonsiliasi, dan pencatatan donasi. | Must have |
| NFR-007 | Kinerja | Pemrosesan callback webhook hingga pemetaan status transaksi internal harus selesai maksimal 3 detik, sesuai FR-004. | Must have |
| NFR-008 | Kinerja | Pembaruan capaian donasi pada tautan pembayaran harus tampil maksimal 5 detik setelah callback pembayaran berhasil diterima, sesuai FR-002. | Must have |
| NFR-009 | Kinerja | Respons endpoint API untuk subsistem hilir harus maksimal 2 detik pada kondisi beban normal, sesuai FR-012. | Must have |
| NFR-010 | Kinerja | Permintaan inquiry ke Payment Gateway Artivisi harus memiliki batas waktu 10 detik. Jika melewati batas tersebut, sistem harus memberikan informasi timeout dan mempertahankan status transaksi sebelumnya, sesuai FR-005. | Must have |
| NFR-011 | Keandalan | Sistem harus mencegah pemrosesan transaksi atau callback yang sama lebih dari satu kali sehingga tidak terjadi pencatatan donasi maupun saldo ganda. | Must have |
| NFR-012 | Keandalan | Jika integrasi ke API kelompok hulu gagal sementara, sistem harus menyimpan permintaan ke antrean retry dan melanjutkan percobaan pengiriman sesuai kebijakan retry yang ditetapkan. | Must have |
| NFR-013 | Keandalan | Kegagalan proses impor atau rekonsiliasi tidak boleh menghapus atau merusak data transaksi yang telah tersimpan sebelumnya. | Must have |
| NFR-014 | Integritas Data | Sistem harus menjaga konsistensi nominal, kode rujukan, ID transaksi, dan status transaksi pada seluruh proses pembayaran dan rekonsiliasi. | Must have |
| NFR-015 | Integritas Data | Setiap file settlement dan mutasi bank harus diperiksa menggunakan checksum SHA-256 untuk mendeteksi file identik yang pernah diunggah. | Must have |
| NFR-016 | Auditabilitas | Catatan audit harus bersifat append-only/immutable dan tidak dapat diubah atau dihapus melalui antarmuka maupun API aplikasi. | Must have |
| NFR-017 | Auditabilitas | Setiap aktivitas penting harus mencatat identitas pelaku, waktu kejadian, objek yang diproses, tindakan, serta status sebelum dan sesudah jika terjadi perubahan status. | Must have |
| NFR-018 | Ketersediaan | Sistem harus dapat digunakan selama jam operasional yang disepakati BMTZ, kecuali pada pemeliharaan terjadwal atau gangguan layanan eksternal. | Must have |
| NFR-019 | Ketersediaan | Gangguan Payment Gateway Artivisi atau subsistem lain harus ditangani tanpa menghilangkan data transaksi yang sudah diterima oleh sistem BMTZ. | Must have |
| NFR-020 | Kemudahan Penggunaan | Antarmuka harus menggunakan istilah status dan kategori selisih yang konsisten dengan proses kerja BMTZ, serta menampilkan pesan kesalahan yang mudah dipahami pengguna. | Should have |
| NFR-021 | Kemudahan Penggunaan | Daftar transaksi, tautan pembayaran, dan selisih harus menyediakan pencarian atau filter yang relevan agar staf dapat menemukan data yang diperlukan. | Should have |
| NFR-022 | Kompatibilitas | Sistem harus mendukung format impor yang ditentukan pada SRS, yaitu CSV/XLSX untuk settlement serta CSV/MT940/XLSX untuk mutasi rekening, dengan batas ukuran file sesuai ketentuan masing-masing FR. | Must have |
| NFR-023 | Kompatibilitas | API antar-modul harus mengikuti kontrak API dan spesifikasi OpenAPI yang disepakati oleh kelompok hulu, K06, dan kelompok hilir. | Must have |
| NFR-024 | Pemeliharaan | Struktur aplikasi dan integrasi harus dibuat modular agar perubahan pada API Payment Gateway Artivisi atau kontrak API antar-modul dapat dilakukan tanpa mengubah seluruh sistem. | Should have |
| NFR-025 | Pemeliharaan | Sistem harus menyediakan dokumentasi teknis untuk endpoint API, format payload, konfigurasi integrasi, serta mekanisme penanganan error. | Should have |
| NFR-026 | Backup & Recovery | Basis data transaksi, hasil impor, dan audit trail harus dicadangkan secara berkala. Jadwal retensi dan target pemulihan harus ditetapkan bersama BMTZ. | Must have |

## 3. Rincian dan Kriteria Verifikasi

### 3.1 Keamanan

**NFR-001 — Autentikasi pengguna dan layanan**  
Sistem harus memastikan identitas pengguna atau layanan sebelum memberikan akses ke Modul K06.

Kriteria verifikasi:
- Pengguna yang belum terautentikasi tidak dapat mengakses halaman atau endpoint yang dilindungi.
- Endpoint integrasi hanya menerima permintaan dari layanan yang memiliki kredensial sah.
- Kegagalan autentikasi menghasilkan respons penolakan akses yang sesuai.

**NFR-002 — Otorisasi berbasis peran**  
Hak akses harus dibatasi berdasarkan peran pengguna, misalnya Staf Keuangan, Admin, dan Auditor Internal.

Kriteria verifikasi:
- Pengguna hanya dapat menjalankan fungsi yang diizinkan untuk perannya.
- Pengguna tanpa kewenangan tidak dapat menjalankan inquiry manual, pencocokan manual, atau melihat data audit terbatas.
- Percobaan akses yang ditolak tercatat pada log keamanan.

**NFR-003 — Enkripsi komunikasi**  
Pertukaran data melalui jaringan harus menggunakan HTTPS dengan TLS yang masih didukung dan dikonfigurasi secara aman.

Kriteria verifikasi:
- Endpoint produksi tidak menerima komunikasi melalui HTTP tanpa enkripsi.
- Sertifikat TLS valid dan tidak kedaluwarsa.
- Data sensitif tidak dikirim melalui koneksi tanpa enkripsi.

**NFR-004 — Perlindungan kredensial**  
Kunci rahasia integrasi harus disimpan pada konfigurasi rahasia/environment yang aksesnya dibatasi, bukan pada source code repository.

Kriteria verifikasi:
- Pemeriksaan source code tidak menemukan API key, secret key, atau kunci HMAC aktif.
- Nilai rahasia tidak muncul pada pesan error, log aplikasi, maupun respons API.
- Akses terhadap konfigurasi rahasia dibatasi untuk pihak yang berwenang.

**NFR-005 — Validasi callback**  
Callback yang signature-nya tidak valid harus ditolak dan tidak boleh mengubah status transaksi.

Kriteria verifikasi:
- Callback dengan signature valid dapat diproses.
- Callback dengan signature tidak valid ditolak.
- Status transaksi tidak berubah ketika callback gagal melewati validasi signature.

**NFR-006 — Perlindungan data donatur**  
Data pribadi donatur harus diproses sesuai kebutuhan sistem dan ketentuan perlindungan data pribadi yang berlaku.

Kriteria verifikasi:
- Hak akses terhadap data donatur dibatasi sesuai peran.
- Data pribadi tidak ditampilkan pada log teknis apabila tidak diperlukan.
- Data untuk pengembangan dan pengujian menggunakan data sintetis, sebagaimana dicatat pada SRS.

### 3.2 Kinerja

**NFR-007 — Waktu pemrosesan webhook**  
Sistem harus memetakan status callback ke status internal maksimal 3 detik setelah notifikasi diterima.

Kriteria verifikasi:
- Pengujian mencatat waktu penerimaan callback dan waktu status internal diperbarui.
- Hasil pengujian menunjukkan durasi pemrosesan tidak melebihi 3 detik pada kondisi beban normal.

**NFR-008 — Pembaruan capaian donasi**  
Informasi capaian donasi harus diperbarui maksimal 5 detik setelah callback berstatus berhasil diterima.

Kriteria verifikasi:
- Lakukan transaksi uji dengan status berhasil.
- Bandingkan waktu callback diterima dengan waktu data capaian diperbarui.
- Selisih waktu tidak melebihi 5 detik.

**NFR-009 — Waktu respons API hilir**  
API yang disediakan untuk subsistem hilir harus memberikan respons maksimal 2 detik pada kondisi beban normal.

Kriteria verifikasi:
- Uji endpoint menggunakan skenario permintaan yang disepakati.
- Catat waktu respons setiap permintaan.
- Waktu respons memenuhi batas 2 detik pada skenario pengujian normal.

**NFR-010 — Timeout inquiry**  
Permintaan inquiry yang tidak memperoleh respons dalam 10 detik harus dihentikan dengan aman.

Kriteria verifikasi:
- Simulasikan API gateway tidak memberikan respons.
- Sistem menampilkan atau mengembalikan informasi timeout.
- Status transaksi lokal tidak berubah akibat timeout.

### 3.3 Keandalan dan Integritas Data

**NFR-011 — Pencegahan pemrosesan ganda**  
Sistem harus menggunakan identitas transaksi atau kunci idempotensi yang konsisten untuk mencegah pemrosesan callback berulang.

Kriteria verifikasi:
- Kirim callback yang sama lebih dari satu kali.
- Sistem hanya mencatat satu transaksi pembayaran.
- Tidak terjadi penambahan saldo atau nominal donasi secara berulang.

**NFR-012 — Mekanisme retry integrasi**  
Permintaan ke API kelompok hulu yang gagal sementara harus masuk antrean retry.

Kriteria verifikasi:
- Simulasikan kegagalan sementara pada API kelompok hulu.
- Sistem menyimpan permintaan yang gagal untuk dicoba kembali.
- Sistem tidak membuat pencatatan donasi ganda ketika permintaan berhasil dikirim ulang.

**NFR-013 — Perlindungan data saat kegagalan proses**  
Kegagalan impor atau rekonsiliasi tidak boleh merusak data yang telah tersimpan.

Kriteria verifikasi:
- Simulasikan kegagalan ketika proses impor atau rekonsiliasi berlangsung.
- Data yang telah tersimpan sebelum proses gagal tetap tersedia dan konsisten.
- Sistem memberikan informasi kegagalan yang dapat ditindaklanjuti.

**NFR-014 — Konsistensi data transaksi**  
Data transaksi harus konsisten antara catatan donasi, callback, laporan settlement, mutasi bank, dan hasil rekonsiliasi.

Kriteria verifikasi:
- Nominal dan kode rujukan pada data yang saling terkait dapat ditelusuri.
- Perubahan status mengikuti aturan proses yang ditetapkan.
- Sistem menolak atau menandai data yang tidak memenuhi aturan validasi.

**NFR-015 — Pemeriksaan duplikasi file**  
Sistem harus menghitung checksum SHA-256 terhadap file impor dan membandingkannya dengan riwayat unggahan.

Kriteria verifikasi:
- Unggah file yang sama dua kali.
- Unggahan kedua ditolak dan sistem menampilkan informasi unggahan sebelumnya.
- File berbeda dengan periode yang beririsan memunculkan peringatan sesuai FR-009.

### 3.4 Auditabilitas

**NFR-016 — Keutuhan audit trail**  
Audit trail harus bersifat append-only dan tidak menyediakan fungsi ubah atau hapus bagi pengguna aplikasi.

Kriteria verifikasi:
- Pengguna tidak dapat mengubah atau menghapus catatan audit melalui antarmuka.
- Endpoint API tidak menyediakan operasi untuk mengubah atau menghapus catatan audit.
- Catatan audit tetap tersedia untuk penelusuran.

**NFR-017 — Kelengkapan catatan aktivitas**  
Aktivitas penting, terutama pencocokan manual dan perubahan status selisih, harus mencatat informasi yang diperlukan untuk penelusuran.

Kriteria verifikasi:
- Catatan memuat identitas pengguna, timestamp, entitas, tindakan, dan alasan perubahan jika tersedia.
- Perubahan status mencatat status sebelum dan sesudah.
- Auditor dapat menelusuri catatan berdasarkan ID mutasi, kode transaksi, atau nama staf sesuai hak akses.

### 3.5 Ketersediaan dan Pengalaman Pengguna

**NFR-018 — Ketersediaan layanan**  
Jadwal layanan dan pemeliharaan harus ditetapkan bersama BMTZ.

Kriteria verifikasi:
- Jam operasional dan jadwal pemeliharaan terdokumentasi.
- Pengguna memperoleh pemberitahuan apabila layanan tidak tersedia karena pemeliharaan terjadwal.
- Gangguan layanan dicatat untuk evaluasi.

**NFR-019 — Ketahanan terhadap gangguan integrasi**  
Gangguan layanan eksternal tidak boleh menghilangkan transaksi yang telah diterima dan disimpan secara sah oleh sistem.

Kriteria verifikasi:
- Simulasikan gangguan koneksi ke Payment Gateway Artivisi.
- Data transaksi yang telah tersimpan tetap tersedia.
- Sistem mencatat kegagalan integrasi dan menyediakan mekanisme tindak lanjut.

**NFR-020 — Konsistensi antarmuka dan pesan**  
Antarmuka harus menggunakan istilah yang konsisten, seperti Menunggu, Berhasil, Gagal, Kedaluwarsa, Tercocokkan, dan Selisih.

Kriteria verifikasi:
- Label status konsisten pada halaman daftar dan detail transaksi.
- Pesan kesalahan menjelaskan masalah dan tindakan yang dapat dilakukan pengguna.
- Format nominal dan tanggal ditampilkan secara konsisten.

**NFR-021 — Kemudahan pencarian data**  
Fitur pencarian dan filter harus membantu staf menemukan data transaksi dan selisih tanpa harus menelusuri seluruh data secara manual.

Kriteria verifikasi:
- Filter yang disediakan sesuai dengan kebutuhan pada FR terkait.
- Hasil filter sesuai dengan kriteria pencarian.
- Kondisi ketika data tidak ditemukan ditampilkan dengan jelas.

### 3.6 Kompatibilitas dan Pemeliharaan

**NFR-022 — Kompatibilitas format file**  
Sistem harus dapat memproses format file yang disebutkan dalam FR-007 dan FR-008.

Kriteria verifikasi:
- File CSV/XLSX settlement mengikuti template Artivisi dan batas ukuran maksimal 10 MB.
- File mutasi bank mendukung CSV/MT940/XLSX sesuai spesifikasi yang disepakati.
- File yang tidak sesuai format atau tidak dapat dibaca ditolak dengan pesan yang jelas.

**NFR-023 — Standarisasi API**  
API antar-modul harus mengikuti kontrak yang disepakati dan didokumentasikan menggunakan OpenAPI.

Kriteria verifikasi:
- Endpoint, metode, parameter, skema request/response, dan kode respons terdokumentasi.
- Implementasi API sesuai dengan versi kontrak yang disepakati.
- Perubahan kontrak dikomunikasikan kepada subsistem yang terdampak.

**NFR-024 — Modularitas sistem**  
Komponen pengelolaan tautan, callback, impor, rekonsiliasi, dan audit sebaiknya dipisahkan secara modular.

Kriteria verifikasi:
- Perubahan pada satu komponen tidak menyebabkan perubahan yang tidak diperlukan pada komponen lain.
- Integrasi eksternal dapat diperbarui melalui komponen integrasi yang terpisah.
- Struktur dan tanggung jawab komponen terdokumentasi.

**NFR-025 — Dokumentasi teknis**  
Dokumentasi teknis harus tersedia untuk mendukung pengembangan dan pemeliharaan.

Kriteria verifikasi:
- Dokumentasi memuat endpoint API, format payload, konfigurasi, dan penanganan error.
- Instruksi konfigurasi lingkungan pengembangan tersedia.
- Dokumentasi diperbarui ketika terdapat perubahan implementasi.

### 3.7 Backup dan Pemulihan

**NFR-026 — Backup dan recovery**  
Data transaksi, data hasil impor, dan audit trail harus dicadangkan secara berkala. Frekuensi backup, masa retensi, Recovery Point Objective (RPO), dan Recovery Time Objective (RTO) harus disepakati dengan BMTZ.

Kriteria verifikasi:
- Kebijakan backup dan retensi terdokumentasi.
- Backup dilakukan sesuai jadwal yang telah disetujui.
- Pemulihan diuji secara berkala untuk memastikan data dapat dipulihkan.

## 4. Catatan Konfirmasi dengan BMTZ

Beberapa parameter berikut belum ditentukan secara eksplisit pada SRS fungsional dan perlu dikonfirmasi sebelum NFR ditetapkan sebagai baseline:

1. **Ketersediaan layanan:** jam operasional, target availability, dan jadwal pemeliharaan.
2. **Kapasitas sistem:** perkiraan jumlah transaksi harian, jumlah pengguna bersamaan, dan ukuran data yang perlu disimpan.
3. **Kinerja:** apakah batas waktu respons diuji pada kondisi beban normal atau beban puncak, serta definisi kondisi beban tersebut.
4. **Backup dan pemulihan:** frekuensi backup, masa retensi, RPO, dan RTO.
5. **Keamanan:** kebijakan kata sandi, masa berlaku sesi, mekanisme MFA jika diperlukan, dan masa rotasi kunci integrasi.
6. **Audit dan privasi:** masa retensi audit trail serta kebijakan akses dan retensi data donatur.
7. **Retry integrasi:** jumlah percobaan, interval retry, dan mekanisme penanganan pesan yang tetap gagal.
8. **Kompatibilitas:** versi browser yang didukung dan detail template file dari Artivisi serta bank BMTZ.

## 5. Asumsi dan Batasan

- NFR ini disusun sebagai pelengkap SRS Modul K06 dan bukan pengganti kebutuhan fungsional FR-001 sampai FR-015.
- Batas waktu 3 detik, 5 detik, 2 detik, dan 10 detik mengikuti angka yang telah dicantumkan dalam SRS.
- Persyaratan lain yang belum memiliki nilai ukur merupakan usulan awal dan harus divalidasi bersama BMTZ.
- Detail teknis Payment Gateway Artivisi, kebijakan keamanan internal BMTZ, serta kontrak API antar-kelompok harus mengikuti dokumentasi resmi dan hasil kesepakatan integrasi.
- Implementasi dan pengujian menggunakan data sintetis pada tahap pengembangan, sesuai catatan SRS.

## 6. Referensi

1. Dokumen Spesifikasi Kebutuhan Perangkat Lunak (SRS), **Kebutuhan Fungsional FR-001 s.d. FR-015, Modul K06 — Kanal Pembayaran Digital dan Settlement, Baitulmal Tazkia**, Kelompok 6 STMIK Tazkia, 17 Desember 2026.
2. ISO/IEC/IEEE 29148:2018 — *Systems and software engineering — Life cycle processes — Requirements engineering*.

---

**Catatan:** Dokumen ini berstatus draf usulan. Seluruh NFR dan target yang belum tercantum dalam SRS perlu dikonfirmasi dan disetujui oleh pihak terkait sebelum digunakan sebagai acuan implementasi dan pengujian.
