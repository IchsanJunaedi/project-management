# Field Validation FR-PPTD-014 Jejak audit perubahan data

Status: DRAF. Panjang dan format yang bertanda *(usulan)* menunggu persetujuan narasumber. Dokumen ini mendeskripsikan masukan pengguna di layar, bukan skema basis data. Data contoh bersifat sintetis.

Layar: [ui-mockup/log-audit.png](ui-mockup/log-audit.png).

## Field dan aturan

| Field | Tipe | Wajib | Aturan validasi | Pesan galat |
|---|---|---|---|---|
| Filter pengguna | Pilihan | Tidak | Daftar pengguna terdaftar | - |
| Filter objek | Pilihan | Tidak | Pemasukan, pengeluaran, program, penyaluran, laporan | - |
| Filter rentang waktu | Rentang tanggal | Tidak | Tanggal akhir tidak lebih awal dari tanggal awal | Tanggal akhir tidak boleh lebih awal dari tanggal awal. |
| Filter jenis peristiwa | Pilihan | Tidak | Tambah, ubah, hapus, verifikasi, persetujuan, publikasi | - |
| Isi entri log (baca saja) | Aturan sistem | - | Memuat pelaku, waktu, objek, nilai lama, nilai baru, dan alasan; tidak dapat diubah atau dihapus | Log audit tidak dapat diubah atau dihapus. |

## Aturan dari SRS

- Log tidak dapat diubah atau dihapus oleh pengguna aplikasi
