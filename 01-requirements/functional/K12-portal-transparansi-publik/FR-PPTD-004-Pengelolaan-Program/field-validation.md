# Field Validation FR-PPTD-004 Pengelolaan data program

Status: DRAF. Panjang dan format yang bertanda *(usulan)* menunggu persetujuan narasumber. Dokumen ini mendeskripsikan masukan pengguna di layar, bukan skema basis data. Data contoh bersifat sintetis.

Layar: [ui-mockup/kelola-program.png](ui-mockup/kelola-program.png).

## Field dan aturan

| Field | Tipe | Wajib | Aturan validasi | Pesan galat |
|---|---|---|---|---|
| Nama program | Teks | Ya | Unik; maksimum 100 karakter (usulan) | Nama program sudah digunakan. |
| Deskripsi | Teks panjang | Tidak | Maksimum 1.000 karakter (usulan) | - |
| Tanggal mulai | Tanggal | Ya | Format tanggal valid | Tanggal mulai wajib diisi. |
| Tanggal selesai | Tanggal | Ya | Tidak lebih awal dari tanggal mulai | Tanggal selesai tidak boleh lebih awal dari tanggal mulai. |
| Target dana (Rp) | Angka desimal | Ya | Lebih dari nol (usulan) | Target dana harus lebih dari nol. |
| Status | Pilihan | Ya | Aktif, Selesai, atau Nonaktif | Status wajib dipilih. |
| Hapus program | Aturan sistem | - | Program yang sudah memiliki transaksi tidak dapat dihapus, hanya dinonaktifkan | Program sudah memiliki transaksi dan tidak dapat dihapus. Nonaktifkan program ini. |

## Aturan dari SRS

- Nama program unik; tanggal selesai tidak lebih awal dari tanggal mulai; program yang sudah memiliki transaksi tidak dapat dihapus, hanya dinonaktifkan
