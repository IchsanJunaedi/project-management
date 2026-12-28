# Testing FR-005 — Pengecekan Status Manual

| ID | Tipe | Skenario | Langkah Pengujian | Data Uji | Hasil yang Diharapkan | Status |
|---|---|---|---|---|---|---|
| `TC-005-01` | Positive | Menampilkan daftar transaksi untuk cek status | 1. Buka menu **Pengecekan Status Manual** | - | Tabel menampilkan Tanggal, Kode Transaksi, Nama Donatur, Program Donasi, Nominal, Status, dan Aksi. | Pending |
| `TC-005-02` | Positive | Pencarian berdasarkan nama donatur / kode | 1. Isi **Cari Donatur / Kode**<br>2. Klik **Filter** | Keyword: `Ahmad Fauzi` | Tabel hanya menampilkan transaksi milik Ahmad Fauzi. | Pending |
| `TC-005-03` | Positive | Cek ulang status transaksi yang masih pending | 1. Pada transaksi berstatus `Menunggu`, klik **Cek Status** | Kode: `BMTZ-TAHFIDZ-001` | Sistem memanggil gateway pembayaran dan memperbarui status transaksi sesuai respon terbaru. | Pending |
| `TC-005-04` | Positive | Filter berdasarkan rentang periode | 1. Pilih **Periode**<br>2. Klik **Filter** | `01/12/26 - 31/12/26` | Tabel hanya menampilkan transaksi pada periode tersebut. | Pending |
