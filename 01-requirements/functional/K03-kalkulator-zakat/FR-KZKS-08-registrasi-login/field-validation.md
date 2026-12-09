# Validasi Field – FR-KZKS-08 (status usulan)

## Registrasi
| Field | Tipe data | Format | Wajib | Aturan validasi | Pesan kesalahan |
|---|---|---|---|---|---|
| nama_lengkap | String | Teks | Wajib | 3–100 karakter, spasi tepi dipangkas | "Isi nama lengkap, 3 sampai 100 karakter." |
| email | String | nama@domain.tld | Wajib | Format valid, maks. 254, unik tanpa membedakan huruf besar | "Format email tidak valid." / "Email sudah terdaftar. Silakan masuk." |
| kata_sandi | String | Disamarkan | Wajib | 8–64 karakter, mengandung huruf dan angka | "Kata sandi minimal 8 karakter, berisi huruf dan angka." |
| konfirmasi_kata_sandi | String | Disamarkan | Wajib | Sama dengan kata_sandi | "Konfirmasi kata sandi tidak sama." |
| setuju_privasi | Boolean | Checkbox | Wajib | Harus true | "Setujui kebijakan privasi untuk mendaftar." |

## Login
| Field | Tipe data | Format | Wajib | Aturan validasi | Pesan kesalahan |
|---|---|---|---|---|---|
| email | String | nama@domain.tld | Wajib | Format valid | "Isi email dengan format yang benar." |
| kata_sandi | String | Disamarkan | Wajib | Tidak kosong | "Isi kata sandi." |
| (autentikasi) | – | – | – | Cocok dengan hash tersimpan | "Email atau kata sandi salah." |
| (batas percobaan) | Integer | Hitungan per akun | – | 5 kali gagal (usulan) | "Terlalu banyak percobaan. Coba lagi dalam 15 menit." |

## Data tersimpan
| Field | Tipe data | Format | Wajib | Aturan validasi | Pesan kesalahan |
|---|---|---|---|---|---|
| id_pengguna | UUID | UUID v4 | Wajib | Unik | "Akun gagal dibuat. Coba lagi." |
| password_hash | String | Argon2id/bcrypt | Wajib | Tidak pernah dikirim ke klien | "Akun gagal dibuat. Coba lagi." |
| peran | Enum | Muzaki, Admin | Wajib | Registrasi selalu Muzaki | "Akun gagal dibuat. Coba lagi." |
