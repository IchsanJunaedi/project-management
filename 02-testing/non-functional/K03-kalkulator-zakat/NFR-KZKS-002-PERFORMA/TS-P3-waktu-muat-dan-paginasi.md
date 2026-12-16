# TS-P3: Pengujian Waktu Muat Halaman Awal dan Paginasi Daftar

| Atribut | Keterangan |
|---|---|
| ID Skenario Uji | `TS-P3` |
| NFR Terkait | `NFR-P3` ([NFR-P3-waktu-muat-dan-paginasi.md](../../../../01-requirements/non-functional/K03-kalkulator-zakat/NFR-KZKS-002-PERFORMA/NFR-P3-waktu-muat-dan-paginasi.md)) |
| Kelompok | `NFR-KZKS-002 (Performa dan Kapasitas)` |
| Metode Verifikasi | T (Uji) |
| Alat Bantu | Lighthouse (simulasi 4G), `curl` / `k6` |

## Langkah Pengujian
1. Ukur LCP halaman utama menggunakan Lighthouse dengan throttling 4G.
2. Uji endpoint riwayat (`FR-KZKS-05`) dan log audit (`FR-KZKS-11`) pada 1.000 baris data dengan paginasi 20 baris per halaman.

## Kriteria Lulus (Pass Criteria)
LCP <= 2,5 detik; respons paginasi API p95 <= 1,0 detik.
