# Field Validation FR-K10-006 Penggolongan menurut delapan asnaf

Status: DRAF. Panjang, rentang, dan format di bawah adalah usulan tim yang menunggu persetujuan BMTZ. Dokumen ini mendeskripsikan masukan pengguna di layar, bukan skema basis data.

Layar: **Penggolongan delapan asnaf** ([ui-mockup/penggolongan-asnaf.png](ui-mockup/penggolongan-asnaf.png)).

## Field masukan (diisi petugas verifikasi)

| Field | Tipe | Wajib | Panjang atau rentang | Format dan validasi | Pesan galat |
|---|---|---|---|---|---|
| Sumber dana | Pilihan (radio/dropdown) | Ya | `Zakat`, `Infak`, atau `Sedekah` | Harus salah satu dari tiga pilihan sumber dana | "Pilih sumber dana." |
| Golongan asnaf | Pilihan tunggal (radio/dropdown) | Wajib bila sumber dana `Zakat` | Satu dari 8 golongan: `Fakir`, `Miskin`, `Amil`, `Muallaf`, `Riqab`, `Gharimin`, `Fisabilillah`, `Ibnu Sabil` | Hanya satu golongan yang dapat dipilih; tidak diisi bila sumber dana `Infak` atau `Sedekah` | "Pilih golongan asnaf." |
| Dasar penggolongan | Teks | Wajib bila sumber dana `Zakat` | 1 sampai 500 karakter | Tidak boleh kosong atau hanya spasi bila sumber dana `Zakat` | "Dasar wajib diisi." |

## Data yang ditampilkan (hanya baca)

| Data | Sumber | Aturan |
|---|---|---|
| Nama calon penerima dan ringkasan penilaian | FR-K10-005 (penilaian kelayakan) | Tidak dapat diubah di layar ini |

## Aturan antar-field dan aturan bisnis

| No | Aturan |
|---|---|
| 1 | Jika `Sumber dana` bernilai `Zakat`, maka `Golongan asnaf` dan `Dasar penggolongan` wajib diisi. |
| 2 | Dalam satu penggolongan zakat, hanya tepat satu golongan asnaf yang dapat dipilih. |
| 3 | Jika `Sumber dana` bernilai `Infak` atau `Sedekah`, maka `Golongan asnaf` dan `Dasar penggolongan` tidak wajib diisi (opsional/dikosongkan). |
| 4 | Menyimpan penggolongan yang sah mengubah status pemohon menjadi "Dinilai". |

## Elemen layar

| Elemen | Jenis | Perilaku |
|---|---|---|
| Sumber dana | Pilihan | Memilih `Zakat`, `Infak`, atau `Sedekah` |
| Golongan asnaf | Pilihan | Delapan golongan; wajib dipilih bila sumber dana `Zakat` |
| Dasar penggolongan | Kolom teks | Wajib diisi bila sumber dana `Zakat` |
| Simpan golongan | Tombol | Memvalidasi isian lalu menyimpan penggolongan dan mengubah status menjadi "Dinilai" |
