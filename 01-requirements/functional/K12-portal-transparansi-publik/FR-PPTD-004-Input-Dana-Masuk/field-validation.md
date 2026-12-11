# Field Validation FR-PPTD-004 Input dana masuk

Status: DRAF. Panjang, rentang, dan format yang bertanda *(usulan)* menunggu persetujuan narasumber. Dokumen ini mendeskripsikan masukan pengguna di layar, bukan skema basis data. Data contoh bersifat sintetis.

Layar: **Tambah pemasukan** ([ui-mockup/form-pemasukan.png](ui-mockup/form-pemasukan.png)).

## Field masukan

| Field | Tipe | Wajib | Panjang atau rentang | Format dan validasi | Pesan galat |
|---|---|---|---|---|---|
| Tanggal | Tanggal | Ya | Format DD/MM/YYYY | Tidak boleh melebihi hari ini | "Tanggal tidak boleh setelah hari ini." |
| Sumber dana | Teks | Ya | 1 sampai 100 karakter (usulan) | Tidak boleh kosong atau hanya spasi | "Sumber dana wajib diisi." |
| Nominal (Rp) | Angka desimal | Ya | Lebih dari 0; maksimal 2 desimal | Angka positif | "Nominal harus lebih dari nol." / "Nominal maksimal 2 angka desimal." |
| Kategori | Pilihan (dropdown) | Ya | Daftar kategori pemasukan | Harus salah satu pilihan | "Kategori wajib dipilih." |
| Program tujuan | Pilihan (dropdown) | Tidak | Program berstatus Aktif | Bila diisi harus program aktif | "Program yang tidak aktif tidak dapat dipilih." |
| Keterangan | Teks panjang | Tidak | Maksimum 500 karakter (usulan) | - | "Keterangan maksimal 500 karakter." |

## Data yang ditampilkan (hanya baca)

| Data | Sumber | Aturan |
|---|---|---|
| Nomor transaksi | Sistem | Dibuat otomatis dan unik; tidak dapat diubah manual |
| Status transaksi | Sistem | Menunggu Verifikasi setelah disimpan |

## Aturan antar-field dan aturan bisnis

| No | Aturan |
|---|---|
| 1 | Pemasukan diinput manual (AS-15). |
| 2 | Pemasukan berstatus Menunggu Verifikasi tidak tampil di laporan final dan dashboard publik. |
| 3 | Nomor transaksi unik dibuat saat penyimpanan. |

## Elemen layar

| Elemen | Jenis | Perilaku |
|---|---|---|
| Formulir pemasukan | Formulir | Mengisi data pemasukan |
| Tombol Simpan dan Batal | Tombol | Simpan memvalidasi lalu menyimpan; Batal kembali ke daftar |
