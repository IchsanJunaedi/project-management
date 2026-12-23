# User Story — FR-PD-07: Koreksi dan Pembatalan Donasi via Transaksi Pembalik (Reversal)

## Informasi Umum
- **ID Kebutuhan:** `FR-PD-07`
- **Modul / Kelompok:** `K01` — Penerimaan Donasi (Baitulmal Tazkia)
- **Judul Kebutuhan:** Koreksi dan Pembatalan Donasi via Transaksi Pembalik (Reversal)
- **Referensi UI Mockup:** `ui-mockup/ui-mockup-koreksi-dan-pembatalan-donasi-reversal.png`

## User Story
> **Sebagai** Staf Berwenang atau Admin Penerimaan Donasi,  
> **Saya ingin** melakukan koreksi nominal/detail atau pembatalan transaksi donasi melalui pembuatan transaksi pembalik (*reversal*) tanpa menghapus catatan transaksi aslinya,  
> **Sehingga** kesalahan pencatatan atau pembatalan donasi tetap dapat dipertanggungjawabkan secara akuntansi dan audit dengan jejak transaksi yang utuh.

## Acceptance Criteria

### AC-01: Pembatalan Penuh Donasi via Transaksi Pembalik (`FULL_REVERSAL`)
- **Given** staf berwenang berada pada halaman **Koreksi dan pembatalan donasi via transaksi pembalik (reversal)** (`ui-mockup/ui-mockup-koreksi-dan-pembatalan-donasi-reversal.png`) dan memilih transaksi donasi yang sah untuk dibatalkan
- **When** staf memilih jenis aksi **Pembatalan penuh (Reversal)** dan mengisi alasan pembatalan yang valid
- **Then** sistem membuat entri transaksi pembalik bernilai pembalik penuh, memperbarui status transaksi asal menjadi `REVERSED` tanpa menghapus data aslinya, dan menampilkan ringkasan transaksi pembalik.

### AC-02: Koreksi Selisih / Nilai Donasi via Transaksi Pembalik (`PARTIAL_REVERSAL / CORRECTION`)
- **Given** terdapat transaksi donasi dengan kesalahan pencatatan nominal atau detail yang perlu dikoreksi
- **When** staf mengajukan transaksi pembalik koreksi dengan nominal koreksi yang valid dan alasan yang jelas
- **Then** sistem mencatat transaksi pembalik terkait nomor referensi transaksi asal dan memperbarui status/nilai efektif transaksi sesuai aturan yang berlaku.

### AC-03: Penolakan Reversal Tidak Valid atau Melebihi Batas
- **Given** transaksi asal tidak ditemukan, sudah dibatalkan penuh sebelumnya, nominal reversal melebihi nilai transaksi asal, atau alasan reversal dikosongkan
- **When** staf mengirimkan pengajuan reversal
- **Then** sistem menolak pemrosesan reversal dan menampilkan pesan validasi yang jelas tanpa mengubah data transaksi asal.

### AC-04: Pelestarian Jejak Audit (Non-Destructive)
- **Given** sebuah transaksi pembalik telah berhasil diproses
- **When** riwayat transaksi atau log audit diperiksa
- **Then** transaksi asal, transaksi pembalik, waktu pemrosesan, alasan, dan identitas staf pelaksana tetap tersimpan dan dapat ditelusuri.

## Keterkaitan Alur
- Mengacu pada diagram proses `bpmn.xml` dan aturan validasi field pada `field-validation.md`.
- Terhubung erat dengan pencatatan log audit koreksi/reversal (`FR-PD-10`) serta penelusuran transaksi berdasarkan kode referensi (`FR-PD-02`) dan kanal pencatatan (`FR-PD-01`).