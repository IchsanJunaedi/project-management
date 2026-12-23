# NFR-S1: Autentikasi Akun Google, TOTP, dan Sesi

| Atribut | Keterangan |
|---|---|
| ID Kebutuhan | `NFR-S1` |
| Kelompok | `NFR-VKPM-001` (Keamanan & Privasi) |
| Kategori | Keamanan |
| Prioritas | Must |
| Status | `USULAN` |
| Aturan Bisnis Terkait | - |
| FR Terkait | `FR-VKPM-11` |
| Standar Acuan | STD-02 |
| Metode Verifikasi | I, T |

## Deskripsi Kebutuhan
Pengguna masuk memakai akun Google yang sudah didaftarkan Admin. Seluruh staf wajib menyelesaikan TOTP sebelum mendapat akses penuh.

## Ukuran / Kriteria Terukur
Akun tidak terdaftar atau nonaktif ditolak 100%; staf tanpa TOTP tidak dapat mengakses data penerima; masa sesi maksimal 8 jam (usulan).
