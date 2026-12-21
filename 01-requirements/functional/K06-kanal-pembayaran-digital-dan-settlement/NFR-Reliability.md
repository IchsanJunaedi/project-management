# NFR-Reliability — K06 BMTZ

## 1. Informasi Dokumen

| Informasi | Keterangan |
|---|---|
| Modul | K06 — Kanal Pembayaran Digital dan Settlement |
| Organisasi | Baitulmal Tazkia (BMTZ) |
| Tim | Kelompok 6 — STMIK Tazkia |
| Kategori | Reliability (Keandalan) |
| Status | Draf usulan untuk validasi dan konfirmasi BMTZ |
| Acuan | SRS K06 — FR-001 s.d. FR-015 |

## 2. Tujuan

Dokumen ini menetapkan kebutuhan non-fungsional terkait keandalan Modul K06. Persyaratan berfokus pada pencegahan transaksi dan impor data ganda, konsistensi status transaksi, penanganan gangguan integrasi dengan sistem eksternal, serta perlindungan data yang telah tersimpan ketika suatu proses gagal.

## 3. Daftar Reliability Requirements

| ID | Kebutuhan Non-Fungsional | Dasar | Prioritas |
|---|---|---|---|
| NFR-REL-001 | Sistem harus memproses callback webhook secara idempotent. Notifikasi berulang untuk ID transaksi yang sama tidak boleh menyebabkan pencatatan transaksi ganda atau penambahan saldo lebih dari satu kali. | FR-004, FR-006 | Must have |
| NFR-REL-002 | Sistem harus mendeteksi file settlement atau mutasi bank yang pernah diunggah dengan membandingkan checksum SHA-256 file terhadap riwayat unggahan. File dengan hash identik harus ditolak agar tidak terjadi pencatatan ganda. | FR-009 | Must have |
| NFR-REL-003 | Jika rentang tanggal file yang diunggah beririsan dengan data yang sudah tersimpan, sistem harus memberikan peringatan sebelum memproses baris baru yang belum tercatat. | FR-009 | Must have |
| NFR-REL-004 | Jika API inquiry Payment Gateway Artivisi tidak merespons dalam batas waktu 10 detik, sistem harus menampilkan informasi timeout tanpa mengubah status transaksi lokal yang sudah tersimpan. | FR-005 | Should have |
| NFR-REL-005 | Jika API kelompok hulu (Penerimaan Donasi) mengalami gangguan sementara, sistem harus memasukkan permintaan pencatatan donasi ke antrean coba ulang (*retry queue*) dan menandai status sinkronisasi sebagai Menunggu Sinkron Hulu. | FR-014 | Must have |
| NFR-REL-006 | Kegagalan proses impor atau validasi file tidak boleh menyebabkan data transaksi yang sudah tersimpan sebelumnya berubah atau hilang. Sistem harus menolak data yang tidak memenuhi ketentuan dan memberikan informasi kesalahan. | FR-007, FR-008, FR-009 | Must have |
| NFR-REL-007 | Sistem harus menjaga konsistensi hubungan antara transaksi donasi, callback pembayaran, laporan settlement, mutasi bank, dan hasil rekonsiliasi. Perubahan status harus dilakukan berdasarkan data transaksi yang tervalidasi dan tidak boleh menghasilkan pencocokan ganda. | FR-004, FR-009, FR-010, FR-011, FR-013 | Must have |
| NFR-REL-008 | Sistem harus mempertahankan riwayat notifikasi dan tindakan rekonsiliasi yang telah tersimpan sebagai catatan audit permanen (*append-only*), sehingga catatan tidak hilang akibat perubahan status transaksi berikutnya. | FR-006, FR-015 | Must have |
| NFR-REL-009 | Ketika proses sinkronisasi ke sistem lain gagal, sistem harus mempertahankan informasi transaksi lokal yang diperlukan untuk penelusuran dan percobaan sinkronisasi kembali. | FR-014 | Must have |

## 4. Kriteria Verifikasi

