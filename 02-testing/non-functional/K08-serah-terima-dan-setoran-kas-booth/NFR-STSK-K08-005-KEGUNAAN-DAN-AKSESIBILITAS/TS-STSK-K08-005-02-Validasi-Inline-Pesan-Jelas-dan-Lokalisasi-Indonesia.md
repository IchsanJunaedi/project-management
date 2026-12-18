# TS-STSK-K08-005-02: Pengujian Alur 3 Langkah Mobile (≥ 360px), Validasi & Bahasa Indonesia

| Atribut | Keterangan |
|---|---|
| **ID Skenario Uji** | `TS-STSK-K08-005-02` |
| **NFR Terkait** | `NFR-STSK-K08-005-02` ([NFR-STSK-K08-005-02-Validasi-Inline-Pesan-Jelas-dan-Lokalisasi-Indonesia.md](../../../../01-requirements/non-functional/K08-serah-terima-dan-setoran-kas-booth/NFR-STSK-K08-005-KEGUNAAN-DAN-AKSESIBILITAS/NFR-STSK-K08-005-02-Validasi-Inline-Pesan-Jelas-dan-Lokalisasi-Indonesia.md)) |
| **ID SRS / TC Acuan** | `USA-01`, `USA-02` (Bab 3.3 `SKPL-BMTZ-K08-2026-v1.1`) |
| **Kategori** | `NFR-STSK-K08-005` (Kegunaan & Aksesibilitas) |
| **Metode Verifikasi** | **T** (Test/Uji), **I** (Inspeksi), **D** (Demonstrasi) |
| **Alat Bantu** | Browser DevTools (Device Emulation `360×800`, `768×1024`, `1366×768`), Playwright, sesi UAT |

---

## Prakondisi
1. Aplikasi web responsif K08 dapat diakses melalui peramban ponsel pintar/desktop pada lingkungan uji.

## Langkah Pengujian
1. **Uji Alur Mobile (`USA-01`):** Buka formulir pencatatan serah terima & input pecahan uang (`FR-02`, `FR-04`) pada viewport **`360×800` px**; hitung jumlah langkah layar dari awal hingga selesai dan periksa apakah muncul *horizontal scrollbar*.
2. **Uji Pesan Validasi Browser & API (`USA-02`):** Kirim berbagai input tidak valid (nominal `0`/`-100`, tanggal masa depan, rekening kosong, keterangan > 500 karakter, file tidak valid, alasan kosong pada pembatalan/penyelesaian selisih) baik dari UI maupun langsung ke API.
3. **Uji Lokalisasi:** Periksa format nominal Rupiah (`Rp`) dan stempel waktu (`WIB`) pada seluruh halaman utama.

## Kriteria Lulus (*Pass Criteria*)
- Pencatatan serah terima & input pecahan uang terselesaikan dalam **≤ 3 langkah layar** pada viewport **≥ 360 px** dengan **0 gulir horizontal** (`scrollWidth <= clientWidth`).
- **100%** pesan galat browser dan respons API menggunakan Bahasa Indonesia yang menjelaskan cara perbaikan, tanpa *stack trace* teknis dan tanpa menghapus isian field valid lainnya.
- Seluruh nominal dan waktu tampil konsisten dalam format Rupiah (IDR) dan WIB.
