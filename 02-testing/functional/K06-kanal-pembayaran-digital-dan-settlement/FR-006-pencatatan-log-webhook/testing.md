# Testing FR-006 — Pencatatan Log Webhook

| ID | Tipe | Skenario | Langkah Pengujian | Data Uji | Hasil yang Diharapkan | Status |
|---|---|---|---|---|---|---|
| `TC-006-01` | Positive | Menampilkan daftar log webhook | 1. Buka menu **Log Webhook** | - | Tabel menampilkan Waktu Terima, ID Transaksi, Event/Status, Kode HTTP, dan Aksi. | Pending |
| `TC-006-02` | Positive | Pencatatan otomatis saat webhook masuk | 1. Kirim request webhook dari payment gateway<br>2. Refresh halaman log | Event: `PAID` | Log baru otomatis muncul dengan payload lengkap, timestamp, dan status respon HTTP. | Pending |
| `TC-006-03` | Positive | Filter log berdasarkan status HTTP | 1. Pilih filter `Gagal (4xx/5xx)` atau `Sukses (200)`<br>2. Klik **Filter** | Status: `200 OK` | Tabel hanya menampilkan log sesuai status HTTP yang dipilih. | Pending |
| `TC-006-04` | Positive | Buka detail payload webhook | 1. Klik **Buka Detail** pada salah satu baris log | - | Sistem menampilkan isi JSON payload, header, dan pesan respon secara lengkap. | Pending |
