# User Story — FR-ADBD-010 Log Audit Penyatuan Akun

## Deskripsi
Sebagai **petugas/admin pengelola akun donatur**, saya ingin melihat jejak audit penyatuan donasi ke akun, pembatalan penyatuan, dan pemutusan relasi saat penghapusan akun, sehingga setiap perubahan dapat ditelusuri dan dipertanggungjawabkan.

## Kriteria penerimaan
1. Sistem mencatat setiap aktivitas penyatuan donasi ke akun donatur.
2. Sistem mencatat pembatalan penyatuan beserta alasan pembatalannya.
3. Sistem mencatat pemutusan relasi donasi dengan akun ketika proses penghapusan akun dilakukan.
4. Setiap catatan memiliki waktu aktivitas, jenis aktivitas, identitas akun/objek terkait, pelaku, dan alasan atau keterangan.
5. Petugas yang memiliki hak akses dapat melihat daftar log audit.
6. Petugas dapat memfilter log berdasarkan rentang tanggal, jenis aktivitas, dan ID donatur.
7. Petugas dapat membuka detail catatan untuk melihat informasi aktivitas secara lebih lengkap.
8. Catatan audit yang sudah tersimpan tidak dapat diubah atau dihapus melalui antarmuka operasional biasa.
9. Jika data log tidak ditemukan, sistem menampilkan kondisi kosong yang informatif.
10. Jika pencatatan gagal, sistem menampilkan pesan kegagalan dan mencatat error teknis melalui mekanisme pemantauan sistem.

## Alur utama
1. Petugas membuka menu **Log Audit**.
2. Sistem menampilkan daftar aktivitas audit terbaru.
3. Petugas menerapkan filter pencarian.
4. Sistem menampilkan catatan yang sesuai.
5. Petugas memilih **Detail** pada salah satu catatan.
6. Sistem menampilkan rincian aktivitas, termasuk waktu, pelaku, objek terdampak, jenis aktivitas, dan alasan.

## Alur alternatif
- **Data kosong:** sistem menampilkan pesan bahwa tidak ada log yang sesuai dengan filter.
- **Akses tidak berwenang:** sistem menolak akses dan menampilkan pesan bahwa pengguna tidak memiliki izin.
- **Pencatatan gagal:** sistem memberi notifikasi kegagalan; aktivitas bisnis tidak boleh dianggap berhasil tercatat sebagai audit bila penyimpanan log belum terkonfirmasi.

## Batasan
Fitur ini berfokus pada pencatatan dan penelusuran audit di sisi Kelompok 2. Proses bisnis penyatuan donasi sendiri mengikuti aturan verifikasi identitas dan penyatuan yang ditetapkan pada fitur terkait.
