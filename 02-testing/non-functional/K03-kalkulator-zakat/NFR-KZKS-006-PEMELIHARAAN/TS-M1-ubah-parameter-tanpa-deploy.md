# TS-M1: Pengujian Perubahan Parameter Syariah Tanpa Ubah Kode atau Redeploy

| Atribut | Keterangan |
|---|---|
| ID Skenario Uji | `TS-M1` |
| NFR Terkait | `NFR-M1` ([NFR-M1-ubah-parameter-tanpa-deploy.md](../../../../01-requirements/non-functional/K03-kalkulator-zakat/NFR-KZKS-006-PEMELIHARAAN/NFR-M1-ubah-parameter-tanpa-deploy.md)) |
| Kelompok | `NFR-KZKS-006 (Pemeliharaan dan Observabilitas)` |
| Metode Verifikasi | T (Uji) |
| Alat Bantu | Panel Admin & antarmuka kalkulator |

## Langkah Pengujian
1. Ubah harga emas melalui panel Admin (`FR-KZKS-03`).
2. Langsung lakukan perhitungan baru tanpa me-restart atau men-deploy aplikasi.

## Kriteria Lulus (Pass Criteria)
Perhitungan baru langsung menggunakan nilai harga emas yang baru diperbarui.
