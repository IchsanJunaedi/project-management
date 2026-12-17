# Test Scenario: FR-K9-005 — Pembatasan Akses Berbasis Peran (RBAC) & Pengelolaan Akun

## 0. Informasi Dokumen

| Atribut | Keterangan |
|---|---|
| ID Test Scenario | TS-K9-005 |
| FR yang diuji | FR-K9-005 *(kode sementara; asal FR-PM-05 v2.0)* |
| Proyek | BMT Connect — Subsistem Pendataan Penerima Manfaat (Baitulmal Tazkia / BMTZ) |
| Acuan | SRS-REQ-01, DC-01, DC-03, NFR-SEC-01, NFR-AUD-01, NFR-USB-01, SRS-REQ-07 (scope) |
| Dokumen requirement | `01-requirements/functional/K09-pendataan-penerima-manfaat/FR-K9-005-RBAC-PENGELOLAAN-AKUN/` (`user-story.md`, `field-validation.md`, `bpmn.xml`) |
| Prioritas Pengujian | Kritis |
| Versi Dokumen | 1.0 |
| Tanggal | 5 Desember 2026 |
| Status Dokumen | Draft |
| Penyusun / Reviewer | [Nama Anggota] / [Nama Reviewer] |

> Catatan: versi ini mengikuti SRS dengan satu peran (Admin Pendataan). Skenario "Staf membuka Pengelolaan Akun" dan "menu berbeda per peran" dari TS-PM-05 digantikan oleh skenario akses tanpa token (401), token kedaluwarsa, akun nonaktif, dan token klien API lintas scope (403).

## 1. Metodologi Testing

Pengujian memastikan fitur RBAC & Pengelolaan Akun berjalan sesuai FR-K9-005.

Tahapan:
- **A. Expectation / Expected Result** — hasil yang diharapkan berdasarkan requirement.
- **B. Execution** — langkah pengujian dijalankan sesuai skenario.
- **C. Actual Result** — hasil aktual dicatat setelah pengujian.

Klasifikasi hasil:
- **Success** — hasil sesuai expected result.
- **Failure** — hasil tidak sesuai expected result.
- **Error** — sistem mengalami kesalahan atau tidak berjalan.

## 2. Test Scenario (RIGHT BICEP)

| Kategori | Deskripsi |
|---|---|
| Right | Input benar dan valid |
| Boundary | Nilai batas dari input sistem |
| Invalid | Input yang tidak valid |
| Cross Check | Verifikasi hasil dengan sumber lain seperti basis data |
| Error | Memastikan sistem menangani kesalahan dengan baik |

## 3. Boundary Value Testing

| Input | Batas Nilai |
|---|---|
| Nama pengguna | 3 karakter (ditolak), 4 (diterima), 50 (diterima), 51 (ditolak) |
| Kata sandi | 7 karakter (ditolak), 8 (diterima), 72 (diterima), 73 (ditolak) |
| Peran akun | Tepat satu nilai: Admin Pendataan |
| Status akun | Aktif (boleh masuk) / Nonaktif (ditolak) |
| Jumlah akun aktif | Satu akun aktif terakhir tidak boleh dinonaktifkan; Admin tidak boleh menonaktifkan akunnya sendiri |
| Umur token sesi | Tepat 8 jam (masih sah menurut aturan "maksimal 8 jam") dan lebih dari 8 jam (kedaluwarsa) |

## 4. Cross Check Using Other Means

1. Tester membuat akun, mereset kata sandi, dan mengubah status sebagai Admin.
2. Tester memeriksa tabel `users` di basis data (status, hash kata sandi, peran).
3. Tester mengirim request langsung ke endpoint (Postman/cURL) dengan token yang tidak berhak dan memastikan HTTP 401/403 dari server, tanpa bergantung pada tampilan UI.
4. Tester memeriksa tabel `access_audit_logs` untuk entri perubahan akun.
5. Memastikan perubahan di UI tercermin di basis data dan penolakan terjadi di sisi server.

---

## Detail Eksekusi

### 1. Metadata

| Atribut | Keterangan |
|---|---|
| Tester | - |
| Tanggal Pengujian | [DD/MM/YYYY] |
| Versi Aplikasi | [isi versi build] |
| Status Test Scenario | To Do |

