# TS-PPTD-K12-001-01 — Autentikasi OAuth2 (Google), RBAC, dan Pemisahan Tugas (SoD)

| Atribut | Nilai |
|---|---|
| ID Skenario | TS-PPTD-K12-001-01 |
| Kategori | NFR-PPTD-001 — Keamanan |
| Metode Verifikasi | T (Test) |
| Alat Bantu | Postman/cURL, Chrome DevTools (tab Application → Cookies), Spring Actuator (`/actuator/mappings`) |
| Referensi FR | [FR-PPTD-002](../../../functional/K12-portal-transparansi-publik/FR-PPTD-002-Pencatatan-Pemasukan/test-scenario.md), [FR-PPTD-003](../../../functional/K12-portal-transparansi-publik/FR-PPTD-003-Pencatatan-Pengeluaran/test-scenario.md), [FR-PPTD-004](../../../functional/K12-portal-transparansi-publik/FR-PPTD-004-Pengelolaan-Program/test-scenario.md), [FR-PPTD-005](../../../functional/K12-portal-transparansi-publik/FR-PPTD-005-Pencatatan-Penyaluran-Dana/test-scenario.md), [FR-PPTD-013](../../../functional/K12-portal-transparansi-publik/FR-PPTD-013-Pengaduan-Publik/test-scenario.md), [FR-PPTD-014](../../../functional/K12-portal-transparansi-publik/FR-PPTD-014-Jejak-Audit/test-scenario.md) |

## Prakondisi

1. Staging berjalan dengan `docker compose up -d` (1 JAR + PostgreSQL 17).
2. Tersedia akun Google uji (sintetis) untuk peran berikut: Publik (tanpa login), Staf Pencatat, Verifikator, Admin, dan satu akun Google yang tidak memiliki peran.
3. Dua akun pencatat dan verifikator yang berbeda tersedia untuk uji SoD.
4. Client ID dan client secret OAuth2 uji dimuat melalui variabel lingkungan, bukan dari repositori.
5. Matriks peran terhadap endpoint tersedia sebagai acuan (`Peran × Endpoint × Kode HTTP yang diharapkan`).

## Langkah Pengujian

1. Tanpa sesi, akses `GET /admin/pemasukan/baru`. Diharapkan HTTP 302 ke `/login`. Lalu akses `GET /api/v1/pemasukan` tanpa token. Diharapkan HTTP 401.
2. Login dengan akun Google yang tidak memiliki peran. Diharapkan login di Google berhasil, lalu aplikasi menampilkan halaman "Akses ditolak". Akses `POST /api/v1/pemasukan` diharapkan HTTP 403.
3. Login sebagai Staf Pencatat. Kirim `POST /api/v1/pemasukan` dengan data valid. Diharapkan HTTP 201 dan status `MENUNGGU_VERIFIKASI`.
4. Tetap sebagai Staf Pencatat. Kirim `POST /api/v1/pemasukan/{id}/verifikasi` untuk transaksi dari langkah 3. Diharapkan HTTP 403 karena pencatat tidak boleh memverifikasi transaksinya sendiri (SoD).
5. Login sebagai Verifikator. Verifikasi transaksi dari langkah 3. Diharapkan HTTP 200 dan status `TERVERIFIKASI`.
6. Sebagai Staf Pencatat, kirim `DELETE /api/v1/program/{id}`. Diharapkan HTTP 403.
7. Periksa cookie sesi di Chrome DevTools. Atribut `HttpOnly`, `Secure` (pada HTTPS), dan `SameSite` harus ada.
8. Logout, lalu gunakan kembali cookie sesi lama dari browser lain. Diharapkan HTTP 401.
9. Ubah peran akun Staf Pencatat di basis data. Logout dan login ulang. Peran baru harus berlaku.
10. Ulangi langkah 1 s.d. 6 untuk seluruh endpoint modul pemasukan, pengeluaran, program, penyaluran, pengaduan, dan jejak audit sesuai matriks peran.

## Kriteria Lulus (Pass/Fail)

- 100% endpoint uji mengembalikan kode HTTP sesuai matriks: 401 tanpa sesi, 403 untuk peran yang tidak berhak atau SoD, dan 2xx untuk peran yang berhak.
- Jumlah kebocoran akses (endpoint terproteksi yang mengembalikan 2xx untuk peran tidak berhak) = 0.
- Verifikasi oleh pencatat yang sama ditolak 100% (HTTP 403).
- Cookie sesi memuat `HttpOnly` dan `SameSite`, serta `Secure` pada HTTPS. Pemenuhan 100%.
- Sesi yang sudah logout tidak dapat dipakai ulang (HTTP 401 pada 100% percobaan).
- Akun Google di luar daftar yang diizinkan ditolak 100%.
