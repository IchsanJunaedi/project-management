# User Story — FR-08: Pengendalian Akses Berbasis Peran (RBAC) & Jejak Audit

## Informasi Fitur

* **Kode Fitur:** FR-08
* **Judul Modul:** Laporan dan Penghimpunan Tutup Periode
* **Aktor Utama:** Admin Sistem & Pengawas / Auditor

## Kisah Pengguna (User Story)

> Sebagai **Admin Sistem dan Pengawas**, saya ingin menegakkan pembatasan akses berbasis peran (*Role-Based Access Control* / RBAC) serta mencatat jejak audit secara otomatis dan permanen untuk setiap aktivitas penting di modul tutup periode, sehingga keamanan data keuangan dan akuntabilitas lembaga terjaga.

## Skenario Penggunaan

1. **Skenario Normal — Pengendalian Akses Berbasis Peran (RBAC):**

   * Pengguna masuk ke sistem dan memperoleh sesi sesuai perannya (*Admin*, *Staf Keuangan*, *Pimpinan*, *Pengawas*, atau *Volunteer*).
   * Sistem menyesuaikan tampilan menu dan hak eksekusi fitur secara otomatis (misalnya *Pimpinan* hanya dapat melihat/mengunduh laporan tanpa akses input koreksi atau ekspor Balaka; *Volunteer* tidak memiliki akses ke seluruh modul tutup periode).

2. **Skenario Alternatif — Upaya Akses Tidak Sah (`403 Forbidden`):**

   * Pengguna tanpa wewenang (seperti *Volunteer*) mencoba membuka rute halaman tutup periode secara langsung.
   * Sistem memblokir akses, menampilkan halaman **403 Akses Ditolak**, dan mencatat upaya akses ilegal ke log keamanan.

3. **Skenario Pemantauan Jejak Audit (*Audit Trail*):**

   * Setiap aksi penting pada FR-06 (pencatatan koreksi pasca-tutup), FR-07 (pengunduhan laporan & ekspor jurnal Balaka), serta perubahan konfigurasi peran otomatis terekam dalam log audit yang bersifat *append-only* (*immutable*).
   * Pengawas/Admin membuka halaman **Jejak Audit**, memfilter log berdasarkan rentang tanggal, aktor, atau jenis aksi, dan memeriksa detail *before/after snapshot*.

## Kriteria Penerimaan (Acceptance Criteria)

* \[ \] Matriks izin membedakan wewenang **Admin**, **Staf Keuangan**, **Pimpinan** (*read/download laporan*), **Pengawas** (*read laporan & audit*), dan **Volunteer** (*no access* / `403 Forbidden`).
* \[ \] Proteksi RBAC ditegakkan pada level antarmuka (menu/tombol) maupun penjaga rute/endpoint (*Route Guard*).
* \[ \] Setiap aktivitas penting pada FR-06, FR-07, dan FR-08 otomatis tercatat dengan metadata lengkap (`log_id`, `timestamp`, `actor`, `role`, `action`, `target`, `status`).
* \[ \] Log jejak audit bersifat **immutable / append-only** (tidak dapat diubah maupun dihapus oleh siapa pun melalui antarmuka maupun API).