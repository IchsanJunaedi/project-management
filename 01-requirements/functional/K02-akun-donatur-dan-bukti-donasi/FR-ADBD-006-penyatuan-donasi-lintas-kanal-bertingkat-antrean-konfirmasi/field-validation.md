# Validasi Field – FR-ADBD-006 – Penyatuan Donasi Lintas Kanal Bertingkat dan Antrean Konfirmasi

Status: DRAF. Aturan berlaku **sama di browser dan di server**; server tetap memeriksa ulang. Angka **[USULAN]** menunggu persetujuan BMTZ.

## Konfirmasi donatur

| Field | Tipe | Wajib | Aturan validasi | Pesan kesalahan |
|---|---|---|---|---|
| jawaban | Enum | Ya | "Ya, donasi saya" atau "Bukan" | "Pilih salah satu jawaban." |

## Keputusan petugas

| Field | Tipe | Wajib | Aturan validasi | Pesan kesalahan |
|---|---|---|---|---|
| keputusan | Enum | Ya | Satukan atau Tolak | "Pilih Satukan atau Tolak." |
| alasan | Teks | Ya | 1–500 karakter | "Alasan wajib diisi, maksimal 500 karakter." |

## Pembatalan

| Field | Tipe | Wajib | Aturan validasi | Pesan kesalahan |
|---|---|---|---|---|
| id_penyatuan | UUID | Ya | Penyatuan masih aktif | "Penyatuan sudah dibatalkan. Muat ulang halaman." |
| alasan_batal | Teks | Ya | 1–500 karakter | "Alasan wajib diisi, maksimal 500 karakter." |

## Data dari sistem

| Field | Tipe | Wajib | Aturan validasi | Pesan kesalahan |
|---|---|---|---|---|
| referensi_donasi | UUID v7 | Ya | Dari K01; belum disatukan ke akun lain | "Donasi sudah disatukan ke akun lain." |
| dasar_kecocokan | Enum | Ya | email_terverifikasi, telepon_terverifikasi, konfirmasi_donatur, konfirmasi_petugas | (galat sistem, dicatat di log) |
