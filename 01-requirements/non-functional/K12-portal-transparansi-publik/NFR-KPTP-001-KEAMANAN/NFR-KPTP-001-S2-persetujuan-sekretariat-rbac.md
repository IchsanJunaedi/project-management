### File: NFR-KPTP-001-KEAMANAN/NFR-KPTP-001-S2-persetujuan-sekretariat-rbac.md

# NFR-KPTP-001-S2 — Kontrol Akses Berbasis Peran dan Persetujuan Laporan

**Status:** USULAN (peran sesuai AS-01; satu tingkat persetujuan sesuai AS-06, keduanya perlu dikonfirmasi)

## Deskripsi Spesifikasi
- Lima peran internal: **Administrator Sistem, Staf Keuangan, Staf Program, Verifikator, Pihak Berwenang** (AS-01). Setiap akun memiliki satu peran.
- Alur laporan: **Staf Keuangan mengajukan → Verifikator meninjau → Pihak Berwenang menyetujui → Dipublikasikan** (FR-009, AS-06). Laporan tidak tampil publik sebelum persetujuan Pihak Berwenang (BR-02).
- **Pemisahan tugas:** pencatat dan verifikator suatu transaksi tidak boleh orang yang sama (AS-07, BR-06).
- Penolakan laporan atau transaksi wajib disertai alasan (FR-007, FR-009).
- Setiap akses fitur internal divalidasi di sisi server, tidak hanya disembunyikan di antarmuka.

## Metrik / Kriteria Penerimaan
| Parameter | Target | Sumber |
|---|---|---|
| Uji akses lintas peran: aksi di luar hak peran yang berhasil | 0 kasus | NFR-S3 |
| Laporan berstatus Diajukan yang tampil di publik | 0 | FR-009 AC1 |
| Verifikasi oleh pencatat transaksi yang sama | ditolak 100% | AS-07, BR-06 |
| Penolakan tanpa alasan yang diterima sistem | ditolak 100% | FR-007 |

## Referensi SRS/FR
NFR-S3, BR-02, BR-06, AS-01, AS-06, AS-07, FR-007, FR-009

## Skenario Pengujian
1. **T (lintas peran):** Staf Program mencoba menyetujui laporan → ditolak.
2. **T (pemisahan tugas):** Staf Keuangan yang mencatat transaksi mencoba memverifikasinya → ditolak.
3. **T (alur):** Laporan diajukan lalu diubah statusnya langsung ke Dipublikasikan tanpa persetujuan → ditolak.
