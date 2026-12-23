# Validasi Field – FR-ADBD-005 – Verifikasi Nomor Telepon untuk Donatur yang Masuk dengan Akun Google

Status: DRAF. Aturan berlaku **sama di browser dan di server**; server tetap memeriksa ulang. Angka **[USULAN]** menunggu persetujuan BMTZ.

## Nomor telepon

| Field | Tipe | Wajib | Aturan validasi | Pesan kesalahan |
|---|---|---|---|---|
| nomor_telepon | String | Ya | 8–15 angka, spasi dan tanda hubung diabaikan, awalan 0 diubah ke +62 [USULAN]; belum terverifikasi di akun lain | "Nomor tidak valid. Isi 8–15 angka, contoh 081234567890." |
| persetujuan_penyatuan | Boolean | Ya | Harus true; tidak tercentang awalnya | "Persetujuan wajib diberikan. Centang kotak untuk melanjutkan." |
| (kirim kode) | Integer | – | Maks. 5 permintaan per jam; jeda kirim ulang 60 detik [USULAN] | "Batas pengiriman kode tercapai. Coba lagi dalam 1 jam." |

## Kode OTP

| Field | Tipe | Wajib | Aturan validasi | Pesan kesalahan |
|---|---|---|---|---|
| kode_otp | String | Ya | Tepat 6 angka, berlaku 5 menit, sekali pakai [USULAN] | "Kode OTP salah atau kedaluwarsa. Periksa kembali atau minta kode baru." |
| (percobaan) | Integer | – | Maks. 3 salah berturut-turut, lalu dikunci 15 menit [USULAN] | "Terlalu banyak percobaan salah. Coba lagi dalam 15 menit." |

## Keputusan petugas (nomor dipakai akun lain)

| Field | Tipe | Wajib | Aturan validasi | Pesan kesalahan |
|---|---|---|---|---|
| keputusan | Enum | Ya | Setujui, Tolak, atau Minta bukti tambahan | "Pilih salah satu keputusan." |
| alasan | Teks | Ya | 1–500 karakter | "Alasan wajib diisi, maksimal 500 karakter." |

## Data dari sistem

| Field | Tipe | Wajib | Aturan validasi | Pesan kesalahan |
|---|---|---|---|---|
| id_google | String | Ya | Pengenal tetap akun Google (bukan email) | (galat sistem, dicatat di log) |
| referensi_donasi | UUID v7 | Ya | Dari K01; belum disatukan ke akun lain | "Donasi sudah disatukan ke akun lain." |
| dasar_kecocokan | Enum | Ya | telepon_terverifikasi | (galat sistem, dicatat di log) |
