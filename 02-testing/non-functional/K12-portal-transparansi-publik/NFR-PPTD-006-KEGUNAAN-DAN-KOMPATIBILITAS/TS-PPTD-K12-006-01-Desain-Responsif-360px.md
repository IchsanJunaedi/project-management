# TS-PPTD-K12-006-01 — Desain Responsif minimal 360 px

| Atribut | Nilai |
|---|---|
| ID Skenario | TS-PPTD-K12-006-01 |
| Kategori | NFR-PPTD-006 — Kegunaan dan Kompatibilitas |
| Metode Verifikasi | T (Test) |
| Alat Bantu | Chrome DevTools (Device Toolbar, Lighthouse), konsol JavaScript |
| Referensi FR | [FR-PPTD-011](../../../functional/K12-portal-transparansi-publik/FR-PPTD-011-Riwayat-dan-Bukti-Transaksi/test-scenario.md), [FR-PPTD-012](../../../functional/K12-portal-transparansi-publik/FR-PPTD-012-Pencarian-dan-Filter-Laporan/test-scenario.md), [FR-PPTD-013](../../../functional/K12-portal-transparansi-publik/FR-PPTD-013-Pengaduan-Publik/test-scenario.md) |

## Prakondisi

1. Halaman yang diuji: beranda, daftar laporan, detail bukti, formulir pengaduan publik, dan formulir pemasukan (staf login).
2. Data uji tersedia dengan judul panjang dan tabel dengan banyak kolom.
3. Chrome versi stable terbaru.

## Langkah Pengujian

1. Buka setiap halaman pada viewport 360×740, 375×812, 414×896, 768×1024, dan 1280×800.
2. Di konsol, jalankan `document.documentElement.scrollWidth > document.documentElement.clientWidth`. Hasilnya harus `false`.
3. Pastikan tabel data dibungkus container dengan `overflow-x: auto`, sehingga hanya tabel yang dapat digulir secara horizontal.
4. Jalankan Lighthouse (mode mobile) dan periksa audit "Tap targets". Target sentuh harus ≥ 44 × 44 px.
5. Periksa ukuran font isi ≥ 16 px. Atur zoom browser ke 200% (WCAG 1.4.4) dan pastikan seluruh konten tetap dapat dibaca dan dioperasikan.
6. Jalankan Lighthouse kategori Accessibility di viewport 360 px.
7. Uji menu navigasi. Tombol menu harus membuka dan menutup navigasi.
8. Di formulir pengaduan, isi pesan dengan 1.000 karakter. Tata letak tidak boleh bergeser.

## Kriteria Lulus (Pass/Fail)

- Tidak ada horizontal scroll pada seluruh halaman uji di 360 px (100%).
- Fungsi utama (filter, pengaduan, melihat bukti) dapat diselesaikan di 360 px (100%).
- Target sentuh ≥ 44 px dengan 0 pelanggaran pada audit Lighthouse.
- Skor Lighthouse Accessibility ≥ 90 pada 360 px [USULAN].
- Zoom 200%: 0 elemen terpotong atau tidak dapat diakses.
- Ukuran font isi ≥ 16 px (100% teks isi).
