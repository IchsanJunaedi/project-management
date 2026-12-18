# User Story — FR-PD-05: Pengiriman Data Donasi Terkonfirmasi ke Subsistem Hilir

## Informasi Umum
- **ID Kebutuhan:** FR-PD-05
- **Folder Target:** `FR-PD-05-pengiriman-data-donasi-terkonfirmasi-ke-subsistem-hilir`
- **Nama Fitur:** Pengiriman Data Donasi Terkonfirmasi ke Subsistem Hilir
- **Modul / Subsistem:** K1 — Penerimaan Donasi (Kelompok 1)
- **Prioritas MoSCoW:** Must Have
- **ID Elemen BPMN Terkait:** `Task_PD05_01_ValidateAuth`, `Task_PD05_02_ValidateQuery`, `Task_PD05_03_QueryConfirmedDonations`, `Task_PD05_04_ApplyScopeFilter`, `Task_PD05_05_FormatResponse`
- **Ketergantungan Hilir:** K2 (Akun Donatur & Bukti Donasi), K4 (Kepatuhan Syariah & Pemisahan Dana), K11 (Laporan Penghimpunan & Tutup Periode), K12 (Portal Transparansi Publik)

---

## User Story

### US-PD-05.1 — Pengambilan Data Donasi Terkonfirmasi oleh Subsistem Hilir
- **Sebagai** sistem hilir yang terotorisasi (K2, K4, K11, dan K12),
- **Saya ingin** mengambil data transaksi donasi yang telah terkonfirmasi beserta nomor rujukan unik, peruntukan, catatan pembalik (*reversal*), dan data kontak (sesuai hak akses) melalui kontrak REST API (`GET /api/v1/donations`),
- **Sehingga** setiap subsistem hilir dapat menerbitkan bukti donasi, memisahkan saldo syariah, menyusun laporan penghimpunan, dan menampilkan transparansi publik secara akurat tanpa mengakses database K1 secara langsung.

---

## Acceptance Criteria (Given–When–Then)

### AC-PD-05.1 — Pengambilan Daftar Donasi Terkonfirmasi Berhasil
- **Given** sistem hilir memiliki token autentikasi yang sah dan memiliki *scope* akses yang sesuai, serta terdapat catatan donasi berstatus `CONFIRMED` pada rentang waktu yang diminta,
- **When** sistem hilir mengirimkan permintaan `GET /api/v1/donations` dengan parameter periode yang valid (`from` dan `to`),
- **Then** sistem K1 mengembalikan kode status `HTTP 200 OK` dalam waktu respons <= 500 ms (untuk maksimum 100 data per halaman) berisi daftar donasi berstatus `CONFIRMED`, lengkap dengan `reference_id` (UUID v7), nominal, peruntukan, kanal, waktu konfirmasi, dan informasi catatan pembalik (*reversal*) apabila ada.

### AC-PD-05.2 — Pembatasan Data Pribadi untuk Subsistem Publik (UU PDP)
- **Given** sistem hilir mengakses API menggunakan kredensial milik **K12 (Portal Transparansi Publik)** atau donasi ditandai sebagai anonim (`is_anonymous = true`),
- **When** sistem K1 menyusun *payload* respons untuk permintaan `GET /api/v1/donations`,
- **Then** sistem K1 menghapus seluruh atribut identitas pribadi donatur (`donor_name`, `donor_email`, `donor_phone`) dari respons dan mengganti tampilan nama publik menjadi `"Hamba Allah"` atau `null` sesuai *scope* konsumen API.

### AC-PD-05.3 — Penolakan Permintaan Tanpa Token atau Tanpa Hak Akses
- **Given** pemanggil API tidak menyertakan header `Authorization: Bearer <token>`, menggunakan token yang kedaluwarsa, atau tidak memiliki *role/scope* konsumen API donasi,
- **When** pemanggil mengirim permintaan ke endpoint `GET /api/v1/donations`,
- **Then** sistem K1 menolak permintaan sebelum mengakses database dan mengembalikan kode status `HTTP 401 Unauthorized` (token tidak sah/kosong) atau `HTTP 403 Forbidden` (tidak berwenang) dengan format pesan error standar JSON.

### AC-PD-05.4 — Penolakan Parameter Query Tidak Valid
- **Given** sistem hilir memiliki token yang sah namun mengirimkan format tanggal salah, rentang tanggal `from` lebih besar dari `to`, atau nilai `limit` melebihi batas maksimum (100),
- **When** sistem K1 memvalidasi parameter *query*,
- **Then** sistem K1 menolak permintaan dan mengembalikan kode status `HTTP 400 Bad Request` dengan pesan kesalahan terstruktur yang menyebutkan nama parameter dan aturan format yang benar.

### AC-PD-05.5 — Penyertaan Catatan Pembalik (*Reversal*) pada Data Koreksi
- **Given** sebuah transaksi donasi terkonfirmasi telah dikoreksi atau dibatalkan melalui catatan pembalik (*reversal*) oleh staf berwenang,
- **When** sistem hilir mengambil data donasi pada periode tersebut melalui `GET /api/v1/donations`,
- **Then** sistem K1 menyertakan objek/referensi `reversal_reference_id` dan status koreksi pada *payload* tanpa mengubah nominal transaksi asal secara diam-diam.

---

## Catatan Antarmuka (Non-UI)
- Fitur ini merupakan layanan **API-to-API** (tidak memiliki antarmuka web pengguna akhir). Direktori `ui-mockup/` untuk FR ini berisi tampilan kontrol integrasi API, kontrak endpoint, serta pratinjau payload JSON.
