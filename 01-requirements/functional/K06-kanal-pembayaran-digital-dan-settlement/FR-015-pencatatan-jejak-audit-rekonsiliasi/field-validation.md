# Field Validation — FR-015

| Field | Tipe | Wajib | Aturan Validasi | Pesan Error |
| :--- | :--- | :--- | :--- | :--- |
| `audit_id` | string | Ya | UUID atau ID log unik | ID audit wajib ada |
| `file_hash` | string | Ya (batch) | SHA-256 hex (64 karakter) | Hash file tidak valid |
| `external_tx_id` | string | Ya | Tidak kosong | ID transaksi eksternal wajib diisi |
| `old_status` | string | Ya | Status sebelumnya (atau `NONE` saat impor awal) | Status awal wajib dicatat |
| `new_status` | string | Ya | Transisi status yang valid | Transisi status tidak valid |
| `actor_id` | string | Ya | ID pengguna/sistem pelaku perubahan | Pelaku perubahan wajib dicatat |
| `timestamp` | datetime | Ya | Format ISO-8601 | Format waktu tidak valid |
