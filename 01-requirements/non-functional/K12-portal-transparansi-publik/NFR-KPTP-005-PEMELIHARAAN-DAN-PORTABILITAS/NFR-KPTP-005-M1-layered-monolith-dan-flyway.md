### File: NFR-KPTP-005-PEMELIHARAAN-DAN-PORTABILITAS/NFR-KPTP-005-M1-layered-monolith-dan-flyway.md

# NFR-KPTP-005-M1 — Struktur Berlapis dan Manajemen Skema

**Status:** USULAN. Bahasa, kerangka kerja, dan basis data belum ditetapkan (DC-07, Q-14). Pola berikut berlaku bila stack berbasis Java/Spring Boot dipilih.

## Deskripsi Spesifikasi
- Kode disusun dalam lapisan **Controller → Service → Repository**; controller tidak mengakses basis data secara langsung.
- Aturan bisnis (misalnya pemisahan tugas, syarat persetujuan, validasi nominal) berada di lapisan Service.
- Perubahan skema basis data hanya melalui berkas migrasi berurutan (misalnya Flyway); tidak ada perubahan skema manual di lingkungan apa pun.
- Pemisahan modul di dalam satu aplikasi: penghimpunan data, verifikasi, pelaporan, dan publikasi memiliki paket terpisah.
- Data dari modul penghimpunan dan modul penerima manfaat hanya diterima melalui antarmuka yang ditetapkan, bukan akses langsung ke basis data modul lain (DC-03).

## Metrik / Kriteria Penerimaan
| Parameter | Target | Sumber |
|---|---|---|
| Akses repositori langsung dari controller | 0 | Usulan tim |
| Perubahan skema tanpa berkas migrasi | 0 | Usulan tim |
| Akses langsung ke basis data modul lain | 0 | DC-03 |

## Referensi SRS/FR
DC-03, DC-07, NFR-S9, FR-014

## Skenario Pengujian
1. **I:** Tinjau dependensi paket; pastikan tidak ada controller yang mengimpor paket repository.
2. **T:** Jalankan migrasi dari basis data kosong dan dari versi sebelumnya; keduanya menghasilkan skema yang sama.
