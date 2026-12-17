# Daftar Non-Functional Requirements (NFR) — Penerimaan Donasi dan Akun Donatur (Kelompok 1)

Dokumen ini merangkum dan merinci seluruh 16 Non-Functional Requirements (NFR) untuk subsistem **Penerimaan Donasi dan Akun Donatur (Kelompok 1 / K01)**, disusun berdasarkan dokumen sumber utama **`NFR-K1-001` Versi 1.2** (`NFR_Kelompok_1_Baitulmal_Tazkia_v1.2_Draft_Keputusan_RPO_RTO.docx`) yang mengacu pada `SRS-K1-001 v2.0`, `FR-ID-001 v1.0`, dan `Sign-Off K1 v1.1`.

> **Catatan Status Dokumen:** Dokumen acuan `NFR-K1-001 v1.2` berstatus **Draf revisi untuk validasi tim dan BMT — belum disahkan**. Seluruh target usulan dan keputusan proposal tim (termasuk keputusan RPO maksimal 1 jam, RTO maksimal 4 jam, dan *backup hourly* pada `NFR-004`) belum menjadi komitmen produksi hingga disahkan oleh pihak berwenang BMT.

## Struktur Folder

| Folder | Kategori | Cakupan ID NFR | Status |
|---|---|---|---|
| [NFR-PD-K1-001-KEAMANAN-DAN-PRIVASI](./NFR-PD-K1-001-KEAMANAN-DAN-PRIVASI/) | Keamanan & Privasi | `NFR-006`, `NFR-007`, `NFR-008`, `NFR-009`, `NFR-016` | `DRAF` |
| [NFR-PD-K1-002-PERFORMA](./NFR-PD-K1-002-PERFORMA/) | Performa (Waktu Respons & Kapasitas) | `NFR-001`, `NFR-002` | `USULAN` |
| [NFR-PD-K1-003-KEGUNAAN-DAN-AKSESIBILITAS](./NFR-PD-K1-003-KEGUNAAN-DAN-AKSESIBILITAS/) | Kegunaan & Aksesibilitas | `NFR-012` | `DRAF` |
| [NFR-PD-K1-004-KUALITAS-DATA](./NFR-PD-K1-004-KUALITAS-DATA/) | Kualitas Data (Konsistensi Laporan) | `NFR-015` | `DRAF` |
| [NFR-PD-K1-005-KEANDALAN](./NFR-PD-K1-005-KEANDALAN/) | Keandalan, Ketersediaan & Integritas | `NFR-003`, `NFR-004`, `NFR-005`, `NFR-010` | `USULAN` / `PROPOSAL` / `DRAF` |
| [NFR-PD-K1-006-PEMELIHARAAN](./NFR-PD-K1-006-PEMELIHARAAN/) | Pemeliharaan & Kemudahan Uji | `NFR-013` | `DRAF` |
| [NFR-PD-K1-007-KOMPATIBILITAS](./NFR-PD-K1-007-KOMPATIBILITAS/) | Kompatibilitas & Interoperabilitas | `NFR-011` | `DRAF` |
| [NFR-PD-K1-008-PORTABILITAS-DAN-DEPLOYMENT](./NFR-PD-K1-008-PORTABILITAS-DAN-DEPLOYMENT/) | Portabilitas & Deployment | `NFR-014` | `DRAF` |

## Daftar Lengkap 16 NFR K01

