# FR-PDDB-07 [USULAN] — Pengambilan dan Penyimpanan Cache Daftar Program

| Informasi | Keterangan |
|---|---|
| ID Requirement | FR-PDDB-07 [USULAN] (di dokumen requirement: FR-007) |
| Subsistem | Penerimaan Donasi Luring di Booth (Modul K6 — Kelompok 7) — Baitulmaal Tazkia (BMTZ) |
| Referensi | BMTZ-SRS-BOOTH-001 v2.0.0; Konvensi Bersama v1.1 (10 Desember 2026); UC-02; antarmuka IF-01 (Kelompok 1) |
| Modul | M2 / M3 |
| Prioritas | Must |
| Status | Draft [USULAN] |

## 1. Deskripsi

Form pencatatan donasi (FR-PDDB-01) memakai daftar program/peruntukan dari Kelompok 1. Booth sering bekerja tanpa jaringan, sehingga daftar program harus sudah tersimpan di perangkat sebelum dibutuhkan. Saat perangkat online, sistem mengambil daftar program aktif dari layanan Kelompok 1 dan menyimpannya ke cache lokal (IndexedDB) beserta waktu pembaruannya. Saat offline atau layanan gagal, petugas tetap memilih program dari cache yang ada.

FR ini hanya **membaca dan menyimpan salinan** daftar program. Kepemilikan master data program tetap di Kelompok 1. Kegagalan memperbarui daftar tidak boleh memblokir pencatatan donasi selama cache sebelumnya masih tersedia.

## 2. Aktor

| Aktor | Peran dalam FR ini | Status |
|---|---|---|
| Petugas Booth | Membuka form donasi, menekan "Segarkan daftar program", memilih program | — |
| Aplikasi Perangkat (PWA / IndexedDB) | Mendeteksi koneksi, mengambil, memvalidasi, menyimpan, dan menyajikan cache | — |
| Layanan Sistem Pusat / Kelompok 1 (IF-01) | Menyediakan daftar program aktif | Perlu konfirmasi kontrak integrasi |

## 3. Prakondisi

1. Petugas sudah login dan ada sesi booth berstatus `OPEN` (FR-PDDB-02).
2. Untuk pengambilan data: perangkat online dan layanan Kelompok 1 dapat dijangkau.
3. Untuk pemakaian offline: cache daftar program pernah tersimpan di perangkat (`status_cache = TERSEDIA`).

## 4. Status dan Nilai Enum

| Field | Nilai | Arti |
|---|---|---|
| `status_cache` | `TERSEDIA` | Ada salinan daftar program di perangkat dan `waktu_pembaruan_cache` terisi |
| `status_cache` | `KOSONG` | Belum pernah ada salinan di perangkat *(usulan)* |
| `sumber_data` | `API_PUSAT` | Daftar yang tampil baru saja diambil dari Kelompok 1 |
| `sumber_data` | `LOCAL_CACHE` | Daftar yang tampil berasal dari cache lokal |
| `status_program` | `AKTIF` | Program boleh dipilih untuk transaksi baru |
| `status_program` | `NONAKTIF` | Program tidak ditampilkan untuk transaksi baru |

`AKTIF` / `NONAKTIF` hanya berlaku untuk **program**. Status sesi booth tetap memakai `OPEN` / `CLOSED`.

## 5. User Story

### US-PDDB-07-01 — Mengambil dan menyimpan daftar program saat online (AC-07-01)

**Sebagai** Petugas Booth, **saya ingin** daftar program terbaru diambil dan disimpan otomatis saat perangkat online, **agar** pilihan program tetap tersedia ketika nanti offline.

**Kriteria penerimaan**
1. **Diberikan** perangkat online dan layanan Kelompok 1 merespons normal, **ketika** halaman catat donasi dimuat atau petugas menekan "Segarkan daftar program", **maka** daftar program aktif tampil dan disimpan ke cache lokal.
2. Setiap penyimpanan mencatat `waktu_pembaruan_cache`, `status_cache = TERSEDIA`, dan `sumber_data = API_PUSAT`.
3. Hanya program berstatus `AKTIF` yang ditampilkan untuk transaksi baru.
4. Data yang tidak valid (misalnya `nama_program` kosong) tidak disimpan ke cache dan tidak merusak cache yang sudah ada.

### US-PDDB-07-02 — Memakai cache saat offline (AC-07-02)

**Sebagai** Petugas Booth, **saya ingin** tetap bisa memilih program ketika tidak ada jaringan, **agar** pencatatan donasi di booth tidak terhenti.

**Kriteria penerimaan**
1. **Diberikan** perangkat offline dan cache tersedia, **ketika** petugas membuka form donasi (FR-PDDB-01), **maka** pilihan `id_program` tampil dan dapat dipilih dari cache lokal.
2. `sumber_data` tercatat `LOCAL_CACHE`.
3. Form menampilkan info "Terakhir diperbarui" dari `waktu_pembaruan_cache`.

### US-PDDB-07-03 — Peringatan saat cache kosong dan offline (AC-07-03)

**Sebagai** Petugas Booth, **saya ingin** diberi tahu bila daftar program belum pernah dimuat, **agar** saya tahu harus menyambungkan perangkat ke jaringan terlebih dahulu.

