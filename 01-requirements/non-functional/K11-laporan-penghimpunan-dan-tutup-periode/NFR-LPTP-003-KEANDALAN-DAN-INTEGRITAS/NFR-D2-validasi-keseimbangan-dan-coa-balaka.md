# NFR-D2: Validasi Keseimbangan Saldo, Dana ZIS/DSKL, dan COA Balaka

| *Atribut* | *Keterangan* |
| ----- | ----- |
| ID Kebutuhan | NFR-D2 |
| Kelompok | NFR-LPTP-003 (Keandalan dan Integritas Data) |
| Kategori | Integritas Data |
| Prioritas | Must |
| FR Terkait | FR-07 |
| Standar Acuan | - |
| Metode Verifikasi | T (Pengujian) |

## Deskripsi Kebutuhan
Sebelum menghasilkan laporan resmi (`LAPORAN_PIMPINAN`, `LAPORAN_BAZNAS`) atau data siap jurnal (`JURNAL_BALAKA`), sistem wajib memastikan seluruh transaksi telah memiliki klasifikasi dana syariah (`ZAKAT`, `INFAK_SEDEKAH`, `AMIL`, `DSKL`), terpetakan ke kode akun (*Chart of Accounts*) Balaka, serta berada dalam kondisi saldo seimbang.

## Ukuran / Kriteria Terukur
Sistem menolak proses ekspor (HTTP 422) apabila terdapat satu pun transaksi tanpa klasifikasi dana/COA Balaka, atau jika hasil selisih neraca maupun `SUM(Debit) - SUM(Kredit)` tidak sama dengan `0`.