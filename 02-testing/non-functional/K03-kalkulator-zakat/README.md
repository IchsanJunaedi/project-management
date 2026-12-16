# Daftar Pengujian Non-Functional Requirements (NFR Testing)

Dokumen ini merupakan indeks skenario pengujian non-fungsional untuk proyek **Kalkulator Zakat dan Ketaatan Syariah**, memetakan setiap kelompok NFR pada [01-requirements/non-functional/](../../01-requirements/non-functional/README.md) dengan rasio **1-berbanding-1** (total **29 skenario uji**: 19 dari SRS v1.0 + 10 usulan penguatan).

## Metode Verifikasi (Bagian 4 SRS)

- **T (Test / Uji):** Pengujian otomatis atau manual terhadap perilaku dan metrik sistem.
- **I (Inspeksi):** Peninjauan kode, konfigurasi server, header HTTP/jaringan, atau laporan pipeline CI.
- **D (Demonstrasi):** Simulasi langsung bersama pengguna/stakeholder (UAT, prosedur pemulihan, atau instalasi).

## Struktur Folder Pengujian

| Folder | Kategori | Cakupan Skenario | NFR Terkait | Jumlah |
|---|---|---|---|---|
| [NFR-KZKS-001-KEAMANAN](./NFR-KZKS-001-KEAMANAN/test-scenario.md) | Keamanan & Privasi | `TS-S1` s.d. `TS-S9` | `NFR-S1` s.d. `NFR-S9` | 9 |
| [NFR-KZKS-002-PERFORMA](./NFR-KZKS-002-PERFORMA/test-scenario.md) | Performa & Kapasitas | `TS-P1` s.d. `TS-P4` | `NFR-P1` s.d. `NFR-P4` | 4 |
| [NFR-KZKS-003-KEGUNAAN](./NFR-KZKS-003-KEGUNAAN/test-scenario.md) | Kegunaan & Aksesibilitas | `TS-U1` s.d. `TS-U4` | `NFR-U1` s.d. `NFR-U4` | 4 |
| [NFR-KZKS-004-AKURASI-DAN-INTEGRITAS](./NFR-KZKS-004-AKURASI-DAN-INTEGRITAS/test-scenario.md) | Akurasi & Integritas | `TS-A1` s.d. `TS-A3` | `NFR-A1` s.d. `NFR-A3` | 3 |
| [NFR-KZKS-005-KEANDALAN-DAN-KETERSEDIAAN](./NFR-KZKS-005-KEANDALAN-DAN-KETERSEDIAAN/test-scenario.md) | Keandalan & Ketersediaan | `TS-R1` s.d. `TS-R3` | `NFR-R1` s.d. `NFR-R3` | 3 |
| [NFR-KZKS-006-PEMELIHARAAN](./NFR-KZKS-006-PEMELIHARAAN/test-scenario.md) | Pemeliharaan & Observabilitas | `TS-M1` s.d. `TS-M4` | `NFR-M1` s.d. `NFR-M4` | 4 |
| [NFR-KZKS-007-KOMPATIBILITAS-DAN-LOKALISASI](./NFR-KZKS-007-KOMPATIBILITAS-DAN-LOKALISASI/test-scenario.md) | Kompatibilitas & Lokalisasi | `TS-C1`, `TS-L1` | `NFR-C1`, `NFR-L1` | 2 |
