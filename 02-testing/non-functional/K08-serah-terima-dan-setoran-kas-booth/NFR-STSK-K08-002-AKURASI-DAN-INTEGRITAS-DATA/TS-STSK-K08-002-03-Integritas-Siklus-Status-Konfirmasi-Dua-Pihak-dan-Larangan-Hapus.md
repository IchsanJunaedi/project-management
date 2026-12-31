# TS-STSK-K08-002-03: Pengujian Siklus Status, Konfirmasi Dua Pihak & Anti-Hapus Selisih

| Atribut | Keterangan |
|---|---|
| **ID Skenario Uji** | `TS-STSK-K08-002-03` |
| **NFR Terkait** | `NFR-STSK-K08-002-03` ([NFR-STSK-K08-002-03-Integritas-Siklus-Status-Konfirmasi-Dua-Pihak-dan-Larangan-Hapus.md](../../../../01-requirements/non-functional/K08-serah-terima-dan-setoran-kas-booth/NFR-STSK-K08-002-AKURASI-DAN-INTEGRITAS-DATA/NFR-STSK-K08-002-03-Integritas-Siklus-Status-Konfirmasi-Dua-Pihak-dan-Larangan-Hapus.md)) |
| **ID SRS / TC Acuan** | `FR-02`, `FR-04`, `FR-05`, `FR-07`, `TC-02`, `TC-04`, `TC-07` (`SKPL-BMTZ-K08-2026-v1.1`) |
| **Kategori** | `NFR-STSK-K08-002` (Akurasi & Integritas Data) |
| **Metode Verifikasi** | **T** (Test/Uji), **I** (Inspeksi) |
| **Alat Bantu** | Unit & Integration Test, Postman / REST Assured, inspeksi rute API |

---

## Prakondisi
1. Akun uji sintetis tersedia untuk `PETUGAS_BOOTH`, `KOORDINATOR_BOOTH`, dan `BAGIAN_KEUANGAN`.

## Langkah Pengujian
1. **Konfirmasi Dua Pihak (`TC-02`, `TC-04`):** Petugas Booth mencatat serah terima Tahap 1 tanpa konfirmasi Koordinator; verifikasi statusnya. Coba lanjutkan ke Tahap 2 sebelum Tahap 1 berstatus `SELESAI`. Lalu lakukan konfirmasi oleh Koordinator dan ulangi pola yang sama untuk Tahap 2 (Koordinator → Bagian Keuangan).
2. **Validasi Pengajuan Setoran (`FR-05`):** Coba ubah status setoran dari `Draft` menjadi `Menunggu Mutasi` tanpa melampirkan bukti setor, dan coba ubah `ID Setoran` melalui request API.
3. **Anti-Hapus & Penyelesaian Selisih (`TC-07`):** Pada tiket selisih kas `TERBUKA`, kirim permintaan `DELETE /api/v1/discrepancies/{id}` dan coba ubah status menjadi `SELESAI` tanpa mengisi keterangan penyelesaian tertulis. Lalu ikuti alur sah (`TERBUKA → DALAM_PENELUSURAN → SELESAI` dengan keterangan tertulis).

## Kriteria Lulus (*Pass Criteria*)
- Serah terima sepihak tetap `MENUNGGU_KONFIRMASI` dan hanya berubah menjadi `SELESAI` setelah dikonfirmasi kedua belah pihak; tahap lanjutan sebelum `SELESAI` ditolak (`HTTP 422`).
- Pengajuan setoran tanpa bukti setor dan pengubahan `ID Setoran` ditolak server (`HTTP 422`).
- Penghapusan tiket selisih kas ditolak (`HTTP 403`/`405`) dan penutupan `SELESAI` tanpa catatan tertulis ditolak (`HTTP 422`).
