# TS-P4: Pengujian Ketahanan terhadap Lonjakan Trafik Musiman (Ramadan)

| Atribut | Keterangan |
|---|---|
| ID Skenario Uji | `TS-P4` |
| NFR Terkait | `NFR-P4` ([NFR-P4-lonjakan-trafik-musiman.md](../../../../01-requirements/non-functional/K03-kalkulator-zakat/NFR-KZKS-002-PERFORMA/NFR-P4-lonjakan-trafik-musiman.md)) |
| Kelompok | `NFR-KZKS-002 (Performa dan Kapasitas)` |
| Metode Verifikasi | T (Uji) |
| Alat Bantu | `k6` / JMeter (spike test) |

## Langkah Pengujian
1. Jalankan *spike test* dengan 200 pengguna bersamaan selama 15 menit.
2. Pantau tingkat galat 5xx dan waktu pemulihan latensi setelah beban turun.

## Kriteria Lulus (Pass Criteria)
Tingkat galat HTTP 5xx <= 1% dan sistem pulih ke latensi normal setelah beban kembali turun.
