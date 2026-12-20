# NFR-R2: Mekanisme Transaksi Atomik pada Tutup Periode

| *Atribut* | *Keterangan* |
| ----- | ----- |
| ID Kebutuhan | NFR-R2 |
| Kelompok | NFR-LPTP-003 (Keandalan dan Integritas Data) |
| Kategori | Keandalan |
| Prioritas | Must |
| FR Terkait | FR-04, FR-05 |
| Standar Acuan | - |
| Metode Verifikasi | T (Pengujian) |

## Deskripsi Kebutuhan
Proses tutup periode bulanan wajib dijalankan menggunakan mekanisme *database transaction* untuk menjaga konsistensi data apabila terjadi gangguan sistem di tengah eksekusi.

## Ukuran / Kriteria Terukur
100% perubahan status otomatis dibatalkan (*rollback*) apabila salah satu tahapan tutup periode gagal, sehingga tidak ada data periode yang menggantung atau setengah terkunci.