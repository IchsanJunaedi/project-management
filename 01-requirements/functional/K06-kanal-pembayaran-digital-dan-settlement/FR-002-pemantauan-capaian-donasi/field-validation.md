# Field Validation — FR-002 (Pemantauan Capaian Donasi)

| Nama Field | Tipe Data | Wajib | Aturan Validasi | Pesan Error |
| :--- | :--- | :--- | :--- | :--- |
| `program_filter` | UUID | Tidak | Jika diisi, harus terdaftar pada master program aktif | Program tidak ditemukan |
| `start_date` | Date (`YYYY-MM-DD`) | Tidak | Tidak boleh lebih besar dari `end_date` | Tanggal mulai tidak boleh melebihi tanggal akhir |
| `end_date` | Date (`YYYY-MM-DD`) | Tidak | Format tanggal valid ISO-8601 | Format tanggal akhir tidak valid |
| `status_filter` | Enum | Tidak | Hanya `ACTIVE`, `EXPIRED`, atau `INACTIVE` | Status tautan tidak valid |
