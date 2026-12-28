# NFR-K09-S2: Enkripsi Dokumen Pendukung & Privasi Object Storage
- **Kategori:** Security & Privacy
- **Referensi TS:** `FR-PM-03` (`TS-PM03-002`, `011`)
- **Kebutuhan:**
  - Dokumen pendukung wajib disimpan terenkripsi (`AES-256`) di *object storage* privat.
  - Akses langsung tanpa *pre-signed URL* yang sah wajib ditolak.
- **Kriteria Penerimaan:** Bucket berstatus privat; akses langsung tanpa *pre-signed URL* gagal/ditolak; verifikasi enkripsi `AES-256` lulus.
