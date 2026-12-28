# Testing FR-002 — Pemantauan Capaian Donasi

| ID | Tipe | Skenario | Langkah Pengujian | Data Uji | Hasil yang Diharapkan | Status |
|---|---|---|---|---|---|---|
| `TC-002-01` | Positive | Menampilkan daftar capaian donasi | 1. Buka menu **Pemantauan Capaian Donasi** | - | Tabel menampilkan kolom Kode Tautan, Program Donasi, Donatur, Total Terkumpul, Status, Tanggal, dan Aksi. | Pending |
| `TC-002-02` | Positive | Filter berdasarkan kata kunci | 1. Isi kolom **Cari (Kode / Program)**<br>2. Klik **Filter** | Keyword: `TAHFIDZ` | Tabel hanya menampilkan baris yang kode atau nama programnya mengandung kata `TAHFIDZ`. | Pending |
| `TC-002-03` | Positive | Filter berdasarkan status | 1. Pilih status pada dropdown **Status**<br>2. Klik **Filter** | Status: `Aktif` | Tabel hanya menampilkan tautan dengan status `Aktif`. | Pending |
| `TC-002-04` | Positive | Filter berdasarkan rentang periode | 1. Atur rentang tanggal pada **Periode**<br>2. Klik **Filter** | `01/12/26 - 31/12/26` | Tabel hanya menampilkan data dalam rentang tanggal tersebut. | Pending |
| `TC-002-05` | Negative | Pencarian tidak ditemukan | 1. Isi kata kunci yang tidak ada di sistem<br>2. Klik **Filter** | Keyword: `XYZ-999` | Tabel menampilkan pesan *empty state* (mis. *"Data tidak ditemukan"*). | Pending |
| `TC-002-06` | Positive | Membuka detail capaian donasi | 1. Klik aksi **Buka Detail** pada salah satu baris | - | Halaman detail menampilkan rincian capaian dan daftar transaksi pada tautan tersebut. | Pending |
