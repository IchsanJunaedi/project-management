# Field Validation — FR-002 (Pemantauan Capaian Donasi)

| Nama Field | Tipe Data | Wajib | Aturan Validasi | Pesan Error |
| :--- | :--- | :--- | :--- | :--- |
| `program_filter` | UUID | Tidak | Jika diisi, harus terdaftar pada master program aktif | Program tidak ditemukan |
| `start_date` | Date (`YYYY-MM-DD`) | Tidak | Tidak boleh lebih besar dari `end_date` | Tanggal mulai tidak boleh melebihi tanggal akhir |
| `end_date` | Date (`YYYY-MM-DD`) | Tidak | Format tanggal valid ISO-8601 | Format tanggal akhir tidak valid |
| `status_filter` | Enum | Tidak | Hanya `ACTIVE`, `EXPIRED`, atau `INACTIVE` | Status tautan tidak valid |

## Field Output & Ringkasan Capaian (Read-Only)

| Nama Field | Tipe Data | Sumber | Keterangan |
| :--- | :--- | :--- | :--- |
| `total_donors` | Integer | Agregasi Transaksi | Jumlah donatur dengan transaksi berstatus berhasil pada tautan tersebut. |
| `total_collected` | Numeric | Agregasi Transaksi | Total nominal dana terkumpul (Rupiah) pada tautan tersebut. |
| `link_status` | Enum (`Aktif`, `Kedaluwarsa`, `Nonaktif`) | Sistem | Status tautan pembayaran saat ini. |
| `last_callback_at` | DateTime (ISO-8601) | Webhook / Callback | Waktu pembaruan otomatis terakhir (maks. 5 detik setelah callback berhasil). |
