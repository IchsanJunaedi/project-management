# NFR-015: Kualitas Data dan Konsistensi Laporan

| Atribut | Keterangan |
|---|---|
| ID Kebutuhan | `NFR-015` |
| Kelompok | `NFR-PD-K1-004 (Kualitas Data)` |
| Kategori | Data Quality — konsistensi laporan |
| Prioritas | `TBD` |
| Status | `DRAF` |
| Business Requirement | `TBD` |
| FR Terkait | `FR-003, FR-006–008, FR-010, FR-020–023` |
| Standar Acuan | `ISO/IEC 25010` |
| Metode Verifikasi | T (Test), A (Analysis) |

## Deskripsi Kebutuhan
*Dashboard*, riwayat, segmentasi, dan laporan bersumber dari catatan yang tervalidasi serta menggunakan definisi status, periode, nominal, dan peruntukan yang konsisten. Ekspor Excel/PDF mengikuti *filter* aktif dan hak akses pengguna.

## Ukuran / Kriteria Terukur
- Total nominal, jumlah baris, kategori status, periode, dan peruntukan pada *dashboard*, riwayat, segmentasi, dan file ekspor (Excel/PDF) cocok 100% dengan catatan sumber yang tervalidasi.
- Hasil ekspor Excel/PDF mematuhi *filter* periode/status/ambang yang diterapkan serta batasan hak akses peran.

## Konsekuensi Teknis
- Perhitungan agregasi *dashboard*, segmentasi, riwayat, dan modul ekspor Excel/PDF harus merujuk pada sumber data tervalidasi dan aturan definisi status/periode/zona waktu yang seragam (tidak menggunakan kalkulasi terpisah yang berpotensi menyimpang).
- Modul ekspor wajib menerima parameter *filter* dan konteks otorisasi pengguna yang sama dengan tampilan laporan/riwayat.

## Metode Verifikasi
- **Analysis (`A`):** Rekonsiliasi sampel catatan sumber terhadap nilai yang tampil di *dashboard*, riwayat, segmentasi, dan file ekspor Excel/PDF.
- **Test (`T`):** Uji fungsionalitas *filter* periode, status, dan ambang serta verifikasi ketepatan total nominal, jumlah baris, dan kepatuhan hak akses pada hasil ekspor.
