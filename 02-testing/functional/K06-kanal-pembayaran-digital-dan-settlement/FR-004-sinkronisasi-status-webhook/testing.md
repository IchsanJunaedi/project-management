# Testing FR-004 — Sinkronisasi Status Webhook

| ID | Tipe | Skenario | Langkah Pengujian | Data Uji | Hasil yang Diharapkan | Status |
|---|---|---|---|---|---|---|
| `TC-004-01` | Positive | Menerima webhook pembayaran berhasil | 1. Kirim payload webhook `PAID` dari Artivisi<br>2. Buka **Log Webhook Artivisi** | ID: `BMTZ-TAHFIDZ-001`<br>Status: `PAID` | Status internal berubah menjadi `Berhasil`, respon `HTTP 200 OK`, dan tercatat di log. | Pending |
| `TC-004-02` | Positive | Menerima webhook status `PENDING` | 1. Kirim payload webhook `PENDING` | Status: `PENDING` | Status internal tercatat sebagai `Menunggu` dengan respon `HTTP 200 OK`. | Pending |
| `TC-004-03` | Positive | Menerima webhook status `EXPIRED` / `FAILED` | 1. Kirim payload webhook `EXPIRED` atau `FAILED` | Status: `FAILED` | Status internal berubah menjadi `Kedaluwarsa` / `Gagal` dan tercatat di log. | Pending |
| `TC-004-04` | Positive | Filter log berdasarkan ID Transaksi | 1. Isi **Cari ID Transaksi**<br>2. Klik **Filter** | `BMTZ-INFAK-002` | Tabel hanya menampilkan log untuk ID transaksi tersebut. | Pending |
| `TC-004-05` | Positive | Melihat detail payload webhook | 1. Klik **Buka Detail** pada salah satu log | - | Sistem menampilkan detail waktu terima, payload, waktu proses, dan respon HTTP. | Pending |