### 2. Referensi Requirement

| ID | Deskripsi |
|---|---|
| FR-K9-005 | Validasi hak akses di sisi server (401 tanpa token sah, 403 bila tidak berhak); hanya Admin Pendataan yang dapat membuat akun, mereset kata sandi, dan mengaktifkan/menonaktifkan akun; akun nonaktif ditolak masuk; perubahan akun tercatat pada log audit. |
| SRS-REQ-01 / DC-01 / DC-03 | Sumber requirement. |

### 3. Lingkungan Pengujian

| Item | Keterangan |
|---|---|
| Jenis Perangkat | Web (Desktop & Mobile Responsive) |
| Sistem Operasi | Windows 10 / Android |
| Browser | Chrome [isi versi] |
| Alat bantu | Postman / cURL untuk request langsung ke API |
| Konektivitas | Wi-Fi |

**Data uji:**
- Akun Admin Pendataan aktif (minimal dua akun, untuk uji penonaktifan).
- Akun Admin Pendataan nonaktif.
- Token sesi sah, token sesi kedaluwarsa (> 8 jam), dan tanpa token.
- Token klien API Kelompok 10 (`verification:read`/`verification:write`) dan Portal Transparansi (`transparency:aggregate_read`).

### 4. Pra-kondisi

- Pengguna dapat login (FR-UMUM-01).
- Minimal dua akun Admin Pendataan aktif tersedia.
- Akun Admin pertama tersedia melalui seeding (ASM-05-11).

### 5. Skenario Pengujian