**Kriteria penerimaan**
1. **Diberikan** perangkat offline dan `status_cache = KOSONG`, **ketika** petugas membuka form donasi, **maka** tampil peringatan bahwa daftar program belum tersedia dan perangkat perlu terhubung jaringan untuk memuat daftar awal.
2. Sistem tidak menampilkan pilihan program kosong tanpa penjelasan.
3. Begitu perangkat online, daftar dimuat otomatis dan peringatan hilang (lihat US-PDDB-07-01).

### US-PDDB-07-04 — Tetap berjalan saat layanan gagal atau timeout (AC-07-04)

**Sebagai** Petugas Booth, **saya ingin** pencatatan tetap berjalan walau layanan daftar program sedang bermasalah, **agar** donatur tidak menunggu.

**Kriteria penerimaan**
1. **Diberikan** perangkat online tetapi permintaan ke Kelompok 1 gagal atau timeout, **ketika** cache lokal sebelumnya tersedia, **maka** sistem memakai cache tersebut dan menampilkan waktu pembaruan terakhir.
2. Alur pencatatan donasi tidak dihentikan dan cache lama tidak ditimpa atau dihapus.
3. **Diberikan** permintaan gagal dan cache `KOSONG`, **maka** berlaku peringatan pada US-PDDB-07-03.
4. Batas waktu permintaan ditetapkan *(usulan: 10 detik)*.

### US-PDDB-07-05 — Mengetahui kesiapan offline

**Sebagai** Petugas Booth, **saya ingin** melihat kapan daftar program terakhir diperbarui, **agar** saya bisa memutuskan perlu menyegarkan daftar sebelum booth buka atau sebelum meninggalkan area bersinyal.

**Kriteria penerimaan**
1. Form donasi menampilkan `waktu_pembaruan_cache` dengan format `DD/MM/YYYY HH:mm WIB`.
2. Tombol "Segarkan daftar program" hanya aktif saat perangkat online.
3. Setelah penyegaran berhasil, program yang berubah menjadi `NONAKTIF` tidak lagi tampil untuk transaksi baru.

## 6. Aturan Bisnis (usulan)

| ID | Aturan |
|---|---|
| BR-007-01 | Kelompok 7 hanya membaca dan menyimpan salinan daftar program; master data program tidak diubah dari booth. |
| BR-007-02 | Kegagalan pembaruan tidak boleh memblokir pencatatan donasi bila cache sebelumnya tersedia. |
| BR-007-03 | Hanya program `AKTIF` yang dapat dipilih untuk transaksi baru. |
| BR-007-04 | Cache diganti seluruhnya hanya setelah respons Kelompok 1 berhasil dan lolos validasi. |
| BR-007-05 | Nama field mengikuti Konvensi Bersama v1.1: `id_program` (prefiks `id_`). |

## 7. Di Luar Cakupan FR Ini

- Pengelolaan master data program (Kelompok 1).
- Pencatatan donasi dan validasi form (FR-PDDB-01).
- Pengelolaan sesi booth (FR-PDDB-02).
- Sinkronisasi donasi ke sistem pusat dan penanganan duplikat (FR-PDDB-03 dan FR-PDDB-04).

## 8. Skenario Pengujian

| ID | Skenario | Hasil yang diharapkan |
|---|---|---|
| TC-PRG-01 | Online, layanan normal, buka form donasi | Daftar program `AKTIF` tampil; cache tersimpan dengan `waktu_pembaruan_cache`, `sumber_data = API_PUSAT` |
| TS-007-02 | Offline, cache tersedia, buka form donasi | Pilihan `id_program` tampil dari cache; info waktu pembaruan terakhir tampil |
| TS-007-03 | Offline, cache `KOSONG`, buka form donasi | Peringatan daftar program belum tersedia; tidak ada pilihan program |
| TS-007-04 | Online, layanan timeout, cache tersedia | Cache lama dipakai; pencatatan donasi tidak terhenti; cache tidak berubah |
| TS-007-05 | Online, layanan gagal, cache `KOSONG` | Peringatan cache kosong tampil |
| TS-007-06 | Program berubah `NONAKTIF` di Kelompok 1, lalu petugas segarkan daftar | Program tersebut tidak lagi dapat dipilih |
| TS-007-07 | Respons layanan berisi `nama_program` kosong | Data tidak valid ditolak; cache lama tetap utuh |
| TS-007-08 | Tombol "Segarkan daftar program" saat offline | Tombol nonaktif atau tampil pesan tidak ada koneksi |

## 9. Hal yang Perlu Dikonfirmasi

1. Kontrak IF-01 dengan Kelompok 1 (format permintaan dan respons, autentikasi, versi).
2. Apakah `id_program` wajib untuk semua peruntukan atau hanya sebagian (field `Kondisional`).
3. Batas waktu permintaan dan interval penyegaran otomatis, bila ada.
4. Masa berlaku cache: apakah cache yang sangat lama tetap boleh dipakai atau perlu peringatan.
5. Apakah nilai `KOSONG` pada `status_cache` disetujui sebagai enum baku (saat ini usulan).

## 10. Pemetaan RTM

| Req ID | Kebutuhan | Prioritas | Tujuan Bisnis | Use Case | Modul | Metode | Test Case |
|---|---|---|---|---|---|---|---|
| FR-PDDB-07 [USULAN] | Cache daftar program aktif untuk pencatatan donasi offline | Must | BG-01, BG-04 | UC-02 | M2 / M3 | T, D | TC-PRG-01 |

Metode verifikasi: T = Test, D = Demonstration.
