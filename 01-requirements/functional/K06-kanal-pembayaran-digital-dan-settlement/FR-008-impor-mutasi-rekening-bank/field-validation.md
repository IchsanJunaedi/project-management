# Field Validation — FR-008 (Impor Mutasi Rekening Bank)

| Nama Field | Tipe Data | Wajib | Aturan Validasi | Pesan Error |
| :--- | :--- | :--- | :--- | :--- |
| `bank_account_id` | UUID | Ya | Harus terdaftar pada master rekening resmi BMTZ | Rekening bank BMTZ tidak ditemukan |
| `statement_file` | File (CSV/XLSX) | Ya | Ukuran maksimal 10 MB dan tidak terenkripsi kata sandi | File mutasi bank tidak dapat dibaca |
| `transaction_amount` | Numeric | Ya | Nilai nominal pada setiap baris harus > 0 | Nominal baris mutasi tidak valid |

## Field Ekstraksi & Atribut Pendukung (Internal Sistem)

| Nama Field | Tipe Data | Sumber | Aturan & Keterangan |
| :--- | :--- | :--- | :--- |
| `transaction_date` | Date | File Mutasi | Diekstrak dari kolom tanggal transaksi (format distandarkan ke `YYYY-MM-DD`). |
| `description` | Text | File Mutasi | Keterangan/berita transfer asli dari bank untuk kebutuhan pencocokan rekonsiliasi. |
| `mutation_type` | Enum (`CREDIT`, `DEBIT`) | File Mutasi | Tipe mutasi baris rekening. |
| `candidate_category` | Enum | Sistem | Untuk baris `CREDIT`: otomatis diklasifikasikan sebagai *Settlement Gateway*, *Transfer Langsung Donatur*, atau *Setoran Tunai Booth*. |
| `import_batch_id` | UUID | Sistem | ID unik batch impor untuk audit dan pelacakan riwayat unggah. |
| `file_format` | Enum (`CSV`, `MT940`, `XLSX`) | File Mutasi | Terdeteksi dari ekstensi dan header file sesuai dukungan standar perbankan. |
