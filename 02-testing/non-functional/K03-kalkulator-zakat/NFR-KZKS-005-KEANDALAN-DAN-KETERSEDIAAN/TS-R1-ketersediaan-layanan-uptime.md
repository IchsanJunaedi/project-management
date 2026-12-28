# TS-R1: Pengujian Ketersediaan Layanan (Uptime Bulanan)

| Atribut | Keterangan |
|---|---|
| ID Skenario Uji | `TS-R1` |
| NFR Terkait | `NFR-R1` ([NFR-R1-ketersediaan-layanan-uptime.md](../../../../01-requirements/non-functional/K03-kalkulator-zakat/NFR-KZKS-005-KEANDALAN-DAN-KETERSEDIAAN/NFR-R1-ketersediaan-layanan-uptime.md)) |
| Kelompok | `NFR-KZKS-005 (Keandalan dan Ketersediaan)` |
| Metode Verifikasi | T (Uji / Pemantauan) |
| Alat Bantu | Uptime monitoring probe |

## Langkah Pengujian
1. Pantau endpoint utama aplikasi dengan *uptime probe* setiap 1 menit selama periode evaluasi/staging.
2. Hitung persentase ketersediaan.

## Kriteria Lulus (Pass Criteria)
Persentase ketersediaan layanan >= 99% sesuai batas SLA.
