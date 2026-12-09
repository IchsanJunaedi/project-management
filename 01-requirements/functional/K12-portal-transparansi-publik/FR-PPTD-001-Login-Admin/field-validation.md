# Field Validation FR-PPTD-001 Login admin

Status: DRAF. Panjang, rentang, dan format yang bertanda *(usulan)* menunggu persetujuan narasumber. Dokumen ini mendeskripsikan masukan pengguna di layar, bukan skema basis data. Data contoh bersifat sintetis.

Layar: **Login dan Beranda** ([ui-mockup/login.png](ui-mockup/login.png)).

## Field masukan

| Field | Tipe | Wajib | Panjang atau rentang | Format dan validasi | Pesan galat |
|---|---|---|---|---|---|
| Nama pengguna | Teks | Ya | 3 sampai 50 karakter (usulan) | Tidak boleh kosong atau hanya spasi | "Nama pengguna wajib diisi." |
| Kata sandi | Kata sandi (disamarkan) | Ya | 8 sampai 64 karakter (usulan) | Tidak boleh kosong; tidak pernah ditampilkan | "Kata sandi wajib diisi." |

## Data yang ditampilkan (hanya baca)

| Data | Sumber | Aturan |
|---|---|---|
| Pesan kegagalan login | Sistem | Pesan umum: "Nama pengguna atau kata sandi salah." Tidak menyebut bagian yang salah |
| Pesan akun terkunci | Sistem | "Akun dikunci sementara. Coba lagi dalam 15 menit." |
| Beranda | Sistem | Menu mengikuti role pengguna |

## Aturan antar-field dan aturan bisnis

| No | Aturan |
|---|---|
| 1 | Akun harus berstatus aktif. |
| 2 | Akun terkunci 15 menit setelah 5 kali gagal berturut-turut (AS-03). |
| 3 | Pesan kesalahan tidak menyebut bagian mana yang salah. |
| 4 | Pengguna tanpa login tidak dapat membuka halaman internal. |

## Elemen layar

| Elemen | Jenis | Perilaku |
|---|---|---|
| Kolom nama pengguna dan kata sandi | Isian | Wajib diisi; kata sandi disamarkan |
| Tombol Masuk | Tombol | Memeriksa kredensial dan membuat sesi |
| Beranda | Halaman | Menu dan ringkasan sesuai role |
