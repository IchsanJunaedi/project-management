# TS-STSK-K08-002-02: Pengujian Akurasi Nominal Rupiah, Pecahan Uang & Perhitungan Selisih

| Atribut | Keterangan |
|---|---|
| **ID Skenario Uji** | `TS-STSK-K08-002-02` |
| **NFR Terkait** | `NFR-STSK-K08-002-02` ([NFR-STSK-K08-002-02-Akurasi-Nominal-Rupiah-Pecahan-Uang-dan-Selisih-Kas.md](../../../../01-requirements/non-functional/K08-serah-terima-dan-setoran-kas-booth/NFR-STSK-K08-002-AKURASI-DAN-INTEGRITAS-DATA/NFR-STSK-K08-002-02-Akurasi-Nominal-Rupiah-Pecahan-Uang-dan-Selisih-Kas.md)) |
| **ID SRS / TC Acuan** | `FR-02`, `FR-03`, `FR-04`, `FR-06`, Bab 3.5, `TC-03` (`SKPL-BMTZ-K08-2026-v1.1`) |
| **Kategori** | `NFR-STSK-K08-002` (Akurasi & Integritas Data) |
| **Metode Verifikasi** | **T** (Test/Uji), **I** (Inspeksi) |
| **Alat Bantu** | Unit & Integration Test (`JUnit` / `Vitest` / `pytest`), inspeksi skema DB & model domain |

---

## Prakondisi
1. Data ringkasan sesi sintetis `SESI-BTH02-20261203-01` tersimpan dengan `total_tunai_tercatat = Rp 2.500.000`.

## Langkah Pengujian
1. **Uji Selisih Kurang (`TC-03`):** Kirim rincian pecahan `{100000 × 18, 50000 × 13}` (`total_fisik = Rp 2.450.000`) terhadap sesi `Rp 2.500.000`.
2. **Uji Pas & Selisih Lebih:** Ulangi dengan total fisik tepat `Rp 2.500.000` dan `Rp 2.550.000`.
3. **Uji Manipulasi Total Payload:** Kirim payload dengan rincian pecahan berjumlah `Rp 2.450.000` tetapi field `total_fisik` dimanipulasi menjadi `Rp 2.500.000`.
4. **Uji Pencocokan Mutasi Ketat (`FR-06`):** Uji pencocokan terhadap mutasi bertipe `DEBIT`, mutasi `KREDIT` dengan nominal selisih Rp1, serta kondisi 2 kandidat mutasi identik.
5. Inspeksi tipe kolom nominal pada skema basis data dan kode domain backend.

## Kriteria Lulus (*Pass Criteria*)
- Selisih kurang `Rp 50.000`, pas `Rp 0` (`SESUAI`), dan lebih `+Rp 50.000` (`SELISIH`) terhitung tepat tanpa kesalahan pembulatan.
- Payload dengan `total_fisik` tidak sama dengan penjumlahan `rincian_pecahan_kas` ditolak server (`HTTP 422`).
- Mutasi `DEBIT` dan nominal selisih Rp1 tidak pernah otomatis berstatus `Cocok`; kondisi 2 kandidat identik masuk ke status `Perlu Pemeriksaan`.
- **0** kolom/variabel nominal keuangan bertipe `float`/`double` (100% `BIGINT` atau `DECIMAL`).