| ID Test Case | Type | Tujuan Pengujian | Langkah Pengujian | Expected Result | Referensi | Actual Result | Status | Catatan |
|---|---|---|---|---|---|---|---|---|
| TC-K9-005-001 | Right | Admin membuat akun baru | 1. Login sebagai Admin<br>2. Buka Pengelolaan Akun<br>3. Isi Nama Pengguna, Nama Lengkap, Kata Sandi awal<br>4. Simpan | Akun baru terbentuk, status Aktif, peran Admin Pendataan, muncul di daftar | US-05-01, BR-05-06 | - | To Do | |
| TC-K9-005-002 | Right | Akun baru dapat login | 1. Logout<br>2. Login dengan akun yang baru dibuat | Login berhasil ke Beranda | US-05-01 | - | To Do | |
| TC-K9-005-003 | Right | Admin mereset kata sandi | 1. Pilih akun<br>2. Reset kata sandi dengan sandi baru valid<br>3. Login memakai sandi lama, lalu sandi baru | Sandi lama ditolak; sandi baru berhasil; sandi tersimpan sebagai hash | US-05-02, BR-05-09 | - | To Do | |
| TC-K9-005-004 | Right | Admin menonaktifkan akun | 1. Pilih akun aktif lain<br>2. Nonaktifkan, konfirmasi | Status Nonaktif tersimpan dan tampil pada daftar | US-05-03 | - | To Do | |
| TC-K9-005-005 | Right | Admin mengaktifkan kembali akun | 1. Pilih akun Nonaktif<br>2. Aktifkan | Status Aktif; akun dapat login kembali | US-05-03 | - | To Do | |
| TC-K9-005-006 | Right | Tampilan daftar akun | 1. Buka Pengelolaan Akun | Tabel menampilkan Nama Pengguna, Nama Lengkap, Peran, Status, Login Terakhir; tidak ada kata sandi/hash; "Ubah Peran" nonaktif dengan keterangan "Hanya tersedia satu peran." | US-05-04, ASM-05-02 | - | To Do | |
| TC-K9-005-007 | Invalid | Nama pengguna duplikat | 1. Buat akun dengan nama pengguna yang sudah ada (termasuk beda huruf besar/kecil) | Pesan "Nama pengguna sudah digunakan."; akun tidak terbentuk | US-05-01, BR-05-08 | - | To Do | |
| TC-K9-005-008 | Invalid | Field wajib kosong dan kata sandi pendek | 1. Kosongkan Nama Pengguna/Nama Lengkap<br>2. Isi kata sandi 5 karakter | Pesan spesifik di bawah masing-masing kolom (mis. "Kata sandi minimal 8 karakter."); akun tidak terbentuk | US-05-01, BR-05-09 | - | To Do | |
| TC-K9-005-009 | Invalid | Akses halaman/endpoint internal tanpa token | 1. Tanpa login, buka URL Pengelolaan Akun<br>2. Kirim request ke API pengelolaan akun tanpa token | HTTP 401; UI diarahkan ke Login; tidak ada data akun dikirim | US-05-05, BR-05-02 | - | To Do | |
| TC-K9-005-010 | Invalid | Token sesi kedaluwarsa | 1. Gunakan token berumur lebih dari 8 jam<br>2. Akses halaman internal | HTTP 401; pesan "Sesi Anda telah berakhir. Silakan masuk kembali."; diarahkan ke Login | US-05-05, BR-05-03 | - | To Do | |
| TC-K9-005-011 | Invalid | Peran selain Admin Pendataan dikirim lewat API | 1. Kirim request buat akun/ubah peran dengan peran = "Staf Operasional" atau nilai acak | Ditolak (HTTP 400/422) dengan "Peran tidak valid."; tidak ada perubahan | US-05-04, ASM-05-02 | - | To Do | |
| TC-K9-005-012 | Invalid | Sesi akun yang dinonaktifkan langsung tidak berlaku | 1. User B login (sesi aktif)<br>2. Admin A menonaktifkan User B<br>3. User B melakukan request berikutnya | HTTP 401 pada request berikutnya; User B tidak bisa melanjutkan | US-05-03, US-05-07, BR-05-11 | - | To Do | |
| TC-K9-005-013 | Invalid | Token klien API dipakai di luar scope | 1. Pakai token Kel. 10 untuk endpoint Pengelolaan Akun<br>2. Pakai token Kel. 10 untuk IF-03 rekap publik<br>3. Pakai token Portal Transparansi untuk IF-02 | Semua ditolak HTTP 403 Forbidden; tidak ada akun/data berubah atau bocor | US-05-06, BR-05-18 | - | To Do | |
| TC-K9-005-014 | Boundary | Admin menonaktifkan akunnya sendiri | 1. Login sebagai Admin<br>2. Coba nonaktifkan akun sendiri | Ditolak: "Anda tidak dapat menonaktifkan akun Anda sendiri."; status tidak berubah | US-05-03, BR-05-12 | - | To Do | |
| TC-K9-005-015 | Boundary | Akun aktif terakhir dan penonaktifan bersamaan | 1. Siapkan dua Admin aktif (A dan B)<br>2. A dan B saling menonaktifkan hampir bersamaan<br>3. Periksa jumlah akun aktif | Minimal satu akun tetap aktif; permintaan yang membuat nol akun aktif ditolak "Akun aktif terakhir tidak dapat dinonaktifkan." | US-05-03, BR-05-13 | - | To Do | |
| TC-K9-005-016 | Error | Middleware tidak dapat membaca peran/status akun | 1. Simulasikan kegagalan pembacaan peran (mis. tabel/ layanan tidak tersedia)<br>2. Akses fitur | Akses ditolak (fail-safe); tidak ada akses default atau data yang dikirim | US-05-05, BR-05-05 | - | To Do | |
| TC-K9-005-017 | Cross Check | Penolakan 403 berasal dari server dan layar Akses Ditolak | 1. Kirim request langsung dengan token yang sah tetapi tidak berhak (token klien API)<br>2. Pada peramban, akses halaman internal dengan sesi yang tidak berhak | Respons API HTTP 403; UI menampilkan "Akses Ditolak" dengan tautan ke Beranda | US-05-05, BR-05-04 | - | To Do | |
| TC-K9-005-018 | Cross Check | Manipulasi UI tidak membuka akses | 1. Tanpa login/dengan akun nonaktif, ubah DOM/URL agar menu Pengelolaan Akun tampil atau tombol aktif<br>2. Jalankan aksi | Server tetap menolak (401/403); tidak ada perubahan data | US-05-05, BR-05-01 | - | To Do | |
| TC-K9-005-019 | Cross Check | Perubahan akun tercatat pada log audit | 1. Buat akun, reset sandi, ubah status<br>2. Periksa menu Log Audit dan tabel `access_audit_logs` | Setiap aksi tercatat dengan aktor, akun sasaran, jenis aksi, IP, dan waktu; tidak ada tombol ubah/hapus pada log | US-05-08, BR-05-16, BR-05-17 | - | To Do | |
| TC-K9-005-020 | Cross Check | Data basis data sesuai UI | 1. Buat akun, reset sandi, ubah status lewat UI<br>2. Periksa tabel `users` | `is_active` dan peran sesuai UI; `password_hash` berupa hash (bukan teks biasa) dan berubah setelah reset | US-05-04, BR-05-09 | - | To Do | |
| TC-K9-005-021 | Invalid | Akun nonaktif mencoba login | 1. Isi kredensial benar milik akun Nonaktif<br>2. Klik Login | Ditolak dengan "Nama pengguna atau kata sandi salah."; tidak ada token sesi diterbitkan | US-05-07, BR-05-10 | - | To Do | |
| TC-K9-005-022 | Boundary | Batas panjang nama pengguna dan kata sandi | 1. Uji nama pengguna 3/4/50/51 karakter<br>2. Uji kata sandi 7/8/72/73 karakter | 4 dan 50 diterima, 3 dan 51 ditolak; 8 dan 72 diterima, 7 dan 73 ditolak; pesan spesifik per kolom | US-05-01, FLD-05-01, FLD-05-04 | - | To Do | |
| TC-K9-005-023 | Error | Gagal menyimpan perubahan akun | 1. Simulasikan gangguan basis data saat Simpan | Pesan "Perubahan tidak dapat disimpan. Silakan coba lagi."; tidak ada perubahan parsial; aplikasi tidak crash | US-05-01 | - | To Do | |
| TC-K9-005-024 | Cross Check | Pesan login tidak membocorkan penyebab | 1. Login dengan (a) akun nonaktif, (b) sandi salah, (c) nama pengguna tidak ada | Ketiganya menampilkan pesan identik "Nama pengguna atau kata sandi salah." | US-05-07, BR-05-10 | - | To Do | |

