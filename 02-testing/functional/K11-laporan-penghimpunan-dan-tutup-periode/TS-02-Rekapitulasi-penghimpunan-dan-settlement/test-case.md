# Test Scenario & Test Case: TS-02 Rekapitulasi Penghimpunan dan Status Settlement

## Informasi Dokumen
- **ID Functional Requirement:** FR-02
- **ID Test Scenario:** TS-02
- **Modul:** Laporan Penghimpunan dan Tutup Periode (K11)
- **Deskripsi:** Menguji penyajian rekapitulasi penghimpunan berdasarkan periode, kanal, dan peruntukan serta pembedaan status settlement.
- **Acuan:** User Story FR-02, Acceptance Criteria AC-1 sampai AC-3, dan `field-validation.md` FR-02.
- **Jenis data:** Data sintetis/dummy; tidak menggunakan data pribadi atau data produksi.

## Prasyarat dan Data Uji
1. Penguji telah masuk melalui login terpusat dan memiliki peran Staf Keuangan atau PIC Keuangan. Login bukan bagian dari pengujian layar fitur.
2. Data sumber untuk periode uji telah tersedia melalui mekanisme integrasi yang disepakati.
3. Gunakan data sintetis berikut sebagai fixture pengujian; angka ini bukan data operasional Baitulmal Tazkia.

| ID Data | Periode | Kanal | Peruntukan | Nominal (IDR) | Status Settlement |
|---|---|---|---|---:|---|
| D-01 | 2026-01 | Transfer Bank | Zakat | 1.000.000 | MATCHED |
| D-02 | 2026-01 | QRIS | Infak | 500.000 | UNMATCHED |
| D-03 | 2026-01 | Transfer Bank | Wakaf | 0 | MATCHED |
| D-04 | 2026-01 | QRIS | Zakat | 250.000 | UNKNOWN |
| D-05 | 2026-02 | Transfer Bank | Zakat | 750.000 | MATCHED |

## Daftar Test Case

