# Test Skenario FR-KZKS-12 — Pengesahan Versi Rumus oleh Ahli Syariah

| Item | Keterangan |
|---|---|
| FR | FR-KZKS-12 |
| Dasar | `user-story.md` (acceptance criteria) dan `field-validation.md` (kode pesan) di folder yang sama |
| Jenis uji | P = positif, N = negatif, B = batas nilai |
| Status awal | Belum diuji |

## Prasyarat

- Akun **Admin** dan akun **Ahli Syariah** tersedia (bergantung pada FR-KZKS-08).
- Sudah ada minimal satu versi rumus berstatus Disahkan untuk setiap jenis zakat.
- Nilai nisab, tarif, dan haul pada contoh adalah data fiktif untuk uji, bukan ketentuan syariah.

## Skenario

| ID | Jenis | Skenario dan langkah | Data uji | Hasil yang diharapkan | Ref. | Hasil aktual | Status |
|---|---|---|---|---|---|---|---|
| TS-12-01 | P | Admin: buat versi baru dengan semua field valid lalu **Ajukan Review**. | Versi `v1.1`, jenis Penghasilan, uraian 10 karakter atau lebih, rujukan, tanggal berlaku hari ini atau besok, ringkasan 10 karakter atau lebih | Status berubah menjadi Menunggu Review. Parameter saat pengajuan tampil sebagai hanya baca | US-12.1 |  | Belum |
| TS-12-02 | P | Admin: isi hanya Nomor versi dan Jenis zakat lalu **Simpan Draf**. | Hanya dua field wajib draf | Tersimpan sebagai Draf tanpa memeriksa field lain | Alur A1 |  | Belum |
| TS-12-03 | N | Ajukan versi dengan nomor versi salah format, lalu dengan nomor yang sudah dipakai. | `versi baru`, `v1.0` (sudah ada) | Pesan E12-01 pada keduanya | E12-01 |  | Belum |
| TS-12-04 | N | Ajukan tanpa memilih Jenis zakat. | Jenis kosong | Pesan E12-02 | E12-02 |  | Belum |
| TS-12-05 | B | Isi Uraian rumus dengan 9, 10, 2000, dan 2001 karakter. | 9, 10, 2000, 2001 karakter | 9 dan 2001 ditolak (E12-03). 10 dan 2000 diterima | E12-03 |  | Belum |
| TS-12-06 | B | Isi Rujukan dengan 4, 5, 500, 501 karakter. Isi Ringkasan dengan 9, 10, 500, 501 karakter. | Sesuai batas | Di luar batas ditolak (E12-04). Di dalam batas diterima | E12-04 |  | Belum |
| TS-12-07 | N | Isi Tanggal berlaku kemarin. | Tanggal kemarin | Pesan E12-05 | E12-05 |  | Belum |
| TS-12-08 | P | Ahli Syariah: buka versi Menunggu Review, centang pernyataan, pilih **Sahkan**, konfirmasi. | Catatan opsional | Status menjadi Disahkan. Tersimpan nama Ahli Syariah, waktu, keputusan, catatan | AC-12.7 |  | Belum |
| TS-12-09 | N | Ahli Syariah: pilih **Sahkan** tanpa mencentang pernyataan. | Pernyataan tidak dicentang | Pesan E12-07, status tidak berubah | AC-12.4, E12-07 |  | Belum |
| TS-12-10 | N | Ahli Syariah: pilih **Tolak** tanpa catatan. | Catatan kosong | Pesan E12-06 | AC-12.3, E12-06 |  | Belum |
| TS-12-11 | B | Pilih **Tolak** dengan catatan 9, 10, 1000, dan 1001 karakter. | 9, 10, 1000, 1001 karakter | 9 ditolak (E12-06). 1001 ditolak (E12-11). 10 dan 1000 diterima | E12-06, E12-11 |  | Belum |
| TS-12-12 | P | Ahli Syariah: **Tolak** dengan catatan memadai. | `Rujukan belum lengkap.` | Status Ditolak. Keputusan dan catatan tersimpan. Admin dapat melihat catatan | Alur A2, US-12.3 |  | Belum |
| TS-12-13 | P | Admin: salin versi Ditolak menjadi draf baru dengan nomor baru. | Salinan versi Ditolak, nomor `v1.2` | Draf baru terbentuk. Versi Ditolak tetap tersimpan | Alur A3 |  | Belum |
| TS-12-14 | N | Login sebagai Admin lalu periksa halaman versi Menunggu Review, dan kirim request keputusan langsung. | Akun Admin | Tombol Sahkan dan Tolak tidak ada. Request keputusan ditolak server dengan E12-08 | AC-12.2, E12-08 |  | Belum |
| TS-12-15 | N | Dua Ahli Syariah membuka versi yang sama. Satu memutuskan, yang lain menyusul. | Dua sesi | Sesi kedua mendapat E12-09 dan diminta memuat ulang | F4, E12-09 |  | Belum |
| TS-12-16 | N | Gagalkan penyimpanan saat keputusan dikirim. | Server gagal | Pesan E12-10. Status versi tidak berubah | F5, E12-10 |  | Belum |
| TS-12-17 | P | Cek perhitungan saat ada versi Draf, Menunggu Review, atau Ditolak. | Versi bukan Disahkan | Perhitungan hanya memakai versi Disahkan | AC-12.1, NFR-001 |  | Belum |
| TS-12-18 | N | Coba mengubah isi versi yang sudah diajukan. | Versi berstatus Menunggu Review | Isi tidak dapat diubah | AC-12.5 |  | Belum |
| TS-12-19 | P | Sahkan versi dengan tanggal berlaku di masa depan. | Tanggal berlaku besok | Versi lama tetap dipakai sampai tanggal berlaku. Setelah itu versi baru dipakai dan versi lama menjadi Digantikan | AC-12.6 |  | Belum |
| TS-12-20 | P | Sahkan versi yang tanggal berlakunya sudah lewat saat disahkan. | Tanggal berlaku lewat saat pengesahan | Berlaku sejak waktu pengesahan, tidak berlaku surut | field-validation.md |  | Belum |
| TS-12-21 | P | Setelah beberapa pengesahan, periksa daftar versi per jenis zakat. | Penghasilan dan Maal | Pada satu waktu hanya satu versi yang berlaku untuk tiap jenis zakat | AC-12.8 |  | Belum |
| TS-12-22 | P | Periksa parameter pada versi yang diajukan. | Nisab, tarif, haul | Hanya baca, diambil otomatis dari parameter saat pengajuan | field-validation.md |  | Belum |

## Catatan dan Asumsi

- Perilaku jika belum ada versi Disahkan sama sekali belum diputuskan (usulan: perhitungan dinonaktifkan). Tambahkan skenario setelah disepakati.
- Perlu tidaknya pengesahan ulang saat nisab, tarif, atau haul berubah lewat FR-KZKS-03 belum diputuskan, jadi belum diuji.
- FR ini memerlukan perubahan SRS 2.2 (Ahli Syariah memutuskan di dalam sistem).
- Nilai syariah apa pun pada data uji wajib diverifikasi ke sumber resmi sebelum rilis.

Kolom *Hasil aktual* dan *Status* (Lulus / Gagal / Belum) diisi saat pengujian. Data pada kolom *Data uji* adalah contoh fiktif.
