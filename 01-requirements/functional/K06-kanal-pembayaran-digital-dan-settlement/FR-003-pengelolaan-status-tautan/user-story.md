# FR-003 — Pengelolaan Status Aktif/Nonaktif Tautan Pembayaran

* **Prioritas MoSCoW:** Should have
* **Sumber Kebutuhan:** Baitulmal Tazkia (BMTZ) — Elisitasi Proses Penghimpunan Digital

## User Story
Sebagai **Penggalang Dana / Admin Program**, saya ingin menonaktifkan tautan pembayaran yang programnya sudah ditutup atau selesai, sehingga donatur tidak lagi mengirimkan dana ke program yang sudah berakhir.

## Acceptance Criteria
1. Pengguna berwenang dapat mengubah status tautan pembayaran dari `Aktif` menjadi `Nonaktif`.
2. Tautan yang sudah dinonaktifkan tidak lagi menerima transaksi baru, namun riwayat transaksi terdahulu tetap tersimpan dan dapat dilaporkan.
3. Sistem mencatat identitas pengguna dan waktu perubahan status tautan pada log aktivitas.