| ID | Kategori Sumber | Berkas | Status |
|---|---|---|---|
| `NFR-001` | Performance — waktu respons | [NFR-001-waktu-respons-aplikasi.md](./NFR-PD-K1-002-PERFORMA/NFR-001-waktu-respons-aplikasi.md) | `USULAN` |
| `NFR-002` | Performance — kapasitas | [NFR-002-kapasitas-beban-dan-transaksi.md](./NFR-PD-K1-002-PERFORMA/NFR-002-kapasitas-beban-dan-transaksi.md) | `USULAN` |
| `NFR-003` | Reliability — availability | [NFR-003-ketersediaan-layanan-availability.md](./NFR-PD-K1-005-KEANDALAN/NFR-003-ketersediaan-layanan-availability.md) | `USULAN` |
| `NFR-004` | Reliability — backup/pemulihan | [NFR-004-backup-dan-pemulihan-data.md](./NFR-PD-K1-005-KEANDALAN/NFR-004-backup-dan-pemulihan-data.md) | `PROPOSAL` |
| `NFR-005` | Reliability/Integrity — idempotensi | [NFR-005-idempotensi-pencatatan-transaksi.md](./NFR-PD-K1-005-KEANDALAN/NFR-005-idempotensi-pencatatan-transaksi.md) | `DRAF` |
| `NFR-006` | Security — autentikasi/RBAC | [NFR-006-autentikasi-dan-otorisasi-rbac.md](./NFR-PD-K1-001-KEAMANAN-DAN-PRIVASI/NFR-006-autentikasi-dan-otorisasi-rbac.md) | `DRAF` |
| `NFR-007` | Security/Privacy — data pribadi | [NFR-007-privasi-dan-perlindungan-data-pribadi.md](./NFR-PD-K1-001-KEAMANAN-DAN-PRIVASI/NFR-007-privasi-dan-perlindungan-data-pribadi.md) | `DRAF` |
| `NFR-008` | Security — enkripsi/secret | [NFR-008-enkripsi-dan-manajemen-secret.md](./NFR-PD-K1-001-KEAMANAN-DAN-PRIVASI/NFR-008-enkripsi-dan-manajemen-secret.md) | `DRAF` |
| `NFR-009` | Security — audit trail | [NFR-009-audit-trail-dan-retensi-log.md](./NFR-PD-K1-001-KEAMANAN-DAN-PRIVASI/NFR-009-audit-trail-dan-retensi-log.md) | `DRAF` |
| `NFR-010` | Reliability — integrasi/kegagalan | [NFR-010-ketahanan-integrasi-dan-penanganan-kegagalan.md](./NFR-PD-K1-005-KEANDALAN/NFR-010-ketahanan-integrasi-dan-penanganan-kegagalan.md) | `DRAF` |
| `NFR-011` | Compatibility — interoperabilitas | [NFR-011-interoperabilitas-api-dan-integrasi-eksternal.md](./NFR-PD-K1-007-KOMPATIBILITAS/NFR-011-interoperabilitas-api-dan-integrasi-eksternal.md) | `DRAF` |
| `NFR-012` | Usability/Accessibility | [NFR-012-kegunaan-responsivitas-dan-aksesibilitas-wcag.md](./NFR-PD-K1-003-KEGUNAAN-DAN-AKSESIBILITAS/NFR-012-kegunaan-responsivitas-dan-aksesibilitas-wcag.md) | `DRAF` |
| `NFR-013` | Maintainability/Testability | [NFR-013-pemeliharaan-git-ci-dan-pengujian.md](./NFR-PD-K1-006-PEMELIHARAAN/NFR-013-pemeliharaan-git-ci-dan-pengujian.md) | `DRAF` |
| `NFR-014` | Portability/Deployment | [NFR-014-portabilitas-docker-dan-deployment-lingkungan.md](./NFR-PD-K1-008-PORTABILITAS-DAN-DEPLOYMENT/NFR-014-portabilitas-docker-dan-deployment-lingkungan.md) | `DRAF` |
| `NFR-015` | Data Quality — konsistensi laporan | [NFR-015-kualitas-data-dan-konsistensi-laporan.md](./NFR-PD-K1-004-KUALITAS-DATA/NFR-015-kualitas-data-dan-konsistensi-laporan.md) | `DRAF` |
| `NFR-016` | Privacy — anonimitas keluaran | [NFR-016-anonimitas-keluaran-dan-akses-laporan-khusus.md](./NFR-PD-K1-001-KEAMANAN-DAN-PRIVASI/NFR-016-anonimitas-keluaran-dan-akses-laporan-khusus.md) | `DRAF` |

## Ringkasan Penelusuran (Traceability)

| Kelompok | Prioritas (MoSCoW) | Business Requirement | Functional Requirement Terkait (`FR-ID-001 v1.0` / `SRS-K1-001 v2.0`) | Alasan Keterkaitan |
|---|---|---|---|---|
| `NFR-PD-K1-001-KEAMANAN-DAN-PRIVASI` | `TBD` | `TBD` | `FR-006–012, FR-015–016, FR-019–023` | Perlindungan identitas, akun, riwayat, audit, ekspor, anonimitas |
| `NFR-PD-K1-002-PERFORMA` | `TBD` | `TBD` | `FR-001–003, FR-013–014, FR-016–017, FR-021–023` | Kinerja penerimaan, pencatatan, API, pencarian, dashboard, laporan |
| `NFR-PD-K1-003-KEGUNAAN-DAN-AKSESIBILITAS` | `TBD` | `TBD` | `FR-009–012, FR-017, FR-021–023` | Kemudahan penggunaan portal, formulir, dashboard, laporan |
| `NFR-PD-K1-004-KUALITAS-DATA` | `TBD` | `TBD` | `FR-003, FR-006–008, FR-010, FR-020–023` | Konsistensi data transaksi, segmentasi, dashboard, laporan |
| `NFR-PD-K1-005-KEANDALAN` | `TBD` | `TBD` | `FR-001–005, FR-018–019` | Ketersediaan, pemulihan, ketahanan transaksi, idempotensi, kuitansi, integrasi |
| `NFR-PD-K1-006-PEMELIHARAAN` | `TBD` | `TBD` | `FR-001–023` | Kemudahan pengujian, pemeliharaan, dan perubahan |
| `NFR-PD-K1-007-KOMPATIBILITAS` | `TBD` | `TBD` | `FR-001, FR-013–014, FR-017–019` | Interoperabilitas API, kanal, layanan eksternal |
| `NFR-PD-K1-008-PORTABILITAS-DAN-DEPLOYMENT` | `TBD` | `TBD` | `FR-001, FR-013–014, FR-017–019` | Konsistensi artefak Docker dan *deployment* antarlingkungan |

