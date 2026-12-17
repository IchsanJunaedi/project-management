# [DRAFT] Kategori NFR-STSK-K08-001: Keamanan, Privasi & Kepatuhan (UU PDP)

> **Kode Kategori:** `NFR-STSK-K08-001`  
> **Subsistem:** Serah Terima dan Setoran Kas Booth (Kelompok 8)  
> **Referensi Utama:** `NFR-03`, `IF-03`, Bab 1.6 & 3.7 (`SKPL-BMTZ-K08-2026-v1.1`), UU No. 27 Tahun 2022 (UU PDP), `FR-05`/`FR-06`

---

## Ringkasan Kategori

Kategori ini menetapkan autentikasi Google OpenID Connect dan verifikasi TOTP untuk data pribadi spesifik, otorisasi RBAC terpusat (`HTTP 403`) beserta pemisahan tugas dua pihak, kewajiban penggunaan data sintetis selama pengembangan sesuai UU PDP, penyamaran nomor rekening, serta keamanan penuh pada proses unggah dan akses bukti setor bank.

## Daftar Butir NFR

| ID Butir | Nama Berkas | Topik | FR Terkait |
|---|---|---|---|
| `NFR-STSK-K08-001-01` | [NFR-STSK-K08-001-01-Autentikasi-Otorisasi-RBAC-dan-Pemisahan-Tugas.md](./NFR-STSK-K08-001-01-Autentikasi-Otorisasi-RBAC-dan-Pemisahan-Tugas.md) | Google OpenID Connect, TOTP, RBAC (`HTTP 403`), pemisahan tugas dua pihak, dan *zero hardcoded secrets* (`NFR-03`) | `FR-01` s.d. `FR-08` |
| `NFR-STSK-K08-001-02` | [NFR-STSK-K08-001-02-Perlindungan-Data-Rekening-Enkripsi-dan-UU-PDP.md](./NFR-STSK-K08-001-02-Perlindungan-Data-Rekening-Enkripsi-dan-UU-PDP.md) | Kewajiban data sintetis (UU PDP), masking nomor rekening, enkripsi HTTPS/TLS, dan retensi audit 5 tahun | `FR-01`, `FR-05`, `FR-06`, `FR-08` |
| `NFR-STSK-K08-001-03` | [NFR-STSK-K08-001-03-Keamanan-Unggah-dan-Akses-Bukti-Setor.md](./NFR-STSK-K08-001-03-Keamanan-Unggah-dan-Akses-Bukti-Setor.md) | Validasi ekstensi & MIME type bukti setor ≤ 5 MB, penamaan file acak/ID, kontrol akses file, dan sanitasi teks | `FR-05` |
