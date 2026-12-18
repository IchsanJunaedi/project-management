### File: NFR-KPTP-003-KAPASITAS-DAN-INFRASTRUKTUR/NFR-KPTP-003-C3-topologi-dc-drc-dan-backup.md

# NFR-KPTP-003-C3 — Topologi Pusat Data, Pemulihan, dan Cadangan

**Status:** Cadangan harian dan ketersediaan: SRS (NFR-S8). Topologi DC/DRC, RPO, dan RTO: MENUNGGU DATA.

## Deskripsi Spesifikasi
- Cadangan basis data dibuat setiap hari (NFR-S8).
- Lokasi pusat data dan lokasi pemulihan bencana (DRC) ditetapkan pada tahap perancangan (AS-09). Usulan tim: replikasi basis data; mekanismenya dinilai terhadap RPO/RTO yang disepakati.
- RPO dan RTO belum tercantum di SRS v1.3 dan harus ditetapkan bersama pemangku kepentingan.
- Uji pemulihan dilakukan secara berkala (NFR-S8).

## Metrik / Kriteria Penerimaan
| Parameter | Target | Status |
|---|---|---|
| Frekuensi cadangan basis data | 1 kali per hari | NFR-S8 |
| Keberhasilan uji pemulihan dari cadangan | 100% setiap uji | NFR-S8 |
| RPO | MENUNGGU DATA | — |
| RTO | MENUNGGU DATA | — |

## Referensi SRS/FR
NFR-S8, AS-09, DC-07, FR-014

## Skenario Pengujian
1. **D:** Pulihkan basis data dari cadangan terakhir ke lingkungan uji; catat waktu pemulihan dan data yang hilang.
2. **I:** Tinjau dokumen topologi setelah ditetapkan.
