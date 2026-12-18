# NFR-STSK-K08-001-03: Keamanan Unggah, Penyimpanan & Akses Bukti Setor

| Atribut | Keterangan |
|---|---|
| **ID NFR** | `NFR-STSK-K08-001-03` |
| **Kategori** | Keamanan, Privasi & Kepatuhan (`NFR-STSK-K08-001`) |
| **Prioritas** | Tinggi (Must) |
| **Status** | Draft v1.0 (Tercatat lengkap di `FR-05`) |
| **Sumber FR** | `FR-05` (`US-05.2`, `field-validation.md` Bagian A & D) |
| **Standar Acuan** | OWASP File Upload Security Cheat Sheet, OWASP Top 10 (A03 Injection) |
| **Metode Verifikasi** | **T** (Test/Uji), **I** (Inspeksi) |

---

## 1. Kebutuhan Tercatat di FR / SKPL

- **Validasi Ganda Tipe & Ukuran Berkas (`FR-05`):**
  - Format yang diizinkan hanya **PDF, JPG, JPEG, atau PNG** dengan ukuran maksimum **5 MB** (default rancangan) dan ukuran > 0 byte (menolak file kosong).
  - Sistem wajib memeriksa **ekstensi sekaligus MIME type** sebenarnya (*magic bytes*) di sisi server, bukan hanya percaya pada ekstensi atau nama file dari pengguna (`field-validation.md` Bagian A & D).
- **Penamaan & Penyimpanan Berkas Aman:** Nama penyimpanan berkas wajib dibuat secara acak atau berbasis ID yang terhubung ke `ID Setoran`, **bukan** menggunakan nama file asli pengguna sebagai *path* penyimpanan (`US-05.2`, `field-validation.md` Bagian D).
- **Kontrol Akses Berkas:** Pengguna hanya dapat melihat atau mengunduh bukti setor sesuai hak akses perannya (`US-05.2`, `field-validation.md` Bagian D).
- **Sanitasi Input Teks:** Field `Keterangan` (maks 500 karakter) dan `Referensi Setoran` wajib disanitasi dari karakter berbahaya (`field-validation.md` Bagian A).

---

## 2. Ukuran / Kriteria Terukur & Aturan Teknis

- **100% Penolakan Berkas Tidak Sah:** Percobaan unggah file > 5 MB, file 0 byte, file eksekusi/skrip (`.exe`, `.php`, `.js`, `.html`), atau file berbahaya yang diganti ekstensinya menjadi `.jpg`/`.pdf` (*spoofed MIME type*) wajib ditolak di server dengan `HTTP 400`/`422` dan pesan *"File harus PDF/JPG/PNG dan maksimal 5 MB."*
- **Penyimpanan Privat Tanpa URL Publik Permanen:** Berkas bukti setor disimpan di *private object storage* / direktori di luar *web root* publik (tidak dapat dieksekusi sebagai skrip) dan diakses melalui endpoint terotorisasi atau *pre-signed URL* berumur pendek *(usulan: ≤ 5 menit)*.
- **Anti-XSS & Anti-Path Traversal:** Nama file asli yang mengandung `../` atau skrip tidak pernah dipakai membentuk jalur penyimpanan; seluruh teks bebas di-*escape* aman saat dirender ke HTML/ekspor.

---

## 3. Metode Verifikasi

- **T (Test):** Uji unggah file PDF/JPG/PNG valid (≤ 5 MB), file 5,1 MB, file 0 byte, file `.php`/`.html` yang diubah namanya menjadi `bukti.png`, nama file mengandung `../../etc/passwd`, serta uji akses langsung URL bukti setor oleh pengguna tanpa autentikasi/hak akses (harus ditolak `401`/`403`).
- **I (Inspeksi):** Periksa kode handler unggah berkas untuk memverifikasi pengecekan *magic bytes*/MIME type, generator nama file berbasis UUID/ID, dan konfigurasi *private bucket*.

---

## 4. Isu Terbuka / Menunggu Finalisasi FR & Konfirmasi

- Konfirmasi apakah batas ukuran file default **5 MB** dan daftar format (`PDF/JPG/JPEG/PNG`) sudah final atau memerlukan penyesuaian kebijakan PIC BMTZ (`user-story.md` Asumsi Rancangan).
- Apakah diperlukan pemindaian antivirus/malware otomatis pada berkas unggahan di lingkungan produksi.
