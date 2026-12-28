# TS-PPTD-K12-003-02 — Konfigurasi dan Perilaku HikariCP Connection Pool

| Atribut | Nilai |
|---|---|
| ID Skenario | TS-PPTD-K12-003-02 |
| Kategori | NFR-PPTD-003 — Kapasitas dan Infrastruktur |
| Metode Verifikasi | T (Test), A (Analisis) |
| Alat Bantu | k6, Spring Actuator (`/actuator/metrics/hikaricp.*`, `/actuator/configprops`), `psql` (`pg_stat_activity`), `docker compose pause` |
| Referensi FR | [FR-PPTD-002](../../../functional/K12-portal-transparansi-publik/FR-PPTD-002-Pencatatan-Pemasukan/test-scenario.md), [FR-PPTD-003](../../../functional/K12-portal-transparansi-publik/FR-PPTD-003-Pencatatan-Pengeluaran/test-scenario.md), [FR-PPTD-004](../../../functional/K12-portal-transparansi-publik/FR-PPTD-004-Pengelolaan-Program/test-scenario.md), [FR-PPTD-005](../../../functional/K12-portal-transparansi-publik/FR-PPTD-005-Pencatatan-Penyaluran-Dana/test-scenario.md), [FR-PPTD-012](../../../functional/K12-portal-transparansi-publik/FR-PPTD-012-Pencarian-dan-Filter-Laporan/test-scenario.md) |

## Prakondisi

1. Konfigurasi HikariCP pada `application.yml` berisi nilai berikut:
   - `maximum-pool-size`: 10 (default) [USULAN]
   - `minimum-idle`: 2 [USULAN]
   - `connection-timeout`: 5000 ms [USULAN]
   - `max-lifetime`: 1800000 ms
2. `max_connections` PostgreSQL bernilai 100 (default). Total pool aplikasi tidak boleh melebihi 50% dari nilai tersebut.
3. Data uji dan generator beban k6 tersedia.

## Langkah Pengujian

1. Verifikasi konfigurasi dengan `GET /actuator/configprops` dan inspeksi `application.yml`.
2. Ambil metrik `hikaricp.connections.max`. Nilainya harus sama dengan `maximum-pool-size`.
3. Jalankan beban 100 VU selama 10 menit (dari TS-PPTD-K12-002-01). Catat `hikaricp.connections.active`, `hikaricp.connections.pending`, dan `hikaricp.connections.timeout` setiap 5 detik.
4. Selama beban, jalankan `SELECT count(*) FROM pg_stat_activity WHERE datname = 'portal_pptd';`. Hasilnya harus ≤ `maximum-pool-size` + 5.
5. Uji kelaparan koneksi: kirim 100 permintaan paralel ke laporan berukuran besar. Permintaan yang tidak mendapat koneksi harus gagal dalam batas `connection-timeout` + 2 detik dengan HTTP 503 atau 504, tidak menggantung.
6. Uji pemulihan: jalankan `docker compose pause db` selama 30 detik, lalu `docker compose unpause db`. Selama db tidak tersedia, respons harus 503. Setelah db kembali, layanan normal dalam 30 detik.
7. Uji kebocoran koneksi: kirim 1.000 permintaan berurutan ke endpoint yang membuka koneksi. Setelah selesai, `hikaricp.connections.active` harus kembali ke 0 dalam 60 detik.

## Kriteria Lulus (Pass/Fail)

- `hikaricp.connections.max` sama dengan `maximum-pool-size` (100%).
- Jumlah koneksi `portal_pptd` ≤ `maximum-pool-size` + 5 selama beban.
- Permintaan yang gagal karena pool penuh merespons dalam ≤ 7 detik.
- Layanan pulih normal dalam 30 detik setelah basis data kembali.
- Setelah 1.000 permintaan, `hikaricp.connections.active` = 0 dalam 60 detik (tidak ada kebocoran).
- Pengecualian `Connection is not available` yang tidak ditangani sebagai 503 = 0.
