# [DRAFT] Kategori NFR-STSK-K08-002: Akurasi Keuangan, Anti-Duplikasi & Integritas Data

> **Kode Kategori:** `NFR-STSK-K08-002`  
> **Subsistem:** Serah Terima dan Setoran Kas Booth (Kelompok 8)  
> **Referensi Utama:** `FR-05`/`FR-06` (`user-story.md` & `field-validation.md` Bagian C–E), `SKPL-BMTZ-K08-2026-v1.1` (`FR-01` s.d. `FR-08`)

---

## Ringkasan Kategori

Kategori ini menjamin ketepatan matematis uang tunai dari penghitungan per pecahan hingga pencocokan mutasi bank, mencegah pemakaian satu mutasi bank untuk lebih dari satu setoran secara transaksional/atomik, menegakkan konfirmasi dua pihak pada serah terima berjenjang, serta melarang keras penghapusan catatan selisih kas.

## Daftar Butir NFR

| ID Butir | Nama Berkas | Topik | FR Terkait |
|---|---|---|---|
| `NFR-STSK-K08-002-01` | [NFR-STSK-K08-002-01-Anti-Duplikasi-Mutasi-dan-Pencocokan-Atomik.md](./NFR-STSK-K08-002-01-Anti-Duplikasi-Mutasi-dan-Pencocokan-Atomik.md) | Pemasangan 1-ke-1 `External Mutation ID`, *unique constraint* DB, transaksi atomik anti-*race condition*, dan penolakan `HTTP 422` | `FR-06` |
| `NFR-STSK-K08-002-02` | [NFR-STSK-K08-002-02-Akurasi-Nominal-Rupiah-Pecahan-Uang-dan-Selisih-Kas.md](./NFR-STSK-K08-002-02-Akurasi-Nominal-Rupiah-Pecahan-Uang-dan-Selisih-Kas.md) | Tipe data `DECIMAL`/`INTEGER` bebas *floating-point*, akurasi hitung pecahan uang vs sesi booth, dan aturan pencocokan mutasi kredit | `FR-01` s.d. `FR-08` |
| `NFR-STSK-K08-002-03` | [NFR-STSK-K08-002-03-Integritas-Siklus-Status-Konfirmasi-Dua-Pihak-dan-Larangan-Hapus.md](./NFR-STSK-K08-002-03-Integritas-Siklus-Status-Konfirmasi-Dua-Pihak-dan-Larangan-Hapus.md) | Konfirmasi dua pihak serah terima Tahap 1 & 2, mesin status setoran & selisih kas, dan larangan hapus catatan selisih | `FR-02` s.d. `FR-08` |
