### File: NFR-KPTP-002-PERFORMA/NFR-KPTP-002-P2-throughput-dan-konkurensi.md

# NFR-KPTP-002-P2 — Throughput dan Konkurensi

**Status:** Konkurensi 100 pengguna: SRS (NFR-P1). Nilai RPS dan pengaturan connection pool: MENUNGGU DATA (stack dan hosting belum ditetapkan, DC-07, AS-09).

## Deskripsi Spesifikasi
- Sistem harus melayani **100 pengguna bersamaan** pada halaman publik dengan waktu respons sesuai NFR-P1.
- Target throughput (permintaan per detik) dan ukuran pool koneksi basis data **ditetapkan setelah** pemodelan beban pada tahap perancangan, berdasarkan proyeksi di NFR-C1.
- Beban puncak yang diperkirakan (misalnya menjelang akhir tahun pelaporan) perlu dikonfirmasi pemangku kepentingan; tidak ada data historis di SRS.

## Metrik / Kriteria Penerimaan
| Parameter | Target | Status |
|---|---|---|
| Pengguna bersamaan pada dashboard publik | 100 | SRS |
| Tingkat galat (5xx) selama uji beban | < 1% | Usulan tim |
| RPS normal dan puncak | MENUNGGU DATA | — |

## Referensi SRS/FR
NFR-P1, AS-07, AS-09, DC-07

## Skenario Pengujian
1. **Uji beban:** 100 pengguna bersamaan selama 15 menit → p95 dan galat sesuai target.
2. **Uji stres:** naikkan beban bertahap hingga batas, catat titik galat pertama.
