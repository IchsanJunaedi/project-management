# Test Scenario: FR-PD-08 — Penerbitan Kontrak API (OpenAPI) dan Data Contoh (Mock Data) Hilir

## 0. Informasi Dokumen

| Atribut | Keterangan |
|---|---|
| ID Test Scenario | TS-PD-08 |
| FR yang diuji | FR-PD-08 |
| Endpoint / Kontrak | `GET /api/v1/docs/openapi.yaml` & `GET /api/v1/mock/donations` (OpenAPI v1.1 / OAS 3.0.3) |
| Proyek | BMT Connect — Baitulmal Tazkia (K1 - Penerimaan Donasi) |
| Dokumen requirement | `01-requirements/functional/K01-penerimaan-donasi/FR-PD-08-penerbitan-kontrak-API-(OpenAPI)-dan-data-contoh-(Mock Data)-hilir/` (`bpmn.xml`, `field-validation.md`, `user-story.md`) |
| Fokus Pengujian | Cross-check skema OpenAPI vs mock payload (UU PDP & reversal), validasi parameter mock, konsistensi respons error & scope |
| Prioritas Pengujian | Should Have / Tinggi |
| Versi Dokumen | 1.0 |
| Tanggal | 23 Desember 2026 |
| Status Dokumen | Draft |
| Penyusun / Reviewer | [Nama Anggota] / [Nama Reviewer] |

## 1. Metodologi Testing

Pengujian memverifikasi penerbitan spesifikasi OpenAPI dan layanan *mock data* hilir sesuai `bpmn.xml`, `field-validation.md`, dan `user-story.md` (`AC-PD-08.1` s.d. `AC-PD-08.3`), dengan pendekatan **RIGHT BICEP** dan verifikasi silang:
- **Right:** pengambilan spesifikasi YAML (`HTTP 200`) serta pengambilan *mock data* sesuai `scenario`, `count`, dan `scope`.
- **Inverse / Error:** penolakan `400` (`INVALID_MOCK_PARAMETER`) atau `403` pada parameter/scope tidak valid tanpa merusak kontrak.
- **Boundary:** batas `count` (`1` s.d. `100`), nilai *default* (`scenario=standard`, `count=5`, `scope=donations:read:summary`), dan `empty_state` (`[]`).
- **Cross-check:** pencocokan atribut skema OpenAPI v1.1 terhadap *payload* mock `GET /api/v1/mock/donations`, aturan UU PDP/anonimitas, dan konsistensi `reversal_reference_id`.

Klasifikasi hasil saat eksekusi:
- **Pass** — hasil aktual sesuai *expected result*.
- **Fail** — hasil aktual menyimpang dari *expected result*.
- **Blocked** — pengujian terhambat dependensi/lingkungan.

## 2. Prasyarat & Data Uji

- Endpoint `GET /api/v1/docs/openapi.yaml` dan `GET /api/v1/mock/donations` aktif dan dapat diakses oleh konsumen/penguji hilir (`K2`, `K4`, `K11`, `K12`).
- Validator/parser OpenAPI (OAS 3.0.3) tersedia untuk memeriksa sintaks YAML, *path* `GET /api/v1/donations`, skema respons, dan definisi error.
- Kumpulan parameter uji mencakup `scenario` (`standard`, `full_pdp`, `anonymous`, `reversed`, `empty_state`, serta nilai tidak valid), `count` (`1`, `5`, `100`, `0`, `101`, non-integer), dan `scope` (`donations:read:full`, `donations:read:summary`, `donations:read:public`, serta nilai tidak valid).

## 3. Cross-Check Checklist (Payload, Retry/Backoff, Idempotensi)

1. **Cross-check payload & skema:** cocokkan field inti pada `GET /api/v1/docs/openapi.yaml` (`reference_id` UUID v7, `status`, `amount`, `category`, `program_code`, `channel`, `is_anonymous`, `donor_name`, `is_reversed`, `reversal_reference_id`) dengan *payload* hasil `GET /api/v1/mock/donations`, serta pastikan ada penanda data contoh (bukan data produksi).
2. **Cross-check retry/backoff (konsumen/validator):** pada klien/pipeline *contract test*, pastikan kegagalan `400`/`403` (`INVALID_MOCK_PARAMETER` atau izin) tidak memicu *retry* berulang, sedangkan gangguan sementara jaringan/gateway saat *fetch* spesifikasi atau *mock* dapat dijadwalkan ulang dengan *backoff*.
3. **Cross-check idempotensi:** pastikan pemanggilan berulang `GET /api/v1/docs/openapi.yaml` maupun `GET /api/v1/mock/donations` dengan kombinasi `scenario`, `count`, dan `scope` yang sama menghasilkan struktur/skema yang deterministik dan tidak menimbulkan efek samping pada data transaksi K1.

