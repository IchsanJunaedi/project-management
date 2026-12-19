# FR-STKB-01 (FR-01): Sinkronisasi Ringkasan Penutupan Sesi Booth

**Modul:** K6 Penerimaan Donasi Luring — Subsistem Serah Terima dan Setoran Kas Booth (Kelompok 8)  
**Penanggung Jawab:** Anggota 1 — Anisa Aulia (Penyesuaian pembagian: FR-01 & FR-04; FR-02 & FR-03 dikerjakan/di-push Anggota 2)  
**Prioritas MoSCoW:** Must Have  
**Tingkat Kesulitan:** 4/5 (Hard)  
**Referensi Dokumen:** SKPL-BMTZ-K08-2026-v1.1 | Elemen BPMN: T-01 (Gambar 1) | Antarmuka: IF-01 | Test Case: TC-01  

## User Story

**Sebagai** Koordinator Booth (melalui integrasi sistem Kelompok 8 dengan Sistem Hulu Kelompok 7),  
**Saya ingin** menarik dan menyimpan data ringkasan penutupan sesi booth beserta identitas petugasnya melalui kontrak REST API resmi,  
**Sehingga** proses serah terima uang tunai dan pencocokan fisik kas memiliki nominal acuan yang akurat tanpa mengakses basis data kelompok lain secara langsung.

## Deskripsi Kebutuhan

Sistem harus menyediakan mekanisme integrasi (endpoint/klien API IF-01) untuk mengambil dan menyimpan data ringkasan penutupan sesi booth beserta identitas petugasnya dari kelompok hulu (Kelompok 7 — Penerimaan Donasi di Booth). Pengambilan data dilakukan secara otonom melalui kontrak API resmi tanpa *foreign key* lintas basis data.

## Aturan Bisnis & Batasan

1. Sumber data berasal dari Kelompok 7 (`REST API` JSON UTF-8) dengan batas waktu (*timeout*) <= 2 detik.
2. Dilarang melakukan *query* langsung atau membuat *foreign key* ke tabel basis data Kelompok 7.
3. Data sesi wajib memuat atribut: `id_sesi`, `kode_booth`, `waktu_tutup`, `id_petugas` (`id_petugas_booth`), dan `total_tunai_tercatat` (`nominal_sesi`).
4. Data tersimpan pada entitas `sesi_booth_ringkasan` dengan retensi minimal 5 tahun untuk kebutuhan audit keuangan lembaga.
5. Selama masa pengembangan dan pengujian, seluruh data wajib menggunakan data sintetis sesuai UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP).
6. Akses endpoint dibatasi berbasis peran (RBAC; akses tidak sah ditolak `HTTP 403`) dengan autentikasi Google OIDC (+ TOTP untuk akses data pribadi spesifik).
7. Perkiraan volume transaksi: ±5–30 sesi per hari acara puncak (kapasitas minimal NFR-02: 50.000 catatan/tahun).

## Kriteria Penerimaan (Acceptance Criteria)

- **Given** sesi booth `SESI-BTH02-20261203-01` telah ditutup pada kelompok hulu (Kelompok 7),  
  **When** sistem/Koordinator Booth melakukan sinkronisasi data sesi (memilih filter tanggal dan menekan **Tarik Ringkasan Sesi dari Kelompok 7**),  
  **Then** ringkasan sesi tersimpan lengkap di tabel `sesi_booth_ringkasan` dengan `id_sesi`, `kode_booth`, `waktu_tutup`, `id_petugas_booth`, `nominal_sesi`, dan status `TERSINKRON`.
- **Given** layanan Kelompok 7 tidak merespons dalam <= 2 detik atau mengembalikan payload tidak valid,  
  **When** proses sinkronisasi dijalankan,  
  **Then** sistem membatalkan penyimpanan parsial (ACID) dan menampilkan pesan kesalahan dalam bahasa Indonesia yang informatif tanpa *stack trace*.
- **Given** pengguna tanpa hak akses mencoba memanggil endpoint sinkronisasi,  
  **When** permintaan diterima server,  
  **Then** server menolak permintaan dengan status `HTTP 403`.

## Contoh Data Sintetis

| ID Sesi | Kode Booth | Waktu Tutup | ID Petugas Booth | Total Tunai Tercatat | Status |
| --- | --- | --- | --- | --- | --- |
| `SESI-BTH01-20261203-01` | `BTH-01` | `03/12/2026 15:30` | `STF-SINTETIS-003` | Rp 6.000.000 | `TERSINKRON` |
| `SESI-BTH02-20261203-01` | `BTH-02` | `03/12/2026 16:00` | `STF-SINTETIS-007` | Rp 2.500.000 | `TERSINKRON` |

## Artefak Perancangan & Pengujian Terkait

- **Class / Service (RTM):** `SesiBoothRingkasan`, `BoothSessionSyncService`
- **Skenario Uji (TC-01):** Pengujian integrasi sinkronisasi ringkasan penutupan sesi booth dari endpoint/mock Kelompok 7 — memastikan seluruh atribut wajib tersimpan lengkap.
- **UI Mockup:** `ui-mockup/fr-01-sinkronisasi-ringkasan-sesi-booth.png` (serta versi `.html` dan `.svg`)
