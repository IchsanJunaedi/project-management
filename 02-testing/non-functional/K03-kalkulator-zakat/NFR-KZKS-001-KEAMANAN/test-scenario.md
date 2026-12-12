# Test Scenario — NFR-KZKS-001: Keamanan dan Privasi

- **Acuan Requirement:** [NFR-KZKS-001-KEAMANAN/nfr.md](../../../01-requirements/non-functional/NFR-KZKS-001-KEAMANAN/nfr.md)
- **Alat Bantu:** `curl` / Postman, OWASP ZAP, `gitleaks`, Browser DevTools

## Daftar Skenario Pengujian

| ID Uji | NFR Terkait | Metode | Langkah Pengujian | Kriteria Lulus (Pass Criteria) |
|---|---|---|---|---|
| `TS-S1` | `NFR-S1` | `I` | Inspeksi skema/kode registrasi dan autentikasi; coba registrasi dengan kata sandi 7 karakter; periksa masa berlaku token/sesi. | Sandi &lt; 8 karakter ditolak; hash tersimpan berformat `$2b$` / `$argon2id$`; sesi kedaluwarsa maksimal 8 jam. |
| `TS-S2` | `NFR-S2` | `I, T` | Periksa konfigurasi TLS pada server web dan enkripsi kolom sensitif riwayat keuangan pada basis data. | Koneksi TLS &lt; 1.2 ditolak; data riwayat *at-rest* terenkripsi AES-256. |
| `TS-S3` | `NFR-S3` | `I` | Buka seluruh halaman aplikasi dengan tab Network aktif pada DevTools; periksa seluruh domain tujuan permintaan keluar. | Tidak ada permintaan ke domain pelacak atau analitik pihak ketiga tanpa persetujuan pengguna. |
| `TS-S4` | `NFR-S4` | `I, D` | Demonstrasikan alur registrasi (kotak persetujuan UU PDP), penghapusan satu riwayat perhitungan, dan penghapusan akun pengguna. | Registrasi gagal tanpa persetujuan eksplisit; riwayat dan akun terhapus sesuai ketentuan retensi. |
| `TS-S5` | `NFR-S5` | `T` | Kirim permintaan langsung via `curl`/API ke endpoint Admin (`FR-KZKS-03`, `FR-KZKS-11`) dan Ahli Syariah (`FR-KZKS-12`) memakai token Muzaki dan tanpa token. | Seluruh permintaan tidak sah mengembalikan HTTP `403` (atau `401` bila belum login) dan data tidak berubah. |
| `TS-S6` | `NFR-S6` | `I` | Jalankan pemindai rahasia (`gitleaks`) pada seluruh riwayat commit dan berkas repository. | 0 temuan kredensial, kunci privat, atau token API. |
| `TS-S7` | `NFR-S7` *(Usulan)* | `T` | Kirim 6 percobaan login gagal beruntun dalam 1 menit menggunakan skrip otomatis; kirim *burst request* ke API publik. | Percobaan ke-6 diblokir sementara; *burst* berlebih mengembalikan HTTP `429`. |
| `TS-S8` | `NFR-S8` *(Usulan)* | `I, T` | Inspeksi header `Set-Cookie` saat login; uji *replay* token sesi setelah logout; kirim POST lintas-asal tanpa token CSRF. | Cookie memiliki `HttpOnly`, `Secure`, `SameSite`; token pasca-logout ditolak; POST tanpa CSRF ditolak. |
| `TS-S9` | `NFR-S9` *(Usulan)* | `I, T` | Login sebagai Admin dan periksa API/UI log audit; coba kirim HTTP `PUT`/`PATCH`/`DELETE` ke entri log audit. | Tidak ada fitur ubah/hapus di UI; permintaan modifikasi langsung ditolak (`403`/`405`). |
