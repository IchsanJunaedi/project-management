# Test Scenario: TS-PM-01 — Pendataan Pemohon, Susunan Keluarga (1 KK) & Kondisi Ekonomi

> **Proyek:** BMT Connect — Subsistem Pendataan Penerima Manfaat (Baitulmal Tazkia / BMTZ)  
> **Versi FR:** 2.0 (mengacu FR Subsistem Pendataan Penerima Manfaat v2.0, 26 November 2026)  
> **Referensi:** SRS-REQ-02 / BRS-01 · Mockup UI-03 · Skenario uji TS-PM-01  
> **Prioritas:** Must

---

## 12. Metodologi Testing

Metodologi testing memastikan fitur **Pendataan Pemohon, Susunan Keluarga (1 KK) & Kondisi Ekonomi** berjalan sesuai kebutuhan sistem.

Tahapan pengujian:
- **A. Expectation / Expected Result** — hasil yang diharapkan berdasarkan Functional Requirement.
- **B. Execution** — langkah pengujian dijalankan sesuai skenario.
- **C. Actual Result** — hasil aktual sistem dicatat setelah pengujian.

Hasil pengujian diklasifikasikan menjadi:
- **Success** → hasil sesuai dengan expected result
- **Failure** → hasil tidak sesuai dengan expected result
- **Error** → sistem mengalami kesalahan atau tidak berjalan

## 13. Test Scenario (RIGHT BICEP)

| Kategori | Deskripsi |
| :--- | :--- |
| Right | Pengujian menggunakan input yang benar dan valid |
| Boundary | Pengujian menggunakan nilai batas dari input sistem |
| Invalid | Pengujian menggunakan input yang tidak valid |
| Cross Check | Verifikasi hasil menggunakan sumber lain seperti database |
| Error | Pengujian untuk memastikan sistem menangani error dengan baik |

## 14. Boundary Value Testing

| Input | Batas Nilai |
| :--- | :--- |
| NIK pemohon dan anggota | Tepat 16 digit angka (uji 15, 16, 17 digit; uji huruf/simbol) |
| Nomor KK | Tepat 16 digit angka (uji 15, 16, 17 digit) |
| Jumlah anggota keluarga | 0 anggota, 1 anggota, jumlah banyak (batas maksimum belum ditetapkan) |
| Nomor registrasi | Format `BMT-PM-YYYYMM-XXXX`; uji pergantian bulan |

## 15. Cross Check Using Other Means

Langkah-langkah cross check:
1. Tester menyimpan pemohon Perorangan beserta anggota keluarga.
2. Tester memeriksa tabel pemohon dan tabel anggota keluarga di basis data.
3. Memastikan seluruh kolom (NIK, No KK, alamat, ekonomi) tersimpan sesuai input dan nomor registrasi unik.
4. Memastikan status awal `Draft`/`Diajukan` dan terdapat entri log audit `CREATE`.

---

## Detail Test Scenario: FR-PM-01 — Pendataan Pemohon, Susunan Keluarga (1 KK) & Kondisi Ekonomi

### 1. Metadata

| Atribut | Keterangan |
| :--- | :--- |
| Nama Proyek | BMT Connect — Subsistem Pendataan Penerima Manfaat (Baitulmal Tazkia / BMTZ) |
| Modul/Fitur yang Diuji | Pendataan Pemohon, Susunan Keluarga (1 KK) & Kondisi Ekonomi (FR-PM-01) |
| Tester | - |
| Tanggal Pengujian | `[DD/MM/YYYY]` |
| ID Test Scenario | `TS-PM01-001` |
| Prioritas Pengujian | Kritis |
| Versi Aplikasi | `[isi versi build]` |
| Status Test Scenario | To Do |

### 2. Referensi Functional Requirement (FR)

| ID Functional Requirement | Deskripsi Functional Requirement |
| :--- | :--- |
| FR-PM-01 | Mencatat pemohon (Perorangan/Keluarga atau Lembaga), susunan anggota 1 KK, dan kondisi ekonomi awal dengan nomor registrasi unik `BMT-PM-YYYYMM-XXXX`, divalidasi lalu dilanjutkan ke pemeriksaan data ganda. |

### 3. Lingkungan Pengujian (Test Environment)

| Item | Keterangan |
| :--- | :--- |
| Jenis Perangkat | Web (Desktop & Mobile Responsive) |
| Sistem Operasi | Windows 10 / Android |
| Browser | Chrome `[isi versi]` |
| Konektivitas | Wi-Fi |

**Data Uji (Test Data) yang digunakan:**
- Data Perorangan valid lengkap dengan 2–4 anggota keluarga.
- Data Lembaga valid (tanpa NIK dan susunan keluarga).
- NIK/No KK dengan 15, 16, 17 digit dan dengan huruf.
- Data dengan kolom wajib dikosongkan.

