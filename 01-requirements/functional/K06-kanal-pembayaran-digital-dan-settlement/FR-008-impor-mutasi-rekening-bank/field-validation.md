# Field Validation — FR-008 (Impor Mutasi Rekening Bank)

| Nama Field | Tipe Data | Wajib | Aturan Validasi | Pesan Error |
| :--- | :--- | :--- | :--- | :--- |
| `bank_account_id` | UUID | Ya | Harus terdaftar pada master rekening resmi BMTZ | Rekening bank BMTZ tidak ditemukan |
| `statement_file` | File (CSV/XLSX) | Ya | Ukuran maksimal 10 MB dan tidak terenkripsi kata sandi | File mutasi bank tidak dapat dibaca |
| `transaction_amount` | Numeric | Ya | Nilai nominal pada setiap baris harus > 0 | Nominal baris mutasi tidak valid |
