# Test Skenario FR-KZKS-08 — Registrasi dan Login Pengguna

| Item | Keterangan |
|---|---|
| FR | FR-KZKS-08 |
| Dasar | `user-story.md` (acceptance criteria) dan `field-validation.md` di `01-requirements` |
| Jenis uji | P = positif, N = negatif, B = batas nilai |
| Status awal | Belum diuji |

## Prasyarat

- Aplikasi berjalan lewat HTTPS.
- Sudah ada satu akun terdaftar: `uji@contoh.id` / `Rahasia123`.

## Skenario

| ID | Jenis | Skenario dan langkah | Data uji | Hasil yang diharapkan | Ref. | Hasil aktual | Status |
|---|---|---|---|---|---|---|---|
| TS-08-01 | P | Isi form registrasi lengkap lalu daftar. | `baru@contoh.id`, `Rahasia123`, setuju privasi | Akun berperan Muzaki dibuat, diarahkan ke login | AC-01 |  | Belum |
| TS-08-02 | N | Daftar dengan email terpakai, termasuk beda huruf besar. | `UJI@contoh.id` | "Email sudah terdaftar. Silakan masuk." | AC-02 |  | Belum |
| TS-08-03 | B | Isi nama 2, 3, 100, 101 karakter. | 2, 3, 100, 101 karakter | 2 dan 101 ditolak; 3 dan 100 diterima | field-validation.md |  | Belum |
| TS-08-04 | N | Isi email dengan format salah. | `uji@`, `uji.contoh.id` | "Format email tidak valid." | field-validation.md |  | Belum |
| TS-08-05 | B | Isi kata sandi 7, 8, 64, 65 karakter (huruf dan angka). | 7, 8, 64, 65 karakter | 7 dan 65 ditolak; 8 dan 64 diterima | field-validation.md |  | Belum |
| TS-08-06 | N | Isi kata sandi hanya huruf atau hanya angka. | `abcdefgh`, `12345678` | Ditolak dengan pesan aturan kata sandi | field-validation.md |  | Belum |
| TS-08-07 | N | Isi konfirmasi berbeda. | `Rahasia123` vs `Rahasia124` | "Konfirmasi kata sandi tidak sama." | field-validation.md |  | Belum |
| TS-08-08 | N | Daftar tanpa mencentang privasi. | Tidak dicentang | "Setujui kebijakan privasi untuk mendaftar." | field-validation.md |  | Belum |
| TS-08-09 | P | Buka Riwayat saat belum login, lalu login. | Akun terdaftar | Sesi dibuat, kembali ke halaman Riwayat | AC-03 |  | Belum |
| TS-08-10 | N | Login dengan sandi salah, lalu email tak terdaftar. | `Salah1234`; `x@contoh.id` | Pesan sama: "Email atau kata sandi salah." | AC-04 |  | Belum |
| TS-08-11 | B | Gagal login 4 kali lalu benar; pada akun lain gagal 5 kali lalu coba benar. | 4 dan 5 kali | 4 kali: masih bisa masuk. 5 kali: ditunda 15 menit | AC-07 |  | Belum |
| TS-08-12 | P | Periksa database dan log setelah registrasi. | Akun baru | Sandi berupa hash Argon2id/bcrypt, tidak ada teks asli di log | AC-05 |  | Belum |
| TS-08-13 | P | Periksa koneksi dan cookie di DevTools. | Setelah login | HTTPS; cookie HttpOnly, Secure, SameSite | AC-06 |  | Belum |
| TS-08-14 | P | Gunakan kalkulator tanpa akun. | Tamu | Kalkulator dapat dipakai | AC-08 |  | Belum |
| TS-08-15 | N | Matikan server saat registrasi. | Data valid | Pesan galat, tidak ada akun atau sesi setengah jadi | A4 |  | Belum |

## Catatan dan Asumsi

- FR-KZKS-08 masih berstatus usulan.
- Batas 5 kali dan jeda 15 menit adalah angka usulan.

Kolom *Hasil aktual* dan *Status* (Lulus / Gagal / Belum) diisi saat pengujian. Data pada kolom *Data uji* adalah contoh fiktif.
