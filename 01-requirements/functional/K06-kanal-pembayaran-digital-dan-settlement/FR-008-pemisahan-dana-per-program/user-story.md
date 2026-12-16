# FR-008 — Pemisahan Alokasi Dana Bersih per Kantong Program & Biaya

* **Prioritas MoSCoW:** Must have
* **Sumber Kebutuhan:** Baitulmal Tazkia (BMTZ) — Kepatuhan Akuntansi Dana Syariah

## User Story
Sebagai **Staf Keuangan BMTZ**, saya ingin setiap dana bersih transaksi otomatis dikelompokkan berdasarkan jenis dana syariah (Zakat, Infak/Sedekah, Wakaf) dan pos biaya operasional kanal, sehingga tidak terjadi percampuran dana antar-akad.

## Acceptance Criteria
1. Sistem memetakan setiap transaksi berhasil ke kode akun program terkait secara otomatis berdasarkan atribut `program_id` pada tautan pembayaran.
2. Pos potongan biaya *payment gateway* dicatat pada akun beban administrasi kanal terpisah tanpa mengurangi catatan hak akad utama donatur.
3. Sistem menyediakan ringkasan saldo tertahan (*pending settlement*) per kategori dana syariah sebelum proses pencairan dari Artivisi masuk ke rekening bank BMTZ.
