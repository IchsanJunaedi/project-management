# TS-PPTD-K12-005-01 — Clean Deploy dengan `docker compose up -d --build`

| Atribut | Nilai |
|---|---|
| ID Skenario | TS-PPTD-K12-005-01 |
| Kategori | NFR-PPTD-005 — Pemeliharaan dan Portabilitas |
| Metode Verifikasi | T (Test), D (Demonstrasi) |
| Alat Bantu | Docker Engine (≥ 24), Docker Compose v2, Git, cURL, `docker image ls`, `docker inspect` |
| Referensi FR | [FR-PPTD-002](../../../functional/K12-portal-transparansi-publik/FR-PPTD-002-Pencatatan-Pemasukan/test-scenario.md), [FR-PPTD-003](../../../functional/K12-portal-transparansi-publik/FR-PPTD-003-Pencatatan-Pengeluaran/test-scenario.md), [FR-PPTD-004](../../../functional/K12-portal-transparansi-publik/FR-PPTD-004-Pengelolaan-Program/test-scenario.md), [FR-PPTD-005](../../../functional/K12-portal-transparansi-publik/FR-PPTD-005-Pencatatan-Penyaluran-Dana/test-scenario.md), [FR-PPTD-011](../../../functional/K12-portal-transparansi-publik/FR-PPTD-011-Riwayat-dan-Bukti-Transaksi/test-scenario.md), [FR-PPTD-012](../../../functional/K12-portal-transparansi-publik/FR-PPTD-012-Pencarian-dan-Filter-Laporan/test-scenario.md), [FR-PPTD-013](../../../functional/K12-portal-transparansi-publik/FR-PPTD-013-Pengaduan-Publik/test-scenario.md), [FR-PPTD-014](../../../functional/K12-portal-transparansi-publik/FR-PPTD-014-Jejak-Audit/test-scenario.md) (seluruh modul terdampak pada lingkungan) |

## Prakondisi

1. Host uji memiliki Docker Engine ≥ 24 dan Docker Compose v2.
2. Repositori di-clone ke direktori baru yang belum pernah digunakan.
3. Tidak ada kontainer, volume, atau image lokal untuk proyek ini: `docker compose down -v --rmi local` telah dijalankan.
4. Berkas `.env` dibuat dari `.env.example` dengan nilai uji. Nilai rahasia tidak ditulis di repositori.

## Langkah Pengujian

1. `git clone <repo> && cd <repo> && cp .env.example .env`.
2. Jalankan `time docker compose up -d --build`. Perintah harus keluar dengan kode 0.
3. Pantau status tiap 5 detik dengan `docker compose ps --format json` hingga seluruh layanan `healthy`. Catat total waktu.
4. Jalankan `docker compose ps`. Layanan `app` dan `db` harus berstatus `running (healthy)`.
5. Jalankan `curl -f http://localhost:8080/actuator/health`. Respons harus `UP`.
6. Jalankan `curl -s -o /dev/null -w "%{http_code}" http://localhost:8080/`. Respons harus 200.
7. Jalankan `docker compose up -d --build` kedua kali. Tidak boleh ada error, dan data dari uji sebelumnya tetap ada.
8. Periksa ukuran image dengan `docker image ls`.
9. Periksa pengguna proses: `docker compose exec app id -u`. Nilai tidak boleh 0.
10. Periksa variabel lingkungan image dengan `docker image inspect`. Nilai rahasia tidak boleh tertanam di image.
11. Ulangi langkah 1 s.d. 6 sebanyak tiga kali dari kondisi nol.

## Kriteria Lulus (Pass/Fail)

- Build dari kondisi nol berhasil pada 3 dari 3 percobaan (100%).
- Seluruh layanan `healthy` dalam 300 detik sejak perintah dijalankan [USULAN].
- Health check `UP` pada percobaan pertama setelah layanan `healthy`.
- Eksekusi ulang tidak menghapus data (100%).
- Ukuran image ≤ 400 MB [USULAN].
- Proses aplikasi berjalan sebagai pengguna non-root (UID ≠ 0).
- Nilai rahasia pada `docker image inspect` dan layer = 0.
