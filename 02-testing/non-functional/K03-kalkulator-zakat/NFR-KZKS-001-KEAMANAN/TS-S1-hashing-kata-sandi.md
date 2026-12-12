# TS-S1: Pengujian Hashing Kata Sandi dan Masa Berlaku Sesi

| Atribut | Keterangan |
|---|---|
| ID Skenario Uji | `TS-S1` |
| NFR Terkait | `NFR-S1` ([NFR-S1-hashing-kata-sandi.md](../../../../01-requirements/non-functional/K03-kalkulator-zakat/NFR-KZKS-001-KEAMANAN/NFR-S1-hashing-kata-sandi.md)) |
| Kelompok | `NFR-KZKS-001` (Keamanan dan Privasi) |
| Metode Verifikasi | I (Inspeksi) |
| Alat Bantu | Inspeksi kode autentikasi, skema basis data |

## Langkah Pengujian
1. Inspeksi kode registrasi, login, dan skema tabel `Pengguna`.
2. Uji registrasi dengan kata sandi 7 karakter.
3. Periksa format hash di basis data serta konfigurasi kedaluwarsa sesi.

## Kriteria Lulus (Pass Criteria)
Kata sandi < 8 karakter ditolak; hash tersimpan berformat `$2b$` atau `$argon2id$`; sesi kedaluwarsa otomatis setelah maksimal 8 jam.
