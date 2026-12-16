# FR-006 — Pencatatan Log Audit Notifikasi Pembayaran

* **Prioritas MoSCoW:** Must have
* **Sumber Kebutuhan:** Baitulmal Tazkia (BMTZ) — Kepatuhan Audit Keuangan

## User Story
Sebagai **Staf Keuangan / Auditor Internal**, saya ingin sistem menyimpan seluruh riwayat notifikasi masuk dan keluar dari *payment gateway*, sehingga tersedia jejak audit lengkap apabila terjadi sengketa pembayaran dengan donatur.

## Acceptance Criteria
1. Setiap *payload* notifikasi *webhook* dan respons API disimpan lengkap beserta stempel waktu (*timestamp*), kode status HTTP, dan alamat IP pengirim.
2. Data log bersifat *append-only* (tidak dapat diubah maupun dihapus oleh pengguna aplikasi mana pun).
3. Staf berwenang dapat mencari log berdasarkan kode rujukan transaksi.
