# NFR-S1: Hashing Kata Sandi dan Masa Berlaku Sesi

| Atribut | Keterangan |
|---|---|
| ID Kebutuhan | `NFR-S1` |
| Kelompok | `NFR-KZKS-001` (Keamanan dan Privasi) |
| Kategori | Keamanan |
| Prioritas | Must |
| Status | `USULAN` |
| Business Requirement | `BR-02` |
| FR Terkait | `FR-KZKS-08` |
| Standar Acuan | STD-04 (OWASP Top 10) |
| Metode Verifikasi | I (Inspeksi) |

## Deskripsi Kebutuhan
Kata sandi pengguna disimpan menggunakan algoritma hashing yang sesuai (`bcrypt` atau `argon2`).

## Ukuran / Kriteria Terukur
Panjang kata sandi minimal 8 karakter; masa berlaku sesi maksimal 8 jam.
