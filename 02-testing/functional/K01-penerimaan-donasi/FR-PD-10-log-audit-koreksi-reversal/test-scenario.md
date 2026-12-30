# Test Scenario: FR-PD-10 — Log Audit & Koreksi Reversal

## 0. Informasi Dokumen

| Atribut | Keterangan |
|---|---|
| ID Test Scenario | TS-PD-10 |
| FR yang diuji | FR-PD-10 |
| Endpoint / Alur | Koreksi Reversal (`original_reference_id`, BA, `is_reversed`) & Immutable Audit Log (Baca-saja / Ekspor CSV/PDF) |
| Proyek | BMT Connect — Baitulmal Tazkia (K1 - Penerimaan Donasi) |
| Dokumen requirement | `01-requirements/functional/K01-penerimaan-donasi/FR-PD-10-log-audit-koreksi-reversal/` (`bpmn.xml`, `field-validation.md`, `user-story.md`) |
| Fokus Pengujian | Cross-check dual-link reversal & immutability log audit, validasi otorisasi/konflik (`400`/`403`/`404`/`409`), idempotensi anti-double-reversal |
| Prioritas Pengujian | Must Have / Kepatuhan Finansial & Audit |
| Versi Dokumen | 1.0 |
| Tanggal | 23 Desember 2026 |
| Status Dokumen | Draft |
| Penyusun / Reviewer | [Nama Anggota] / [Nama Reviewer] |

## 1. Metodologi Testing

Pengujian memverifikasi alur koreksi reversal dan log audit baca-saja sesuai `bpmn.xml`, `field-validation.md`, dan `user-story.md` (`AC-PD-10.1` s.d. `AC-PD-10.3`), dengan pendekatan **RIGHT BICEP** dan verifikasi silang:
- **Right:** koreksi reversal valid (`HTTP 200`), pembaruan transaksi asal, penerbitan kontra-entri negatif, penulisan log permanen, serta pencarian/filter/ekspor CSV/PDF.
- **Inverse / Error:** penolakan `400` (format input/lampiran), `403` (otorisasi auditor), `404` (transaksi tidak ditemukan), dan `409` (`TRANSACTION_ALREADY_REVERSED` / bukan `CONFIRMED`), serta penolakan edit/hapus log audit.
- **Boundary:** panjang `reversal_reason` (15–255 karakter), `ba_document_number` (maks. 50 karakter), `attachment_file` (maks. 5 MB, `.pdf`/`.jpg`/`.png`), dan UUID v7.
- **Cross-check:** kecocokan dual-link (`original_reference_id` ↔ `reversal_reference_id` dengan nominal `-amount`), ketersediaan status `is_reversed: true` pada `GET /api/v1/donations`, dan integritas tabel log audit.

Klasifikasi hasil saat eksekusi:
- **Pass** — hasil aktual sesuai *expected result*.
- **Fail** — hasil aktual menyimpang dari *expected result*.
- **Blocked** — pengujian terhambat dependensi/lingkungan.

## 2. Prasyarat & Data Uji

- Sesi Auditor Keuangan / Staf Otorisator aktif serta akun non-auditor/tanpa hak akses untuk uji `HTTP 403`.
- Data transaksi uji mencakup: transaksi `CONFIRMED` (`is_reversed = false`), transaksi yang sudah direversal (`is_reversed = true` / `TRANSACTION_ALREADY_REVERSED`), transaksi non-`CONFIRMED`, dan `original_reference_id` yang tidak ada di DB.
- Berkas lampiran uji tersedia: valid (`.pdf`/`.jpg`/`.png` `<= 5 MB`) dan tidak valid (`> 5 MB` atau ekstensi lain), serta nomor BA sah (mis. `BA-REV-202612-001`).

## 3. Cross-Check Checklist (Payload, Retry/Backoff, Idempotensi)

1. **Cross-check payload & dual-link:** pastikan transaksi asal memiliki `is_reversed = true` dan `reversal_reference_id = [UUID v7 baru]`, transaksi baru memiliki nominal `-amount` dan jenis `REVERSAL`, log audit memuat timestamp, auditor, original ID, reversal ID, nominal terdampak, BA, dan alasan, serta `GET /api/v1/donations` mengekspos `is_reversed: true`.
2. **Cross-check retry/backoff:** pada klien/gateway, pastikan respons `400`/`403`/`404`/`409` tidak memicu *retry* otomatis yang berpotensi menggandakan reversal, sedangkan gangguan sementara jaringan saat baca/ekspor log dapat di-*retry* dengan *backoff*.
3. **Cross-check idempotensi:** pastikan pengajuan ulang reversal untuk `original_reference_id` yang sama setelah berhasil selalu ditolak (`HTTP 409 TRANSACTION_ALREADY_REVERSED`) tanpa menerbitkan kontra-entri kedua.

## 4. Skenario Pengujian

