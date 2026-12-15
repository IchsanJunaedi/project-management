# FR-005 — Pengecekan Status Transaksi Manual (Inquiry API)

* **Prioritas MoSCoW:** Should have
* **Sumber Kebutuhan:** Baitulmal Tazkia (BMTZ) — Penanganan Gangguan Jaringan

## User Story
Sebagai **Staf Keuangan BMTZ**, saya ingin memicu pengecekan ulang status transaksi langsung ke API *inquiry* Payment Gateway Artivisi, sehingga transaksi yang tertunda akibat gangguan jaringan *webhook* tetap dapat dipastikan status akhirnya.

## Acceptance Criteria
1. Sistem menyediakan tombol **"Cek Status ke Gateway"** pada detail transaksi berstatus `Menunggu`.
2. Sistem memanggil API *inquiry* status Artivisi berdasarkan ID transaksi dan memperbarui status lokal sesuai respons terbaru.
3. Jika API Artivisi tidak merespons dalam 10 detik, sistem menampilkan pesan batas waktu (*timeout*) tanpa mengubah status data yang ada.
