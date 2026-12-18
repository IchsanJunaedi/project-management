# [DRAFT] Kategori NFR-STSK-K08-007: Pemeliharaan, Observabilitas & Batasan Arsitektur

> **Kode Kategori:** `NFR-STSK-K08-007`  
> **Subsistem:** Serah Terima dan Setoran Kas Booth (Kelompok 8)  
> **Referensi Utama:** `NFR-05`, Bab 1.6, Bab 3.6 (`SKPL-BMTZ-K08-2026-v1.1`)

---

## Ringkasan Kategori

Kategori ini merinci kebutuhan pemeliharaan, observabilitas, dan batasan desain arsitektur perangkat lunak yang ditetapkan secara wajib pada `NFR-05` dan Bab 3.6 `SKPL-BMTZ-K08-2026-v1.1`, mencakup pemisahan lapisan *Controller–Service–Repository* berprinsip SOLID, migrasi basis data terversi, *health check*, *global error handler*, serta cakupan *unit test* pada *service layer*.

## Daftar Butir NFR

| ID Butir | Nama Berkas | Topik | FR Terkait |
|---|---|---|---|
| `NFR-STSK-K08-007-01` | [NFR-STSK-K08-007-01-Arsitektur-Controller-Service-Repository-SOLID-dan-Migrasi-DB.md](./NFR-STSK-K08-007-01-Arsitektur-Controller-Service-Repository-SOLID-dan-Migrasi-DB.md) | Pemisahan *Controller–Service–Repository* + Dependency Injection, prinsip SOLID, dan migrasi basis data terversi (Flyway) | Seluruh FR (`FR-01` s.d. `FR-08`) |
| `NFR-STSK-K08-007-02` | [NFR-STSK-K08-007-02-Health-Check-Global-Error-Handler-dan-Cakupan-Unit-Test.md](./NFR-STSK-K08-007-02-Health-Check-Global-Error-Handler-dan-Cakupan-Unit-Test.md) | Endpoint *health check*, *global error handler* respons seragam, dan cakupan *line & branch unit test* pada *service layer* | Seluruh FR (`FR-01` s.d. `FR-08`) |
