# User Story — FR-DB-15: Mencegah Transaksi Ganda

> **Acuan:** `FR-015_Mencegah_Transaksi_Ganda_Final_v1 (1).docx` (Versi 1.0, 25 November 2026; acuan SRS dan BRS Fitur 4 versi 1.0, 14 November 2026).
> **Status:** Draft untuk Review dan Validasi Klien; belum menjadi baseline implementasi. Kunci idempotensi, ruang lingkup pemeriksaan, masa penyimpanan, dan penanganan kondisi bersamaan belum dirinci dalam SRS.

## Identitas Kebutuhan

| Informasi | Keterangan |
| :--- | :--- |
| **ID Kebutuhan** | FR-015 (Folder Repo: `FR-DB-15`) |
| **Nama Kebutuhan** | Mencegah Transaksi Ganda |
| **Aktor Utama** | Donatur; sistem; Payment Gateway; staf internal yang berwenang |
| **Pemicu** | Permintaan pembayaran atau pengiriman/pencatatan data transaksi dilakukan, termasuk ketika terjadi pengulangan permintaan |
| **Kondisi Awal** | Setiap permintaan atau transaksi memiliki referensi yang dapat digunakan untuk penelusuran; format referensi dan mekanisme idempotensi perlu disepakati |
| **Prioritas MoSCoW (Usulan)** | **Must Have** — usulan (perlu persetujuan Baitulmal Tazkia) |
| **Tingkat Kesulitan (Usulan)** | **4 — Hard** |

## User Story

**Sebagai** Sistem Donasi Berulang dan pengelola data keuangan Baitulmal Tazkia,
**Saya ingin** setiap permintaan pembayaran maupun pencatatan/pengiriman ulang transaksi diperiksa menggunakan referensi unik atau mekanisme idempotensi,
**Sehingga** pemrosesan ulang akibat *timeout*, *retry*, atau permintaan berulang tidak menghasilkan pencatatan transaksi donasi secara ganda.

## Batasan Ruang Lingkup

- FR-015 berfokus pada pencegahan pemrosesan atau pencatatan transaksi ganda, **bukan** verifikasi status pembayaran (**FR-007**) maupun rekonsiliasi/settlement.
- Pencegahan duplikasi **tidak boleh** mengubah status transaksi menjadi berhasil tanpa verifikasi melalui **FR-007**.
- Implementasi teknis (format referensi, kunci idempotensi, cakupan, masa simpan, *concurrency*, dan aturan *retry*) perlu dipilih bersama BMT dan tim teknis.

## Acceptance Criteria

### Checklist Awal (Sesuai Dokumen FR-015)
- [ ] Setiap transaksi/permintaan yang diproses memiliki referensi atau mekanisme identifikasi yang disepakati.
- [ ] Sistem dapat mengenali permintaan yang merupakan pengulangan dari transaksi yang sama.
- [ ] Permintaan pengulangan tidak menghasilkan catatan transaksi atau pembayaran baru yang duplikat.
- [ ] Referensi dan hasil transaksi sebelumnya tetap dapat ditelusuri.
- [ ] Pengiriman ulang akibat kegagalan integrasi tidak menggandakan catatan transaksi.
- [ ] Status pembayaran tetap mengikuti hasil verifikasi FR-007; pencegahan duplikasi tidak boleh mengubah status menjadi berhasil tanpa verifikasi.

### Format Given-When-Then
- **AC-01 (Permintaan Baru Diproses Normal):**
  *Given* permintaan pembayaran atau pencatatan transaksi membawa referensi/kunci yang belum pernah diproses,
  *When* sistem memeriksa duplikasi,
  *Then* sistem menandai sebagai permintaan baru, melanjutkan alur terkait (mis. FR-006/FR-007), dan menyimpan referensinya.
- **AC-02 (Pengulangan Permintaan Sama):**
  *Given* permintaan masuk dengan referensi/kunci yang sudah pernah diproses,
  *When* sistem memeriksa duplikasi,
  *Then* sistem tidak membuat catatan transaksi baru yang duplikat dan mengembalikan/menampilkan referensi serta hasil transaksi sebelumnya agar dapat ditelusuri.
- **AC-03 (Permintaan Ulang Akibat Timeout):**
  *Given* permintaan pertama mengalami *timeout* atau respons gateway belum diterima,
  *When* permintaan ulang dikirim,
  *Then* sistem tidak langsung menganggapnya sebagai transaksi baru tanpa pemeriksaan referensi dan mempertahankan status belum diketahui untuk ditelusuri sesuai prosedur yang disepakati.
- **AC-04 (Status Tetap Mengacu FR-007):**
  *Given* transaksi sebelumnya belum diverifikasi berhasil oleh FR-007,
  *When* pemeriksaan duplikasi mengenali pengulangan transaksi,
  *Then* status transaksi tetap mengacu pada hasil verifikasi FR-007 dan tidak dinaikkan menjadi berhasil secara otomatis.

## Non-Functional Requirement Terkait

| Aspek | Kebutuhan Terkait | Acuan / Catatan |
| :--- | :--- | :--- |
| Keamanan | Referensi/kunci tidak boleh membuka data transaksi kepada pihak yang tidak berwenang | NFR-001 |
| Keandalan | Pengulangan tidak boleh menyebabkan status pembayaran keliru atau transaksi ganda | NFR-002 |
| Integrasi | Konsisten dengan mekanisme integrasi gateway dan modul penerima yang disepakati | NFR-003 |
| Konsistensi Data | Referensi memungkinkan penelusuran dan pencocokan | NFR-005 |
| Pemulihan Kegagalan | Pengiriman ulang setelah kegagalan tidak menghasilkan pencatatan ganda | NFR-007 |

## Hal yang Perlu Dikonfirmasi kepada Klien / Tim Teknis

1. Di tahap mana pencegahan transaksi ganda harus diterapkan: saat membuat permintaan pembayaran, menerima respons gateway, memperbarui status, atau mengirim data ke modul lain?
2. Apakah Payment Gateway Artivisi menyediakan referensi unik atau *idempotency key*? Jika ya, bagaimana format dan aturan penggunaannya?
3. Siapa yang membentuk referensi transaksi: sistem Fitur 4 atau gateway?
4. Apakah satu donasi berulang memiliki satu referensi tetap atau setiap jadwal pembayaran memiliki referensi transaksi tersendiri?
5. Bagaimana sistem menangani permintaan ulang ketika permintaan pertama *timeout* tetapi gateway mungkin sudah memproses pembayaran?
6. Berapa lama referensi/kunci idempotensi harus disimpan dan kapan boleh digunakan kembali?
7. Bagaimana menangani dua permintaan yang sama yang masuk hampir bersamaan?
8. Apakah pemeriksaan duplikasi juga berlaku pada pengiriman data ke modul tanda terima FR-008, catatan donasi FR-009, dan pelaporan/rekonsiliasi FR-010?
9. Bagaimana transaksi dari tautan pembayaran satu kali FR-014 diperiksa agar tidak tercatat dua kali?
10. Jika ada transaksi yang benar-benar berbeda tetapi nominal, waktu, dan donaturnya sama, aturan apa yang membedakannya dari transaksi duplikat?
11. Bagaimana pencatatan log dan proses pemulihan jika pemeriksaan duplikasi gagal atau layanan integrasi tidak tersedia?
