# Validasi Field – FR-KZKS-06

## Input pengguna
| Field | Tipe data | Format | Wajib | Aturan validasi | Pesan kesalahan |
|---|---|---|---|---|---|
| jenis_harta | Enum | Penghasilan, Tabungan, Emas, Perak, Perdagangan, Investasi | Wajib | Harus dipilih dari daftar | "Pilih jenis harta." |
| nilai_harta | Decimal(18,2) | Rupiah, pemisah ribuan titik | Wajib | Angka > 0 | "Isi nilai harta dengan angka lebih dari 0." |
| tanggal_mulai_milik | Date | DD/MM/YYYY | Wajib untuk maal; disembunyikan untuk penghasilan | Tidak di masa depan | "Isi tanggal mulai memiliki harta, tidak boleh di masa depan." |
| tarif_digunakan | Decimal(5,2) | Persen | Wajib | 0–100 | "Isi tarif antara 0 dan 100 persen." |
| nominal_zakat | Decimal(18,2) | Rupiah | Wajib | ≥ 0 | "Isi nominal zakat, minimal 0." |

## Parameter (hanya baca, dari FR-KZKS-03)
| Field | Tipe data | Format | Wajib | Aturan validasi | Pesan kesalahan |
|---|---|---|---|---|---|
| harga_emas_per_gram | Decimal(18,2) | Rupiah | Wajib | > 0, memiliki tanggal berlaku | "Parameter belum tersedia. Pemeriksaan tidak dapat dilakukan." |
| nisab_gram_emas | Decimal(8,2) | Gram (85*) | Wajib | > 0 | sama seperti di atas |
| tarif_zakat | Decimal(5,2) | Persen (2,5*) | Wajib | > 0 | sama seperti di atas |
| lama_haul | Integer | Tahun hijriah (1*) | Wajib | ≥ 1 | sama seperti di atas |

\* Wajib diverifikasi ahli syariah (SRS 2.3).

## Output sistem
| Field | Tipe data | Format | Wajib | Aturan validasi | Pesan kesalahan |
|---|---|---|---|---|---|
| hasil_per_pemeriksaan | List | Nama, Lolos/Tidak/Tidak berlaku, alasan | Wajib | Empat baris | "Pemeriksaan gagal diproses. Coba lagi." |
| status_ketaatan | Enum | Sesuai, Perlu Ditinjau | Wajib | Ditentukan sistem | "Status tidak dapat ditentukan." |
