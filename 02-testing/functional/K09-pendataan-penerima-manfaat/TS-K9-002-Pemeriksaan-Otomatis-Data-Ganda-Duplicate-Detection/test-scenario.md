# Test Scenario: TS-PM-02 — Pemeriksaan Otomatis Data Ganda (Duplicate Detection)

> **Proyek:** BMT Connect — Subsistem Pendataan Penerima Manfaat (Baitulmal Tazkia / BMTZ)  
> **Versi FR:** 2.0 (mengacu FR Subsistem Pendataan Penerima Manfaat v2.0, 26 November 2026)  
> **Referensi:** SRS-REQ-03 / BRS-02 · Mockup UI-04 · Skenario uji TS-PM-02  
> **Prioritas:** Must

---

## 12. Metodologi Testing

Metodologi testing memastikan fitur **Pemeriksaan Otomatis Data Ganda (Duplicate Detection)** berjalan sesuai kebutuhan sistem.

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
| Kemiripan Nama + Alamat | Ambang 80% (uji data berkemiripan ±79%, 80%, 81%) |
| NIK / Nomor KK | Kesamaan eksak 16 digit (satu digit berbeda → bukan kecocokan eksak) |
| Alasan melanjutkan | Kosong ditolak; panjang minimal belum ditetapkan |

## 15. Cross Check Using Other Means

Langkah-langkah cross check:
1. Tester menyiapkan pemohon lama di basis data (dengan anggota keluarga).
2. Tester mengajukan pemohon baru dengan data yang sama/mirip.
3. Memeriksa bahwa modal memuat nomor registrasi lama, persentase, dan status terakhir yang sesuai basis data.
4. Memeriksa pada basis data/log audit bahwa alasan dan status `DitandaiGanda` tersimpan, serta penanda tampil pada payload `GET ready-for-verification`.

---

## Detail Test Scenario: FR-PM-02 — Pemeriksaan Otomatis Data Ganda (Duplicate Detection)

### 1. Metadata

| Atribut | Keterangan |
| :--- | :--- |
| Nama Proyek | BMT Connect — Subsistem Pendataan Penerima Manfaat (Baitulmal Tazkia / BMTZ) |
| Modul/Fitur yang Diuji | Pemeriksaan Otomatis Data Ganda (Duplicate Detection) (FR-PM-02) |
| Tester | - |
| Tanggal Pengujian | `[DD/MM/YYYY]` |
| ID Test Scenario | `TS-PM02-001` |
| Prioritas Pengujian | Kritis |
| Versi Aplikasi | `[isi versi build]` |
| Status Test Scenario | To Do |

### 2. Referensi Functional Requirement (FR)

| ID Functional Requirement | Deskripsi Functional Requirement |
| :--- | :--- |
| FR-PM-02 | Sistem memindai kesamaan NIK/No KK dan kemiripan Nama+Alamat ≥ 80% pada tabel pemohon dan anggota keluarga, menampilkan modal peringatan, dan mewajibkan petugas membatalkan atau melanjutkan sebagai `DitandaiGanda` dengan alasan. |

### 3. Lingkungan Pengujian (Test Environment)

| Item | Keterangan |
| :--- | :--- |
| Jenis Perangkat | Web (Desktop & Mobile Responsive) |
| Sistem Operasi | Windows 10 / Android |
| Browser | Chrome `[isi versi]` |
| Konektivitas | Wi-Fi |

**Data Uji (Test Data) yang digunakan:**
- Pemohon existing dengan NIK, No KK, Nama, Alamat tertentu beserta anggota keluarganya.
- Pengajuan baru: NIK sama; No KK sama; Nama+Alamat mirip 79%/80%/81%; NIK sama dengan NIK anggota keluarga existing.
- Pengajuan baru tanpa kemiripan apa pun.

### 4. Pra-kondisi Pengujian (Pre-conditions)

- Pengguna sudah login.
- Data pemohon existing tersimpan di sistem.
- Form pemohon baru (FR-PM-01) berfungsi.

### 5. Skenario Pengujian (Test Cases)

