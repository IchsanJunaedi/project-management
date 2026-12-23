# Test Skenario FR-KZKS-05 — Riwayat Perhitungan

| Item | Keterangan |
|---|---|
| FR | FR-KZKS-05 |
| Dasar | `user-story.md` (acceptance criteria) dan `field-validation.md` di `01-requirements` |
| Jenis uji | P = positif, N = negatif, B = batas nilai |
| Status awal | Belum diuji |

## Prasyarat

- Aplikasi berjalan.
- Tersedia akun Muzaki A (punya riwayat), Muzaki B (punya riwayat lain), dan akun tanpa riwayat.

## Skenario

| ID | Jenis | Skenario dan langkah | Data uji | Hasil yang diharapkan | Ref. | Hasil aktual | Status |
|---|---|---|---|---|---|---|---|
| TS-05-01 | P | Login lalu buka menu **Riwayat**. | Akun A, 4 riwayat | Tampil hanya riwayat A berisi jenis zakat, tanggal, nilai harta, nominal; terbaru di atas | AC-01 |  | Belum |
| TS-05-02 | N | Buka Riwayat tanpa login. | Tamu | Tidak ada data tampil, diarahkan ke login | AC-02, A1 |  | Belum |
| TS-05-03 | P | Login, selesaikan perhitungan, buka Riwayat. | Tabungan Rp150.000.000 | Perhitungan baru muncul di urutan teratas | AC-03 |  | Belum |
| TS-05-04 | N | Hitung sebagai tamu, lalu login dan buka Riwayat. | Tabungan Rp150.000.000 | Perhitungan tamu tidak tersimpan | AC-03 |  | Belum |
| TS-05-05 | N | Login sebagai A, buka alamat detail riwayat milik B. | ID riwayat B | Ditolak: "Anda tidak memiliki akses ke data ini." Data B tidak tampil | AC-04 |  | Belum |
| TS-05-06 | N | Buka detail dengan ID yang tidak ada. | UUID acak | "Riwayat tidak ditemukan." | field-validation.md |  | Belum |
| TS-05-07 | P | Login dengan akun tanpa riwayat lalu buka Riwayat. | Akun kosong | Keterangan kosong dan tombol **Hitung zakat** | AC-05, A2 |  | Belum |
| TS-05-08 | P | Filter berdasarkan jenis zakat. | Tabungan | Hanya riwayat Tabungan | Alur 5 |  | Belum |
| TS-05-09 | P | Filter dengan rentang tanggal. | 01/10/2026 – 09/12/2026 | Hanya riwayat dalam rentang, termasuk kedua tanggal batas | Alur 5 |  | Belum |
| TS-05-10 | N | Isi tanggal awal di masa depan. | Besok | "Tanggal awal tidak boleh di masa depan." | field-validation.md |  | Belum |
| TS-05-11 | B | Isi tanggal akhir sebelum, lalu sama dengan, tanggal awal. | 09/12 – 08/12; 09/12 – 09/12 | Sebelum: "Tanggal akhir harus sama atau setelah tanggal awal." Sama: diterima | field-validation.md |  | Belum |
| TS-05-12 | N | Gunakan filter yang tidak cocok dengan data mana pun. | Perak | "Tidak ada riwayat yang cocok" dan tombol atur ulang | A3 |  | Belum |
| TS-05-13 | N | Putuskan jaringan lalu muat halaman Riwayat. | Jaringan diputus | Pesan galat dan tombol **Coba lagi** | A4 |  | Belum |
| TS-05-14 | P | Pilih **Lihat detail** pada satu riwayat. | Riwayat A | Detail sesuai dengan data di daftar | Alur 6 |  | Belum |
| TS-05-15 | P | Ukur waktu muat dan buka di desktop serta mobile. | Lebar 1366 px dan 375 px | Tampil maksimal 2 detik dan terbaca tanpa terpotong | AC-06 |  | Belum |

## Catatan dan Asumsi

- Filter dan tampilan detail masih usulan UI dan perlu dikonfirmasi tim.
- Bergantung pada FR-KZKS-01/02 (perhitungan) dan FR-KZKS-08 (login).

Kolom *Hasil aktual* dan *Status* (Lulus / Gagal / Belum) diisi saat pengujian. Data pada kolom *Data uji* adalah contoh fiktif.
