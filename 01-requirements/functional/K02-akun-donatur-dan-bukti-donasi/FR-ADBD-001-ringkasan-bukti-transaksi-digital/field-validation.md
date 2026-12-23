# Validasi Field – FR-ADBD-001 – Ringkasan dan Bukti Transaksi Digital

Status: DRAF. Aturan berlaku **sama di browser dan di server**; server tetap memeriksa ulang. Angka **[USULAN]** menunggu persetujuan BMTZ.

## Filter daftar bukti

| Field | Tipe | Wajib | Aturan validasi | Pesan kesalahan |
|---|---|---|---|---|
| tanggal_dari | Tanggal (YYYY-MM-DD) | Tidak | Tanggal valid, tidak melewati hari ini | "Tanggal awal tidak valid. Pilih dari kalender." |
| tanggal_sampai | Tanggal | Tidak | Valid, sama atau setelah tanggal_dari, rentang maks. 366 hari [USULAN] | "Tanggal akhir harus sama atau setelah tanggal awal, maksimal 1 tahun." |
| status | Enum | Tidak | semua, menunggu_pembayaran, terkonfirmasi | "Pilih status dari daftar." |
| peruntukan | Enum | Tidak | semua, zakat, infak, sedekah, program | "Pilih peruntukan dari daftar." |

## Akses bukti

| Field | Tipe | Wajib | Aturan validasi | Pesan kesalahan |
|---|---|---|---|---|
| kode_referensi | UUID v7 | Ya | Format UUID v7; bukti milik akun yang login | "Bukti tidak ditemukan atau bukan milik akun Anda." |
| token_tautan | String | Ya, bila tanpa login | 43 karakter A–Z a–z 0–9 - _, bertanda tangan, berlaku 30 hari [USULAN] | "Tautan tidak valid atau sudah kedaluwarsa. Hubungi Baitulmal Tazkia untuk tautan baru." |

## Data dari sistem (bukti)

| Field | Tipe | Wajib | Aturan validasi | Pesan kesalahan |
|---|---|---|---|---|
| status_donasi | Enum | Ya | Harus terkonfirmasi | "Bukti terbit setelah pembayaran terkonfirmasi." |
| nominal | Integer | Ya | Rupiah bulat, lebih dari 0 | (galat sistem, dicatat di log) |
| peruntukan | Enum | Ya | Zakat (wajib jenis harta), Infak, Sedekah, Program Tertentu | (galat sistem, dicatat di log) |
| nama_tampil | String | Ya | 1–100 karakter; "Hamba Allah" bila anonim | (galat sistem, dicatat di log) |
| nomor_bukti | String | Ya | Unik, berurutan, tidak berubah setelah terbit; format `BKT-tahun-6 digit` [USULAN] | (galat sistem, dicatat di log) |
