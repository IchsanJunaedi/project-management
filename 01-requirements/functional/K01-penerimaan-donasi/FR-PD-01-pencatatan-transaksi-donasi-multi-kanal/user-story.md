# User Story — FR-PD-01: Pencatatan Transaksi Donasi Multi-Kanal

## Informasi Umum
- **ID Kebutuhan:** `FR-PD-01`
- **Modul / Kelompok:** `K01` — Penerimaan Donasi (Baitulmal Tazkia)
- **Judul Kebutuhan:** Pencatatan Transaksi Donasi Multi-Kanal
- **Referensi UI Mockup:** `ui-mockup/ui-mockup-pencatatan-transaksi-donasi-multi-kanal.png`

## User Story
> **Sebagai** Donatur atau Staf Penerimaan Donasi,  
> **Saya ingin** mencatat transaksi donasi yang masuk melalui berbagai kanal pembayaran (seperti Transfer Bank/VA, QRIS, E-Wallet, maupun Tunai/Counter) ke dalam satu struktur data transaksi yang terstandar,  
> **Sehingga** seluruh penerimaan donasi dari kanal berbeda tercatat secara konsisten, mudah dilacak, dan dapat diproses pada alur verifikasi, pelaporan, maupun integrasi hilir.

## Acceptance Criteria

### AC-01: Pencatatan Transaksi Donasi Multi-Kanal Berhasil
- **Given** pengguna berada pada halaman **Pencatatan transaksi donasi multi-kanal** (`ui-mockup/ui-mockup-pencatatan-transaksi-donasi-multi-kanal.png`) dan telah mengisi program donasi, nominal donasi yang valid, serta memilih kanal pembayaran
- **When** pengguna menekan tombol **Catat transaksi donasi**
- **Then** sistem memvalidasi data transaksi, menormalkan informasi kanal, menyimpan transaksi ke basis data, dan menampilkan ringkasan transaksi yang baru dicatat.

### AC-02: Dukungan Atribut Spesifik per Kanal Pembayaran
- **Given** pengguna memilih kanal pembayaran tertentu (misalnya `Transfer Bank / VA`, `QRIS`, `E-Wallet`, atau `Tunai / Counter`)
- **When** data pelengkap kanal (seperti nomor referensi/bukti bayar atau kode kanal) dimasukkan
- **Then** sistem memvalidasi kesesuaian field kanal tersebut dan menyimpannya bersama detail transaksi utama.

### AC-03: Penolakan Transaksi dengan Data Tidak Lengkap atau Tidak Valid
- **Given** pengguna mengosongkan field wajib atau memasukkan nominal/referensi yang tidak valid
- **When** pengiriman pencatatan dilakukan
- **Then** sistem menolak penyimpanan transaksi baru dan menampilkan pesan validasi yang jelas pada field terkait.

### AC-04: Penelusuran & Konsistensi Data Lintas Kanal
- **Given** transaksi donasi dari beberapa kanal berbeda telah tercatat di sistem
- **When** staf membuka daftar atau ringkasan transaksi donasi
- **Then** setiap transaksi menampilkan informasi kanal asal, nominal, program, waktu pencatatan, dan status transaksi secara seragam.

## Keterkaitan Alur
- Mengacu pada diagram proses `bpmn.xml` dan aturan validasi field pada `field-validation.md`.
- Menjadi fondasi pencatatan transaksi di modul `K01` yang terhubung dengan penerbitan kode referensi (`FR-PD-02`), validasi status/peruntukan program (`FR-PD-06`), pengiriman data ke subsistem hilir (`FR-PD-05`), pencatatan donasi anonim (`FR-PD-09`), dan log audit koreksi/reversal (`FR-PD-10`).