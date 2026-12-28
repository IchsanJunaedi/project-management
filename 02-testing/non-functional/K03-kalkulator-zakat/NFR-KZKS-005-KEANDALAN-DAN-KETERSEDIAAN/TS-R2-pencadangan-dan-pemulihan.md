# TS-R2: Pengujian Pencadangan (Backup) dan Pemulihan Data

| Atribut | Keterangan |
|---|---|
| ID Skenario Uji | `TS-R2` |
| NFR Terkait | `NFR-R2` ([NFR-R2-pencadangan-dan-pemulihan.md](../../../../01-requirements/non-functional/K03-kalkulator-zakat/NFR-KZKS-005-KEANDALAN-DAN-KETERSEDIAAN/NFR-R2-pencadangan-dan-pemulihan.md)) |
| Kelompok | `NFR-KZKS-005 (Keandalan dan Ketersediaan)` |
| Metode Verifikasi | D (Demonstrasi) |
| Alat Bantu | Prosedur backup & restore basis data |

## Langkah Pengujian
1. Simulasikan penghapusan data uji pada lingkungan staging.
2. Jalankan prosedur pemulihan dari cadangan harian terakhir dan ukur durasinya.

## Kriteria Lulus (Pass Criteria)
Pemulihan selesai dalam waktu <= 4 jam (RTO) dan data kembali sesuai titik cadangan <= 24 jam (RPO).
