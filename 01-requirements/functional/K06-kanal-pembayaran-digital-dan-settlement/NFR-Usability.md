# NFR-Usability — K06 BMTZ

## 1. Informasi Dokumen

| Informasi | Keterangan |
|---|---|
| Modul | K06 — Kanal Pembayaran Digital dan Settlement |
| Organisasi | Baitulmal Tazkia (BMTZ) |
| Tim | Kelompok 6 — STMIK Tazkia |
| Kategori | Usability (Kemudahan Penggunaan) |
| Status | Draf usulan untuk validasi dan konfirmasi BMTZ |
| Acuan | SRS K06 — FR-001 s.d. FR-015 |

## 2. Tujuan

Dokumen ini menetapkan kebutuhan non-fungsional terkait kemudahan penggunaan Modul K06. Persyaratan berfokus pada kejelasan tampilan informasi, kemudahan staf dalam mengelola tautan pembayaran, memahami status transaksi, mengimpor data settlement dan mutasi bank, serta melakukan rekonsiliasi otomatis maupun manual.

Antarmuka sistem diharapkan membantu Staf Keuangan dan pengguna berwenang menyelesaikan pekerjaan dengan langkah yang jelas serta mengurangi kesalahan akibat informasi atau instruksi yang tidak mudah dipahami.

## 3. Daftar Usability Requirements

| ID | Kebutuhan Non-Fungsional | Dasar | Prioritas |
|---|---|---|---|
| NFR-USA-001 | Form pembuatan tautan pembayaran harus menampilkan label dan penanda wajib pada setiap kolom yang harus diisi, termasuk nama program, nominal target, dan informasi lain sesuai ketentuan FR-001. Sistem harus menampilkan pesan validasi yang menjelaskan kolom yang perlu diperbaiki. | FR-001 | Must have |
| NFR-USA-002 | Halaman pemantauan tautan pembayaran harus menyajikan informasi capaian donasi secara mudah dibaca, sekurang-kurangnya mencakup nominal target, nominal terkumpul, dan informasi transaksi yang mendukung pemantauan per tautan. | FR-002 | Must have |
| NFR-USA-003 | Daftar tautan pembayaran harus menyediakan informasi status aktif atau nonaktif dengan tampilan yang konsisten dan mudah dibedakan. Pengguna harus dapat memahami status tautan tanpa membuka detail setiap tautan. | FR-003 | Must have |
| NFR-USA-004 | Detail transaksi harus menampilkan status pembayaran dengan istilah yang konsisten, yaitu Menunggu/PENDING, Berhasil/PAID, Gagal/FAILED, atau Kedaluwarsa/EXPIRED. Istilah yang ditampilkan harus digunakan secara konsisten pada daftar dan halaman detail transaksi. | FR-004, FR-005 | Must have |
| NFR-USA-005 | Pesan kesalahan pada proses pembayaran, validasi webhook, dan pengecekan status transaksi harus menjelaskan masalah dengan bahasa yang mudah dipahami serta, jika memungkinkan, menyampaikan tindakan yang dapat dilakukan pengguna. Informasi teknis seperti payload atau secret key tidak boleh ditampilkan kepada pengguna umum. | FR-004, FR-005 | Must have |
| NFR-USA-006 | Pada detail transaksi berstatus Menunggu/PENDING, sistem harus menampilkan tombol **Cek Status ke Gateway** secara jelas bagi pengguna yang memiliki kewenangan. Tombol harus disertai informasi bahwa pengecekan dilakukan ke Payment Gateway Artivisi. | FR-005 | Should have |
| NFR-USA-007 | Halaman log audit notifikasi pembayaran harus menyediakan pencarian berdasarkan kode rujukan transaksi. Informasi hasil pencarian harus ditampilkan dalam susunan yang mudah ditelusuri, termasuk stempel waktu dan kode status HTTP. | FR-006 | Must have |
| NFR-USA-008 | Form impor laporan settlement harus menjelaskan format file yang didukung (CSV/XLSX), batas ukuran maksimum 10 MB, serta ketentuan struktur/header file sesuai template Artivisi sebelum pengguna mengunggah file. | FR-007 | Must have |
| NFR-USA-009 | Setelah proses impor settlement, sistem harus menampilkan ringkasan hasil yang membedakan jumlah baris berhasil diimpor dan baris yang ditolak, disertai alasan penolakan yang dapat dipahami pengguna. | FR-007 | Must have |
| NFR-USA-010 | Form impor mutasi bank harus menampilkan pilihan rekening tujuan BMTZ dan informasi format file yang didukung (CSV/MT940/XLSX). Sistem harus menjelaskan kesalahan apabila file tidak dapat dibaca atau data wajib tidak valid. | FR-008 | Must have |
| NFR-USA-011 | Ketika file terdeteksi pernah diunggah, sistem harus menampilkan pemberitahuan bahwa file ditolak sebagai duplikasi, beserta informasi waktu dan pengguna yang pertama kali mengunggah file tersebut. | FR-009 | Must have |
| NFR-USA-012 | Jika rentang tanggal file yang diunggah beririsan dengan data yang telah tersimpan, sistem harus menampilkan peringatan yang menjelaskan adanya irisan tanggal sebelum pengguna melanjutkan proses sesuai mekanisme konfirmasi yang ditetapkan. | FR-009 | Must have |
| NFR-USA-013 | Halaman hasil rekonsiliasi harus membedakan transaksi yang berhasil dicocokkan dan transaksi yang masih berselisih. Informasi selisih dan penyebabnya harus ditampilkan secara jelas agar Staf Keuangan dapat menentukan tindak lanjut. | FR-010, FR-011 | Must have |
| NFR-USA-014 | Daftar transaksi berselisih harus menyediakan informasi yang cukup untuk penelusuran dan penyaringan. Pengguna harus dapat memahami transaksi yang perlu ditindaklanjuti tanpa harus memeriksa seluruh data settlement dan mutasi satu per satu. | FR-011 | Must have |
| NFR-USA-015 | Antarmuka pencocokan manual harus menampilkan daftar mutasi bank yang belum cocok pada satu sisi dan kandidat catatan donasi atau konfirmasi WhatsApp pada sisi lainnya. Susunan informasi harus memudahkan pengguna membandingkan dan memilih pasangan transaksi yang tepat. | FR-013 | Must have |
| NFR-USA-016 | Form pencocokan manual harus menampilkan penanda wajib untuk program tujuan, bukti transfer (apabila diwajibkan untuk transfer WhatsApp), dan catatan keterangan. Sistem harus menampilkan ketentuan berkas bukti JPG/PNG/PDF maksimal 5 MB serta ketentuan minimal 10 karakter untuk catatan. | FR-013 | Must have |
| NFR-USA-017 | Setelah pencocokan manual berhasil disimpan, sistem harus menampilkan konfirmasi keberhasilan dan status **Tercocokkan Manual** pada transaksi atau baris mutasi terkait. | FR-013 | Must have |
| NFR-USA-018 | Jika pengecekan status transaksi melalui API inquiry mengalami timeout, sistem harus menampilkan pesan bahwa gateway tidak merespons dalam batas waktu yang ditentukan dan menjelaskan bahwa status transaksi lokal tidak berubah. | FR-005 | Should have |
| NFR-USA-019 | Halaman pencarian log audit harus menyediakan hasil yang dapat ditelusuri berdasarkan kode rujukan transaksi. Informasi log ditampilkan dengan urutan dan label kolom yang konsisten agar auditor atau staf berwenang mudah meninjau riwayat notifikasi. | FR-006 | Must have |

