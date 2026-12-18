# TS-STSK-K08-001-01: Pengujian Autentikasi Google OIDC, TOTP, RBAC & Pemisahan Tugas

| Atribut | Keterangan |
|---|---|
| **ID Skenario Uji** | `TS-STSK-K08-001-01` |
| **NFR Terkait** | `NFR-STSK-K08-001-01` ([NFR-STSK-K08-001-01-Autentikasi-Otorisasi-RBAC-dan-Pemisahan-Tugas.md](../../../../01-requirements/non-functional/K08-serah-terima-dan-setoran-kas-booth/NFR-STSK-K08-001-KEAMANAN/NFR-STSK-K08-001-01-Autentikasi-Otorisasi-RBAC-dan-Pemisahan-Tugas.md)) |
| **ID SRS / TC Acuan** | `NFR-03`, `IF-03`, `TC-08` (`SKPL-BMTZ-K08-2026-v1.1`) |
| **Kategori** | `NFR-STSK-K08-001` (Keamanan, Privasi & Kepatuhan) |
| **Metode Verifikasi** | **T** (Test/Uji), **I** (Inspeksi) |
| **Alat Bantu** | Postman / REST Assured / Supertest, `gitleaks` / `trufflehog`, inspeksi `SecurityConfig` |

---

## Prakondisi
1. Akun uji sintetis tersedia untuk 4 peran: `PETUGAS_BOOTH`, `KOORDINATOR_BOOTH`, `BAGIAN_KEUANGAN`, dan `AUDITOR`.
2. Endpoint autentikasi OIDC dan TOTP aktif pada lingkungan *staging*.

## Langkah Pengujian
1. Kirim permintaan ke endpoint serah terima dan setoran bank tanpa token, dengan token kedaluwarsa (`exp` lewat), dan dengan `aud`/`iss` tidak valid.
2. Login sebagai `PETUGAS_BOOTH`, lalu akses endpoint khusus `BAGIAN_KEUANGAN` (pencatatan setoran `FR-05` / pencocokan mutasi `FR-06`) dan endpoint konfirmasi penerima Tahap 1 menggunakan akun yang sama (*self-approval*).
3. Login sebagai `AUDITOR` lalu coba lakukan operasi tulis (`POST`/`PUT`) pada transaksi serah terima/setoran.
4. Uji akses data pribadi spesifik tanpa verifikasi TOTP valid, lalu ulangi dengan kode TOTP valid.
5. Jalankan pemindaian rahasia (*secret scan*) pada seluruh riwayat kode sumber repositori.

## Kriteria Lulus (*Pass Criteria*)
- Permintaan tanpa token atau token OIDC tidak sah ditolak **`HTTP 401`**.
- Akses lintas peran (`PETUGAS_BOOTH` → endpoint keuangan, `AUDITOR` → operasi tulis) dan *self-approval* ditolak **`HTTP 403`**.
- Akses data pribadi spesifik gagal tanpa TOTP valid dan berhasil dengan TOTP valid.
- Pemindaian repositori menghasilkan **0** temuan *hardcoded secrets*.
