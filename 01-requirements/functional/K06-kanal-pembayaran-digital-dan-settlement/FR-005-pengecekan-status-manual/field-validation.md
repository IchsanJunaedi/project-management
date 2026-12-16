# Field Validation — FR-005 (Pengecekan Status Manual)

| Nama Field | Tipe Data | Wajib | Aturan Validasi | Pesan Error |
| :--- | :--- | :--- | :--- | :--- |
| `transaction_id` | UUID | Ya | Transaksi harus ada dan berstatus `PENDING` | Transaksi sudah berstatus final atau tidak ditemukan |
| `requested_by` | UUID | Ya | Pengguna memiliki peran `STAF_KEUANGAN` atau `ADMIN` | Akses ditolak untuk pengecekan manual |
