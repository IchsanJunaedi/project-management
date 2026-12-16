# User Story — FR-PD-10: Log Audit & Koreksi Reversal

## Informasi Umum
- **ID Kebutuhan:** FR-PD-10
- **Folder Target:** `FR-PD-10-log-audit-koreksi-reversal`
- **Nama Fitur:** Log Audit & Koreksi Reversal
- **Modul / Subsistem:** K1 — Penerimaan Donasi (Kelompok 1)
- **Prioritas MoSCoW:** Must Have / Kepatuhan Finansial & Audit
- **ID Elemen BPMN Terkait:** `Task_PD10_01_CheckOriginalTx`, `Task_PD10_02_ValidateReversalRequest`, `Task_PD10_03_MarkOriginalReversed`, `Task_PD10_04_GenerateReversalRecord`, `Task_PD10_05_WriteImmutableAuditLog`
- **Ketergantungan Hilir:** K2 (Akun Donatur & Bukti Donasi), K4 (Kepatuhan Syariah), K11 (Laporan Penghimpunan), K12 (Portal Transparansi Publik)

---

## User Story

### US-PD-10.1 — Pengajuan Koreksi Reversal oleh Auditor Keuangan
- **Sebagai** Auditor Keuangan / Staf Otorisator yang berwenang,
- **Saya ingin** melakukan koreksi reversal pada transaksi donasi yang salah input atau duplikat dengan memasukkan `Reference ID` asal, alasan pembatalan, nomor Berita Acara (BA), dan melampirkan bukti pendukung bila tersedia,
- **Sehingga** transaksi tersebut ditandai sebagai `is_reversed = true` dan kontra-entri reversal diterbitkan dengan jejak audit yang tidak dapat dihapus (*Immutable Audit Trail*).

### US-PD-10.2 — Pemantauan Jejak Log Audit Reversal
- **Sebagai** Auditor Internal atau Manajemen Baitulmal Tazkia,
- **Saya ingin** melihat daftar lengkap log audit reversal secara waktu nyata (*real-time*), lengkap dengan pelaksana, dokumen BA, alasan koreksi, dan tautan antara transaksi asal dengan reversal,
- **Sehingga** transparansi keuangan, akuntabilitas penelusuran dana, dan kepatuhan syariah dapat diverifikasi secara berkala.

---

## Acceptance Criteria (Given–When–Then)

### AC-PD-10.1 — Pengajuan Reversal Berhasil & Tercatat
- **Given** transaksi asal berstatus `CONFIRMED` dan belum pernah direversal,
- **When** auditor memasukkan `Reference ID` asal yang valid, mengisi alasan koreksi (min. 15 karakter), nomor Berita Acara (BA), dan menekan "Proses Koreksi Reversal",
- **Then** sistem K1:
  1. Menandai transaksi asal: `is_reversed = true` & `reversal_reference_id = [UUID v7 baru]`.
  2. Menerbitkan transaksi reversal baru (kontra-entri nominal negatif).
  3. Menulis entri log permanen ke *Immutable Audit Log*.
  4. Menyediakan konfirmasi sukses `HTTP 200`.

### AC-PD-10.2 — Penolakan Transaksi Asal Tidak Valid / Sudah Direversal
- **Given** `Reference ID` yang dimasukkan berformat tidak valid, tidak ditemukan, berstatus selain `CONFIRMED`, atau sudah bertanda `is_reversed = true`,
- **When** sistem memvalidasi transaksi asal,
- **Then** sistem menolak pengajuan dengan status `HTTP 400` untuk format input tidak valid, `HTTP 404` jika transaksi tidak ditemukan, atau `HTTP 409 Conflict` jika transaksi tidak berstatus `CONFIRMED` atau sudah direversal, serta mencegah duplikasi proses reversal.

### AC-PD-10.3 — Keutuhan Log Audit (Immutable Audit Log)
- **Given** log audit reversal telah tersimpan di sistem K1,
- **When** sistem menampilkan log audit atau diekspor ke laporan,
- **Then** log menampilkan Timestamp, Operator/Auditor, Original ID, Reversal ID, Nominal Affected, Dokumen BA, dan Alasan Koreksi tanpa opsi edit/hapus (*Read-only & Immutable*).
- **And** auditor atau manajemen dapat mencari dan memfilter log, serta mengekspornya ke CSV/PDF dalam mode baca-saja.

---

## Catatan Antarmuka (UI Mockup)
- Referensi tampilan antarmuka tersedia di folder `ui-mockup/`:
  - `ui-mockup-form-koreksi-reversal.png` — Formulir pengajuan dan validasi Berita Acara (BA).
  - `ui-mockup-log-audit-reversal.png` — Dashboard log audit & *Immutable Audit Trail*.