# NFR-M3: Pencatatan Log Aplikasi dan Endpoint Health Check

| Atribut | Keterangan |
|---|---|
| ID Kebutuhan | `NFR-M3` |
| Kelompok | `NFR-KZKS-006 (Pemeliharaan dan Observabilitas)` |
| Kategori | Observabilitas |
| Prioritas | Should |
| Status | `USULAN BARU` |
| Business Requirement | `BR-04` |
| FR Terkait | `Seluruh layanan backend` |
| Standar Acuan | - |
| Metode Verifikasi | I, T (Inspeksi & Uji) |

## Deskripsi Kebutuhan
Tersedia pemantauan kesehatan layanan dan log aplikasi terstruktur yang aman dari kebocoran data pribadi.

## Ukuran / Kriteria Terukur
Endpoint `/health` mengembalikan status aplikasi dan koneksi basis data; log bebas dari kata sandi, token, maupun data finansial PII.
