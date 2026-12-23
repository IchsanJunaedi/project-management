# Field Validation FR-PPTD-012 Pencarian dan filter laporan

Status: DRAF. Panjang dan format yang bertanda *(usulan)* menunggu persetujuan narasumber. Dokumen ini mendeskripsikan masukan pengguna di layar, bukan skema basis data. Data contoh bersifat sintetis.

Layar: [ui-mockup/cari-laporan.png](ui-mockup/cari-laporan.png).

## Field dan aturan

| Field | Tipe | Wajib | Aturan validasi | Pesan galat |
|---|---|---|---|---|
| Kata kunci | Teks | Tidak | Maksimum 100 karakter (usulan) | - |
| Tanggal awal | Tanggal | Tidak | Format tanggal valid | Format tanggal tidak valid. |
| Tanggal akhir | Tanggal | Tidak | Tidak lebih awal dari tanggal awal | Tanggal akhir tidak boleh lebih awal dari tanggal awal. |
| Program | Pilihan | Tidak | Semua program bila kosong | - |
| Jenis laporan | Pilihan | Tidak | Mengikuti daftar jenis laporan | - |
| Hasil kosong | Aturan sistem | - | Menampilkan pesan informatif | Tidak ada laporan yang sesuai dengan filter. |

## Aturan dari SRS

- Rentang tanggal valid; hasil kosong menampilkan pesan informatif
