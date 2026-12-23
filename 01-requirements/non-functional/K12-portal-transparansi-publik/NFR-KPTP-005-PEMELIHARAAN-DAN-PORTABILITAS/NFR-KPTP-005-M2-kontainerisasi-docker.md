### File: NFR-KPTP-005-PEMELIHARAAN-DAN-PORTABILITAS/NFR-KPTP-005-M2-kontainerisasi-docker.md

# NFR-KPTP-005-M2 — Kontainerisasi dan Portabilitas

**Status:** USULAN. Bergantung pada keputusan stack (DC-07) dan hosting (AS-09).

## Deskripsi Spesifikasi
- Aplikasi dan basis data dijalankan sebagai kontainer, dengan konfigurasi berbasis lingkungan (variabel environment, bukan nilai tertanam).
- Satu berkas `docker-compose.yml` untuk lingkungan pengembangan dan uji.
- Image aplikasi tidak memuat rahasia (lihat NFR-S5).
- Versi runtime dan basis data dikunci pada versi tertentu.

## Metrik / Kriteria Penerimaan
| Parameter | Target | Sumber |
|---|---|---|
| Waktu menjalankan seluruh layanan dari nol | ≤ 5 menit pada mesin uji | Usulan tim |
| Rahasia di dalam image | 0 | NFR-S5 |
| Versi image dengan tag `latest` | 0 | Usulan tim |

## Referensi SRS/FR
NFR-S5, AS-09, DC-07

## Skenario Pengujian
1. **D:** Jalankan `docker compose up` pada mesin bersih; aplikasi dan basis data siap dalam target waktu.
2. **I:** Periksa image dengan pemindai rahasia.
