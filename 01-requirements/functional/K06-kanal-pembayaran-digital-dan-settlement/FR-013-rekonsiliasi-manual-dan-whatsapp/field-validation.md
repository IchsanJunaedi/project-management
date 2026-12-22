# Field Validation — FR-013

| Field | Tipe | Wajib | Aturan Validasi | Pesan Error |
| :--- | :--- | :--- | :--- | :--- |
| `reference_id` | string | Ya | Unik per transaksi, 8–64 karakter | Nomor rujukan tidak valid atau sudah dipakai |
| `payment_status` | enum | Ya | `PENDING`, `MATCHED`, `MISMATCH`, `DUPLICATE` | Status rekonsiliasi tidak dikenali |
| `channel` | enum | Ya | `WHATSAPP`, `BANK_TRANSFER`, `QRIS`, `VA` | Kanal pembayaran/konfirmasi tidak didukung |
| `proof_hash` | string | Ya (manual) | SHA-256 hex (64 karakter) dari file bukti sintetis | Hash bukti transfer tidak valid |
| `wa_recipient_masked` | string | Ya (WA) | Format nomor tersamar/sintetis (contoh: `08xx-xxxx-123`) | Format tujuan WhatsApp tidak valid |
| `actor_id` | string | Ya | ID staf terautentikasi | Identitas verifikator wajib diisi |
