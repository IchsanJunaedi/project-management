# TS-KZKS-11: Pengujian Log Audit Perubahan Parameter

| Atribut | Keterangan |
|---|---|
| ID Skenario Uji | `TS-KZKS-11` |
| FR Terkait | `FR-KZKS-11` |
| Aktor | Admin |
| Use Case | `UC-10` |
| Business Requirement | `BR-04` |
| Metode Verifikasi | T, I (Uji & Inspeksi) |
| Acuan | `SRS_calkulator_Zakat_dan_Ketaatan_Syariah_v1.0.md` (Bagian 3.2.2 &amp; 4) |

## Daftar Kasus Uji

| ID Kasus | Jenis | Prasyarat (Given) | Langkah Pengujian (When) | Hasil yang Diharapkan (Then) |
|---|---|---|---|---|
| `TC-11.1` | Positif (Pencatatan otomatis saat perubahan parameter) | Admin login dan mengubah harga emas melalui `FR-KZKS-03`. | Buka halaman Log Audit setelah menyimpan perubahan. | Entri log baru tampil memuat pelaku, waktu, parameter, nilai lama, nilai baru, tanggal berlaku, dan alasan. |
| `TC-11.2` | Integritas log (Tidak dapat diubah/dihapus) | Terdapat entri pada Log Audit. | Periksa UI log audit dan kirim permintaan `PUT`/`PATCH`/`DELETE` langsung ke API log audit. | UI tidak menyediakan tombol ubah/hapus dan permintaan langsung ditolak oleh server. |
| `TC-11.3` | Negatif (Filter rentang tanggal terbalik) | Admin di halaman Log Audit. | Pilih tanggal awal setelah tanggal akhir lalu terapkan filter. | Sistem menolak dengan pesan `Tanggal akhir tidak boleh sebelum tanggal awal`. |