| ID | Cara Verifikasi | Kriteria Lulus |
|---|---|---|
| NFR-REL-001 | Kirim callback yang sama lebih dari satu kali untuk ID transaksi yang sama. | Hanya satu pencatatan transaksi dan satu perubahan saldo yang diterapkan. |
| NFR-REL-002 | Unggah kembali file yang sama setelah unggahan pertama berhasil. | Sistem mengenali hash SHA-256 yang sama dan menolak unggahan duplikat. |
| NFR-REL-003 | Unggah file berbeda dengan rentang tanggal yang beririsan dengan data tersimpan. | Sistem menampilkan peringatan sebelum memproses baris baru yang belum tercatat. |
| NFR-REL-004 | Simulasikan API inquiry yang tidak memberikan respons selama 10 detik. | Sistem menampilkan pesan timeout dan status lokal tetap sama. |
| NFR-REL-005 | Simulasikan gangguan pada API kelompok hulu saat pengiriman data donasi. | Permintaan masuk retry queue dan status sinkronisasi menjadi Menunggu Sinkron Hulu. |
| NFR-REL-006 | Lakukan impor dengan file yang memiliki format atau struktur kolom tidak sesuai. | Data yang sudah tersimpan tetap utuh dan sistem memberikan informasi kesalahan impor. |
| NFR-REL-007 | Jalankan skenario callback berulang, impor berulang, dan pencocokan transaksi yang sama. | Tidak terbentuk transaksi atau pasangan rekonsiliasi ganda; status data tetap konsisten. |
| NFR-REL-008 | Periksa catatan audit sebelum dan sesudah perubahan status atau tindakan rekonsiliasi. | Catatan sebelumnya tetap tersedia dan tidak dapat diubah atau dihapus melalui aplikasi. |
| NFR-REL-009 | Simulasikan kegagalan sinkronisasi ke API kelompok hulu. | Informasi transaksi lokal tetap tersedia untuk penelusuran dan percobaan ulang. |

## 5. Catatan dan Hal yang Perlu Dikonfirmasi

1. SRS menetapkan adanya *retry queue*, tetapi belum menetapkan jumlah percobaan ulang, interval antarpercobaan, dan kondisi penghentian percobaan. Ketentuan tersebut perlu disepakati bersama tim teknis.
2. Perlu ditentukan mekanisme pemantauan dan penanganan item yang terus gagal dikirim ke API kelompok hulu.
3. SRS belum menetapkan target ketersediaan layanan (*availability*) atau waktu pemulihan layanan (*recovery time*). Nilai target tidak ditambahkan sebagai persyaratan wajib sebelum dikonfirmasi BMTZ.
4. Perlu disepakati mekanisme pemulihan data dan pencadangan basis data, termasuk frekuensi pencadangan serta prosedur pemulihan.
5. Mekanisme transaksi basis data perlu dirancang agar proses impor, pembaruan status, dan rekonsiliasi tidak meninggalkan data dalam kondisi setengah tersimpan.

## 6. Referensi

- Dokumen SRS K06 — *Kanal Pembayaran Digital dan Settlement*, Baitulmal Tazkia, Kelompok 6 STMIK Tazkia, 17 Desember 2026.
- FR-004 — Sinkronisasi Status Pembayaran Otomatis melalui Webhook.
- FR-005 — Pengecekan Status Transaksi Manual (Inquiry API).
- FR-006 — Pencatatan Log Audit Notifikasi Pembayaran.
- FR-007 — Impor Laporan Settlement Harian dari Payment Gateway Artivisi.
- FR-008 — Impor File Mutasi Rekening Bank Baitulmal Tazkia.
- FR-009 — Pencegahan Duplikasi Unggahan File Settlement dan Mutasi Bank.
- FR-010 — Pencocokan Otomatis Bertingkat antara Donasi Digital dan Settlement.
- FR-011 — Penandaan dan Tampilan Daftar Transaksi Berselisih.
- FR-013 — Pencocokan Manual Selisih Settlement dan Transfer Langsung via WhatsApp.
- FR-014 — Pencatatan Donasi Hasil Transfer Langsung ke Kelompok Hulu via API.
- FR-015 — Pencatatan Jejak Audit Permanen untuk Pencocokan Manual.
