# User Story — FR-01: Pengambilan Data Hulu & Monitoring Kemutakhiran Sumber

## 1. Identitas Kebutuhan
- **Kode FR (Standar 8 FR):** `FR-01`
- **Nama Fitur:** Pengambilan Data Hulu & Monitoring Kemutakhiran Sumber
- **Pemetaan Dokumen Sebelumnya:** `FR-01, FR-04, FR-16` (FR/FR-TS) | `FR-005 (serta integrasi IF-01 s.d. IF-03)` (SRS)
- **Prioritas MoSCoW:** Must
- **Aktor / Peran Terkait:** Sistem Kelompok 11; Layanan/API Subsistem Hulu (Penerimaan Donasi, Settlement, Kepatuhan Syariah & Pemisahan Dana); Staf Keuangan; Administrator

## 2. Ringkasan Fitur
Mengambil data penghimpunan dan posisi peruntukan secara read-only dari subsistem hulu, mencatat waktu percobaan/berhasil serta status kemutakhiran per sumber, dan menangani kegagalan integrasi tanpa mengubah catatan hulu maupun mengarang angka.

## 3. User Story Utama
Sebagai **Staf Keuangan** atau **Administrator**, saya ingin sistem mengambil data dari subsistem hulu serta mencatat waktu pengambilan dan status kemutakhiran (termasuk jika terjadi kegagalan API) per sumber agar saya mengetahui keandalan dan kesegaran data sebelum menyusun rekap atau menutup periode.

## 4. Acceptance Criteria
- **AC-1:** Data yang berhasil diambil disimpan beserta identitas sumber, batch/waktu percobaan, waktu berhasil, dan status kemutakhiran tanpa mengubah data di sistem hulu.
- **AC-2:** Pengambilan berulang tidak menimbulkan duplikasi transaksi pada rekap dan mempertahankan timestamp pengambilan terakhir yang berhasil.
- **AC-3:** Jika API hulu gagal, timeout, atau tidak tersedia, sistem mencatat status gagal dan waktu percobaan, menampilkan pesan yang jelas tanpa mengganti data dengan nilai rekaan, serta tetap memperlihatkan waktu pengambilan sukses terakhir.

## 5. Artefak Terkait
- Diagram Proses: `bpmn.xml`
- Validasi Field: `field-validation.md`
- UI Mockup: `ui mockup/mockup.png` & `ui mockup/mockup.pencil`