### 6. Pasca-kondisi

- Hanya Admin Pendataan yang dapat mengubah data akun.
- Akun Nonaktif tidak dapat memperoleh sesi baru dan sesi aktifnya tidak berlaku.
- Penolakan akses menghasilkan HTTP 401/403 dari sisi server.
- Minimal satu akun aktif selalu tersedia.
- Setiap perubahan akun tercatat pada log audit.

### 7. Hasil Ringkasan Pengujian

| Keterangan | Hasil |
|---|---|
| Jumlah Skenario Lulus | - |
| Jumlah Skenario Gagal | - |
| Jumlah Skenario Diblokir | - |
| Kesimpulan Umum | - |

> Catatan: kolom *Actual Result*, *Status*, dan *Kesimpulan Umum* dikosongkan dan diisi Tester setelah eksekusi.

## 8. Matriks Keterlacakan Test Case → Requirement

| Kelompok Test Case | User Story | Aturan Bisnis |
|---|---|---|
| 001, 002, 007, 008, 022, 023 | US-05-01 | BR-05-06, 08, 09 |
| 003 | US-05-02 | BR-05-09, 15 |
| 004, 005, 012, 014, 015 | US-05-03 | BR-05-11, 12, 13, 14 |
| 006, 011, 020 | US-05-04 | BR-05-06, 07, 20 |
| 009, 010, 016, 017, 018 | US-05-05 | BR-05-01 s.d. 05 |
| 013 | US-05-06 | BR-05-18 |
| 012, 021, 024 | US-05-07 | BR-05-10, 11 |
| 019 | US-05-08 | BR-05-16, 17 |

## 9. Riwayat Perubahan

| Versi | Tanggal | Penyusun | Perubahan |
|---|---|---|---|
| 1.0 | 5 Desember 2026 | [Nama Anggota] | Dokumen awal dari TS-PM-05; disesuaikan dengan peran tunggal SRS; ditambah uji 401, token kedaluwarsa, sesi dicabut, lintas scope klien API, balapan penonaktifan, batas panjang, dan anti-enumerasi login. |

## 10. Persetujuan (Sign-off)

| Peran | Nama | Tanggal | Tanda Tangan / Persetujuan |
|---|---|---|---|
| Penyusun | [Nama Anggota] | | |
| Reviewer | [Nama Reviewer] | | |
| Penyetuju | [Pak Endy / Dosen] | | |
