# Field Validation — FR-005 (Pengecekan Status Manual)

| Nama Field | Tipe Data | Wajib | Aturan Validasi | Pesan Error |
| :--- | :--- | :--- | :--- | :--- |
| `transaction_id` | UUID | Ya | Transaksi harus ada dan berstatus `PENDING` | Transaksi sudah berstatus final atau tidak ditemukan |
| `requested_by` | UUID | Ya | Pengguna memiliki peran `STAF_KEUANGAN` atau `ADMIN` | Akses ditolak untuk pengecekan manual |

## Aturan Perilaku
Aturan di bawah ini bukan isian dari pengguna, tetapi menentukan perilaku layar dan proses.

| Kode | Aturan | Perilaku | Layar |
| :--- | :--- | :--- | :--- |
| B-01 | Tombol **Cek Status ke Gateway** hanya tampil bila status `PENDING` dan peran `STAF_KEUANGAN` atau `ADMIN` | Di luar kondisi itu tombol disembunyikan | 01, 03, 05 |
| B-02 | Batas tunggu respons Artivisi | 10 detik. Selama menunggu, tombol nonaktif | 02 |
| B-03 | Respons Artivisi diterima | Status lokal diperbarui sesuai respons terbaru | 03 |
| B-04 | Tidak ada respons dalam 10 detik | Pesan batas waktu ditampilkan. Status data tidak diubah | 04 |
| B-05 | Validasi gagal (`transaction_id` atau `requested_by`) | Tidak ada panggilan ke Artivisi. Status tidak diubah | 05 |

## Pesan untuk Pengguna
| Kondisi | Jenis | Teks | Layar |
| :--- | :--- | :--- | :--- |
| Pengecekan berjalan | Informasi | Sedang menghubungi Artivisi. Mohon tunggu, jawaban ditunggu maksimal 10 detik. | 02 |
| Status berhasil diperbarui | Berhasil (hilang sendiri) | Status transaksi diperbarui menjadi Berhasil sesuai data terbaru dari Artivisi. | 03 |
| Timeout | Peringatan (tetap sampai ditutup) | Artivisi tidak merespons dalam 10 detik. Status transaksi tidak diubah. Coba cek lagi beberapa saat lagi. | 04 |
| `transaction_id` tidak valid | Galat (tetap sampai ditutup) | Pengecekan tidak dapat dilakukan. Transaksi sudah berstatus final atau tidak ditemukan. Halaman telah diperbarui dengan data terbaru. | 05 |
| `requested_by` tidak berhak | Galat | Akses ditolak untuk pengecekan manual | — |

Catatan: kalimat pada kolom **Pesan Error** di tabel pertama adalah teks baku dari BA. Pesan layar 05 memakai teks yang sama, ditambah langkah lanjutan sesuai Panduan UI bab 7.
