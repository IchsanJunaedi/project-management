# Field Validation FR-PPTD-011 Riwayat transaksi dan bukti transaksi

Status: DRAF. Panjang dan format yang bertanda *(usulan)* menunggu persetujuan narasumber. Dokumen ini mendeskripsikan masukan pengguna di layar, bukan skema basis data. Data contoh bersifat sintetis.

Layar: [ui-mockup/riwayat-transaksi.png](ui-mockup/riwayat-transaksi.png).

## Field dan aturan

| Field | Tipe | Wajib | Aturan validasi | Pesan galat |
|---|---|---|---|---|
| Filter periode | Rentang tanggal | Tidak | Tanggal akhir tidak lebih awal dari tanggal awal | Tanggal akhir tidak boleh lebih awal dari tanggal awal. |
| Filter program | Pilihan | Tidak | Semua program bila kosong | - |
| Transaksi dipilih | Baris tabel | Ya, untuk membuka bukti | Hanya transaksi Terverifikasi untuk publik | - |
| Bukti publik | Aturan sistem | - | Tidak memuat data pribadi (nomor rekening, identitas) tanpa otorisasi; kebijakan tampilan bukti: Q-09 | Bukti transaksi ini tidak ditampilkan kepada publik. |

## Aturan dari SRS

- Bukti publik tidak memuat data pribadi (nomor rekening, identitas) tanpa otorisasi; kebijakan tampilan bukti mengikuti Q-09
