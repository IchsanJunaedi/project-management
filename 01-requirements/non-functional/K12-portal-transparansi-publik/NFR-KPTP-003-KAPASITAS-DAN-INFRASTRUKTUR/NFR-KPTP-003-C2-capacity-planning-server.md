### File: NFR-KPTP-003-KAPASITAS-DAN-INFRASTRUKTUR/NFR-KPTP-003-C2-capacity-planning-server.md

# NFR-KPTP-003-C2 — Perencanaan Kapasitas Server

**Status:** MENUNGGU DATA. Server atau layanan hosting ditetapkan pada tahap perancangan (AS-09, IF-04).

## Deskripsi Spesifikasi
- Sistem dihosting pada server atau layanan hosting yang ditetapkan kemudian; tidak ada perangkat keras khusus di sisi pengguna (IF-04).
- Spesifikasi vCPU, RAM, dan penyimpanan ditetapkan setelah NFR-C1 dan NFR-P2 selesai.
- Penyimpanan berkas (bukti dan PDF laporan) dipisahkan dari basis data agar pertumbuhan berkas tidak menekan kinerja basis data (usulan tim).

## Metrik / Kriteria Penerimaan
| Parameter | Target | Status |
|---|---|---|
| vCPU, RAM, penyimpanan | MENUNGGU DATA | — |
| Pemanfaatan CPU pada beban uji puncak | < 70% | Usulan tim |
| Ruang penyimpanan tersisa | ≥ 30% | Usulan tim |

## Referensi SRS/FR
AS-09, IF-04, NFR-S8, NFR-C1, NFR-P2

## Skenario Pengujian
1. **T:** Ukur pemanfaatan CPU dan memori pada beban uji puncak.
2. **I:** Pastikan spesifikasi dihitung dari hasil NFR-C1.
