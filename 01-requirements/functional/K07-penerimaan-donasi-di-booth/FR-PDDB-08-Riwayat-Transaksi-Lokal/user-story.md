# FR-PDDB-08 [USULAN] — Pelihat Riwayat Transaksi Lokal dan Cetak Ulang Tanda Terima

| Informasi | Keterangan |
|---|---|
| ID Requirement | FR-PDDB-08 [USULAN] (di dokumen requirement: FR-008) |
| Subsistem | Penerimaan Donasi Luring di Booth (Modul K6 — Kelompok 7) — Baitulmaal Tazkia (BMTZ) |
| Referensi | BMTZ-SRS-BOOTH-001 v2.0.0; Konvensi Bersama v1.1 (10 Desember 2026); UC-05; FR-PDDB-05 Alur Alternatif A2 |
| Modul | M2 / M5 |
| Prioritas | Should |
| Status | Draft [USULAN] |

## 1. Deskripsi

Petugas perlu melihat kembali donasi yang sudah dicatat di perangkat booth, mengetahui status sinkronisasinya, dan mencetak ulang tanda terima sementara bila donatur meminta atau struk pertama bermasalah. FR ini menyediakan layar **Riwayat Transaksi Lokal** yang membaca rekaman donasi di perangkat (sesi aktif maupun riwayat perangkat), menyaringnya berdasarkan status sinkronisasi, dan menampilkan atau mencetak ulang tanda terima sementara.

Riwayat bersifat **hanya baca**. Cetak ulang memakai `nomor_rujukan` dan `waktu_catat` yang asli, tanpa menerbitkan nomor baru dan tanpa mengubah data. FR ini tidak menggeser rekap atau serah terima milik Kelompok 8.

## 2. Aktor

| Aktor | Peran dalam FR ini | Status |
|---|---|---|
| Petugas Booth | Membuka riwayat, memfilter, memilih transaksi, dan meminta cetak ulang | — |
| Aplikasi Perangkat (PWA / IndexedDB) | Membaca transaksi lokal, menyaring, menyusun pratinjau tanda terima | — |
| Printer Termal / Layar | Mencetak atau menampilkan tanda terima sementara | Perlu konfirmasi perangkat printer |

## 3. Prakondisi

1. Petugas sudah login.
2. Untuk melihat daftar: minimal satu transaksi donasi tersimpan di IndexedDB perangkat. Bila belum ada, berlaku US-PDDB-08-04.
3. Tata letak tanda terima sementara tersedia dari FR-PDDB-05.

## 4. Status Sinkronisasi pada Riwayat

Enum internal mengikuti Konvensi Bersama v1.1 dan dipisahkan dari label tampilan untuk petugas.

| Status | Arti | Tampil sebagai |
|---|---|---|
| `PENDING` | Tersimpan di perangkat, belum dikirim | Menunggu koneksi |
| `SENDING` | Sedang dikirim | Mengirim… |
| `SYNCED` | Sistem pusat sudah mengonfirmasi menerima | Terkirim |
| `FAILED` | Gagal kirim; masih akan dicoba ulang | Gagal kirim, coba lagi |
| `CONFLICT` | Hasil penanganan konflik (FR-PDDB-04) | Perlu ditinjau |
| `DUPLICATE` | Hasil penanganan duplikat (FR-PDDB-04) | Duplikat |
| `REJECTED` | Ditolak sistem pusat karena data tidak valid | Ditolak |

Metode pembayaran hanya `CASH`, `QRIS`, `CARD_EDC` (label layar: Tunai, QRIS, EDC/Kartu).

## 5. User Story

### US-PDDB-08-01 — Melihat daftar transaksi lokal (AC-08-01)

**Sebagai** Petugas Booth, **saya ingin** melihat daftar donasi yang tersimpan di perangkat ini, **agar** saya bisa memastikan donasi tercatat dan tahu statusnya.

