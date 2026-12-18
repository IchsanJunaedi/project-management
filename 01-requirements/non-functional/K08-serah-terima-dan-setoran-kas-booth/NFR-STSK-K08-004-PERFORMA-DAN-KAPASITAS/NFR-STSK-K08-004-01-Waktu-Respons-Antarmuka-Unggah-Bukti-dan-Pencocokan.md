# NFR-STSK-K08-004-01: Waktu Respons Transaksi, Unggah Bukti & Pencocokan

| Atribut | Keterangan |
|---|---|
| **ID NFR** | `NFR-STSK-K08-004-01` |
| **ID SRS Acuan** | `NFR-01` (Performa — Bab 3.4) (`SKPL-BMTZ-K08-2026-v1.1`) |
| **Kategori** | Performa & Kapasitas (`NFR-STSK-K08-004`) |
| **Prioritas** | Tinggi (Must — sesuai `NFR-01` Bab 1.8) |
| **Status** | Draft v1.1 (Selaras `SKPL-BMTZ-K08-2026-v1.1` & `FR-05`/`FR-06`) |
| **Sumber FR** | `FR-02`, `FR-03`, `FR-04`, `FR-05` (`US-05.1` s.d. `US-05.3`), `FR-06` (`US-06.2`), `FR-07`, `FR-08` |
| **Standar Acuan** | ISO/IEC 25010 (Performance Efficiency — Time Behaviour) |
| **Metode Verifikasi** | **T** (Test/Uji) |

---

## 1. Kebutuhan Tercatat di SRS & FR

- **Target Waktu Respons Resmi (`NFR-01`):** Waktu respons transaksi serah terima kas (`FR-02`, `FR-04`), pencocokan mutasi (`FR-06`), dan pencarian riwayat (`FR-05`, `FR-07`, `FR-08`) wajib **≤ 2,0 detik pada persentil ke-95 (p95)** dengan beban **50 pengguna bersamaan**.
- **Unggah Bukti Setor hingga 5 MB (`FR-05`):** Sistem menangani unggah foto/PDF bukti setor hingga 5 MB beserta validasi MIME type dan ukuran di server.

---

## 2. Ukuran / Kriteria Terukur & Aturan Teknis

- **Latensi Transaksi & Pencarian (`NFR-01`):**
  - Simpan/konfirmasi serah terima (`FR-02`, `FR-04`), pencocokan mutasi (`FR-06`), filter daftar setoran (`FR-05`), dan pencarian riwayat/audit (`FR-07`, `FR-08`) mencapai **p95 ≤ 2,0 detik** pada beban **50 pengguna konkuren**.
  - Perhitungan total rincian pecahan uang & selisih di UI (`FR-02`, `FR-03`, `FR-04`) diperbarui secara *real-time* dalam **≤ 200 ms** *(usulan)*.
- **Waktu Unggah Bukti Setor *(usulan)*:** Unggah dan validasi berkas bukti setor berukuran **5 MB** selesai dalam **≤ 5,0 detik** (p95) pada koneksi ≥ 10 Mbps.

---

## 3. Metode Verifikasi

- **T (Test):** Jalankan *load test* (k6/JMeter) dengan 50 pengguna bersamaan pada endpoint serah terima (`POST /api/v1/handovers`), pencocokan mutasi, dan pencarian riwayat; verifikasi p95 **≤ 2,0 detik** dan tingkat galat < 1%; uji unggah file 5 MB selesai ≤ 5,0 detik.

---

## 4. Isu Terbuka / Menunggu Finalisasi FR & Konfirmasi

- Konfirmasi spesifikasi server/hosting staging & produksi yang menjadi lingkungan acuan pengujian `NFR-01`.
