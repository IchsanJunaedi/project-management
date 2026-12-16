# Field Validation FR-PPTD-005 Pengelolaan data penyaluran dana

Status: DRAF. Panjang dan format yang bertanda *(usulan)* menunggu persetujuan narasumber. Dokumen ini mendeskripsikan masukan pengguna di layar, bukan skema basis data. Data contoh bersifat sintetis.

Layar: [ui-mockup/form-penyaluran-dana.png](ui-mockup/form-penyaluran-dana.png).

## Field dan aturan

| Field | Tipe | Wajib | Aturan validasi | Pesan galat |
|---|---|---|---|---|
| Program | Pilihan | Ya | Hanya program Aktif | Program wajib dipilih. |
| Penerima manfaat | Pilihan | Tidak | Dari data penerima manfaat (FR-006) | - |
| Tanggal | Tanggal | Ya | Tidak boleh setelah hari ini (usulan) | Tanggal tidak boleh setelah hari ini. |
| Nominal (Rp) | Angka desimal | Ya | Lebih dari nol; tidak melebihi saldo terverifikasi program atau dana tersedia (kebijakan saldo minus: Q-07) | Nominal melebihi saldo yang tersedia. |
| Bentuk penyaluran | Pilihan | Ya | Mengikuti daftar bentuk penyaluran (ditetapkan kemudian) | Bentuk penyaluran wajib dipilih. |
| Bukti | Berkas | Ya | PDF, JPG, atau PNG; maksimum 5 MB | Bukti wajib dilampirkan. |

## Aturan dari SRS

- Program wajib dipilih; nominal lebih dari nol; bukti wajib; nominal tidak melebihi saldo terverifikasi program atau dana yang tersedia (Q-07: kebijakan saldo minus)
