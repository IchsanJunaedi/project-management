# FR-008 — Impor File Mutasi Rekening Bank Baitulmal Tazkia

* **Prioritas MoSCoW:** Must have
* **Sumber Kebutuhan:** Baitulmal Tazkia (BMTZ) — Workbook Modul K06

## User Story
Sebagai **Staf Keuangan**, saya ingin mengunggah file mutasi rekening koran bank milik Baitulmal Tazkia ke dalam sistem, sehingga data dana masuk riil di rekening bank tersedia sebagai pembanding rekonsiliasi.

## Acceptance Criteria
1. Sistem mendukung unggah file mutasi rekening bank dalam format standar perbankan (CSV/MT940/XLSX) beserta pemilihan rekening tujuan BMTZ.
2. Sistem mengekstrak tanggal transaksi, keterangan berita transfer, tipe mutasi (Kredit/Debit), dan nominal setiap baris mutasi.
3. Transaksi bertipe Kredit otomatis diklasifikasikan sebagai kandidat dana masuk (*settlement* gateway, transfer langsung donatur, atau setoran tunai booth).
