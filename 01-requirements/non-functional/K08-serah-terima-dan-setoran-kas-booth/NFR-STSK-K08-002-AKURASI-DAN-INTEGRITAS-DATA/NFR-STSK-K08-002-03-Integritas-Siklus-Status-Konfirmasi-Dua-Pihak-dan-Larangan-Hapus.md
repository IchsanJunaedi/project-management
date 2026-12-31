# NFR-STSK-K08-002-03: Integritas Siklus Status, Konfirmasi Dua Pihak & Anti-Hapus Selisih

| Atribut | Keterangan |
|---|---|
| **ID NFR** | `NFR-STSK-K08-002-03` |
| **Kategori** | Akurasi & Integritas Data (`NFR-STSK-K08-002`) |
| **Prioritas** | Tinggi (Must) |
| **Status** | Draft v1.0 (Tercatat di `FR-05`/`FR-06` & `SKPL-BMTZ-K08-2026-v1.1`) |
| **Sumber FR** | `FR-02`, `FR-03`, `FR-04`, `FR-05` (`US-05.2`, `US-05.3`), `FR-06` (`field-validation.md` Bagian E), `FR-07`, `FR-08` |
| **Standar Acuan** | State Machine Integrity & Financial Record Immutability |
| **Metode Verifikasi** | **T** (Test/Uji), **I** (Inspeksi) |

---

## 1. Kebutuhan Tercatat di FR / SKPL

- **Konfirmasi Dua Pihak Wajib (`FR-02`, `FR-04` — SKPL):**
  - Catatan serah terima Tahap 1 maupun Tahap 2 yang baru diinput sepihak wajib berstatus `MENUNGGU_KONFIRMASI`.
  - Status hanya dapat berubah menjadi `SELESAI` (dan dana Tahap 2 dinyatakan siap setor bank) setelah pihak penyerah **dan** pihak penerima sama-sama melakukan konfirmasi.
- **Integritas Siklus Status Setoran (`FR-05`, `FR-06`):**
  - Bukti setor wajib terlampir sebelum setoran diajukan dari `Draft` menjadi `Menunggu Mutasi` (`US-05.2`).
  - Status setoran mengikuti siklus terkendali: `Draft` → `Menunggu Mutasi` → `Cocok` / `Perlu Pemeriksaan` / `Ditolak` / `Dibatalkan` (`field-validation.md` Bagian E).
  - Konfirmasi manual pada status `Perlu Pemeriksaan` atau pembatalan pasangan ke `Dibatalkan` wajib disertai alasan tertulis (`US-06.2`, `US-06.3`).
- **Larangan Keras Penghapusan Catatan Selisih Kas (`FR-07` — SKPL):**
  - Catatan selisih kas **dilarang keras dihapus** dari sistem (baik *hard delete* maupun penyembunyian tanpa jejak).
  - Perubahan status selisih kas wajib berurutan: `TERBUKA` → `DALAM_PENELUSURAN` → `SELESAI`, dan status `SELESAI` hanya sah bila disertai keterangan penyelesaian tertulis serta identitas pelaku yang menetapkannya.

---

## 2. Ukuran / Kriteria Terukur & Aturan Teknis

- **100% Penegakan *State Machine*:** Setiap transisi status ilegal (misalnya langsung `TERBUKA → SELESAI` tanpa alasan tertulis, mengajukan setoran `Draft → Menunggu Mutasi` tanpa bukti setor, atau menyetor dana dari serah terima Tahap 2 yang masih `MENUNGGU_KONFIRMASI`) wajib ditolak oleh backend (`HTTP 422`).
- **0 Endpoint Penghapusan Selisih Kas:** Tidak tersedia operasi `DELETE` pada entitas catatan selisih kas maupun catatan serah terima yang sudah `SELESAI`.
- **Keunikan & Kekekalan ID:** `ID Setoran` dibuat otomatis oleh sistem, unik, dan tidak dapat diedit oleh pengguna (`field-validation.md` Bagian A).

---

## 3. Metode Verifikasi

- **T (Test):** Uji seluruh jalur transisi sah dan tidak sah pada serah terima (`FR-02`/`FR-04`), setoran bank (`FR-05`/`FR-06`), dan selisih kas (`FR-07`); uji permintaan `DELETE` terhadap catatan selisih kas (harus ditolak `HTTP 403`/`405`).
- **I (Inspeksi):** Tinjau implementasi *state transition guards* di layanan backend dan rute API untuk memastikan tidak ada endpoint hapus untuk selisih kas.

---

## 4. Isu Terbuka / Menunggu Finalisasi FR & Konfirmasi

- Penyelarasan nama status setoran antara `SKPL-BMTZ-K08-2026-v1.1` (`MENUNGGU_REKONSILIASI_MUTASI`, `TERCOCOKKAN`) dan `FR-05`/`FR-06` aktif (`Draft`, `Menunggu Mutasi`, `Cocok`, `Perlu Pemeriksaan`, `Ditolak`, `Dibatalkan`).
- Penetapan detail aturan penolakan/revisi serah terima apabila penerima menolak konfirmasi pada `FR-02` atau `FR-04` (menunggu berkas detail Modul 1).
