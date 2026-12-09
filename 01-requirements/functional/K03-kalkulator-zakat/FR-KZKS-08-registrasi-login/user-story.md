# FR-KZKS-08 – Registrasi dan Login Pengguna

> **Status: USULAN.** FR ini ada di rekap tim, tetapi **tidak ada di SRS lampiran** (hanya FR-001 s.d. FR-007). Detail di bawah perlu disetujui tim.

| Item | Keterangan |
|---|---|
| Modul / Prioritas | M5 / Should |
| Dasar turunan | SRS FR-005 dan 2.2 (riwayat untuk pengguna login), NFR-004; BRS BR-01 (lewat FR-005), 7 (enkripsi, kebijakan privasi) |
| Artefak terkait | `bpmn.xml`, `field-validation.md`, `ui mockup/mockup.png` |

## User story
**US-01 Registrasi**
**As a** muzaki baru,
**I want** membuat akun dengan email dan kata sandi,
**So that** riwayat perhitungan saya dapat disimpan.

**US-02 Login**
**As a** muzaki terdaftar,
**I want** masuk dengan akun saya,
**So that** saya dapat membuka riwayat saya dengan aman.

## Acceptance criteria
1. **AC-01** Registrasi dengan data valid membuat akun berperan Muzaki, lalu pengguna diarahkan ke login.
2. **AC-02** Email yang sudah terdaftar ditolak.
3. **AC-03** Login benar membuat sesi dan membuka halaman tujuan.
4. **AC-04** Login salah menampilkan pesan umum yang tidak membocorkan apakah email terdaftar.
5. **AC-05** Kata sandi disimpan sebagai hash bersalt (Argon2id, atau bcrypt), bukan teks asli atau enkripsi dua arah, dan tidak pernah dicatat di log.
6. **AC-06** Data dikirim lewat HTTPS; cookie sesi HttpOnly, Secure, SameSite.
7. **AC-07** Setelah 5 kali gagal, login ditunda 15 menit (angka usulan).
8. **AC-08** Kalkulator tetap dapat dipakai tanpa akun.

## Alur utama
1. Pengguna membuka halaman akun.
2. Jika belum punya akun: isi registrasi, sistem memvalidasi, membuat hash, menyimpan akun.
3. Pengguna mengisi email dan kata sandi.
4. Sistem mengautentikasi dan membuat sesi.

## Alur alternatif
- **A1 Data registrasi tidak valid atau email terpakai:** pesan galat, form diperbaiki.
- **A2 Kredensial salah:** pesan umum, percobaan dicatat.
- **A3 Batas gagal tercapai:** login ditunda sementara.
- **A4 Gangguan server:** pesan galat, tidak ada akun atau sesi setengah jadi.

## Perlu dikonfirmasi tim
- Persetujuan FR-08 dan penambahannya ke SRS serta traceability matrix.
- Aturan kata sandi, batas percobaan gagal, dan lama sesi.
- Verifikasi email, lupa kata sandi, logout, dan login pihak ketiga belum disebut di dokumen mana pun, sehingga tidak dirancang. Logout dan lupa kata sandi disarankan dibahas.
- Cara akun Admin dibuat dan apakah memakai halaman login yang sama.
- Enkripsi data keuangan (NFR-004) berlaku pada data riwayat, terpisah dari hash kata sandi.
