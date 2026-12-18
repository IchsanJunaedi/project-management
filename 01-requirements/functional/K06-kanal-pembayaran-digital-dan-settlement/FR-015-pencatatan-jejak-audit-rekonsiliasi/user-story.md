# FR-015 — Pencatatan Jejak Audit Permanen untuk Pencocokan Manual

* **Prioritas MoSCoW:** Must have
* **Sumber Kebutuhan:** Baitulmal Tazkia (BMTZ) — Workbook Modul K06

## User Story
Sebagai **Auditor Internal / Manajer Keuangan**, saya ingin setiap tindakan pencocokan manual dan perubahan status selisih tercatat dalam jejak audit (*audit trail*) yang tidak dapat diubah, sehingga akuntabilitas pengelolaan dana umat terjaga.

## Acceptance Criteria
1. Setiap pencocokan manual (FR-013) atau perubahan status selisih otomatis merekam identitas pengguna, stempel waktu (UTC/WIB), status sebelum, status sesudah, dan alasan perubahan.
2. Catatan jejak audit bersifat permanen (*immutable/append-only*) dan tidak memiliki fitur ubah maupun hapus di antarmuka maupun API.
3. Pengguna berwenang dapat menelusuri riwayat audit berdasarkan ID mutasi bank, kode transaksi, atau nama staf keuangan.
