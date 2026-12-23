# TS-STSK-K08-004-01: Pengujian Waktu Respons p95 ≤ 2,0s (50 User) & Unggah Bukti 5 MB

| Atribut | Keterangan |
|---|---|
| **ID Skenario Uji** | `TS-STSK-K08-004-01` |
| **NFR Terkait** | `NFR-STSK-K08-004-01` ([NFR-STSK-K08-004-01-Waktu-Respons-Antarmuka-Unggah-Bukti-dan-Pencocokan.md](../../../../01-requirements/non-functional/K08-serah-terima-dan-setoran-kas-booth/NFR-STSK-K08-004-PERFORMA-DAN-KAPASITAS/NFR-STSK-K08-004-01-Waktu-Respons-Antarmuka-Unggah-Bukti-dan-Pencocokan.md)) |
| **ID SRS / TC Acuan** | `NFR-01` (Bab 3.4 `SKPL-BMTZ-K08-2026-v1.1`) |
| **Kategori** | `NFR-STSK-K08-004` (Performa & Kapasitas) |
| **Metode Verifikasi** | **T** (Test/Uji) |
| **Alat Bantu** | `k6` / Apache JMeter |

---

## Prakondisi
1. Lingkungan *staging* terisi data sintetis memadai (sesi booth, serah terima, setoran, dan mutasi siap cocok).
2. Skrip beban `k6`/JMeter disiapkan untuk 50 *virtual users* (VU) campuran.

## Langkah Pengujian
1. Jalankan skrip uji beban **50 pengguna bersamaan** selama 5 menit mengakses endpoint transaksi serah terima (`POST /api/v1/handovers`), pencocokan mutasi (`FR-06`), dan pencarian riwayat/daftar setoran (`FR-05`, `FR-08`).
2. Jalankan uji unggah berkas bukti setor PDF/JPG berukuran **5 MB** pada koneksi ≥ 10 Mbps sebanyak 20 kali.
3. Catat metrik waktu respons persentil ke-95 (p95) dan tingkat galat (*error rate*).

## Kriteria Lulus (*Pass Criteria*)
- Waktu respons **p95 ≤ 2,0 detik** pada seluruh endpoint transaksi serah terima, pencocokan mutasi, dan pencarian riwayat dengan beban 50 pengguna bersamaan.
- Tingkat galat server **< 1%** (0 *timeout* tak terkendali).
- Waktu unggah & validasi berkas bukti setor 5 MB mencapai **p95 ≤ 5,0 detik**.