| TC ID | Skenario Pengujian | Langkah Pengujian | Data Uji | Hasil yang Diharapkan (Expected Result) | Status |
|---|---|---|---|---|---|
| TC-02-01 | Menampilkan rekap untuk periode valid (Positive) | 1. Buka FR-02 Rekapitulasi Penghimpunan. 2. Pilih periode. 3. Tampilkan rekap. 4. Periksa nilai dan jumlah transaksi. | `period_code`: `2026-01`; data D-01 s.d. D-04 | Sistem menampilkan rekap nilai dan jumlah transaksi untuk periode Januari 2026 sesuai data uji. Data periode lain tidak ikut dihitung. | Pending |
| TC-02-02 | Menolak format periode yang tidak valid (Negative) | 1. Masukkan periode dengan format salah atau bulan tidak valid. 2. Terapkan filter. | `period_code`: `2026-1` dan `2026-13` (uji masing-masing) | Sistem menolak filter dan menampilkan pesan validasi yang jelas. Rekap tidak diproses menggunakan periode tidak valid. | Pending |
| TC-02-03 | Menampilkan seluruh kanal ketika filter kanal dikosongkan (Positive) | 1. Pilih periode `2026-01`. 2. Kosongkan filter kanal. 3. Tampilkan rekap. | `channel_id`: kosong; D-01 s.d. D-04 | Seluruh kanal yang tersedia pada periode terpilih disertakan, yaitu Transfer Bank dan QRIS pada fixture uji. | Pending |
| TC-02-04 | Menampilkan data sesuai kanal yang dipilih (Positive) | 1. Pilih periode `2026-01`. 2. Pilih kanal Transfer Bank. 3. Tampilkan rekap. | `channel_id`: Transfer Bank; D-01 dan D-03 | Hanya data dari kanal Transfer Bank pada periode tersebut yang disertakan. Nilai dan jumlah sesuai fixture. | Pending |
| TC-02-05 | Menampilkan seluruh peruntukan ketika filter peruntukan dikosongkan (Positive) | 1. Pilih periode `2026-01`. 2. Kosongkan filter peruntukan. 3. Tampilkan rekap. | `allocation_id`: kosong; D-01 s.d. D-04 | Seluruh peruntukan yang tersedia pada periode terpilih disertakan. | Pending |
| TC-02-06 | Menampilkan data sesuai peruntukan yang dipilih (Positive) | 1. Pilih periode `2026-01`. 2. Pilih peruntukan Zakat. 3. Tampilkan rekap. | `allocation_id`: Zakat; D-01 dan D-04 | Hanya data peruntukan Zakat pada periode tersebut yang disertakan, termasuk status settlement masing-masing. | Pending |
| TC-02-07 | Menerapkan kombinasi filter periode, kanal, dan peruntukan (Positive) | 1. Pilih periode `2026-01`. 2. Pilih kanal QRIS. 3. Pilih peruntukan Zakat. 4. Tampilkan rekap. | `period_code`: `2026-01`; kanal QRIS; peruntukan Zakat; D-04 | Hanya data yang memenuhi seluruh filter ditampilkan. Nilai dan jumlah sesuai D-04. | Pending |
| TC-02-08 | Menampilkan status settlement MATCHED, UNMATCHED, dan UNKNOWN secara terpisah (Positive/Integrity) | 1. Tampilkan rekap Januari 2026 tanpa filter kanal/peruntukan. 2. Periksa pengelompokan status settlement. | D-01: MATCHED; D-02: UNMATCHED; D-04: UNKNOWN | Ketiga status dibedakan secara jelas sesuai data sumber. Sistem tidak menggabungkan atau mengubah status UNKNOWN menjadi MATCHED. | Pending |
| TC-02-09 | Memastikan UNMATCHED tidak ditampilkan sebagai MATCHED (Negative/Integrity) | 1. Tampilkan data D-02. 2. Periksa label/status settlement pada hasil rekap. | D-02: UNMATCHED; Rp500.000 | Data tetap berstatus UNMATCHED dan tidak dihitung atau diberi label sebagai transaksi MATCHED. | Pending |
| TC-02-10 | Memastikan UNKNOWN tidak disimpulkan sebagai MATCHED (Negative/Integrity) | 1. Tampilkan data D-04. 2. Periksa status settlement. | D-04: UNKNOWN; Rp250.000 | Sistem menampilkan UNKNOWN/belum diketahui sesuai data sumber dan tidak mengubahnya menjadi MATCHED. | Pending |
| TC-02-11 | Membedakan nominal nol aktual dari data tidak tersedia (Boundary/Integrity) | 1. Tampilkan D-03 dengan nominal nol aktual. 2. Siapkan satu record uji terpisah dengan nominal tidak tersedia/N/A. 3. Bandingkan hasil tampilannya. | D-03: `amount_idr` = `0`; record pembanding: `amount_idr` = N/A | Nilai nol ditampilkan sebagai Rp0, sedangkan data yang tidak tersedia ditampilkan sebagai N/A/keterangan belum tersedia. Keduanya tidak boleh disamakan. | Pending |
| TC-02-12 | Menampilkan rekap tanpa data pada periode terpilih (Negative/Empty State) | 1. Pilih periode yang tidak memiliki data pada fixture. 2. Tampilkan rekap. | `period_code`: `2030-12` (fixture tanpa data) | Sistem menampilkan keadaan kosong/informasi tidak ada data. Sistem tidak membuat transaksi atau nominal rekaan. Nilai kosong tidak disalahartikan sebagai data yang tersedia. | Pending |
| TC-02-13 | Memastikan nominal output menggunakan Rupiah dan nilai sumber (Integrity) | 1. Tampilkan rekap untuk `2026-01`. 2. Bandingkan nominal keluaran dengan fixture. | D-01 s.d. D-04 | Nominal agregasi ditampilkan dalam Rupiah dan konsisten dengan nilai sumber. FR-02 tidak boleh mengubah nilai transaksi sumber. | Pending |

## Catatan Pelaksanaan
- Data pada tabel prasyarat hanya fixture sintetis untuk pengujian.
- Isi kolom Status dengan `Pass` atau `Fail` setelah test case benar-benar dijalankan; pertahankan `Pending` sebelum ada hasil aktual.
- Simpan bukti hasil pengujian dan catatan aktual pada saat eksekusi.
- Jangan menyimpulkan status settlement atau mengganti data N/A menjadi nol.
