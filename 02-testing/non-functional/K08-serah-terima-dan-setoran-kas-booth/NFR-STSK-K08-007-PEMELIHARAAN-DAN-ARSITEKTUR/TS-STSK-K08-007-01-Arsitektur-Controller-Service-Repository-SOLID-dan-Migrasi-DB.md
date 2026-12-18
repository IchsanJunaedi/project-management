# TS-STSK-K08-007-01: Pengujian Arsitektur Controller–Service–Repository, SOLID & Migrasi DB

| Atribut | Keterangan |
|---|---|
| **ID Skenario Uji** | `TS-STSK-K08-007-01` |
| **NFR Terkait** | `NFR-STSK-K08-007-01` ([NFR-STSK-K08-007-01-Arsitektur-Controller-Service-Repository-SOLID-dan-Migrasi-DB.md](../../../../01-requirements/non-functional/K08-serah-terima-dan-setoran-kas-booth/NFR-STSK-K08-007-PEMELIHARAAN-DAN-ARSITEKTUR/NFR-STSK-K08-007-01-Arsitektur-Controller-Service-Repository-SOLID-dan-Migrasi-DB.md)) |
| **ID SRS / TC Acuan** | `NFR-05`, Bab 1.6, Bab 3.6 (`SKPL-BMTZ-K08-2026-v1.1`) |
| **Kategori** | `NFR-STSK-K08-007` (Pemeliharaan, Observabilitas & Arsitektur) |
| **Metode Verifikasi** | **T** (Test/Uji), **I** (Inspeksi) |
| **Alat Bantu** | Flyway / migration runner pada DB kosong, ArchUnit / linter arsitektur, *code review* |

---

## Prakondisi
1. Basis data uji kosong (*clean schema*) tersedia dan repositori kode backend dapat dibangun di lingkungan lokal/CI.

## Langkah Pengujian
1. Jalankan perintah migrasi basis data otomatis (mis. Flyway) dari kondisi basis data kosong hingga versi migrasi terbaru.
2. Periksa hasil skema DB: pastikan seluruh entitas utama (`sesi_booth_ringkasan`, `serah_terima_kas`, `rincian_pecahan_kas`, `setoran_bank`, `selisih_kas`, `audit_log`), tipe data non-*floating-point*, dan *unique constraint* (`id_mutasi_bank`) terbentuk otomatis.
3. Lakukan inspeksi kode (dan/atau uji arsitektur otomatis seperti ArchUnit) pada paket `Controller`, `Service`, dan `Repository`.

## Kriteria Lulus (*Pass Criteria*)
- Migrasi dari basis data kosong hingga versi terbaru selesai sukses (`exit code 0`) secara otomatis dan deterministik tanpa skrip SQL manual.
- **0** kelas `Controller` mengandung logika bisnis/perhitungan selisih atau memanggil `Repository` langsung.
- **0** kelas `Service` mengandung kueri SQL/akses basis data langsung di luar `Repository`; seluruh dependensi diinjeksi melalui *Dependency Injection* sesuai prinsip SOLID.
