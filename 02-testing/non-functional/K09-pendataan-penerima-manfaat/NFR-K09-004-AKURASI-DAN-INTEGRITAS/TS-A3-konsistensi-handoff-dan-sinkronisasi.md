# NFR-K09-A3: Konsistensi Handoff & Sinkronisasi Lintas Modul
- **Kategori:** Data Integrity
- **Referensi TS:** `FR-UMUM-02` (`009-010`), `FR-PM-03` (`003`, `012`), `FR-K9-004` (`025-026`)
- **Kebutuhan:**
  - Handoff `SiapVerifikasi` hanya aktif jika dokumen wajib lengkap; metrik beranda & rekap sinkron dengan query DB dan perubahan `PATCH` Kelompok 10.
- **Kriteria Penerimaan:** Selisih angka metrik/status antara DB, API, dan UI = `0`.
