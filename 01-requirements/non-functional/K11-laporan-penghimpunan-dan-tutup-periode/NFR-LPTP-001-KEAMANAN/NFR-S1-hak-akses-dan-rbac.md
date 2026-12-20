# NFR-S1: Pengendalian Akses Berbasis Peran (RBAC) dan Validasi Sesi

| *Atribut* | *Keterangan* |
| ----- | ----- |
| ID Kebutuhan | NFR-S1 |
| Kelompok | NFR-LPTP-001 (Keamanan dan Privasi) |
| Kategori | Keamanan |
| Prioritas | Must |
| FR Terkait | FR-05, FR-06, FR-07, FR-08 |
| Standar Acuan | STD-04 (OWASP Top 10) |
| Metode Verifikasi | T (Pengujian) |

## Deskripsi Kebutuhan
Sistem wajib memvalidasi masa aktif token sesi pengguna serta membatasi seluruh hak eksekusi (`CREATE_CORRECTION`, `DOWNLOAD_REPORT`, `EXPORT_BALAKA`, `MANAGE_RBAC`, `VIEW_AUDIT`) berdasarkan matriks lima peran resmi: `ADMIN`, `KEUANGAN`, `PIMPINAN`, `PENGAWAS`, dan `VOLUNTEER`.

## Ukuran / Kriteria Terukur
Akses tanpa sesi aktif mengembalikan `401 Unauthorized` dan dialihkan ke halaman login; akses di luar matriks izin peran (misal `VOLUNTEER` membuka modul tutup periode) ditolak dengan `403 Forbidden` dan otomatis dicatat ke log audit.