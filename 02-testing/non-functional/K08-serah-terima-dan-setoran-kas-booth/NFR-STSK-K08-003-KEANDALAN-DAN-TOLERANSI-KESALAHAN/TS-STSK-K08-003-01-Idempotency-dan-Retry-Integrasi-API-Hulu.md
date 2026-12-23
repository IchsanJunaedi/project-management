# TS-STSK-K08-003-01: Pengujian Idempotency, Timeout ≤ 2s & Retry Integrasi API Hulu

| Atribut | Keterangan |
|---|---|
| **ID Skenario Uji** | `TS-STSK-K08-003-01` |
| **NFR Terkait** | `NFR-STSK-K08-003-01` ([NFR-STSK-K08-003-01-Idempotency-dan-Retry-Integrasi-API-Hulu.md](../../../../01-requirements/non-functional/K08-serah-terima-dan-setoran-kas-booth/NFR-STSK-K08-003-KEANDALAN-DAN-TOLERANSI-KESALAHAN/NFR-STSK-K08-003-01-Idempotency-dan-Retry-Integrasi-API-Hulu.md)) |
| **ID SRS / TC Acuan** | `IF-01`, `IF-02`, `FR-01`, `FR-06`, `TC-01` (`SKPL-BMTZ-K08-2026-v1.1`) |
| **Kategori** | `NFR-STSK-K08-003` (Keandalan & Toleransi Kesalahan) |
| **Metode Verifikasi** | **T** (Test/Uji), **I** (Inspeksi) |
| **Alat Bantu** | WireMock / Mockoon, Integration Test, inspeksi konfigurasi HTTP client |

---

## Prakondisi
1. Mock server untuk `IF-01` (Kelompok 7) dan `IF-02` (Kelompok 6 / Settlement) terhubung ke lingkungan uji K08.

## Langkah Pengujian
1. **Uji *Timeout* ≤ 2 Detik:** Konfigurasikan mock server `IF-01` dan `IF-02` untuk menunda respons selama 4 detik; picu sinkronisasi dan ukur kapan klien K08 memutus koneksi.
2. **Uji *Idempotent Delivery*:** Kirim payload sesi `SESI-BTH02` (`IF-01`) dan payload mutasi `MUT-001` dengan `Idempotency Key` sama (`IF-02`) sebanyak 5 kali berturut-turut.
3. **Uji *Retry* Pasca-5xx:** Konfigurasikan mock server mengembalikan `HTTP 503` pada 2 panggilan pertama lalu `HTTP 200` pada panggilan ke-3; picu sinkronisasi dan periksa log kegagalan serta data tersimpan.
4. **Uji Non-Retry pada 4xx:** Konfigurasikan mock server mengembalikan `HTTP 400`/`422`; verifikasi sistem tidak mengulang tanpa batas.

## Kriteria Lulus (*Pass Criteria*)
- Klien HTTP memutus permintaan lambat dalam **≤ 2,0 detik** dan mencatat galat *timeout* di log.
- Pengiriman ulang payload identik 5 kali menghasilkan tepat **1** rekaman sesi dan **1** rekaman mutasi di database K08 (0 duplikasi).
- Gangguan `HTTP 503` pulih otomatis pada percobaan ke-3 tanpa duplikasi, sedangkan `HTTP 400`/`422` dicatat untuk investigasi tanpa *retry* berulang.
