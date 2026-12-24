# Field Validation — FR-UMUM-01: Layar Login Terpadu & Manajemen Sesi

> **Proyek:** BMT Connect — Subsistem Pendataan Penerima Manfaat (Baitulmal Tazkia / BMTZ)
> **Referensi:** FR v2.0 · Mockup UI-01 · NFR-S1

## 1. Validasi Field pada Antarmuka (UI-01)

| No | Seksi | Field / Komponen | Tipe / Control | Wajib | Aturan Validasi | Pesan Kesalahan / Respons |
|---|---|---|---|---|---|---|
| 1 | Login Form | Nama Pengguna | Text Input | Ya | Wajib diisi; harus terdaftar dan akun berstatus aktif | Kosong: pesan validasi wajib diisi*. Tidak valid: "Nama pengguna atau kata sandi salah." |
| 2 | Login Form | Kata Sandi | Password Input | Ya | Wajib diisi; karakter disembunyikan; harus cocok dengan hash tersimpan | Kosong: pesan validasi wajib diisi*. Tidak cocok: "Nama pengguna atau kata sandi salah." |
| 3 | Aksi | Tombol "Login" (mockup: "Masuk") | Button | - | Menjalankan validasi field wajib, lalu autentikasi | Autentikasi tidak dijalankan bila ada field wajib kosong |

\* Teks pasti pesan "wajib diisi" belum ditetapkan di FR (flowchart hanya menyebut "pesan validasi wajib diisi").

## 2. Aturan Bisnis

| No | Elemen | Aturan | Pesan / Respons | Pelaku |
|---|---|---|---|---|
| 1 | Kredensial | Nama pengguna terdaftar, kata sandi cocok dengan hash, akun aktif | "Nama pengguna atau kata sandi salah." (sama untuk semua penyebab: nama tidak terdaftar, kata sandi salah, akun nonaktif) | Sistem |
| 2 | Penyimpanan kata sandi | Hashing satu arah (bcrypt/Argon2); tidak pernah ditampilkan kembali | N/A | Sistem |
| 3 | Token sesi | JWT diterbitkan setelah login berhasil; masa aktif maks. 8 jam; idle timeout 60 menit | Sesi berakhir → pengguna diminta login ulang | Sistem |
| 4 | Akses tanpa token | Request ke endpoint internal tanpa token sah ditolak | HTTP 401 Unauthorized | Sistem |
| 5 | Redireksi | Login berhasil → semua peran diarahkan ke Beranda Pendataan (FR-UMUM-02) | N/A | Sistem |

## 3. Nilai Batas

| Input | Batas Nilai |
|---|---|
| Idle timeout | 60 menit (59 menit → sesi aktif; 61 menit → sesi berakhir) |
| Masa aktif token | Maks. 8 jam sejak diterbitkan |
| Nama pengguna / kata sandi | Kosong ditolak; panjang minimum/maksimum belum ditetapkan |

## 4. Belum Ditetapkan (Isu Terbuka FR)

- Pembatasan percobaan login gagal (lockout/CAPTCHA).
- Panjang minimal dan kompleksitas kata sandi.
- Pencatatan login berhasil/gagal ke Log Audit (FR-PM-06).
- Fitur lupa kata sandi mandiri (saat ini reset oleh Admin, FR-PM-05).
- Target waktu autentikasi (usulan ≤ 5 detik, perlu konfirmasi SRS).

## 5. Catatan Kesesuaian dengan Mockup UI-01

- Mockup menampilkan teks "Lupa sandi? Hubungi IT BMTZ", sedangkan FR menandai mekanisme lupa kata sandi sebagai isu terbuka.
- Subjudul mockup "Gunakan akun Admin yang diberikan administrator" hanya menyebut Admin, sedangkan FR berlaku untuk Admin Pendataan dan Staf Operasional.
