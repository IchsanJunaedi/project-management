# NFR Testing — Subsistem Portal Pelaporan Publik dan Transparansi Dana (Kelompok 12)

> **Proyek:** BMTZ — Subsistem Portal Pelaporan Publik dan Transparansi Dana
> **Sumber kebutuhan:** `NFR-PPTD-001` s.d. `NFR-PPTD-006`
> **Status dokumen:** DRAF
> **Catatan:** Ambang batas bertanda **[USULAN]** belum tercantum pada spesifikasi NFR yang diberikan dan wajib divalidasi terhadap dokumen NFR terkait sebelum uji dimulai.

---

## 1. Ringkasan Strategi Pengujian

Pengujian NFR dilakukan pada lingkungan **staging** yang identik dengan produksi, yaitu satu artefak Spring Boot (`.jar`) dan satu PostgreSQL 17, dijalankan melalui Docker Compose. Seluruh data uji bersifat sintetis dan tidak boleh memuat data pribadi nyata.

Urutan eksekusi kategori NFR:

| Urutan | Kategori | Alasan Urutan |
|---|---|---|
| 1 | NFR-PPTD-005 Pemeliharaan dan Portabilitas | Memastikan lingkungan dapat dibangun ulang dari nol sebelum pengujian lain |
| 2 | NFR-PPTD-001 Keamanan | Kontrol akses harus valid sebelum beban diberikan |
| 3 | NFR-PPTD-003 Kapasitas dan Infrastruktur | Menetapkan batas dan konfigurasi dasar |
| 4 | NFR-PPTD-004 Keandalan dan Ketersediaan | Menguji perilaku saat gangguan pada batas kapasitas |
| 5 | NFR-PPTD-002 Performa | Dijalankan pada kondisi stabil dan data volume penuh |
| 6 | NFR-PPTD-006 Kegunaan dan Kompatibilitas | Pengujian akhir pada antarmuka final |

Metode verifikasi yang digunakan:

- **T (Test / Uji):** eksekusi terukur dengan masukan dan keluaran yang diketahui. Metode utama.
- **I (Inspeksi):** pemeriksaan kode, konfigurasi, atau repositori tanpa eksekusi.
- **A (Analisis):** pengolahan hasil pengukuran, misalnya perhitungan persentil atau RPO dan RTO.
- **D (Demonstrasi):** peragaan langsung proses, misalnya pemulihan dari backup.

Kriteria kelulusan NFR secara keseluruhan: seluruh Test Scenario berstatus **Lulus**, dan tidak ada temuan dengan tingkat keparahan High atau Critical yang masih terbuka.

---

## 2. Tech Stack yang Diuji

| Komponen | Teknologi |
|---|---|
| Bahasa dan runtime | Java 21 |
| Framework | Spring Boot (MVC, SSR Thymeleaf, REST API Level 2) |
| Keamanan | Spring Security, Google OAuth2, RBAC |
| Basis data | PostgreSQL 17 |
| Migrasi skema | Flyway |
| Kontainerisasi | Docker dan Docker Compose |
| Observabilitas | Spring Boot Actuator, structured JSON logging |

Arsitektur: *Layered Modular Monolith* (1 artefak `.jar` + 1 PostgreSQL 17).

---

## 3. Alat Bantu Pengujian

| Alat | Fungsi | NFR Terkait |
|---|---|---|
| k6 / JMeter | Uji beban, spike, dan konkurensi | 002, 003 |
| OWASP ZAP | Pemindaian kerentanan web (baseline dan aktif) | 001 |
| Docker Stats | Pemantauan CPU dan RAM kontainer | 002, 003 |
| Chrome DevTools | Inspeksi jaringan, cookie, layout responsif, dan Lighthouse | 001, 002, 006 |
| Postman / cURL | Pengujian API dan header HTTP | 001, 003, 004, 005 |
| `pg_dump` / `pg_restore` | Backup dan restore basis data | 003 |
| `psql` | Verifikasi langsung ke basis data | 001, 003, 004, 005 |
| Spring Actuator | Health check dan metrik JVM, HikariCP | 002, 003, 004, 005 |
| Git | Pemeriksaan riwayat repositori (`.env`, secret) | 001, 005 |
| Flyway (log dan tabel `flyway_schema_history`) | Verifikasi migrasi skema | 005 |

