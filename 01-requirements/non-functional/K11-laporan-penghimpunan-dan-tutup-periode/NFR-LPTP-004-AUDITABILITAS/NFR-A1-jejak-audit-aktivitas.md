# NFR-A1: Pencatatan Jejak Audit Append-Only (Immutable)

| *Atribut* | *Keterangan* |
| ----- | ----- |
| ID Kebutuhan | NFR-A1 |
| Kelompok | NFR-LPTP-004 (Auditabilitas) |
| Kategori | Auditabilitas |
| Prioritas | Must |
| FR Terkait | FR-01, FR-05, FR-06, FR-07, FR-08 |
| Standar Acuan | - |
| Metode Verifikasi | T (Pengujian) |

## Deskripsi Kebutuhan
Sistem wajib mencatat setiap aktivitas penting ke dalam tabel jejak audit bersifat *append-only* (*immutable*). Apabila pencatatan log audit gagal dilakukan saat transaksi krusial berjalan, sistem harus membatalkan transaksi tersebut demi kepatuhan audit.

## Ukuran / Kriteria Terukur
Setiap entri wajib memuat `log_id`, `timestamp` (ISO 8601), `actor_id`, `actor_role`, `action_type`, `target_id`, dan `status`; seluruh percobaan `UPDATE` atau `DELETE` pada tabel log audit ditolak permanen dengan respons `405 Method Not Allowed`.