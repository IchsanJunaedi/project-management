# NFR-K09-R3: Mitigasi Race Condition Pengelolaan Akun
- **Kategori:** Reliability & Concurrency
- **Referensi TS:** `FR-K9-005` (`TC-K9-005-015`)
- **Kebutuhan:**
  - Permintaan penonaktifan akun aktif terakhir secara bersamaan wajib diserialisasi/dikunci di tingkat transaksi sehingga minimal 1 akun aktif tetap bertahan.
- **Kriteria Penerimaan:** 0 kondisi *race* yang meloloskan penonaktifan akun aktif terakhir.
