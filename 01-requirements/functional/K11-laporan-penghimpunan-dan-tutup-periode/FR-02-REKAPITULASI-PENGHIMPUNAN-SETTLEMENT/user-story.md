# User Story — FR-02: Rekapitulasi Penghimpunan & Status Settlement

## 1. Identitas Kebutuhan
- **Kode FR (Standar 8 FR):** `FR-02`
- **Nama Fitur:** Rekapitulasi Penghimpunan & Status Settlement
- **Pemetaan Dokumen Sebelumnya:** `FR-02, FR-05` (FR/FR-TS) | `FR-001, FR-003, FR-004` (SRS)
- **Prioritas MoSCoW:** Must
- **Aktor / Peran Terkait:** Staf Keuangan; PIC Keuangan; Pimpinan (pembaca ringkasan)

## 2. Ringkasan Fitur
Menyajikan rekapitulasi penghimpunan berdasarkan periode, kanal, dan peruntukan serta membedakan transaksi settlement tercocokkan, belum tercocokkan, dan tidak diketahui tanpa menyimpulkan dana belum settle sebagai dana tersedia.

## 3. User Story Utama
Sebagai **Staf Keuangan** atau **PIC Keuangan**, saya ingin melihat rekap penghimpunan yang dapat difilter berdasarkan periode, kanal, dan peruntukan beserta pemisahan status settlement agar saya dapat meninjau total dana dan membedakan transaksi yang sudah cocok dengan yang belum tercocokkan.

## 4. Acceptance Criteria
- **AC-1:** Sistem menampilkan rekap nilai dan jumlah transaksi penghimpunan sesuai filter periode, kanal, dan peruntukan yang dipilih (atau seluruhnya jika filter dikosongkan).
- **AC-2:** Status settlement dibedakan jelas antara tercocokkan (matched), belum tercocokkan (unmatched), dan tidak diketahui/belum tersedia (unknown) sesuai data sumber.
- **AC-3:** Transaksi belum tercocokkan atau berstatus tidak diketahui tidak diklaim otomatis sebagai tercocokkan, dan data yang tidak tersedia dibedakan dari nilai nol (0).

## 5. Artefak Terkait
- Diagram Proses: `bpmn.xml`
- Validasi Field: `field-validation.md`
- UI Mockup: `ui mockup/mockup.png` & `ui mockup/mockup.pencil`
