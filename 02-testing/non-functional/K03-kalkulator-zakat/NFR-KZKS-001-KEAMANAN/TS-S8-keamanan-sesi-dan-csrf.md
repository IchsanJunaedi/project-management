# TS-S8: Pengujian Keamanan Sesi, Cookie, dan Proteksi CSRF

| Atribut | Keterangan |
|---|---|
| ID Skenario Uji | `TS-S8` |
| NFR Terkait | `NFR-S8` ([NFR-S8-keamanan-sesi-dan-csrf.md](../../../../01-requirements/non-functional/K03-kalkulator-zakat/NFR-KZKS-001-KEAMANAN/NFR-S8-keamanan-sesi-dan-csrf.md)) |
| Kelompok | `NFR-KZKS-001` (Keamanan dan Privasi) |
| Metode Verifikasi | I, T (Inspeksi & Uji) |
| Alat Bantu | Browser DevTools, `curl` / OWASP ZAP |

## Langkah Pengujian
1. Inspeksi header `Set-Cookie` setelah login berhasil.
2. Lakukan logout lalu kirim ulang request menggunakan token sesi lama.
3. Kirim request `POST` ubah data lintas-asal tanpa token CSRF.

## Kriteria Lulus (Pass Criteria)
Cookie memuat `HttpOnly`, `Secure`, `SameSite`; token pasca-logout ditolak (`401`); request tanpa token CSRF yang valid ditolak.
