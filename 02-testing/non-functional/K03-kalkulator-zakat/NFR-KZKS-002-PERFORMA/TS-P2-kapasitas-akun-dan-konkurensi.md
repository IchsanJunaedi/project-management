# TS-P2: Pengujian Kapasitas Pengguna dan Data Sistem

| Atribut | Keterangan |
|---|---|
| ID Skenario Uji | `TS-P2` |
| NFR Terkait | `NFR-P2` ([NFR-P2-kapasitas-akun-dan-konkurensi.md](../../../../01-requirements/non-functional/K03-kalkulator-zakat/NFR-KZKS-002-PERFORMA/NFR-P2-kapasitas-akun-dan-konkurensi.md)) |
| Kelompok | `NFR-KZKS-002 (Performa dan Kapasitas)` |
| Metode Verifikasi | T (Uji) |
| Alat Bantu | `k6` / JMeter, seeder data sintetis |

## Langkah Pengujian
1. Isi basis data dengan 10.000 akun sintetis beserta riwayat perhitungan.
2. Jalankan uji beban 100 pengguna bersamaan selama 10 menit.

## Kriteria Lulus (Pass Criteria)
Sistem berjalan stabil tanpa kehabisan memori atau koneksi basis data; p95 tetap dalam batas target.
