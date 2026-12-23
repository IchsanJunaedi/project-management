# NFR-D1: Penguncian Data, Snapshot Checksum, dan Koreksi Pasca Tutup Periode

| *Atribut* | *Keterangan* |
| ----- | ----- |
| ID Kebutuhan | NFR-D1 |
| Kelompok | NFR-LPTP-003 (Keandalan dan Integritas Data) |
| Kategori | Integritas Data |
| Prioritas | Must |
| FR Terkait | FR-05, FR-06 |
| Standar Acuan | - |
| Metode Verifikasi | T (Pengujian) |

## Deskripsi Kebutuhan
Seluruh transaksi pada periode yang telah disahkan dan ditutup otomatis dikunci (*read-only*) serta disimpan sebagai *snapshot* final ber-`checksum`. Penyesuaian setelah tutup periode wajib dicatat sebagai entri koreksi baru di periode berjalan dengan merujuk ke transaksi asal tanpa mengubah data historis.

## Ukuran / Kriteria Terukur
- Operasi *update* dan *delete* langsung pada periode tertutup maupun field otomatis (`selisih`, `timestamp`, `snapshot_id`, `pencatat_id`, `pemeriksa_id`) ditolak 100% oleh sistem.
- Setiap *snapshot* periode memiliki `versi/checksum` unik untuk verifikasi keutuhan data.
- Setiap entri koreksi wajib menyertakan `referensi_transaksi_asal` dari periode tertutup dan `alasan_koreksi` yang tidak kosong.