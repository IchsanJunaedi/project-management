# NFR-008: Enkripsi Data, Keamanan Transport, dan Manajemen Secret

| Atribut | Keterangan |
|---|---|
| ID Kebutuhan | `NFR-008` |
| Kelompok | `NFR-PD-K1-001 (Keamanan dan Privasi)` |
| Kategori | Security — enkripsi/secret |
| Prioritas | `TBD` |
| Status | `DRAF` |
| Business Requirement | `TBD` |
| FR Terkait | `FR-006–012, FR-015–016, FR-019–023` |
| Standar Acuan | `ISO/IEC 27001`, `UU PDP No. 27 Tahun 2022` |
| Metode Verifikasi | I (Inspection) |

## Deskripsi Kebutuhan
Komunikasi *browser*, API, dan integrasi menggunakan HTTPS/TLS. *Password* disimpan menggunakan *password hashing* yang aman (misalnya `Argon2id` atau `bcrypt`). Data sensitif dan *backup* dienkripsi. *Secret*/API *key* tidak disimpan di *source code*, repositori, atau konfigurasi publik; `.env` di-*ignore* dan `.env.example` hanya berisi *placeholder*.

## Ukuran / Kriteria Terukur
- Seluruh komunikasi *browser*/API/integrasi menggunakan HTTPS/TLS.
- *Password* tersimpan dalam bentuk *hash* aman (`Argon2id` atau `bcrypt`, bukan teks polos).
- Data sensitif dan seluruh salinan *backup* terenkripsi.
- Tidak ada *secret*/API *key* dalam *source code*, repositori GitHub, atau konfigurasi publik; `.env` masuk daftar *ignore* dan `.env.example` hanya berisi nama variabel serta nilai contoh non-rahasia/*placeholder*.
- Kunci enkripsi dikelola terpisah; algoritma enkripsi spesifik, versi TLS minimum, rotasi, mekanisme pemulihan kunci, dan *secret manager* ditetapkan pada desain teknis (`D-NFR-13`: `TBD`).

## Konsekuensi Teknis
- Setiap lingkungan (`Development`, `Staging`, `Production`) memerlukan injeksi konfigurasi dan *secret* secara terpisah saat *runtime* melalui *environment variables* atau mekanisme konfigurasi aman, tanpa membundel `.env` ke dalam *image* Docker maupun repositori.
- Pengelolaan kunci enkripsi terpisah dari media penyimpanan data dan *backup* menuntut prosedur rotasi serta pemulihan kunci agar data/*backup* tetap dapat didekripsi saat pemulihan (`D-NFR-13`).
- Temuan keamanan kritis/tinggi yang berdampak pada data donatur/transaksi harus diselesaikan atau memperoleh keputusan risiko tertulis sebelum rilis.

## Metode Verifikasi
- **Inspection (`I`):** Pemeriksaan konfigurasi TLS, riwayat dan berkas repositori (`.gitignore`, `.env.example`, *source code*), konfigurasi *runtime*/*environment*, mekanisme *hashing*, serta enkripsi data sensitif dan *backup*.
