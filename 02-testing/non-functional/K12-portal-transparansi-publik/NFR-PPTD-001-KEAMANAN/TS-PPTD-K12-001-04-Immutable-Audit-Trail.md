# TS-PPTD-K12-001-04 — Immutable Audit Trail

| Atribut | Nilai |
|---|---|
| ID Skenario | TS-PPTD-K12-001-04 |
| Kategori | NFR-PPTD-001 — Keamanan (integritas jejak audit) |
| Metode Verifikasi | T (Test), I (Inspeksi) |
| Alat Bantu | `psql`, Postman/cURL, `sha256sum`, Flyway (migrasi `audit_log`) |
| Referensi FR | [FR-PPTD-014](../../../functional/K12-portal-transparansi-publik/FR-PPTD-014-Jejak-Audit/test-scenario.md), [FR-PPTD-011](../../../functional/K12-portal-transparansi-publik/FR-PPTD-011-Riwayat-dan-Bukti-Transaksi/test-scenario.md), [FR-PPTD-002](../../../functional/K12-portal-transparansi-publik/FR-PPTD-002-Pencatatan-Pemasukan/test-scenario.md), [FR-PPTD-003](../../../functional/K12-portal-transparansi-publik/FR-PPTD-003-Pencatatan-Pengeluaran/test-scenario.md), [FR-PPTD-004](../../../functional/K12-portal-transparansi-publik/FR-PPTD-004-Pengelolaan-Program/test-scenario.md), [FR-PPTD-005](../../../functional/K12-portal-transparansi-publik/FR-PPTD-005-Pencatatan-Penyaluran-Dana/test-scenario.md) |

## Prakondisi

1. Tabel `audit_log` dibuat melalui migrasi Flyway dan memiliki trigger yang menolak `UPDATE`, `DELETE`, dan `TRUNCATE`.
2. Aplikasi terhubung ke basis data dengan peran `app_user`. Peran `db_owner` terpisah dan hanya digunakan untuk migrasi.
3. Data uji tersedia untuk lima objek: pemasukan, pengeluaran, program, penyaluran, dan laporan.

## Langkah Pengujian

1. Ubah nominal satu pemasukan dari 1.000.000 menjadi 1.250.000 melalui antarmuka staf. Lalu jalankan `SELECT * FROM audit_log WHERE entitas = 'pemasukan' ORDER BY id DESC LIMIT 1;`. Periksa kolom pelaku, waktu, nilai lama, dan nilai baru.
2. Lakukan tiga aksi (buat, ubah, dan verifikasi atau nonaktifkan) pada masing-masing dari lima objek. Total 15 aksi. Catat jumlah entri `audit_log` yang bertambah.
3. Hitung checksum baris `audit_log` dengan `SELECT md5(string_agg(t::text, '' ORDER BY id)) FROM audit_log t;` dan simpan hasilnya.
4. Dengan koneksi `app_user`, jalankan `UPDATE audit_log SET entitas = 'x' WHERE id = 1;`. Diharapkan error `permission denied` atau pelanggaran trigger.
5. Dengan koneksi `app_user`, jalankan `DELETE FROM audit_log WHERE id = 1;`. Diharapkan ditolak.
6. Dengan koneksi `app_user`, jalankan `TRUNCATE audit_log;`. Diharapkan ditolak.
7. Lewat API, kirim `PUT /api/v1/audit/1` dan `DELETE /api/v1/audit/1`. Diharapkan HTTP 404 atau 405, karena endpoint tidak tersedia.
8. Hitung ulang checksum dari langkah 3 dan bandingkan dengan hasil langkah 3.
9. Periksa definisi trigger dengan `\d audit_log` di `psql`. Trigger `BEFORE UPDATE OR DELETE` harus ada.

## Kriteria Lulus (Pass/Fail)

- Jumlah entri bertambah sama dengan jumlah aksi (15 dari 15 = 100%), dan setiap entri memuat pelaku, waktu, nilai lama, dan nilai baru.
- Perintah `UPDATE`, `DELETE`, dan `TRUNCATE` dari `app_user` ditolak (100%).
- Endpoint ubah atau hapus log tidak tersedia (100%).
- Checksum sebelum dan sesudah langkah 4 s.d. 7 identik.
- Selisih waktu entri dengan waktu server maksimal 1 detik.
- Trigger penolakan ada pada definisi tabel (I: 100%).
