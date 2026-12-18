# TS-STSK-K08-004-02: Pengujian Kapasitas 50.000 Transaksi & 200.000 Audit Log/Tahun

| Atribut | Keterangan |
|---|---|
| **ID Skenario Uji** | `TS-STSK-K08-004-02` |
| **NFR Terkait** | `NFR-STSK-K08-004-02` ([NFR-STSK-K08-004-02-Kapasitas-Data-Konkurensi-dan-Performa-Rekap-Rekonsiliasi.md](../../../../01-requirements/non-functional/K08-serah-terima-dan-setoran-kas-booth/NFR-STSK-K08-004-PERFORMA-DAN-KAPASITAS/NFR-STSK-K08-004-02-Kapasitas-Data-Konkurensi-dan-Performa-Rekap-Rekonsiliasi.md)) |
| **ID SRS / TC Acuan** | `NFR-02` (Bab 3.4 `SKPL-BMTZ-K08-2026-v1.1`) |
| **Kategori** | `NFR-STSK-K08-004` (Performa & Kapasitas) |
| **Metode Verifikasi** | **T** (Test/Uji) |
| **Alat Bantu** | Skrip *seeding* data sintetis SQL, `k6` / JMeter, `EXPLAIN ANALYZE` |

---

## Prakondisi
1. Tersedia hasil pengukuran waktu respons *baseline* p95 pada kondisi basis data awal (≤ 1.000 rekaman).

## Langkah Pengujian
1. Isi basis data uji dengan data sintetis sebanyak minimal **50.000 catatan serah terima/pecahan** dan **200.000 entri `audit_log`**.
2. Jalankan ulang skrip uji beban 50 pengguna bersamaan (`TS-STSK-K08-004-01`) serta uji pemuatan halaman daftar berpaginasi (`FR-05`, `FR-07`, `FR-08`) dan ringkasan rekonsiliasi (`FR-08`).
3. Hitung persentase selisih waktu respons p95 dibanding *baseline* awal dan periksa *query plan* (`EXPLAIN ANALYZE`) terhadap pemakaian indeks.

## Kriteria Lulus (*Pass Criteria*)
- Penurunan (kenaikan latensi) waktu respons p95 tidak melebihi **20%** dari *baseline* dan tetap **≤ 2,0 detik**.
- Tidak terjadi *database deadlock* maupun *full table scan* pada kueri filter/paginasi utama.
- Tingkat galat server **< 1%**.
