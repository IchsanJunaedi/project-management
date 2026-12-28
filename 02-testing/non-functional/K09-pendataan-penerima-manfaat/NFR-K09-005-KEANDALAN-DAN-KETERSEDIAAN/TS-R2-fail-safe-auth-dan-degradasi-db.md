# NFR-K09-R2: Fail-Safe Middleware & Penanganan Gangguan DB
- **Kategori:** Reliability & Availability
- **Referensi TS:** `FR-UMUM-02` (`008`), `FR-K9-004` (`021-022`), `FR-K9-005` (`016`, `023`)
- **Kebutuhan:**
  - Kegagalan pembacaan peran/status pada middleware wajib *fail-safe* (menolak akses); gangguan DB saat baca/rekap menampilkan pesan galat jelas tanpa *crash*.
- **Kriteria Penerimaan:** 0 bypass akses saat middleware gagal; UI tetap responsif dengan pesan galat.
