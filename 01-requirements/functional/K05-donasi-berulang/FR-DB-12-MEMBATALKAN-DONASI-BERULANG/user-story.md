# User Story — FR-DB-12: Membatalkan Donasi Berulang

> **Acuan:** `FR_012_Membatalkan_Donasi_Berulang_Final_v1 (1).docx` (Versi 1.0, 25 November 2026; acuan SRS dan BRS Fitur 4 versi 1.0, 14 November 2026).
> **Status:** Draft untuk Review dan Validasi Klien (sifat pembatalan, waktu efektif, dampak terhadap transaksi berjalan, dan konsekuensi pada gateway belum ditetapkan).

## Identitas Kebutuhan

| Informasi | Keterangan |
| :--- | :--- |
| **ID Kebutuhan** | FR-012 (Folder Repo: `FR-DB-12`) |
| **Nama Kebutuhan** | Membatalkan Donasi Berulang |
| **Aktor Utama** | Donatur; staf internal Baitulmal Tazkia atau pihak berwenang sesuai hak akses; Sistem Fitur 4 |
| **Pemicu** | Donatur atau pihak berwenang mengajukan pembatalan atas kesediaan donasi berulang |
| **Kondisi Awal** | Data kesediaan donasi tersedia dan dapat diidentifikasi; pengguna memiliki hak untuk melakukan pembatalan |
| **Prioritas MoSCoW (Usulan)** | **Should Have** — usulan (mengikuti BR-008 berprioritas Sedang; perlu persetujuan klien) |
| **Tingkat Kesulitan (Usulan)** | **3 — Medium** |

## User Story

**Sebagai** Donatur pemilik kesediaan donasi berulang atau Staf internal Baitulmal Tazkia yang berwenang,
**Saya ingin** membatalkan kesediaan donasi berulang sesuai ketentuan organisasi dengan jejak perubahan yang tercatat,
**Sehingga** jadwal donasi berikutnya tidak berlanjut sementara riwayat transaksi sebelumnya tetap terjaga dan tertelusur.

## Batasan Ruang Lingkup

- FR-012 membahas pembatalan **kesediaan donasi berulang**, **bukan** pengembalian dana (*refund*) atas transaksi yang telah berhasil.
- Menjeda donasi sementara dibahas pada **FR-011** dan berbeda dengan pembatalan.
- Pengaturan kesediaan awal berada pada **FR-003/FR-004**; pemberitahuan perubahan status, apabila disetujui, berkaitan dengan **FR-013**.
- FR-012 tidak mengasumsikan adanya autodebit atau pembatalan otomatis pada Payment Gateway Artivisi sebelum dukungan dan prosedurnya dikonfirmasi.
- Transaksi yang telah berhasil, `pending`, atau sedang diproses **tidak** otomatis dihapus atau dibatalkan oleh perubahan status kesediaan.

## Acceptance Criteria

### Checklist Awal (Sesuai Dokumen FR-012)
- [ ] Donatur atau pihak berwenang dapat memilih kesediaan donasi berulang yang valid untuk dibatalkan.
- [ ] Sistem memvalidasi hak akses dan ketentuan pembatalan sebelum mengubah status.
- [ ] Sistem memperbarui status kesediaan menjadi dibatalkan dan menyimpan waktu serta pelaku perubahan.
- [ ] Riwayat transaksi yang telah terjadi tetap dapat ditelusuri.
- [ ] Kesediaan yang tidak ditemukan, tidak dapat diakses, atau sudah dibatalkan tidak diubah secara keliru.
- [ ] Dampak pembatalan terhadap jadwal berikutnya dan transaksi yang sedang diproses mengikuti kebijakan yang telah disetujui.
- [ ] Pembatalan kesediaan tidak otomatis diperlakukan sebagai pengembalian dana transaksi yang telah berhasil.

