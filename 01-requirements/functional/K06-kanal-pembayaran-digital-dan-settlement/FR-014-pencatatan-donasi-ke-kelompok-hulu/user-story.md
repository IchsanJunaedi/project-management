# FR-014 — Pencatatan Donasi Hasil Transfer Langsung ke Kelompok Hulu via API

* **Prioritas MoSCoW:** Must have
* **Sumber Kebutuhan:** Baitulmal Tazkia (BMTZ) — Kontrak Integrasi Kelompok Hulu

## User Story
Sebagai **Sistem Rekonsiliasi & Settlement**, saya ingin mengirimkan data donasi baru hasil verifikasi transfer langsung ke API kelompok hulu (*Penerimaan Donasi*), sehingga pencatatan donatur dan penerbitan kwitansi tetap terpusat di modul penerimaan donasi.

## Acceptance Criteria
1. Saat Staf Keuangan menyelesaikan pencocokan manual atas transfer langsung (FR-013), sistem otomatis memanggil *endpoint* API kelompok *Penerimaan Donasi*.
2. Payload pengiriman memuat nominal donasi, tanggal transfer, program tujuan, serta identitas/kontak donatur dari konfirmasi WhatsApp.
3. Jika API kelompok hulu mengalami gangguan sementara, sistem memasukkan permintaan ke antrean coba ulang (*retry queue*) dan menandai status sinkronisasi sebagai `Menunggu Sinkron Hulu`.
