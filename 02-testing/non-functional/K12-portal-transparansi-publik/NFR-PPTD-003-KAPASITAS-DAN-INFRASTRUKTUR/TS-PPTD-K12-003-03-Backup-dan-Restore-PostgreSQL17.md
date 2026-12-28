# TS-PPTD-K12-003-03 — Backup dan Restore PostgreSQL 17 (Validasi RPO/RTO)

| Atribut | Nilai |
|---|---|
| ID Skenario | TS-PPTD-K12-003-03 |
| Kategori | NFR-PPTD-003 — Kapasitas dan Infrastruktur (ketersediaan data) |
| Metode Verifikasi | T (Test), D (Demonstrasi), A (Analisis) |
| Alat Bantu | `pg_dump`, `pg_restore`, `psql`, `sha256sum`, Docker Compose, Spring Actuator |
| Referensi FR | [FR-PPTD-002](../../../functional/K12-portal-transparansi-publik/FR-PPTD-002-Pencatatan-Pemasukan/test-scenario.md), [FR-PPTD-003](../../../functional/K12-portal-transparansi-publik/FR-PPTD-003-Pencatatan-Pengeluaran/test-scenario.md), [FR-PPTD-004](../../../functional/K12-portal-transparansi-publik/FR-PPTD-004-Pengelolaan-Program/test-scenario.md), [FR-PPTD-005](../../../functional/K12-portal-transparansi-publik/FR-PPTD-005-Pencatatan-Penyaluran-Dana/test-scenario.md), [FR-PPTD-011](../../../functional/K12-portal-transparansi-publik/FR-PPTD-011-Riwayat-dan-Bukti-Transaksi/test-scenario.md), [FR-PPTD-013](../../../functional/K12-portal-transparansi-publik/FR-PPTD-013-Pengaduan-Publik/test-scenario.md), [FR-PPTD-014](../../../functional/K12-portal-transparansi-publik/FR-PPTD-014-Jejak-Audit/test-scenario.md) |

## Prakondisi

1. Staging berisi data sintetis: sekitar 50.000 transaksi, 1.000 tiket pengaduan, dan 100.000 baris `audit_log`.
2. Target usulan: **RPO ≤ 24 jam** (backup harian) dan **RTO ≤ 60 menit** [USULAN].
3. Versi server dikonfirmasi: `SHOW server_version;` menampilkan 17.x.
4. Basis data dan backup disimpan pada volume terpisah. Uji ini dilakukan hanya di staging.
5. Baseline dicatat: jumlah baris per tabel (`SELECT count(*)` untuk setiap tabel) dan checksum data terurut.

## Langkah Pengujian

1. Buat backup logis:
   `docker compose exec -T db pg_dump -Fc -U $DB_USER portal_pptd > backup_$(date +%Y%m%d%H%M).dump`
   Catat waktu T0 (waktu selesai backup).
2. Verifikasi berkas backup: `pg_restore -l backup.dump > /dev/null` harus keluar dengan kode 0. Hitung `sha256sum backup.dump`.
3. Simpan salinan backup di luar volume `pgdata`.
4. Simulasi bencana: `docker compose down -v`, sehingga volume data terhapus. Catat waktu T1 (waktu mulai simulasi).
5. Nyalakan kembali basis data: `docker compose up -d db`.
6. Restore: `docker compose exec -T db pg_restore --clean --if-exists --no-owner -U $DB_USER -d portal_pptd < backup.dump`. Catat waktu selesai.
7. Nyalakan aplikasi: `docker compose up -d app`. Flyway tidak boleh menjalankan ulang migrasi yang sudah tercatat.
8. Bandingkan jumlah baris per tabel dan checksum data dengan baseline.
9. Lakukan smoke test: login staf, buka riwayat publik (TS-PPTD-K12-001-02 dan FR-011), dan buka satu laporan.
10. Hitung RTO = (waktu health `UP` + smoke test lulus) − T1. Hitung RPO terukur = T1 − T0, yaitu data yang tercipta setelah backup dan hilang.

## Kriteria Lulus (Pass/Fail)

- `pg_restore` keluar dengan kode 0 tanpa error fatal.
- Jumlah baris per tabel identik dengan baseline (100%). Checksum data identik.
- RTO terukur ≤ 60 menit [USULAN].
- RPO terukur ≤ 24 jam [USULAN].
- Health check `UP` dalam 2 menit setelah restore selesai.
- Backup tidak tersimpan di dalam volume `pgdata` (0 kejadian).
- `SHOW server_version;` menampilkan 17.x pada sumber dan tujuan restore.
- Flyway tidak menjalankan migrasi ulang setelah restore (0 migrasi baru tercatat).
