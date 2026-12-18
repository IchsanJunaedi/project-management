# Test Scenario: TS-PM-03 — Unggah Dokumen Pendukung Terenkripsi & Handoff Siap Verifikasi

> **Proyek:** BMT Connect — Subsistem Pendataan Penerima Manfaat (Baitulmal Tazkia / BMTZ)  
> **Versi FR:** 2.0 (mengacu FR Subsistem Pendataan Penerima Manfaat v2.0, 26 November 2026)  
> **Referensi:** SRS-REQ-04 / BRS-03 · Mockup UI-05 · Skenario uji TS-PM-03  
> **Prioritas:** Must

---

## 12. Metodologi Testing

Metodologi testing memastikan fitur **Unggah Dokumen Pendukung Terenkripsi & Handoff Siap Verifikasi** berjalan sesuai kebutuhan sistem.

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
| Ukuran berkas | Maks. 5 MB (uji 0 byte, 4,9 MB, tepat 5 MB, 5,1 MB) |
| Format berkas | PDF, JPG, PNG (uji `.docx`, `.exe`, `.gif` ditolak) |
| Umur pre-signed URL | 5 menit (uji akses pada menit ke-4:59 dan 5:01) |
| Dokumen wajib | Kurang satu dokumen wajib → tombol handoff nonaktif; lengkap → aktif |

## 15. Cross Check Using Other Means

Langkah-langkah cross check:
1. Tester mengunggah dokumen valid untuk satu pemohon.
2. Tester memeriksa object storage: berkas tersimpan terenkripsi (AES-256) pada bucket privat.
3. Memastikan tidak ada akses langsung tanpa pre-signed URL.
4. Memeriksa basis data: status pemohon menjadi `SiapVerifikasi` dan log audit `VIEW_DOC` tercatat.

---

## Detail Test Scenario: FR-PM-03 — Unggah Dokumen Pendukung Terenkripsi & Handoff Siap Verifikasi

### 1. Metadata

| Atribut | Keterangan |
| :--- | :--- |
| Nama Proyek | BMT Connect — Subsistem Pendataan Penerima Manfaat (Baitulmal Tazkia / BMTZ) |
| Modul/Fitur yang Diuji | Unggah Dokumen Pendukung Terenkripsi & Handoff Siap Verifikasi (FR-PM-03) |
| Tester | - |
| Tanggal Pengujian | `[DD/MM/YYYY]` |
| ID Test Scenario | `TS-PM03-001` |
| Prioritas Pengujian | Kritis |
| Versi Aplikasi | `[isi versi build]` |
| Status Test Scenario | To Do |

### 2. Referensi Functional Requirement (FR)

| ID Functional Requirement | Deskripsi Functional Requirement |
| :--- | :--- |
| FR-PM-03 | Unggah dokumen (PDF/JPG/PNG, maks. 5 MB) ke penyimpanan terenkripsi AES-256 dengan pratinjau pre-signed URL 5 menit, serta tombol Tandai Siap Verifikasi yang aktif hanya bila dokumen wajib lengkap. |

### 3. Lingkungan Pengujian (Test Environment)

| Item | Keterangan |
| :--- | :--- |
| Jenis Perangkat | Web (Desktop & Mobile Responsive) |
| Sistem Operasi | Windows 10 / Android |
| Browser | Chrome `[isi versi]` |
| Konektivitas | Wi-Fi |

**Data Uji (Test Data) yang digunakan:**
- Berkas PDF, JPG, PNG valid (KTP, KK, SKTM/Proposal).
- Berkas 0 byte, 5 MB, di atas 5 MB, dan format `.docx`/`.exe`.
- Pemohon dengan data lengkap dan pemohon dengan dokumen wajib belum lengkap.

### 4. Pra-kondisi Pengujian (Pre-conditions)

- Pengguna sudah login.
- Pemohon dengan biodata dan susunan keluarga sudah tersimpan (FR-PM-01).
- Object storage privat terenkripsi dan log audit berfungsi.

### 5. Skenario Pengujian (Test Cases)

