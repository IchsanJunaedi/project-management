# TS-STSK-K08-001-03: Pengujian Keamanan Unggah, Penyimpanan & Akses Bukti Setor

| Atribut | Keterangan |
|---|---|
| **ID Skenario Uji** | `TS-STSK-K08-001-03` |
| **NFR Terkait** | `NFR-STSK-K08-001-03` ([NFR-STSK-K08-001-03-Keamanan-Unggah-dan-Akses-Bukti-Setor.md](../../../../01-requirements/non-functional/K08-serah-terima-dan-setoran-kas-booth/NFR-STSK-K08-001-KEAMANAN/NFR-STSK-K08-001-03-Keamanan-Unggah-dan-Akses-Bukti-Setor.md)) |
| **ID SRS / TC Acuan** | `FR-05` (`US-05.2`, `field-validation.md` Bagian A & D), `TC-05` |
| **Kategori** | `NFR-STSK-K08-001` (Keamanan, Privasi & Kepatuhan) |
| **Metode Verifikasi** | **T** (Test/Uji), **I** (Inspeksi) |
| **Alat Bantu** | Postman / cURL, file uji valid & berbahaya (*spoofed MIME*), inspeksi *storage* |

---

## Prakondisi
1. Pengguna login sebagai `BAGIAN_KEUANGAN` dengan formulir setoran `FR-05` siap diajukan.
2. Berkas uji disiapkan: `bukti-valid.pdf` (2 MB), `bukti-valid.png` (1 MB), `oversize.pdf` (5,5 MB), `kosong.jpg` (0 byte), `spoofed.png` (berisi skrip HTML/PHP), dan file bernama `../../evil.jpg`.

## Langkah Pengujian
1. Unggah `bukti-valid.pdf` dan `bukti-valid.png`; periksa nama file tersimpan di *storage* dan tautannya ke `ID Setoran`.
2. Unggah secara terpisah `oversize.pdf`, `kosong.jpg`, `spoofed.png`, dan file `.exe`/`.html` langsung ke endpoint API (melewati validasi browser).
3. Unggah file valid dengan nama mengandung `../../evil.jpg` dan isi kolom `Keterangan` dengan payload XSS `<script>alert(1)</script>`.
4. Salin URL bukti setor lalu coba akses tanpa login dan dengan akun yang tidak berwenang.

## Kriteria Lulus (*Pass Criteria*)
- Berkas valid tersimpan dengan nama acak/berbasis ID (bukan nama asli pengguna) dan terhubung ke `ID Setoran`.
- Berkas > 5 MB, 0 byte, tipe terlarang, dan *spoofed MIME type* 100% ditolak server (`HTTP 400`/`422`) dengan pesan *"File harus PDF/JPG/PNG dan maksimal 5 MB."*
- Tidak terjadi *path traversal* maupun eksekusi XSS pada tampilan detail/ekspor.
- Akses bukti setor tanpa autentikasi/hak akses ditolak (`HTTP 401`/`403`).
