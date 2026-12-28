# Test Scenario & Test Case: FR-009 - Pencegahan Duplikasi File Impor

## Informasi Dokumen
- **Modul:** K06 - Kanal Pembayaran Digital dan Settlement
- **Functional Requirement:** FR-009 (Pencegahan Duplikasi File Impor)
- **Tipe Pengujian:** Functional Testing

## Daftar Test Case

| ID | Skenario Pengujian | Tipe | Langkah Pengujian | Data Uji | Hasil yang Diharapkan | Status |
|---|---|---|---|---|---|---|
| TC-009-01 | Unggah file laporan settlement baru (unik) | Positif | 1. Masuk ke menu Impor Settlement.<br>2. Pilih file CSV/Excel yang belum pernah diunggah.<br>3. Klik **Unggah**. | settlement_2026-12-01.csv (SHA-256 baru) | Sistem menghitung checksum SHA-256 & cek rentang tanggal, tidak ditemukan duplikasi, file berhasil disimpan dan lanjut proses impor. | Belum Diuji |
| TC-009-02 | Unggah file dengan isi sama persis (duplikat checksum) | Negatif | 1. Masuk ke menu Impor Settlement.<br>2. Unggah ulang file yang sama persis dengan TC-009-01 (meski nama file diubah).<br>3. Klik **Unggah**. | settlement_copy.csv (SHA-256 identik) | Sistem mendeteksi duplikasi checksum, menolak unggahan, dan menampilkan pesan peringatan file duplikat. | Belum Diuji |
| TC-009-03 | Unggah file berbeda tetapi memiliki rentang tanggal tumpang tindih | Negatif | 1. Unggah file baru dengan isi berbeda.<br>2. Rentang tanggal transaksi beririsan dengan file yang sudah berhasil diimpor.<br>3. Klik **Unggah**. | File periode 2026-12-01 s.d. 2026-12-05 | Sistem mendeteksi tumpang tindih rentang tanggal dan menampilkan peringatan kepada pengguna sebelum memproses impor. | Belum Diuji |

