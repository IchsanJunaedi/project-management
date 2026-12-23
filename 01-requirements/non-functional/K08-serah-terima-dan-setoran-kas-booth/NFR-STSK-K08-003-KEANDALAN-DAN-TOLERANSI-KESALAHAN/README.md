# [DRAFT] Kategori NFR-STSK-K08-003: Keandalan, Idempotency API & Toleransi Kesalahan

> **Kode Kategori:** `NFR-STSK-K08-003`  
> **Subsistem:** Serah Terima dan Setoran Kas Booth (Kelompok 8)  
> **Referensi Utama:** `FR-01`, `FR-05`, `FR-06` (`user-story.md` & `field-validation.md` Bagian B–D), `SKPL-BMTZ-K08-2026-v1.1`

---

## Ringkasan Kategori

Kategori ini memastikan keandalan subsistem K08 saat berintegrasi dengan sistem hulu (K07 & K06) melalui mekanisme *idempotent retry*, menjaga atomisitas penyimpanan data dan berkas agar tidak terjadi data parsial/yatim, serta menjamin fungsi internal tetap berjalan saat layanan eksternal mengalami gangguan.

## Daftar Butir NFR

| ID Butir | Nama Berkas | Topik | FR Terkait |
|---|---|---|---|
| `NFR-STSK-K08-003-01` | [NFR-STSK-K08-003-01-Idempotency-dan-Retry-Integrasi-API-Hulu.md](./NFR-STSK-K08-003-01-Idempotency-dan-Retry-Integrasi-API-Hulu.md) | `Payload ID / Idempotency Key` pada konsumsi sesi K07 dan mutasi K06 serta *retry* aman tanpa data ganda | `FR-01`, `FR-06` |
| `NFR-STSK-K08-003-02` | [NFR-STSK-K08-003-02-Atomisitas-Penyimpanan-dan-Penanganan-Galat-Terkendali.md](./NFR-STSK-K08-003-02-Atomisitas-Penyimpanan-dan-Penanganan-Galat-Terkendali.md) | Atomisitas simpan setoran + bukti setor + audit trail (*zero orphan files/records*) dan *graceful degradation* gangguan API hulu | `FR-01`, `FR-02`, `FR-04`, `FR-05`, `FR-06`, `FR-07`, `FR-08` |
