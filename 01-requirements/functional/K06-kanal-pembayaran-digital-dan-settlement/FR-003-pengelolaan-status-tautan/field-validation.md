# Field Validation — FR-003 (Pengelolaan Status Tautan)

| Nama Field | Tipe Data | Wajib | Aturan Validasi | Pesan Error |
| :--- | :--- | :--- | :--- | :--- |
| `payment_link_id` | UUID | Ya | Terdaftar dan saat ini berstatus `ACTIVE` | Tautan tidak ditemukan atau sudah nonaktif |
| `status` | Enum | Ya | Hanya menerima nilai `INACTIVE` | Perubahan status tidak diizinkan |
| `reason` | String | Tidak | Maksimal 255 karakter | Alasan penonaktifan maksimal 255 karakter |

## Field Log Aktivitas (Audit Trail — Internal Sistem)

| Nama Field | Tipe Data | Sumber | Keterangan |
| :--- | :--- | :--- | :--- |
| `changed_by` | UUID / String | Sistem (Auth) | Identitas Penggalang Dana / Admin Program yang menonaktifkan tautan. |
| `changed_at` | DateTime (ISO-8601) | Sistem | Waktu perubahan status tautan dari `ACTIVE` menjadi `INACTIVE`. |
| `previous_status` | Enum (`ACTIVE`) | Sistem | Status tautan sebelum perubahan. |
| `new_status` | Enum (`INACTIVE`) | Sistem | Status tautan setelah perubahan. |
