# Daftar Non-Functional Requirements (NFR): Verifikasi Kelayakan Penerima Manfaat

Dokumen ini merangkum NFR subsistem **Verifikasi Kelayakan Penerima Manfaat** (Kelompok 10, modul K8, BMTZ), diturunkan dari user story dan field validation `FR-VKPM-01` s.d. `FR-VKPM-12`. Status seluruh dokumen masih draf.

## Struktur Folder

| Folder | Kategori | Daftar NFR |
|---|---|---|
| `NFR-VKPM-001-KEAMANAN` | Keamanan & Privasi | [NFR-S1](./NFR-VKPM-001-KEAMANAN/NFR-S1-autentikasi-google-totp.md)<br>[NFR-S2](./NFR-VKPM-001-KEAMANAN/NFR-S2-enkripsi-data.md)<br>[NFR-S3](./NFR-VKPM-001-KEAMANAN/NFR-S3-kontrol-akses-server.md)<br>[NFR-S4](./NFR-VKPM-001-KEAMANAN/NFR-S4-kepatuhan-uu-pdp.md)<br>[NFR-S5](./NFR-VKPM-001-KEAMANAN/NFR-S5-catatan-akses-append-only.md)<br>[NFR-S6](./NFR-VKPM-001-KEAMANAN/NFR-S6-perlindungan-data-lokal.md)<br>[NFR-S7](./NFR-VKPM-001-KEAMANAN/NFR-S7-penyimpanan-atomik.md)<br>[NFR-S8](./NFR-VKPM-001-KEAMANAN/NFR-S8-keamanan-api-antarsistem.md)<br>[NFR-S9](./NFR-VKPM-001-KEAMANAN/NFR-S9-validasi-server-dan-unggahan.md) |
| `NFR-VKPM-002-PERFORMA` | Kinerja & Kapasitas | [NFR-P1](./NFR-VKPM-002-PERFORMA/NFR-P1-waktu-respons.md)<br>[NFR-P2](./NFR-VKPM-002-PERFORMA/NFR-P2-kapasitas.md)<br>[NFR-P3](./NFR-VKPM-002-PERFORMA/NFR-P3-pencarian-paginasi.md)<br>[NFR-P4](./NFR-VKPM-002-PERFORMA/NFR-P4-sinkronisasi-luring.md) |
| `NFR-VKPM-003-KEGUNAAN` | Kegunaan & Aksesibilitas | [NFR-U1](./NFR-VKPM-003-KEGUNAAN/NFR-U1-antarmuka-responsif.md)<br>[NFR-U2](./NFR-VKPM-003-KEGUNAAN/NFR-U2-pesan-galat.md)<br>[NFR-U3](./NFR-VKPM-003-KEGUNAAN/NFR-U3-konsistensi-design-system.md)<br>[NFR-U4](./NFR-VKPM-003-KEGUNAAN/NFR-U4-aksesibilitas.md) |
| `NFR-VKPM-004-AKURASI-DAN-INTEGRITAS` | Akurasi & Integritas Data | [NFR-A1](./NFR-VKPM-004-AKURASI-DAN-INTEGRITAS/NFR-A1-keputusan-oleh-manusia.md)<br>[NFR-A2](./NFR-VKPM-004-AKURASI-DAN-INTEGRITAS/NFR-A2-riwayat-dan-versi.md)<br>[NFR-A3](./NFR-VKPM-004-AKURASI-DAN-INTEGRITAS/NFR-A3-konsistensi-rekap.md)<br>[NFR-A4](./NFR-VKPM-004-AKURASI-DAN-INTEGRITAS/NFR-A4-zona-waktu-dan-masa-berlaku.md) |
| `NFR-VKPM-005-KEANDALAN-DAN-KETERSEDIAAN` | Keandalan & Ketersediaan | [NFR-R1](./NFR-VKPM-005-KEANDALAN-DAN-KETERSEDIAAN/NFR-R1-ketersediaan.md)<br>[NFR-R2](./NFR-VKPM-005-KEANDALAN-DAN-KETERSEDIAAN/NFR-R2-pencadangan-pemulihan.md)<br>[NFR-R3](./NFR-VKPM-005-KEANDALAN-DAN-KETERSEDIAAN/NFR-R3-keandalan-luring.md)<br>[NFR-R4](./NFR-VKPM-005-KEANDALAN-DAN-KETERSEDIAAN/NFR-R4-penanganan-galat.md) |
| `NFR-VKPM-006-PEMELIHARAAN` | Pemeliharaan & Observabilitas | [NFR-M1](./NFR-VKPM-006-PEMELIHARAAN/NFR-M1-konfigurasi-tanpa-deploy.md)<br>[NFR-M2](./NFR-VKPM-006-PEMELIHARAAN/NFR-M2-dokumentasi-dan-kontrak-api.md)<br>[NFR-M3](./NFR-VKPM-006-PEMELIHARAAN/NFR-M3-logging.md)<br>[NFR-M4](./NFR-VKPM-006-PEMELIHARAAN/NFR-M4-uji-otomatis.md) |
| `NFR-VKPM-007-KOMPATIBILITAS-DAN-LOKALISASI` | Kompatibilitas & Lokalisasi | [NFR-C1](./NFR-VKPM-007-KOMPATIBILITAS-DAN-LOKALISASI/NFR-C1-peramban-dan-perangkat.md)<br>[NFR-L1](./NFR-VKPM-007-KOMPATIBILITAS-DAN-LOKALISASI/NFR-L1-lokalisasi.md) |

