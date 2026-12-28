# TS-PPTD-K12-002-01 — Load dan Spike Test Halaman Publik dan Filter

| Atribut | Nilai |
|---|---|
| ID Skenario | TS-PPTD-K12-002-01 |
| Kategori | NFR-PPTD-002 — Performa |
| Metode Verifikasi | T (Test), A (Analisis) |
| Alat Bantu | k6 (atau JMeter), Docker Stats |
| Referensi FR | [FR-PPTD-011](../../../functional/K12-portal-transparansi-publik/FR-PPTD-011-Riwayat-dan-Bukti-Transaksi/test-scenario.md), [FR-PPTD-012](../../../functional/K12-portal-transparansi-publik/FR-PPTD-012-Pencarian-dan-Filter-Laporan/test-scenario.md) |

## Prakondisi

1. Staging berisi minimal 10.000 transaksi terverifikasi sintetis dan 50 program.
2. Generator beban (k6) dijalankan dari mesin terpisah, bukan dari kontainer aplikasi atau basis data.
3. Konfigurasi HikariCP mengikuti hasil TS-PPTD-K12-003-02.
4. Pemantauan `docker stats` direkam setiap 5 detik ke file CSV selama uji.
5. Konfigurasi cache dan kompresi sama dengan konfigurasi produksi.

## Langkah Pengujian

1. Buat skrip k6 `public_browse` yang mengakses `GET /`, `GET /transparansi/pemasukan`, `GET /transparansi/pengeluaran`, dan `GET /laporan`, dengan jeda acak 1 s s.d. 3 s di antara permintaan.
2. Beban 50 VU: naik linear dari 0 ke 50 VU selama 2 menit, lalu tahan 10 menit. Threshold: `http_req_duration p(95) < 1000 ms` dan `http_req_failed < 1%`.
3. Beban 100 VU: naik dari 0 ke 100 VU selama 2 menit, lalu tahan 10 menit. Threshold: `p(95) < 2000 ms` dan `http_req_failed < 2%`.
4. Skenario spike: 10 VU ke 300 VU dalam 10 detik, tahan 60 detik, lalu turun ke 10 VU. Ukur waktu sejak spike berakhir hingga `p(95)` kembali di bawah 1000 ms.
5. Skenario filter: `GET /api/v1/laporan?periode=<tahun>&program=<id>` dengan 100 kombinasi parameter acak. Threshold sama dengan langkah 2.
6. Selama setiap skenario, catat CPU dan RAM kontainer `app` dan `db` dengan `docker stats --no-stream`.
7. Ulangi skenario langkah 2 dan 3 sebanyak tiga kali. Ambil nilai median `p(95)`.
8. Periksa `RestartCount` kontainer dengan `docker inspect` setelah setiap skenario.

## Kriteria Lulus (Pass/Fail)

- Beban 50 VU: `p(95)` ≤ 1.000 ms dan tingkat error < 1% [USULAN].
- Beban 100 VU: `p(95)` ≤ 2.000 ms dan tingkat error < 2% [USULAN].
- Spike 300 VU: tingkat error selama spike ≤ 5% [USULAN].
- Setelah spike, `p(95)` kembali ≤ 1.000 ms dalam 60 detik [USULAN].
- Tidak ada respons 5xx setelah 60 detik pemulihan.
- `RestartCount` seluruh kontainer = 0 (tidak ada OOM kill).
- Hasil lulus pada tiga kali pengulangan berturut-turut.
