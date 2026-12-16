# TS-S3: Pengujian Privasi Data Pengguna Tanpa Pelacak Pihak Ketiga

| Atribut | Keterangan |
|---|---|
| ID Skenario Uji | `TS-S3` |
| NFR Terkait | `NFR-S3` ([NFR-S3-privasi-tanpa-pelacak.md](../../../../01-requirements/non-functional/K03-kalkulator-zakat/NFR-KZKS-001-KEAMANAN/NFR-S3-privasi-tanpa-pelacak.md)) |
| Kelompok | `NFR-KZKS-001` (Keamanan dan Privasi) |
| Metode Verifikasi | I (Inspeksi) |
| Alat Bantu | Browser DevTools (tab Network) |

## Langkah Pengujian
1. Buka seluruh halaman aplikasi (kalkulator, hasil, registrasi, riwayat) dengan tab Network aktif.
2. Catat seluruh domain tujuan permintaan keluar.

## Kriteria Lulus (Pass Criteria)
Tidak ada permintaan jaringan ke domain analitik atau pelacak pihak ketiga tanpa persetujuan pengguna.
