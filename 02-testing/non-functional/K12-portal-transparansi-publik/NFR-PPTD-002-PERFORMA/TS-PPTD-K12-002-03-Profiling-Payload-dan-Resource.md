# TS-PPTD-K12-002-03 — Profiling Ukuran Payload dan Resource Kontainer

| Atribut | Nilai |
|---|---|
| ID Skenario | TS-PPTD-K12-002-03 |
| Kategori | NFR-PPTD-002 — Performa |
| Metode Verifikasi | T (Test), A (Analisis) |
| Alat Bantu | Chrome DevTools (tab Network dan Performance), `curl`, Docker Stats, Spring Actuator (`/actuator/metrics`) |
| Referensi FR | [FR-PPTD-002](../../../functional/K12-portal-transparansi-publik/FR-PPTD-002-Pencatatan-Pemasukan/test-scenario.md), [FR-PPTD-003](../../../functional/K12-portal-transparansi-publik/FR-PPTD-003-Pencatatan-Pengeluaran/test-scenario.md), [FR-PPTD-011](../../../functional/K12-portal-transparansi-publik/FR-PPTD-011-Riwayat-dan-Bukti-Transaksi/test-scenario.md) |

## Prakondisi

1. Sistem berjalan di staging dengan data uji dari TS-PPTD-K12-002-01.
2. Spring Actuator dapat diakses dari jaringan uji. Endpoint metrik tidak terbuka untuk publik (lihat TS-PPTD-K12-004-01).
3. Kompresi gzip aktif pada server.

## Langkah Pengujian

1. Ukur payload daftar pemasukan:
   `curl -s -o /dev/null -w "%{size_download}\n" "https://staging/api/v1/pemasukan?page=0&size=20"`
2. Kirim `GET /api/v1/pemasukan?page=0&size=101`. Diharapkan HTTP 400 karena ukuran halaman melebihi batas.
3. Buka halaman beranda di Chrome DevTools dengan cache kosong. Catat jumlah request, total transfer terkompresi, dan ukuran berkas JS dan CSS.
4. Periksa header `Content-Encoding: gzip` untuk respons di atas 1 KB.
5. Catat `process.cpu.usage` dan `jvm.memory.used` dari `/actuator/metrics` saat idle.
6. Selama beban 50 VU dari TS-PPTD-K12-002-01, catat `process.cpu.usage`, `jvm.memory.used`, dan `hikaricp.connections.active` setiap 15 detik.
7. Dari `/actuator/metrics/http.server.requests` dengan persentil histogram, identifikasi endpoint dengan `p(95)` di atas 500 ms.
8. Tinjau kode repositori. Setiap endpoint daftar harus memakai paginasi.

## Kriteria Lulus (Pass/Fail)

- Respons daftar pemasukan dengan `size=20` ≤ 100 KB [USULAN].
- Permintaan dengan `size` di atas batas ditolak dengan HTTP 400 (100%).
- Beranda: total transfer terkompresi ≤ 500 KB dan jumlah request ≤ 30 [USULAN].
- Respons di atas 1 KB memiliki `Content-Encoding: gzip` (100%).
- RAM JVM saat idle ≤ 512 MB, dan saat beban 50 VU ≤ 768 MB [USULAN].
- Rata-rata CPU proses saat beban 50 VU < 70% [USULAN].
- Endpoint daftar tanpa paginasi = 0 (inspeksi kode).
