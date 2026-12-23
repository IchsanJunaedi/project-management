# Field Validation — FR-015 (Pencatatan Jejak Audit Rekonsiliasi)

| Nama Field | Tipe Data | Wajib | Aturan Validasi | Pesan Error |
| :--- | :--- | :--- | :--- | :--- |
| `actor_user_id` | UUID | Ya (Auto) | ID pengguna terautentikasi yang melakukan perubahan | Identitas pelaku perubahan tidak valid |
| `entity_id` | UUID | Ya (Auto) | ID transaksi atau mutasi yang diubah statusnya | Referensi entitas audit kosong |
| `action_timestamp` | DateTime (ISO-8601) | Ya (Auto) | Stempel waktu server saat aksi dieksekusi | Stempel waktu audit tidak valid |
