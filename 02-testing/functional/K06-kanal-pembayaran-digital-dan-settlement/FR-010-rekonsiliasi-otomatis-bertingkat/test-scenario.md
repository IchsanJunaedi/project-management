# Test Scenario & Test Case: FR-010 - Rekonsiliasi Otomatis Bertingkat

## Informasi Dokumen
- **Modul:** K06 - Kanal Pembayaran Digital dan Settlement
- **Functional Requirement:** FR-010 (Rekonsiliasi Otomatis Bertingkat)
- **Tipe Pengujian:** Functional Testing

## Daftar Test Case

| ID | Skenario Pengujian | Tipe | Langkah Pengujian | Data Uji | Hasil yang Diharapkan | Status |
|---|---|---|---|---|---|---|
| TC-010-01 | Pencocokan Tahap 1 berhasil via kode rujukan | Positif | 1. Jalankan proses Rekonsiliasi Otomatis.<br>2. Gunakan data transaksi dengan kode rujukan yang sama persis di kedua sumber. | Ref: TXN-20261201-001, Nominal: Rp 500.000 | Transaksi langsung ditandai **Tercocokkan** pada Tahap 1 (kode rujukan). | Belum Diuji |
| TC-010-02 | Pencocokan Tahap 2 berhasil via nominal & toleransi tanggal | Positif | 1. Jalankan proses Rekonsiliasi Otomatis.<br>2. Gunakan data transaksi tanpa kode rujukan cocok, tetapi nominal sama dan tanggal masih dalam batas toleransi. | Nominal: Rp 250.000, selisih tanggal: 1 hari | Transaksi tidak cocok di Tahap 1, lanjut ke Tahap 2, lalu berhasil ditandai **Tercocokkan**. | Belum Diuji |
| TC-010-03 | Transaksi tidak cocok di kedua tahap | Negatif | 1. Jalankan proses Rekonsiliasi Otomatis.<br>2. Gunakan data transaksi dengan kode rujukan tidak ditemukan dan nominal/tanggal di luar toleransi. | Nominal sistem: Rp 100.000, mutasi: Rp 98.500 | Transaksi gagal dicocokkan dan otomatis masuk ke Daftar Transaksi Berselisih (FR-011). | Belum Diuji |

