# Test Scenario: FR-UMUM-01 — Layar Login Terpadu & Manajemen Sesi

> **Proyek:** BMT Connect — Subsistem Pendataan Penerima Manfaat (Baitulmal Tazkia / BMTZ)  
> **Versi FR:** 2.0 (mengacu FR Subsistem Pendataan Penerima Manfaat v2.0, 26 November 2026)  
> **Referensi:** SRS-REQ-01 / NFR-S1 · Mockup UI-01 · Skenario uji TS-UMUM-01  
> **Prioritas:** Must
> **Dokumen pasangan:** FR_Login_dan_Manajemen_Sesi.md

---

# TEST SCENARIO
## 1. Metodologi Testing

Metodologi testing memastikan fitur **Layar Login Terpadu & Manajemen Sesi** berjalan sesuai kebutuhan sistem.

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
| Idle timeout | 60 menit (59 menit → sesi aktif; 61 menit → sesi berakhir) |
| Masa aktif token | Maksimal 8 jam sejak diterbitkan |
| Nama pengguna / kata sandi | Wajib diisi (kosong ditolak); batas panjang minimum belum ditetapkan |

## 4. Cross Check Using Other Means

Langkah-langkah cross check:

1. Tester login menggunakan akun valid untuk tiap peran.
2. Tester memeriksa tabel pengguna di basis data.
3. Memastikan kolom kata sandi berisi hash (bcrypt/Argon2), bukan teks asli; peran dan status aktif sesuai.
4. Memeriksa klaim token JWT (waktu terbit dan kedaluwarsa) sesuai batas 8 jam.
5. Jika data sesuai dan pengguna diarahkan ke beranda, pengujian dianggap berhasil.

## Test Scenario: FR-UMUM-01 — Layar Login Terpadu & Manajemen Sesi

### 1. Metadata

| Atribut | Keterangan |
|---|---|
| Nama Proyek | BMT Connect — Subsistem Pendataan Penerima Manfaat (Baitulmal Tazkia / BMTZ) |
| Modul/Fitur yang Diuji | Layar Login Terpadu & Manajemen Sesi (FR-UMUM-01) |
| Tester | - |
| Tanggal Pengujian | [DD/MM/YYYY] |
| ID Test Scenario | TS-UMUM01-001 |
| Prioritas Pengujian | Kritis |
| Versi Aplikasi | [isi versi build] |
| Status Test Scenario | To Do |

### 2. Referensi Functional Requirement (FR)

| ID Functional Requirement | Deskripsi Functional Requirement |
|---|---|
| FR-UMUM-01 | Sistem menyediakan login terpadu dengan kredensial terenkripsi; menerbitkan token sesi JWT (maks. 8 jam, idle timeout 60 menit); menolak kredensial salah/akun nonaktif dengan pesan galat umum; menolak akses tanpa token dengan HTTP 401. |

### 3. Lingkungan Pengujian (Test Environment)

| Item | Keterangan |
|---|---|
| Jenis Perangkat | Web (Desktop & Mobile Responsive) |
| Sistem Operasi | Windows 10 / Android |
| Browser | Chrome [isi versi] |
| Konektivitas | Wi-Fi |

**Data Uji (Test Data) yang digunakan:**

- Nama pengguna & kata sandi valid untuk peran Admin Pendataan dan Staf Operasional.
- Nama pengguna yang tidak terdaftar.
- Kata sandi yang salah.
- Akun berstatus Nonaktif.
- Token sesi valid, kedaluwarsa, dan tidak ada (untuk uji endpoint).

### 4. Pra-kondisi Pengujian (Pre-conditions)

- Aplikasi BMT Connect (Subsistem Pendataan) dapat diakses melalui URL utama.
- Koneksi internet stabil.
- Akun, peran, dan status aktif sudah tersimpan di sistem (FR-PM-05).

### 5. Skenario Pengujian (Test Cases)

