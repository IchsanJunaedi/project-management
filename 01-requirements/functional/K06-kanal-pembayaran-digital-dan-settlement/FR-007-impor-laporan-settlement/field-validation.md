# Field Validation — FR-007 (Impor Laporan Settlement)

| Nama Field | Tipe Data | Wajib | Aturan Validasi | Pesan Error |
| :--- | :--- | :--- | :--- | :--- |
| `settlement_date` | Date (`YYYY-MM-DD`) | Ya | Format tanggal valid dan tidak melebihi tanggal hari ini | Tanggal settlement tidak valid |
| `settlement_file` | File (CSV/XLSX) | Ya (jika unggah manual) | Ukuran maksimal 10 MB, header kolom sesuai template Artivisi | Format atau struktur file settlement tidak sesuai |
| `gateway_ref_id` | String | Ya | Harus ada pada setiap baris transaksi *settlement* | ID referensi transaksi gateway kosong |
