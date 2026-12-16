# NFR-S8: Keamanan Sesi, Cookie, dan Proteksi CSRF

| Atribut | Keterangan |
|---|---|
| ID Kebutuhan | `NFR-S8` |
| Kelompok | `NFR-KZKS-001` (Keamanan dan Privasi) |
| Kategori | Keamanan |
| Prioritas | Must |
| Status | `USULAN BARU` |
| Business Requirement | `BR-02` |
| FR Terkait | `FR-KZKS-03, FR-KZKS-05, FR-KZKS-08, FR-KZKS-09, FR-KZKS-12` |
| Standar Acuan | STD-04 (OWASP Top 10) |
| Metode Verifikasi | I, T (Inspeksi & Uji) |

## Deskripsi Kebutuhan
Menjaga keamanan token sesi dan mencegah pembajakan sesi maupun serangan Cross-Site Request Forgery (CSRF).

## Ukuran / Kriteria Terukur
Cookie sesi wajib berflag `HttpOnly`, `Secure`, `SameSite`; token sesi diinvalidasi di server saat logout/ganti sandi; proteksi CSRF aktif pada aksi ubah data.
