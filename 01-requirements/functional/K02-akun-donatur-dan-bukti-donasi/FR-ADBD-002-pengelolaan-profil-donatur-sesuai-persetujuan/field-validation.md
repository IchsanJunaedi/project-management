# Validasi Field – FR-ADBD-002 – Pengelolaan Profil Donatur Sesuai Persetujuan

Status: DRAF. Aturan berlaku **sama di browser dan di server**; server tetap memeriksa ulang. Angka **[USULAN]** menunggu persetujuan BMTZ.

## Persetujuan

| Field | Tipe | Wajib | Aturan validasi | Pesan kesalahan |
|---|---|---|---|---|
| persetujuan_data | Boolean | Ya | Harus true; tidak tercentang awalnya | "Persetujuan wajib diberikan. Centang kotak untuk melanjutkan." |

## Profil

| Field | Tipe | Wajib | Aturan validasi | Pesan kesalahan |
|---|---|---|---|---|
| nama_lengkap | String | Ya | 1–100 karakter, spasi tepi dipangkas | "Nama wajib diisi, maksimal 100 karakter." |
| email | String | Tidak | Format nama@domain, maks. 254, unik, diverifikasi OTP bila diganti | "Email tidak valid atau sudah dipakai. Gunakan alamat lain." |
| nomor_telepon | String | Tidak | 8–15 digit, unik, diverifikasi OTP bila diganti | "Nomor tidak valid atau sudah dipakai. Isi 8–15 angka." |
| alamat | String | Tidak | Maks. 255 karakter | "Alamat terlalu panjang. Maksimal 255 karakter." |

## Verifikasi kontak

| Field | Tipe | Wajib | Aturan validasi | Pesan kesalahan |
|---|---|---|---|---|
| kode_otp | String | Ya, bila kontak diganti | 6 digit, berlaku 5 menit, maks. 5 percobaan [USULAN] | "Kode OTP salah atau kedaluwarsa. Periksa kembali atau minta kode baru." |
| (kirim ulang) | Integer | – | Maks. 3 kiriman per 15 menit [USULAN] | "Terlalu banyak permintaan. Coba lagi dalam 15 menit." |
