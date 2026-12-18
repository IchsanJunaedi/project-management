# Test Scenario: FR-K9-004 — Pencarian, Pemfilteran (Masking NIK/No. KK) & Rekapitulasi Agregat

## 0. Informasi Dokumen

| Atribut | Keterangan |
|---|---|
| ID Test Scenario | TS-K9-004 |
| FR yang diuji | FR-K9-004 *(kode sementara; asal FR-PM-04 v2.0)* |
| Proyek | BMT Connect — Subsistem Pendataan Penerima Manfaat (Baitulmal Tazkia / BMTZ) |
| Acuan | SRS-REQ-05, NFR-PRV-01, NFR-PRF-01, NFR-USB-01, SRS-REQ-06 |
| Dokumen requirement | `01-requirements/functional/K09-pendataan-penerima-manfaat/FR-K9-004-PENCARIAN-FILTER-REKAP/` (`user-story.md`, `field-validation.md`, `bpmn.xml`) |
| Prioritas Pengujian | Kritis |
| Versi Dokumen | 1.0 |
| Tanggal | 5 Desember 2026 |
| Status Dokumen | Draft |
| Penyusun / Reviewer | [Nama Anggota] / [Nama Reviewer] |

## 1. Metodologi Testing

Pengujian memastikan fitur Pencarian, Pemfilteran (Masking NIK/No. KK) & Rekapitulasi Agregat berjalan sesuai FR-K9-004.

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
| Rentang tanggal | Akhir = awal (valid); akhir sehari sebelum awal (ditolak); hanya satu tanggal terisi (batas terbuka) |
| Hasil pencarian | 0 hasil (keadaan kosong), 1 hasil, banyak hasil |
| Paginasi | 20 hasil (1 halaman) dan 21 hasil (2 halaman) |
| Kata kunci | 100 karakter (diterima) dan 101 karakter (ditolak) |
| NIK tersamar | Selalu tersamar pada daftar (4 digit awal terlihat) |
| Kinerja | 50.000 rekaman, ≤ 2 detik |

## 4. Cross Check Using Other Means

1. Tester menjalankan pencarian/filter pada daftar.
2. Tester menjalankan query setara pada basis data.
3. Memastikan jumlah dan isi hasil sama; NIK dan No. KK di UI tersamar sedangkan di basis data utuh.
4. Memastikan angka rekap sama dengan hasil `COUNT` per kategori, jenis pemohon, dan status pada periode yang sama.
5. Memeriksa respons jaringan (tab Network) bahwa NIK/No. KK pada daftar sudah tersamar dari server.
6. Memeriksa tabel log audit untuk entri `VIEW_DETAIL`.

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
| FR-K9-004 | Pencarian (Nama/No. Registrasi/NIK 4 digit terakhir atau penuh), filter (Kategori, Status, Rentang Tanggal) dengan NIK/No. KK tersamar, dan rekap agregat per kategori, jenis pemohon, status, dan periode tanpa PII dan tanpa nominal. |
| SRS-REQ-05 / NFR-PRV-01 / NFR-PRF-01 | Sumber requirement. |

### 3. Lingkungan Pengujian

| Item | Keterangan |
|---|---|
| Jenis Perangkat | Web (Desktop & Mobile Responsive) |
| Sistem Operasi | Windows 10 / Android |
| Browser | Chrome [isi versi] |
| Konektivitas | Wi-Fi |

**Data uji:**
- Pemohon Perorangan/KK dan Lembaga dengan beragam kategori dan keenam status (Diajukan, DitandaiGanda, SiapVerifikasi, DalamVerifikasi, Layak, TidakLayak).
- Variasi tanggal pengajuan, termasuk satu hari dengan beberapa pemohon.
- Pemohon dengan nama mirip, dan NIK berakhiran sama (untuk uji 4 digit terakhir).
- Dataset 50.000 rekaman untuk uji kinerja.
- Rentang tanggal valid dan tidak valid.

### 4. Pra-kondisi

- Admin Pendataan sudah login dengan sesi sah (FR-UMUM-01 / FR-K9-005).
- Data uji tersimpan.

### 5. Skenario Pengujian

