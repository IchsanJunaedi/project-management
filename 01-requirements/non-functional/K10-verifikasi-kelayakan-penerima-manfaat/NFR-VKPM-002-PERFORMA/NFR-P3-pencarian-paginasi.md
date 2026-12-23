# NFR-P3: Pencarian, Rekap, dan Paginasi

| Atribut | Keterangan |
|---|---|
| ID Kebutuhan | `NFR-P3` |
| Kelompok | `NFR-VKPM-002` (Kinerja & Kapasitas) |
| Kategori | Kinerja |
| Prioritas | Should |
| Status | `USULAN` |
| Aturan Bisnis Terkait | - |
| FR Terkait | `FR-VKPM-07`, `FR-VKPM-09`, `FR-VKPM-10`, `FR-VKPM-12` |
| Standar Acuan | - |
| Metode Verifikasi | T |

## Deskripsi Kebutuhan
Daftar, rekap, dan API rekap tetap responsif saat data membesar.

## Ukuran / Kriteria Terukur
Pencarian dan rekap p95 <= 3 detik pada 10.000 data; tabel lebih dari 20 baris dibagi halaman.
