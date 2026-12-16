# TS-U4: Pengujian Kepatuhan Pedoman Aksesibilitas WCAG 2.1 Level AA

| Atribut | Keterangan |
|---|---|
| ID Skenario Uji | `TS-U4` |
| NFR Terkait | `NFR-U4` ([NFR-U4-aksesibilitas-wcag-aa.md](../../../../01-requirements/non-functional/K03-kalkulator-zakat/NFR-KZKS-003-KEGUNAAN/NFR-U4-aksesibilitas-wcag-aa.md)) |
| Kelompok | `NFR-KZKS-003 (Kegunaan dan Aksesibilitas)` |
| Metode Verifikasi | I, T (Inspeksi & Uji) |
| Alat Bantu | `axe-core` / Lighthouse Accessibility, keyboard |

## Langkah Pengujian
1. Jalankan audit `axe-core` / Lighthouse Accessibility pada halaman utama dan formulir.
2. Uji navigasi seluruh kontrol hanya memakai tombol `Tab`, `Enter`, dan `Space`.

## Kriteria Lulus (Pass Criteria)
0 pelanggaran kritis/serius WCAG 2.1 Level AA; seluruh elemen dapat dioperasikan dengan papan ketik.
