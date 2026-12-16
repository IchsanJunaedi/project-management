# Field Validation — FR-010 (Rekonsiliasi Otomatis Bertingkat)

| Nama Field | Tipe Data | Wajib | Aturan Validasi | Pesan Error |
| :--- | :--- | :--- | :--- | :--- |
| `reconciliation_date` | Date (`YYYY-MM-DD`) | Ya | Tanggal periode rekonsiliasi valid | Periode tanggal rekonsiliasi tidak valid |
| `date_tolerance_days` | Integer | Ya | Nilai bulat antara `0` sampai `7` hari | Rentang toleransi tanggal di luar batas (0-7 hari) |
