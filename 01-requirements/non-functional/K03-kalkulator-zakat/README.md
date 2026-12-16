# Daftar Non-Functional Requirements (NFR) — Kalkulator Zakat dan Ketaatan Syariah

Dokumen ini merangkum dan merinci seluruh Non-Functional Requirements (NFR) untuk proyek **Kalkulator Zakat dan Ketaatan Syariah**, diturunkan dari [01-BRS.md](../../01-BRS.md) dan [SRS_calkulator_Zakat_dan_Ketaatan_Syariah_v1.0.md](../../SRS_calkulator_Zakat_dan_Ketaatan_Syariah_v1.0.md).

## Struktur Folder

| Folder | Kategori | Cakupan ID SRS | Tambahan Usulan |
|---|---|---|---|
| [NFR-KZKS-001-KEAMANAN](./NFR-KZKS-001-KEAMANAN/nfr.md) | Keamanan & Privasi | `NFR-S1` s.d. `NFR-S6` | `NFR-S7`, `NFR-S8`, `NFR-S9` |
| [NFR-KZKS-002-PERFORMA](./NFR-KZKS-002-PERFORMA/nfr.md) | Kinerja & Kapasitas | `NFR-P1`, `NFR-P2` | `NFR-P3`, `NFR-P4` |
| [NFR-KZKS-003-KEGUNAAN](./NFR-KZKS-003-KEGUNAAN/nfr.md) | Kegunaan & Aksesibilitas | `NFR-U1` s.d. `NFR-U4` | — |
| [NFR-KZKS-004-AKURASI-DAN-INTEGRITAS](./NFR-KZKS-004-AKURASI-DAN-INTEGRITAS/nfr.md) | Akurasi & Integritas Data | `NFR-A1` | `NFR-A2`, `NFR-A3` |
| [NFR-KZKS-005-KEANDALAN-DAN-KETERSEDIAAN](./NFR-KZKS-005-KEANDALAN-DAN-KETERSEDIAAN/nfr.md) | Keandalan & Ketersediaan | `NFR-R1`, `NFR-R2` | `NFR-R3` |
| [NFR-KZKS-006-PEMELIHARAAN](./NFR-KZKS-006-PEMELIHARAAN/nfr.md) | Pemeliharaan & Observabilitas | `NFR-M1`, `NFR-M2` | `NFR-M3`, `NFR-M4` |
| [NFR-KZKS-007-KOMPATIBILITAS-DAN-LOKALISASI](./NFR-KZKS-007-KOMPATIBILITAS-DAN-LOKALISASI/nfr.md) | Kompatibilitas & Lokalisasi | `NFR-C1`, `NFR-L1` | — |

## Ringkasan Penelusuran (Traceability)

| Kelompok | Prioritas (MoSCoW) | Business Requirement | Functional Requirement Terkait |
|---|---|---|---|
| `NFR-KZKS-001-KEAMANAN` | Must | `BR-02`, `BR-04` | `FR-KZKS-03`, `FR-KZKS-05`, `FR-KZKS-08`, `FR-KZKS-09`, `FR-KZKS-11`, `FR-KZKS-12` |
| `NFR-KZKS-002-PERFORMA` | Must / Should | `BR-01` | `FR-KZKS-01`, `FR-KZKS-02`, `FR-KZKS-05`, `FR-KZKS-11` |
| `NFR-KZKS-003-KEGUNAAN` | Must / Should | `BR-01`, `BR-03` | `FR-KZKS-01` s.d. `FR-KZKS-10` |
| `NFR-KZKS-004-AKURASI-DAN-INTEGRITAS` | Must | `BR-02`, `BR-03`, `BR-04` | `FR-KZKS-01`, `FR-KZKS-02`, `FR-KZKS-03`, `FR-KZKS-06`, `FR-KZKS-12` |
| `NFR-KZKS-005-KEANDALAN-DAN-KETERSEDIAAN` | Should | `BR-01`, `BR-02` | Seluruh layanan inti |
| `NFR-KZKS-006-PEMELIHARAAN` | Must / Should | `BR-04` | `FR-KZKS-03`, `FR-KZKS-09`, `FR-KZKS-12` |
| `NFR-KZKS-007-KOMPATIBILITAS-DAN-LOKALISASI` | Must / Should | `BR-01` | Seluruh antarmuka web |

## Hal yang Masih Menunggu Konfirmasi Stakeholder

1. **Kapasitas (`NFR-P2`):** Konfirmasi target 10.000 akun dan 100 pengguna bersamaan.
2. **Retensi Data (`NFR-S4`):** Penetapan masa simpan resmi riwayat perhitungan pengguna sesuai UU PDP.
3. **Standar Syariah (`STD-02`):** Verifikasi resmi rujukan UU No. 23 Tahun 2011, MUI, dan BAZNAS oleh Ahli Syariah.
