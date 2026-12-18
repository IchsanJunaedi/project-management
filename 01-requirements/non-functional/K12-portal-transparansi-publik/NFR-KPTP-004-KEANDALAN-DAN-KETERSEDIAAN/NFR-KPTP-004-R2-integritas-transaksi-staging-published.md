### File: NFR-KPTP-004-KEANDALAN-DAN-KETERSEDIAAN/NFR-KPTP-004-R2-integritas-transaksi-staging-published.md

# NFR-KPTP-004-R2 — Integritas Transaksi dan Pemisahan Draf–Terpublikasi

**Status:** WAJIB (NFR-S9, NFR-S10, FR-009 AC1).

## Deskripsi Spesifikasi
- Basis data menerapkan batasan integritas: kunci unik, kunci asing, dan tipe data (NFR-S9).
- Perubahan yang melibatkan beberapa tabel (misalnya persetujuan dan publikasi laporan, serta koreksi transaksi) dijalankan dalam **transaksi atomik**: seluruh langkah berhasil atau tidak satu pun tersimpan.
- Draf, laporan berstatus Diajukan, dan transaksi Menunggu Verifikasi **disimpan terpisah** dari data publik. Tampilan publik hanya membaca dari data laporan Dipublikasikan.
- Angka dashboard, laporan, dan riwayat transaksi berasal dari **satu sumber data terverifikasi** dan harus konsisten (NFR-S10).
- Laporan terpublikasi tidak diubah langsung; revisi dibuat sebagai versi baru dan versi lama diarsipkan (BR-07).

## Metrik / Kriteria Penerimaan
| Parameter | Target | Sumber |
|---|---|---|
| Draf atau laporan Diajukan yang tampil di publik | 0 | FR-009 AC1 |
| Selisih angka dashboard dan laporan periode sama | 0 | FR-010 AC2, NFR-S10 |
| Transaksi publikasi yang gagal sebagian | 0 | NFR-S9 |
| Waktu laporan tampil setelah publikasi | ≤ 1 menit | FR-009 AC2 |

## Referensi SRS/FR
NFR-S9, NFR-S10, BR-07, FR-008, FR-009, FR-010

## Skenario Pengujian
1. **Uji rekonsiliasi:** bandingkan total pemasukan, pengeluaran, dan saldo pada laporan dengan dashboard untuk periode yang sama.
2. **T (atomik):** gagalkan langkah kedua saat publikasi → laporan tetap berstatus Disetujui, tidak tampil publik.
3. **T:** publik membuka dashboard saat laporan masih Diajukan → laporan tidak tampil.
