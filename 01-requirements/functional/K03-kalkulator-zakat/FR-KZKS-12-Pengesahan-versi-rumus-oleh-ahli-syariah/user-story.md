# FR-KZKS-12 — Pengesahan Versi Rumus oleh Ahli Syariah

| Modul | Prioritas | Status | Ref. BR | Ref. SRS |
|---|---|---|---|---|
| M2 | Should | Usulan | BR-02 | NFR-001, SRS 2.2, SRS 2.3 |

## Tujuan Fitur
Memastikan hanya versi rumus yang sudah disahkan Ahli Syariah yang dipakai sistem, dengan riwayat keputusan yang tercatat.

## User Story
- **US-12.1** Sebagai **Admin**, saya ingin mengajukan versi rumus, sehingga dapat direview sebelum dipakai.
- **US-12.2** Sebagai **Ahli Syariah**, saya ingin mengesahkan atau menolak versi rumus, sehingga perhitungan dapat dipertanggungjawabkan.
- **US-12.3** Sebagai **Admin**, saya ingin melihat status dan catatan review, sehingga dapat menindaklanjutinya.

## Aktor
| Aktor | Keterlibatan |
|---|---|
| Admin | Menyusun dan mengajukan versi |
| Ahli Syariah | Mereview, mengesahkan, atau menolak |
| Sistem | Memvalidasi, mengubah status, mencatat keputusan |

## Prakondisi
Pengguna sudah login sesuai peran (bergantung pada FR-KZKS-08).

## Siklus Status
`Draf` → `Menunggu Review` → `Disahkan` atau `Ditolak`.
Versi `Disahkan` berubah menjadi `Digantikan` saat versi baru untuk jenis zakat yang sama mulai berlaku.

## Alur Utama
1. Admin membuat versi rumus baru; sistem menampilkan parameter saat ini (hanya baca).
2. Admin mengisi data lalu memilih **Ajukan Review**.
3. Sistem memvalidasi dan mengubah status menjadi Menunggu Review.
4. Ahli Syariah membuka versi dan memeriksa rumus, parameter, serta rujukan.
5. Ahli Syariah memilih **Sahkan**, mencentang pernyataan, lalu mengonfirmasi.
6. Sistem mencatat nama, waktu, dan catatan; status menjadi Disahkan.
7. Versi dipakai mulai tanggal berlaku.

## Alur Alternatif
- **A1 Simpan draf:** Admin menyimpan tanpa mengajukan.
- **A2 Tolak:** Ahli Syariah menolak dengan catatan wajib; status Ditolak.
- **A3 Revisi:** Admin menyalin versi Ditolak menjadi draf bernomor baru.

## Kondisi Gagal
| Kode | Kondisi | Respons |
|---|---|---|
| F1 | Data tidak valid | Pesan per field; status tidak berubah |
| F2 | Nomor versi sudah dipakai | Pesan E12-01 |
| F3 | Bukan Ahli Syariah mencoba memutuskan | Ditolak, pesan E12-08 |
| F4 | Status sudah berubah | Pesan E12-09 |
| F5 | Gagal menyimpan keputusan | Pesan E12-10; status tidak berubah |

## Acceptance Criteria
- **AC-12.1** *Given* versi berstatus selain Disahkan, *then* versi tidak dipakai untuk perhitungan.
- **AC-12.2** *Given* peran Admin, *then* tombol Sahkan/Tolak tidak tersedia dan request keputusan ditolak server.
- **AC-12.3** *Given* Tolak tanpa catatan, *then* sistem menampilkan E12-06.
- **AC-12.4** *Given* Sahkan tanpa mencentang pernyataan, *then* sistem menampilkan E12-07.
- **AC-12.5** *Given* versi sudah diajukan, *then* isinya tidak dapat diubah.
- **AC-12.6** *Given* versi disahkan dengan tanggal berlaku mendatang, *then* versi lama tetap dipakai sampai tanggal tersebut.
- **AC-12.7** Setiap keputusan menyimpan nama Ahli Syariah, waktu, keputusan, dan catatan.
- **AC-12.8** Untuk satu jenis zakat hanya ada satu versi yang berlaku pada satu waktu.

## Asumsi / Perlu Dikonfirmasi
1. **Perbedaan dengan SRS 2.2:** Ahli Syariah disebut mereview "di luar sistem atau akses baca". FR ini membutuhkan hak memutuskan di dalam sistem, sehingga SRS perlu diperbarui jika FR disetujui.
2. Admin sebagai penyusun versi adalah usulan.
3. Cukup satu Ahli Syariah untuk mengesahkan (belum diatur).
4. Apakah perubahan nilai tarif, haul, atau nisab gram lewat FR-KZKS-03 wajib memicu pengesahan ulang?
5. Cara rumus teks dihubungkan ke mesin hitung (FR-KZKS-01/02) perlu disepakati; fitur ini tidak menyediakan editor rumus yang dapat dieksekusi.
6. Perilaku jika belum ada versi Disahkan sama sekali perlu disepakati (usulan: perhitungan dinonaktifkan).
7. Nilai 85 gram emas, tarif 2,5%, dan haul 1 tahun diambil dari SRS 2.3 dan **wajib diverifikasi** ke sumber resmi.