**Kriteria penerimaan**
1. **Diberikan** ada satu atau lebih transaksi di IndexedDB, **ketika** petugas membuka menu "Riwayat Transaksi Lokal", **maka** daftar tampil dengan `nomor_rujukan`, nama donatur, nominal, `metode_pembayaran`, dan label status sinkronisasi.
2. Nama donatur tampil "Hamba Allah" bila `tampil_anonim = true` atau nama kosong.
3. Daftar diurutkan dari transaksi terbaru berdasarkan `waktu_catat` *(usulan)*.
4. Daftar mencakup transaksi sesi `OPEN` maupun `CLOSED` yang masih ada di perangkat, dan dapat dikelompokkan per `id_sesi`.
5. Waktu tampil dengan format `DD/MM/YYYY HH:mm WIB`.

### US-PDDB-08-02 — Memfilter berdasarkan status sinkronisasi (AC-08-02)

**Sebagai** Petugas Booth, **saya ingin** menyaring riwayat berdasarkan status sinkronisasi, **agar** saya cepat menemukan transaksi yang masih menunggu atau bermasalah.

**Kriteria penerimaan**
1. Filter menyediakan pilihan `SEMUA` dan setiap nilai enum `status_sinkron`.
2. **Diberikan** petugas memilih satu status, **ketika** filter diterapkan, **maka** hanya transaksi dengan status itu yang tampil.
3. Filter bersifat opsional; tanpa pilihan, semua transaksi tampil.
4. Hasil filter kosong menampilkan pesan bahwa tidak ada transaksi dengan status tersebut.

### US-PDDB-08-03 — Mencetak ulang tanda terima sementara (AC-08-03)

**Sebagai** Petugas Booth, **saya ingin** mencetak ulang tanda terima sementara dari riwayat, **agar** donatur dapat menerima salinan tanpa saya mencatat donasi lagi.

**Kriteria penerimaan**
1. **Diberikan** petugas memilih satu transaksi, **ketika** menekan "Cetak Ulang / Lihat Tanda Terima", **maka** pratinjau tanda terima sementara tampil dengan `nomor_rujukan`, `waktu_catat`, dan nominal yang sama persis dengan aslinya.
2. Tidak ada `nomor_rujukan` baru yang dibuat dan tidak ada data transaksi yang berubah.
3. Nama donatur pada tanda terima mengikuti aturan anonim yang sama dengan daftar.
4. Tata letak mengikuti tanda terima sementara FR-PDDB-05.

### US-PDDB-08-04 — Daftar kosong dan kendala printer (AC-08-04)

**Sebagai** Petugas Booth, **saya ingin** mendapat penjelasan yang jelas saat riwayat kosong atau printer bermasalah, **agar** saya tidak bingung dan tetap bisa melayani donatur.

**Kriteria penerimaan**
1. **Diberikan** belum ada transaksi pada sesi/perangkat, **ketika** menu riwayat dibuka, **maka** tampil pesan bahwa belum ada transaksi tercatat.
2. **Diberikan** printer termal tidak terhubung saat cetak ulang, **maka** tanda terima tetap tampil di layar dengan pesan "Printer tidak terhubung. Gunakan tampilan layar sebagai tanda terima."
3. Kegagalan cetak tidak mengubah data transaksi dan petugas dapat mencoba cetak lagi.

### US-PDDB-08-05 — Riwayat hanya baca

**Sebagai** Penanggung Jawab Booth, **saya ingin** riwayat transaksi tidak dapat diubah dari layar ini, **agar** data audit dan `idempotency_key` tetap utuh.

**Kriteria penerimaan**
1. Layar riwayat tidak menyediakan aksi ubah atau hapus transaksi.
2. `id_donasi`, `id_sesi`, `nomor_rujukan`, `waktu_catat`, `metode_pembayaran`, dan `status_sinkron` tampil sebagai data baca-saja.
3. Membuka riwayat atau mencetak ulang tidak mengubah `status_sinkron` maupun antrean sinkronisasi.

## 6. Aturan Bisnis (usulan)

