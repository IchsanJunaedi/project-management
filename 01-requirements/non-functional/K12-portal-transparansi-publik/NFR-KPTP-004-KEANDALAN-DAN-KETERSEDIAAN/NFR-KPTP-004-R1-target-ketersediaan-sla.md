### File: NFR-KPTP-004-KEANDALAN-DAN-KETERSEDIAAN/NFR-KPTP-004-R1-target-ketersediaan-sla.md

# NFR-KPTP-004-R1 — Target Ketersediaan (SLA)

**Status:** SRS (NFR-S8): 99% per bulan. Usulan prompt: ≥ 99,5%. Nilai yang berlaku MENUNGGU KEPUTUSAN.

## Deskripsi Spesifikasi
- Dashboard publik tersedia **minimal 99% per bulan**, di luar pemeliharaan terjadwal (NFR-S8 SRS).
- Ketersediaan diukur dari pemantauan endpoint kesehatan aplikasi (usulan tim: `/actuator/health` bila stack berbasis Spring Boot).
- Jika basis data atau layanan berkas tidak tersedia, halaman publik tetap menampilkan informasi terakhir yang valid dengan keterangan waktu pembaruan (*graceful degradation*, usulan tim).

## Metrik / Kriteria Penerimaan
| Parameter | Target | Status |
|---|---|---|
| Ketersediaan dashboard publik per bulan | ≥ 99% | NFR-S8 SRS |
| Ketersediaan (alternatif usulan prompt) | ≥ 99,5% | Perlu keputusan |
| Pemeliharaan terjadwal | diumumkan sebelumnya | Usulan tim |

Perhitungan 99% per bulan mengizinkan downtime sekitar 7 jam 12 menit per 30 hari; 99,5% sekitar 3 jam 36 menit.

## Referensi SRS/FR
NFR-S8, FR-010, AS-07

## Skenario Pengujian
1. **Pemantauan:** catat ketersediaan selama 30 hari uji dan bandingkan dengan target.
2. **T:** Matikan layanan basis data uji → halaman publik menampilkan data terakhir dengan keterangan.