| ID Test Case | Type | Tujuan Pengujian | Langkah Pengujian | Expected Result | Referensi | Actual Result | Status | Catatan |
|---|---|---|---|---|---|---|---|---|
| TC-K9-004-001 | Right | Cari berdasarkan Nama | 1. Buka Daftar Pemohon<br>2. Ketik sebagian Nama (huruf besar/kecil bebas)<br>3. Tekan cari | Hanya pemohon yang namanya cocok tampil | US-04-01, BR-04-01 | - | To Do | |
| TC-K9-004-002 | Right | Cari berdasarkan Nomor Registrasi | 1. Ketik nomor registrasi lengkap | Satu pemohon sesuai tampil | US-04-01, BR-04-01 | - | To Do | |
| TC-K9-004-003 | Right | Cari berdasarkan NIK 16 digit | 1. Ketik NIK 16 digit | Pemohon sesuai tampil dengan NIK tersamar | US-04-01, BR-04-01 | - | To Do | |
| TC-K9-004-004 | Right | Cari berdasarkan 4 digit terakhir NIK | 1. Ketik 4 digit terakhir NIK | Semua pemohon dengan akhiran NIK tersebut tampil, NIK tersamar | US-04-01, BR-04-01 | - | To Do | |
| TC-K9-004-005 | Right | Filter Kategori Bantuan saja | 1. Pilih satu kategori<br>2. Terapkan | Hanya pemohon pada kategori tersebut tampil | US-04-02, BR-04-03 | - | To Do | |
| TC-K9-004-006 | Right | Kombinasi kata kunci + Kategori + Status + Rentang Tanggal | 1. Isi kata kunci<br>2. Pilih kategori dan status<br>3. Isi rentang tanggal valid | Hasil memenuhi semua kriteria sekaligus | US-04-02, BR-04-03, BR-04-05 | - | To Do | |
| TC-K9-004-007 | Right | Rekap agregat per kategori, jenis pemohon, dan status | 1. Buka Rekap Pendataan<br>2. Pilih periode valid | Jumlah Perorangan/KK, Lembaga, dan tiap status per kategori tampil | US-04-05, BR-04-09 | - | To Do | |
| TC-K9-004-008 | Right | Atur Ulang filter | 1. Terapkan beberapa filter<br>2. Klik Atur Ulang | Field kosong; daftar tanpa filter tampil | US-04-02 | - | To Do | |
| TC-K9-004-009 | Boundary | Tanggal akhir sama dengan tanggal awal | 1. Isi awal = akhir<br>2. Terapkan | Diterima; hasil untuk satu hari tampil | US-04-03, BR-04-04 | - | To Do | |
| TC-K9-004-010 | Boundary | Tanggal akhir sehari sebelum tanggal awal | 1. Isi awal 10/11/2026, akhir 09/11/2026<br>2. Terapkan | Pesan "Tanggal akhir tidak boleh sebelum tanggal awal."; hasil tidak diproses | US-04-03, BR-04-04 | - | To Do | |
| TC-K9-004-011 | Boundary | Jumlah hasil 0, 1, dan banyak | 1. Cari kata kunci tanpa hasil<br>2. Cari yang menghasilkan 1<br>3. Cari yang menghasilkan banyak | 0: keadaan kosong; 1: satu baris; banyak: daftar berpaginasi | BR-04-07, BR-04-08 | - | To Do | |
| TC-K9-004-012 | Boundary | Paginasi 20 dan 21 hasil | 1. Siapkan filter yang menghasilkan tepat 20 hasil lalu 21 hasil | 20: satu halaman; 21: dua halaman (20 + 1); urut tanggal pengajuan terbaru | BR-04-08 | - | To Do | |
| TC-K9-004-013 | Boundary | Panjang kata kunci 100 dan 101 karakter | 1. Isi 100 karakter, cari<br>2. Isi 101 karakter, cari | 100: diproses; 101: pesan "Kata kunci maksimal 100 karakter." | FLD-04-01 | - | To Do | |
| TC-K9-004-014 | Boundary | Hanya satu tanggal terisi | 1. Isi hanya tanggal awal, terapkan<br>2. Isi hanya tanggal akhir, terapkan | Batas lain terbuka; hasil sesuai batas yang diisi | ASM-04-06 | - | To Do | |
| TC-K9-004-015 | Invalid | Rentang terbalik pada Rekap dan melalui API langsung | 1. Pada Rekap isi akhir < awal<br>2. Kirim request ke endpoint rekap/daftar dengan akhir < awal (melewati UI) | Rekap: pesan validasi periode. API: ditolak (HTTP 400/422) dengan pesan yang sama; tidak ada data dihitung | US-04-03, BR-04-04 | - | To Do | |
| TC-K9-004-016 | Invalid | Pencarian tanpa hasil | 1. Cari kata kunci yang tidak ada | Keadaan kosong "Data tidak ditemukan." tanpa galat | US-04-01, BR-04-07 | - | To Do | |
| TC-K9-004-017 | Invalid | Pencarian berdasarkan No. KK | 1. Ketik No. KK 16 digit milik pemohon | Tidak ada pemohon yang dikembalikan berdasarkan No. KK; keadaan kosong tanpa galat | BR-04-02 | - | To Do | |
| TC-K9-004-018 | Invalid | Format tanggal tidak valid | 1. Masukkan tanggal tidak valid (mis. 31/02/2026) melalui UI atau API | Pesan "Format tanggal tidak valid."; hasil tidak diproses | FLD-04-04, 05 | - | To Do | |
| TC-K9-004-019 | Invalid | Kata kunci berisi karakter khusus / pola injeksi | 1. Isi `' OR 1=1 --` atau `<script>alert(1)</script>`<br>2. Cari | Diperlakukan sebagai teks biasa; keadaan kosong; tidak ada galat, tidak ada data bocor, tidak ada skrip berjalan | FLD-04-01 | - | To Do | |
| TC-K9-004-020 | Invalid | Akses tanpa sesi sah | 1. Panggil endpoint daftar/rekap tanpa token atau dengan token kedaluwarsa | HTTP 401; tidak ada data dikirim; UI mengarahkan ke Login | BR-04-15 | - | To Do | |
| TC-K9-004-021 | Error | Gangguan basis data saat pencarian | 1. Simulasikan gangguan basis data<br>2. Jalankan pencarian | Pesan "Data tidak dapat dimuat. Silakan coba lagi."; aplikasi tidak crash; tidak ada data parsial | US-04-07, BR-04-13 | - | To Do | |
| TC-K9-004-022 | Error | Gangguan basis data saat memuat Rekap | 1. Simulasikan gangguan<br>2. Buka Rekap | Pesan galat yang sama; tidak ada angka parsial | BR-04-13 | - | To Do | |
| TC-K9-004-023 | Cross Check | Pencarian, filter, dan rekap tidak mengubah data | 1. Catat checksum/`updated_at` data pemohon<br>2. Jalankan beberapa pencarian, filter, dan rekap<br>3. Bandingkan | Tidak ada perubahan data | BR-04-11 | - | To Do | |
| TC-K9-004-024 | Cross Check | Masking NIK/No. KK dan Zero PII pada rekap | 1. Periksa kolom NIK dan No. KK pada daftar (UI dan respons jaringan)<br>2. Periksa seluruh halaman dan respons Rekap | NIK/No. KK tersamar sejak dari server; rekap tidak memuat nama, NIK, No. KK, maupun nominal | US-04-04, BR-04-06, BR-04-09 | - | To Do | |
| TC-K9-004-025 | Cross Check | Angka rekap sama dengan basis data | 1. Hitung `COUNT` per kategori, jenis pemohon, status, dan periode di basis data<br>2. Bandingkan dengan Rekap | Angka identik | US-04-05, BR-04-09 | - | To Do | |
| TC-K9-004-026 | Cross Check | Rekap konsisten dengan daftar | 1. Terapkan kriteria yang sama pada Daftar<br>2. Bandingkan total hasil dengan angka rekap | Jumlah identik | BR-04-10 | - | To Do | |
| TC-K9-004-027 | Cross Check | Pembukaan detail tercatat pada log audit | 1. Klik "Lihat Detail" pada satu pemohon<br>2. Periksa Log Audit dan tabel `access_audit_logs` | Terdapat entri `VIEW_DETAIL` dengan aktor, ID pemohon, IP, dan stempel waktu | US-04-06, BR-04-12 | - | To Do | |
| TC-K9-004-028 | Boundary | Kinerja pada 50.000 rekaman | 1. Muat 50.000 rekaman<br>2. Jalankan pencarian dan buka Rekap, ukur waktu respons | Masing-masing ≤ 2 detik | US-04-07, BR-04-14, NFR-PRF-01 | - | To Do | |

