# Field Validation — FR-PD-08: Penerbitan Kontrak API (OpenAPI) dan Data Contoh (Mock Data) Hilir

## Informasi Endpoint
- **ID Kebutuhan:** FR-PD-08
- **Endpoint Spesifikasi:** `GET /api/v1/docs/openapi.yaml`
- **Endpoint Mock Data:** `GET /api/v1/mock/donations`
- **Lokasi Validasi:** Server-side (Contract Docs Controller & Mock Request Validator)
- **Referensi Kontrak:** OpenAPI Specification v1.1 (OAS 3.0.3)

---

## 1. Validasi Parameter Endpoint Mock (`GET /api/v1/mock/donations`)

| Nama Parameter | Wajib | Tipe Data | Aturan Validasi | HTTP Status | Pesan Error yang Dikembalikan |
| :--- | :---: | :--- | :--- | :---: | :--- |
| `scenario` | Tidak | Enum String | Nilai yang diizinkan: `standard`, `full_pdp`, `anonymous`, `reversed`, `empty_state` (nilai bawaan: `standard`). | `400` | `Nilai parameter 'scenario' tidak valid. Pilihan yang sah: standard, full_pdp, anonymous, reversed, empty_state.` |
| `count` | Tidak | Integer | Bilangan bulat antara `1` hingga `100` (nilai bawaan: `5`). | `400` | `Parameter 'count' harus berupa bilangan bulat antara 1 sampai 100.` |
| `scope` | Tidak | Enum String | Nilai yang diizinkan: `donations:read:full`, `donations:read:summary`, `donations:read:public` (nilai bawaan: `donations:read:summary`). | `400` | `Nilai parameter 'scope' tidak dikenali. Pilihan yang sah: donations:read:full, donations:read:summary, donations:read:public.` |

---

## 2. Aturan Konsistensi Output Spesifikasi & Mock Data

1. **Sinkronisasi Kontrak OpenAPI:** Skema field pada `GET /api/v1/docs/openapi.yaml` wajib memuat atribut inti transaksi (`reference_id` UUID v7, `status`, `amount`, `category`, `program_code`, `channel`, `is_anonymous`, `donor_name`, `is_reversed`, `reversal_reference_id`) sesuai kontrak `GET /api/v1/donations`.
2. **Aturan Skenario & UU PDP pada Mock Data:**
   - `anonymous`: `is_anonymous = true` dan `donor_name = "Hamba Allah"` tanpa atribut kontak pribadi (`email`/`phone`).
   - `reversed`: menyertakan entri dengan `is_reversed = true` dan `reversal_reference_id` bertipe UUID v7 yang tidak `null`.
   - `empty_state`: mengembalikan array `data` kosong (`[]`) dengan status `HTTP 200 OK`.
3. **Penanda Data Contoh:** Respons *mock* hanya digunakan untuk pengembangan dan pengujian integrasi (bukan data produksi/keuangan nyata).

---

## 3. Contoh Format Respons Error Validasi Mock (`HTTP 400`)

```json
{
  "timestamp": "2026-12-16T10:24:00+07:00",
  "status": 400,
  "error": "Bad Request",
  "code": "INVALID_MOCK_PARAMETER",
  "message": "Permintaan mock data ditolak karena parameter tidak valid.",
  "details": [
    {
      "field": "scenario",
      "rejected_value": "invalid_mode",
      "reason": "Nilai parameter 'scenario' tidak valid. Pilihan yang sah: standard, full_pdp, anonymous, reversed, empty_state."
    }
  ]
}
```
