# Field Validation FR-PPTD-003 Pengaturan hak akses berdasarkan role

Status: DRAF. Panjang, rentang, dan format yang bertanda *(usulan)* menunggu persetujuan narasumber. Dokumen ini mendeskripsikan masukan pengguna di layar, bukan skema basis data. Data contoh bersifat sintetis.

Layar: **Kelola akun dan peran** ([ui-mockup/kelola-akun-peran.png](ui-mockup/kelola-akun-peran.png)).

## Field masukan

| Field | Tipe | Wajib | Panjang atau rentang | Format dan validasi | Pesan galat |
|---|---|---|---|---|---|
| Nama lengkap | Teks | Ya | 3 sampai 100 karakter (usulan) | Tidak boleh kosong | "Nama lengkap wajib diisi." |
| Nama pengguna | Teks | Ya | 3 sampai 50 karakter (usulan) | Unik | "Nama pengguna sudah digunakan." |
| Role | Pilihan tunggal | Ya | Satu dari: Administrator Sistem, Staf Keuangan, Staf Program, Verifikator, Pihak Berwenang | Setiap akun memiliki tepat satu role (AS-01) | "Setiap akun harus memiliki satu role." |
| Status akun | Pilihan (Aktif/Nonaktif) | Ya | - | Admin terakhir tidak dapat dinonaktifkan | "Admin terakhir tidak dapat dinonaktifkan atau diubah rolenya." |

## Data yang ditampilkan (hanya baca)

| Data | Sumber | Aturan |
|---|---|---|
| Daftar akun | Sistem | Nama, nama pengguna, role, dan status akun |
| Penolakan akses | Sistem | "Anda tidak memiliki akses ke halaman ini." (403) |

## Aturan antar-field dan aturan bisnis

| No | Aturan |
|---|---|
| 1 | Setiap akun memiliki tepat satu role (AS-01). |
| 2 | Role admin terakhir tidak dapat dihapus atau dinonaktifkan. |
| 3 | Hanya admin yang dapat mengubah role. |
| 4 | Role Publik tidak memiliki akun dan hanya mengakses area publik. |

## Elemen layar

| Elemen | Jenis | Perilaku |
|---|---|---|
| Daftar akun | Tabel | Menampilkan akun, role, dan status |
| Formulir akun | Formulir | Mengisi data akun, role, dan status |
| Tombol Simpan | Tombol | Menyimpan dan mencatat perubahan role |
