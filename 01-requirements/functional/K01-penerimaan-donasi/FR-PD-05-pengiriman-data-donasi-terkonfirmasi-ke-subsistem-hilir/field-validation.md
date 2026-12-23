# Field Validation — FR-PD-05: Pengiriman Data Donasi Terkonfirmasi ke Subsistem Hilir

## Informasi Endpoint
- **ID Kebutuhan:** FR-PD-05
- **Endpoint:** `GET /api/v1/donations`
- **Content-Type:** `application/json`
- **Lokasi Validasi:** Server-side (API Gateway / Security Middleware & Controller Request Validator)
- **Referensi Kontrak:** OpenAPI Specification v1.1 (Bagian 3.1 SRS — External Interfaces)

---

## 1. Validasi Header HTTP

| Nama Header | Wajib | Tipe / Format | Aturan Validasi | HTTP Status | Pesan Error Standar |
| :--- | :---: | :--- | :--- | :---: | :--- |
| `Authorization` | Ya | `Bearer <JWT_TOKEN>` | Token wajib ada, tanda tangan valid, belum kedaluwarsa, dan memiliki *scope* `donations:read` atau `donations:read:anonymized`. | `401` / `403` | `Token autentikasi tidak ditemukan, kedaluwarsa, atau subsistem tidak memiliki izin akses endpoint ini.` |
| `X-Request-ID` | Tidak | String (UUID v4/v7) | Jika disertakan, panjang maksimal 64 karakter alfanumerik/tanda hubung untuk pelacakan *observability*. | `400` | `Format header X-Request-ID tidak valid. Gunakan string UUID maksimal 64 karakter.` |

---

## 2. Validasi Query Parameter (`GET /api/v1/donations`)

| Nama Parameter | Wajib | Tipe Data | Aturan Validasi | HTTP Status | Pesan Error yang Dikembalikan |
| :--- | :---: | :--- | :--- | :---: | :--- |
| `from` | Ya *(kecuali jika `reference_id` diisi)* | String (`ISO-8601 DateTime`, misal `2026-12-01T00:00:00+07:00`) | Wajib berformat ISO-8601 valid dengan zona waktu; nilai `from` tidak boleh lebih besar dari `to`; rentang maksimal antara `from` dan `to` adalah **31 hari**. | `400` | `Parameter 'from' wajib berformat ISO-8601 valid (contoh: 2026-12-01T00:00:00+07:00) dan tidak boleh melebihi parameter 'to' (maksimal rentang 31 hari).` |
| `to` | Ya *(kecuali jika `reference_id` diisi)* | String (`ISO-8601 DateTime`) | Wajib berformat ISO-8601 valid; nilai `to` harus >= `from`. | `400` | `Parameter 'to' wajib berformat ISO-8601 valid dan harus lebih besar atau sama dengan parameter 'from'.` |
| `reference_id` | Tidak | String (`UUID v7`) | Jika diisi, wajib memenuhi pola UUID standar 36 karakter (`^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$`). | `400` | `Parameter 'reference_id' harus berupa UUID v7 yang valid (36 karakter).` |
| `program_code` | Tidak | String (Kode Program) | Maksimal 32 karakter huruf kapital, angka, atau tanda hubung (`^[A-Z0-9-]{1,32}$`). | `400` | `Parameter 'program_code' hanya boleh berisi huruf kapital, angka, dan tanda hubung (maksimal 32 karakter).` |
| `channel` | Tidak | Enum String | Nilai yang diizinkan hanya: `WEB`, `TRANSFER_DIRECT`, `BOOTH`, `RECURRING`, `PAYMENT_LINK`. | `400` | `Nilai parameter 'channel' tidak dikenali. Pilihan yang sah: WEB, TRANSFER_DIRECT, BOOTH, RECURRING, PAYMENT_LINK.` |
| `page` | Tidak | Integer | Bilangan bulat >= 1 (nilai bawaan: `1`). | `400` | `Parameter 'page' harus berupa bilangan bulat positif minimal 1.` |
| `limit` | Tidak | Integer | Bilangan bulat antara `1` hingga `100` (nilai bawaan: `50`). | `400` | `Parameter 'limit' harus berupa bilangan bulat antara 1 sampai 100.` |

---

## 3. Aturan Penyaringan Atribut Output (Aturan Bisnis & UU PDP)

Validasi berikut dijalankan di lapisan *Service* (`Task_PD05_04_ApplyScopeFilter`) sebelum payload dikirim ke subsistem hilir:

1. **Filter Status Transaksi:** Hanya transaksi dengan status `CONFIRMED` (termasuk status turunan `REVERSED` yang merujuk pada transaksi terkonfirmasi) yang dikirimkan. Transaksi berstatus `PENDING` atau `FAILED` tidak pernah diekspos ke hilir.
2. **Pembatasan Data Kontak (UU PDP):**
   - Jika token pemanggil memiliki *scope* `donations:read:full` (khusus **K2 — Akun Donatur & Bukti Donasi**): atribut `donor_name`, `donor_email`, dan `donor_phone` disertakan apa adanya sesuai input pencatatan.
   - Jika token pemanggil memiliki *scope* `donations:read:summary` (**K4, K11**) atau `donations:read:public` (**K12**): atribut `donor_email` dan `donor_phone` dihilangkan (`omitted`), dan `donor_name` diganti `"Hamba Allah"` jika `is_anonymous = true` atau tidak disertakan sama sekali untuk K12.
3. **Konsistensi Catatan Pembalik (*Reversal*):** Jika suatu transaksi memiliki catatan pembalik, field `is_reversed = true` dan `reversal_reference_id` wajib muncul dan tidak boleh bernilai `null`.

---

## 4. Contoh Format Respons Error Standar (`HTTP 400`)

```json
{
  "timestamp": "2026-12-16T09:54:00+07:00",
  "status": 400,
  "error": "Bad Request",
  "code": "INVALID_QUERY_PARAMETER",
  "message": "Permintaan tidak dapat diproses karena parameter query tidak valid.",
  "details": [
    {
      "field": "limit",
      "rejected_value": 500,
      "reason": "Parameter 'limit' harus berupa bilangan bulat antara 1 sampai 100."
    }
  ]
}
```
