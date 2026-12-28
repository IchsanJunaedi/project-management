# TS-A3: Pengujian Konsistensi Zona Waktu untuk Tanggal Berlaku dan Haul

| Atribut | Keterangan |
|---|---|
| ID Skenario Uji | `TS-A3` |
| NFR Terkait | `NFR-A3` ([NFR-A3-konsistensi-zona-waktu-haul.md](../../../../01-requirements/non-functional/K03-kalkulator-zakat/NFR-KZKS-004-AKURASI-DAN-INTEGRITAS/NFR-A3-konsistensi-zona-waktu-haul.md)) |
| Kelompok | `NFR-KZKS-004 (Akurasi dan Integritas Perhitungan)` |
| Metode Verifikasi | I, T (Inspeksi & Uji) |
| Alat Bantu | Unit/integration test batas tanggal |

## Langkah Pengujian
1. Uji batas haul hari ke-353, 354, dan 355.
2. Uji parameter dengan tanggal berlaku masa depan pada pergantian hari (23:59 - 00:01 WIB).

## Kriteria Lulus (Pass Criteria)
Status wajib zakat dan parameter aktif konsisten mengikuti standar zona waktu tunggal yang ditetapkan.
