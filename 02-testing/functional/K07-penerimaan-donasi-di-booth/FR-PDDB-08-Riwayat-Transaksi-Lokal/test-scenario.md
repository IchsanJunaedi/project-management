# Test Scenario — FR-PDDB-08 [USULAN] Riwayat Transaksi Lokal dan Cetak Ulang Tanda Terima

| Informasi | Keterangan |
|---|---|
| Requirement | FR-PDDB-08 [USULAN] |
| Modul | M2 / M5 |
| Prioritas | Should |
| Metode | T (Test), I (Inspection) |
| Referensi | `01-requirements/functional/K07-penerimaan-donasi-di-booth/FR-PDDB-08-Riwayat-Transaksi-Lokal/` |

## 1. Prasyarat Umum

1. Aplikasi booth (PWA) terpasang di perangkat uji dan petugas sudah login.
2. Data uji: transaksi dengan metode `CASH`, `QRIS`, `CARD_EDC`, berbagai `status_sinkron` (`PENDING`, `SYNCED`, `FAILED`, `CONFLICT`), minimal satu transaksi `tampil_anonim = true`, dan satu transaksi dari sesi `CLOSED`.
3. Printer termal dapat disambungkan dan dilepas untuk pengujian.

## 2. Skenario Pengujian

| ID | Skenario | Prakondisi | Langkah | Hasil yang diharapkan | Acceptance Criteria |
|---|---|---|---|---|---|
| TC-RWT-01 | Lihat riwayat lalu cetak ulang | Ada beberapa transaksi di IndexedDB | 1. Buka "Riwayat Transaksi Lokal". 2. Pilih satu transaksi. 3. Tekan "Cetak Ulang / Lihat Tanda Terima". | Daftar memuat `nomor_rujukan`, donatur, nominal, `metode_pembayaran`, label status. Tanda terima memakai `nomor_rujukan`, `waktu_catat`, nominal asli. Tidak ada nomor baru. | AC-08-01, AC-08-03 |
| TS-008-02 | Donatur anonim | Transaksi dengan `tampil_anonim = true` | 1. Buka riwayat. 2. Cetak ulang transaksi tersebut. | Nama tampil "Hamba Allah" di daftar dan tanda terima. | AC-08-01 |
| TS-008-03 | Filter `PENDING` | Transaksi dengan beberapa status | 1. Pilih filter status "Menunggu koneksi". | Hanya transaksi `PENDING` yang tampil. | AC-08-02 |
| TS-008-04 | Filter kembali ke `SEMUA` | Filter lain sedang aktif | 1. Pilih filter "Semua". | Semua transaksi tampil kembali. | AC-08-02 |
| TS-008-05 | Filter tanpa hasil | Tidak ada transaksi `REJECTED` | 1. Pilih filter "Ditolak". | Pesan "Tidak ada transaksi dengan status ini." tampil. | AC-08-02 |
| TS-008-06 | Riwayat kosong | Belum ada transaksi di perangkat | 1. Buka "Riwayat Transaksi Lokal". | Pesan "Belum ada transaksi tercatat." tampil. | AC-08-04 |
| TS-008-07 | Cetak ulang saat printer tidak terhubung | Printer dilepas | 1. Pilih transaksi. 2. Tekan cetak ulang. | Tanda terima tetap tampil di layar disertai peringatan printer. Data transaksi tidak berubah. | AC-08-04 |
| TS-008-08 | Cetak ulang berulang | Satu transaksi dipilih | 1. Cetak ulang 3 kali berturut-turut. | `nomor_rujukan` tetap sama. `status_sinkron` dan antrean sinkronisasi tidak berubah. | AC-08-03 |
| TS-008-09 | Riwayat hanya baca | Riwayat terbuka | 1. Periksa semua aksi di layar riwayat dan tanda terima. | Tidak ada aksi ubah atau hapus transaksi. | Aturan 1 (read-only) |
| TS-008-10 | Transaksi sesi `CLOSED` | Ada transaksi dari sesi `CLOSED` di perangkat | 1. Buka riwayat. 2. Cetak ulang transaksi tersebut. | Transaksi tetap tampil dan dapat dicetak ulang. | AC-08-01, AC-08-03 |

## 3. Kriteria Lulus

Seluruh skenario menghasilkan perilaku seperti kolom "Hasil yang diharapkan", dan tidak ada skenario yang mengubah data transaksi atau menerbitkan `nomor_rujukan` baru.
