# User Story — FR-DB-10: Menyediakan Data untuk Rekonsiliasi dan Pelaporan

> **Acuan:** `FR_010_Menyediakan_Data_untuk_Rekonsiliasi_dan_Pelaporan_Final_v1.docx` (Versi 1.0, 25 November 2026; acuan SRS dan BRS Fitur 4 versi 1.0, 14 November 2026).
> **Status:** Draft untuk Review dan Validasi Klien (belum menjadi baseline sebelum disetujui Baitulmal Tazkia).
> **Catatan Penomoran Kelompok:** Pada dokumen SRS/BRS, subsistem ini disebut *Fitur 4* dan tim penerima rekonsiliasi disebut *Kelompok 5 – Rekonsiliasi dan Settlement*. Pada pembagian kelompok terbaru (18 November 2026), kelompok pengembang Donasi Berulang & Kanal Pembayaran Digital tercatat sebagai **Kelompok 5 (K05)**. Kontrak integrasi antarmodul tetap mengacu pada batas tanggung jawab fungsional masing-masing.

## Identitas Kebutuhan

| Informasi | Keterangan |
| :--- | :--- |
| **ID Kebutuhan** | FR-010 (Folder Repo: `FR-DB-10`) |
| **Nama Kebutuhan** | Menyediakan Data untuk Rekonsiliasi dan Pelaporan |
| **Aktor Utama** | Sistem Fitur 4 (Donasi Berulang); Tim/Subsistem Rekonsiliasi dan Settlement; Modul Pelaporan (pemilik dan jalur integrasi masih perlu dikonfirmasi) |
| **Pemicu** | Data hasil penagihan/pembayaran tersedia dan status transaksi telah ditetapkan melalui proses verifikasi FR-007 |
| **Kondisi Awal** | Referensi transaksi tersedia; kontrak data, tujuan, dan mekanisme pertukaran dengan pihak terkait telah disepakati |
| **Prioritas MoSCoW (Usulan)** | **Must Have** — usulan (mengikuti BR-010 berprioritas Tinggi; perlu persetujuan klien) |
| **Tingkat Kesulitan (Usulan)** | **4 — Hard** |

## User Story

**Sebagai** Sistem Rekonsiliasi dan Settlement serta pengelola modul pelaporan Baitulmal Tazkia,
**Saya ingin** menerima atau mengakses data hasil penagihan/pembayaran yang telah diverifikasi melalui FR-007 — sekurang-kurangnya referensi transaksi, nominal, waktu, dan status terverifikasi — melalui kontrak data yang disepakati,
**Sehingga** proses pencocokan transaksi dan kebutuhan pelaporan dapat dilakukan secara tertelusur tanpa akses langsung ke basis data subsistem Donasi Berulang.

## Batasan Ruang Lingkup

- FR-010 **hanya** mencakup penyiapan dan penyediaan data transaksi untuk kebutuhan rekonsiliasi dan pelaporan.
- Pencocokan mutasi rekening dan proses *settlement* merupakan tanggung jawab subsistem Rekonsiliasi dan Settlement, bukan Donasi Berulang.
- Pemilik modul pelaporan dan jalur penyaluran data (melalui Rekonsiliasi, langsung ke modul pelaporan, atau keduanya) belum ditetapkan.
- Verifikasi status transaksi berada pada **FR-007**; penyediaan data tanda terima pada **FR-008**; pengiriman catatan donasi untuk integrasi pada **FR-009**; pemrosesan pembayaran pada **FR-006**.
- FR-010 tidak menentukan isi laporan publik, tidak mempublikasikan laporan, dan tidak membuka data pribadi donatur kepada publik.

## Acceptance Criteria

### Checklist Awal (Sesuai Dokumen FR-010)
- [ ] Sistem dapat menyiapkan data hasil penagihan/pembayaran sekurang-kurangnya berupa referensi transaksi, nominal, waktu, dan status terverifikasi.
- [ ] Data dapat ditelusuri menggunakan referensi yang disepakati dan status yang disediakan sesuai hasil verifikasi FR-007.
- [ ] Data dikirimkan atau disediakan kepada tujuan yang disepakati sesuai format dan jadwal dalam kontrak data.
- [ ] Jika pertukaran gagal atau data belum lengkap, sistem mencatat kondisi tersebut dan tidak menandai data sebagai berhasil terkirim atau terkonfirmasi.
- [ ] Data transaksi tetap dipertahankan agar dapat digunakan untuk sinkronisasi ulang ketika pengiriman gagal.

