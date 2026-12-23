# Test Skenario FR-KZKS-10 — Validasi Input dan Penanganan Galat

| Item | Keterangan |
|---|---|
| FR | FR-KZKS-10 |
| Dasar | `user-story.md` (acceptance criteria) dan `field-validation.md` (kode pesan) di folder yang sama |
| Jenis uji | P = positif, N = negatif, B = batas nilai |
| Status awal | Belum diuji |

## Prasyarat

- Halaman kalkulator terbuka. Login tidak diperlukan.
- Parameter zakat (nisab, harga emas) sudah terisi, kecuali pada skenario yang menguji E10-08.
- Untuk skenario di sisi server, siapkan alat untuk mengirim request langsung (misalnya Postman).

## Skenario

| ID | Jenis | Skenario dan langkah | Data uji | Hasil yang diharapkan | Ref. | Hasil aktual | Status |
|---|---|---|---|---|---|---|---|
| TS-10-01 | P | Zakat Penghasilan: isi dua field lalu **Hitung Zakat**. | Penghasilan `10.000.000`, pengeluaran pokok `3.000.000` | Data diteruskan ke perhitungan, hasil tampil maksimal 2 detik, tanpa pesan galat | AC-10.8, NFR-002 |  | Belum |
| TS-10-02 | N | Kosongkan Penghasilan lalu Hitung. | Penghasilan kosong | Perhitungan tidak berjalan. E10-01 tampil pada field itu | AC-10.1, E10-01 |  | Belum |
| TS-10-03 | N | Kosongkan Pengeluaran pokok lalu Hitung. | Pengeluaran pokok kosong | E10-01 tampil. Nilai `0` yang diisi sengaja diterima | E10-01 |  | Belum |
| TS-10-04 | N | Isi Penghasilan dengan huruf. | `sepuluh` | Pesan E10-02 | AC-10.2, E10-02 |  | Belum |
| TS-10-05 | N | Isi Tabungan dengan nilai negatif. | `-5.000.000` | Pesan E10-03 | AC-10.2, E10-03 |  | Belum |
| TS-10-06 | B | Isi Penghasilan dengan batas atas dan satu di atasnya. | `999.999.999.999`, `1.000.000.000.000` | Batas atas diterima. Nilai di atasnya ditolak (E10-04) | E10-04 |  | Belum |
| TS-10-07 | B | Isi Emas (gram) dengan 2 desimal, 3 desimal, dan di atas batas. | `12,5`, `12,555`, `1.000.001` | `12,5` diterima. `12,555` ditolak (E10-05). `1.000.001` ditolak (E10-04) | E10-04, E10-05 |  | Belum |
| TS-10-08 | N | Isi desimal pada field rupiah. | Tabungan `1000,5` | Ditolak dengan E10-05 (maksimal 0 angka di belakang koma) | E10-05 |  | Belum |
| TS-10-09 | N | Zakat Maal: kosongkan Tanggal awal kepemilikan. | Tanggal kosong | Pesan E10-01 pada field tanggal | E10-01 |  | Belum |
| TS-10-10 | N | Isi Tanggal awal kepemilikan dengan tanggal besok dan tanggal tidak valid. | Besok, `31/02/2026` | Pesan E10-06 | E10-06 |  | Belum |
| TS-10-11 | B | Isi tanggal hari ini. | Tanggal hari ini | Diterima | E10-06 |  | Belum |
| TS-10-12 | N | Zakat Maal: kosongkan semua jenis harta atau isi `0`. | Semua harta kosong atau 0, tanggal valid | Pesan E10-07, perhitungan tidak berjalan | E10-07 |  | Belum |
| TS-10-13 | N | Buat tiga galat sekaligus lalu Hitung. | Tabungan `-5.000.000`, Emas `12,555`, tanggal kosong | Ringkasan "Ada 3 isian yang perlu diperbaiki" dengan tautan ke tiap field. Semua pesan muncul sekaligus. Fokus pindah ke galat pertama | AC-10.3 |  | Belum |
| TS-10-14 | P | Setelah ada galat, perbaiki field menjadi valid. | Perbaiki `-5.000.000` menjadi `5.000.000` | Pesan galat field itu hilang begitu field valid | Alur A1 |  | Belum |
| TS-10-15 | P | Isi angka dengan pemisah ribuan lalu periksa nilai yang diterima server. | `10.000.000` | Tampil sebagai `10.000.000`. Server menerima `10000000`. Gram memakai koma desimal (`12,5`) | Aturan Umum |  | Belum |
| TS-10-16 | N | Lewati validasi klien: kirim request langsung ke server dengan data tidak valid. | Penghasilan `-1`, field wajib kosong | Server menolak dan menampilkan pesan per field | AC-10.4 |  | Belum |
| TS-10-17 | N | Kosongkan parameter nisab atau harga emas, lalu Hitung dengan input valid. | Parameter belum tersedia | Pesan E10-08. Tidak ada angka zakat yang tampil | AC-10.6, E10-08 |  | Belum |
| TS-10-18 | N | Putuskan jaringan atau buat server timeout, lalu Hitung. | Input valid | Pesan E10-09 dengan tombol **Coba Lagi**. Isian tetap ada | AC-10.5, E10-09 |  | Belum |
| TS-10-19 | N | Picu galat internal pada server. | Galat simulasi | Pesan E10-10 dengan kode referensi. Detail teknis tidak ditampilkan. Isian tetap ada. Log hanya berisi kode referensi, waktu, halaman, jenis galat, tanpa nilai keuangan | AC-10.5, E10-10, NFR-004 |  | Belum |
| TS-10-20 | P | Tekan **Coba Lagi** setelah koneksi pulih. | Koneksi dipulihkan | Perhitungan berjalan dan hasil tampil | Alur F4 |  | Belum |
| TS-10-21 | P | Isi Pengeluaran pokok lebih besar dari Penghasilan lalu Hitung. | Penghasilan `3.000.000`, pengeluaran `10.000.000` | Peringatan W10-01 muncul, perhitungan tetap bisa dilanjutkan | Alur A2, W10-01 |  | Belum |
| TS-10-22 | P | Tekan **Kosongkan** setelah mengisi form dan memicu galat. | Form terisi dengan galat | Semua field dan pesan dibersihkan | Alur A3 |  | Belum |
| TS-10-23 | N | Periksa tampilan galat pada layar ponsel dan tanpa mengandalkan warna. | Lebar layar 360 px | Galat memakai ikon dan teks, terbaca di layar mobile | AC-10.7, NFR-003 |  | Belum |
| TS-10-24 | P | Buka kalkulator tanpa login lalu hitung. | Tanpa login | Perhitungan berjalan tanpa diminta login | Prakondisi |  | Belum |

## Catatan dan Asumsi

- Daftar field, batas nilai, dan periode "per bulan" adalah asumsi. Samakan dengan skenario uji FR-KZKS-01 dan 02.
- Status nisab dan haul belum terpenuhi **bukan** galat input dan tidak diuji di sini (ditangani FR-KZKS-02 dan 06).
- Format pesan memakai nama field, misalnya "Penghasilan wajib diisi." sesuai pola `{Nama field}`.

Kolom *Hasil aktual* dan *Status* (Lulus / Gagal / Belum) diisi saat pengujian. Data pada kolom *Data uji* adalah contoh fiktif.
