# NFR-A3: Konsistensi Zona Waktu untuk Tanggal Berlaku dan Haul

| Atribut | Keterangan |
|---|---|
| ID Kebutuhan | `NFR-A3` |
| Kelompok | `NFR-KZKS-004 (Akurasi dan Integritas Perhitungan)` |
| Kategori | Integritas Data |
| Prioritas | Must |
| Status | `USULAN BARU` |
| Business Requirement | `BR-02, BR-03` |
| FR Terkait | `FR-KZKS-03, FR-KZKS-06, FR-KZKS-11` |
| Standar Acuan | - |
| Metode Verifikasi | I, T (Inspeksi & Uji) |

## Deskripsi Kebutuhan
Pencatatan tanggal berlaku parameter, log audit, dan validasi batas haul (354 hari) menggunakan satu standar zona waktu tunggal.

## Ukuran / Kriteria Terukur
Seluruh sistem menggunakan standar zona waktu konsisten (`Asia/Jakarta` / WIB atau UTC terstandar).
