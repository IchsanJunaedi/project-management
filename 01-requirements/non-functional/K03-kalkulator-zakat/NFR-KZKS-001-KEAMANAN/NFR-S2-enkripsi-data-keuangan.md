# NFR-S2: Enkripsi Data Keuangan saat Transit dan Disimpan

| Atribut | Keterangan |
|---|---|
| ID Kebutuhan | `NFR-S2` |
| Kelompok | `NFR-KZKS-001` (Keamanan dan Privasi) |
| Kategori | Keamanan |
| Prioritas | Must |
| Status | `DRAF` |
| Business Requirement | `BR-02` |
| FR Terkait | `FR-KZKS-05, FR-KZKS-08` |
| Standar Acuan | STD-01 (UU PDP), STD-04 (OWASP Top 10) |
| Metode Verifikasi | I, T (Inspeksi & Uji) |

## Deskripsi Kebutuhan
Data keuangan pada riwayat perhitungan dienkripsi saat transit maupun saat disimpan (*at-rest*).

## Ukuran / Kriteria Terukur
Komunikasi wajib menggunakan TLS 1.2 atau lebih baru; enkripsi *at-rest* menggunakan AES-256.
