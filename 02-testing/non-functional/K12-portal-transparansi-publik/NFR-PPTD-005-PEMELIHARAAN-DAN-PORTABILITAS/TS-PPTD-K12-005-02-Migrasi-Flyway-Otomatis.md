# TS-PPTD-K12-005-02 — Migrasi Skema Flyway Otomatis

| Atribut | Nilai |
|---|---|
| ID Skenario | TS-PPTD-K12-005-02 |
| Kategori | NFR-PPTD-005 — Pemeliharaan dan Portabilitas |
| Metode Verifikasi | T (Test), I (Inspeksi) |
| Alat Bantu | `psql`, `docker compose logs`, Git, Docker Compose |
| Referensi FR | [FR-PPTD-002](../../../functional/K12-portal-transparansi-publik/FR-PPTD-002-Pencatatan-Pemasukan/test-scenario.md), [FR-PPTD-003](../../../functional/K12-portal-transparansi-publik/FR-PPTD-003-Pencatatan-Pengeluaran/test-scenario.md), [FR-PPTD-004](../../../functional/K12-portal-transparansi-publik/FR-PPTD-004-Pengelolaan-Program/test-scenario.md), [FR-PPTD-005](../../../functional/K12-portal-transparansi-publik/FR-PPTD-005-Pencatatan-Penyaluran-Dana/test-scenario.md), [FR-PPTD-011](../../../functional/K12-portal-transparansi-publik/FR-PPTD-011-Riwayat-dan-Bukti-Transaksi/test-scenario.md), [FR-PPTD-012](../../../functional/K12-portal-transparansi-publik/FR-PPTD-012-Pencarian-dan-Filter-Laporan/test-scenario.md), [FR-PPTD-013](../../../functional/K12-portal-transparansi-publik/FR-PPTD-013-Pengaduan-Publik/test-scenario.md), [FR-PPTD-014](../../../functional/K12-portal-transparansi-publik/FR-PPTD-014-Jejak-Audit/test-scenario.md) (seluruh modul terdampak pada skema) |

## Prakondisi

1. Basis data kosong. Volume `pgdata` baru.
2. Branch uji tersedia untuk menambahkan berkas migrasi uji: `V99__uji_kolom.sql` dan `V100__uji_gagal.sql`.
3. Tabel `flyway_schema_history` akan dibuat oleh Flyway pada saat pertama kali start.

## Langkah Pengujian

1. Jalankan `docker compose up -d` pada basis data kosong. Dari log, pastikan muncul pesan "Migrating schema" dan "Successfully applied N migrations".
2. Jalankan `SELECT version, success FROM flyway_schema_history ORDER BY installed_rank;`. Seluruh baris harus `success = t`.
3. Restart aplikasi tiga kali. Log harus memuat "Schema is up to date", tanpa migrasi ulang.
4. Tambahkan `V99__uji_kolom.sql` yang menambah satu kolom uji. Jalankan ulang aplikasi. Migrasi otomatis harus menerapkan tepat satu versi baru.
5. Ubah isi `V1__*.sql` yang sudah diterapkan. Jalankan aplikasi. Aplikasi harus gagal start dengan `FlywayValidateException` (checksum tidak cocok). Pastikan skema tidak berubah.
6. Kembalikan `V1`. Tambahkan `V100__uji_gagal.sql` berisi SQL yang salah. Jalankan aplikasi. Aplikasi harus berhenti, `flyway_schema_history` mencatat `success = f`, dan migrasi berikutnya tidak berjalan.
7. Di staging, lakukan migrasi `ALTER TABLE ... ADD COLUMN ... DEFAULT ...` pada tabel dengan 50.000 baris. Catat durasi.
8. Periksa penamaan berkas migrasi pada direktori `db/migration` dengan pola `V<nomor>__<deskripsi>.sql`.
9. Hapus `V99` dan `V100` dari branch uji setelah pengujian selesai.

## Kriteria Lulus (Pass/Fail)

- Migrasi pada basis data kosong: seluruh versi berstatus `success` (100%).
- Restart tanpa perubahan berkas: 0 migrasi ulang.
- Checksum tidak cocok: aplikasi menolak start (100%), dan skema tidak berubah.
- Migrasi gagal: aplikasi berhenti, tidak ada versi lanjutan yang dijalankan.
- Durasi migrasi pada tabel 50.000 baris ≤ 60 detik [USULAN].
- Penamaan berkas migrasi sesuai pola 100% (inspeksi).
