# NFR-KZKS-001: Keamanan dan Privasi

## Informasi Umum

| Atribut | Keterangan |
|---|---|
| ID Kelompok | `NFR-KZKS-001` |
| Kategori | Keamanan (Security) & Privasi (Privacy) |
| Prioritas | Must |
| Business Requirement | `BR-02`, `BR-04` |
| FR Terkait | `FR-KZKS-03`, `FR-KZKS-05`, `FR-KZKS-08`, `FR-KZKS-09`, `FR-KZKS-11`, `FR-KZKS-12` |
| Standar Acuan | `STD-01` (UU No. 27 Tahun 2022 tentang PDP), `STD-04` (OWASP Top 10) |
| Batasan Desain | `DC-04` (Pembatasan akses diterapkan di satu tempat terpusat) |

---

## Daftar Kebutuhan (Dari SRS v1.0)

| ID SRS | Kategori | Kebutuhan | Ukuran / Kriteria Terukur | Metode Verifikasi | Status |
|---|---|---|---|---|---|
| `NFR-S1` | Keamanan | Kata sandi disimpan dengan hashing yang sesuai (`bcrypt` atau `argon2`) | Kata sandi minimal 8 karakter; masa berlaku sesi maksimal 8 jam | Inspeksi (`I`) | `USULAN` |
| `NFR-S2` | Keamanan | Data keuangan riwayat dienkripsi saat transit dan saat disimpan | TLS 1.2 atau lebih baru; enkripsi *at-rest* AES-256 | Inspeksi & Uji (`I, T`) | `DRAF` |
| `NFR-S3` | Privasi | Data pengguna tidak dibagikan ke pihak ketiga | Tidak ada pelacak atau analitik pihak ketiga tanpa persetujuan; diperiksa lewat inspeksi permintaan jaringan | Inspeksi (`I`) | `DRAF` |
| `NFR-S4` | Privasi | Kepatuhan UU Pelindungan Data Pribadi (UU No. 27/2022) | Persetujuan eksplisit saat registrasi; pengguna dapat menghapus riwayat dan akun; masa retensi menunggu ketentuan | Inspeksi & Demonstrasi (`I, D`) | `USULAN` |
| `NFR-S5` | Keamanan | Pembatasan akses menurut peran (RBAC) diperiksa di server | Permintaan tidak sah langsung ke API ditolak dengan HTTP `403 Forbidden` | Uji (`T`) | `USULAN` |
| `NFR-S6` | Keamanan | Tidak ada kredensial di kode maupun riwayat repository | Pemindai rahasia (*secret scanner*) pada pipeline CI/CD lulus tanpa temuan | Inspeksi (`I`) | `USULAN` |

---

## Kebutuhan Tambahan (Usulan Penguatan)

| ID Usulan | Kategori | Kebutuhan | Ukuran / Kriteria Terukur | Metode Verifikasi | Status |
|---|---|---|---|---|---|
| `NFR-S7` | Keamanan | Perlindungan *brute-force* dan pembatasan laju (*rate limiting*) | Maksimal 5 percobaan login gagal per akun/IP dalam 15 menit sebelum dikunci sementara atau diberi jeda; respons HTTP `429` pada batas API terlampaui | Uji (`T`) | `USULAN BARU` |
| `NFR-S8` | Keamanan | Keamanan sesi, cookie, dan proteksi CSRF | Cookie sesi wajib memiliki atribut `HttpOnly`, `Secure`, dan `SameSite=Lax/Strict`; token sesi diinvalidasi di server saat logout atau ganti kata sandi; proteksi CSRF aktif pada seluruh aksi ubah data | Inspeksi & Uji (`I, T`) | `USULAN BARU` |
| `NFR-S9` | Keamanan & Integritas | Log audit perubahan parameter bersifat *append-only* (`FR-KZKS-11`) | Tidak ada endpoint atau mekanisme UI untuk mengubah atau menghapus entri `Log audit`, termasuk oleh peran Admin | Inspeksi & Uji (`I, T`) | `USULAN BARU` |
