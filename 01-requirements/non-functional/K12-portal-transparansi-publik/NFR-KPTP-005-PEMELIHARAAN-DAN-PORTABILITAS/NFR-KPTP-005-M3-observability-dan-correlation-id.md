### File: NFR-KPTP-005-PEMELIHARAAN-DAN-PORTABILITAS/NFR-KPTP-005-M3-observability-dan-correlation-id.md

# NFR-KPTP-005-M3 — Observabilitas dan Penelusuran Permintaan

**Status:** USULAN. Belum ada di SRS; terkait NFR-S8 (pemantauan) dan FR-014 (jejak audit).

## Deskripsi Spesifikasi
- Log aplikasi dalam format terstruktur (JSON) dan memuat tingkat log, waktu (WIB, AS-05), dan pesan.
- Setiap permintaan membawa `X-Correlation-ID`; ID ini diteruskan ke log dan entri audit trail (NFR-S6).
- Log tidak memuat data pribadi penerima manfaat atau rahasia (NFR-S3, NFR-S5).
- Pemantauan ketersediaan dan galat dengan endpoint kesehatan (NFR-R1).

## Metrik / Kriteria Penerimaan
| Parameter | Target | Sumber |
|---|---|---|
| Permintaan dengan `X-Correlation-ID` tercatat di log | 100% | Usulan tim |
| PII pada log | 0 | NFR-S3 |
| Retensi log | MENUNGGU DATA | — |

## Referensi SRS/FR
NFR-S3, NFR-S6 (prompt), NFR-S8, FR-014, AS-05

## Skenario Pengujian
1. **T:** Satu permintaan publik dilacak dari log akses hingga entri audit dengan ID yang sama.
2. **I:** Tinjau sampel log; pastikan tidak ada nama atau nomor rekening.
