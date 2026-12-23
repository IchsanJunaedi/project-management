# FR-PD-04 — Manajemen Status Pembayaran

## Diagram Alur & Transisi Status (Preview di GitHub)
> Catatan: Fitur ini menangani pembaruan status transaksi donasi berdasarkan konfirmasi dari kanal pembayaran / gateway (webhook, callback, atau rekonsiliasi manual). File `bpmn.xml` dapat dibuka menggunakan *editor* BPMN 2.0 (seperti `demo.bpmn.io`).

![State Machine Status Pembayaran](ui-mockup/ui-mockup-state-machine-status-pembayaran.png)
![Monitor Status dan Riwayat Webhook](ui-mockup/ui-mockup-monitor-status-dan-riwayat-webhook.png)
## Ringkasan Fitur
- **ID FR:** FR-PD-04
- **Nama Folder:** `FR-PD-04-manajemen-status-pembayaran`
- **Subsistem:** Kelompok 1 — Penerimaan Donasi (K01)
- **Prioritas (MoSCoW):** Must Have
- **Tipe Antarmuka:** Backend Webhook & Dashboard Admin / API

## User Story
- **Sebagai** sistem penerimaan donasi / administrator keuangan,
- **Saya ingin** sistem dapat menerima pembaruan status pembayaran dari gateway/kanal dan memperbarui status transaksi donasi secara otomatis,
- **Agar** status donasi akurat (`Pending`, `Paid`, `Failed`, `Expired`) dan siap digunakan untuk tanda terima donatur serta subsistem hilir.

## Acceptance Criteria (Given - When - Then)

### Skenario 1: Penerimaan pembaruan status valid (Pending -> Paid / Success)
- **Given** transaksi donasi dengan kode referensi terdaftar berstatus `PENDING`,
- **When** sistem menerima notifikasi pembayaran sukses dari gateway/kanal dengan referensi yang valid,
- **Then** status transaksi diperbarui menjadi `PAID`, waktu bayar dicatat, riwayat status ditulis ke log audit, dan memicu notifikasi bukti donasi.

### Skenario 2: Transisi status tidak valid (Transaksi sudah PAID tidak boleh diubah)
- **Given** transaksi donasi sudah berstatus akhir `PAID`,
- **When** sistem menerima notifikasi pembaruan status baru (misal `EXPIRED` atau `FAILED`) untuk transaksi tersebut,
- **Then** sistem menolak perubahan status, tidak mengubah data, dan mencatat peringatan / log kesalahan konflik status.

### Skenario 3: Pembaruan status transaksi kedaluwarsa atau gagal
- **Given** transaksi donasi berstatus `PENDING` melewati batas waktu pembayaran atau ditolak bank,
- **When** sistem menerima status kedaluwarsa/gagal dari kanal,
- **Then** status transaksi diperbarui menjadi `EXPIRED` / `FAILED`, dan membebaskan alokasi program jika diperlukan.

### Skenario 4: Kode referensi tidak ditemukan
- **Given** notifikasi status masuk dengan kode referensi yang tidak terdaftar di database,
- **When** validasi referensi dijalankan,
- **Then** sistem menolak pembaruan dengan respons kesalahan (`404 Not Found`) dan mencatatnya di log error audit.
