# FR-007 — Perhitungan Otomatis Biaya Transaksi (MDR / Fee Gateway)

* **Prioritas MoSCoW:** Must have
* **Sumber Kebutuhan:** Baitulmal Tazkia (BMTZ) — Aturan Pemisahan Dana & Biaya Kanal

## User Story
Sebagai **Staf Keuangan BMTZ**, saya ingin sistem menghitung otomatis potongan biaya layanan *payment gateway* (MDR/fee tetap) berdasarkan kanal pembayaran yang digunakan donatur, sehingga nilai bruto donasi dan nilai bersih yang akan dicairkan tercatat akurat.

## Acceptance Criteria
1. Sistem mengambil tarif potongan biaya (persentase atau nominal tetap) yang dikonfigurasi pada master kanal pembayaran (QRIS, Virtual Account, atau e-Wallet).
2. Untuk setiap transaksi berstatus `Berhasil`, sistem mencatat tiga nilai terpisah: nominal bruto (`gross_amount`), biaya layanan (`gateway_fee`), dan nominal bersih (`net_amount = gross_amount - gateway_fee`).
3. Seluruh perhitungan mata uang Rupiah menggunakan pembulatan presisi tanpa selisih sen.
