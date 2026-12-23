# Field Validation — FR-001 (Pembuatan Tautan Pembayaran)

| Nama Field | Tipe Data | Wajib | Aturan Validasi | Pesan Error |
| :--- | :--- | :--- | :--- | :--- |
| `program_id` | UUID / String | Ya | Harus terdaftar pada master data program aktif BMTZ | Program donasi wajib dipilih |
| `amount` | Numeric | Ya (jika nominal tetap) | Nilai harus > 0 (minimal Rp 10.000) | Nominal donasi harus lebih dari 0 |
| `expires_at` | DateTime (ISO-8601) | Ya | Waktu kedaluwarsa harus lebih besar dari waktu saat ini | Batas waktu tautan tidak boleh di masa lalu |
| `reference_code` | String | Ya (Auto) | Unik di sistem, maksimal 50 karakter alfanumerik | Kode rujukan sudah digunakan |

## Field Pendukung & Respon Integrasi (Internal Sistem)

| Nama Field | Tipe Data | Sumber | Aturan & Keterangan |
| :--- | :--- | :--- | :--- |
| `amount_type` | Enum (`FIXED`, `OPEN`) | Input Admin | Menentukan apakah tautan memakai nominal tetap atau nominal bebas. |
| `payment_url` | URL String | API Artivisi | URL tautan pembayaran sekali bayar yang dikembalikan oleh Payment Gateway Artivisi. |
| `gateway_reference_id` | String | API Artivisi | ID rujukan transaksi dari Artivisi untuk pelacakan status & rekonsiliasi. |
| `link_status` | Enum (`ACTIVE`, `EXPIRED`, `PAID`) | Sistem | Status awal saat tautan berhasil dibuat adalah `ACTIVE`. |
| `created_by` | UUID | Sistem | ID Penggalang Dana / Admin Program pembuat tautan. |
