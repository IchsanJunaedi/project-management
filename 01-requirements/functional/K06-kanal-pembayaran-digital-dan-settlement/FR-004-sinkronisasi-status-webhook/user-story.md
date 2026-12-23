# FR-004 — Sinkronisasi Status Pembayaran Otomatis melalui Webhook

* **Kode Kebutuhan:** FR-004
* **Modul:** K06 — Kanal Pembayaran Digital dan Settlement
* **Prioritas MoSCoW:** Must have
* **Sumber Kebutuhan:** Baitulmal Tazkia (BMTZ) — Integrasi Payment Gateway Artivisi
* **Aktor Utama:** Sistem Backend BMTZ & Payment Gateway Artivisi

## User Story
Sebagai **Sistem Backend BMTZ**, saya ingin menerima dan memvalidasi notifikasi *callback/webhook* dari Payment Gateway Artivisi secara otomatis, sehingga status transaksi donasi terbarui secara *real-time* tanpa pengecekan manual.

## Acceptance Criteria
1. Sistem menyediakan *endpoint webhook* yang memvalidasi tanda tangan digital (*signature/HMAC*) setiap notifikasi masuk dari Artivisi.
2. Sistem memetakan status dari Artivisi ke status internal (`Menunggu`, `Berhasil`, `Gagal`, atau `Kedaluwarsa`) dalam waktu maksimal 3 detik.
3. Sistem menjamin sifat *idempotent*: notifikasi *webhook* berulang untuk ID transaksi yang sama tidak menimbulkan pencatatan ganda atau saldo ganda.

## Skenario Utama (Happy Path)
1. Payment Gateway Artivisi mengirim permintaan HTTP POST ke *endpoint webhook* BMTZ dengan header `x_signature` dan payload (`transaction_id`, `payment_status`, `paid_amount`).
2. Sistem Backend BMTZ memvalidasi `x_signature` menggunakan hash HMAC-SHA256 dengan kunci rahasia Artivisi.
3. Sistem mencocokkan `transaction_id` dengan `reference_code` yang tersimpan di basis data lokal.
4. Sistem memvalidasi `payment_status` (`PENDING`, `PAID`, `FAILED`, `EXPIRED`) dan memastikan `paid_amount` sama dengan nominal tagihan transaksi.
5. Sistem mengecek apakah notifikasi untuk `transaction_id` dengan status tersebut sudah pernah diproses (*idempotency check*).
6. Jika belum, sistem memetakan status ke internal (`Menunggu`, `Berhasil`, `Gagal`, atau `Kedaluwarsa`) dalam waktu maksimal **3 detik**, memperbarui saldo/capaian donasi, mencatat log webhook, dan mengembalikan respon **HTTP 200 OK**.
7. Jika sudah pernah diproses (notifikasi berulang), sistem tidak melakukan pencatatan ganda maupun penambahan saldo ganda, dan tetap mengembalikan **HTTP 200 OK (Idempotent)**.

## Skenario Alternatif & Galat
* **Signature tidak valid:** Jika `x_signature` tidak cocok dengan hasil hash HMAC-SHA256, sistem menolak dengan **HTTP 401**: *"Signature webhook tidak valid"*.
* **Transaksi tidak ditemukan:** Jika `transaction_id` tidak cocok dengan `reference_code` di sistem, sistem menolak dengan **HTTP 404**: *"Transaksi tidak ditemukan"*.
* **Status tidak dikenali:** Jika `payment_status` di luar `PENDING`, `PAID`, `FAILED`, `EXPIRED`, sistem menolak dengan **HTTP 400**: *"Status pembayaran tidak dikenali"*.
* **Nominal tidak sesuai:** Jika `paid_amount` tidak sama dengan nominal tagihan transaksi, sistem menolak dengan **HTTP 422**: *"Nominal pembayaran tidak sesuai"*.

## Definisi Selesai (Definition of Done)
* Validasi HMAC-SHA256 (`x_signature`), `transaction_id`, `payment_status`, dan `paid_amount` berjalan sesuai `field-validation.md`.
* Pemetaan status dari Artivisi ke status internal selesai maksimal 3 detik.
* Sifat *idempotent* terjamin untuk notifikasi berulang.
* Alur proses sesuai dengan diagram `bpmn.xml` dan 6 mockup di folder `ui-mockup/`.
