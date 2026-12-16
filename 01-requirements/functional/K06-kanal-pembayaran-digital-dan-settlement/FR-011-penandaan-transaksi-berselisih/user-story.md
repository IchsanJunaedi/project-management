# FR-011 — Penandaan dan Tampilan Daftar Transaksi Berselisih

* **Prioritas MoSCoW:** Must have
* **Sumber Kebutuhan:** Baitulmal Tazkia (BMTZ) — Workbook Modul K06

## User Story
Sebagai **Staf Keuangan**, saya ingin sistem mengelompokkan transaksi yang tidak cocok dalam daftar selisih lengkap dengan dugaan penyebabnya, sehingga saya dapat segera menindaklanjuti perbedaan nominal atau keterlambatan pencairan.

## Acceptance Criteria
1. Transaksi yang gagal dicocokkan otomatis ditandai berstatus `Selisih` (*Unmatched/Discrepancy*).
2. Sistem menyertakan klasifikasi dugaan penyebab selisih otomatis: *Selisih Potongan Biaya Layanan (MDR)*, *Settlement Belum Cair (Pending Bank)*, *Transfer Langsung Tanpa Rujukan*, atau *Data Ganda*.
3. Pengguna dapat memfilter daftar selisih berdasarkan kategori dugaan penyebab dan rentang tanggal transaksi.