| ID Test Case | Type (RIGHT BICEP) | Tujuan Pengujian | Langkah Pengujian (Execution) | Expected Result | Actual Result | Status | Catatan |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| TS-PM02-001 | Right | Deteksi NIK sama | 1. Ajukan pemohon baru dengan NIK sama dengan pemohon lama<br>2. Klik Simpan & Cek Duplikasi | Modal tampil memuat no. registrasi lama, persentase, dan status terakhir | - | To Do | |
| TS-PM02-002 | Right | Deteksi Nomor KK sama | 1. Ajukan pemohon dengan No KK sama dengan data lama<br>2. Klik Simpan & Cek Duplikasi | Modal peringatan tampil | - | To Do | |
| TS-PM02-003 | Right | Deteksi NIK pemohon sama dengan anggota keluarga existing | 1. Ajukan pemohon dengan NIK milik anggota KK pemohon lain<br>2. Klik Simpan & Cek Duplikasi | Modal peringatan tampil (pemindaian mencakup tabel anggota) | - | To Do | |
| TS-PM02-004 | Right | Lanjutkan sebagai DitandaiGanda dengan alasan | 1. Pada modal pilih Lanjutkan<br>2. Isi alasan<br>3. Konfirmasi | Data tersimpan berstatus `DitandaiGanda`; alasan tercatat | - | To Do | |
| TS-PM02-005 | Right | Batalkan pengajuan duplikat | 1. Pada modal pilih Batalkan Pengajuan (Duplikat) | Data tidak tersimpan; tidak ada pemohon baru | - | To Do | |
| TS-PM02-006 | Right | Tidak ada kemiripan | 1. Ajukan pemohon dengan data benar-benar baru<br>2. Klik Simpan | Modal tidak muncul; data tersimpan normal | - | To Do | |
| TS-PM02-007 | Invalid | Lanjutkan tanpa alasan | 1. Pada modal pilih Lanjutkan<br>2. Biarkan alasan kosong<br>3. Konfirmasi | Ditolak; pesan alasan wajib diisi | - | To Do | |
| TS-PM02-008 | Boundary | Kemiripan Nama+Alamat sekitar 80% | 1. Ajukan data berkemiripan ±79%<br>2. Ajukan data ±80%<br>3. Ajukan data ±81% | 79%: tidak terdeteksi. 80% dan 81%: terdeteksi | - | To Do | |
| TS-PM02-009 | Boundary | NIK berbeda satu digit | 1. Ajukan NIK berbeda 1 digit dengan Nama+Alamat tidak mirip | Bukan kecocokan eksak; tidak muncul modal | - | To Do | |
| TS-PM02-010 | Error | Pemindaian gagal karena gangguan basis data | 1. Simulasikan kegagalan basis data saat pemeriksaan<br>2. Klik Simpan | Pesan galat tampil dan data tidak tersimpan tanpa pemeriksaan *(perilaku dikonfirmasi pada Isu Terbuka)* | - | To Do | |
| TS-PM02-011 | Cross Check | Alasan tercatat pada audit dan API | 1. Simpan sebagai `DitandaiGanda` dengan alasan<br>2. Periksa log audit<br>3. Panggil `GET ready-for-verification` (setelah `SiapVerifikasi`) | Alasan ada pada riwayat audit dan payload API; penanda duplikasi tampil | - | To Do | |

### 6. Pasca-kondisi (Post-conditions)

- Tidak ada pemohon duplikat tersimpan tanpa keputusan petugas.
- Pemohon `DitandaiGanda` memiliki alasan tercatat pada riwayat audit.
- Pembatalan tidak meninggalkan data parsial di basis data.

### 7. Hasil Ringkasan Pengujian

| Keterangan | Hasil |
| :--- | :--- |
| Jumlah Skenario Lulus | - |
| Jumlah Skenario Gagal | - |
| Jumlah Skenario Diblokir | - |
| Kesimpulan Umum | - |

> Catatan: kolom *Actual Result*, *Status*, dan *Kesimpulan Umum* sengaja dikosongkan dan diisi oleh Tester setelah eksekusi pengujian.