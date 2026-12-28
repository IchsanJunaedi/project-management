# Non-Functional Requirements (NFR) — K09-pendataan-penerima-manfaat

**Proyek:** BMT Connect — Subsistem Pendataan Penerima Manfaat (Baitulmal Tazkia / BMTZ)  
**Kelompok:** K09 (Project Manager: Prameswari Kirana Jingga)  
**Acuan Test Scenario:** `FR-UMUM-01`, `FR-UMUM-02`, `FR-PM-01`, `FR-PM-02`, `FR-PM-03`, `FR-K9-004`, `FR-K9-005`  
**Status:** Draft v1.0 (28 Desember 2026)

## Struktur Folder NFR

| Kode Folder | Kategori | Cakupan File Utama | Sumber TS K09 |
| :--- | :--- | :--- | :--- |
| `NFR-K09-001-KEAMANAN-DAN-PRIVASI` | Keamanan & Privasi | `TS-S1` s.d. `TS-S7` | `FR-UMUM-01`, `FR-UMUM-02`, `FR-PM-03`, `FR-K9-004`, `FR-K9-005` |
| `NFR-K09-002-PERFORMA-DAN-KAPASITAS` | Performa & Kapasitas | `TS-P1` s.d. `TS-P3` | `FR-PM-03`, `FR-K9-004` |
| `NFR-K09-003-KEGUNAAN-DAN-AKSESIBILITAS` | Kegunaan & Aksesibilitas | `TS-U1` s.d. `TS-U3` | `FR-UMUM-01`, `FR-UMUM-02`, `FR-PM-01`, `FR-PM-02`, `FR-K9-004` |
| `NFR-K09-004-AKURASI-DAN-INTEGRITAS` | Akurasi & Integritas Data | `TS-A1` s.d. `TS-A4` | `FR-UMUM-02`, `FR-PM-01`, `FR-PM-02`, `FR-PM-03`, `FR-K9-004`, `FR-K9-005` |
| `NFR-K09-005-KEANDALAN-DAN-KETERSEDIAAN` | Keandalan & Ketersediaan | `TS-R1` s.d. `TS-R3` | `FR-UMUM-02`, `FR-PM-01`, `FR-PM-02`, `FR-PM-03`, `FR-K9-004`, `FR-K9-005` |
| `NFR-K09-006-PEMELIHARAAN-DAN-AUDIT` | Pemeliharaan & Audit | `TS-M1` s.d. `TS-M2` | Seluruh TS K09 |

## Open Items / Celah Spesifikasi dari TS K09
1. **Batas panjang minimum kata sandi** (`FR-UMUM-01`) dan **alasan melanjutkan duplikat** (`FR-PM-02`) belum ditetapkan.
2. **Batas maksimum jumlah anggota keluarga** (`FR-PM-01`) dan **batas baris tabel Pengajuan Terbaru** (`FR-UMUM-02`) belum ditetapkan.
3. **Perilaku eksak saat DB gagal pada pemindaian duplikat** (`TS-PM02-010`) masih menunggu konfirmasi *Isu Terbuka*.
4. **Inkonsistensi penamaan ID kasus uji** antar dokumen (`TS-UMUM01-*`, `TS-UMUM02-*`, `TS-PM01-*`, `TS-PM02-*`, `TS-PM03-*`, `TC-K9-004-*`, `TC-K9-005-*`) perlu diseragamkan saat audit dokumentasi.
