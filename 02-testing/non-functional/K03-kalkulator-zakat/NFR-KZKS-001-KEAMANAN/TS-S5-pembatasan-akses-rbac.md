# TS-S5: Pengujian Pembatasan Akses Berbasis Peran (RBAC) di Server

| Atribut | Keterangan |
|---|---|
| ID Skenario Uji | `TS-S5` |
| NFR Terkait | `NFR-S5` ([NFR-S5-pembatasan-akses-rbac.md](../../../../01-requirements/non-functional/K03-kalkulator-zakat/NFR-KZKS-001-KEAMANAN/NFR-S5-pembatasan-akses-rbac.md)) |
| Kelompok | `NFR-KZKS-001` (Keamanan dan Privasi) |
| Metode Verifikasi | T (Uji) |
| Alat Bantu | `curl` / Postman |

## Langkah Pengujian
1. Ambil token sesi akun Muzaki.
2. Kirim permintaan langsung ke endpoint Admin (`FR-KZKS-03`, `FR-KZKS-09`, `FR-KZKS-11`) dan Ahli Syariah (`FR-KZKS-12`).
3. Ulangi permintaan tanpa token.

## Kriteria Lulus (Pass Criteria)
Seluruh permintaan tidak sah mengembalikan HTTP `403` (atau `401` bila tanpa autentikasi) dan data tidak berubah.
