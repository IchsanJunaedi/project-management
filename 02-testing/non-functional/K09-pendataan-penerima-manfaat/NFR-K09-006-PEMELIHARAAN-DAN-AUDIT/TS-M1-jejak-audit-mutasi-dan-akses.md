# NFR-K09-M1: Jejak Audit Mutasi & Akses Data (Immutable)
- **Kategori:** Auditability & Maintainability
- **Referensi TS:** `FR-PM-01` (`011`), `FR-PM-02` (`011`), `FR-PM-03` (`002`), `FR-K9-004` (`027`), `FR-K9-005` (`018`, `024`)
- **Kebutuhan:**
  - Aktivitas `CREATE`, `VIEW_DOC`, `VIEW_DETAIL`, keputusan duplikat, dan perubahan akun wajib tercatat di log audit (*actor*, *timestamp*, IP/detail) secara *immutable*.
- **Kriteria Penerimaan:** 100% peristiwa uji terkait memiliki entri log audit yang sesuai.
