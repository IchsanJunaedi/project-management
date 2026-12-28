# NFR-K09-S1: Hashing Kredensial & Masking Input Sensitif
- **Kategori:** Security & Privacy
- **Referensi TS:** `FR-UMUM-01` (`TS-UMUM01-003`, `011`), `FR-K9-005` (`TC-K9-005-001`, `005`, `024`)
- **Kebutuhan:**
  - Kata sandi pengguna wajib di-hash menggunakan algoritma kuat (`bcrypt` atau `Argon2`); dilarang menyimpan atau mengembalikan *plaintext* maupun hash pada respons API/UI daftar akun.
  - Kolom kata sandi pada antarmuka login wajib tersamar (`type="password"`).
- **Kriteria Penerimaan:** 100% kredensial tersimpan dalam bentuk hash; 0 kebocoran password/hash di payload UI maupun API.
