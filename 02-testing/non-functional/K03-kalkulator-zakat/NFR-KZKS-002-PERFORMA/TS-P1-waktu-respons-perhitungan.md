# TS-P1: Pengujian Kecepatan Tampil Hasil Perhitungan Zakat

| Atribut | Keterangan |
|---|---|
| ID Skenario Uji | `TS-P1` |
| NFR Terkait | `NFR-P1` ([NFR-P1-waktu-respons-perhitungan.md](../../../../01-requirements/non-functional/K03-kalkulator-zakat/NFR-KZKS-002-PERFORMA/NFR-P1-waktu-respons-perhitungan.md)) |
| Kelompok | `NFR-KZKS-002 (Performa dan Kapasitas)` |
| Metode Verifikasi | T (Uji) |
| Alat Bantu | `k6` / JMeter |

## Langkah Pengujian
1. Jalankan skrip beban `k6` dengan 50 *virtual users* bersamaan mengirim perhitungan zakat penghasilan dan zakat maal selama 5 menit.
2. Catat metrik latensi p95 dan persentase galat.

## Kriteria Lulus (Pass Criteria)
Waktu respons persentil ke-95 (p95) <= 2,0 detik; tingkat galat 0%.