### 4. Pra-kondisi Pengujian (Pre-conditions)

- Pengguna sudah login dengan peran Admin Pendataan atau Staf Operasional.
- Fitur pemeriksaan data ganda (FR-PM-02) tersedia.
- Daftar kategori bantuan sudah terisi di sistem.

### 5. Skenario Pengujian (Test Cases)

| ID Test Case | Type (RIGHT BICEP) | Tujuan Pengujian | Langkah Pengujian (Execution) | Expected Result | Actual Result | Status | Catatan |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| TS-PM01-001 | Right | Simpan pemohon Perorangan valid dengan anggota KK | 1. Buka Pemohon Baru, pilih Perorangan/Keluarga<br>2. Isi semua data valid + 2 anggota keluarga + kondisi ekonomi<br>3. Klik Simpan & Cek Duplikasi | Data tersimpan, nomor registrasi `BMT-PM-YYYYMM-XXXX` terbit, status `Draft`/`Diajukan` | - | To Do | |
| TS-PM01-002 | Right | Simpan pemohon Lembaga tanpa NIK/susunan keluarga | 1. Pilih jenis Lembaga<br>2. Isi Nama Lembaga, Penanggung Jawab, Kontak<br>3. Klik Simpan | Data tersimpan tanpa kewajiban NIK dan susunan keluarga | - | To Do | |
| TS-PM01-003 | Right | Tambah dan hapus baris anggota keluarga | 1. Tambah 3 baris anggota<br>2. Hapus 1 baris<br>3. Simpan | Hanya 2 anggota tersimpan sesuai tabel | - | To Do | |
| TS-PM01-004 | Invalid | NIK berisi huruf | 1. Isi NIK `"32011234abcd5678"`<br>2. Klik Simpan | Pesan `"NIK harus terdiri dari 16 digit angka."` di bawah kolom; data tidak tersimpan | - | To Do | |
| TS-PM01-005 | Invalid | Nomor KK kosong | 1. Kosongkan Nomor KK<br>2. Klik Simpan | Pesan `"Nomor KK wajib diisi 16 digit."` tampil | - | To Do | |
| TS-PM01-006 | Invalid | NIK anggota keluarga tidak valid | 1. Isi anggota dengan NIK 10 digit<br>2. Klik Simpan | Validasi gagal pada baris anggota terkait | - | To Do | |
| TS-PM01-007 | Invalid | Lembaga tanpa Penanggung Jawab | 1. Pilih Lembaga<br>2. Kosongkan Nama Penanggung Jawab<br>3. Klik Simpan | Pesan wajib diisi tampil; data tidak tersimpan | - | To Do | |
| TS-PM01-008 | Boundary | NIK tepat 15, 16, dan 17 digit | 1. Isi NIK 15 digit → Simpan<br>2. Isi NIK 16 digit → Simpan<br>3. Isi NIK 17 digit → Simpan | 15 dan 17 digit ditolak; 16 digit diterima | - | To Do | |
| TS-PM01-009 | Boundary | Nomor KK tepat 15, 16, dan 17 digit | 1. Uji No KK 15, 16, 17 digit | Hanya 16 digit diterima | - | To Do | |
| TS-PM01-010 | Error | Gangguan basis data saat simpan | 1. Simulasikan kegagalan basis data<br>2. Klik Simpan | Pesan galat tampil; tidak ada data parsial tersimpan dan nomor registrasi tidak terpakai sia-sia | - | To Do | |
| TS-PM01-011 | Cross Check | Data tersimpan sesuai di basis data | 1. Simpan pemohon valid<br>2. Periksa tabel pemohon dan anggota keluarga | Semua kolom sesuai input; nomor registrasi unik; log audit `CREATE` tercatat | - | To Do | |
| TS-PM01-012 | Cross Check | Nomor registrasi unik | 1. Simpan 3 pemohon berurutan<br>2. Periksa kolom nomor registrasi | Nomor berbeda dan sesuai format `BMT-PM-YYYYMM-XXXX` | - | To Do | |

### 6. Pasca-kondisi (Post-conditions)

- Data pemohon dan anggota keluarga tersimpan dengan status awal `Draft`/`Diajukan`.
- Log audit mencatat aksi `CREATE` beserta aktor dan alamat IP.
- Pemeriksaan data ganda telah dijalankan sebelum data tersimpan.

### 7. Hasil Ringkasan Pengujian

| Keterangan | Hasil |
| :--- | :--- |
| Jumlah Skenario Lulus | - |
| Jumlah Skenario Gagal | - |
| Jumlah Skenario Diblokir | - |
| Kesimpulan Umum | - |

> Catatan: kolom *Actual Result*, *Status*, dan *Kesimpulan Umum* sengaja dikosongkan dan diisi oleh Tester setelah eksekusi pengujian.