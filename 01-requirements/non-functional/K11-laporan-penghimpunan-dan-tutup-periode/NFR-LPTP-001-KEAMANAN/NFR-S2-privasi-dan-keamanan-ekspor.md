# NFR-S2: Privasi Input dan Keamanan Ekspor Laporan

| *Atribut* | *Keterangan* |
| ----- | ----- |
| ID Kebutuhan | NFR-S2 |
| Kelompok | NFR-LPTP-001 (Keamanan dan Privasi) |
| Kategori | Keamanan |
| Prioritas | Must |
| FR Terkait | FR-01, FR-07 |
| Standar Acuan | STD-04 (OWASP Top 10) |
| Metode Verifikasi | I (Inspeksi) |

## Deskripsi Kebutuhan
Sistem wajib melindungi jalur pengunduhan laporan dan ekspor data siap jurnal Balaka, serta mencegah penyimpanan data pribadi atau kredensial sensitif di dalam kolom catatan tindak lanjut/kendala.

## Ukuran / Kriteria Terukur
100% transfer file ekspor menggunakan HTTPS/TLS 1.3 dengan sesi autentikasi aktif; catatan tindak lanjut divalidasi (5–1.000 karakter) tanpa mengandung informasi kredensial atau data pribadi.