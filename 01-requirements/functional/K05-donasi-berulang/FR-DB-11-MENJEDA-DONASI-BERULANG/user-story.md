# User Story — FR-DB-11: Menjeda Donasi Berulang

> **Acuan:** `FR_011_Menjeda_Donasi_Berulang_Final_v1 (1).docx` (Versi 1.0, 25 November 2026; acuan SRS dan BRS Fitur 4 versi 1.0, 14 November 2026).
> **Status:** Draft untuk Review dan Validasi Klien (ketentuan waktu jeda, dampak pada jadwal/tagihan berjalan, dan mekanisme aktivasi kembali belum ditetapkan).

## Identitas Kebutuhan

| Informasi | Keterangan |
| :--- | :--- |
| **ID Kebutuhan** | FR-011 (Folder Repo: `FR-DB-11`) |
| **Nama Kebutuhan** | Menjeda Donasi Berulang |
| **Aktor Utama** | Donatur; staf internal Baitulmal Tazkia atau pihak berwenang sesuai hak akses; Sistem Fitur 4 |
| **Pemicu** | Donatur atau pihak berwenang memilih tindakan jeda pada kesediaan donasi berulang yang masih aktif |
| **Kondisi Awal** | Data kesediaan donasi berulang tersedia dan dapat diidentifikasi; pengguna memiliki hak untuk melakukan tindakan jeda |
| **Prioritas MoSCoW (Usulan)** | **Should Have** — usulan (mengikuti BR-008 berprioritas Sedang; perlu persetujuan klien) |
| **Tingkat Kesulitan (Usulan)** | **3 — Medium** |

## User Story

**Sebagai** Donatur pemilik kesediaan donasi berulang atau Staf internal Baitulmal Tazkia yang berwenang,
**Saya ingin** menjeda kesediaan donasi berulang yang masih aktif dan melihat perubahan statusnya tercatat dengan jelas,
**Sehingga** pelaksanaan donasi berikutnya dapat mengikuti kebijakan jeda organisasi tanpa membatalkan kesediaan donasi secara permanen.

## Batasan Ruang Lingkup

- FR-011 **hanya** membahas tindakan menjeda kesediaan donasi berulang dan pencatatan perubahan statusnya.
- FR-011 **tidak** membatalkan kesediaan donasi secara permanen (pembatalan berada pada **FR-012**).
- Pengaturan nominal, jadwal, dan peruntukan awal berada pada **FR-003**; penyimpanan kesediaan pada **FR-004**.
- Pemberitahuan perubahan status, apabila disetujui, berkaitan dengan **FR-013**.
- FR-011 tidak menetapkan autodebit, penghentian mandat pembayaran di gateway, atau pembatalan otomatis transaksi yang sedang diproses sebelum mekanismenya dikonfirmasi.
- Mekanisme aktivasi kembali (*resume*) belum ditetapkan apakah termasuk ruang lingkup Fitur 4 dan masih menunggu konfirmasi klien.

## Acceptance Criteria

### Checklist Awal (Sesuai Dokumen FR-011)
- [ ] Donatur atau pihak berwenang dapat memilih kesediaan donasi berulang yang valid untuk dijeda.
- [ ] Sistem memvalidasi hak akses sebelum mengubah status.
- [ ] Sistem memperbarui status kesediaan menjadi dijeda sesuai aturan yang disepakati.
- [ ] Sistem menyimpan informasi perubahan sehingga dapat ditelusuri.
- [ ] Kesediaan yang tidak ditemukan, tidak dapat diakses, atau sudah dibatalkan tidak diubah secara keliru.
- [ ] Dampak jeda terhadap jadwal/tagihan berikutnya mengikuti kebijakan yang telah disetujui.

### Format Given-When-Then
- **AC-01 (Berhasil Menjeda Kesediaan Aktif):**
  *Given* kesediaan donasi berulang tersedia dengan status aktif dan pengguna memiliki hak akses yang sah,
  *When* pengguna memilih dan mengonfirmasi tindakan jeda,
  *Then* sistem memperbarui status kesediaan menjadi dijeda, menyimpan waktu serta pelaku perubahan, dan menerapkan aturan jeda pada jadwal berikutnya sesuai kebijakan.
- **AC-02 (Penolakan Tanpa Hak Akses):**
  *Given* pengguna tidak memiliki kewenangan atas kesediaan donasi yang dipilih,
  *When* pengguna mencoba mengajukan jeda,
  *Then* sistem menolak permintaan dan mempertahankan status kesediaan semula.
- **AC-03 (Kesediaan Sudah Dijeda atau Dibatalkan):**
  *Given* kesediaan donasi berulang sudah berstatus dijeda atau dibatalkan,
  *When* permintaan jeda diajukan kembali,
  *Then* sistem tidak melakukan perubahan status yang tidak diperlukan dan menampilkan informasi sesuai aturan.
- **AC-04 (Terdapat Tagihan/Pembayaran Sedang Diproses):**
  *Given* ada tagihan/pembayaran yang masih berstatus `pending` atau sedang diproses ketika jeda diajukan,
  *When* pengguna mengajukan jeda,
  *Then* sistem tidak otomatis menganggap transaksi yang sedang berjalan sebagai batal dan memperlakukannya sesuai kebijakan yang dikonfirmasi.
- **AC-05 (Gagal Menyimpan Perubahan):**
  *Given* terjadi gangguan saat menyimpan perubahan status jeda,
  *When* konfirmasi jeda diproses,
  *Then* sistem mempertahankan status lama dan mencatat kegagalan untuk penelusuran.

## Non-Functional Requirement Terkait

| Aspek | Kebutuhan Terkait | Acuan / Catatan |
| :--- | :--- | :--- |
| Keamanan dan hak akses | Hanya donatur pemilik kesediaan atau pihak berwenang yang dapat mengajukan jeda | NFR-001; autentikasi dan matriks peran perlu konfirmasi |
| Konsistensi data | Status diperbarui konsisten tanpa status ganda yang bertentangan | NFR-005; aturan transisi status perlu disepakati |
| Keterlacakan | Perubahan dapat ditelusuri berdasarkan identitas kesediaan dan waktu perubahan | NFR-005; detail audit log perlu konfirmasi |
| Kemudahan penggunaan | Tindakan jeda dan dampaknya disampaikan secara mudah dipahami | NFR-004; detail UI perlu konfirmasi |

## Hal yang Perlu Dikonfirmasi kepada Klien

1. Siapa yang boleh menjeda donasi berulang: donatur sendiri, staf, atau keduanya?
2. Apakah jeda berlaku langsung atau mulai pada periode/tagihan berikutnya?
3. Apa yang terjadi pada tagihan yang sudah dibuat, sedang diproses, atau berstatus pending ketika jeda diajukan?
4. Apakah donatur wajib mengisi alasan jeda?
5. Apakah jeda memiliki batas waktu atau dapat berlangsung sampai donatur mengaktifkannya kembali?
6. Bagaimana mekanisme mengaktifkan kembali donasi yang dijeda, dan apakah aktivasi kembali termasuk ruang lingkup Fitur 4?
7. Apakah jeda perlu diteruskan ke Payment Gateway Artivisi atau hanya mengubah jadwal pada sistem Fitur 4?
8. Informasi apa yang perlu ditampilkan dan apakah perubahan status memicu pemberitahuan melalui FR-013?
9. Apakah staf memerlukan riwayat jeda dan hak untuk mengubah status?
