# FR-KZKS-09 — Pengelolaan Konten Dasar Hukum

| Modul | Prioritas | Status | Ref. BR | Ref. SRS |
|---|---|---|---|---|
| M3 | Should | Usulan | BR-05, BR-02 | SRS 2.2 (peran Admin), FR-004 |

## Tujuan Fitur
Admin dapat menambah, mengubah, mengaktifkan, dan menonaktifkan konten dasar hukum tanpa mengubah kode. Konten berstatus **Aktif** dipakai oleh fitur tampilan dasar hukum pada hasil (FR-KZKS-04, di luar tanggung jawab dokumen ini).

## User Story
- **US-09.1** Sebagai **Admin**, saya ingin menambah konten dasar hukum, sehingga hasil perhitungan memiliki sumber rujukan.
- **US-09.2** Sebagai **Admin**, saya ingin mengubah konten, sehingga informasi yang tampil tetap benar.
- **US-09.3** Sebagai **Admin**, saya ingin menonaktifkan konten, sehingga rujukan yang tidak berlaku tidak lagi tampil tanpa kehilangan datanya.
- **US-09.4** Sebagai **Admin**, saya ingin mencari dan memfilter konten, sehingga konten mudah ditemukan.

## Aktor
| Aktor | Keterlibatan |
|---|---|
| Admin | Mengelola konten |
| Sistem | Memvalidasi, menyimpan, mengatur status |
| Muzaki | Tidak langsung: melihat konten Aktif melalui FR-KZKS-04 |

## Prakondisi
Admin sudah login dengan peran Admin (bergantung pada FR-KZKS-08).

## Alur Utama (Tambah Konten)
1. Admin membuka halaman **Konten Dasar Hukum**.
2. Sistem menampilkan daftar konten.
3. Admin memilih **Tambah Konten**.
4. Admin mengisi form lalu memilih **Simpan**.
5. Sistem memvalidasi input.
6. Sistem menyimpan konten beserta nama pengubah dan waktu.
7. Sistem menampilkan pesan "Konten dasar hukum berhasil disimpan."

## Alur Alternatif
- **A1 Ubah:** Admin memilih **Ubah**; form terisi data lama; lanjut ke langkah 4.
- **A2 Nonaktifkan:** Admin memilih **Nonaktifkan** lalu mengonfirmasi; status menjadi Nonaktif.
- **A3 Cari/filter:** Admin mencari berdasarkan judul/referensi atau memfilter jenis zakat dan status.
- **A4 Batal:** Admin memilih **Batal**; tidak ada data yang berubah.

## Kondisi Gagal
| Kode | Kondisi | Respons |
|---|---|---|
| F1 | Input tidak valid | Pesan di bawah field; data tidak disimpan |
| F2 | Judul dan referensi sama dengan konten lain | Pesan E09-07 |
| F3 | Menonaktifkan satu-satunya konten Aktif suatu jenis zakat | Ditolak dengan pesan E09-09 |
| F4 | Konten sudah diubah Admin lain | Pesan E09-10; Admin memuat ulang |
| F5 | Gagal menyimpan (server/jaringan) | Pesan E09-11; isian form tetap ada |

## Acceptance Criteria
- **AC-09.1** *Given* semua field wajib valid, *when* Admin menekan Simpan, *then* konten tersimpan dan muncul di daftar.
- **AC-09.2** *Given* ada field wajib kosong, *when* Simpan, *then* konten tidak tersimpan dan pesan sesuai `field-validation.md` tampil.
- **AC-09.3** *Given* konten berstatus Draf atau Nonaktif, *then* konten tidak disediakan untuk halaman hasil.
- **AC-09.4** *Given* konten berstatus Aktif, *then* konten disediakan untuk hasil jenis zakat terkait.
- **AC-09.5** *Given* hanya ada satu konten Aktif untuk suatu jenis zakat, *when* dinonaktifkan atau diubah menjadi Draf, *then* sistem menolak (menjaga acceptance criteria FR-004).
- **AC-09.6** *Given* pengguna bukan Admin, *when* membuka halaman ini, *then* akses ditolak.
- **AC-09.7** Konten tidak dapat dihapus permanen dari antarmuka.

## Asumsi / Perlu Dikonfirmasi
1. Status konten (Draf, Aktif, Nonaktif) dan larangan hapus permanen adalah usulan; tidak diatur di SRS.
2. Apakah konten perlu disetujui Ahli Syariah sebelum Aktif? BRS 4.2 menyatakan sistem hanya menerapkan aturan yang sudah disahkan. Saat ini alur persetujuan konten **tidak** dibuat.
3. Teks dalil, nomor fatwa, dan kutipan **tidak** disediakan dokumen ini. Isinya harus berasal dari sumber resmi dan diverifikasi Ahli Syariah.
4. Daftar kategori sumber dan jenis zakat perlu disepakati dengan pemilik FR-KZKS-01, 02, dan 04.