| ID Test Case | Teknik / Tipe | Tujuan Pengujian | Langkah Pengujian | Expected Result | Referensi | Actual Result | Status | Catatan |
|---|---|---|---|---|---|---|---|---|
| TC-PD-10-01 | Right | Proses reversal valid & pencatatan log permanen | 1. Masukkan `original_reference_id` (`CONFIRMED`, `is_reversed = false`), `reversal_reason` valid, `ba_document_number` sah, dan lampiran opsional.<br>2. Submit koreksi reversal. | `HTTP 200`; asal menjadi `is_reversed = true` + `reversal_reference_id` baru; transaksi baru nominal `-amount` (`REVERSAL`); entri log audit permanen tersimpan. | AC-PD-10.1, §2.1, §2.2, Task_PD10_03–05 | | Belum diuji | |
| TC-PD-10-02 | Cross-check | Sinkronisasi dual-link & hilir (`GET /api/v1/donations`) | 1. Bandingkan transaksi asal, kontra-entri reversal, dan entri log audit di DB.<br>2. Panggil `GET /api/v1/donations` untuk periode/ID terkait. | Relasi `original_reference_id` ↔ `reversal_reference_id` konsisten; endpoint hilir (`K2`, `K4`, `K11`) memuat `is_reversed: true`. | AC-PD-10.1, §2.2, §2.3 | | Belum diuji | |
| TC-PD-10-03 | Inverse | Tolak `404` (tidak ada) & `409` (sudah reversal / bukan `CONFIRMED`) | 1. Ajukan reversal untuk UUID v7 yang tidak ada.<br>2. Ajukan ulang untuk transaksi yang sudah `is_reversed = true` atau berstatus non-`CONFIRMED`. | Ditolak dengan `HTTP 404` (tidak ditemukan) atau `HTTP 409` (`TRANSACTION_ALREADY_REVERSED` / status tidak sah); tidak ada kontra-entri baru. | AC-PD-10.2, §1, §3, Task_PD10_01 | | Belum diuji | |
| TC-PD-10-04 | Inverse | Tolak otorisasi tidak sah (`HTTP 403`) | 1. Ajukan reversal atau akses operasi sensitif menggunakan sesi non-auditor / tanpa izin. | Ditolak dengan `HTTP 403`; status transaksi asal dan log audit tidak berubah. | §1, Task_PD10_02 | | Belum diuji | |
| TC-PD-10-05 | Boundary | Validasi `reversal_reason`, BA, lampiran, & UUID v7 | 1. Uji `reversal_reason` (14, 15, 255, 256 kar).<br>2. Uji `ba_document_number` (>50 kar/format salah).<br>3. Uji `attachment_file` (`>5 MB` / tipe salah) & UUID v7 salah. | 15–255 kar, BA sah, dan lampiran `<= 5 MB` (`.pdf`/`.jpg`/`.png`) lolos; pelanggaran mengembalikan `HTTP 400`. | AC-PD-10.2, §1, Task_PD10_02 | | Belum diuji | |
| TC-PD-10-06 | Cross-check | Immutabilitas log audit (tolak edit & hapus) | 1. Coba ubah atau hapus record log audit melalui UI, API, maupun query mutasi.<br>2. Cek kembali isi tabel log audit. | Tidak ada opsi edit/hapus di UI; mutasi ditolak; seluruh entri log audit tetap utuh. | AC-PD-10.3, §2.1, §2.4, Task_PD10_05 | | Belum diuji | |
| TC-PD-10-07 | Right | Pencarian, filter, & ekspor CSV/PDF baca-saja | 1. Filter log audit berdasarkan Reference ID, pengguna, dokumen, dan tanggal.<br>2. Ekspor ke CSV dan PDF. | Hasil sesuai filter; file CSV/PDF memuat metadata & dual-link secara baca-saja tanpa mengubah data log. | AC-PD-10.3, §2.4, Task_PD10_06–07 | | Belum diuji | |
| TC-PD-10-08 | Error | Non-retry pada `400`/`403`/`404`/`409` & backoff saat baca/ekspor | 1. Simulasikan penolakan `409` saat submit dan gangguan sementara saat baca/ekspor log.<br>2. Periksa log klien. | Tidak ada *retry* otomatis pada `400`/`403`/`404`/`409` (mencegah duplikasi reversal); baca/ekspor dapat di-*retry* dengan *backoff*. | §1, §3, MsgFlow_ReversalError | | Belum diuji | |
| TC-PD-10-09 | Cross-check | Idempotensi pengajuan ulang reversal bersamaan/beruntun | 1. Kirim dua permintaan reversal beruntun/paralel untuk `original_reference_id` yang sama. | Satu permintaan berhasil (`HTTP 200`), permintaan berikutnya ditolak (`HTTP 409`); hanya satu kontra-entri dan satu catatan reversal tercipta. | AC-PD-10.2, §2.2, §3 | | Belum diuji | |

## 5. Hasil Ringkasan Pengujian

| Keterangan | Hasil |
|---|---|
| Total Skenario | 9 |
| Lulus (Pass) | - |
| Gagal (Fail) | - |
| Diblokir (Blocked) | - |
| Kesimpulan Umum | - |