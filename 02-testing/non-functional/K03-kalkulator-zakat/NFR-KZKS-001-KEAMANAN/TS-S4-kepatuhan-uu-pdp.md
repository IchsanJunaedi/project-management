# TS-S4: Pengujian Kepatuhan UU Pelindungan Data Pribadi (UU No. 27/2022)

| Atribut | Keterangan |
|---|---|
| ID Skenario Uji | `TS-S4` |
| NFR Terkait | `NFR-S4` ([NFR-S4-kepatuhan-uu-pdp.md](../../../../01-requirements/non-functional/K03-kalkulator-zakat/NFR-KZKS-001-KEAMANAN/NFR-S4-kepatuhan-uu-pdp.md)) |
| Kelompok | `NFR-KZKS-001` (Keamanan dan Privasi) |
| Metode Verifikasi | I, D (Inspeksi & Demonstrasi) |
| Alat Bantu | Browser, antarmuka pengguna & basis data |

## Langkah Pengujian
1. Uji registrasi tanpa mencentang persetujuan privasi.
2. Uji penghapusan satu entri riwayat perhitungan.
3. Uji penghapusan akun pengguna dan periksa data di basis data.

## Kriteria Lulus (Pass Criteria)
Registrasi ditolak tanpa persetujuan; riwayat dan data akun terhapus sesuai ketentuan retensi.
