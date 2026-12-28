# TS-A2: Pengujian Konsistensi Atomik Parameter dan Versi Rumus

| Atribut | Keterangan |
|---|---|
| ID Skenario Uji | `TS-A2` |
| NFR Terkait | `NFR-A2` ([NFR-A2-konsistensi-atomik-parameter.md](../../../../01-requirements/non-functional/K03-kalkulator-zakat/NFR-KZKS-004-AKURASI-DAN-INTEGRITAS/NFR-A2-konsistensi-atomik-parameter.md)) |
| Kelompok | `NFR-KZKS-004 (Akurasi dan Integritas Perhitungan)` |
| Metode Verifikasi | T (Uji) |
| Alat Bantu | Skrip uji konkurensi |

## Langkah Pengujian
1. Jalankan 20 permintaan perhitungan secara bersamaan sementara Admin mengubah harga emas/nisab melalui `FR-KZKS-03`.
2. Periksa salinan parameter dan versi rumus pada setiap hasil.

## Kriteria Lulus (Pass Criteria)
Setiap hasil perhitungan menyimpan pasangan parameter dan versi rumus yang konsisten (tidak tercampur).
