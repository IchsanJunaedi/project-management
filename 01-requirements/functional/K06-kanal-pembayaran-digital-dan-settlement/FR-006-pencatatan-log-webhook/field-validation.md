# Field Validation — FR-006 (Pencatatan Log Audit Notifikasi)

| Nama Field | Tipe Data | Wajib | Aturan Validasi | Pesan Error |
| :--- | :--- | :--- | :--- | :--- |
| `reference_code` | String | Ya (saat pencarian) | Minimal 4 karakter alfanumerik | Masukkan minimal 4 karakter kode rujukan |
| `raw_payload` | JSON / Text | Ya (Sistem) | Tersimpan utuh tanpa modifikasi | Gagal menyimpan log audit sistem |
| `http_status` | Integer | Ya (Sistem) | Kode status HTTP 3 digit (`100`–`599`) | Kode HTTP tidak valid |
