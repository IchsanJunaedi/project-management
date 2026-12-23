# TS-STSK-K08-003-02: Pengujian Atomisitas Transaksi ACID & Isolasi Kegagalan Hulu

| Atribut | Keterangan |
|---|---|
| **ID Skenario Uji** | `TS-STSK-K08-003-02` |
| **NFR Terkait** | `NFR-STSK-K08-003-02` ([NFR-STSK-K08-003-02-Atomisitas-Penyimpanan-dan-Penanganan-Galat-Terkendali.md](../../../../01-requirements/non-functional/K08-serah-terima-dan-setoran-kas-booth/NFR-STSK-K08-003-KEANDALAN-DAN-TOLERANSI-KESALAHAN/NFR-STSK-K08-003-02-Atomisitas-Penyimpanan-dan-Penanganan-Galat-Terkendali.md)) |
| **ID SRS / TC Acuan** | `NFR-04`, `TC-02`, `TC-04` (`SKPL-BMTZ-K08-2026-v1.1`) |
| **Kategori** | `NFR-STSK-K08-003` (Keandalan & Toleransi Kesalahan) |
| **Metode Verifikasi** | **T** (Test/Uji), **D** (Demonstrasi) |
| **Alat Bantu** | Integration Test dengan *fault injection* (mock storage/DB error), WireMock |

---

## Prakondisi
1. Aplikasi K08 berjalan pada lingkungan uji dengan kemampuan menyimulasikan galat *storage*/DB dan mematikan mock server `IF-01`/`IF-02`.

## Langkah Pengujian
1. **Uji *Rollback* Serah Terima (`NFR-04`):** Suntikkan pengecualian (*exception*) saat penyimpanan baris ke-2 `rincian_pecahan_kas` atau saat penulisan `audit_log`; periksa tabel `serah_terima_kas`, `rincian_pecahan_kas`, dan `audit_log`.
2. **Uji *Rollback* Bukti Setor (`FR-05`):** Simulasikan kegagalan tulis *object storage* saat submit setoran bank; periksa database `setoran_bank` dan *storage*.
3. **Uji *Graceful Degradation*:** Matikan mock server `IF-01` (K07) dan `IF-02` (K06), lalu operasikan menu internal K08 (serah terima sesi yang sudah ada, catat setoran, selisih kas, dan rekap rekonsiliasi).

## Kriteria Lulus (*Pass Criteria*)
- Kegagalan di tengah proses memicu **rollback 100%** (0 rekaman parsial di DB, 0 berkas bukti setor yatim di *storage*, 0 perubahan status tanpa audit log).
- Saat `IF-01` dan `IF-02` mati, seluruh fitur internal K08 tetap berfungsi normal tanpa *crash*, dan aksi sinkronisasi menampilkan pesan gangguan yang jelas.
