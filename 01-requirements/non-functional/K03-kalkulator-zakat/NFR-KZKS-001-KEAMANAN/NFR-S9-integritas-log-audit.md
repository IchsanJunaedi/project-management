# NFR-S9: Integritas Log Audit Perubahan Parameter (Append-Only)

| Atribut | Keterangan |
|---|---|
| ID Kebutuhan | `NFR-S9` |
| Kelompok | `NFR-KZKS-001` (Keamanan dan Privasi) |
| Kategori | Keamanan & Integritas |
| Prioritas | Must |
| Status | `USULAN BARU` |
| Business Requirement | `BR-04` |
| FR Terkait | `FR-KZKS-11` |
| Standar Acuan | Bagian 3.5 SRS (Entitas Log audit: Tidak dihapus) |
| Metode Verifikasi | I, T (Inspeksi & Uji) |

## Deskripsi Kebutuhan
Memastikan catatan `Log audit` perubahan parameter syariah bersifat *append-only* dan tidak dapat diubah atau dihapus.

## Ukuran / Kriteria Terukur
Tidak ada endpoint API maupun mekanisme UI untuk mengubah atau menghapus entri `Log audit`, termasuk oleh peran Admin.
