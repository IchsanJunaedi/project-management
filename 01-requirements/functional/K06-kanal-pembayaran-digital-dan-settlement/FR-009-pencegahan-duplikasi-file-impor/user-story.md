# FR-009 — Pencegahan Duplikasi Unggahan File Settlement dan Mutasi Bank

* **Prioritas MoSCoW:** Must have
* **Sumber Kebutuhan:** Baitulmal Tazkia (BMTZ) — Workbook Modul K06

## User Story
Sebagai **Staf Keuangan**, saya ingin sistem mendeteksi dan menolak file laporan *settlement* atau mutasi bank yang pernah diunggah sebelumnya, sehingga tidak terjadi pencatatan saldo masuk ganda.

## Acceptance Criteria
1. Sistem menghitung nilai *checksum* (SHA-256) setiap file yang diunggah dan membandingkannya dengan riwayat unggahan di basis data.
2. Jika *hash* file identik ditemukan, sistem langsung menolak unggahan dengan menampilkan informasi kapan dan oleh siapa file tersebut pertama kali diunggah.
3. Jika berbeda file namun rentang tanggal mutasinya beririsan dengan data tersimpan, sistem memberikan peringatan konfirmasi sebelum memproses baris baru yang belum tercatat.
