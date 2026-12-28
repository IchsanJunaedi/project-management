# TS-M4: Pengujian Cakupan Pengujian Otomatis Modul Perhitungan Syariah

| Atribut | Keterangan |
|---|---|
| ID Skenario Uji | `TS-M4` |
| NFR Terkait | `NFR-M4` ([NFR-M4-cakupan-uji-otomatis-rumus.md](../../../../01-requirements/non-functional/K03-kalkulator-zakat/NFR-KZKS-006-PEMELIHARAAN/NFR-M4-cakupan-uji-otomatis-rumus.md)) |
| Kelompok | `NFR-KZKS-006 (Pemeliharaan dan Observabilitas)` |
| Metode Verifikasi | I, T (Inspeksi & Uji) |
| Alat Bantu | Coverage runner pada pipeline CI |

## Langkah Pengujian
1. Jalankan perintah *test coverage* pada pipeline CI untuk modul layanan rumus zakat dan ketaatan syariah.
2. Periksa laporan cakupan.

## Kriteria Lulus (Pass Criteria)
Cakupan baris dan cabang pada modul rumus >= 95% dan seluruh kasus uji lulus.
