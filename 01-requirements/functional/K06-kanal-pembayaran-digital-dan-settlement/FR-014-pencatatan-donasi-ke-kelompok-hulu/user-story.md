# FR-014: Pencatatan Donasi ke Kelompok Hulu

**User Story**
Sebagai sistem kanal pembayaran dan settlement, saya ingin meneruskan data donasi yang sudah terverifikasi ke modul kelompok hulu (termasuk koordinasi donasi berulang Kelompok 5) secara idempoten, agar rekap program dan saldo tetap sinkron.

**Acceptance Criteria (Given-When-Then)**
- **Given** transaksi berstatus `PAID` atau `SETTLED` dengan `reference_id` baru, **When** dikirim ke kelompok hulu, **Then** donasi tercatat tepat satu kali dengan status `SYNCED`.
- **Given** payload dengan `idempotency_key` yang sama dikirim ulang, **When** diterima sistem, **Then** replay diabaikan (`IDEMPOTENT_REPLAY`) tanpa menggandakan nominal.
