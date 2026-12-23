# Validasi Field – FR-ADBD-009 – Penghapusan Akun dengan Retensi Jejak Audit

Status: DRAF. Aturan berlaku **sama di browser dan di server**; server tetap memeriksa ulang. Angka **[USULAN]** menunggu persetujuan BMTZ.

## Permintaan hapus

| Field | Tipe | Wajib | Aturan validasi | Pesan kesalahan |
|---|---|---|---|---|
| paham_dampak | Boolean | Ya | Harus true | "Centang pernyataan bahwa Anda memahami dampak penghapusan." |

## Konfirmasi ulang

| Field | Tipe | Wajib | Aturan validasi | Pesan kesalahan |
|---|---|---|---|---|
| kode_otp | String | Ya, akun telepon | 6 digit, berlaku 5 menit [USULAN] | "Konfirmasi gagal. Akun tidak dihapus. Minta kode baru." |
| id_token_google | String | Ya, akun Google | Token sah dan milik akun yang sedang login | "Konfirmasi gagal. Akun tidak dihapus. Pakai akun Google yang sama." |
