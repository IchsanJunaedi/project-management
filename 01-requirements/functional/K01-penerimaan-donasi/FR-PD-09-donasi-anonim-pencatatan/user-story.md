# User Story — FR-PD-09: Donasi Anonim — Pencatatan

## Informasi Umum
- **ID Kebutuhan:** FR-PD-09
- **Folder Target:** `FR-PD-09-donasi-anonim-pencatatan`
- **Nama Fitur:** Donasi Anonim — Pencatatan
- **Modul / Subsistem:** K1 — Penerimaan Donasi (Kelompok 1)
- **Prioritas MoSCoW:** Must Have / Privasi & UU PDP
- **ID Elemen BPMN Terkait:** `Task_PD09_01_ValidateAnonFields`, `Task_PD09_02_ApplyAnonymousPolicy`, `Task_PD09_03_PersistDonationRecord`
- **Ketergantungan Hilir:** K2 (Akun Donatur & Bukti Donasi), K4 (Kepatuhan Syariah), K11 (Laporan Penghimpunan), K12 (Portal Transparansi Publik)

---

## User Story

### US-PD-09.1 — Pencatatan Transaksi Donasi Anonim ("Hamba Allah")
- **Sebagai** donatur atau staf penerima donasi yang berwenang,
- **Saya ingin** mencatat transaksi donasi dengan opsi anonimitas aktif (`is_anonymous = true`) sehingga identitas pribadi donatur tidak dipublikasikan dan ditampilkan sebagai `"Hamba Allah"` sambil tetap menyimpan catatan transaksi yang valid dan dapat ditelusuri secara audit internal,
- **Sehingga** privasi donatur terjaga sesuai prinsip UU PDP dan kebutuhan transparansi publik (`K12`) tanpa mengorbankan akuntabilitas pencatatan dana (`K1`, `K4`, `K11`).

---

## Acceptance Criteria (Given–When–Then)

### AC-PD-09.1 — Pencatatan Donasi Anonim Berhasil
- **Given** pengguna atau staf mengisi nominal donasi yang valid, memilih kategori/program dan kanal transaksi, serta mengaktifkan opsi donasi anonim (`is_anonymous = true`),
- **When** data donasi dikirim dan diproses oleh sistem K1,
- **Then** sistem K1 menyimpan transaksi dengan flag `is_anonymous = true`, menetapkan tampilan nama publik/ringkas menjadi `"Hamba Allah"`, menghasilkan `reference_id` (UUID v7), dan mengembalikan konfirmasi pencatatan yang berhasil beserta ringkasan bukti dan riwayat pencatatan.

### AC-PD-09.2 — Penyamaran / Penghapusan Data Identitas Pribadi pada Tampilan & Output Non-Full-Scope
- **Given** sebuah transaksi dicatat dengan `is_anonymous = true`,
- **When** transaksi ditampilkan pada antarmuka publik/ringkasan atau dikirimkan ke subsistem hilir di luar hak akses penuh (`donations:read:full`),
- **Then** sistem K1 tidak mengekspos nama asli, email, maupun nomor telepon donatur pada keluaran publik/ringkasan dan menggantinya dengan `"Hamba Allah"` / nilai tersamar sesuai aturan `FR-PD-05`.

### AC-PD-09.3 — Validasi Input Wajib Saat Pencatatan Donasi Anonim
- **Given** pengguna atau staf mengaktifkan opsi anonim namun mengirimkan nominal tidak valid (`<= 0` atau non-numerik) atau tidak memilih kategori/program/kanal yang sah,
- **When** sistem memvalidasi formulir atau *payload* pencatatan,
- **Then** sistem menolak pencatatan dengan pesan kesalahan validasi yang jelas (`HTTP 400`) dan tidak menyimpan data transaksi yang tidak valid.

---

## Catatan Antarmuka (UI Mockup)
- Referensi tampilan antarmuka pencatatan donasi anonim tersedia di folder `ui-mockup/`:
  - `ui-mockup-form-donasi-anonim.png`
  - `ui-mockup-konfirmasi-donasi-anonim.png`
