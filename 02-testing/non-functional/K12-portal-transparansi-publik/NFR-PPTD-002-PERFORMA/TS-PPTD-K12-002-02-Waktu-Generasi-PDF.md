# TS-PPTD-K12-002-02 — Waktu Generasi PDF Laporan

| Atribut | Nilai |
|---|---|
| ID Skenario | TS-PPTD-K12-002-02 |
| Kategori | NFR-PPTD-002 — Performa |
| Metode Verifikasi | T (Test), A (Analisis) |
| Alat Bantu | cURL (`-w`), k6, Chrome DevTools, `pdfinfo` (Poppler) |
| Referensi FR | [FR-PPTD-011](../../../functional/K12-portal-transparansi-publik/FR-PPTD-011-Riwayat-dan-Bukti-Transaksi/test-scenario.md), [FR-PPTD-012](../../../functional/K12-portal-transparansi-publik/FR-PPTD-012-Pencarian-dan-Filter-Laporan/test-scenario.md) |

## Prakondisi

1. Tersedia tiga laporan uji dengan 50, 500, dan 5.000 baris transaksi terverifikasi.
2. Tersedia satu laporan uji dengan 20.000 baris untuk uji batas.
3. `pdfinfo` terpasang pada host uji.
4. Sistem berjalan dengan konfigurasi produksi dan tanpa beban lain.

## Langkah Pengujian

1. Unduh PDF laporan 50 baris sebanyak 10 kali:
   `curl -s -o /dev/null -w "%{http_code} %{time_total} %{size_download}\n" https://staging/laporan/<id>/pdf`
2. Ulangi langkah 1 untuk laporan 500 baris dan 5.000 baris.
3. Hitung `p(95)` waktu unduh untuk setiap ukuran.
4. Verifikasi berkas PDF dengan `pdfinfo laporan.pdf`. Perintah harus keluar dengan kode 0 dan mencatat jumlah halaman.
5. Jalankan 5 unduhan paralel selama 5 menit dengan k6 (`vus: 5`). Catat tingkat error dan RAM kontainer `app`.
6. Unduh laporan tanpa data pada rentang tanggal kosong. PDF harus tetap terbentuk dan memuat keterangan "Tidak ada transaksi".
7. Unduh laporan 20.000 baris. Respons awal harus diterima dalam 2 detik, baik berupa PDF langsung maupun status "sedang diproses". Koneksi tidak boleh timeout.

## Kriteria Lulus (Pass/Fail)

- Laporan 50 baris: `p(95)` ≤ 3 detik [USULAN].
- Laporan 500 baris: `p(95)` ≤ 8 detik [USULAN].
- Laporan 5.000 baris: `p(95)` ≤ 20 detik, atau respons awal ≤ 2 detik jika diproses asinkron [USULAN].
- Kode HTTP 200 pada 100% unduhan.
- Ukuran PDF laporan 5.000 baris ≤ 10 MB [USULAN].
- `pdfinfo` keluar dengan kode 0 pada 100% berkas.
- Unduhan paralel 5 VU: tidak ada 5xx dan kenaikan RAM kontainer ≤ 300 MB dibanding baseline [USULAN].
- Laporan kosong menghasilkan PDF valid dengan keterangan kosong (100%).