### Format Given-When-Then
- **AC-01 (Penyediaan Data Lengkap & Terverifikasi):**
  *Given* transaksi hasil penagihan/pembayaran telah diverifikasi melalui FR-007 dan kontrak data tujuan telah disepakati,
  *When* sistem menyiapkan dan mengirimkan/menyediakan data transaksi ke tujuan rekonsiliasi dan/atau pelaporan,
  *Then* paket data sekurang-kurangnya memuat referensi transaksi, nominal, waktu, dan status terverifikasi serta status pengiriman dicatat sebagai terkirim.
- **AC-02 (Status Pending atau Gagal Tidak Dianggap Berhasil):**
  *Given* transaksi berstatus `pending` atau `gagal` berdasarkan FR-007,
  *When* sistem menyediakan data transaksi kepada pihak penerima,
  *Then* status tersebut disampaikan apa adanya sesuai kontrak dan tidak dinyatakan sebagai transaksi berhasil.
- **AC-03 (Penanganan Kegagalan Pertukaran Data):**
  *Given* layanan penerima atau jalur integrasi tidak merespons atau mengembalikan kegagalan,
  *When* proses penyediaan data dijalankan,
  *Then* sistem mencatat status kegagalan, tidak menandai data sebagai berhasil terkirim/terkonfirmasi, dan mempertahankan data sumber untuk sinkronisasi ulang.
- **AC-04 (Penanganan Data Belum Lengkap):**
  *Given* data transaksi yang hendak dikirim belum memenuhi kelengkapan field wajib kontrak data,
  *When* sistem memvalidasi data sebelum pertukaran,
  *Then* sistem mencatat kondisi belum lengkap dan tidak menandai data sebagai berhasil terkirim.

## Non-Functional Requirement Terkait

| Aspek | Kebutuhan Terkait | Acuan / Catatan |
| :--- | :--- | :--- |
| Keamanan | Data donatur dan transaksi dilindungi; hanya data yang disepakati yang disediakan | NFR-001; aturan akses, retensi, dan kepemilikan perlu konfirmasi |
| Keandalan status | Status sesuai hasil verifikasi; pending/gagal tidak dinyatakan berhasil | NFR-002 dan FR-007 |
| Integrasi | Menggunakan kontrak yang disepakati, bukan akses langsung ke basis data kelompok lain | NFR-003; kontrak integrasi belum final |
| Keterlacakan | Referensi memungkinkan pencocokan antarsubsistem | NFR-005; format referensi perlu konfirmasi |
| Pemulihan kegagalan | Kegagalan dapat ditelusuri dan data dipertahankan untuk sinkronisasi ulang | NFR-007; logging, retry, dan monitoring perlu konfirmasi |
| Kinerja | Data disediakan sesuai jadwal/frekuensi yang disepakati | Target waktu, volume transaksi, dan ketersediaan belum ditetapkan |

## Hal yang Perlu Dikonfirmasi kepada Klien / Tim Teknis

1. Data apa saja yang wajib diterima tim Rekonsiliasi, dan bagaimana status gagal atau pending disampaikan?
2. Apakah pelaporan dilakukan oleh tim Rekonsiliasi, modul laporan terpisah, atau keduanya? Siapa pemilik masing-masing proses?
3. Apa tujuan, isi, dan penerima data pelaporan?
4. Apakah data pelaporan disalurkan melalui tim Rekonsiliasi atau langsung ke modul pelaporan?
5. Apa skema data, kanal pertukaran (API atau mekanisme lain), dan metode autentikasi yang digunakan?
6. Kapan pertukaran dilakukan: setiap transaksi, terjadwal, atau berdasarkan permintaan?
7. Apa daftar status final dan bagaimana perubahan status (misalnya pending menjadi sukses) dikirimkan setelah data pertama kali disediakan?
8. Siapa yang menangani kegagalan pertukaran dan sinkronisasi ulang? Bagaimana pencegahan data terkirim ganda dilakukan?
9. Apakah transaksi dari tautan pembayaran satu kali FR-014 juga termasuk data yang disediakan FR-010?
10. Apakah data rekonsiliasi, tanda terima FR-008, dan catatan donasi FR-009 merupakan proses pertukaran terpisah?
11. Bagaimana aturan akses, retensi, audit, dan kepemilikan data?
12. Berapa target waktu, volume transaksi, dan tingkat ketersediaan yang diharapkan?