## 4. Kriteria Verifikasi

| ID | Skenario Pengujian | Hasil yang Diharapkan |
|---|---|---|
| NFR-USA-001 | Buka form pembuatan tautan pembayaran dan kosongkan salah satu kolom wajib. | Kolom wajib ditandai dan pesan validasi menjelaskan data yang harus diisi. |
| NFR-USA-002 | Buka halaman pemantauan salah satu tautan pembayaran. | Target dan capaian donasi terlihat jelas dan dapat dibedakan. |
| NFR-USA-003 | Buka daftar tautan dengan status aktif dan nonaktif. | Kedua status ditampilkan secara konsisten dan mudah dibedakan. |
| NFR-USA-004 | Periksa transaksi dengan status PENDING, PAID, FAILED, dan EXPIRED. | Istilah status konsisten pada daftar dan detail transaksi. |
| NFR-USA-005 | Picu kesalahan validasi pada form atau pengecekan status. | Pesan menjelaskan masalah dengan bahasa yang dapat dipahami dan tidak membocorkan informasi rahasia. |
| NFR-USA-006 | Buka detail transaksi berstatus Menunggu menggunakan akun berwenang. | Tombol **Cek Status ke Gateway** terlihat dan dapat dikenali. |
| NFR-USA-007 | Cari log menggunakan kode rujukan transaksi yang valid. | Sistem menampilkan log terkait beserta informasi waktu dan kode status HTTP. |
| NFR-USA-008 | Buka halaman impor settlement. | Format file, batas 10 MB, dan ketentuan header ditampilkan sebelum unggah. |
| NFR-USA-009 | Impor file settlement yang memiliki baris valid dan tidak valid. | Ringkasan jumlah baris berhasil dan ditolak ditampilkan beserta alasan penolakan. |
| NFR-USA-010 | Buka halaman impor mutasi bank. | Pilihan rekening dan format file yang didukung ditampilkan dengan jelas. |
| NFR-USA-011 | Unggah kembali file yang sudah pernah diunggah. | Sistem menampilkan informasi duplikasi, waktu unggah pertama, dan pengguna pengunggah. |
| NFR-USA-012 | Unggah file dengan rentang tanggal yang beririsan dengan data tersimpan. | Sistem menampilkan peringatan irisan tanggal sebelum proses dilanjutkan. |
| NFR-USA-013 | Buka hasil rekonsiliasi yang memiliki transaksi cocok dan berselisih. | Kedua kelompok transaksi dapat dibedakan dan penyebab selisih dapat dibaca. |
| NFR-USA-014 | Buka daftar transaksi berselisih dan gunakan fasilitas penyaringan yang tersedia. | Pengguna dapat menemukan transaksi yang perlu ditindaklanjuti. |
| NFR-USA-015 | Buka fitur pencocokan manual. | Mutasi belum cocok dan kandidat catatan donasi/konfirmasi WhatsApp ditampilkan pada sisi yang berbeda. |
| NFR-USA-016 | Kirim form pencocokan manual tanpa data wajib atau dengan file melebihi batas. | Sistem menandai data yang belum sesuai dan menampilkan ketentuan validasinya. |
| NFR-USA-017 | Simpan pencocokan manual yang valid. | Konfirmasi keberhasilan dan status Tercocokkan Manual ditampilkan. |
| NFR-USA-018 | Lakukan inquiry ketika API gateway tidak merespons. | Pesan timeout ditampilkan dan status lokal tetap tidak berubah. |
| NFR-USA-019 | Cari log audit berdasarkan kode rujukan transaksi. | Hasil log ditampilkan dengan label dan susunan informasi yang konsisten. |

