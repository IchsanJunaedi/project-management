# TS-PPTD-K12-001-03 — OWASP Top 10 dan Kebersihan Berkas `.env`

| Atribut | Nilai |
|---|---|
| ID Skenario | TS-PPTD-K12-001-03 |
| Kategori | NFR-PPTD-001 — Keamanan |
| Metode Verifikasi | T (Test), I (Inspeksi) |
| Alat Bantu | OWASP ZAP (baseline dan aktif), Git, `grep`, Postman/cURL, Chrome DevTools |
| Referensi FR | [FR-PPTD-002](../../../functional/K12-portal-transparansi-publik/FR-PPTD-002-Pencatatan-Pemasukan/test-scenario.md), [FR-PPTD-003](../../../functional/K12-portal-transparansi-publik/FR-PPTD-003-Pencatatan-Pengeluaran/test-scenario.md), [FR-PPTD-004](../../../functional/K12-portal-transparansi-publik/FR-PPTD-004-Pengelolaan-Program/test-scenario.md), [FR-PPTD-005](../../../functional/K12-portal-transparansi-publik/FR-PPTD-005-Pencatatan-Penyaluran-Dana/test-scenario.md), [FR-PPTD-013](../../../functional/K12-portal-transparansi-publik/FR-PPTD-013-Pengaduan-Publik/test-scenario.md) |

## Prakondisi

1. Repositori berada pada commit yang akan diuji. Branch uji bersih tanpa perubahan lokal.
2. Aplikasi berjalan di staging dengan token uji untuk peran Staf Pencatat.
3. Kontainer OWASP ZAP berada pada jaringan Docker yang sama dengan aplikasi.
4. Verifikasi ini dilakukan pada staging. Pemindaian aktif tidak boleh dijalankan pada produksi.

## Langkah Pengujian

1. Periksa berkas `.env` yang ter-track oleh Git: `git ls-files | grep -E "(^|/)\.env$"`. Output harus kosong.
2. Periksa riwayat Git: `git log --all --oneline -- .env`. Output harus kosong.
3. Periksa `.gitignore` memuat baris `.env`. Periksa `.env.example` tersedia dan tidak memuat nilai rahasia.
4. Cari secret literal di source dan konfigurasi: `grep -rEn "(password|secret|client[_-]?secret)\s*[:=]\s*['\"]?[A-Za-z0-9]{8,}" src/ docker-compose.yml`. Output harus kosong untuk nilai non-placeholder.
5. Jalankan OWASP ZAP baseline: `docker run --rm --network <jaringan> -v $(pwd):/zap/wrk zaproxy/zap-stable zap-baseline.py -t http://app:8080 -r zap-baseline.html`.
6. Jalankan ZAP pemindaian aktif terbatas pada endpoint API dengan token uji.
7. Periksa header keamanan respons: `curl -sI https://staging/`. Header yang harus ada: `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `X-Frame-Options` atau `frame-ancestors`, `Referrer-Policy`, dan `Strict-Transport-Security` pada HTTPS.
8. Uji injeksi SQL: kirim karakter `'` dan payload klasik `' OR '1'='1` ke parameter `q` pada `GET /api/v1/laporan`. Tidak boleh ada error SQL atau stack trace.
9. Uji XSS tersimpan: masukkan `<script>alert(1)</script>` pada kolom keterangan pemasukan. Tampilan publik harus menampilkannya sebagai teks yang di-escape.
10. Uji CSRF: kirim `POST` form tanpa token CSRF. Diharapkan HTTP 403.
11. Uji IDOR: sebagai pengguna A, akses `GET /api/v1/pengaduan/{id}` milik pengguna B. Diharapkan HTTP 403 atau 404.

## Kriteria Lulus (Pass/Fail)

- ZAP: jumlah temuan risiko High atau Critical = 0. Temuan Medium wajib diperbaiki atau memiliki persetujuan risiko tertulis.
- Berkas `.env` yang ter-track Git = 0, dan riwayat Git memuat `.env` = 0.
- Secret literal non-placeholder pada source = 0.
- Seluruh header pada langkah 7 hadir (100%).
- Injeksi SQL: 0 error SQL atau stack trace yang bocor.
- XSS: 0 script tereksekusi.
- CSRF: 100% permintaan tanpa token ditolak.
- IDOR: 100% akses lintas pemilik ditolak.
