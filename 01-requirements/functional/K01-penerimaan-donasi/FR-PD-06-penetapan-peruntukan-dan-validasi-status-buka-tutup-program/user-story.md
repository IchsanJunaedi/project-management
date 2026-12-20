# User Story — FR-PD-06: Penetapan Peruntukan dan Validasi Status Buka/Tutup Program

## Informasi Umum
- **ID Kebutuhan:** `FR-PD-06`
- **Modul / Kelompok:** `K01` — Penerimaan Donasi (Baitulmal Tazkia)
- **Judul Kebutuhan:** Penetapan Peruntukan dan Validasi Status Buka/Tutup Program
- **Referensi UI Mockup:** `ui-mockup/ui-mockup-penetapan-peruntukan-dan-status-program.png`

## User Story
> **Sebagai** Donatur atau Staf Penerimaan Donasi,  
> **Saya ingin** sistem menetapkan peruntukan donasi secara jelas dan memvalidasi apakah program donasi sedang dibuka atau ditutup sebelum transaksi diproses lebih lanjut,  
> **Sehingga** dana donasi hanya masuk ke program yang aktif dan peruntukannya sesuai dengan kebijakan penyaluran serta akad yang berlaku.

## Acceptance Criteria

### AC-01: Penetapan Peruntukan Berhasil pada Program Terbuka
- **Given** pengguna berada pada halaman **Penetapan peruntukan dan validasi status program** (`ui-mockup/ui-mockup-penetapan-peruntukan-dan-status-program.png`) dan memilih program donasi berstatus `BUKA` (`OPEN`) beserta peruntukan yang diizinkan
- **When** pengguna menyimpan atau melanjutkan pilihan program dan peruntukan
- **Then** sistem memvalidasi status buka/tutup program serta kesesuaian peruntukan, lalu menetapkan peruntukan dan *snapshot* status program pada transaksi donasi.

### AC-02: Penolakan Donasi pada Program Ditutup / Berakhir / Kuota Penuh
- **Given** pengguna memilih atau mengajukan donasi pada program yang statusnya `TUTUP` (`CLOSED`), melewati masa berlaku (`EXPIRED`), atau mencapai batas kuota (`QUOTA_FULL`)
- **When** sistem melakukan validasi status program
- **Then** sistem menolak pengajuan donasi pada program tersebut, menandai status program secara jelas di antarmuka, dan mengarahkan pengguna untuk memilih program lain yang sedang dibuka.

### AC-03: Validasi Kesesuaian Peruntukan dengan Program / Akad
- **Given** pengguna memilih peruntukan atau sub-pos donasi tertentu
- **When** peruntukan tersebut tidak tersedia atau tidak sesuai dengan jenis akad/kategori program yang dipilih
- **Then** sistem menolak pilihan peruntukan dan menampilkan pesan validasi agar pengguna memilih peruntukan yang valid.

### AC-04: Konsistensi Status Saat Penutupan Mendadak
- **Given** program donasi ditutup oleh pengelola/sistem tepat sebelum transaksi diselesaikan
- **When** validasi akhir dijalankan di sisi server
- **Then** sistem tetap memberlakukan status terbaru program (`TUTUP`) dan menolak penerbitan transaksi baru pada program yang telah ditutup.

## Keterkaitan Alur
- Mengacu pada diagram proses `bpmn.xml` dan aturan validasi atribut pada `field-validation.md`.
- Hasil penetapan peruntukan dan status validasi program menjadi prasyarat sebelum penerbitan kode referensi (`FR-PD-02`) dan pengiriman data donasi terkonfirmasi ke subsistem hilir (`FR-PD-05`).
