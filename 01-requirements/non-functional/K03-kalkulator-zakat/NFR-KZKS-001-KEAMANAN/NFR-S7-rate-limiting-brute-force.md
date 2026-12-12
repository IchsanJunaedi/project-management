# NFR-S7: Perlindungan Brute-Force dan Pembatasan Laju (Rate Limiting)

| Atribut | Keterangan |
|---|---|
| ID Kebutuhan | `NFR-S7` |
| Kelompok | `NFR-KZKS-001` (Keamanan dan Privasi) |
| Kategori | Keamanan |
| Prioritas | Must |
| Status | `USULAN BARU` |
| Business Requirement | `BR-02` |
| FR Terkait | `FR-KZKS-01, FR-KZKS-02, FR-KZKS-08` |
| Standar Acuan | STD-04 (OWASP Top 10) |
| Metode Verifikasi | T (Uji) |

## Deskripsi Kebutuhan
Melindungi endpoint login multi-peran dan API kalkulator dari serangan *brute-force* serta penyalahgunaan permintaan berlebih.

## Ukuran / Kriteria Terukur
Maksimal 5 percobaan login gagal per akun/IP dalam 15 menit sebelum diblokir sementara; API mengembalikan HTTP `429` bila batas laju terlampaui.