## 5. Catatan dan Hal yang Perlu Dikonfirmasi

1. SRS menjelaskan fungsi dan beberapa validasi input, tetapi belum menetapkan standar desain antarmuka secara rinci, seperti ukuran huruf, warna status, tata letak, dan komponen navigasi. Detail tersebut perlu ditentukan pada tahap desain UI/UX.
2. Istilah status yang ditampilkan kepada pengguna perlu disepakati bersama BMTZ agar konsisten dengan istilah operasional yang digunakan staf.
3. Kebutuhan penyaringan pada daftar transaksi berselisih perlu dikonfirmasi lebih lanjut, termasuk kriteria filter yang akan disediakan.
4. SRS belum menetapkan target waktu penyelesaian tugas pengguna atau skor usability tertentu. Target tersebut tidak ditambahkan sebagai persyaratan wajib sebelum dilakukan validasi bersama pengguna BMTZ.
5. Perlu dilakukan uji coba antarmuka bersama perwakilan Staf Keuangan untuk memastikan alur impor, penelusuran selisih, dan pencocokan manual mudah dipahami.

## 6. Referensi

- Dokumen SRS K06 — *Kanal Pembayaran Digital dan Settlement*, Baitulmal Tazkia, Kelompok 6 STMIK Tazkia, 17 Desember 2026.
- FR-001 — Pembuatan Tautan Pembayaran Sekali Bayar per Program.
- FR-002 — Pemantauan Capaian Donasi per Tautan Pembayaran.
- FR-003 — Pengelolaan Status Aktif/Nonaktif Tautan Pembayaran.
- FR-004 — Penerimaan dan Sinkronisasi Status Otomatis melalui Webhook Artivisi.
- FR-005 — Pengecekan Status Transaksi Manual (Inquiry API).
- FR-006 — Pencatatan Log Audit Notifikasi Pembayaran.
- FR-007 — Impor Laporan Settlement Harian dari Payment Gateway Artivisi.
- FR-008 — Impor File Mutasi Rekening Bank Baitulmal Tazkia.
- FR-009 — Pencegahan Duplikasi Unggahan File Settlement dan Mutasi Bank.
- FR-010 — Pencocokan Otomatis Bertingkat antara Donasi Digital dan Settlement.
- FR-011 — Penandaan dan Tampilan Daftar Transaksi Berselisih dan Penyebabnya.
- FR-013 — Pencocokan Manual Selisih Settlement dan Transfer Langsung via WhatsApp.
