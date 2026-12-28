# TS-M3: Pengujian Pencatatan Log Aplikasi dan Endpoint Health Check

| Atribut | Keterangan |
|---|---|
| ID Skenario Uji | `TS-M3` |
| NFR Terkait | `NFR-M3` ([NFR-M3-logging-dan-health-check.md](../../../../01-requirements/non-functional/K03-kalkulator-zakat/NFR-KZKS-006-PEMELIHARAAN/NFR-M3-logging-dan-health-check.md)) |
| Kelompok | `NFR-KZKS-006 (Pemeliharaan dan Observabilitas)` |
| Metode Verifikasi | I, T (Inspeksi & Uji) |
| Alat Bantu | `curl`, inspeksi berkas log server |

## Langkah Pengujian
1. Akses endpoint `/health` saat kondisi normal dan saat basis data mati.
2. Periksa berkas log setelah melakukan registrasi dan perhitungan.

## Kriteria Lulus (Pass Criteria)
`/health` melaporkan status akurat; berkas log tidak mengandung kata sandi, token, atau data PII pengguna.
