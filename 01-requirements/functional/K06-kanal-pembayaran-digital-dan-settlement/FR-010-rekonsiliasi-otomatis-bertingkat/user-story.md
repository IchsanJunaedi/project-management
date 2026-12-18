# FR-010 — Pencocokan Otomatis Bertingkat antara Donasi Digital dan Settlement

* **Prioritas MoSCoW:** Must have
* **Sumber Kebutuhan:** Baitulmal Tazkia (BMTZ) — Workbook Modul K06

## User Story
Sebagai **Staf Keuangan**, saya ingin sistem mencocokkan catatan donasi digital secara otomatis dengan laporan *settlement* dan mutasi bank berdasarkan aturan bertingkat, sehingga pekerjaan pencocokan harian berjalan cepat tanpa pengecekan satu per satu.

## Acceptance Criteria
1. Sistem menjalankan pencocokan otomatis dalam 3 tahap berurutan: (1) kecocokan tepat kode rujukan donasi, (2) kecocokan nominal bersih dan rentang tanggal toleransi H+0 s.d. H+2, serta (3) kemiripan keterangan transaksi.
2. Pasangan transaksi yang cocok pada tahap 1 atau 2 otomatis ditandai berstatus `Tercocokkan` (*Matched*).
3. Hasil ringkasan rekonsiliasi otomatis menampilkan jumlah transaksi cocok, total nominal terverifikasi, dan jumlah transaksi yang masuk daftar selisih.