| ID | Aturan |
|---|---|
| BR-008-01 | Data pada riwayat bersifat baca-saja; tidak dapat diedit atau dihapus dari layar ini. |
| BR-008-02 | Cetak ulang wajib memakai `nomor_rujukan` dan `waktu_catat` asli; tidak boleh menerbitkan nomor baru. |
| BR-008-03 | Nama donatur ditampilkan sebagai "Hamba Allah" bila `tampil_anonim = true` atau nama kosong; nama tetap tersimpan. |
| BR-008-04 | Label status untuk petugas dipisahkan dari nilai enum internal `status_sinkron`. |
| BR-008-05 | Kegagalan printer tidak boleh menghalangi petugas memberi tanda terima melalui layar. |
| BR-008-06 | Metode pembayaran hanya `CASH`, `QRIS`, `CARD_EDC`. |

## 7. Di Luar Cakupan FR Ini

- Pencatatan donasi baru (FR-PDDB-01) dan penerbitan tanda terima sementara pertama kali (FR-PDDB-05).
- Pengiriman, pengulangan, dan penanganan duplikat atau konflik (FR-PDDB-03 dan FR-PDDB-04).
- Penutupan sesi dan ringkasan (FR-PDDB-06).
- Rekap, serah terima, dan selisih kas (Kelompok 8).
- Bukti donasi resmi (Kelompok 2).

## 8. Skenario Pengujian

| ID | Skenario | Hasil yang diharapkan |
|---|---|---|
| TC-RWT-01 | Buka riwayat dengan beberapa transaksi lalu cetak ulang salah satunya | Daftar tampil lengkap; tanda terima memakai `nomor_rujukan`, `waktu_catat`, nominal asli; tidak ada nomor baru |
| TS-008-02 | Transaksi dengan `tampil_anonim = true` | Nama tampil "Hamba Allah" di daftar dan tanda terima |
| TS-008-03 | Filter `PENDING` | Hanya transaksi `PENDING` yang tampil |
| TS-008-04 | Filter `SEMUA` setelah filter lain | Semua transaksi tampil kembali |
| TS-008-05 | Filter status tanpa hasil | Pesan tidak ada transaksi dengan status tersebut |
| TS-008-06 | Buka riwayat saat belum ada transaksi | Pesan belum ada transaksi tercatat |
| TS-008-07 | Cetak ulang dengan printer tidak terhubung | Tanda terima tampil di layar disertai peringatan printer |
| TS-008-08 | Cetak ulang berulang kali untuk transaksi yang sama | Nomor rujukan tetap; `status_sinkron` dan antrean tidak berubah |
| TS-008-09 | Periksa layar riwayat | Tidak ada aksi ubah atau hapus transaksi |
| TS-008-10 | Transaksi sesi `CLOSED` masih ada di perangkat | Tetap tampil dan dapat dicetak ulang |

## 9. Hal yang Perlu Dikonfirmasi

1. Berapa lama riwayat disimpan di perangkat dan apakah data donatur dihapus setelah `SYNCED`.
2. Apakah riwayat hanya menampilkan sesi aktif secara bawaan atau seluruh riwayat perangkat.
3. Apakah cetak ulang perlu ditandai "SALINAN" pada struk dan apakah jumlah cetak ulang dibatasi atau dicatat.
4. Kewenangan petugas versus Penanggung Jawab Booth untuk mencetak ulang transaksi sesi yang sudah `CLOSED`.
5. Jenis printer termal dan lebar kertas yang digunakan.
6. Apakah `filter_status` dan `aksi_cetak_ulang` ditampilkan di tabel field-validation sebagai elemen UI atau hanya sebagai kontrol layar.

## 10. Pemetaan RTM

| Req ID | Kebutuhan | Prioritas | Tujuan Bisnis | Use Case | Modul | Metode | Test Case |
|---|---|---|---|---|---|---|---|
| FR-PDDB-08 [USULAN] | Riwayat transaksi lokal dan cetak ulang tanda terima sementara | Should | BG-01, BG-03 | UC-05 | M2 / M5 | T, I | TC-RWT-01 |

Metode verifikasi: T = Test, I = Inspection.
