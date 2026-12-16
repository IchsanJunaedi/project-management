# Field Validation — FR-003 (Pengelolaan Status Tautan)

| Nama Field | Tipe Data | Wajib | Aturan Validasi | Pesan Error |
| :--- | :--- | :--- | :--- | :--- |
| `payment_link_id` | UUID | Ya | Terdaftar dan saat ini berstatus `ACTIVE` | Tautan tidak ditemukan atau sudah nonaktif |
| `status` | Enum | Ya | Hanya menerima nilai `INACTIVE` | Perubahan status tidak diizinkan |
| `reason` | String | Tidak | Maksimal 255 karakter | Alasan penonaktifan maksimal 255 karakter |
