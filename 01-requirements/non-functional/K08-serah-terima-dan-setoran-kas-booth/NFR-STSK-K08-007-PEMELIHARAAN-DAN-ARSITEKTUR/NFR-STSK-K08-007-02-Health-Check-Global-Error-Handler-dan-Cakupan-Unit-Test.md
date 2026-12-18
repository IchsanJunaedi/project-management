# NFR-STSK-K08-007-02: Health Check, Global Error Handler & Cakupan Unit Test

| Atribut | Keterangan |
|---|---|
| **ID NFR** | `NFR-STSK-K08-007-02` |
| **ID SRS Acuan** | `NFR-05` (Pemeliharaan & Observabilitas — Bab 3.8), `USA-02`, Bab 1.8 (`SKPL-BMTZ-K08-2026-v1.1`) |
| **Kategori** | Pemeliharaan, Observabilitas & Arsitektur (`NFR-STSK-K08-007`) |
| **Prioritas** | Tinggi (Must — sesuai `NFR-05` Bab 1.8) |
| **Status** | Draft v1.1 (Selaras `SKPL-BMTZ-K08-2026-v1.1`) |
| **Sumber FR** | Seluruh layanan inti (`FR-01` s.d. `FR-08`) |
| **Standar Acuan** | ISO/IEC 25010 (Maintainability — Analysability & Testability), RFC 7807 / Format Error Seragam |
| **Metode Verifikasi** | **T** (Test/Uji), **I** (Inspeksi) |

---

## 1. Kebutuhan Tercatat di SRS & FR

- **Endpoint *Health Check* (`NFR-05`):** Aplikasi wajib menyediakan endpoint *health check* (misalnya `GET /health` atau `/actuator/health`) untuk memantau status kesiapan aplikasi dan konektivitas basis data.
- ***Global Error Handler* Seragam (`NFR-05`, `USA-02`):** Seluruh pengecualian (*exception*) aplikasi ditangani terpusat oleh *global error handler* yang mengembalikan format respons JSON seragam dalam Bahasa Indonesia tanpa membocorkan *stack trace* teknis.
- **Cakupan *Unit Test* & *Integration Test* Terukur (`NFR-05`, Bab 1.8):** Seluruh kebutuhan *Must Have* (`FR-01` s.d. `FR-08`, `NFR-01` s.d. `NFR-05`) wajib memiliki *unit test* dan *integration test*, dengan **line & branch coverage unit test terukur pada *service layer***.

---

## 2. Ukuran / Kriteria Terukur & Aturan Teknis

- **Kesiapan *Health Check*:** Endpoint *health check* merespons `HTTP 200` (status `UP`) dalam **≤ 500 ms** saat layanan dan basis data sehat, dan `HTTP 503` (`DOWN`) saat koneksi basis data terputus — tanpa memaparkan kredensial atau konfigurasi rahasia.
- **Format Respons Galat Seragam:** 100% respons galat (`400`, `401`, `403`, `404`, `422`, `500`) mengikuti satu struktur JSON baku (memuat kode status, kode error aplikasi, pesan Bahasa Indonesia ramah pengguna, *timestamp* ISO 8601 WIB, dan *correlation/request ID* untuk penelusuran log server).
- **Target Cakupan *Unit Test* pada *Service Layer* *(usulan angka)*:** Laporan cakupan otomatis (mis. JaCoCo / Istanbul / pytest-cov) menunjukkan **line coverage ≥ 80%** dan **branch coverage ≥ 70%** pada *service layer* inti (`BoothSessionSyncService`, `HandoverService`, `CashMatchingService`, `DepositService`, `ReconciliationService`, `DiscrepancyService`), dengan **100% pengujian lulus** pada pipeline CI.

---

## 3. Metode Verifikasi

- **T (Test):** Uji endpoint *health check* saat DB aktif (`200`) dan saat DB dimatikan (`503`); picu berbagai jenis galat (`400`, `401`, `403`, `422`, `500`) untuk memverifikasi keseragaman skema JSON dan ketiadaan *stack trace*; jalankan rangkaian *unit test* & *integration test* serta periksa laporan *line & branch coverage*.
- **I (Inspeksi):** Tinjau implementasi *global error handler*, *structured logging*, dan konfigurasi gerbang (*quality gate*) *coverage* di pipeline CI.

---

## 4. Isu Terbuka / Menunggu Finalisasi FR & Konfirmasi

- Konfirmasi ambang minimum resmi *line coverage* dan *branch coverage* dari dosen pengampu (MISI.304/MISI.305) untuk kelulusan tahap konstruksi.
