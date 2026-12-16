# TS-S6: Pengujian Bebas Kredensial pada Kode dan Riwayat Repository

| Atribut | Keterangan |
|---|---|
| ID Skenario Uji | `TS-S6` |
| NFR Terkait | `NFR-S6` ([NFR-S6-tanpa-kredensial-di-repo.md](../../../../01-requirements/non-functional/K03-kalkulator-zakat/NFR-KZKS-001-KEAMANAN/NFR-S6-tanpa-kredensial-di-repo.md)) |
| Kelompok | `NFR-KZKS-001` (Keamanan dan Privasi) |
| Metode Verifikasi | I (Inspeksi) |
| Alat Bantu | `gitleaks` / secret scanner pada pipeline CI/CD |

## Langkah Pengujian
1. Jalankan `gitleaks detect` terhadap seluruh berkas dan riwayat commit Git.
2. Periksa hasil laporan pemindaian.

## Kriteria Lulus (Pass Criteria)
0 temuan kredensial, kunci privat, atau token API pada kode maupun riwayat commit.
