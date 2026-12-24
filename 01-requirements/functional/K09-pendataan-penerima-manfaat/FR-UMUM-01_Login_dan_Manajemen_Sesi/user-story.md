# User Story — FR-UMUM-01: Layar Login Terpadu & Manajemen Sesi

> **Proyek:** BMT Connect — Subsistem Pendataan Penerima Manfaat (Baitulmal Tazkia / BMTZ)
> **Prioritas:** Must · **Referensi:** FR v2.0 · UI-01 · TS-UMUM01

## US-UMUM01-01 — Login aman

**Sebagai** Pengguna BMTZ, **saya ingin** memasukkan nama pengguna dan kata sandi **agar** dapat mengakses fitur sesuai hak saya secara aman.

Kriteria penerimaan:
- Admin Pendataan dan Staf Operasional dapat login dengan kredensial valid dan diarahkan ke Beranda Pendataan (TS-UMUM01-001, -002).
- Karakter kata sandi tampil tersamar saat diketik (TS-UMUM01-003).
- Field wajib kosong menampilkan validasi dan autentikasi tidak dijalankan (TS-UMUM01-007).
- Kata sandi tersimpan sebagai hash bcrypt/Argon2, bukan teks asli (TS-UMUM01-011).

## US-UMUM01-02 — Pesan galat tidak membocorkan informasi

**Sebagai** Pengguna, **saya ingin** mendapat pesan galat yang jelas namun tidak membocorkan bagian mana yang keliru, **agar** akun saya tidak mudah ditebak pihak lain.

Kriteria penerimaan:
- Nama pengguna tidak terdaftar, kata sandi salah, dan akun nonaktif menghasilkan pesan identik: "Nama pengguna atau kata sandi salah." (TS-UMUM01-004, -005, -006).
- Percobaan login gagal tidak menerbitkan sesi atau token.

## US-UMUM01-03 — Sesi berakhir otomatis

**Sebagai** Pengguna, **saya ingin** sesi saya berakhir otomatis ketika tidak aktif, **agar** data penerima manfaat tidak terbuka bila perangkat ditinggalkan.

Kriteria penerimaan:
- Idle 59 menit: sesi masih aktif; idle 61 menit: sesi berakhir dan diminta login ulang (TS-UMUM01-008).
- Token kedaluwarsa setelah 8 jam meskipun pengguna tidak idle (TS-UMUM01-009).
- Request ke endpoint internal tanpa token sah ditolak dengan HTTP 401 (TS-UMUM01-010).