| ID Test Case | Type (RIGHT BICEP) | Tujuan Pengujian | Langkah Pengujian (Execution) | Expected Result | Actual Result | Status | Catatan |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| TS-PM03-001 | Right | Unggah PDF/JPG/PNG valid | 1. Buka Detail Pemohon<br>2. Pilih jenis KTP dan berkas valid<br>3. Unggah | Berkas tersimpan dan tampil pada daftar dokumen | - | To Do | |
| TS-PM03-002 | Right | Pratinjau melalui pre-signed URL | 1. Klik pratinjau dokumen | Dokumen terbuka lewat URL bertanda tangan; aksi `VIEW_DOC` tercatat | - | To Do | |
| TS-PM03-003 | Right | Tandai Siap Verifikasi saat lengkap | 1. Lengkapi KTP, KK, SKTM/Proposal<br>2. Klik Tandai Siap Verifikasi (Kel. 10) | Status berubah menjadi `SiapVerifikasi` | - | To Do | |
| TS-PM03-004 | Invalid | Format tidak didukung | 1. Unggah berkas `.docx` | Ditolak dengan pesan galat eksplisit | - | To Do | |
| TS-PM03-005 | Invalid | Berkas kosong 0 byte | 1. Unggah berkas 0 byte | Ditolak dengan pesan galat eksplisit | - | To Do | |
| TS-PM03-006 | Invalid | Jenis Lainnya tanpa keterangan | 1. Pilih jenis Lainnya<br>2. Kosongkan keterangan<br>3. Unggah | Ditolak; keterangan wajib diisi | - | To Do | |
| TS-PM03-007 | Invalid | Handoff sebelum dokumen wajib lengkap | 1. Unggah hanya KTP<br>2. Periksa tombol Tandai Siap Verifikasi | Tombol nonaktif; status tidak dapat diubah | - | To Do | |
| TS-PM03-008 | Boundary | Batas ukuran 5 MB | 1. Unggah 4,9 MB<br>2. Unggah tepat 5 MB<br>3. Unggah 5,1 MB | 4,9 MB dan 5 MB diterima; 5,1 MB ditolak | - | To Do | |
| TS-PM03-009 | Boundary | Umur pre-signed URL 5 menit | 1. Buat URL pratinjau<br>2. Akses pada menit 4:59<br>3. Akses pada menit 5:01 | 4:59 berhasil; 5:01 gagal/kedaluwarsa | - | To Do | |
| TS-PM03-010 | Error | Gagal menyimpan ke storage | 1. Simulasikan gangguan object storage<br>2. Unggah berkas valid | Pesan galat tampil; tidak ada catatan dokumen yatim di basis data | - | To Do | |
| TS-PM03-011 | Cross Check | Enkripsi dan privasi berkas | 1. Unggah dokumen<br>2. Periksa konfigurasi bucket dan akses URL langsung tanpa tanda tangan | Berkas terenkripsi AES-256; akses tanpa pre-signed URL ditolak | - | To Do | |
| TS-PM03-012 | Cross Check | Status dan API konsisten | 1. Tandai Siap Verifikasi<br>2. Periksa basis data<br>3. Panggil `GET ready-for-verification` | Status `SiapVerifikasi` di DB dan pemohon muncul pada respons API | - | To Do | |

### 6. Pasca-kondisi (Post-conditions)

- Dokumen tersimpan terenkripsi pada penyimpanan privat.
- Setiap pratinjau dokumen tercatat pada log audit.
- Pemohon berstatus `SiapVerifikasi` hanya bila seluruh syarat kelengkapan terpenuhi.

### 7. Hasil Ringkasan Pengujian

| Keterangan | Hasil |
| :--- | :--- |
| Jumlah Skenario Lulus | - |
| Jumlah Skenario Gagal | - |
| Jumlah Skenario Diblokir | - |
| Kesimpulan Umum | - |

> Catatan: kolom *Actual Result*, *Status*, dan *Kesimpulan Umum* sengaja dikosongkan dan diisi oleh Tester setelah eksekusi pengujian.