# TS-L1: Pengujian Lokalisasi Bahasa Indonesia dan Format Mata Uang IDR

| Atribut | Keterangan |
|---|---|
| ID Skenario Uji | `TS-L1` |
| NFR Terkait | `NFR-L1` ([NFR-L1-lokalisasi-bahasa-dan-idr.md](../../../../01-requirements/non-functional/K03-kalkulator-zakat/NFR-KZKS-007-KOMPATIBILITAS-DAN-LOKALISASI/NFR-L1-lokalisasi-bahasa-dan-idr.md)) |
| Kelompok | `NFR-KZKS-007 (Kompatibilitas dan Lokalisasi)` |
| Metode Verifikasi | I (Inspeksi) |
| Alat Bantu | Inspeksi seluruh halaman antarmuka |

## Langkah Pengujian
1. Inspeksi seluruh label UI, pesan galat, dan format nominal hasil perhitungan pada semua halaman.

## Kriteria Lulus (Pass Criteria)
Seluruh teks menggunakan Bahasa Indonesia yang konsisten; nominal memakai IDR dengan pemisah ribuan titik (`.`).
