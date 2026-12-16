# User Story — FR-PD-08: Penerbitan Kontrak API (OpenAPI) dan Data Contoh (Mock Data) Hilir

## Informasi Umum
- **ID Kebutuhan:** FR-PD-08
- **Folder Target:** `FR-PD-08-penerbitan-kontrak-API-(OpenAPI)-dan-data-contoh-(Mock Data)-hilir`
- **Nama Fitur:** Penerbitan Kontrak API (OpenAPI) dan Data Contoh (Mock Data) Hilir
- **Modul / Subsistem:** K1 — Penerimaan Donasi (Kelompok 1)
- **Prioritas MoSCoW:** Should Have / Kontrak Integrasi Hilir
- **ID Elemen BPMN Terkait:** `Task_PD08_01_LoadOpenAPISpec`, `Task_PD08_02_ValidateMockParams`, `Task_PD08_03_GenerateMockDataset`, `Task_PD08_04_FormatSpecOrMock`
- **Ketergantungan Hilir:** K2 (Akun Donatur & Bukti Donasi), K4 (Kepatuhan Syariah & Pemisahan Dana), K11 (Laporan Penghimpunan & Tutup Periode), K12 (Portal Transparansi Publik)

---

## User Story

### US-PD-08.1 — Pengambilan Spesifikasi Kontrak OpenAPI dan Simulasi Mock Data Hilir
- **Sebagai** pengembang atau sistem konsumen hilir (K2, K4, K11, dan K12),
- **Saya ingin** mengakses dokumen spesifikasi kontrak REST API (`GET /api/v1/docs/openapi.yaml`) serta mengambil data contoh terstruktur (`GET /api/v1/mock/donations`) berdasarkan skenario uji dan *scope* akses,
- **Sehingga** integrasi antara K1 dan subsistem hilir dapat diuji dan diselaraskan lebih awal dengan struktur *payload*, kode status HTTP, dan aturan UU PDP yang konsisten.

---

## Acceptance Criteria (Given–When–Then)

### AC-PD-08.1 — Pengambilan Spesifikasi Kontrak OpenAPI v1.1 Berhasil
- **Given** dokumen spesifikasi OpenAPI v1.1 (OAS 3.0.3) tersedia pada layanan K1,
- **When** pemanggil atau pengembang mengakses endpoint dokumentasi / spesifikasi kontrak (`GET /api/v1/docs/openapi.yaml`),
- **Then** sistem K1 mengembalikan kode status `HTTP 200 OK` berisi definisi *endpoint* `GET /api/v1/donations`, parameter *query*, skema respons, dan definisi error standar yang sinkron dengan kontrak sistem.

### AC-PD-08.2 — Pengambilan Mock Data Sesuai Skenario Uji
- **Given** konsumen atau penguji mengirim permintaan ke `GET /api/v1/mock/donations` dengan parameter `scenario` yang valid (`standard`, `full_pdp`, `anonymous`, `reversed`, atau `empty_state`) serta `count` yang valid,
- **When** sistem K1 memproses permintaan *mock*,
- **Then** sistem K1 mengembalikan kode status `HTTP 200 OK` berisi *payload* JSON sintetis yang merepresentasikan skenario tersebut (termasuk kasus anonim `"Hamba Allah"`, transaksi *reversal*, atau daftar kosong) dengan label/penanda data contoh.

### AC-PD-08.3 — Penolakan Parameter Mock yang Tidak Valid
- **Given** pemanggil mengirimkan nilai `scenario` di luar daftar yang diizinkan atau `count` di luar rentang yang diperbolehkan (`1` s.d. `100`),
- **When** sistem K1 memvalidasi parameter permintaan *mock*,
- **Then** sistem K1 menolak permintaan dengan kode status `HTTP 400 Bad Request` dan menjelaskan parameter yang tidak valid beserta nilai/aturan yang diizinkan.

---

## Catatan Antarmuka (UI Mockup)
- Referensi tampilan antarmuka dokumentasi kontrak dan simulator *mock data* tersedia di `ui-mockup/ui-mockup-kontrak-openapi-mock-hilir.jpg`.
