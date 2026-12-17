# Field, Tipe Data, dan Validasi — FR-002: Memilih Donasi Berulang

*Catatan: SRS Draft v0.2 belum menetapkan struktur kolom basis data secara rinci. Daftar berikut merupakan pemetaan informasi konseptual.*

| Informasi / Field Konseptual | Tipe Data | Wajib (Required) | Aturan Validasi | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Dukungan donasi berulang pada program** | `BOOLEAN` *(Konseptual)* | Ya | Pilihan donasi berulang hanya dapat dilanjutkan jika konfigurasi program bernilai mendukung (`true`). | Perlu konfirmasi bentuk data |
| **Aktivasi opsi donasi berulang** | `BOOLEAN` *(Konseptual)* | Ya | Opsi harus dalam status aktif untuk dapat ditampilkan di antarmuka. | Perlu konfirmasi pengelola |
| **Dukungan metode pembayaran** | Belum ditentukan | Kondisional | Memvalidasi apakah kanal pembayaran yang dipilih mendukung skema berulang (mengacu OQ-002). | Perlu konfirmasi |
| **Pilihan donasi berulang** | `BOOLEAN` / `ENUM` *(Konseptual)* | Ya | Hanya dapat dipilih oleh donatur apabila opsi tersedia dan tampil pada halaman. | Perlu konfirmasi |
