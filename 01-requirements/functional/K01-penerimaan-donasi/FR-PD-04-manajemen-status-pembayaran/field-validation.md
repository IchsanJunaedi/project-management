# Field & Request Validation — FR-PD-04: Manajemen Status Pembayaran

## Aturan Umum Validasi
- Validasi dilakukan sebelum status transaksi diperbarui di basis data utama.
- Jika validasi gagal atau transisi status tidak diperbolehkan, kembalikan pesan kesalahan yang jelas serta informasi cara memperbaiki *input* (tanpa mengubah status transaksi yang sudah final).

## Aturan Field Utama

| Nama Field | Lokasi / Sumber | Wajib? | Aturan Format & Nilai | Pesan Kesalahan & Cara Perbaikan |
| :--- | :--- | :--- | :--- | :--- |
| `transaction_reference` | Payload / Parameter | Ya | Kode referensi transaksi donasi terdaftar (`FR-PD-02`), format string non-kosong | "Kode referensi transaksi tidak ditemukan atau tidak valid. Periksa kembali kode referensi donasi." |
| `payment_status` | Payload / Parameter | Ya | Salah satu nilai status valid: `PENDING`, `PAID`, `FAILED`, `EXPIRED` | "Nilai status pembayaran tidak valid. Gunakan status yang didukung (`PENDING`, `PAID`, `FAILED`, `EXPIRED`)." |
| `paid_at` / `updated_at` | Payload / Sistem | Kondisional | Timestamp ISO-8601 valid; wajib dicatat saat status berubah menjadi `PAID` | "Waktu pembayaran tidak valid. Pastikan format tanggal/waktu sesuai standar dan tidak melebihi waktu saat ini." |
| `signature` / `auth_token` | HTTP Header | Ya (Webhook) | Tanda tangan / token otentikasi valid dari gateway atau kanal pembayaran | "Otentikasi notifikasi pembayaran gagal. Pastikan header keamanan/tanda tangan berasal dari kanal resmi." |

## Aturan Transisi Status (State Machine)
1. **Dari `PENDING`:** Dapat beralih ke `PAID` (pembayaran berhasil), `FAILED` (pembayaran gagal/ditolak), atau `EXPIRED` (melewati batas waktu pembayaran).
2. **Dari `PAID` (Status Final):** Tidak boleh diubah ke status lain (`FAILED`, `EXPIRED`, atau kembali ke `PENDING`). Jika ada notifikasi susulan, tolak dan catat di log audit.
3. **Dari `FAILED` atau `EXPIRED`:** Mengikuti kebijakan alur transaksi; jika ditutup final, tidak boleh langsung menjadi `PAID` tanpa alur transaksi/rekonsiliasi yang sah.
