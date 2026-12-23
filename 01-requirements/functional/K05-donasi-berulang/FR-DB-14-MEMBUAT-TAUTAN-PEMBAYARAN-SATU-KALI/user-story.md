# User Story — FR-DB-14: Membuat Tautan Pembayaran Satu Kali

> **Acuan:** `FR-014_Membuat_Tautan_Pembayaran_Satu_Kali_Final_v1 (1).docx` (Versi 1.0, 25 November 2026; acuan SRS dan BRS Fitur 4 versi 1.0, 14 November 2026).
> **Status:** Draft untuk Review dan Validasi Klien; belum menjadi baseline implementasi. **Bersyarat** — hanya digunakan apabila disetujui Baitulmal Tazkia dan didukung Payment Gateway Artivisi.

## Identitas Kebutuhan

| Informasi | Keterangan |
| :--- | :--- |
| **ID Kebutuhan** | FR-014 (Folder Repo: `FR-DB-14`) |
| **Nama Kebutuhan** | Membuat Tautan Pembayaran Satu Kali |
| **Aktor Utama** | Donatur dan/atau staf internal yang diberi kewenangan; sistem; Payment Gateway |
| **Pemicu** | Donatur atau staf yang berwenang memulai kebutuhan pembayaran satu kali untuk donasi |
| **Kondisi Awal** | Fungsi telah disetujui BMT; nominal dan informasi donasi tersedia; integrasi gateway mendukung pembuatan tautan |
| **Prioritas MoSCoW (Usulan)** | **Could Have** — usulan (bersyarat persetujuan BMT & dukungan gateway; perlu persetujuan klien) |
| **Tingkat Kesulitan (Usulan)** | **4 — Hard** |

## User Story

**Sebagai** Staf internal Baitulmal Tazkia atau Donatur yang berwenang,
**Saya ingin** membuat tautan pembayaran satu kali melalui integrasi Payment Gateway apabila fitur ini disetujui dan didukung,
**Sehingga** pembayaran donasi satu kali dapat dibagikan dan tetap diverifikasi secara sah melalui proses FR-007.

## Batasan Ruang Lingkup

- FR-014 **bersifat kondisional**: hanya diaktifkan apabila disetujui Baitulmal Tazkia dan didukung oleh Payment Gateway Artivisi.
- FR-014 mencakup pembuatan dan penyediaan tautan, **bukan** verifikasi pembayaran.
- Pembuatan tautan **tidak** berarti pembayaran berhasil; setiap pembayaran melalui tautan tetap wajib diverifikasi melalui **FR-007**.
- Detail aktor pembuat tautan, masa berlaku, nominal tetap/fleksibel, metode pembayaran, dan kanal penyampaian belum ditetapkan.

## Acceptance Criteria

### Checklist Awal (Sesuai Dokumen FR-014)
- [ ] Fungsi tautan pembayaran satu kali hanya diaktifkan setelah disetujui BMT dan dukungan gateway dipastikan.
- [ ] Sistem memeriksa informasi donasi yang diwajibkan sebelum mengirim permintaan.
- [ ] Jika gateway berhasil membuat tautan, sistem menyimpan referensi dan menyediakan tautan yang valid.
- [ ] Jika gateway gagal, sistem menampilkan informasi kegagalan dan tidak membuat tautan palsu.
- [ ] Pembayaran dari tautan tidak langsung dianggap berhasil sebelum diverifikasi melalui FR-007.

### Format Given-When-Then
- **AC-01 (Fitur Disetujui & Tautan Berhasil Dibuat):**
  *Given* fitur disetujui BMT, didukung Payment Gateway, dan informasi donasi wajib telah lengkap,
  *When* aktor berwenang meminta pembuatan tautan pembayaran satu kali,
  *Then* sistem mengirim permintaan ke gateway, menyimpan referensi serta URL valid dari gateway, dan menampilkannya kepada penerima yang ditentukan.
- **AC-02 (Fitur Belum Disetujui / Tidak Didukung Gateway):**
  *Given* fungsi belum disetujui BMT atau gateway tidak mendukung pembuatan tautan pembayaran satu kali,
  *When* pengguna membuka antarmuka terkait,
  *Then* sistem tidak menampilkan opsi yang tidak tersedia.
- **AC-03 (Gateway Gagal / Tidak Mengembalikan Tautan Valid):**
  *Given* Payment Gateway mengalami gangguan atau mengembalikan respons gagal/tanpa URL valid,
  *When* permintaan pembuatan tautan dikirim,
  *Then* sistem mencatat kegagalan, menampilkan pesan gagal, dan tidak membuat/menampilkan tautan palsu.
- **AC-04 (Verifikasi Pembayaran Terpisah):**
  *Given* donatur melakukan pembayaran melalui tautan satu kali yang berhasil dibuat,
  *When* proses pembayaran berlangsung,
  *Then* status pembayaran tidak langsung dinyatakan berhasil sebelum diverifikasi melalui FR-007.

## Non-Functional Requirement Terkait

| Aspek | Kebutuhan Terkait | Acuan / Catatan |
| :--- | :--- | :--- |
| Keamanan | Permintaan dan tautan hanya dapat diakses pihak berwenang | NFR-001 |
| Integrasi | Mengikuti API/mekanisme gateway yang disepakati | NFR-003; kemampuan gateway perlu validasi |
| Keandalan | Tautan hanya ditampilkan jika respons pembuatan dinyatakan berhasil | NFR-002; aturan status tautan perlu ditetapkan |
| Konsistensi Data | Tautan memiliki referensi yang dapat ditelusuri ke donasi/transaksi | NFR-005 |
| Pemulihan Kegagalan | Kegagalan pembuatan tautan dapat ditelusuri dan tidak menghasilkan catatan ganda | NFR-007 |

## Hal yang Perlu Dikonfirmasi kepada Klien / Tim Teknis

1. Apakah BMT benar-benar membutuhkan tautan pembayaran satu kali? Jika tidak, FR-014 dapat dinyatakan tidak digunakan.
2. Apakah Payment Gateway Artivisi mendukung pembuatan tautan pembayaran satu kali melalui API atau dashboard?
3. Siapa yang boleh membuat tautan: donatur, staf internal, atau keduanya?
4. Informasi apa yang wajib dimasukkan saat membuat tautan (nominal, program, peruntukan, identitas donatur, keterangan)?
5. Apakah tautan dibuat untuk nominal tetap atau donatur dapat mengubah nominal saat membuka tautan?
6. Berapa lama masa berlaku tautan dan apakah tautan dapat diperpanjang atau dibuat ulang?
7. Bagaimana tautan disampaikan kepada penerima: ditampilkan di sistem, dikirim melalui kanal komunikasi, atau disalin manual?
8. Metode pembayaran apa saja yang tersedia melalui tautan tersebut?
9. Bagaimana status tautan (dibuat, digunakan, kedaluwarsa, dibatalkan) diperoleh dan diperbarui?
10. Apakah transaksi dari tautan satu kali juga masuk ke FR-008, FR-009, FR-010, FR-013, dan pencegahan transaksi ganda FR-015?
11. Bagaimana sistem menghubungkan pembayaran dari tautan dengan referensi transaksi yang diverifikasi FR-007?
