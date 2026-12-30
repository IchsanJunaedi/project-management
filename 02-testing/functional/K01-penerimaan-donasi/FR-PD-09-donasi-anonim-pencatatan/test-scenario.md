# Test Scenario: FR-PD-09 — Donasi Anonim — Pencatatan

## 0. Informasi Dokumen

| Atribut | Keterangan |
|---|---|
| ID Test Scenario | TS-PD-09 |
| FR yang diuji | FR-PD-09 |
| Endpoint / Alur | Form Pencatatan Donasi Anonim & Anonymous Donation Service (`is_anonymous = true`, selaras kontrak `FR-PD-05`) |
| Proyek | BMT Connect — Baitulmal Tazkia (K1 - Penerimaan Donasi) |
| Dokumen requirement | `01-requirements/functional/K01-penerimaan-donasi/FR-PD-09-donasi-anonim-pencatatan/` (`bpmn.xml`, `field-validation.md`, `user-story.md`) |
| Fokus Pengujian | Cross-check payload anonim (UU PDP & `"Hamba Allah"`), validasi field & `HTTP 400`, idempotensi/integritas `reference_id` (UUID v7) |
| Prioritas Pengujian | Must Have / Privasi & UU PDP |
| Versi Dokumen | 1.0 |
| Tanggal | 23 Desember 2026 |
| Status Dokumen | Draft |
| Penyusun / Reviewer | [Nama Anggota] / [Nama Reviewer] |

## 1. Metodologi Testing

Pengujian memverifikasi pencatatan donasi anonim sesuai `bpmn.xml`, `field-validation.md`, dan `user-story.md` (`AC-PD-09.1` s.d. `AC-PD-09.3`), dengan pendekatan **RIGHT BICEP** dan verifikasi silang:
- **Right:** pencatatan donasi anonim valid (`is_anonymous = true`), label `"Hamba Allah"`, pembuatan `reference_id` (UUID v7), dan konfirmasi tersimpan.
- **Inverse / Error:** penolakan `HTTP 400` (`INVALID_ANONYMOUS_DONATION_INPUT`) pada nominal `<= 0`/non-numerik, kategori/program/kanal tidak sah, atau `is_anonymous` tidak valid tanpa menyimpan data.
- **Boundary:** batas `amount` (`> 0` / minimal kanal), `program_code` (maks. 32 karakter), serta `internal_notes`/kontak opsional.
- **Cross-check:** pencocokan data tersimpan di DB K1 dengan tampilan konfirmasi, aturan UU PDP pada keluaran ringkas/publik (`K4`, `K11`, `K12`), dan kontrak `FR-PD-05`.

Klasifikasi hasil saat eksekusi:
- **Pass** — hasil aktual sesuai *expected result*.
- **Fail** — hasil aktual menyimpang dari *expected result*.
- **Blocked** — pengujian terhambat dependensi/lingkungan.

## 2. Prasyarat & Data Uji

- Form/endpoint pencatatan donasi anonim dan `Anonymous Donation Service` aktif.
- Data uji mencakup kategori sah (`INFAK`, `ZAKAT`, `SEDEKAH`, `WAKAF`, `DSKL`), kanal sah (`WEB`, `TRANSFER_DIRECT`, `BOOTH`, `RECURRING`, `PAYMENT_LINK`), `program_code` aktif (maks. 32 karakter), serta `internal_notes`/kontak opsional (termasuk kasus identitas asli yang diisi secara internal).
- Klien/simulator pengujian mendukung pemeriksaan respons `HTTP 400` (`INVALID_ANONYMOUS_DONATION_INPUT`), inspeksi *payload* ke subsistem hilir (`FR-PD-05`), dan pencatatan `reference_id` (UUID v7).

## 3. Cross-Check Checklist (Payload, Retry/Backoff, Idempotensi)

1. **Cross-check payload:** cocokkan `reference_id` (UUID v7), `is_anonymous = true`, `display_donor_name = "Hamba Allah"`, `amount`, `category`, `program_code`, dan `channel` dengan DB K1; pastikan nama asli, email, dan nomor telepon tidak bocor pada tampilan publik/ringkasan atau konsumen non-`full` scope.
2. **Cross-check retry/backoff:** pada klien/form atau gateway, pastikan validasi `HTTP 400` (`INVALID_ANONYMOUS_DONATION_INPUT`) tidak memicu *retry* berulang, sedangkan gangguan sementara jaringan saat *submit* dapat di-*retry* dengan *backoff* terkendali.
3. **Cross-check idempotensi:** pastikan pengulangan pengiriman/retry yang aman tidak menimbulkan pencatatan ganda dengan `reference_id` berbeda maupun *double-count* pada rekap/pelaporan (`K11`).

