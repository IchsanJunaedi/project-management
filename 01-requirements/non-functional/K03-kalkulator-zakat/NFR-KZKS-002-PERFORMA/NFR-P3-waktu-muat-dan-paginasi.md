# NFR-P3: Waktu Muat Halaman Awal dan Paginasi Daftar

| Atribut | Keterangan |
|---|---|
| ID Kebutuhan | `NFR-P3` |
| Kelompok | `NFR-KZKS-002 (Performa dan Kapasitas)` |
| Kategori | Kinerja |
| Prioritas | Should |
| Status | `USULAN BARU` |
| Business Requirement | `BR-01` |
| FR Terkait | `FR-KZKS-05, FR-KZKS-11` |
| Standar Acuan | - |
| Metode Verifikasi | T (Uji) |

## Deskripsi Kebutuhan
Halaman awal cepat dimuat dan daftar riwayat maupun log audit tetap responsif saat jumlah baris membesar.

## Ukuran / Kriteria Terukur
LCP halaman awal <= 2,5 detik pada jaringan 4G standar; query daftar riwayat dan log audit mendukung paginasi dengan p95 <= 1 detik.
