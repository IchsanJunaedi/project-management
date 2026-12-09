# Validasi Field – FR-KZKS-07

| Field | Tipe data | Format | Wajib | Aturan validasi | Pesan kesalahan |
|---|---|---|---|---|---|
| id_perhitungan | UUID | UUID v4 | Opsional | Jika diisi, milik pengguna aktif | "Perhitungan tidak ditemukan." |
| cek_hitung | Boolean | Checkbox | Opsional | true/false | "Status gagal disimpan. Coba lagi." |
| cek_bayar | Boolean | Checkbox | Opsional | true/false; tidak memicu transaksi | "Status gagal disimpan. Coba lagi." |
| cek_salur_resmi | Boolean | Checkbox | Opsional | true/false | "Status gagal disimpan. Coba lagi." |
| progres | Integer | "n dari 3" | Wajib (sistem) | 0–3, sama dengan jumlah centang | "Progres tidak dapat dimuat." |
| diperbarui_pada | Datetime | ISO 8601 | Wajib (sistem, jika disimpan) | Waktu server | "Status gagal disimpan. Coba lagi." |

Ketiga centang bersifat opsional saat disimpan; checklist dianggap **lengkap** hanya jika semuanya true.
