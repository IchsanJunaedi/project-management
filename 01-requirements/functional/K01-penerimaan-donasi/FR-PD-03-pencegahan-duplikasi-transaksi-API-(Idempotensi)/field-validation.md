# Field & Request Validation — FR-PD-03: Pencegahan Duplikasi Transaksi API (Idempotensi)

## Aturan Umum Validasi
- Validasi dilakukan pada sisi server/API *gateway* sebelum data transaksi ditulis ke basis data utama.
- Jika validasi gagal, kembalikan pesan kesalahan yang jelas serta informasi cara memperbaiki *input* (tanpa membuat *record* transaksi baru).

## Aturan Field / Header Utama

| Nama Field / Header | Lokasi | Wajib? | Aturan Format & Nilai | Pesan Kesalahan & Cara Perbaikan |
| :--- | :--- | :--- | :--- | :--- |
| `Idempotency-Key` | HTTP Header | Ya | String unik non-kosong (disarankan panjang 16–128 karakter, aman untuk kunci/UUID) | "Header `Idempotency-Key` wajib diisi. Sertakan nilai unik per percobaan transaksi baru (misalnya UUID)." |
| `request_payload` | HTTP Body | Ya | Objek JSON valid sesuai skema pencatatan transaksi (`FR-PD-01`) | "Format *payload* permintaan tidak valid. Periksa kembali struktur JSON dan kelengkapan *field* wajib." |
| `payload_hash` | Internal / Server | Otomatis | *Hash* representasi *payload* yang dinormalisasi untuk membandingkan kesamaan isi permintaan | "Terjadi konflik data pada `Idempotency-Key` yang sama. Gunakan `Idempotency-Key` baru jika ingin membuat transaksi berbeda." |

## Aturan Relasi & Status Pemrosesan
1. **Status `IN_PROGRESS` (sedang diproses):** Jika permintaan identik datang saat permintaan pertama masih berjalan, kembalikan status *in-progress* / minta pemanggil menunggu atau mencoba ulang sebentar tanpa menggandakan transaksi.
2. **Status `COMPLETED` (selesai):** Jika `Idempotency-Key` sudah ada dan `payload_hash` sama, kembalikan respons tersimpan (*replay response*).
3. **Status `CONFLICT` (beda isi):** Jika `Idempotency-Key` sudah ada tetapi `payload_hash` berbeda, tolak permintaan (`409 Conflict`).
4. **Masa berlaku kunci (TTL):** Mengikuti kesepakatan kontrak teknis tim (perlu dikonfirmasi/ditandai TBD jika belum final di spesifikasi).
