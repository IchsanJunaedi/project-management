# Field Validation FR-PPTD-002 Pengelolaan data pemasukan

Status: DRAF. Panjang dan format yang bertanda *(usulan)* menunggu persetujuan narasumber. Dokumen ini mendeskripsikan masukan pengguna di layar, bukan skema basis data. Data contoh bersifat sintetis.

Layar: [ui-mockup/form-pemasukan.png](ui-mockup/form-pemasukan.png).

## Field dan aturan

| Field | Tipe | Wajib | Aturan validasi | Pesan galat |
|---|---|---|---|---|
| Tanggal | Tanggal | Ya | Tidak boleh setelah hari ini | Tanggal tidak boleh setelah hari ini. |
| Sumber dana | Teks | Ya | Maksimum 100 karakter (usulan) | Sumber dana wajib diisi. |
| Nominal (Rp) | Angka desimal | Ya | Lebih dari nol | Nominal harus lebih dari nol. |
| Kategori | Pilihan | Ya | Mengikuti daftar kategori | Kategori wajib dipilih. |
| Program tujuan | Pilihan | Tidak | Pilihan program aktif; "Tidak ada" bila tidak diisi | - |
| Keterangan | Teks panjang | Tidak | Maksimum 500 karakter (usulan) | - |
| Bukti | Berkas | Belum ditetapkan tegas (SRS menyebut format saja; konfirmasi) | PDF, JPG, atau PNG; maksimum 5 MB (AS-07) | Berkas harus PDF, JPG, atau PNG dan tidak lebih dari 5 MB. |
| Alasan koreksi | Teks | Ya, saat mengoreksi data Terverifikasi | Data Terverifikasi tidak dapat diubah langsung; koreksi dicatat pada audit trail | Data yang sudah terverifikasi tidak dapat diubah langsung. Gunakan koreksi beralasan. |

## Aturan dari SRS

- Nominal lebih dari nol; tanggal tidak melebihi tanggal hari ini; bukti berformat PDF, JPG, atau PNG dengan ukuran maksimum 5 MB (AS-07); data berstatus Terverifikasi tidak dapat diubah langsung
- Pesan galat: “Nominal harus lebih dari nol.”; “Tanggal tidak boleh setelah hari ini.”; “Berkas harus PDF, JPG, atau PNG dan tidak lebih dari 5 MB.”
