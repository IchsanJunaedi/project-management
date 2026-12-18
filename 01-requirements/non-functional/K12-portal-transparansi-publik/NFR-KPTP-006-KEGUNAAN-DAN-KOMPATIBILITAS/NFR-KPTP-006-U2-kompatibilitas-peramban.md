### File: NFR-KPTP-006-KEGUNAAN-DAN-KOMPATIBILITAS/NFR-KPTP-006-U2-kompatibilitas-peramban.md

# NFR-KPTP-006-U2 — Kompatibilitas Peramban

**Status:** SRS (NFR-S7, IF-05): peramban modern versi terbaru. Usulan prompt: dua versi stabil terakhir. Perlu keputusan.

## Deskripsi Spesifikasi
- Sistem berjalan pada Google Chrome, Mozilla Firefox, Microsoft Edge, dan Apple Safari.
- Cakupan versi: versi stabil terbaru (SRS) atau dua versi stabil terakhir (usulan prompt). Keputusan menentukan jumlah uji lintas peramban.
- Catatan: penomoran NFR-U2 di SRS adalah **kebutuhan aksesibilitas dan pesan galat** (lihat README, tabel pemetaan ID). Dokumen ini memakai ID prompt dan tidak mengubah NFR-U2 SRS.

## Metrik / Kriteria Penerimaan
| Parameter | Target | Sumber |
|---|---|---|
| Peramban yang diuji | 4 (Chrome, Firefox, Edge, Safari) | NFR-S7 |
| Cakupan versi | versi terbaru (SRS) / dua versi terakhir (usulan) | Perlu keputusan |
| Fitur kritis yang lolos pada tiap peramban | 100% | NFR-S7 |

## Referensi SRS/FR
NFR-S7, IF-05, AS-03

## Skenario Pengujian
1. **D:** Jalankan skenario publik (dashboard, filter, riwayat, bukti) pada empat peramban di versi yang disepakati.
2. **D:** Jalankan skenario internal (input pemasukan, verifikasi) pada empat peramban.
