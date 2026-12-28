# TS-PPTD-K12-004-02 — Integritas Transaksi ACID

| Atribut | Nilai |
|---|---|
| ID Skenario | TS-PPTD-K12-004-02 |
| Kategori | NFR-PPTD-004 — Keandalan dan Ketersediaan (integritas data) |
| Metode Verifikasi | T (Test) |
| Alat Bantu | `psql`, k6 (konkurensi), Postman/cURL, `docker kill` |
| Referensi FR | [FR-PPTD-002](../../../functional/K12-portal-transparansi-publik/FR-PPTD-002-Pencatatan-Pemasukan/test-scenario.md), [FR-PPTD-003](../../../functional/K12-portal-transparansi-publik/FR-PPTD-003-Pencatatan-Pengeluaran/test-scenario.md), [FR-PPTD-005](../../../functional/K12-portal-transparansi-publik/FR-PPTD-005-Pencatatan-Penyaluran-Dana/test-scenario.md) |

## Prakondisi

1. Profil Spring `test` tersedia dan dapat dinyalakan. Profil ini melempar `RuntimeException` setelah insert penyaluran dan sebelum insert `audit_log`. Profil ini hanya aktif di staging.
2. Program uji memiliki saldo tersedia 1.000.000.
3. Constraint `CHECK (nominal > 0)` dan foreign key `program_id` ada pada skema.
4. Entitas saldo menggunakan locking pesimistis (`SELECT ... FOR UPDATE`) atau locking optimistis (`@Version`).

## Langkah Pengujian

1. **Atomicity.** Catat jumlah baris `penyaluran` dan saldo program. Kirim penyaluran dengan profil `test` aktif. Diharapkan error 500 dan tidak ada perubahan pada tabel mana pun.
2. **Consistency.** Jalankan langsung `INSERT INTO pemasukan (nominal, ...) VALUES (0, ...);` dan `INSERT INTO penyaluran (program_id, ...) VALUES (99999999, ...);`. Keduanya harus gagal.
3. **Isolation.** Kirim 20 permintaan penyaluran paralel dengan nominal 100.000 dari saldo 1.000.000 menggunakan k6. Diharapkan tepat 10 permintaan sukses, 10 permintaan ditolak karena saldo tidak cukup, dan saldo akhir = 0.
4. Selama langkah 3, pantau saldo dengan `SELECT saldo FROM program WHERE id = ...;` secara berulang. Saldo tidak boleh negatif pada titik mana pun.
5. **Durability.** Kirim satu penyaluran. Setelah menerima HTTP 201, hentikan proses aplikasi dengan `docker kill --signal=SIGKILL <app>`. Jalankan kembali aplikasi, lalu cek bahwa data penyaluran tetap ada.
6. Bandingkan total tersalur dengan jumlah penyaluran terverifikasi (sesuai FR-PPTD-005, skenario 005-05).

## Kriteria Lulus (Pass/Fail)

- Rollback pada langkah 1: 100% perubahan dibatalkan (0 baris parsial pada tabel mana pun).
- Insert tidak valid pada langkah 2: 100% ditolak oleh database.
- Konkurensi langkah 3: tepat 10 permintaan sukses, saldo akhir = 0.
- Saldo tidak pernah negatif (0 kejadian pada seluruh sampel langkah 4).
- Durability langkah 5: 100% data yang diakui klien (HTTP 201) tetap ada setelah restart.
- Total tersalur sama dengan jumlah penyaluran terverifikasi (100%).
