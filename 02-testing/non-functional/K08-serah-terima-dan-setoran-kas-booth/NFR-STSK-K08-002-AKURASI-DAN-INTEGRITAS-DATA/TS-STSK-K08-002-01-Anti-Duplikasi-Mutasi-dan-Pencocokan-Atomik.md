# TS-STSK-K08-002-01: Pengujian Anti-Duplikasi Mutasi & Pencocokan Transaksional Atomik

| Atribut | Keterangan |
|---|---|
| **ID Skenario Uji** | `TS-STSK-K08-002-01` |
| **NFR Terkait** | `NFR-STSK-K08-002-01` ([NFR-STSK-K08-002-01-Anti-Duplikasi-Mutasi-dan-Pencocokan-Atomik.md](../../../../01-requirements/non-functional/K08-serah-terima-dan-setoran-kas-booth/NFR-STSK-K08-002-AKURASI-DAN-INTEGRITAS-DATA/NFR-STSK-K08-002-01-Anti-Duplikasi-Mutasi-dan-Pencocokan-Atomik.md)) |
| **ID SRS / TC Acuan** | `NFR-04`, `FR-06`, Bab 3.5, `TC-06` (`SKPL-BMTZ-K08-2026-v1.1`) |
| **Kategori** | `NFR-STSK-K08-002` (Akurasi & Integritas Data) |
| **Metode Verifikasi** | **T** (Test/Uji), **I** (Inspeksi) |
| **Alat Bantu** | Integration Test (`Testcontainers` / DB uji), `k6` / skrip paralel konkurensi, inspeksi migrasi Flyway |

---

## Prakondisi
1. Tersedia dua catatan setoran bank (`Setoran A` dan `Setoran B`) berstatus `MENUNGGU_REKONSILIASI_MUTASI` / `Menunggu Mutasi` dengan nominal sama.
2. Tersedia satu baris mutasi kredit `MUT-001` yang belum terpasang.

## Langkah Pengujian
1. **Uji Sekuensial (`TC-06`):** Cocokkan `MUT-001` ke `Setoran A`, lalu kirim permintaan pencocokan `MUT-001` yang sama ke `Setoran B`.
2. **Uji Konkurensi (*Race Condition*):** Siapkan mutasi baru `MUT-002` dan 10 setoran menunggu; kirim 10 permintaan HTTP pencocokan secara paralel serentak menggunakan `MUT-002`.
3. **Uji Pembatalan Sah:** Sebagai Supervisor/pengguna berwenang, batalkan pasangan `MUT-001` pada `Setoran A` dengan alasan tertulis, lalu cocokkan `MUT-001` ke `Setoran B`.
4. Inspeksi skrip migrasi basis data untuk memeriksa constraint `UNIQUE` pada `setoran_bank.id_mutasi_bank` (atau relasi pencocokan aktif).

## Kriteria Lulus (*Pass Criteria*)
- Pada uji sekuensial, `Setoran A` menjadi `TERCOCOKKAN`/`Cocok` dan `Setoran B` ditolak dengan **`HTTP 422`** beserta entri log percobaan ganda.
- Pada uji 10 permintaan paralel, tepat **1** setoran berhasil dipasangkan dan **9** permintaan lainnya ditolak **`HTTP 422`** (0 duplikasi di database).
- Setelah pembatalan sah beralasan tertulis, `MUT-001` dapat dipasangkan ke `Setoran B` dan riwayat pembatalan tercatat lengkap di audit trail.
