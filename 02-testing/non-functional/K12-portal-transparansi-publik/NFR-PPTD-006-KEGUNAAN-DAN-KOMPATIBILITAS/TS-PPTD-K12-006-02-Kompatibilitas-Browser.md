# TS-PPTD-K12-006-02 — Kompatibilitas Browser (Dua Versi Terbaru)

| Atribut | Nilai |
|---|---|
| ID Skenario | TS-PPTD-K12-006-02 |
| Kategori | NFR-PPTD-006 — Kegunaan dan Kompatibilitas |
| Metode Verifikasi | T (Test) |
| Alat Bantu | Chrome, Firefox, Edge, Safari (macOS dan iOS), Chrome DevTools, layanan cloud browser lab (opsional) |
| Referensi FR | [FR-PPTD-011](../../../functional/K12-portal-transparansi-publik/FR-PPTD-011-Riwayat-dan-Bukti-Transaksi/test-scenario.md), [FR-PPTD-012](../../../functional/K12-portal-transparansi-publik/FR-PPTD-012-Pencarian-dan-Filter-Laporan/test-scenario.md), [FR-PPTD-013](../../../functional/K12-portal-transparansi-publik/FR-PPTD-013-Pengaduan-Publik/test-scenario.md) |

## Prakondisi

1. Versi stable terbaru dan satu versi sebelumnya dicatat per browser pada tanggal uji.
2. Matriks uji berisi 10 kombinasi: Chrome (2 versi desktop), Firefox (2 versi desktop), Edge (2 versi desktop), Safari di macOS (2 versi), dan Safari di iOS (2 versi).
3. Akun Google uji dan data uji tersedia.

## Langkah Pengujian

1. Catat nomor versi setiap browser pada tanggal uji di tabel hasil.
2. Untuk setiap dari 10 kombinasi, jalankan enam alur berikut:
   - A1: buka beranda dan navigasi ke daftar laporan
   - A2: terapkan filter periode dan program
   - A3: unduh bukti PDF
   - A4: kirim pengaduan publik dan terima nomor tiket
   - A5: login staf melalui Google OAuth2
   - A6: periksa tampilan "Terakhir diperbarui"
3. Catat setiap error JavaScript tingkat `error` di konsol DevTools.
4. Unggah berkas bukti 5 MB pada alur staf di setiap browser.
5. Di setiap browser, cek tombol kembali dan maju pada alur pencarian. Parameter query string harus dipertahankan.
6. Di setiap browser, cek tampilan pada viewport 360 px secara singkat sesuai TS-PPTD-K12-006-01.

## Kriteria Lulus (Pass/Fail)

- 10 kombinasi × 6 alur = 60 kasus. Keberhasilan 60 dari 60 (100%).
- Tidak ada uncaught exception pada alur mana pun.
- Tidak ada elemen penting yang hilang pada browser mana pun (checklist visual terpenuhi di 10 kombinasi).
- Login Google OAuth2 berhasil di 10 kombinasi (100%).
- Unggah berkas 5 MB berhasil di seluruh browser (100%).
- Parameter query string dipertahankan saat navigasi kembali atau maju (100%).
