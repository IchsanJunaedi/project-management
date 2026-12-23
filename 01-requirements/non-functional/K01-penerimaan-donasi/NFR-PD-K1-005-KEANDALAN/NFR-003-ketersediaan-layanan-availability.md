# NFR-003: Ketersediaan Layanan Aplikasi K1 (Availability)

| Atribut | Keterangan |
|---|---|
| ID Kebutuhan | `NFR-003` |
| Kelompok | `NFR-PD-K1-005 (Keandalan)` |
| Kategori | Reliability — availability |
| Prioritas | `TBD` |
| Status | `USULAN` |
| Business Requirement | `TBD` |
| FR Terkait | `FR-001–005, FR-018–019` |
| Standar Acuan | `ISO/IEC 25010` |
| Metode Verifikasi | A (Analysis), I (Inspection) |

## Deskripsi Kebutuhan
Target ketersediaan aplikasi K1 produksi diusulkan sebesar ≥ 99,0% per bulan, tidak termasuk pemeliharaan terjadwal yang telah diumumkan. Ketersediaan penyedia status pembayaran dan layanan WhatsApp dilaporkan secara terpisah dari ketersediaan aplikasi K1.

## Ukuran / Kriteria Terukur
- **Status Target:** `TARGET USULAN` (belum disahkan sebagai SLA produksi; definisi *downtime*, periode pengukuran, pengecualian, dan target final harus disetujui BMT — `D-NFR-15`: `TBD`).
- Ketersediaan aplikasi K1 produksi: `≥ 99,0% per bulan` (di luar pemeliharaan terjadwal yang diumumkan).
- Ketersediaan layanan penyedia eksternal (status pembayaran dan WhatsApp) diukur dan dilaporkan terpisah.

## Konsekuensi Teknis
- Aplikasi memerlukan mekanisme *health check* dan pemantauan *uptime* berkelanjutan untuk mencatat ketersediaan layanan K1 secara objektif dan membedakan gangguan internal K1 dari gangguan layanan pihak ketiga.
- Rencana *deployment* dan pemeliharaan harus mendukung pengumuman jadwal pemeliharaan serta prosedur *rollback* ke versi aplikasi sebelumnya guna meminimalkan *downtime* (`D-NFR-15`).

## Metode Verifikasi
- **Analysis (`A`):** Analisis catatan *uptime* dan perhitungan persentase ketersediaan bulanan berdasarkan definisi *downtime* dan pengecualian yang disepakati bersama BMT.
- **Inspection (`I`):** Pemeriksaan konfigurasi *monitoring uptime*, pencatatan pemeliharaan terjadwal, serta persetujuan BMT atas target final dan definisi *downtime* (`D-NFR-15`).
