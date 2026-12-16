# FR-004 — Sinkronisasi Status Pembayaran Otomatis melalui Webhook

* **Prioritas MoSCoW:** Must have
* **Sumber Kebutuhan:** Baitulmal Tazkia (BMTZ) — Integrasi Payment Gateway Artivisi

## User Story
Sebagai **Sistem Backend BMTZ**, saya ingin menerima dan memvalidasi notifikasi *callback/webhook* dari Payment Gateway Artivisi secara otomatis, sehingga status transaksi donasi terbarui secara *real-time* tanpa pengecekan manual.

## Acceptance Criteria
1. Sistem menyediakan *endpoint webhook* yang memvalidasi tanda tangan digital (*signature/HMAC*) setiap notifikasi masuk dari Artivisi.
2. Sistem memetakan status dari Artivisi ke status internal (`Menunggu`, `Berhasil`, `Gagal`, atau `Kedaluwarsa`) dalam waktu maksimal 3 detik.
3. Sistem menjamin sifat *idempotent*: notifikasi *webhook* berulang untuk ID transaksi yang sama tidak menimbulkan pencatatan ganda atau saldo ganda.
