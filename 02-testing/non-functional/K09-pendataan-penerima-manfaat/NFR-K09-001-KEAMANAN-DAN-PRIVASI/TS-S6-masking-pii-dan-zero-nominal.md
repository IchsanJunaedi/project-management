# NFR-K09-S6: Masking PII (NIK/No. KK) & Zero Nominal Penyaluran
- **Kategori:** Privacy
- **Referensi TS:** `FR-UMUM-02` (`TS-UMUM02-004`, `007`), `FR-K9-004` (`TC-K9-004-024`)
- **Kebutuhan:**
  - NIK pada daftar/ringkasan wajib tersamar (hanya 4 digit awal terlihat, mis. `3201************`) sejak respons jaringan (*Network tab*).
  - Modul pendataan dilarang menampilkan atau membocorkan nominal penyaluran dana.
- **Kriteria Penerimaan:** 0 NIK 16-digit penuh di UI/API daftar; 0 field nominal penyaluran.
