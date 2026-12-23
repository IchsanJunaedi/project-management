# Test Skenario FR-KZKS-09 — Pengelolaan Konten Dasar Hukum

| Item | Keterangan |
|---|---|
| FR | FR-KZKS-09 |
| Dasar | `user-story.md` (acceptance criteria) dan `field-validation.md` (kode pesan) di folder yang sama |
| Jenis uji | P = positif, N = negatif, B = batas nilai |
| Status awal | Belum diuji |

## Prasyarat

- Aplikasi berjalan dan akun **Admin** sudah login (bergantung pada FR-KZKS-08).
- Tersedia minimal satu akun non-Admin (Muzaki) untuk uji hak akses.
- Ada data awal: satu konten Aktif untuk jenis zakat Penghasilan, dan satu konten Aktif lain untuk jenis zakat Tabungan.

## Skenario

| ID | Jenis | Skenario dan langkah | Data uji | Hasil yang diharapkan | Ref. | Hasil aktual | Status |
|---|---|---|---|---|---|---|---|
| TS-09-01 | P | Buka halaman Konten Dasar Hukum. Pilih **Tambah Konten**, isi form lalu **Simpan**. | Judul `[Contoh] Uji Tambah`, kategori Fatwa MUI, jenis Penghasilan, referensi `REF-UJI-01`, isi 20 karakter atau lebih, status Draf | Konten tersimpan, muncul di daftar, pesan "Konten dasar hukum berhasil disimpan.", nama pengubah dan waktu tercatat | AC-09.1 |  | Belum |
| TS-09-02 | N | Kosongkan Judul, lalu Simpan. | Judul kosong, field lain valid | Tidak tersimpan. Pesan E09-01 di bawah field Judul | AC-09.2, E09-01 |  | Belum |
| TS-09-03 | B | Isi Judul dengan 4 karakter, lalu 5 karakter, lalu 150 dan 151 karakter. | `abcd`, `abcde`, 150 karakter, 151 karakter | 4 dan 151 karakter ditolak (E09-01). 5 dan 150 karakter diterima | E09-01 |  | Belum |
| TS-09-04 | N | Simpan tanpa memilih Kategori sumber. | Kategori kosong | Pesan E09-02 | E09-02 |  | Belum |
| TS-09-05 | N | Simpan tanpa mencentang jenis zakat. | Semua jenis zakat tidak dicentang | Pesan E09-03 | E09-03 |  | Belum |
| TS-09-06 | B | Isi Referensi dengan 2, 3, 150, dan 151 karakter. | `ab`, `abc`, 150 dan 151 karakter | 2 dan 151 karakter ditolak (E09-04). 3 dan 150 karakter diterima | E09-04 |  | Belum |
| TS-09-07 | B | Isi Isi/penjelasan dengan 19, 20, 3000, dan 3001 karakter, serta hanya spasi. | 19, 20, 3000, 3001 karakter, `   ` | 19, 3001 karakter, dan hanya spasi ditolak (E09-05). 20 dan 3000 karakter diterima | AC-09.2, E09-05 |  | Belum |
| TS-09-08 | N | Isi Tautan sumber dengan alamat tidak aman atau terlalu panjang. Coba juga dikosongkan. | `http://contoh.id`, https lebih dari 300 karakter, kosong | `http://` dan lebih dari 300 karakter ditolak (E09-06). Kosong diterima karena field opsional. `https://contoh.id/sumber` diterima | E09-06 |  | Belum |
| TS-09-09 | N | Simpan konten dengan judul dan referensi yang sama dengan konten yang sudah ada. | Judul dan referensi sama dengan konten lain | Pesan E09-07, data tidak tersimpan | E09-07 |  | Belum |
| TS-09-10 | N | Kirim request langsung ke server dengan nilai status di luar Draf, Aktif, Nonaktif. | Status `Terbit` | Server menolak dengan pesan E09-08 | E09-08 |  | Belum |
| TS-09-11 | N | Masukkan skrip pada Isi lalu Simpan, buka daftar atau tampilan. | `<script>alert(1)</script>` | Teks ditampilkan apa adanya, skrip tidak dijalankan | field-validation.md |  | Belum |
| TS-09-12 | P | Pilih **Ubah** pada satu konten. Ubah Judul lalu Simpan. | Judul `[Contoh] Uji Ubah` | Form terisi data lama. Perubahan tersimpan dan tampil di daftar. Waktu dan pengubah diperbarui | Alur A1 |  | Belum |
| TS-09-13 | P | Nonaktifkan konten Aktif yang **bukan** satu-satunya Aktif untuk jenis zakatnya. Konfirmasi. | Dua konten Aktif untuk Penghasilan | Status menjadi Nonaktif dan data tetap ada | Alur A2 |  | Belum |
| TS-09-14 | N | Nonaktifkan satu-satunya konten Aktif suatu jenis zakat. | Hanya satu konten Aktif untuk Tabungan | Ditolak dengan pesan E09-09. Status tetap Aktif | AC-09.5, E09-09 |  | Belum |
| TS-09-15 | N | Ubah status satu-satunya konten Aktif menjadi Draf lewat form Ubah. | Hanya satu konten Aktif untuk Tabungan, status diubah ke Draf | Ditolak (E09-09). Status tetap Aktif | AC-09.5 |  | Belum |
| TS-09-16 | N | Buka form Ubah di dua sesi Admin. Simpan di sesi pertama, lalu di sesi kedua. | Dua sesi pada konten yang sama | Sesi kedua mendapat pesan E09-10 dan diminta memuat ulang | F4, E09-10 |  | Belum |
| TS-09-17 | N | Putuskan koneksi jaringan lalu tekan Simpan. | Isian valid, jaringan diputus | Pesan E09-11. Isian pada form tetap ada | F5, E09-11 |  | Belum |
| TS-09-18 | P | Atur konten berstatus Draf, Nonaktif, dan Aktif. Lihat konten yang tersedia untuk hasil perhitungan (FR-KZKS-04). | Tiga konten dengan status berbeda | Hanya konten Aktif yang tersedia untuk hasil jenis zakat terkait. Draf dan Nonaktif tidak | AC-09.3, AC-09.4 |  | Belum |
| TS-09-19 | N | Login sebagai Muzaki lalu buka halaman Konten Dasar Hukum dan akses langsung lewat alamat halaman. | Akun Muzaki | Akses ditolak | AC-09.6 |  | Belum |
| TS-09-20 | N | Periksa seluruh antarmuka dan aksi yang tersedia. | — | Tidak ada tombol atau aksi hapus permanen, hanya Nonaktifkan | AC-09.7 |  | Belum |
| TS-09-21 | P | Cari dengan kata kunci, lalu gunakan filter jenis zakat dan status. | Kata kunci `Uji`, jenis Penghasilan, status Aktif | Daftar hanya berisi konten yang cocok dengan semua kriteria. Kata kunci lebih dari 100 karakter ditolak | Alur A3 |  | Belum |
| TS-09-22 | P | Buka form, isi sebagian, lalu pilih **Batal**. | Isian sebagian | Tidak ada data yang berubah dan form tertutup | Alur A4 |  | Belum |

## Catatan dan Asumsi

- Batas karakter dan format di `field-validation.md` adalah asumsi desain. Sesuaikan jika tim mengubahnya.
- TS-09-18 bergantung pada FR-KZKS-08 (login dan peran). TS-09-17 bergantung pada FR-KZKS-04.
- Alur persetujuan konten oleh Ahli Syariah tidak termasuk lingkup (lihat bagian Asumsi di `user-story.md`).

Kolom *Hasil aktual* dan *Status* (Lulus / Gagal / Belum) diisi saat pengujian. Data pada kolom *Data uji* adalah contoh fiktif.
