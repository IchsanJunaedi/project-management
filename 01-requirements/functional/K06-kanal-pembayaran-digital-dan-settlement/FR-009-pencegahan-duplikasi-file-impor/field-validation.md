# Field Validation — FR-009 (Pencegahan Duplikasi File Impor)

| Nama Field | Tipe Data | Wajib | Aturan Validasi | Pesan Error |
| :--- | :--- | :--- | :--- | :--- |
| `file_hash` | String (SHA-256) | Ya (Auto) | Harus unik pada tabel riwayat impor dokumen | File ini sudah pernah diunggah sebelumnya |
| `period_range` | DateRange | Ya (Auto) | Pengecekan irisan tanggal transaksi dengan data terimpor | Terdapat irisan tanggal mutasi dengan data yang sudah ada |
