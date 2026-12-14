# Field Validation FR-K8-020 Peran, hak akses menurut wilayah, dan catatan akses

Status: DRAF. Panjang, rentang, dan format di bawah adalah usulan tim yang menunggu persetujuan BMTZ.

Layar: **Peran dan wilayah** ([ui-mockup/peran-dan-wilayah.png](ui-mockup/peran-dan-wilayah.png)).

## Field masukan

| Field | Tipe | Wajib | Panjang atau rentang | Format dan validasi | Pesan galat |
|---|---|---|---|---|---|
| Akun Google | Email | Ya | Maksimal 254 karakter | Harus format email valid dan belum terdaftar | "Akun Google tidak valid atau sudah terdaftar." |
| Peran | Pilihan | Ya | Nilai peran dari tabel peran subsistem | Harus salah satu pilihan tersedia | "Pilih peran." |
| Status akun | Pilihan | Ya | Aktif atau Nonaktif | Akun nonaktif tidak dapat login | Tidak ada |

## Data yang ditampilkan (hanya baca)

| Data | Sumber | Aturan |
|---|---|---|
| Wilayah pendamping | Kelompok 9 | Tidak dapat diubah pada layar ini |
| Status TOTP | Subsistem autentikasi | Terdaftar atau Menunggu TOTP |
| Catatan akses | Subsistem ini | Siapa, penerima apa, kapan; append-only |

## Aturan antar-field dan aturan bisnis

| No | Aturan |
|---|---|
| 1 | Pemeriksaan hak akses dilakukan di server untuk setiap operasi sensitif, bukan hanya pada menu UI. |
| 2 | Pendamping hanya dapat mengakses penerima pada wilayah yang menjadi cakupannya. |
| 3 | Peran lain mengikuti tabel peran subsistem yang disetujui BMTZ. |
| 4 | Staf wajib menyelesaikan TOTP sebelum akses penuh. |
| 5 | Akun nonaktif ditolak pada login. |
| 6 | Pembukaan detail profil, survei, foto, atau penilaian penerima dicatat sebagai catatan akses. |
| 7 | Catatan akses tidak dapat diubah atau dihapus oleh pengguna aplikasi. |

## Elemen layar

| Elemen | Jenis | Perilaku |
|---|---|---|
| Daftar akun | Tabel | Menampilkan akun Google, peran, wilayah, TOTP, dan status |
| Tambah akun | Formulir | Memvalidasi dan menyimpan akun serta peran |
| Wilayah | Kolom baca saja | Dibaca dari Kelompok 9 |
| Catatan akses | Tab | Menampilkan pengguna, penerima, dan waktu; tidak dapat diubah |