## 4. Skenario Pengujian

| ID Test Case | Teknik / Tipe | Tujuan Pengujian | Langkah Pengujian | Expected Result | Referensi | Actual Result | Status | Catatan |
|---|---|---|---|---|---|---|---|---|
| TC-PD-09-01 | Right | Pencatatan donasi anonim berhasil | 1. Isi `amount` valid, pilih `category`, `program_code`, `channel`, dan aktifkan `is_anonymous = true`.<br>2. Kirim form/payload. | Tersimpan dengan `is_anonymous = true`, tampilan `"Hamba Allah"`, `reference_id` (UUID v7) terbentuk, konfirmasi sukses tampil. | AC-PD-09.1, §1, Task_PD09_02, Task_PD09_03 | | Belum diuji | |
| TC-PD-09-02 | Cross-check | Penyamaran PII pada tampilan & output non-`full` scope | 1. Catat donasi anonim dengan `internal_notes`/kontak internal terisi.<br>2. Periksa tampilan publik/ringkasan dan respons hilir (`K4`, `K11`, `K12` / `FR-PD-05`). | Nama asli, email, dan nomor telepon tidak terekspos; tampil `"Hamba Allah"` / nilai tersamar sesuai aturan UU PDP. | AC-PD-09.2, §2.1, Task_PD09_02 | | Belum diuji | |
| TC-PD-09-03 | Cross-check | Integritas jejak transaksi & `reference_id` di DB | 1. Bandingkan `reference_id` (UUID v7), `amount`, `category`, `program_code`, dan `channel` pada bukti konfirmasi dengan record DB K1. | Seluruh atribut transaksi konsisten dan dapat ditelusuri untuk rekonsiliasi, pelaporan (`K11`), dan *reversal*. | AC-PD-09.1, §2.2, Task_PD09_03 | | Belum diuji | |
| TC-PD-09-04 | Inverse | Tolak nominal tidak valid (`<= 0` / non-numerik) | 1. Aktifkan mode anonim dengan `amount = 0`, negatif, atau non-numerik.<br>2. Kirim permintaan. | Ditolak dengan `HTTP 400` (`INVALID_ANONYMOUS_DONATION_INPUT`) dan pesan nominal positif wajib `> 0`; tidak ada record tersimpan. | AC-PD-09.3, §1, §3, Task_PD09_01 | | Belum diuji | |
| TC-PD-09-05 | Inverse | Tolak `is_anonymous`, `category`, `program_code`, atau `channel` tidak valid | 1. Uji `is_anonymous` bukan boolean, `category`/`channel` di luar enum, atau `program_code` kosong/tidak valid. | Ditolak dengan `HTTP 400` beserta `details` field yang gagal validasi; transaksi tidak tersimpan. | AC-PD-09.3, §1, §3, Task_PD09_01 | | Belum diuji | |
| TC-PD-09-06 | Boundary | Batas `program_code` (32 kar), `amount` minimum, & `internal_notes` | 1. Uji `program_code` 32 vs 33 karakter.<br>2. Uji `amount` di batas minimum kanal dan `internal_notes`/kontak dengan format tidak valid. | 32 karakter dan batas minimum sah lolos; pelanggaran mengembalikan `HTTP 400`. | §1, §2.2, Task_PD09_01 | | Belum diuji | |
| TC-PD-09-07 | Error | Non-retry pada `HTTP 400` & backoff saat gangguan sementara | 1. Kirim payload anonim tidak valid (`400`) lalu simulasikan *timeout* jaringan saat *submit*.<br>2. Pantau log klien. | Tidak ada *retry* otomatis pada `400`; gangguan sementara dapat di-*retry* dengan *backoff* tanpa merusak konsistensi form. | §1, §3, MsgFlow_ReturnAnonError | | Belum diuji | |
| TC-PD-09-08 | Cross-check | Idempotensi pengiriman ulang / deduplikasi transaksi | 1. Ulangi pengiriman/retry dengan kunci idempotensi atau `reference_id` yang sama setelah *ack* tertunda.<br>2. Cek DB K1 dan rekap. | Tidak tercipta transaksi ganda yang menggandakan nominal/rekap; jejak audit/referensi tetap konsisten. | §2.2, §3, Task_PD09_03 | | Belum diuji | |

## 5. Hasil Ringkasan Pengujian

| Keterangan | Hasil |
|---|---|
| Total Skenario | 8 |
| Lulus (Pass) | - |
| Gagal (Fail) | - |
| Diblokir (Blocked) | - |
| Kesimpulan Umum | - |