## Keterangan

**Status**
- `DRAF`: isinya sudah tertulis di dokumen FR.
- `USULAN`: kebutuhannya tersirat di FR, sebagian ukurannya usulan.
- `USULAN BARU`: belum ada di FR; kebutuhan dan angkanya usulan.

**Metode verifikasi:** I = Inspeksi, T = Uji, D = Demonstrasi.

| Kode | Standar Acuan |
|---|---|
| STD-01 | UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi |
| STD-02 | OWASP Top 10 |
| STD-03 | UU No. 23 Tahun 2011 tentang Pengelolaan Zakat (dasar delapan asnaf di FR-VKPM-06) |
| STD-04 | Design System dan Panduan UI BMTZ v0.1 (draf) |
| STD-05 | WCAG 2.1 level AA |

## Ringkasan Penelusuran (Traceability)

| Kelompok | Prioritas (MoSCoW) | Aturan Bisnis | FR Terkait (FR-VKPM-) |
|---|---|---|---|
| `NFR-VKPM-001-KEAMANAN` | Must / Should | `BR-07-01`, `BR-07-07`, `BR-07-08`, `BR-08-02`, `BR-08-08`, `BR-08-09`, `BR-09-08` | Seluruh FR |
| `NFR-VKPM-002-PERFORMA` | Must / Should | - | 01, 03, 04, 05, 06, 07, 08, 09, 10, 12 |
| `NFR-VKPM-003-KEGUNAAN` | Must / Should | - | 01, 02, 03, 04, 05, 06, 07, 08, 09, 10, 11 |
| `NFR-VKPM-004-AKURASI-DAN-INTEGRITAS` | Must | `BR-07-02`, `BR-07-05`, `BR-07-06`, `BR-08-04`, `BR-09-02`, `BR-09-03`, `BR-09-04`, `BR-09-06` | 01, 02, 04, 05, 06, 07, 08, 09, 10, 12 |
| `NFR-VKPM-005-KEANDALAN-DAN-KETERSEDIAAN` | Must / Should | - | Seluruh FR |
| `NFR-VKPM-006-PEMELIHARAAN` | Must / Should | - | Seluruh FR |
| `NFR-VKPM-007-KOMPATIBILITAS-DAN-LOKALISASI` | Must | - | Seluruh FR |

## Hal yang Masih Menunggu Konfirmasi

1. **Penomoran NFR:** FR-VKPM-07, 08, dan 09 sudah merujuk `NFR-S7` (penyimpanan atomik) pada SRS v2.0. Nomor itu dipertahankan; nomor lainnya perlu dicocokkan dengan SRS v2.0.
2. **Kinerja dan kapasitas (`NFR-P1` s.d. `NFR-P4`):** target waktu, jumlah data, dan pengguna bersamaan.
3. **Ketersediaan dan cadangan (`NFR-R1`, `NFR-R2`):** target uptime, RPO, RTO.
4. **Retensi data (`NFR-S4`):** masa simpan data dan foto penerima manfaat.
5. **Sesi dan akses luring (`NFR-S1`, `NFR-S6`):** batas 8 jam dan 24 jam.
6. **Waktu (`NFR-A4`):** zona waktu acuan dan apakah tanggal berakhir termasuk hari berlaku.
