# NFR-STSK-K08-005-02: Alur 3 Langkah Mobile, Validasi Inline & Pesan Bahasa Indonesia

| Atribut | Keterangan |
|---|---|
| **ID NFR** | `NFR-STSK-K08-005-02` |
| **ID SRS Acuan** | `USA-01`, `USA-02` (Kebergunaan — Bab 3.3) (`SKPL-BMTZ-K08-2026-v1.1`) |
| **Kategori** | Kegunaan & Aksesibilitas (`NFR-STSK-K08-005`) |
| **Prioritas** | Tinggi (Must — tercatat eksplisit pada Bab 3.3 SRS) |
| **Status** | Draft v1.1 (Selaras `SKPL-BMTZ-K08-2026-v1.1` & `FR-05`/`FR-06`) |
| **Sumber FR** | `FR-02` s.d. `FR-08` (`USA-01`, `USA-02`, `field-validation.md` Bagian A) |
| **Standar Acuan** | WCAG 2.1 Level AA, Standar Lokalisasi Indonesia (`id-ID`, IDR, WIB) |
| **Metode Verifikasi** | **T** (Test/Uji), **I** (Inspeksi), **D** (Demonstrasi) |

---

## 1. Kebutuhan Tercatat di SRS & FR

- **Efisiensi Alur Mobile (`USA-01`):** Formulir pencatatan serah terima dan input rincian pecahan uang (`FR-02`, `FR-04`) wajib dapat diselesaikan oleh Petugas Booth atau Koordinator Booth dalam **maksimal 3 langkah layar** pada perangkat ponsel pintar dengan **lebar viewport ≥ 360 px** dan **tanpa gulir horizontal**.
- **Pesan Kesalahan Bahasa Indonesia yang Solutif (`USA-02`):** Seluruh pesan kesalahan validasi — baik di sisi browser maupun respons API server — wajib ditampilkan dalam **Bahasa Indonesia** yang menjelaskan **cara memperbaiki kesalahan**, dan **bukan** berupa *stack trace* teknis.
- **Pesan Validasi Field Setoran (`FR-05` `field-validation.md` Bagian A):** Contoh pesan baku seperti *"Pilih rekening tujuan yang aktif."*, *"Nominal harus berupa angka lebih dari Rp0."*, *"File harus PDF/JPG/PNG dan maksimal 5 MB."*, serta kewajiban alasan tertulis pada konfirmasi manual/pembatalan (`FR-06`) dan penyelesaian selisih (`FR-07`).

---

## 2. Ukuran / Kriteria Terukur & Aturan Teknis

- **Batas Langkah & Responsivitas (`USA-01`):**
  - Alur input serah terima & pecahan uang terselesaikan dalam **≤ 3 langkah layar** (misalnya: 1. Pilih sesi/tahap → 2. Isi rincian pecahan → 3. Tinjau ringkasan & konfirmasi).
  - **0 *horizontal overflow*** pada lebar layar **360 px s.d. 1440 px**.
- **100% Pesan Galat Bahasa Indonesia & Bebas *Stack Trace* (`USA-02`):** 0 respons galat browser maupun API menampilkan *stack trace* mentah; seluruh galat validasi menjelaskan field bermasalah dan langkah perbaikannya tanpa menghapus isian field lain yang valid.
- **Konsistensi Lokalisasi Indonesia:** Seluruh tampilan nominal menggunakan format Rupiah (`Rp 2.450.000` / `Rp0`) dan waktu menggunakan format **WIB** (ISO 8601 WIB di log/API).

---

## 3. Metode Verifikasi

- **T (Test):** Uji formulir serah terima pecahan pada viewport `360×800` untuk memverifikasi ≤ 3 langkah layar dan 0 gulir horizontal; uji seluruh skenario input invalid pada browser & API untuk memverifikasi pesan Bahasa Indonesia yang jelas dan 0 *stack trace*.
- **I (Inspeksi):** Periksa konsistensi format IDR/WIB dan kamus pesan validasi pada frontend serta *global error handler* backend.
- **D (Demonstrasi):** Demonstrasikan alur pencatatan serah terima di ponsel pintar bersama perwakilan Petugas & Koordinator Booth saat UAT.

---

## 4. Isu Terbuka / Menunggu Finalisasi FR & Konfirmasi

- Penambahan daftar pesan validasi rinci untuk form serah terima pecahan (`FR-02`/`FR-04`) dan form penyelesaian selisih (`FR-07`) setelah `field-validation.md` Modul 1 & 3 di-push.
