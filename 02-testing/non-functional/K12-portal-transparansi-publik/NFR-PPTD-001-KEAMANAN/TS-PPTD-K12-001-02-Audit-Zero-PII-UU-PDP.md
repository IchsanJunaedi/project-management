# TS-PPTD-K12-001-02 — Audit Zero PII pada Data Publik (UU PDP)

| Atribut | Nilai |
|---|---|
| ID Skenario | TS-PPTD-K12-001-02 |
| Kategori | NFR-PPTD-001 — Keamanan (kepatuhan UU Pelindungan Data Pribadi) |
| Metode Verifikasi | T (Test), I (Inspeksi) |
| Alat Bantu | cURL, Chrome DevTools, `grep` (pemindaian pola), `docker compose logs` |
| Referensi FR | [FR-PPTD-011](../../../functional/K12-portal-transparansi-publik/FR-PPTD-011-Riwayat-dan-Bukti-Transaksi/test-scenario.md), [FR-PPTD-013](../../../functional/K12-portal-transparansi-publik/FR-PPTD-013-Pengaduan-Publik/test-scenario.md), [FR-PPTD-002](../../../functional/K12-portal-transparansi-publik/FR-PPTD-002-Pencatatan-Pemasukan/test-scenario.md) |

## Prakondisi

1. Basis data berisi data sintetis yang sengaja memuat pola PII: NIK 16 digit, nomor telepon, alamat email, dan nama penerima bantuan fiktif.
2. Terdapat minimal 3 bukti transaksi berformat PDF dan 3 berformat JPG yang sudah diverifikasi dan memuat nomor rekening.
3. Akses publik dilakukan tanpa sesi login.
4. Direktori `out/` tersedia untuk menyimpan hasil unduhan.

## Langkah Pengujian

1. Masukkan penyaluran dana dengan penerima yang memuat NIK, telepon, dan email uji melalui antarmuka staf.
2. Kumpulkan seluruh halaman publik tanpa login: beranda, daftar pemasukan, daftar pengeluaran, daftar penyaluran, riwayat transaksi, hasil pencarian, dan halaman laporan. Simpan dengan `curl -s URL > out/<nama>.html`.
3. Unduh seluruh bukti publik dengan `curl -s -o out/bukti-<n>.<ext> URL`.
4. Pindai hasil unduhan memakai pola berikut:
   - NIK: `grep -E "\b[0-9]{16}\b"`
   - Telepon: `grep -E "(\+62|\b0)8[0-9]{8,11}\b"`
   - Email: `grep -E "[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}"`
5. Periksa rekening pada bukti yang memuat nomor rekening. Hanya empat digit terakhir yang boleh terlihat [USULAN].
6. Ambil stdout kontainer aplikasi selama langkah 1 s.d. 3: `docker compose logs app --no-color > out/app.log`. Pindai `out/app.log` dengan pola langkah 4.
7. Picu kesalahan buatan (misalnya ID tidak ada) pada halaman publik. Pastikan pesan error tidak memuat data pribadi atau stack trace.
8. Ulangi langkah 3 dan 4 pada tiga unggahan bukti berbeda.

## Kriteria Lulus (Pass/Fail)

- Pola NIK, telepon, dan email yang ditemukan pada seluruh respons publik = 0.
- Nomor rekening pada bukti publik tampil dalam bentuk tersamarkan pada 100% sampel.
- Pola PII pada `out/app.log` = 0.
- Pesan error publik tidak memuat data pribadi atau stack trace (100% percobaan).
- Nama penerima pada data publik disamarkan sesuai kebijakan publikasi yang tertulis pada NFR-PPTD-001 [USULAN: default disamarkan].
- Pemindaian lulus pada 3 unggahan bukti berbeda.
