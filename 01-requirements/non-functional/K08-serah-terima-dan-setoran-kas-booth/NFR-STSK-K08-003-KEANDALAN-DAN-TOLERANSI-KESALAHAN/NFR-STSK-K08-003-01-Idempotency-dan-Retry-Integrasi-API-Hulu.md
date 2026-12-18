# NFR-STSK-K08-003-01: Idempotency & Mekanisme Retry Integrasi API Hulu

| Atribut | Keterangan |
|---|---|
| **ID NFR** | `NFR-STSK-K08-003-01` |
| **ID SRS Acuan** | `IF-01`, `IF-02`, `ASM-01`, `ASM-02`, `TC-01` (`SKPL-BMTZ-K08-2026-v1.1`) |
| **Kategori** | Keandalan & Toleransi Kesalahan (`NFR-STSK-K08-003`) |
| **Prioritas** | Tinggi (Must) |
| **Status** | Draft v1.1 (Selaras `SKPL-BMTZ-K08-2026-v1.1` & `FR-06`) |
| **Sumber FR** | `FR-01` (`IF-01`), `FR-06` (`IF-02`, `US-06.1`, `field-validation.md` Bagian B–D) |
| **Standar Acuan** | ISO/IEC 25010 (Reliability — Fault Tolerance & Recoverability) |
| **Metode Verifikasi** | **T** (Test/Uji), **I** (Inspeksi) |

---

## 1. Kebutuhan Tercatat di SRS & FR

- **Batas *Timeout* Antarmuka Eksternal (`IF-01` & `IF-02`):**
  - Panggilan ke **API Ringkasan Penutupan Sesi Booth (`IF-01`, Kelompok 7)** — perkiraan volume ±5–30 sesi/hari acara puncak — memiliki batas **timeout ≤ 2 detik**.
  - Panggilan ke **API Mutasi Setoran Tunai Rekening (`IF-02`, Kelompok 6 / Settlement)** — perkiraan volume ±1–15 mutasi setoran/hari — memiliki batas **timeout ≤ 2 detik**.
- **Idempotency pada Konsumsi Data Hulu (`FR-01`, `FR-06`):**
  - Setiap payload mutasi membawa `External Mutation ID` / `id_mutasi` unik dan `Payload ID / Idempotency Key` (`FR-06`); setiap sesi membawa `id_sesi` unik (`FR-01`).
  - Pengiriman ulang (*retry/replay*) payload yang sama tidak boleh menciptakan catatan sesi, catatan mutasi, atau pasangan pencocokan ganda (`US-06.1`, Bagian C butir 8).
- **Pencatatan Kegagalan & Retry Aman:** Kegagalan panggilan API hulu dicatat pada log sistem dan dapat dicoba ulang secara idempoten (`US-06.1`, Bagian D).

---

## 2. Ukuran / Kriteria Terukur & Aturan Teknis

- **Batas *Timeout* Klien HTTP Ketat (`IF-01`, `IF-02`):** Konfigurasi *connect + read timeout* klien API ke K07 dan K06 ditetapkan **≤ 2,0 detik** per panggilan sehingga kegagalan jaringan hulu tidak membuat *thread* server K08 menggantung.
- **0% Duplikasi Pasca-Retry:** Pengiriman ulang payload identik ≥ 5 kali untuk `id_sesi` (`FR-01`) maupun `id_mutasi` / `Idempotency Key` (`FR-06`) menghasilkan tepat **1** rekaman di basis data K08.
- **Kebijakan *Retry Backoff* Terukur *(usulan)*:** Kegagalan sementara (`timeout` / `HTTP 5xx`) dicoba ulang otomatis secara terbatas (usulan: maks **3 kali** dengan jeda eksponensial), sedangkan galat skema/otorisasi (`HTTP 400`/`401`/`422`) tidak diulang otomatis dan langsung dicatat.

---

## 3. Metode Verifikasi

- **T (Test):** Simulasikan mock server `IF-01` dan `IF-02` merespons lambat > 2 detik (verifikasi *timeout* terpicu ≤ 2 detik), merespons `HTTP 503` dua kali lalu `200 OK`, serta mengirim payload duplikat 5 kali (verifikasi tepat 1 rekaman tersimpan).
- **I (Inspeksi):** Periksa konfigurasi *HTTP client timeout*, kebijakan *retry*, dan *unique constraint* pada `sesi_booth_ringkasan.id_sesi` serta `id_mutasi` / `idempotency_key`.

---

## 4. Isu Terbuka / Menunggu Finalisasi FR & Konfirmasi

- Kesepakatan akhir mekanisme *push* (*webhook*) vs *pull* (*scheduled polling*) dan kontrak *retry* bersama Kelompok 07 (`ASM-01`) dan Kelompok 06 (`ASM-02`).
