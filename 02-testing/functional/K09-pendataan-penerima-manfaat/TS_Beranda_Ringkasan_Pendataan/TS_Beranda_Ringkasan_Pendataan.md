# Test Scenario: FR-UMUM-02 — Beranda Ringkasan Pendataan & Sinkronisasi

> **Proyek:** BMT Connect — Subsistem Pendataan Penerima Manfaat (Baitulmal Tazkia / BMTZ)  
> **Versi FR:** 2.0 (mengacu FR Subsistem Pendataan Penerima Manfaat v2.0, 26 November 2026)  
> **Referensi:** SRS-REQ-01 / BRS-04 · Mockup UI-02 · Skenario uji TS-UMUM-02  
> **Prioritas:** Must
> **Dokumen pasangan:** FR_Beranda_Ringkasan_Pendataan.md

---

# TEST SCENARIO
## 1. Metodologi Testing

Metodologi testing memastikan fitur **Beranda Ringkasan Pendataan & Sinkronisasi** berjalan sesuai kebutuhan sistem.

Tahapan pengujian:

- **A. Expectation / Expected Result** — hasil yang diharapkan berdasarkan Functional Requirement di atas.
- **B. Execution** — langkah pengujian dijalankan sesuai skenario.
- **C. Actual Result** — hasil aktual sistem dicatat setelah pengujian.

Hasil pengujian diklasifikasikan menjadi:

- **Success** → hasil sesuai dengan expected result
- **Failure** → hasil tidak sesuai dengan expected result
- **Error** → sistem mengalami kesalahan atau tidak berjalan

## 2. Test Scenario (RIGHT BICEP)

| Kategori | Deskripsi |
|---|---|
| Right | Pengujian menggunakan input yang benar dan valid |
| Boundary | Pengujian menggunakan nilai batas dari input sistem |
| Invalid | Pengujian menggunakan input yang tidak valid |
| Cross Check | Verifikasi hasil menggunakan sumber lain seperti database |
| Error | Pengujian untuk memastikan sistem menangani error dengan baik |

## 3. Boundary Value Testing

| Input | Batas Nilai |
|---|---|
| Jumlah pemohon per status | 0 (tampil 0, bukan kosong/error) dan jumlah besar |
| Jumlah baris Pengajuan Terbaru | 0 data dan jumlah melebihi batas tampil (batas belum ditetapkan) |
| NIK tersamar | 16 digit, hanya 4 digit awal terlihat (contoh 3201************) |

## 4. Cross Check Using Other Means

Langkah-langkah cross check:

1. Tester membuka beranda setelah login.
2. Tester menghitung jumlah pemohon per status langsung dari basis data.
3. Memastikan angka kartu metrik sama dengan hasil query.
4. Memastikan baris Pengajuan Terbaru sesuai urutan tanggal terbaru di basis data.

## Test Scenario: FR-UMUM-02 — Beranda Ringkasan Pendataan & Sinkronisasi

### 1. Metadata

| Atribut | Keterangan |
|---|---|
| Nama Proyek | BMT Connect — Subsistem Pendataan Penerima Manfaat (Baitulmal Tazkia / BMTZ) |
| Modul/Fitur yang Diuji | Beranda Ringkasan Pendataan & Sinkronisasi (FR-UMUM-02) |
| Tester | - |
| Tanggal Pengujian | [DD/MM/YYYY] |
| ID Test Scenario | TS-UMUM02-001 |
| Prioritas Pengujian | Kritis |
| Versi Aplikasi | [isi versi build] |
| Status Test Scenario | To Do |

### 2. Referensi Functional Requirement (FR)

| ID Functional Requirement | Deskripsi Functional Requirement |
|---|---|
| FR-UMUM-02 | Setelah login, sistem memuat kartu metrik jumlah pemohon per status dan tabel Pengajuan Terbaru (NIK tersamar), disaring sesuai peran, tanpa nominal penyaluran dana. |

### 3. Lingkungan Pengujian (Test Environment)

| Item | Keterangan |
|---|---|
| Jenis Perangkat | Web (Desktop & Mobile Responsive) |
| Sistem Operasi | Windows 10 / Android |
| Browser | Chrome [isi versi] |
| Konektivitas | Wi-Fi |

**Data Uji (Test Data) yang digunakan:**