### Format Given-When-Then
- **AC-01 (Berhasil Membatalkan Kesediaan):**
  *Given* kesediaan donasi berulang valid dan pengguna berwenang memenuhi ketentuan pembatalan,
  *When* pengguna memilih dan mengonfirmasi pembatalan,
  *Then* sistem memperbarui status menjadi dibatalkan, menyimpan waktu serta pelaku perubahan, dan mempertahankan riwayat transaksi sebelumnya.
- **AC-02 (Penolakan Tanpa Hak Akses):**
  *Given* pengguna tidak berwenang atas kesediaan donasi tersebut,
  *When* pengguna mencoba membatalkan kesediaan,
  *Then* sistem menolak pembatalan dan mempertahankan status semula.
- **AC-03 (Kesediaan Sudah Dibatalkan):**
  *Given* kesediaan donasi sudah berstatus dibatalkan,
  *When* permintaan pembatalan diajukan kembali,
  *Then* sistem tidak mengulang perubahan status dan menampilkan informasi sesuai aturan.
- **AC-04 (Transaksi Sedang Diproses / Pending):**
  *Given* terdapat transaksi yang berstatus `pending` atau sedang diproses,
  *When* pembatalan kesediaan dilakukan,
  *Then* catatan transaksi tetap dipertahankan dan diperlakukan sesuai kebijakan yang dikonfirmasi.
- **AC-05 (Transaksi Sudah Berhasil Sebelum Pembatalan):**
  *Given* terdapat transaksi yang telah berhasil sebelum pembatalan,
  *When* kesediaan donasi dibatalkan,
  *Then* transaksi berhasil tersebut tidak otomatis batal, tidak terhapus, dan tidak memicu pengembalian dana otomatis.
- **AC-06 (Gagal Menyimpan Pembatalan):**
  *Given* terjadi gangguan saat menyimpan perubahan status,
  *When* pembatalan diproses,
  *Then* sistem mempertahankan status sebelumnya dan mencatat kegagalan.

## Non-Functional Requirement Terkait

| Aspek | Kebutuhan Terkait | Acuan / Catatan |
| :--- | :--- | :--- |
| Keamanan dan hak akses | Hanya donatur pemilik kesediaan atau pihak berwenang yang dapat mengajukan pembatalan | NFR-001; autentikasi dan matriks peran perlu konfirmasi |
| Konsistensi data | Status pembatalan konsisten dan tidak menghapus riwayat transaksi | NFR-005; aturan retensi dan relasi data perlu disepakati |
| Keterlacakan | Pembatalan dapat ditelusuri berdasarkan ID kesediaan, waktu, dan pelaku perubahan | NFR-005; detail audit log perlu konfirmasi |
| Keandalan transaksi | Tidak mengubah transaksi menjadi gagal atau membatalkan transaksi berhasil tanpa proses sah | NFR-002; aturan transaksi berjalan perlu konfirmasi |

## Hal yang Perlu Dikonfirmasi kepada Klien

1. Siapa yang boleh membatalkan donasi berulang: donatur sendiri, staf, atau keduanya?
2. Apakah pembatalan berlaku langsung atau pada periode/tagihan berikutnya?
3. Apakah pembatalan bersifat permanen, atau donatur dapat membuat kesediaan baru setelahnya?
4. Apa yang terjadi pada tagihan yang sudah dibuat, sedang diproses, atau berstatus pending ketika pembatalan dilakukan?
5. Apakah pembatalan perlu diteruskan ke Payment Gateway Artivisi untuk menghentikan instruksi/mandat pembayaran berikutnya?
6. Apakah alasan pembatalan wajib dicatat?
7. Apakah transaksi yang sudah berhasil tetap tercatat dan tidak berubah ketika kesediaan dibatalkan?
8. Apakah pembatalan memicu pemberitahuan kepada donatur melalui FR-013?
9. Apakah staf memerlukan riwayat pembatalan dan kewenangan untuk melakukan pembatalan atas nama donatur?
