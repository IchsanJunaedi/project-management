# User Story — FR-PD-02: Penerbitan Kode Referensi Donasi Unik

## Informasi Umum
- **ID Kebutuhan:** `FR-PD-02`
- **Modul / Kelompok:** `K01` — Penerimaan Donasi (Baitulmal Tazkia)
- **Judul Kebutuhan:** Penerbitan Kode Referensi Donasi Unik
- **Referensi UI Mockup:** `ui-mockup/ui-mockup-penerbitan-kode-referensi-donasi-unik.png`

## User Story
> **Sebagai** Donatur atau Staf Penerimaan Donasi,  
> **Saya ingin** sistem menerbitkan satu kode referensi donasi yang unik secara otomatis untuk setiap pengajuan donasi baru,  
> **Sehingga** setiap transaksi donasi memiliki identitas pelacakan yang tunggal, tidak tertukar saat pembayaran maupun verifikasi, dan siap direkonsiliasi ke subsistem hilir.

## Acceptance Criteria

### AC-01: Penerbitan Kode Referensi Unik Berhasil
- **Given** pengguna berada pada halaman **Penerbitan kode referensi donasi unik** (`ui-mockup/ui-mockup-penerbitan-kode-referensi-donasi-unik.png`) dan telah memilih program donasi, nominal valid, serta kanal pembayaran
- **When** pengguna menekan tombol **Terbitkan kode referensi**
- **Then** sistem menghasilkan kode referensi unik (format `DON-YYYYMMDD-XXXXXX`), menyimpannya dengan status awal `PENDING`, menetapkan waktu terbit dan batas waktu berlaku (`24 jam`), serta menampilkannya pada panel **Hasil kode referensi**.

### AC-02: Jaminan Keunikan & Penanganan Benturan (Collision)
- **Given** proses pembangkitan kode referensi berjalan pada permintaan bersamaan (*concurrent requests*)
- **When** kandidat kode yang dihasilkan kebetulan sama dengan kode yang sudah tersimpan di basis data
- **Then** sistem secara otomatis mengulang pembangkitan kode (maksimal `5` percobaan) hingga mendapatkan kode yang benar-benar unik sebelum menyimpan transaksi.

### AC-03: Salin Kode Referensi & Informasi Kedaluwarsa
- **Given** kode referensi unik sudah ditampilkan pada panel **Hasil kode referensi**
- **When** pengguna menekan tombol **Salin kode**
- **Then** teks kode referensi tersalin ke clipboard perangkat dan pengguna dapat melihat waktu terbit, batas waktu berlaku (*Berlaku hingga*), nominal, metode pembayaran, serta catatan penggunaan kode.

### AC-04: Penolakan Input Tidak Valid
- **Given** pengguna belum memilih program donasi, mengisi nominal kurang dari batas minimum (`Rp10.000`), atau tidak memilih kanal pembayaran
- **When** pengguna menekan tombol **Terbitkan kode referensi**
- **Then** sistem tidak menerbitkan kode baru dan menampilkan pesan kesalahan validasi pada field terkait.

## Keterkaitan Alur
- Mengacu pada diagram proses `bpmn.xml` dan aturan validasi atribut pada `field-validation.md`.
- Kode referensi yang diterbitkan menjadi kunci referensi utama pada proses konfirmasi pembayaran, pengiriman data donasi terkonfirmasi ke subsistem hilir (`FR-PD-05`), pencatatan donasi anonim (`FR-PD-09`), dan log audit koreksi/reversal (`FR-PD-10`).
