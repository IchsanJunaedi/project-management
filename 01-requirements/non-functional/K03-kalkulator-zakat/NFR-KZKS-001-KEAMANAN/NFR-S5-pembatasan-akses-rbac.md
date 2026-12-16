# NFR-S5: Pembatasan Akses Berbasis Peran (RBAC) di Server

| Atribut | Keterangan |
|---|---|
| ID Kebutuhan | `NFR-S5` |
| Kelompok | `NFR-KZKS-001` (Keamanan dan Privasi) |
| Kategori | Keamanan |
| Prioritas | Must |
| Status | `USULAN` |
| Business Requirement | `BR-04` |
| FR Terkait | `FR-KZKS-03, FR-KZKS-09, FR-KZKS-11, FR-KZKS-12` |
| Standar Acuan | STD-04 (OWASP Top 10), DC-04 |
| Metode Verifikasi | T (Uji) |

## Deskripsi Kebutuhan
Pembatasan akses menurut peran (Muzaki, Admin, Ahli Syariah) diperiksa secara terpusat di server.

## Ukuran / Kriteria Terukur
Permintaan tidak sah langsung ke endpoint API ditolak dengan kode status HTTP `403 Forbidden`.
