# Test Scenario — FR-PDDB-07 [USULAN] Pengambilan dan Penyimpanan Cache Daftar Program

| Informasi | Keterangan |
|---|---|
| Requirement | FR-PDDB-07 [USULAN] |
| Modul | M2 / M3 |
| Prioritas | Must |
| Metode | T (Test), D (Demonstration) |
| Referensi | `01-requirements/functional/K07-penerimaan-donasi-di-booth/FR-PDDB-07-Cache-Daftar-Program/` |

## 1. Prasyarat Umum

1. Aplikasi booth (PWA) terpasang di perangkat uji dan petugas sudah login.
2. Ada sesi booth berstatus `OPEN`.
3. Layanan daftar program Kelompok 1 (IF-01) tersedia atau dapat disimulasikan (normal, timeout, gagal, respons tidak valid).
4. Data uji: minimal 3 program `AKTIF` dan 1 program `NONAKTIF`.

## 2. Skenario Pengujian

| ID | Skenario | Prakondisi | Langkah | Hasil yang diharapkan | Acceptance Criteria |
|---|---|---|---|---|---|
| TC-PRG-01 | Online, layanan normal, buka form donasi | Perangkat online; layanan IF-01 merespons normal | 1. Buka halaman catat donasi. 2. Lihat pilihan Program. | Daftar program `AKTIF` tampil. Cache tersimpan dengan `waktu_pembaruan_cache`, `status_cache = TERSEDIA`, `sumber_data = API_PUSAT`. | AC-07-01 |
| TS-007-02 | Offline, cache tersedia | Cache sudah tersimpan; perangkat dibuat offline | 1. Buka form catat donasi. 2. Buka pilihan Program. | Pilihan `id_program` tampil dari cache dan dapat dipilih. `sumber_data = LOCAL_CACHE`. Info "Terakhir diperbarui" tampil. | AC-07-02 |
| TS-007-03 | Offline, cache kosong | Data lokal dibersihkan (`status_cache = KOSONG`); perangkat offline | 1. Buka form catat donasi. | Peringatan "Daftar program belum tersedia" tampil beserta permintaan menyambungkan jaringan. Tidak ada pilihan program. | AC-07-03 |
| TS-007-04 | Online, layanan timeout, cache tersedia | Cache tersimpan; IF-01 disimulasikan timeout | 1. Tekan "Segarkan daftar program". 2. Tunggu melewati batas waktu. | Cache lama tetap dipakai, waktu pembaruan terakhir tampil, pencatatan donasi tidak terhenti, cache tidak berubah. | AC-07-04 |
| TS-007-05 | Online, layanan gagal, cache kosong | `status_cache = KOSONG`; IF-01 disimulasikan gagal | 1. Buka form catat donasi. | Peringatan cache kosong tampil. | AC-07-03, AC-07-04 |
| TS-007-06 | Program menjadi `NONAKTIF` setelah penyegaran | Program X `AKTIF` di cache; di Kelompok 1 program X diubah `NONAKTIF` | 1. Tekan "Segarkan daftar program". 2. Buka pilihan Program. | Program X tidak lagi dapat dipilih untuk transaksi baru. | AC-07-01 |
| TS-007-07 | Respons berisi data tidak valid | IF-01 mengembalikan `nama_program` kosong | 1. Tekan "Segarkan daftar program". | Data tidak valid ditolak. Cache lama tetap utuh dan pesan galat tampil. | AC-07-01 |
| TS-007-08 | Tombol segarkan saat offline | Perangkat offline | 1. Buka form catat donasi. 2. Lihat tombol "Segarkan daftar program". | Tombol nonaktif disertai keterangan bahwa tombol aktif saat terhubung jaringan. | AC-07-02 |

## 3. Kriteria Lulus

Seluruh skenario menghasilkan perilaku seperti kolom "Hasil yang diharapkan", dan tidak ada skenario yang menghentikan pencatatan donasi selama cache sebelumnya tersedia.
