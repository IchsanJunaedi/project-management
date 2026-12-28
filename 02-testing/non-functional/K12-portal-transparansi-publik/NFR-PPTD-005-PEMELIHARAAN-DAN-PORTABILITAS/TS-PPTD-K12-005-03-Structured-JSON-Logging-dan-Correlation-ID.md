# TS-PPTD-K12-005-03 — Structured JSON Logging dan X-Correlation-ID

| Atribut | Nilai |
|---|---|
| ID Skenario | TS-PPTD-K12-005-03 |
| Kategori | NFR-PPTD-005 — Pemeliharaan dan Portabilitas (observabilitas) |
| Metode Verifikasi | T (Test), I (Inspeksi) |
| Alat Bantu | cURL (`-i`), `docker compose logs`, `jq`, Chrome DevTools (tab Network) |
| Referensi FR | [FR-PPTD-002](../../../functional/K12-portal-transparansi-publik/FR-PPTD-002-Pencatatan-Pemasukan/test-scenario.md), [FR-PPTD-003](../../../functional/K12-portal-transparansi-publik/FR-PPTD-003-Pencatatan-Pengeluaran/test-scenario.md), [FR-PPTD-004](../../../functional/K12-portal-transparansi-publik/FR-PPTD-004-Pengelolaan-Program/test-scenario.md), [FR-PPTD-005](../../../functional/K12-portal-transparansi-publik/FR-PPTD-005-Pencatatan-Penyaluran-Dana/test-scenario.md), [FR-PPTD-011](../../../functional/K12-portal-transparansi-publik/FR-PPTD-011-Riwayat-dan-Bukti-Transaksi/test-scenario.md), [FR-PPTD-012](../../../functional/K12-portal-transparansi-publik/FR-PPTD-012-Pencarian-dan-Filter-Laporan/test-scenario.md), [FR-PPTD-013](../../../functional/K12-portal-transparansi-publik/FR-PPTD-013-Pengaduan-Publik/test-scenario.md), [FR-PPTD-014](../../../functional/K12-portal-transparansi-publik/FR-PPTD-014-Jejak-Audit/test-scenario.md) |

## Prakondisi

1. Structured logging JSON aktif. Pada Spring Boot 3.4 ke atas, konfigurasi berada di `logging.structured.format.console`.
2. Filter `X-Correlation-ID` terpasang dan menangani header masuk.
3. `jq` terpasang pada host uji.

## Langkah Pengujian

1. Kirim `curl -i -H "X-Correlation-ID: uji-123" http://localhost:8080/`. Respons harus memuat `X-Correlation-ID: uji-123`.
2. Kirim `curl -i http://localhost:8080/` tanpa header. Respons harus memuat `X-Correlation-ID` dengan nilai UUID baru.
3. Kirim header tidak valid, yaitu nilai lebih dari 128 karakter atau nilai dengan karakter kontrol. Server harus membuat ID baru dan tidak memantulkan nilai asli.
4. Jalankan `docker compose logs app --no-color | tail -n 200 | jq -c .`. Setiap baris harus berupa JSON valid (`jq` keluar dengan kode 0).
5. Periksa field wajib pada setiap baris: `timestamp`, `level`, `logger`, `message`, dan `correlationId`.
6. Bandingkan `correlationId` pada log dengan header `X-Correlation-ID` respons untuk request dari langkah 1 dan 2.
7. Picu kesalahan buatan, misalnya `GET /api/v1/pemasukan/999999999`. Log level `WARN` atau `ERROR` harus memuat stack trace pada field `exception`, bukan baris teks multi-baris.
8. Kirim satu `POST /api/v1/pemasukan`. Telusuri log controller, service, dan audit. Seluruh baris harus memiliki `correlationId` yang sama.
9. Periksa bahwa log tidak memuat NIK atau alamat email (lihat TS-PPTD-K12-001-02).
10. Tinjau kode: filter correlation ID harus mengisi MDC dan membersihkannya setelah request selesai.

## Kriteria Lulus (Pass/Fail)

- Header `X-Correlation-ID` ada pada 100% respons.
- Nilai ID valid dipakai ulang persis seperti yang dikirim (100%).
- Nilai ID tidak valid diganti dengan ID baru (100%).
- 100% baris log dalam sampel 200 baris valid sebagai JSON.
- Field wajib ada pada 100% baris log.
- Seluruh log dalam satu alur `POST` memiliki `correlationId` yang identik (100%).
- Stack trace berada pada field `exception` (100% kejadian error).
- Log tanpa PII (0 kecocokan pola, lihat TS-PPTD-K12-001-02).
