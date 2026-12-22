# Field Validation — FR-014

| Field | Tipe | Wajib | Aturan Validasi | Pesan Error |
| :--- | :--- | :--- | :--- | :--- |
| `reference_id` | string | Ya | Unik per transaksi | Nomor rujukan wajib diisi |
| `program_id` | string | Ya | Harus terdaftar dan berstatus aktif | Program hulu tidak ditemukan atau tidak aktif |
| `amount` | decimal | Ya | `> 0`, sesuai batas kanal | Nominal donasi harus lebih dari 0 |
| `settlement_status` | enum | Ya | `PAID`, `SETTLED` | Status belum layak disinkronkan |
| `idempotency_key` | string | Ya | Unik per event pengiriman (8–128 karakter) | Idempotency key wajib ada |
