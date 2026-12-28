# NFR-K09-S7: Proteksi Injeksi SQL & XSS pada Pencarian/Filter
- **Kategori:** Security
- **Referensi TS:** `FR-K9-004` (`TC-K9-004-019`)
- **Kebutuhan:**
  - Input pencarian dan parameter filter wajib disanitasi/parameterized agar payload SQL Injection dan XSS tidak tereksekusi.
- **Kriteria Penerimaan:** Payload uji ditolak/dinetralisasi tanpa error SQL mentah atau eksekusi skrip.
