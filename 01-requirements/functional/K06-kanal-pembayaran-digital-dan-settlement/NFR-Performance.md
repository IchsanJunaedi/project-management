# NFR-Performance — K06 BMTZ

## 1. Informasi Dokumen

| Informasi | Keterangan |
|---|---|
| Modul | K06 — Kanal Pembayaran Digital dan Settlement |
| Organisasi | Baitulmal Tazkia (BMTZ) |
| Tim | Kelompok 6 — STMIK Tazkia |
| Kategori | Performance (Kinerja) |
| Status | Draf usulan untuk validasi dan konfirmasi BMTZ |
| Acuan | SRS K06 — FR-001 s.d. FR-015 |

## 2. Tujuan

Dokumen ini menetapkan kebutuhan non-fungsional terkait kinerja Modul K06. Persyaratan mencakup waktu respons proses webhook, pembaruan capaian donasi, respons API untuk subsistem hilir, serta batas waktu proses pengecekan status transaksi melalui API inquiry.

Nilai waktu yang sudah disebutkan dalam SRS dipertahankan sebagai kriteria utama. Target kinerja lain yang belum ditentukan dalam SRS tidak ditambahkan sebagai angka wajib dan perlu dikonfirmasi bersama BMTZ.

## 3. Daftar Performance Requirements

| ID | Kebutuhan Non-Fungsional | Dasar | Prioritas |
|---|---|---|---|
| NFR-PER-001 | Sistem harus menyelesaikan pemetaan status transaksi dari notifikasi callback Payment Gateway Artivisi ke status internal dalam waktu maksimal **3 detik** sejak notifikasi diterima. | FR-004 | Must have |
| NFR-PER-002 | Sistem harus memperbarui informasi capaian donasi pada tautan pembayaran dalam waktu maksimal **5 detik** setelah callback pembayaran berstatus berhasil diterima. Informasi mencakup jumlah transaksi/donatur berhasil dan total nominal terkumpul. | FR-002 | Must have |
| NFR-PER-003 | Endpoint REST API yang menyediakan data status pencocokan dan baris mutasi setoran tunai untuk subsistem hilir harus memberikan respons maksimal **2 detik** sesuai kontrak API yang disepakati. | FR-012 | Must have |
| NFR-PER-004 | Proses pengecekan status transaksi melalui API inquiry Payment Gateway Artivisi harus memiliki batas waktu tunggu maksimal **10 detik**. Jika tidak ada respons dalam batas tersebut, sistem harus menampilkan informasi timeout dan mempertahankan status transaksi lokal yang telah tersimpan. | FR-005 | Should have |
| NFR-PER-005 | Sistem harus menampilkan ringkasan hasil impor laporan settlement, termasuk jumlah baris yang berhasil diimpor dan baris yang ditolak karena format kolom tidak sesuai. | FR-007 | Must have |
| NFR-PER-006 | Sistem harus dapat memproses file settlement dan mutasi bank sesuai batas ukuran dan format yang ditetapkan dalam SRS, yaitu file CSV/XLSX maksimal **10 MB** untuk settlement serta format CSV/MT940/XLSX untuk mutasi rekening bank. | FR-007, FR-008 | Must have |

## 4. Kriteria Verifikasi

| ID | Cara Verifikasi | Kriteria Lulus |
|---|---|---|
| NFR-PER-001 | Ukur durasi sejak callback diterima hingga status transaksi internal selesai dipetakan. | Pemetaan status selesai maksimal 3 detik. |
| NFR-PER-002 | Catat waktu callback pembayaran berhasil diterima dan waktu informasi capaian donasi diperbarui. | Informasi capaian diperbarui maksimal 5 detik setelah callback berhasil diterima. |
| NFR-PER-003 | Uji endpoint REST API menggunakan skenario permintaan yang disepakati pada kondisi beban normal. | Waktu respons maksimal 2 detik. |
| NFR-PER-004 | Simulasikan API inquiry yang merespons dalam batas waktu dan yang tidak merespons. | Sistem menunggu maksimal 10 detik; saat timeout, pesan ditampilkan dan status lokal tidak berubah. |
| NFR-PER-005 | Impor file settlement yang berisi baris valid dan baris dengan struktur kolom tidak sesuai. | Sistem menampilkan ringkasan jumlah baris berhasil dan menolak baris yang tidak sesuai. |
| NFR-PER-006 | Uji unggah file pada batas ukuran dan format yang ditentukan. | File yang memenuhi format dan batas ukuran dapat diproses; file yang tidak memenuhi ketentuan ditolak dengan informasi yang jelas. |

## 5. Catatan dan Hal yang Perlu Dikonfirmasi

1. SRS menetapkan target waktu 2 detik untuk respons API hilir, tetapi kondisi beban normal dan metode pengukurannya perlu disepakati.
2. Perlu dikonfirmasi apakah target 3 detik untuk webhook dihitung sampai pemetaan status selesai atau sampai seluruh proses lanjutan selesai.
3. Perlu ditentukan target kinerja untuk proses impor file berukuran besar dan rekonsiliasi otomatis karena SRS belum menetapkan batas waktu pemrosesan untuk kedua proses tersebut.
4. Perlu disepakati jumlah pengguna atau permintaan bersamaan yang akan digunakan dalam pengujian beban (*load testing*).
5. Persyaratan tambahan terkait kapasitas transaksi per hari, penggunaan CPU/memori, dan skalabilitas belum ditetapkan dalam SRS sehingga tidak dicantumkan sebagai angka wajib pada dokumen ini.

## 6. Referensi

- Dokumen SRS K06 — *Kanal Pembayaran Digital dan Settlement*, Baitulmal Tazkia, Kelompok 6 STMIK Tazkia, 17 Desember 2026.
- FR-002 — Pemantauan Capaian Donasi per Tautan Pembayaran.
- FR-004 — Sinkronisasi Status Pembayaran Otomatis melalui Webhook.
- FR-005 — Pengecekan Status Transaksi Manual (Inquiry API).
- FR-007 — Impor Laporan Settlement Harian dari Payment Gateway Artivisi.
- FR-008 — Impor File Mutasi Rekening Bank Baitulmal Tazkia.
- FR-012 — Penyediaan Data Status Pencocokan dan Setoran Tunai via API Hilir.