---

## 4. Status Kesiapan Skenario Fungsional (FR)

Skenario NFR bergantung pada FR berikut. Seluruh FR yang diperlukan sudah memiliki skenario fungsional.

| FR | Nama | Status Skenario Fungsional |
|---|---|---|
| FR-PPTD-002 | Pencatatan Pemasukan | Tersedia (DRAF) |
| FR-PPTD-003 | Pencatatan Pengeluaran | Tersedia (DRAF) |
| FR-PPTD-004 | Pengelolaan Program | Tersedia (DRAF) |
| FR-PPTD-005 | Pencatatan Penyaluran Dana | Tersedia (DRAF) |
| FR-PPTD-011 | Riwayat dan Bukti Transaksi | Tersedia (DRAF) |
| FR-PPTD-012 | Pencarian dan Filter Laporan | Tersedia (DRAF) |
| FR-PPTD-013 | Pengaduan Publik | Tersedia (DRAF, tentatif) |
| FR-PPTD-014 | Jejak Audit | Tersedia (DRAF) |

---

## 5. Indeks Test Scenario

| ID | Judul | Kategori | Metode | Berkas |
|---|---|---|---|---|
| TS-PPTD-K12-001-01 | Autentikasi OAuth2, RBAC, dan Pemisahan Tugas | NFR-001 | T | [Buka](NFR-PPTD-001-KEAMANAN/TS-PPTD-K12-001-01-Autentikasi-OAuth2-dan-RBAC.md) |
| TS-PPTD-K12-001-02 | Audit Zero PII (UU PDP) | NFR-001 | T, I | [Buka](NFR-PPTD-001-KEAMANAN/TS-PPTD-K12-001-02-Audit-Zero-PII-UU-PDP.md) |
| TS-PPTD-K12-001-03 | OWASP Top 10 dan Kebersihan `.env` | NFR-001 | T, I | [Buka](NFR-PPTD-001-KEAMANAN/TS-PPTD-K12-001-03-OWASP-Top10-dan-Env-Hygiene.md) |
| TS-PPTD-K12-001-04 | Immutable Audit Trail | NFR-001 | T, I | [Buka](NFR-PPTD-001-KEAMANAN/TS-PPTD-K12-001-04-Immutable-Audit-Trail.md) |
| TS-PPTD-K12-002-01 | Load dan Spike Halaman Publik dan Filter | NFR-002 | T, A | [Buka](NFR-PPTD-002-PERFORMA/TS-PPTD-K12-002-01-Load-dan-Spike-Halaman-Publik.md) |
| TS-PPTD-K12-002-02 | Waktu Generasi PDF | NFR-002 | T, A | [Buka](NFR-PPTD-002-PERFORMA/TS-PPTD-K12-002-02-Waktu-Generasi-PDF.md) |
| TS-PPTD-K12-002-03 | Profiling Payload dan Resource Kontainer | NFR-002 | T, A | [Buka](NFR-PPTD-002-PERFORMA/TS-PPTD-K12-002-03-Profiling-Payload-dan-Resource.md) |
| TS-PPTD-K12-003-01 | Batas Unggah Bukti 5 MB | NFR-003 | T | [Buka](NFR-PPTD-003-KAPASITAS-DAN-INFRASTRUKTUR/TS-PPTD-K12-003-01-Batas-Unggah-Bukti-5MB.md) |
| TS-PPTD-K12-003-02 | HikariCP Connection Pool | NFR-003 | T, A | [Buka](NFR-PPTD-003-KAPASITAS-DAN-INFRASTRUKTUR/TS-PPTD-K12-003-02-HikariCP-Connection-Pool.md) |
| TS-PPTD-K12-003-03 | Backup dan Restore PostgreSQL 17 (RPO/RTO) | NFR-003 | T, D, A | [Buka](NFR-PPTD-003-KAPASITAS-DAN-INFRASTRUKTUR/TS-PPTD-K12-003-03-Backup-dan-Restore-PostgreSQL17.md) |
| TS-PPTD-K12-004-01 | Health Check Actuator | NFR-004 | T | [Buka](NFR-PPTD-004-KEANDALAN-DAN-KETERSEDIAAN/TS-PPTD-K12-004-01-Health-Check-Actuator.md) |
| TS-PPTD-K12-004-02 | Integritas Transaksi ACID | NFR-004 | T | [Buka](NFR-PPTD-004-KEANDALAN-DAN-KETERSEDIAAN/TS-PPTD-K12-004-02-Integritas-Transaksi-ACID.md) |
| TS-PPTD-K12-004-03 | Pencegahan Kebocoran Draf | NFR-004 | T | [Buka](NFR-PPTD-004-KEANDALAN-DAN-KETERSEDIAAN/TS-PPTD-K12-004-03-Pencegahan-Kebocoran-Draf.md) |
| TS-PPTD-K12-005-01 | Clean Deploy dengan Docker Compose | NFR-005 | T, D | [Buka](NFR-PPTD-005-PEMELIHARAAN-DAN-PORTABILITAS/TS-PPTD-K12-005-01-Clean-Deploy-Docker-Compose.md) |
| TS-PPTD-K12-005-02 | Migrasi Flyway Otomatis | NFR-005 | T, I | [Buka](NFR-PPTD-005-PEMELIHARAAN-DAN-PORTABILITAS/TS-PPTD-K12-005-02-Migrasi-Flyway-Otomatis.md) |
| TS-PPTD-K12-005-03 | Structured JSON Logging dan X-Correlation-ID | NFR-005 | T, I | [Buka](NFR-PPTD-005-PEMELIHARAAN-DAN-PORTABILITAS/TS-PPTD-K12-005-03-Structured-JSON-Logging-dan-Correlation-ID.md) |
| TS-PPTD-K12-006-01 | Desain Responsif minimal 360 px | NFR-006 | T | [Buka](NFR-PPTD-006-KEGUNAAN-DAN-KOMPATIBILITAS/TS-PPTD-K12-006-01-Desain-Responsif-360px.md) |
| TS-PPTD-K12-006-02 | Kompatibilitas Browser | NFR-006 | T | [Buka](NFR-PPTD-006-KEGUNAAN-DAN-KOMPATIBILITAS/TS-PPTD-K12-006-02-Kompatibilitas-Browser.md) |
| TS-PPTD-K12-006-03 | Last Updated Timestamp | NFR-006 | T, I | [Buka](NFR-PPTD-006-KEGUNAAN-DAN-KOMPATIBILITAS/TS-PPTD-K12-006-03-Last-Updated-Timestamp.md) |

