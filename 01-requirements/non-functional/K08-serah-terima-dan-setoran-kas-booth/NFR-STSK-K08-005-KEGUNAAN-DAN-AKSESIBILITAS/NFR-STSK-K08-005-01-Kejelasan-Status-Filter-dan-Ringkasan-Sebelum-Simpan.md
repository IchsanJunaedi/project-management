# NFR-STSK-K08-005-01: Kejelasan Status, Filter & Ringkasan Sebelum Simpan

| Atribut | Keterangan |
|---|---|
| **ID NFR** | `NFR-STSK-K08-005-01` |
| **Kategori** | Kegunaan & Aksesibilitas (`NFR-STSK-K08-005`) |
| **Prioritas** | Tinggi (Must) |
| **Status** | Draft v1.0 (Tercatat di `FR-05`/`FR-06` & `SKPL-BMTZ-K08-2026-v1.1`) |
| **Sumber FR** | `FR-02` s.d. `FR-08` (`US-05.1`, `US-05.3`, `US-06.2`) |
| **Standar Acuan** | Nielsen Heuristics #1 (Visibility of System Status) & #5 (Error Prevention), WCAG 2.1 (1.4.1 Use of Color) |
| **Metode Verifikasi** | **T** (Test/Uji), **D** (Demonstrasi) |

---

## 1. Kebutuhan Tercatat di FR / SKPL

- **Ringkasan Konfirmasi Sebelum Simpan:** Sebelum catatan setoran tunai disimpan (`FR-05` `US-05.1`), sistem wajib menampilkan ringkasan data (rekening tujuan, nominal, tanggal, referensi, bukti setor) agar petugas dapat memverifikasi ulang sebelum submit.
- **Kejelasan Daftar & Filter Setoran (`FR-05` `US-05.3`):** Daftar setoran wajib menampilkan `ID Setoran`, tanggal, rekening tujuan (tersamarkan), nominal, pengunggah, dan status (`Draft`, `Menunggu Mutasi`, `Cocok`, `Perlu Pemeriksaan`, `Ditolak`, `Dibatalkan`), serta mendukung filter berdasarkan **tanggal**, **rekening**, dan **status**.
- **Kejelasan Hasil Pencocokan & Status Lintas Tahap:**
  - Status pencocokan fisik (`SESUAI` vs `SELISIH` beserta besarnya selisih pada `FR-03`), status serah terima dua pihak (`MENUNGGU_KONFIRMASI` vs `SELESAI` pada `FR-02`/`FR-04`), hasil pencocokan mutasi (`Cocok`, `Tidak Cocok`, `Perlu Pemeriksaan` pada `FR-06`), dan status selisih kas (`TERBUKA`, `DALAM_PENELUSURAN`, `SELESAI` pada `FR-07`) wajib tampil jelas dan tidak ambigu.

---

## 2. Ukuran / Kriteria Terukur & Aturan Teknis

- **Pembedaan Status Non-Warna Saja (WCAG 1.4.1):** Setiap badge status menggunakan kombinasi warna kontras tinggi (≥ 4,5:1) **dan** label teks eksplisit (serta ikon bila relevan), sehingga tetap mudah dibedakan oleh pengguna buta warna.
- **Pencegahan Aksi Berisiko Tanpa Konfirmasi:** Aksi berdampak finansial (konfirmasi serah terima dua pihak, ajukan setoran, konfirmasi pencocokan manual, pembatalan pasangan mutasi, dan penutupan status selisih kas ke `SELESAI`) wajib menampilkan dialog konfirmasi ringkas sebelum dieksekusi.
- **Keadaan Kosong (*Empty State*) Informatif:** Apabila hasil filter daftar setoran, kandidat mutasi, atau selisih kas kosong, sistem menampilkan pesan keadaan kosong yang jelas disertai opsi reset filter.

---

## 3. Metode Verifikasi

- **T (Test):** Uji seluruh filter daftar setoran (tanggal, rekening, status, dan kombinasi kosong), verifikasi munculnya ringkasan sebelum simpan pada `FR-05`, serta verifikasi badge status pada setiap kondisi transisi.
- **D (Demonstrasi):** Tunjukkan alur kerja lengkap kepada perwakilan Bagian Keuangan dan Koordinator Booth untuk memverifikasi kejelasan status dan ringkasan konfirmasi.

---

## 4. Isu Terbuka / Menunggu Finalisasi FR & Konfirmasi

- Daftar kriteria filter dan kolom tampilan khusus untuk daftar serah terima (`FR-02`/`FR-04`), daftar selisih kas (`FR-07`), dan dashboard ringkasan rekonsiliasi (`FR-08`) setelah UI mockup dan user story Modul 1 & 3 di-push.
