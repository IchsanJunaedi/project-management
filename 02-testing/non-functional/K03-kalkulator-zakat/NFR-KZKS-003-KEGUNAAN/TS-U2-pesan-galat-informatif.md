# TS-U2: Pengujian Pesan Galat Menjelaskan Cara Memperbaiki Masukan

| Atribut | Keterangan |
|---|---|
| ID Skenario Uji | `TS-U2` |
| NFR Terkait | `NFR-U2` ([NFR-U2-pesan-galat-informatif.md](../../../../01-requirements/non-functional/K03-kalkulator-zakat/NFR-KZKS-003-KEGUNAAN/NFR-U2-pesan-galat-informatif.md)) |
| Kelompok | `NFR-KZKS-003 (Kegunaan dan Aksesibilitas)` |
| Metode Verifikasi | T (Uji) |
| Alat Bantu | Browser / form validasi |

## Langkah Pengujian
1. Masukkan nilai kosong, huruf pada kolom nominal, dan angka negatif pada formulir kalkulator zakat.
2. Amati pesan galat yang ditampilkan.

## Kriteria Lulus (Pass Criteria)
Setiap pesan galat menyebutkan nama kolom terkait serta alasan atau format masukan yang benar.
