# TS-STSK-K08-001-02: Pengujian Perlindungan Nomor Rekening, Enkripsi & Kepatuhan UU PDP

| Atribut | Keterangan |
|---|---|
| **ID Skenario Uji** | `TS-STSK-K08-001-02` |
| **NFR Terkait** | `NFR-STSK-K08-001-02` ([NFR-STSK-K08-001-02-Perlindungan-Data-Rekening-Enkripsi-dan-UU-PDP.md](../../../../01-requirements/non-functional/K08-serah-terima-dan-setoran-kas-booth/NFR-STSK-K08-001-KEAMANAN/NFR-STSK-K08-001-02-Perlindungan-Data-Rekening-Enkripsi-dan-UU-PDP.md)) |
| **ID SRS / TC Acuan** | `IF-03`, Bab 1.6, Bab 3.5, Bab 3.7 (`SKPL-BMTZ-K08-2026-v1.1`) |
| **Kategori** | `NFR-STSK-K08-001` (Keamanan, Privasi & Kepatuhan) |
| **Metode Verifikasi** | **T** (Test/Uji), **I** (Inspeksi) |
| **Alat Bantu** | Browser DevTools (Network), `curl` / `openssl s_client`, inspeksi *seed data* & konfigurasi server |

---

## Prakondisi
1. Lingkungan *staging* memiliki data uji sintetis setoran bank (`FR-05`) dengan rekening tujuan terdaftar.
2. Perjanjian pemrosesan data (DPA) & NDA belum ditandatangani (status pengembangan).

## Langkah Pengujian
1. Akses endpoint daftar setoran (`FR-05`) dan periksa langsung payload JSON respons di Network Tab / Postman.
2. Coba akses URL aplikasi dan endpoint API integrasi melalui protokol `http://` (tanpa TLS) serta periksa versi TLS aktif pada koneksi `https://`.
3. Periksa seluruh *seed data*, berkas *fixture* pengujian, dan log aplikasi di repositori.
4. Periksa konfigurasi enkripsi *object storage* bukti setor dan kebijakan retensi cadangan basis data.

## Kriteria Lulus (*Pass Criteria*)
- Payload JSON daftar setoran hanya mengembalikan nomor rekening tersamarkan dari server (contoh: `**** **** 1234`), **0** nomor rekening utuh bocor ke klien umum.
- Koneksi `http://` ditolak atau dialihkan ke `https://` dengan protokol **TLS 1.2 atau TLS 1.3**.
- **0** data pribadi asli BMTZ ditemukan pada data pengembangan/pengujian (100% data sintetis).
- Penyimpanan bukti setor dan arsip mendukung enkripsi *at rest* serta retensi minimal **5 tahun**.
