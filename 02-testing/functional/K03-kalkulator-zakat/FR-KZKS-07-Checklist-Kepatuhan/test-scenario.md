# Test Skenario FR-KZKS-07 — Checklist Kepatuhan dan Panduan Penyaluran

| Item | Keterangan |
|---|---|
| FR | FR-KZKS-07 |
| Dasar | `user-story.md` (acceptance criteria) dan `field-validation.md` di `01-requirements` |
| Jenis uji | P = positif, N = negatif, B = batas nilai |
| Status awal | Belum diuji |

## Prasyarat

- Aplikasi berjalan.
- Tersedia akun Muzaki; sebagian skenario dijalankan sebagai tamu.

## Skenario

| ID | Jenis | Skenario dan langkah | Data uji | Hasil yang diharapkan | Ref. | Hasil aktual | Status |
|---|---|---|---|---|---|---|---|
| TS-07-01 | P | Buka halaman Checklist. | — | Tampil tiga butir: hitung, bayar, salurkan lewat lembaga resmi; progres 0 dari 3 | AC-01, AC-03 |  | Belum |
| TS-07-02 | P | Centang butir satu per satu. | 3 butir | Progres 1, 2, lalu 3 dari 3 | AC-02, AC-03 |  | Belum |
| TS-07-03 | P | Centang ketiga butir. | 3/3 | Tampil keterangan checklist lengkap | Alur 5 |  | Belum |
| TS-07-04 | P | Hapus salah satu centang. | Dari 3/3 | Progres 2 dari 3, keterangan lengkap hilang | A2 |  | Belum |
| TS-07-05 | P | Baca panduan penyaluran. | — | Panduan tampil dan menyebut BAZNAS/LAZ | AC-04 |  | Belum |
| TS-07-06 | N | Centang butir bayar. | cek_bayar = true | Tidak ada transaksi atau halaman pembayaran | AC-05 |  | Belum |
| TS-07-07 | P | Login, centang 1 butir, keluar, lalu masuk lagi. | Akun Muzaki | Centang dan progres tetap tersimpan | A3 |  | Belum |
| TS-07-08 | P | Sebagai tamu, centang, muat ulang halaman, lalu buka sesi browser baru. | Tamu | Bertahan selama sesi, kosong di sesi baru | A1 |  | Belum |
| TS-07-09 | N | Putuskan jaringan lalu centang. | Jaringan diputus | Centang dikembalikan, "Status gagal disimpan. Coba lagi." | A4 |  | Belum |
| TS-07-10 | N | Buka checklist dengan ID perhitungan milik pengguna lain. | ID milik akun lain | "Perhitungan tidak ditemukan." | field-validation.md |  | Belum |
| TS-07-11 | P | Buka di desktop dan mobile. | 1366 px dan 375 px | Butir dan panduan terbaca tanpa terpotong | NFR-003 |  | Belum |

## Catatan dan Asumsi

- Penyimpanan progres dan keterkaitan checklist dengan satu perhitungan masih perlu dikonfirmasi tim.
- TS-07-07 bergantung pada FR-KZKS-08.

Kolom *Hasil aktual* dan *Status* (Lulus / Gagal / Belum) diisi saat pengujian. Data pada kolom *Data uji* adalah contoh fiktif.
