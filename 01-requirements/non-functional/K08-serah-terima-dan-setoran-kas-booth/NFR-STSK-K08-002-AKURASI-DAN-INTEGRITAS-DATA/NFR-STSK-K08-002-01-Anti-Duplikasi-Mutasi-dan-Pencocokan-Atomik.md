# NFR-STSK-K08-002-01: Anti-Duplikasi Mutasi & Pencocokan Transaksional Atomik

| Atribut | Keterangan |
|---|---|
| **ID NFR** | `NFR-STSK-K08-002-01` |
| **ID SRS Acuan** | `NFR-04`, Bab 3.5 (`setoran_bank.id_mutasi_bank UNIQUE`), `TC-06` (`SKPL-BMTZ-K08-2026-v1.1`) |
| **Kategori** | Akurasi & Integritas Data (`NFR-STSK-K08-002`) |
| **Prioritas** | Tinggi (Must) |
| **Status** | Draft v1.1 (Selaras `SKPL-BMTZ-K08-2026-v1.1` & `FR-06`) |
| **Sumber FR** | `FR-06` (`US-06.3`, `field-validation.md` Bagian B & C butir 7, `TC-06`) |
| **Standar Acuan** | ACID Database Transactions, Concurrency Control (*Unique Constraint* & *Row-Level Locking*) |
| **Metode Verifikasi** | **T** (Test/Uji), **I** (Inspeksi) |

---

## 1. Kebutuhan Tercatat di SRS & FR

- **Relasi Eksklusif 1-ke-1 Mutasi Aktif (`FR-06`, Bab 3.5):** Setiap baris mutasi rekening (`id_mutasi_bank` / `External Mutation ID`) yang sudah berstatus `TERCOCOKKAN`/`Cocok` dengan suatu catatan setoran bank hanya boleh terpasang pada **satu** setoran aktif.
- **Unique Constraint Basis Data (Bab 3.5 & `US-06.3`):** Tabel `setoran_bank` menerapkan *constraint* **`UNIQUE` (nullable)** pada kolom `id_mutasi_bank` (dan/atau *unique constraint* pada relasi pencocokan aktif) di sisi basis data — tidak hanya validasi UI.
- **Eksekusi Transaksional ACID Atomik (`NFR-04`, `US-06.3`):** Proses pencocokan dijalankan dalam transaksi ACID sehingga dua pengguna/proses paralel yang mencoba memasangkan mutasi yang sama secara bersamaan tidak dapat sama-sama berhasil.
- **Penolakan `HTTP 422` & Log Audit (`FR-06`, `TC-06`):** Percobaan mencocokkan mutasi yang sudah dipakai (misalnya `MUT-001` sudah terhubung ke Setoran A lalu dicoba dicocokkan ke Setoran B) wajib ditolak dengan **`HTTP 422`** beserta pesan *"mutasi sudah digunakan"* dan dicatat di audit trail.
- **Pembatalan Terkendali:** Pencocokan ulang hanya diperbolehkan setelah pembatalan/koreksi sah oleh pengguna berwenang disertai alasan dan jejak audit (`FR-06`).

---

## 2. Ukuran / Kriteria Terukur & Aturan Teknis

- **0% Pencocokan Mutasi Ganda:** Pada pengujian konkuren ≥ 10 permintaan paralel terhadap `id_mutasi_bank` yang sama untuk setoran berbeda, tepat **1** permintaan sukses (`TERCOCOKKAN`) dan seluruh permintaan lainnya ditolak dengan **`HTTP 422`** serta menghasilkan entri log percobaan ganda.
- **Rollback 100% (`NFR-04`):** Kegagalan di tengah proses pencocokan (termasuk kegagalan penulisan audit log) membatalkan 100% perubahan status setoran dan mutasi.

---

## 3. Metode Verifikasi

- **T (Test):** Jalankan skenario `TC-06` (cocokkan `MUT-001` ke Setoran A lalu coba ke Setoran B → harus `HTTP 422`) dan uji *race condition* ≥ 10 request bersamaan; uji pembatalan resmi lalu pencocokan ulang yang sah.
- **I (Inspeksi):** Periksa skrip migrasi Flyway untuk memastikan constraint `UNIQUE` pada `setoran_bank.id_mutasi_bank` (atau *partial unique index* untuk relasi aktif) serta anotasi/blok transaksi ACID di `ReconciliationService`.

---

## 4. Isu Terbuka / Menunggu Finalisasi FR & Konfirmasi

- Konfirmasi apakah `setoran_bank.id_mutasi_bank` memakai *partial unique index* (hanya unik untuk status aktif) agar riwayat pasangan yang dibatalkan tetap tersimpan tanpa menghalangi pencocokan ulang yang sah.