---

## 6. Konvensi

- **Penomoran:** `TS-PPTD-K12-<NomorKategori>-<NomorUrut>`. Contoh: `TS-PPTD-K12-001-01`.
- **Ambang batas:** Nilai tanpa tanda berasal dari spesifikasi. Nilai bertanda **[USULAN]** adalah usulan awal dan wajib dikonfirmasi.
- **Hasil uji:** Setiap Test Scenario dicatat dengan nilai aktual, tanggal, versi build (commit hash), dan nama penguji.
- **Lingkungan:** Seluruh uji dilakukan di staging. Perintah destruktif seperti `docker compose down -v` hanya boleh dijalankan di staging.

---

## 7. Catatan Terbuka

1. Dokumen sumber `NFR-PPTD-001` s.d. `006` tidak disertakan dalam unggahan. Seluruh ambang batas bertanda [USULAN] perlu dicocokkan dengan dokumen tersebut.
2. Definisi satuan 5 MB belum disepakati antara biner (5 × 1024 × 1024 byte) dan desimal (5.000.000 byte). Dokumen ini memakai biner, sesuai ketentuan di TS-PPTD-K12-003-01.
3. Daftar format berkas bukti yang diizinkan belum didefinisikan. Dokumen ini hanya menetapkan bahwa DOCX ditolak.
4. Target RPO dan RTO belum tercantum pada spesifikasi. Nilai usulan ada di TS-PPTD-K12-003-03.
5. Tautan ke skenario fungsional mengasumsikan folder `02-testing/functional/K12-portal-transparansi-publik/` berada sejajar dengan folder `non-functional`. Perbaiki tautan bila struktur repositori berbeda.
6. FR-PPTD-013 masih bersifat tentatif.
