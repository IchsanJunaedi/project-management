# TS-A1: Pengujian Akurasi Hasil Perhitungan Sesuai Rumus Ahli Syariah

| Atribut | Keterangan |
|---|---|
| ID Skenario Uji | `TS-A1` |
| NFR Terkait | `NFR-A1` ([NFR-A1-akurasi-rumus-syariah.md](../../../../01-requirements/non-functional/K03-kalkulator-zakat/NFR-KZKS-004-AKURASI-DAN-INTEGRITAS/NFR-A1-akurasi-rumus-syariah.md)) |
| Kelompok | `NFR-KZKS-004 (Akurasi dan Integritas Perhitungan)` |
| Metode Verifikasi | T (Uji) |
| Alat Bantu | Unit test runner, lembar kasus uji acuan ahli syariah |

## Langkah Pengujian
1. Jalankan paket uji otomatis pada seluruh skenario acuan (di bawah nisab, tepat nisab, di atas nisab, dan nilai batas).
2. Bandingkan hasil sistem dengan lembar acuan ahli syariah.

## Kriteria Lulus (Pass Criteria)
100% kasus uji lulus dengan selisih nominal tepat Rp0 terhadap perhitungan acuan ahli.
