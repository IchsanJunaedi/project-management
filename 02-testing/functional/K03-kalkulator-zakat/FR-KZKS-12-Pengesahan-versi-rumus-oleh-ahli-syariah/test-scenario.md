# TS-KZKS-12: Pengujian Pengesahan Versi Rumus oleh Ahli Syariah

| Atribut | Keterangan |
|---|---|
| ID Skenario Uji | `TS-KZKS-12` |
| FR Terkait | `FR-KZKS-12` |
| Aktor | Ahli syariah, Admin |
| Use Case | `UC-11` |
| Business Requirement | `BR-02` |
| Metode Verifikasi | T, D (Uji & Demonstrasi) |
| Acuan | `SRS_calkulator_Zakat_dan_Ketaatan_Syariah_v1.0.md` (Bagian 3.2.2 &amp; 4) |

## Daftar Kasus Uji

| ID Kasus | Jenis | Prasyarat (Given) | Langkah Pengujian (When) | Hasil yang Diharapkan (Then) |
|---|---|---|---|---|
| `TC-12.1` | Positif (Pengesahan versi rumus Draf) | Terdapat versi rumus v1 berstatus `Draf`. | Login sebagai Ahli Syariah lalu sahkan versi rumus v1. | Status berubah menjadi `Disahkan`, nama pengesah dan tanggal tercatat, serta menjadi versi rumus aktif. |
| `TC-12.2` | Pergantian versi aktif tunggal | Versi v1 berstatus `Disahkan` (aktif), dan v2 berstatus `Draf`. | Ahli Syariah mengesahkan versi v2. | Versi v2 menjadi `Disahkan` (aktif) dan versi v1 otomatis menjadi tidak aktif. |
| `TC-12.3` | Belum ada versi Disahkan | Tidak ada versi rumus berstatus `Disahkan`. | Jalankan perhitungan dan lihat hasil. | Hasil diberi label `Rumus belum disahkan`. |
| `TC-12.4` | Negatif (Menolak versi tanpa catatan) | Versi rumus berstatus `Draf`. | Ahli Syariah menekan Tolak dengan kolom catatan kosong. | Sistem menolak aksi dan meminta pengisian catatan penolakan. |
