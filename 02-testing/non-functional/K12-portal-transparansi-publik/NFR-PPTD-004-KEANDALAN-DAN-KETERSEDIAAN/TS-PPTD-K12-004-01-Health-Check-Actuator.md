# TS-PPTD-K12-004-01 — Health Check melalui Spring Actuator

| Atribut | Nilai |
|---|---|
| ID Skenario | TS-PPTD-K12-004-01 |
| Kategori | NFR-PPTD-004 — Keandalan dan Ketersediaan |
| Metode Verifikasi | T (Test) |
| Alat Bantu | cURL, Spring Actuator, Docker Compose (`healthcheck`), `docker compose stop` |
| Referensi FR | [FR-PPTD-011](../../../functional/K12-portal-transparansi-publik/FR-PPTD-011-Riwayat-dan-Bukti-Transaksi/test-scenario.md), [FR-PPTD-012](../../../functional/K12-portal-transparansi-publik/FR-PPTD-012-Pencarian-dan-Filter-Laporan/test-scenario.md) |

## Prakondisi

1. Konfigurasi `management.endpoint.health.show-details=never` untuk akses publik.
2. Probe liveness dan readiness diaktifkan (`management.endpoint.health.probes.enabled=true`).
3. Healthcheck pada `docker-compose.yml` untuk layanan `app` dan `db` sudah didefinisikan.
4. Staging berjalan normal.

## Langkah Pengujian

1. Jalankan `curl -i http://localhost:8080/actuator/health`. Diharapkan HTTP 200 dengan body `{"status":"UP"}` tanpa detail komponen.
2. Jalankan `curl -i .../actuator/health/liveness` dan `.../actuator/health/readiness`. Diharapkan HTTP 200 untuk keduanya.
3. Akses endpoint sensitif tanpa login: `/actuator/env`, `/actuator/beans`, `/actuator/heapdump`, dan `/actuator/configprops`. Diharapkan HTTP 401, 403, atau 404.
4. Hentikan basis data: `docker compose stop db`. Catat waktu hingga `/actuator/health` mengembalikan HTTP 503 dengan status `DOWN`.
5. Nyalakan kembali basis data: `docker compose start db`. Catat waktu hingga status `UP` kembali.
6. Periksa status healthcheck kontainer: `docker inspect --format='{{.State.Health.Status}}' <app>`. Catat waktu hingga status `healthy` sejak `docker compose up -d app`.
7. Pantau ketersediaan dengan permintaan `GET /` setiap 1 detik selama 60 menit tanpa gangguan buatan. Hitung persentase respons 200.
8. Ukur `p(95)` latensi `/actuator/health` dengan 20 permintaan berurutan.

## Kriteria Lulus (Pass/Fail)

- `/actuator/health` mengembalikan HTTP 200 dan `UP` pada kondisi normal (100%).
- Probe liveness dan readiness mengembalikan HTTP 200 (100%).
- Endpoint sensitif tidak dapat diakses publik (100% endpoint menolak akses).
- Status `DOWN` terdeteksi dalam 15 detik setelah basis data dihentikan [USULAN].
- Status `UP` kembali dalam 30 detik setelah basis data dinyalakan [USULAN].
- Kontainer mencapai `healthy` dalam 60 detik setelah start [USULAN].
- Ketersediaan selama 60 menit tanpa gangguan ≥ 99,9% [USULAN].
- `p(95)` latensi health check ≤ 200 ms [USULAN].
