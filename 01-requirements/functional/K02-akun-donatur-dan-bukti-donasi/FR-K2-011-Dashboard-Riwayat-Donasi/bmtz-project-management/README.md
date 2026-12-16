# BMTZ Project Management — Artefak FR-011

Paket ini memuat artefak kebutuhan untuk **FR-011 — Dashboard Pemantauan dan Riwayat Donasi** pada subsistem Kelompok 2 (K02), termasuk hidden feature **Integrasi Pengelolaan Donasi Berulang via Signed URL (Tanpa Login Ulang)**.

Buka `01-requirements/functional/FR-K2-011-DASHBOARD-PEMANTAUAN-DAN-RIWAYAT-DONASI/` untuk melihat:
- `bpmn.xml` — alur proses BPMN 2.0.
- `user-story.md` — user story dan acceptance criteria Given–When–Then.
- `field-validation.md` — validasi browser/server dan kontrol signed URL.
- `ui-mockup/` — mockup visual dan keterangannya.

Kode `FR-K2-011` mengikuti pedoman penamaan repository pada dokumen pembagian tugas. FR-011 adalah tanggung jawab utama Kelompok 2; pemantauan penerimaan internal Kelompok 1 bersifat opsional sesuai kebutuhan proses as-is.

**Catatan integrasi:** skema request/response API, enum status, batas pagination, dan durasi pasti signed URL harus dikonfirmasi dengan pemilik API sebelum implementasi.
