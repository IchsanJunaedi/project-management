# Non-Functional Requirements (NFR) — Portal Transparansi Publik

## Metadata Proyek

| Item | Isi |
|---|---|
| Subsistem | Portal Transparansi Publik / Pelaporan Publik dan Transparansi Dana |
| Modul | K10 (prompt) — SRS menyebut modul Keuangan dan Transparansi, fitur 10 |
| Kelompok | **Perlu konfirmasi:** prompt menyebut Kelompok 12; SRS v1.3 dan FR v1.1 menyebut Kelompok 10 |
| Gelombang | Go-Live 3 (prompt) |
| Dokumen sumber | SRS v1.3 (12 Des 2026, draf), FR v1.1 (draf), diagram alur (PNG) |
| Status dokumen | DRAF. Angka dan teknologi bertanda USULAN atau MENUNGGU DATA belum disepakati |

### Tim

| Peran | Nama | Catatan |
|---|---|---|
| Pendamping Semester 5 (MISI.506) | Rahmawati | PM, SA, DevOps (sesuai prompt) |
| Anggota Semester 3 (MISI.302–305) | Alifiya Fakhirani Hermawan | Penyusun SRS dan FR (Business Analyst) |
| | Rian Fahmi | |
| | Ahmad Nurul | |
| | Abdurahman | |

## Ringkasan Arsitektur

Prompt mengusulkan arsitektur **Single Application (Layered Modular Monolith)** dengan Java 21, Spring Boot, Thymeleaf, Google OAuth2/OIDC, PostgreSQL 17, dan Docker. **SRS v1.3 belum menetapkan stack, basis data, maupun hosting** (DC-07, Q-14, AS-09). Dokumen ini memperlakukan pilihan tersebut sebagai usulan. Yang sudah pasti dari SRS: aplikasi web responsif berbahasa Indonesia, area publik tanpa login (read-only), area internal berlogin, dan integrasi data dari modul donasi melalui impor atau antarmuka yang belum ditetapkan.

## Indeks File NFR

| Folder | File | Judul | Status |
|---|---|---|---|
| NFR-KPTP-001-KEAMANAN | NFR-KPTP-001-S1-autentikasi-google-oauth2.md | Autentikasi dan pemisahan area publik/internal | Usulan / menunggu data |
| | NFR-KPTP-001-S2-persetujuan-sekretariat-rbac.md | RBAC dan alur persetujuan | Usulan |
| | NFR-KPTP-001-S3-kepatuhan-uu-pdp-dan-pii.md | Kepatuhan UU PDP dan PII | Wajib |
| | NFR-KPTP-001-S4-mitigasi-owasp-top10.md | Mitigasi OWASP Top 10 | Wajib (teknik menunggu stack) |
| | NFR-KPTP-001-S5-tanpa-kredensial-di-kode.md | Rahasia dan HTTPS | Wajib (HTTPS) |
| | NFR-KPTP-001-S6-immutable-audit-trail.md | Jejak audit tidak dapat diubah | Wajib |
| NFR-KPTP-002-PERFORMA | NFR-KPTP-002-P1-response-time-fitur-kritis.md | Waktu respons fitur kritis | SRS + usulan |
| | NFR-KPTP-002-P2-throughput-dan-konkurensi.md | Throughput dan konkurensi | SRS (100 pengguna) + menunggu data |
| | NFR-KPTP-002-P3-profiling-data-dan-bandwidth.md | Profiling data dan bandwidth | Usulan |
| NFR-KPTP-003-KAPASITAS-DAN-INFRASTRUKTUR | NFR-KPTP-003-C1-proyeksi-resource-5-tahun.md | Proyeksi lima tahun | Menunggu data |
| | NFR-KPTP-003-C2-capacity-planning-server.md | Perencanaan kapasitas server | Menunggu data |
| | NFR-KPTP-003-C3-topologi-dc-drc-dan-backup.md | DC/DRC, cadangan, RPO/RTO | Cadangan harian (SRS); sisanya menunggu data |
| NFR-KPTP-004-KEANDALAN-DAN-KETERSEDIAAN | NFR-KPTP-004-R1-target-ketersediaan-sla.md | Target ketersediaan | SRS 99% (usulan 99,5%) |
| | NFR-KPTP-004-R2-integritas-transaksi-staging-published.md | Integritas transaksi dan pemisahan draf | Wajib |
| NFR-KPTP-005-PEMELIHARAAN-DAN-PORTABILITAS | NFR-KPTP-005-M1-layered-monolith-dan-flyway.md | Struktur berlapis dan migrasi skema | Usulan |
| | NFR-KPTP-005-M2-kontainerisasi-docker.md | Kontainerisasi | Usulan |
| | NFR-KPTP-005-M3-observability-dan-correlation-id.md | Observabilitas dan X-Correlation-ID | Usulan |
| NFR-KPTP-006-KEGUNAAN-DAN-KOMPATIBILITAS | NFR-KPTP-006-U1-desain-responsif-dan-metadata-waktu.md | Kegunaan, responsif, metadata waktu | SRS + usulan |
| | NFR-KPTP-006-U2-kompatibilitas-peramban.md | Kompatibilitas peramban | SRS (versi terbaru) / usulan (dua versi) |

