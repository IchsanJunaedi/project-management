# TS-STSK-K08-007-02: Pengujian Health Check, Global Error Handler & Cakupan Unit Test

| Atribut | Keterangan |
|---|---|
| **ID Skenario Uji** | `TS-STSK-K08-007-02` |
| **NFR Terkait** | `NFR-STSK-K08-007-02` ([NFR-STSK-K08-007-02-Health-Check-Global-Error-Handler-dan-Cakupan-Unit-Test.md](../../../../01-requirements/non-functional/K08-serah-terima-dan-setoran-kas-booth/NFR-STSK-K08-007-PEMELIHARAAN-DAN-ARSITEKTUR/NFR-STSK-K08-007-02-Health-Check-Global-Error-Handler-dan-Cakupan-Unit-Test.md)) |
| **ID SRS / TC Acuan** | `NFR-05`, `USA-02`, Bab 1.8 (`SKPL-BMTZ-K08-2026-v1.1`) |
| **Kategori** | `NFR-STSK-K08-007` (Pemeliharaan, Observabilitas & Arsitektur) |
| **Metode Verifikasi** | **T** (Test/Uji), **I** (Inspeksi) |
| **Alat Bantu** | `curl` / Postman, alat *coverage* (JaCoCo / Istanbul / pytest-cov), pipeline CI |

---

## Prakondisi
1. Aplikasi backend K08 dan basis data uji berjalan normal, serta seluruh *unit test* & *integration test* tersedia di repositori.

## Langkah Pengujian
1. Panggil endpoint *health check* (`GET /health` atau `/actuator/health`) saat DB aktif, lalu hentikan sementara koneksi DB dan panggil ulang endpoint yang sama.
2. Picu respons galat `400`, `401`, `403`, `404`, `422`, dan simulasi `500` untuk memeriksa keseragaman struktur JSON dari *global error handler*.
3. Jalankan seluruh *unit test* dan *integration test* disertai generator laporan *line & branch coverage* pada *service layer*.

## Kriteria Lulus (*Pass Criteria*)
- *Health check* mengembalikan `HTTP 200` (`UP`) dalam **≤ 500 ms** saat sehat dan `HTTP 503` (`DOWN`) saat DB terputus, tanpa membocorkan kredensial/konfigurasi rahasia.
- **100%** respons galat mengikuti skema JSON seragam berbahasa Indonesia tanpa *stack trace*.
- **100%** *unit test* dan *integration test* lulus; laporan *coverage* pada *service layer* mencapai **line coverage ≥ 80%** dan **branch coverage ≥ 70%** *(usulan ambang CI)*.
