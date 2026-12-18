# [DRAFT] Kategori NFR-STSK-K08-004: Performa, Responsivitas & Kapasitas

> **Kode Kategori:** `NFR-STSK-K08-004`  
> **Subsistem:** Serah Terima dan Setoran Kas Booth (Kelompok 8)  
> **Referensi Utama:** `NFR-01`, `NFR-02` (Bab 3.4 `SKPL-BMTZ-K08-2026-v1.1`), ISO/IEC 25010 (Performance Efficiency)

---

## Ringkasan Kategori

Kategori ini menetapkan target terukur `NFR-01` (waktu respons p95 ≤ 2,0 detik pada beban 50 pengguna bersamaan) dan `NFR-02` (kapasitas minimal 50.000 catatan serah terima/pecahan dan 200.000 entri audit log per tahun dengan degradasi ≤ 20%), serta target performa unggah bukti setor hingga 5 MB.

## Daftar Butir NFR

| ID Butir | Nama Berkas | Topik | FR Terkait |
|---|---|---|---|
| `NFR-STSK-K08-004-01` | [NFR-STSK-K08-004-01-Waktu-Respons-Antarmuka-Unggah-Bukti-dan-Pencocokan.md](./NFR-STSK-K08-004-01-Waktu-Respons-Antarmuka-Unggah-Bukti-dan-Pencocokan.md) | Waktu respons transaksi & pencarian p95 ≤ 2,0 detik dengan 50 pengguna bersamaan (`NFR-01`) dan unggah bukti ≤ 5 MB | `FR-02` s.d. `FR-08` |
| `NFR-STSK-K08-004-02` | [NFR-STSK-K08-004-02-Kapasitas-Data-Konkurensi-dan-Performa-Rekap-Rekonsiliasi.md](./NFR-STSK-K08-004-02-Kapasitas-Data-Konkurensi-dan-Performa-Rekap-Rekonsiliasi.md) | Kapasitas ≥ 50.000 catatan serah terima/pecahan & 200.000 audit log/tahun tanpa degradasi > 20% (`NFR-02`) | `FR-01`, `FR-02`, `FR-04` s.d. `FR-08` |