## Ikhtisar Metrik Utama

| Metrik | Target | Sumber |
|---|---|---|
| Dashboard publik, 100 pengguna bersamaan | ≤ 3 detik | NFR-P1 SRS |
| Pencarian dan filter laporan | ≤ 3 detik | NFR-P2 SRS |
| Draf laporan satu periode | ≤ 10 detik | NFR-P2 SRS |
| Ketersediaan dashboard publik | ≥ 99% per bulan | NFR-S8 SRS |
| Cadangan basis data | 1 kali per hari | NFR-S8 SRS |
| Sesi kedaluwarsa | 30 menit tanpa aktivitas | NFR-S4 SRS |
| Laporan tampil setelah publikasi | ≤ 1 menit | FR-009 |
| Field PII pada tampilan publik | 0 | NFR-S5 SRS |
| Peramban yang didukung | Chrome, Firefox, Edge, Safari | NFR-S7 SRS |

## Pemetaan ID Prompt ke SRS

| ID prompt | Padanan di SRS/FR | Catatan |
|---|---|---|
| NFR-S1 | NFR-S3, IF-01, AS-11 | SRS mengeluarkan login dari lingkup |
| NFR-S2 | NFR-S3, BR-02, FR-009 | |
| NFR-S3 | NFR-S5, NFR-S6, BR-04, DC-06 | 8 asnaf dan kode wilayah Kemendagri belum ada di SRS |
| NFR-S4 | NFR-S4 (SRS) | |
| NFR-S5 | NFR-S1, IF-08 | Pengelolaan rahasia belum ada di SRS |
| NFR-S6 | FR-014, BR-05 | |
| NFR-P1 / P2 | NFR-P1, NFR-P2 | |
| NFR-R1 | NFR-S8 | Angka berbeda (99% vs 99,5%) |
| NFR-U1 | NFR-U1, IF-01, IF-02 | |
| NFR-U2 | NFR-S7, IF-05 | **ID berbeda:** NFR-U2 di SRS adalah aksesibilitas dan pesan galat |

## Konflik dan Hal yang Perlu Dikonfirmasi

1. **Kelompok:** prompt menyebut Kelompok 12, SRS dan FR menyebut Kelompok 10.
2. **Login:** prompt mensyaratkan Google OAuth2. SRS mengeluarkan login dari lingkup (modul M1 dikerjakan kelompok lain, AS-11).
3. **Stack dan hosting:** prompt menetapkan Java/Spring Boot/PostgreSQL 17. SRS belum menetapkan (DC-07, Q-14, AS-09).
4. **Ketersediaan:** prompt ≥ 99,5%; SRS 99%.
5. **Browser:** prompt dua versi stabil terakhir; SRS versi terbaru.
6. **Fitur di luar SRS:** pengelompokan 8 asnaf, kode wilayah Kemendagri, proyeksi lima tahun, RPO/RTO, dan tanggal penyusunan pada PDF belum ada di SRS. Dicatat sebagai usulan atau menunggu data, bukan sebagai kebutuhan.
7. **Diagram alur:** diagram menampilkan registrasi email dan kata sandi, verifikasi email, login, serta alur "Pelaporan Publik" di mana pengguna mengirim laporan kepada pengelola. Ini berbeda dengan SRS: area publik tanpa login, data hanya masuk lewat staf internal, dan satu-satunya masukan publik adalah pengaduan tentatif (FR-013, Could Have). Diagram perlu diperbarui atau disepakati ulang sebelum dijadikan acuan NFR-S1.
8. **Verifikasi dan persetujuan:** SRS (AS-06) mensyaratkan satu tingkat persetujuan Pihak Berwenang. Prompt menyebut persetujuan sekretariat; istilah dan jumlah tingkatnya perlu disamakan.

## Catatan Format

Setiap file memuat: ID dan judul, status, deskripsi spesifikasi, tabel metrik, referensi SRS/FR, dan skenario pengujian. Metode verifikasi mengikuti SRS: T = uji, I = inspeksi, D = demonstrasi, A = analisis.
