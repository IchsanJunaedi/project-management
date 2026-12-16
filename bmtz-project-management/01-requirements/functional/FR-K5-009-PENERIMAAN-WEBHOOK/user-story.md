# User Story — FR-009: Penerimaan Webhook

**Aktor:** Payment gateway / sistem pembayaran

**User story**

Sebagai sistem pembayaran, saya ingin memverifikasi keaslian sumber/signature webhook dan mencegah event duplikat mengubah transaksi berulang kali, agar pembaruan status transaksi aman, akurat, dan konsisten.

## Kriteria penerimaan
- Webhook dengan signature/sumber tidak valid ditolak dan dicatat tanpa mengubah status transaksi.
- Webhook valid diproses satu kali secara logis; event duplikat tidak mengubah transaksi berulang kali.
- Waktu respons webhook memenuhi acuan kinerja yang ditetapkan dalam draft SRS (P95 tidak melebihi 2,0 detik).

## Batasan
FR-009 berfokus pada penerimaan, verifikasi keaslian, dan deduplikasi event webhook. Kontrak API resmi dan skema payload mengikuti dokumentasi vendor gateway.

## Catatan klarifikasi
Detail signature/header autentikasi, kunci deduplikasi event, serta penanganan event terlambat atau berstatus belum pasti (`pending`/`unknown`) perlu dikonfirmasi sesuai dokumentasi gateway.