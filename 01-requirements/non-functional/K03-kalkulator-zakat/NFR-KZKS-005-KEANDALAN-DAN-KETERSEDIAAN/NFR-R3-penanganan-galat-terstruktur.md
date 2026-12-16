# NFR-R3: Penanganan Galat Terstruktur Tanpa Kebocoran Internal

| Atribut | Keterangan |
|---|---|
| ID Kebutuhan | `NFR-R3` |
| Kelompok | `NFR-KZKS-005 (Keandalan dan Ketersediaan)` |
| Kategori | Toleransi Galat |
| Prioritas | Should |
| Status | `USULAN BARU` |
| Business Requirement | `BR-01` |
| FR Terkait | `FR-KZKS-01, FR-KZKS-02, FR-KZKS-05` |
| Standar Acuan | - |
| Metode Verifikasi | T (Uji) |

## Deskripsi Kebutuhan
Gangguan pada basis data atau layanan internal ditangani dengan pesan ramah pengguna tanpa membocorkan detail teknis.

## Ukuran / Kriteria Terukur
Pengguna melihat pesan galat ramah pengguna (bukan *stack trace* mentah) dan insiden tercatat di log server.
