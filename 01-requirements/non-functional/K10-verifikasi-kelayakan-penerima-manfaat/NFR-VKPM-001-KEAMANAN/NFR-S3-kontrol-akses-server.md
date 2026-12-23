# NFR-S3: Kontrol Akses menurut Peran dan Wilayah di Server

| Atribut | Keterangan |
|---|---|
| ID Kebutuhan | `NFR-S3` |
| Kelompok | `NFR-VKPM-001` (Keamanan & Privasi) |
| Kategori | Keamanan |
| Prioritas | Must |
| Status | `DRAF` |
| Aturan Bisnis Terkait | `BR-07-01`, `BR-08-02` |
| FR Terkait | `FR-VKPM-01`, `FR-VKPM-04`, `FR-VKPM-07`, `FR-VKPM-08`, `FR-VKPM-09`, `FR-VKPM-10`, `FR-VKPM-11` |
| Standar Acuan | STD-02 |
| Metode Verifikasi | T |

## Deskripsi Kebutuhan
Hak akses menurut peran (Admin, Petugas verifikasi, Pihak berwenang, Pendamping) dan wilayah diperiksa di server pada setiap permintaan, tidak hanya dengan menyembunyikan menu.

## Ukuran / Kriteria Terukur
Permintaan langsung tanpa hak, termasuk tautan ke penerima di luar wilayah pendamping, ditolak dengan HTTP 403; pendamping hanya melihat tugas miliknya.
