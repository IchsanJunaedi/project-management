# FR-001 — Pembuatan Tautan Pembayaran Sekali Bayar per Program

* **Prioritas MoSCoW:** Must have
* **Sumber Kebutuhan:** Baitulmal Tazkia (BMTZ) — Elisitasi Proses Penghimpunan Digital

## User Story
Sebagai **Penggalang Dana / Admin Program**, saya ingin membuat tautan pembayaran sekali bayar per program donasi melalui integrasi Payment Gateway Artivisi, sehingga tautan dapat dibagikan kepada donatur dan setiap transaksi tercatat terikat pada program yang tepat.

## Acceptance Criteria
1. Sistem menyediakan formulir pembuatan tautan pembayaran yang wajib memuat atribut: nama program BMTZ, nominal donasi (atau opsi nominal bebas), batas waktu kedaluwarsa tautan, dan kode rujukan unik.
2. Sistem mengirimkan permintaan pembuatan tautan ke API Payment Gateway Artivisi dan menyimpan URL tautan pembayaran beserta ID rujukan ke basis data lokal.
3. Sistem menolak pembuatan tautan jika nama program kosong atau nominal bernilai <= 0 dengan pesan kesalahan yang jelas di sisi antarmuka maupun server.