## 4. Skenario Pengujian

| ID Test Case | Teknik / Tipe | Tujuan Pengujian | Langkah Pengujian | Expected Result | Referensi | Actual Result | Status | Catatan |
|---|---|---|---|---|---|---|---|---|
| TC-PD-08-01 | Right | Ambil spesifikasi kontrak OpenAPI v1.1 | 1. Kirim `GET /api/v1/docs/openapi.yaml`.<br>2. Validasi format OAS 3.0.3 dan daftar endpoint. | `HTTP 200 OK`; YAML valid OAS 3.0.3 memuat `GET /api/v1/donations`, parameter query, skema respons, dan error standar. | AC-PD-08.1, §2.1, Task_PD08_01 | | Belum diuji | |
| TC-PD-08-02 | Right | Mock data *default* & skenario `standard` / `full_pdp` | 1. Panggil `GET /api/v1/mock/donations` tanpa parameter lalu dengan `scenario=standard` dan `full_pdp`. | `HTTP 200 OK`; *default* mengembalikan 5 item (`donations:read:summary`); *payload* memuat penanda data contoh dan field inti. | AC-PD-08.2, §1, §2.3, Task_PD08_03 | | Belum diuji | |
| TC-PD-08-03 | Cross-check | Skenario `anonymous` & kepatuhan UU PDP | 1. Panggil `GET /api/v1/mock/donations?scenario=anonymous&scope=donations:read:public`.<br>2. Periksa atribut JSON. | `is_anonymous = true`, `donor_name = "Hamba Allah"`, tidak ada atribut kontak pribadi (`email`/`phone`), selaras dengan OpenAPI. | AC-PD-08.2, §2.1, §2.2, Task_PD08_03 | | Belum diuji | |
| TC-PD-08-04 | Cross-check | Skenario `reversed` & konsistensi UUID v7 | 1. Panggil `GET /api/v1/mock/donations?scenario=reversed`.<br>2. Bandingkan field reversal dengan skema kontrak. | Memuat entri dengan `is_reversed = true` dan `reversal_reference_id` UUID v7 non-null sesuai aturan konsistensi. | AC-PD-08.2, §2.1, §2.2 | | Belum diuji | |
| TC-PD-08-05 | Boundary | Skenario `empty_state` & batas `count` (`1`, `100`) | 1. Uji `scenario=empty_state`.<br>2. Uji `count=1` dan `count=100`. | `empty_state` mengembalikan `HTTP 200 OK` dengan array `data: []`; `count=1` dan `count=100` diterima sesuai batas. | AC-PD-08.2, §1, §2.2 | | Belum diuji | |
| TC-PD-08-06 | Inverse | Tolak `scenario`, `count`, atau `scope` tidak valid | 1. Uji `scenario=invalid_mode`, `count=0`, `count=101`, dan `scope=invalid_scope`. | Ditolak dengan `HTTP 400` (`INVALID_MOCK_PARAMETER`) atau `403` (sesuai gateway/scope) beserta `details` field dan nilai yang ditolak. | AC-PD-08.3, §1, §3, Task_PD08_02 | | Belum diuji | |
| TC-PD-08-07 | Cross-check | Sinkronisasi skema OpenAPI vs respons mock | 1. Validasi JSON respons `GET /api/v1/mock/donations` terhadap skema yang didefinisikan di `GET /api/v1/docs/openapi.yaml`. | Seluruh tipe data, enum, dan field wajib cocok tanpa *drift* skema antara dokumen kontrak dan *mock*. | AC-PD-08.1, AC-PD-08.2, §2.1 | | Belum diuji | |
| TC-PD-08-08 | Error | Penanganan *retry/backoff* klien & non-retry pada `400`/`403` | 1. Simulasikan `400`/`403` pada *mock* dan gangguan sementara saat *fetch* spesifikasi.<br>2. Cek log klien. | Tidak ada *retry* otomatis pada `400`/`403`; gangguan sementara saat *fetch* dapat di-*retry* dengan *backoff* tanpa efek samping. | §1, §3, MsgFlow_ResponseMockError | | Belum diuji | |
| TC-PD-08-09 | Cross-check | Idempotensi pemanggilan ulang spesifikasi & mock | 1. Panggil `GET /api/v1/docs/openapi.yaml` dan `GET /api/v1/mock/donations?scenario=standard&count=5` dua kali. | Spesifikasi identik; struktur & aturan skenario *mock* konsisten; tidak ada perubahan pada data transaksi K1. | §2, §3, Task_PD08_04 | | Belum diuji | |

## 5. Hasil Ringkasan Pengujian

| Keterangan | Hasil |
|---|---|
| Total Skenario | 9 |
| Lulus (Pass) | - |
| Gagal (Fail) | - |
| Diblokir (Blocked) | - |
| Kesimpulan Umum | - |