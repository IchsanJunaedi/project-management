# TS-PPTD-K12-004-03 — Pencegahan Kebocoran Draf ke Portal Publik

| Atribut | Nilai |
|---|---|
| ID Skenario | TS-PPTD-K12-004-03 |
| Kategori | NFR-PPTD-004 — Keandalan dan Ketersediaan (integritas publikasi) |
| Metode Verifikasi | T (Test) |
| Alat Bantu | cURL, Chrome DevTools, `psql`, `curl /sitemap.xml`, skrip enumerasi ID |
| Referensi FR | [FR-PPTD-002](../../../functional/K12-portal-transparansi-publik/FR-PPTD-002-Pencatatan-Pemasukan/test-scenario.md), [FR-PPTD-003](../../../functional/K12-portal-transparansi-publik/FR-PPTD-003-Pencatatan-Pengeluaran/test-scenario.md), [FR-PPTD-004](../../../functional/K12-portal-transparansi-publik/FR-PPTD-004-Pengelolaan-Program/test-scenario.md), [FR-PPTD-005](../../../functional/K12-portal-transparansi-publik/FR-PPTD-005-Pencatatan-Penyaluran-Dana/test-scenario.md), [FR-PPTD-011](../../../functional/K12-portal-transparansi-publik/FR-PPTD-011-Riwayat-dan-Bukti-Transaksi/test-scenario.md), [FR-PPTD-012](../../../functional/K12-portal-transparansi-publik/FR-PPTD-012-Pencarian-dan-Filter-Laporan/test-scenario.md), [FR-PPTD-013](../../../functional/K12-portal-transparansi-publik/FR-PPTD-013-Pengaduan-Publik/test-scenario.md) |

## Prakondisi

1. Basis data memuat entri dengan status `MENUNGGU_VERIFIKASI` untuk pemasukan, pengeluaran, dan penyaluran. Setidaknya satu entri juga berstatus `DITOLAK`.
2. Satu akun Staf Pencatat dan satu sesi publik tanpa login tersedia.
3. Cache publik memiliki TTL maksimal 60 detik [USULAN].

## Langkah Pengujian

1. Tanpa login, akses halaman daftar publik dan detail publik entri `MENUNGGU_VERIFIKASI`. Diharapkan entri tidak tampil dan detail memberi HTTP 404.
2. Tanpa login, kirim `GET /api/v1/transparansi/pemasukan?status=MENUNGGU_VERIFIKASI`, `?status=DRAF`, dan `?verified=false`. Parameter yang tidak valid harus diabaikan atau ditolak dengan HTTP 400. Tidak boleh ada entri draf dalam hasil.
3. Lakukan enumerasi ID 1 s.d. 5.000 pada `GET /transparansi/pemasukan/{id}` dan `GET /api/v1/transparansi/pemasukan/{id}`. Hitung jumlah respons 200 untuk entri non-terverifikasi.
4. Unduh `/sitemap.xml` (jika ada), `/robots.txt`, dan seluruh respons publik. Cari ID atau judul entri draf.
5. Verifikasi bahwa respons JSON publik tidak memuat field internal seperti `catatan_internal` atau `dibuat_oleh`.
6. Verifikasi entri `MENUNGGU_VERIFIKASI` menjadi `TERVERIFIKASI` oleh verifikator. Entri harus muncul di publik dalam 60 detik.
7. Tarik kembali entri terverifikasi menjadi tidak aktif. Entri harus hilang dari publik dalam 60 detik.
8. Login sebagai Staf Pencatat, lalu buka entri `MENUNGGU_VERIFIKASI`. Diharapkan tampil (kontrol positif).

## Kriteria Lulus (Pass/Fail)

- Entri non-terverifikasi pada respons publik (HTML, JSON, sitemap, robots) = 0 dari seluruh percobaan.
- Enumerasi 5.000 ID menghasilkan 0 respons 200 untuk entri non-terverifikasi.
- Parameter filter manipulatif tidak mengembalikan entri draf (0 kejadian).
- Entri yang diverifikasi tampil di publik dalam 60 detik. Entri yang ditarik hilang dalam 60 detik [USULAN].
- Field internal pada JSON publik = 0.
- Staf yang login dapat melihat draf (100%, sebagai kontrol positif).
