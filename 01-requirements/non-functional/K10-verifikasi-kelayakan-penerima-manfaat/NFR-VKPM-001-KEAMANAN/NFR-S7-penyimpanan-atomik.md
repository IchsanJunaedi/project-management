# NFR-S7: Penyimpanan Atomik (Semua Tersimpan atau Tidak Sama Sekali)

| Atribut | Keterangan |
|---|---|
| ID Kebutuhan | `NFR-S7` |
| Kelompok | `NFR-VKPM-001` (Keamanan & Privasi) |
| Kategori | Keamanan & Integritas |
| Prioritas | Must |
| Status | `DRAF` |
| Aturan Bisnis Terkait | `BR-07-07`, `BR-08-08`, `BR-09-08` |
| FR Terkait | `FR-VKPM-07`, `FR-VKPM-08`, `FR-VKPM-09` |
| Standar Acuan | - |
| Metode Verifikasi | T |

## Deskripsi Kebutuhan
Penyimpanan keputusan, perubahan status, riwayat, dan masa berlaku dilakukan sebagai satu operasi.

## Ukuran / Kriteria Terukur
Bila satu langkah gagal (diuji dengan menyuntikkan galat), seluruh perubahan dibatalkan dan status pemohon tidak berubah.
