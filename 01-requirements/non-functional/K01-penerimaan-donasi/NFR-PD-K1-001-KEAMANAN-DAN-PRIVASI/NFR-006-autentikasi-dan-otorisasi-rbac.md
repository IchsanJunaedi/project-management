# NFR-006: Autentikasi dan Pembatasan Akses Berbasis Peran (RBAC)

| Atribut | Keterangan |
|---|---|
| ID Kebutuhan | `NFR-006` |
| Kelompok | `NFR-PD-K1-001 (Keamanan dan Privasi)` |
| Kategori | Security — autentikasi/RBAC |
| Prioritas | `TBD` |
| Status | `DRAF` |
| Business Requirement | `TBD` |
| FR Terkait | `FR-006–012, FR-015–016, FR-019–023` |
| Standar Acuan | `ISO/IEC 27001`, `UU PDP No. 27 Tahun 2022` |
| Metode Verifikasi | T (Test), I (Inspection) |

## Deskripsi Kebutuhan
Akses data donatur, transaksi, *dashboard*, laporan, ekspor, dan audit dibatasi berdasarkan peran. Peran rancangan terdiri atas `Super Admin`, `Admin Donasi`, `Petugas Donasi`, `Pimpinan/Manajemen`, dan `Donatur`. Donatur hanya dapat melihat data miliknya, sedangkan pengelolaan akun dan *role* hanya dilakukan oleh `Super Admin`.

## Ukuran / Kriteria Terukur
- Setiap *endpoint* dan antarmuka menegakkan otorisasi sesuai peran rancangan (`401` untuk tidak terautentikasi dan `403` untuk tidak berwenang).
- Donatur hanya dapat mengakses data miliknya sendiri.
- Pengelolaan akun dan *role* hanya dapat dijalankan oleh `Super Admin`.
- Matriks hak akses rinci dan persetujuan BMT: `TBD` (`D-NFR-12`).

## Konsekuensi Teknis
- Setiap rute API dan halaman antarmuka memerlukan *middleware* autentikasi dan pemeriksaan otorisasi berbasis peran serta kepemilikan sumber daya (*resource ownership* untuk Donatur).
- Pemisahan hak pengelolaan akun/*role* ke `Super Admin` menuntut validasi khusus pada modul manajemen pengguna agar eskalasi hak akses tidak dimungkinkan oleh peran lain.
- Sebelum implementasi penuh atau rilis produksi, matriks hak akses rinci dan kebijakan autentikasi harus divalidasi dan disetujui oleh BMT (`D-NFR-12`).

## Metode Verifikasi
- **Test (`T`):** Uji matriks RBAC pada *endpoint* API dan antarmuka pengguna untuk memverifikasi kode respons `401`/`403` serta pembatasan data milik Donatur.
- **Inspection (`I`):** Pemeriksaan dokumen matriks hak akses rinci RBAC, konfigurasi kebijakan autentikasi, dan kesesuaian persetujuan BMT (`D-NFR-12`).
