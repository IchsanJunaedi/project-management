# Field Validation — FR-004 (Sinkronisasi Status Webhook)

| Nama Field | Tipe Data | Wajib | Aturan Validasi | Pesan Error |
| :--- | :--- | :--- | :--- | :--- |
| `x_signature` | String (Header) | Ya | Cocok dengan hasil hash HMAC-SHA256 kunci rahasia Artivisi | HTTP 401: Signature webhook tidak valid |
| `transaction_id` | String | Ya | Harus cocok dengan `reference_code` yang tersimpan di sistem | HTTP 404: Transaksi tidak ditemukan |
| `payment_status` | Enum | Ya | Nilai valid: `PENDING`, `PAID`, `FAILED`, `EXPIRED` | HTTP 400: Status pembayaran tidak dikenali |
| `paid_amount` | Numeric | Ya | Harus sama dengan nominal tagihan transaksi | HTTP 422: Nominal pembayaran tidak sesuai |

## Pemetaan Status Artivisi → Internal BMTZ

| Status Artivisi (`payment_status`) | Status Internal BMTZ | Keterangan |
| :--- | :--- | :--- |
| `PENDING` | `Menunggu` | Donatur belum menyelesaikan pembayaran. |
| `PAID` | `Berhasil` | Pembayaran terkonfirmasi; saldo/capaian donasi diperbarui (idempotent). |
| `FAILED` | `Gagal` | Pembayaran ditolak atau gagal diproses oleh kanal pembayaran. |
| `EXPIRED` | `Kedaluwarsa` | Batas waktu pembayaran telah terlewati tanpa pelunasan. |
