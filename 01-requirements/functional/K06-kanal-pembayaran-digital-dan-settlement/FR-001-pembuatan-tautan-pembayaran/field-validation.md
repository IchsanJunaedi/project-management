# Field Validation — FR-001 (Pembuatan Tautan Pembayaran)

| Nama Field | Tipe Data | Wajib | Aturan Validasi | Pesan Error |
| :--- | :--- | :--- | :--- | :--- |
| `program_id` | UUID / String | Ya | Harus terdaftar pada master data program aktif BMTZ | Program donasi wajib dipilih |
| `amount` | Numeric | Ya (jika nominal tetap) | Nilai harus > 0 (minimal Rp 10.000) | Nominal donasi harus lebih dari 0 |
| `expires_at` | DateTime (ISO-8601) | Ya | Waktu kedaluwarsa harus lebih besar dari waktu saat ini | Batas waktu tautan tidak boleh di masa lalu |
| `reference_code` | String | Ya (Auto) | Unik di sistem, maksimal 50 karakter alfanumerik | Kode rujukan sudah digunakan |
