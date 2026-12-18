# NFR-STSK-K08-001-01: Autentikasi Google OIDC, TOTP, Otorisasi RBAC & Pemisahan Tugas

| Atribut | Keterangan |
|---|---|
| **ID NFR** | `NFR-STSK-K08-001-01` |
| **ID SRS Acuan** | `NFR-03` (Keamanan), `IF-03` (`SKPL-BMTZ-K08-2026-v1.1`) |
| **Kategori** | Keamanan, Privasi & Kepatuhan (`NFR-STSK-K08-001`) |
| **Prioritas** | Tinggi (Must) |
| **Status** | Draft v1.1 (Selaras `SKPL-BMTZ-K08-2026-v1.1` & `FR-05`/`FR-06`) |
| **Sumber FR** | `FR-01` s.d. `FR-08`, `IF-03`, `TC-07`, `TC-08` |
| **Standar Acuan** | OWASP Top 10 (A01, A07), OpenID Connect 1.0, RFC 6238 (TOTP), Prinsip *Segregation of Duties* |
| **Metode Verifikasi** | **T** (Test/Uji), **I** (Inspeksi) |

---

## 1. Kebutuhan Tercatat di SRS & FR

- **Autentikasi Google OpenID Connect (`NFR-03`, `IF-03`):** Login staf wajib menggunakan **Google OpenID Connect** dengan validasi `issuer`, `audience`, `signature`, dan `expiry` secara penuh di sisi server.
- **Verifikasi OTP Berbasis TOTP (`NFR-03`, `IF-03`):** Akses terhadap data pribadi spesifik (misalnya identitas lengkap petugas/pihak terkait sesuai UU PDP) wajib melalui lapisan verifikasi tambahan berupa **TOTP** (*Time-based One-Time Password*).
- **Otorisasi RBAC Terpusat & Pemisahan Tugas (`NFR-03`, `FR-02`, `FR-04`, `FR-06`, `FR-07`, `FR-08`):**
  - **Petugas Booth:** menyerahkan kas hasil sesi, menginput rincian pecahan uang, dan mengonfirmasi serah terima keluar (`FR-02`).
  - **Koordinator Booth:** mengonfirmasi penerimaan Tahap 1 (`FR-02`), mencocokkan fisik vs ringkasan sesi (`FR-03`), mencatat selisih awal (`FR-07`), dan menyerahkan kas ke Bagian Keuangan (`FR-04`).
  - **Bagian Keuangan BMTZ / Petugas Keuangan:** mengonfirmasi penerimaan Tahap 2 (`FR-04`), mencatat setoran bank & bukti setor (`FR-05`), mencocokkan mutasi (`FR-06`), dan menetapkan penyelesaian selisih (`FR-07`).
  - **Supervisor / Pimpinan / Auditor Internal:** akses baca (*read-only*) terhadap riwayat serah terima, rekonsiliasi, selisih kas, dan audit trail (`FR-08`); kewenangan persetujuan pencocokan manual & pembatalan pasangan mutasi sesuai matriks peran (`FR-06`).
  - Pada `FR-02` dan `FR-04`, pihak penyerah dan pihak penerima wajib dua pihak berbeda (*two-party control*).
- **Validasi Backend & Larangan Kredensial di Kode (`NFR-03`, Bab 1.6, `FR-05`/`FR-06`):** Validasi frontend tidak menggantikan validasi backend; kredensial database, *client secret* OAuth, dan *signing key* dilarang keras disimpan di dalam kode sumber atau repositori Git.

---

## 2. Ukuran / Kriteria Terukur & Aturan Teknis

- **100% Penegakan RBAC Server-Side (`NFR-03`, `TC-08`):** Permintaan tanpa token/token tidak valid ditolak `HTTP 401`; permintaan lintas peran (misalnya Petugas Booth mengakses endpoint Bagian Keuangan atau melakukan *self-approval* pada `FR-02`/`FR-04`) wajib ditolak dengan **`HTTP 403`**.
- **Verifikasi Token OIDC Ketat:** Server menolak token dengan `iss`, `aud`, tanda tangan, atau `exp` tidak sah (0 token kedaluwarsa/palsu diterima).
- **Zero Hardcoded Secrets (`NFR-03`):** Pemindaian repositori kode sumber menghasilkan **0** temuan kredensial database, *client secret* OAuth, API key, atau *signing key*.

---

## 3. Metode Verifikasi

- **T (Test):** Uji login OIDC (token valid, kedaluwarsa, `aud`/`iss` palsu), uji verifikasi TOTP saat mengakses data pribadi spesifik, uji akses endpoint Bagian Keuangan memakai peran Petugas Booth (`TC-08` — harus `HTTP 403`), dan uji *self-approval* pada `FR-02`/`FR-04`.
- **I (Inspeksi):** Periksa konfigurasi `SecurityConfig` (OIDC + TOTP + RBAC) dan jalankan *secret scanner* pada seluruh repositori Git.

---

## 4. Isu Terbuka / Menunggu Finalisasi FR & Konfirmasi

- Penyelarasan final pembagian kewenangan antara peran **Bagian Keuangan BMTZ** dan **Supervisor** untuk persetujuan pencocokan manual & pembatalan pasangan mutasi (`FR-06`) serta penutupan selisih kas (`FR-07`).
