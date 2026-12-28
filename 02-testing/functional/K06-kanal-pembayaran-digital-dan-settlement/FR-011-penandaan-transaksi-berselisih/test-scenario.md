# Test Scenario & Test Case: FR-011 - Penandaan Transaksi Berselisih

## Informasi Dokumen
- **Modul:** K06 - Kanal Pembayaran Digital dan Settlement
- **Functional Requirement:** FR-011 (Penandaan Transaksi Berselisih)
- **Tipe Pengujian:** Functional Testing

## Daftar Test Case

| ID | Skenario Pengujian | Tipe | Langkah Pengujian | Data Uji | Hasil yang Diharapkan | Status |
|---|---|---|---|---|---|---|
| TC-011-01 | Klasifikasi otomatis dugaan penyebab selisih | Positif | 1. Buka halaman Daftar Transaksi Berselisih setelah rekonsiliasi selesai.<br>2. Periksa label/keterangan dugaan penyebab pada transaksi yang tidak cocok. | Data transaksi berselisih nominal & data hanya ada di salah satu sisi | Sistem menampilkan klasifikasi dugaan penyebab selisih (misal: selisih nominal, potongan biaya, atau tidak ditemukan pasangan). | Belum Diuji |
| TC-011-02 | Tampilkan daftar transaksi berselisih | Positif | 1. Akses menu Daftar Transaksi Berselisih sebagai Staf Keuangan.<br>2. Lakukan filter berdasarkan status atau penyebab selisih. | Akun Staf Keuangan | Seluruh transaksi tidak cocok tampil lengkap dengan informasi nominal, tanggal, kode rujukan, dan status tindak lanjut. | Belum Diuji |
| TC-011-03 | Tindak lanjut staf keuangan pada transaksi berselisih | Positif | 1. Pilih salah satu transaksi berselisih.<br>2. Tambahkan catatan/status tindak lanjut lalu simpan. | Catatan: "Menunggu konfirmasi bank" | Status tindak lanjut dan catatan berhasil tersimpan serta terbarui di daftar transaksi berselisih. | Belum Diuji |

