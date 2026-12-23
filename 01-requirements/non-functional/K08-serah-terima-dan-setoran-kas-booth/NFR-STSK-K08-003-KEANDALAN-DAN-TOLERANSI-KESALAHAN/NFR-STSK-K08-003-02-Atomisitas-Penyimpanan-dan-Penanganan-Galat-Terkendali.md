# NFR-STSK-K08-003-02: Atomisitas Transaksi ACID & Penanganan Galat Terkendali

| Atribut | Keterangan |
|---|---|
| **ID NFR** | `NFR-STSK-K08-003-02` |
| **ID SRS Acuan** | `NFR-04` (Keandalan & Integritas), Bab 1.6, `TC-02`, `TC-04` (`SKPL-BMTZ-K08-2026-v1.1`) |
| **Kategori** | Keandalan & Toleransi Kesalahan (`NFR-STSK-K08-003`) |
| **Prioritas** | Tinggi (Must) |
| **Status** | Draft v1.1 (Selaras `SKPL-BMTZ-K08-2026-v1.1` & `FR-05`/`FR-06`) |
| **Sumber FR** | `FR-01`, `FR-02`, `FR-04`, `FR-05`, `FR-06`, `FR-07`, `FR-08` |
| **Standar Acuan** | ACID Transactions, ISO/IEC 25010 (Reliability — Fault Tolerance & Availability) |
| **Metode Verifikasi** | **T** (Test/Uji), **D** (Demonstrasi) |

---

## 1. Kebutuhan Tercatat di SRS & FR

- **Transaksi ACID & *Rollback* 100% (`NFR-04`, Bab 1.6):** Seluruh operasi kritis — serah terima kas beserta rincian pecahannya (`FR-02`, `FR-04`), pencatatan setoran bank + bukti setor (`FR-05`), pencocokan/pembatalan mutasi (`FR-06`), dan pembaruan status selisih kas (`FR-07`) beserta pencatatan log audit (`FR-08`) — wajib dieksekusi dalam **transaksi ACID**; kegagalan di tengah proses wajib membatalkan seluruh perubahan (**rollback 100%**).
- **Kemandirian Operasional (*Loose Coupling*):** Subsistem K08 bersifat otonom tanpa *foreign key* lintas basis data ke K07 maupun K06, sehingga gangguan sementara layanan hulu tidak boleh menghentikan modul internal K08.

---

## 2. Ukuran / Kriteria Terukur & Aturan Teknis

- **100% *Rollback* & 0 Rekaman/Berkas Yatim (`NFR-04`):**
  - Jika penyimpanan rincian pecahan gagal saat simpan `serah_terima_kas`, tidak ada header serah terima parsial tersisa.
  - Jika penyimpanan file bukti setor gagal pada `FR-05`, metadata setoran dibatalkan (dan sebaliknya, file terunggah dibersihkan bila *commit* DB gagal).
  - Penulisan entri `audit_log` (`FR-08`) berada di dalam batas transaksi ACID yang sama dengan perubahan status bisnis sehingga 0 perubahan status terjadi tanpa jejak audit.
- **Isolasi Kegagalan Hulu (*Graceful Degradation*):** Saat endpoint K07 (`IF-01`) atau K06 (`IF-02`) tidak tersedia, fungsi internal K08 (serah terima sesi yang sudah tersinkron, pencatatan setoran, penelusuran selisih kas, dan rekap historis) tetap beroperasi 100% normal tanpa *crash*.

---

## 3. Metode Verifikasi

- **T (Test):** Simulasikan galat DB di tengah simpan `serah_terima_kas + rincian_pecahan_kas`, galat *storage* saat unggah bukti setor `FR-05`, dan galat di tengah pencocokan `FR-06`; verifikasi *rollback* 100% (0 rekaman/berkas parsial). Matikan mock server `IF-01` & `IF-02` lalu verifikasi fungsi internal K08 tetap berjalan normal.
- **D (Demonstrasi):** Tunjukkan penanganan galat terkendali saat layanan hulu terputus tanpa menghentikan aplikasi.

---

## 4. Isu Terbuka / Menunggu Finalisasi FR & Konfirmasi

- Penetapan target SLA ketersediaan (*uptime*), RPO, dan RTO standar infrastruktur operasional BMTZ.
