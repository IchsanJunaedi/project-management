# Field Validation — FR-PD-09: Donasi Anonim — Pencatatan

## Informasi Fitur & Endpoint
- **ID Kebutuhan:** FR-PD-09
- **Nama Fitur:** Donasi Anonim — Pencatatan
- **Lokasi Validasi:** Client-side (Form Input Anonimitas) & Server-side (Anonymous Donation Service & Validator)
- **Referensi Kebijakan:** Aturan Privasi Donatur / UU PDP & Kontrak Data K1 (`FR-PD-05`)

---

## 1. Validasi Field Pencatatan Donasi Anonim

| Nama Field | Wajib | Tipe Data | Aturan Validasi | HTTP / Error Code | Pesan Kesalahan |
| :--- | :---: | :--- | :--- | :---: | :--- |
| `is_anonymous` | Ya | Boolean | Harus bernilai `true` atau `false`; pada alur FR-PD-09 ditetapkan `true` saat mode anonim dipilih. | `400` | `Status opsi donasi anonim (is_anonymous) harus berupa nilai boolean yang valid.` |
| `display_donor_name` | Otomatis saat `is_anonymous = true` | String | Jika `is_anonymous = true`, nilai tampilan publik/ringkas wajib `"Hamba Allah"` (tidak boleh menampilkan nama pribadi). | `400` | `Nama tampilan donasi anonim wajib menggunakan label "Hamba Allah".` |
| `amount` | Ya | Number / Integer | Bilangan bulat positif `> 0` (misal minimal `Rp10.000` sesuai aturan kanal/program). | `400` | `Nominal donasi wajib berupa angka positif lebih besar dari 0.` |
| `category` | Ya | Enum String | Wajib dipilih (`INFAK`, `ZAKAT`, `SEDEKAH`, `WAKAF`, `DSKL` sesuai program aktif). | `400` | `Kategori dana donasi wajib dipilih.` |
| `program_code` | Ya | String | Kode program aktif (maksimal 32 karakter alfanumerik/tanda hubung). | `400` | `Kode program donasi wajib diisi dan sesuai format yang berlaku.` |
| `channel` | Ya | Enum String | Nilai yang diizinkan: `WEB`, `TRANSFER_DIRECT`, `BOOTH`, `RECURRING`, `PAYMENT_LINK`. | `400` | `Kanal transaksi donasi wajib dipilih dari daftar kanal yang tersedia.` |
| `internal_notes` / kontak internal | Tidak (Opsional internal) | String | Catatan internal atau kontak opsional tidak diekspos ke publik (`K12`) atau konsumen non-`full` scope; jika diisi, wajib memenuhi format yang valid. | `400` | `Format catatan internal atau kontak tidak valid.` |

---

## 2. Aturan Bisnis & Privasi (UU PDP)

1. **Prioritas Anonimitas:** Jika `is_anonymous = true`, atribut tampilan publik dan ringkasan hilir (`K4`, `K11`, `K12`) wajib menggunakan `"Hamba Allah"` dan menyembunyikan informasi identitas/kontak pribadi.
2. **Integritas Jejak Transaksi:** Setiap pencatatan donasi anonim yang lolos validasi tetap memperoleh `reference_id` (UUID v7) unik dan tercatat di basis data K1 agar rekonsiliasi dana, pelaporan (`K11`), dan *reversal* tetap dapat dilakukan.

---

## 3. Contoh Format Respons Error Validasi (`HTTP 400`)

```json
{
  "timestamp": "2026-12-16T10:54:00+07:00",
  "status": 400,
  "error": "Bad Request",
  "code": "INVALID_ANONYMOUS_DONATION_INPUT",
  "message": "Pencatatan donasi anonim gagal divalidasi.",
  "details": [
    {
      "field": "amount",
      "rejected_value": 0,
      "reason": "Nominal donasi wajib berupa angka positif lebih besar dari 0."
    }
  ]
}
```