## Batasan Penerapan Subsistem K1

1. K1 tidak memproses, mengotorisasi, atau melakukan *settlement* pembayaran; K1 menggunakan status pembayaran resmi dari sistem sumber yang ditetapkan BMT.
2. K1 tidak membangun ulang *payment gateway* atau layanan WhatsApp; kinerja dan ketersediaan penyedia eksternal diukur terpisah dari K1.
3. Data identitas, kontak, riwayat donasi, dan dokumentasi laporan harus dilindungi sesuai klasifikasi dan ketentuan yang berlaku.
4. PCI DSS tidak otomatis menjadi kewajiban K1 karena pemrosesan data kartu berada di luar lingkup (relevansi ditinjau ulang jika K1 kelak memproses data kartu).
5. POJK/PBI dan HIPAA tidak diasumsikan berlaku; relevansinya perlu dinilai berdasarkan status hukum dan aktivitas BMT.

## Hal yang Masih Menunggu Konfirmasi & Keputusan (`TBD`)

1. **`D-NFR-01` (`NFR-013`):** Platform CI/CD final (GitHub Actions diusulkan; belum diputuskan final).
2. **`D-NFR-02` (`NFR-013`):** Nama *branch*, *branch protection*, *reviewer*/PIC *code review*, dan aturan *merge*.
3. **`D-NFR-03` (`NFR-013`):** Batas minimum *test coverage* dan aturan kualitas *pipeline*.
4. **`D-NFR-04` (`NFR-012`):** Versi minimum Chrome, Edge, Firefox, dan Safari yang didukung.
5. **`D-NFR-05` (`NFR-004`, `NFR-007`):** Retensi data donasi/transaksi, prosedur akses/koreksi/penghapusan sesuai UU PDP, dan jadwal retensi *backup*.
6. **`D-NFR-06` (`NFR-004` — Status `PROPOSAL`):** RPO ≤ 1 jam, RTO ≤ 4 jam, *backup hourly* (setiap 1 jam), lokasi dan retensi *backup*, metode *backup* (*snapshot* atau *backup* + WAL/PITR), *monitoring/alert*, biaya, serta jadwal uji *restore* — belum disahkan BMT dan belum terbukti melalui uji pemulihan.
7. **`D-NFR-07` (`NFR-002`, `NFR-004`, `NFR-014`):** Spesifikasi VPS, *provider*, OS, CPU/RAM/storage, *bandwidth*, lokasi, biaya, *monitoring*, dan kapasitas.
8. **`D-NFR-08` (`NFR-014`):** *Registry image* Docker, penyimpanan persisten, strategi *database migration*, dan pemulihan.
9. **`D-NFR-09` (`NFR-010`, `NFR-011`):** Dokumentasi API/*webhook* pembayaran, kredensial, *sandbox*, format status, autentikasi, dan SLA penyedia.
10. **`D-NFR-10` (`NFR-010`, `NFR-011`):** *Provider* WhatsApp, *template*, *consent*/dasar pengiriman, biaya, *delivery status*, *timeout*, *retry*, dan rekonsiliasi.
11. **`D-NFR-11` (`NFR-005`, `NFR-011`):** Inventarisasi sistem internal, *endpoint*, *payload*, versi API, masa berlaku *idempotency key*, dan konsumen integrasi.
12. **`D-NFR-12` (`NFR-006`, `NFR-016`):** Matriks rinci RBAC dan kebijakan autentikasi/pengelolaan akun (peran awal sudah dipilih tim; hak akses rinci perlu validasi BMT).
13. **`D-NFR-13` (`NFR-008`):** Algoritma enkripsi spesifik, versi TLS minimum, pengelolaan/rotasi/pemulihan kunci, dan *secret manager*.
14. **`D-NFR-14` (`NFR-001`, `NFR-002`):** Kapasitas puncak aktual, pengguna bersamaan, DAU/MAU, transaksi harian, dan pola *peak load* untuk validasi target 50 rps.
15. **`D-NFR-15` (`NFR-001`, `NFR-002`, `NFR-003`):** Target final p95 ≤ 2 detik, *throughput* 50 rps, *availability* ≥ 99,0%, periode pengukuran, dan pengecualian *downtime* (masih `TARGET USULAN`).
16. **`D-NFR-16` (`NFR-009`):** Validasi BMT atas retensi *audit log* 365 hari dan pihak berwenang khusus untuk akses *audit log*.
17. **Atribut Format Repository:** Nilai `Prioritas` (MoSCoW) dan kode `Business Requirement` (`BR-*`) belum ditetapkan dalam dokumen sumber `NFR-K1-001 v1.2` (`TBD`).
