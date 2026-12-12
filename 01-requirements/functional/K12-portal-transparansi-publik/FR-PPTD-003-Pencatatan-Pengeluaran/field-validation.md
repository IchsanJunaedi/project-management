# Field Validation FR-PPTD-003 Pengelolaan data pengeluaran

Status: DRAF. Panjang dan format yang bertanda *(usulan)* menunggu persetujuan narasumber. Dokumen ini mendeskripsikan masukan pengguna di layar, bukan skema basis data. Data contoh bersifat sintetis.

Layar: [ui-mockup/form-pengeluaran.png](ui-mockup/form-pengeluaran.png).

## Field dan aturan

| Field | Tipe | Wajib | Aturan validasi | Pesan galat |
|---|---|---|---|---|
| Tanggal | Tanggal | Ya | Tidak boleh setelah hari ini (usulan, selaras FR-002) | Tanggal tidak boleh setelah hari ini. |
| Nominal (Rp) | Angka desimal | Ya | Lebih dari nol | Nominal harus lebih dari nol. |
| Kategori | Pilihan | Ya | Mis. Operasional; mengikuti daftar kategori | Kategori wajib dipilih. |
| Pihak penerima pembayaran | Teks | Ya | Maksimum 100 karakter (usulan) | Penerima pembayaran wajib diisi. |
| Program terkait | Pilihan | Tidak | Hanya program berstatus Aktif | Program yang tidak aktif tidak dapat dipilih. |
| Keterangan | Teks panjang | Tidak | Maksimum 500 karakter (usulan) | - |
| Bukti | Berkas | Ya | PDF, JPG, atau PNG; maksimum 5 MB | Bukti wajib dilampirkan. |

## Aturan dari SRS

- Nominal lebih dari nol; bukti wajib dilampirkan; program terkait harus berstatus aktif; aturan ubah data seperti FR-PPTD-02
