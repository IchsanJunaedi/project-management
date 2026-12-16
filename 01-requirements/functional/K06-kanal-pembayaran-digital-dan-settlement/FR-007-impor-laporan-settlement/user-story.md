# FR-007 — Impor Laporan Settlement Harian dari Payment Gateway Artivisi

* **Prioritas MoSCoW:** Must have
* **Sumber Kebutuhan:** Baitulmal Tazkia (BMTZ) — Workbook Modul K06

## User Story
Sebagai **Staf Keuangan**, saya ingin mengimpor laporan *settlement* harian dari Payment Gateway Artivisi baik melalui penarikan API otomatis maupun unggah file manual, sehingga rincian pencairan dana dan potongan biaya layanan tercatat di sistem.

## Acceptance Criteria
1. Sistem menyediakan opsi penarikan laporan *settlement* harian dari API Artivisi serta unggah manual berformat CSV/XLSX sebagai cadangan.
2. Sistem mem-parsing setiap baris transaksi *settlement* beserta nominal bruto, potongan biaya layanan (MDR), dan nominal bersih pencairan.
3. Sistem menampilkan ringkasan jumlah baris berhasil diimpor dan menolak baris dengan format kolom yang tidak sesuai standar.
