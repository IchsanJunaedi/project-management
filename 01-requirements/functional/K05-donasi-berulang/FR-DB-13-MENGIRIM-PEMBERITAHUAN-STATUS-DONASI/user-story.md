# User Story — FR-DB-13: Mengirim Pemberitahuan Status Donasi

> **Acuan:** `FR-013_Mengirim_Pemberitahuan_Status_Donasi_Final_v1.docx` (Versi 1.0, 25 November 2026; acuan SRS dan BRS Fitur 4 versi 1.0, 14 November 2026).
> **Status:** Draft untuk Review dan Validasi Klien; belum menjadi baseline implementasi. Kanal komunikasi (WhatsApp/email/SMS/notifikasi aplikasi/dll.), daftar status pemicu, isi pesan, dan mekanisme retry **belum ditetapkan** di SRS.

## Identitas Kebutuhan

| Informasi | Keterangan |
| :--- | :--- |
| **ID Kebutuhan** | FR-013 (Folder Repo: `FR-DB-13`) |
| **Nama Kebutuhan** | Mengirim Pemberitahuan Status Donasi |
| **Aktor Utama** | Donatur; sistem; staf internal (jika memiliki hak akses dan disepakati) |
| **Pemicu** | Terjadi perubahan atau kondisi status donasi/pembayaran yang menurut aturan perlu diberitahukan |
| **Kondisi Awal** | Data donasi atau transaksi tersedia dan statusnya diperoleh dari proses terkait (terutama FR-007); aturan pemicu telah disepakati |
| **Prioritas MoSCoW (Usulan)** | **Should Have** — usulan (perlu persetujuan Baitulmal Tazkia) |
| **Tingkat Kesulitan (Usulan)** | **3 — Medium** |

## User Story

**Sebagai** Donatur Baitulmal Tazkia,
**Saya ingin** menerima pemberitahuan yang akurat mengenai status donasi dan pembayaran saya melalui kanal komunikasi yang disetujui,
**Sehingga** saya mengetahui perkembangan donasi saya tanpa menerima informasi keberhasilan yang keliru sebelum pembayaran diverifikasi.

## Batasan Ruang Lingkup

- FR-013 berfokus pada pemberitahuan status donasi/pembayaran (berbeda dari **FR-005** yang berfokus pada pengingat pembayaran sesuai jadwal).
- FR-013 **tidak** melakukan verifikasi pembayaran (**FR-007**) dan **tidak** menggantikan pengelolaan jeda atau pembatalan (**FR-011/FR-012**).
- Pemberitahuan **tidak boleh** menyatakan pembayaran berhasil jika status belum terverifikasi melalui FR-007.
- Kanal komunikasi, penyedia layanan, template pesan, jadwal pengiriman, dan kebijakan *retry* belum diasumsikan final (tidak mengasumsikan WhatsApp, email, SMS, maupun *message broker* tertentu).

## Acceptance Criteria

### Checklist Awal (Sesuai Dokumen FR-013)
- [ ] Sistem dapat mengidentifikasi kondisi status yang memerlukan pemberitahuan sesuai aturan yang telah disepakati.
- [ ] Isi pemberitahuan sesuai dengan status donasi/pembayaran yang menjadi sumbernya.
- [ ] Sistem hanya menyampaikan keberhasilan pembayaran setelah status diverifikasi (FR-007).
- [ ] Pemberitahuan dikirim melalui kanal yang telah disetujui.
- [ ] Hasil pengiriman atau kegagalan dapat ditelusuri sesuai kemampuan kanal yang digunakan.

### Format Given-When-Then
- **AC-01 (Pemberitahuan Pembayaran Terverifikasi):**
  *Given* status pembayaran telah diverifikasi berhasil melalui FR-007 dan termasuk status pemicu yang disepakati,
  *When* sistem memproses pemberitahuan status donasi,
  *Then* sistem menyiapkan isi pesan yang sesuai status, mengirim melalui kanal yang disetujui, dan mencatat hasil pengirimannya.
- **AC-02 (Pencegahan Klaim Sukses untuk Status Pending/Belum Diverifikasi):**
  *Given* status transaksi masih `pending`, tidak diketahui, atau belum diverifikasi,
  *When* pemberitahuan dipicu,
  *Then* sistem tidak boleh mengirim pesan yang menyatakan pembayaran berhasil.
- **AC-03 (Pencatatan Kegagalan Pengiriman):**
  *Given* layanan kanal komunikasi gagal mengirimkan pemberitahuan,
  *When* sistem menerima respons kegagalan,
  *Then* sistem mencatat kegagalan untuk penelusuran dan hanya melakukan percobaan ulang (*retry*) apabila aturan *retry* telah disepakati.
- **AC-04 (Penyaringan Status Pemicu):**
  *Given* terjadi perubahan kondisi internal yang tidak termasuk daftar status pemicu pemberitahuan,
  *When* sistem mengevaluasi aturan komunikasi,
  *Then* sistem tidak mengirimkan pemberitahuan ke donatur.

## Non-Functional Requirement Terkait

| Aspek | Kebutuhan Terkait | Acuan / Catatan |
| :--- | :--- | :--- |
| Keamanan | Data kontak dan transaksi dilindungi dari akses tidak berwenang | NFR-001 |
| Keandalan | Pesan tidak menyatakan pembayaran berhasil sebelum status diverifikasi | NFR-002 |
| Integrasi | Pengiriman melalui kanal/layanan yang disepakati | NFR-003; kanal belum dipilih |
| Konsistensi Data | Pemberitahuan merujuk transaksi/donasi yang tepat | NFR-005 |
| Pemulihan Kegagalan | Kegagalan pengiriman dapat ditelusuri | NFR-007; kebijakan retry perlu konfirmasi |

## Hal yang Perlu Dikonfirmasi kepada Klien / Tim Teknis

1. Status apa saja yang harus diberitahukan kepada donatur (misalnya berhasil, gagal, pending, donasi dijeda, atau dibatalkan)?
2. Peristiwa apa yang menjadi pemicu pemberitahuan: perubahan status transaksi, perubahan status donasi berulang, atau keduanya?
3. Kanal apa yang akan digunakan (WhatsApp, email, SMS, notifikasi aplikasi, atau kanal lain)?
4. Siapa penyedia layanan/akun pengiriman dan siapa yang bertanggung jawab atas biaya kanal?
5. Apakah isi pesan menggunakan template yang disediakan BMT? Siapa yang menyetujui isi pesannya?
6. Kapan pesan dikirim: langsung setelah status berubah atau secara terjadwal?
7. Apakah sistem perlu mencatat status terkirim, gagal, dibaca, atau hanya respons dari layanan pengiriman?
8. Jika pengiriman gagal, apakah perlu retry? Berapa kali dan dengan jeda berapa lama?
9. Bagaimana pemberitahuan untuk status pending atau status yang berubah setelah pemberitahuan awal?
10. Apakah pemberitahuan untuk jeda/pembatalan donasi berulang termasuk FR-013 dan bagaimana kaitannya dengan FR-011 serta FR-012?
