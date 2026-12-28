# NFR-K09-S3: Anti-Enumerasi & Isolasi Autentikasi
- **Kategori:** Security
- **Referensi TS:** `FR-UMUM-01` (`TS-UMUM01-001`, `004-006`), `FR-K9-005` (`TC-K9-005-024`)
- **Kebutuhan:**
  - Pesan galat saat *username* tidak terdaftar, *password* salah, atau akun nonaktif wajib identik (*"Nama pengguna atau kata sandi salah."*).
  - Percobaan login gagal tidak boleh menerbitkan token JWT atau sesi aktif.
- **Kriteria Penerimaan:** 100% kesamaan pesan galat negatif; 0 token/sesi aktif tercipta saat gagal login.