- Data pemohon pada setiap status: Diajukan, DitandaiGanda, SiapVerifikasi, DalamVerifikasi, Layak, TidakLayak.
- Akun Admin Pendataan dan Staf Operasional.
- Kondisi tanpa data pemohon sama sekali.

### 4. Pra-kondisi Pengujian (Pre-conditions)

- Pengguna sudah login (FR-UMUM-01).
- Data pemohon dan status tersimpan di sistem.
- Sinkronisasi status dari Kelompok 10 aktif (untuk uji status read-only).

### 5. Skenario Pengujian (Test Cases)

| ID Test Case | Type (RIGHT BICEP) | Tujuan Pengujian | Langkah Pengujian (Execution) | Expected Result | Actual Result | Status | Catatan |
|---|---|---|---|---|---|---|---|
| TS-UMUM02-001 | Right | Kartu metrik tampil per status | 1. Login sebagai Admin<br>2. Buka Beranda | Kartu jumlah untuk setiap status tampil dan sesuai data | - | To Do | |
| TS-UMUM02-002 | Right | Tabel Pengajuan Terbaru lengkap | 1. Buka Beranda<br>2. Periksa tabel Pengajuan Terbaru | Kolom No. Registrasi, Nama, NIK tersamar, Kategori, Badge Status, Tanggal tampil | - | To Do | |
| TS-UMUM02-003 | Right | Beranda sesuai hak akses peran | 1. Login sebagai Staf Operasional<br>2. Buka Beranda | Kartu dan daftar hanya menampilkan data yang diizinkan untuk peran Staf | - | To Do | |
| TS-UMUM02-004 | Invalid | Tidak ada nominal penyaluran dana | 1. Buka Beranda<br>2. Periksa seluruh kartu dan kolom | Tidak ada kartu/kolom nominal penyaluran dana | - | To Do | |
| TS-UMUM02-005 | Invalid | Status hasil Kel. 10 tidak dapat diubah | 1. Buka pemohon berstatus Layak/TidakLayak/DalamVerifikasi<br>2. Coba ubah status dari antarmuka Kel. 9 | Status bersifat read-only; tidak ada kontrol pengubah | - | To Do | |
| TS-UMUM02-006 | Boundary | Beranda tanpa data | 1. Gunakan basis data tanpa pemohon<br>2. Buka Beranda | Semua kartu menampilkan 0 dan tabel menampilkan keadaan kosong tanpa galat | - | To Do | |
| TS-UMUM02-007 | Boundary | NIK tersamar pada tabel | 1. Buka Beranda<br>2. Perhatikan kolom NIK | NIK tampil format tersamar (contoh 3201************), tidak pernah 16 digit penuh | - | To Do | |
| TS-UMUM02-008 | Error | Gagal memuat metrik | 1. Simulasikan gangguan basis data/layanan<br>2. Buka Beranda | Pesan galat yang jelas tampil; tidak ada data parsial/menyesatkan dan aplikasi tidak crash | - | To Do | |
| TS-UMUM02-009 | Cross Check | Jumlah kartu sama dengan basis data | 1. Hitung pemohon per status di basis data<br>2. Bandingkan dengan kartu di Beranda | Angka identik | - | To Do | |
| TS-UMUM02-010 | Cross Check | Pembaruan status dari Kel. 10 tercermin | 1. Kirim PATCH status Layak untuk satu pemohon SiapVerifikasi<br>2. Muat ulang Beranda | Jumlah SiapVerifikasi berkurang 1, jumlah Layak bertambah 1, badge pemohon berubah | - | To Do | |

### 6. Pasca-kondisi (Post-conditions)

- Beranda tidak mengubah data pemohon (read-only).
- Tidak ada data nominal penyaluran yang bocor ke antarmuka.
- Akses data pribadi tercatat sesuai FR-PM-06 bila berlaku.

### 7. Hasil Ringkasan Pengujian

| Keterangan | Hasil |
|---|---|
| Jumlah Skenario Lulus | - |
| Jumlah Skenario Gagal | - |
| Jumlah Skenario Diblokir | - |
| Kesimpulan Umum | - |

> Catatan: kolom *Actual Result*, *Status*, dan *Kesimpulan Umum* sengaja dikosongkan dan diisi oleh Tester setelah eksekusi pengujian.