### 6. Pasca-kondisi

- Pencarian dan rekap bersifat baca saja (tidak mengubah data).
- Tidak ada PII utuh atau nominal bantuan yang tampil pada daftar (NIK/No. KK tersamar) maupun rekap.
- Pembukaan detail pemohon dari daftar tercatat pada log audit.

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
| 001–004, 016, 017, 019 | US-04-01 | BR-04-01, 02, 07 |
| 005, 006, 008, 012, 014 | US-04-02 | BR-04-03, 05, 08 |
| 009, 010, 015, 018 | US-04-03 | BR-04-04 |
| 024 | US-04-04 | BR-04-06 |
| 007, 024, 025, 026 | US-04-05 | BR-04-09, 10 |
| 023, 027 | US-04-06 | BR-04-11, 12 |
| 013, 020, 021, 022, 028 | US-04-07 | BR-04-13, 14, 15 |

## 9. Riwayat Perubahan

| Versi | Tanggal | Penyusun | Perubahan |
|---|---|---|---|
| 1.0 | 5 Desember 2026 | [Nama Anggota] | Dokumen awal dari TS-PM-04 dan requirement FR-K9-004; ditambah uji 4 digit terakhir NIK, paginasi, kinerja, injeksi, dan akses tanpa sesi. |

## 10. Persetujuan (Sign-off)

| Peran | Nama | Tanggal | Tanda Tangan / Persetujuan |
|---|---|---|---|
| Penyusun | [Nama Anggota] | | |
| Reviewer | [Nama Reviewer] | | |
| Penyetuju | [Pak Endy / Dosen] | | |