| ID Test Case | Type (RIGHT BICEP) | Tujuan Pengujian | Langkah Pengujian (Execution) | Expected Result | Actual Result | Status | Catatan |
|---|---|---|---|---|---|---|---|
| TS-UMUM01-001 | Right | Admin Pendataan dapat login | 1. Buka halaman login<br>2. Isi nama pengguna Admin valid<br>3. Isi kata sandi benar<br>4. Klik Login | Login berhasil, token sesi diterbitkan, pengguna masuk ke Beranda Pendataan | - | To Do | |
| TS-UMUM01-002 | Right | Staf Operasional dapat login | 1. Buka halaman login<br>2. Isi nama pengguna Staf valid<br>3. Isi kata sandi benar<br>4. Klik Login | Login berhasil, pengguna masuk ke Beranda dengan hak akses Staf | - | To Do | |
| TS-UMUM01-003 | Right | Kata sandi tersamar saat diketik | 1. Buka halaman login<br>2. Ketik pada kolom kata sandi | Karakter kata sandi ditampilkan tersamar (tidak terbaca) | - | To Do | |
| TS-UMUM01-004 | Invalid | Nama pengguna tidak terdaftar ditolak | 1. Isi nama pengguna tidak terdaftar<br>2. Isi kata sandi apa pun<br>3. Klik Login | Login ditolak, pesan "Nama pengguna atau kata sandi salah." | - | To Do | |
| TS-UMUM01-005 | Invalid | Kata sandi salah ditolak dengan pesan sama (tidak membocorkan) | 1. Isi nama pengguna valid<br>2. Isi kata sandi salah<br>3. Klik Login | Login ditolak, pesan identik dengan kasus nama pengguna tidak terdaftar | - | To Do | |
| TS-UMUM01-006 | Invalid | Akun nonaktif ditolak | 1. Isi kredensial benar milik akun Nonaktif<br>2. Klik Login | Login ditolak dengan pesan galat umum yang sama | - | To Do | |
| TS-UMUM01-007 | Invalid | Field wajib kosong | 1. Kosongkan nama pengguna dan/atau kata sandi<br>2. Klik Login | Validasi wajib diisi tampil; proses autentikasi tidak dijalankan | - | To Do | |
| TS-UMUM01-008 | Boundary | Sesi pada batas idle timeout 60 menit | 1. Login<br>2. Diamkan 59 menit lalu lakukan aksi<br>3. Ulangi: diamkan 61 menit lalu lakukan aksi | 59 menit: sesi masih aktif. 61 menit: sesi berakhir, diminta login ulang | - | To Do | |
| TS-UMUM01-009 | Boundary | Token melewati masa aktif 8 jam | 1. Login<br>2. Tetap aktif hingga lebih dari 8 jam<br>3. Lakukan aksi | Token kedaluwarsa; pengguna diminta login ulang meskipun tidak idle | - | To Do | |
| TS-UMUM01-010 | Error | Akses endpoint internal tanpa token | 1. Kirim request ke endpoint internal tanpa token sesi | Ditolak dengan HTTP 401 Unauthorized | - | To Do | |
| TS-UMUM01-011 | Cross Check | Kata sandi tersimpan sebagai hash | 1. Login dengan akun valid<br>2. Periksa tabel pengguna di basis data | Kolom kata sandi berisi hash bcrypt/Argon2, bukan teks asli; peran sesuai | - | To Do | |

### 6. Pasca-kondisi (Post-conditions)

- Sesi pengguna yang berhasil login tetap aktif hingga logout, idle timeout 60 menit, atau batas 8 jam.
- Kata sandi tidak pernah tersimpan atau tampil dalam bentuk teks asli.
- Percobaan login gagal tidak membuat sesi atau token terbit.

### 7. Hasil Ringkasan Pengujian

| Keterangan | Hasil |
|---|---|
| Jumlah Skenario Lulus | - |
| Jumlah Skenario Gagal | - |
| Jumlah Skenario Diblokir | - |
| Kesimpulan Umum | - |

> Catatan: kolom *Actual Result*, *Status*, dan *Kesimpulan Umum* sengaja dikosongkan dan diisi oleh Tester setelah eksekusi pengujian.
