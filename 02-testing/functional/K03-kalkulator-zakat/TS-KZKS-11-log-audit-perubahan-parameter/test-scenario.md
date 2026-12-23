# Test Skenario FR-KZKS-11 — Log Audit Perubahan Parameter

| Item | Keterangan |
|---|---|
| FR | FR-KZKS-11 |
| Dasar | `user-story.md` (acceptance criteria) dan `field-validation.md` (kode pesan) di folder yang sama |
| Jenis uji | P = positif, N = negatif, B = batas nilai |
| Status awal | Belum diuji |

## Prasyarat

- Login sebagai **Admin**. Siapkan juga akun Muzaki dan (jika tersedia) akun Ahli Syariah.
- Fitur pengubahan parameter (FR-KZKS-03) tersedia karena pencatatan log dipicu dari sana.
- Beberapa entri log sudah ada. Untuk uji halaman, siapkan sedikitnya 21 entri.

## Skenario

| ID | Jenis | Skenario dan langkah | Data uji | Hasil yang diharapkan | Ref. | Hasil aktual | Status |
|---|---|---|---|---|---|---|---|
| TS-11-01 | P | Ubah Harga emas lewat FR-KZKS-03 lalu simpan. | Harga emas lama diganti nilai baru | Tepat satu entri log baru berisi waktu, pengguna, parameter, nilai lama, nilai baru, tanggal berlaku | AC-11.1 |  | Belum |
| TS-11-02 | N | Buka form parameter lalu Simpan tanpa mengubah nilai. | Nilai sama dengan sebelumnya | Tidak ada entri log baru | AC-11.7 |  | Belum |
| TS-11-03 | N | Buat log gagal ditulis (simulasi), lalu ubah parameter. | Log gagal ditulis | Perubahan dibatalkan. Parameter tetap bernilai lama. Pesan E11-04 | AC-11.2, E11-04 |  | Belum |
| TS-11-04 | P | Buat parameter baru yang belum pernah ada. | Parameter baru | Entri log dengan aksi Tambah dan nilai lama tampil "—" | Alur A2 |  | Belum |
| TS-11-05 | N | Coba mengubah atau menghapus entri log dari antarmuka dan lewat API aplikasi. | Request ubah dan hapus ke entri log | Tidak ada tombol ubah atau hapus. Request ke API ditolak | AC-11.3 |  | Belum |
| TS-11-06 | P | Buka halaman **Log Audit Parameter**. | — | Entri terbaru tampil paling atas. Maksimal 20 entri per halaman. Waktu ditampilkan dalam WIB | AC-11.6 |  | Belum |
| TS-11-07 | B | Dengan 21 entri, buka halaman 1 lalu halaman 2. | 21 entri log | Halaman 1 berisi 20 entri, halaman 2 berisi 1 entri | AC-11.6 |  | Belum |
| TS-11-08 | P | Isi filter tanggal, parameter, dan Diubah oleh, lalu **Terapkan**. | 01/11/2026 – 09/12/2026, Harga emas, Admin A | Hanya entri yang cocok dengan semua filter yang tampil | AC-11.4 |  | Belum |
| TS-11-09 | P | Isi hanya Dari tanggal, lalu Terapkan. | Dari 01/11/2026 | Diterima. Entri sejak tanggal itu tampil | field-validation.md |  | Belum |
| TS-11-10 | N | Isi Dari tanggal lebih besar dari Sampai tanggal. | Dari 30/11/2026, Sampai 01/11/2026 | Pesan E11-01, filter tidak diterapkan | E11-01 |  | Belum |
| TS-11-11 | N | Isi tanggal di masa depan atau tidak valid. | Tanggal besok | Pesan E11-02 | E11-02 |  | Belum |
| TS-11-12 | P | Terapkan filter yang tidak cocok dengan data. | Rentang tanpa perubahan | Pesan I11-01 "Tidak ada perubahan yang cocok dengan filter." | I11-01 |  | Belum |
| TS-11-13 | P | Tekan **Reset** setelah filter diterapkan. | — | Filter kembali ke default (Semua) dan daftar penuh tampil | Alur A1 |  | Belum |
| TS-11-14 | P | Pilih satu baris untuk melihat detail. | Entri harga emas | Detail menampilkan ID log, waktu, pengguna, parameter, aksi, nilai lama, nilai baru, tanggal berlaku | Alur Penelusuran |  | Belum |
| TS-11-15 | N | Gagalkan pemuatan data log (simulasi). | Server gagal | Pesan E11-05 dengan tombol **Coba Lagi** | F5, E11-05 |  | Belum |
| TS-11-16 | N | Login sebagai Muzaki lalu buka halaman log dan akses langsung lewat alamat halaman. | Akun Muzaki | Akses ditolak dengan pesan E11-03 | AC-11.5, E11-03 |  | Belum |
| TS-11-17 | P | Login sebagai Ahli Syariah lalu buka halaman log. | Akun Ahli Syariah | Dapat membaca log tetapi tidak dapat mengubahnya | US-11.3 (asumsi) |  | Belum |

## Catatan dan Asumsi

- Akses baca Ahli Syariah adalah asumsi (lihat `user-story.md`). Uji TS-11-16 hanya jika disepakati.
- Pembatalan perubahan saat log gagal perlu disepakati dengan pemilik FR-KZKS-03. TS-11-03 mengikuti usulan ini.
- Lama penyimpanan log dan ekspor log di luar lingkup.

Kolom *Hasil aktual* dan *Status* (Lulus / Gagal / Belum) diisi saat pengujian. Data pada kolom *Data uji* adalah contoh fiktif.
