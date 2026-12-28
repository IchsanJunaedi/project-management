# TS-R3: Pengujian Penanganan Galat Terstruktur Tanpa Kebocoran Internal

| Atribut | Keterangan |
|---|---|
| ID Skenario Uji | `TS-R3` |
| NFR Terkait | `NFR-R3` ([NFR-R3-penanganan-galat-terstruktur.md](../../../../01-requirements/non-functional/K03-kalkulator-zakat/NFR-KZKS-005-KEANDALAN-DAN-KETERSEDIAAN/NFR-R3-penanganan-galat-terstruktur.md)) |
| Kelompok | `NFR-KZKS-005 (Keandalan dan Ketersediaan)` |
| Metode Verifikasi | T (Uji) |
| Alat Bantu | Fault injection basis data, browser & log server |

## Langkah Pengujian
1. Hentikan layanan basis data sementara pada lingkungan uji.
2. Akses kalkulator dan halaman riwayat dari peramban.

## Kriteria Lulus (Pass Criteria)
Antarmuka menampilkan pesan gangguan yang ramah pengguna tanpa *stack trace*; error tercatat rapi di log server.
