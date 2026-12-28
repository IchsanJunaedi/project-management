# NFR-K09-R1: Atomisitas Transaksi & Rollback Gagal Simpan
- **Kategori:** Reliability
- **Referensi TS:** `FR-PM-01` (`010`), `FR-PM-02` (`010`), `FR-PM-03` (`010`)
- **Kebutuhan:**
  - Gangguan DB atau *object storage* saat simpan/unggah wajib melakukan *rollback* tanpa meninggalkan data parsial, nomor registrasi hangus, atau dokumen yatim.
- **Kriteria Penerimaan:** 0 record parsial/yatim setelah simulasi kegagalan.
