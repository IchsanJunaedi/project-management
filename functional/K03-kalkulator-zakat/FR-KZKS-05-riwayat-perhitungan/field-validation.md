# Validasi Field – FR-KZKS-05

## Data riwayat (hanya baca, dibuat sistem)
| Field | Tipe data | Format | Wajib | Aturan validasi | Pesan kesalahan |
|---|---|---|---|---|---|
| id_riwayat | UUID | UUID v4 | Wajib | Unik | "Riwayat tidak ditemukan." |
| id_pengguna | UUID | UUID v4 | Wajib | Sama dengan pengguna pada sesi | "Anda tidak memiliki akses ke data ini." |
| jenis_zakat | Enum | Penghasilan, Tabungan, Emas, Perak, Perdagangan, Investasi | Wajib | Sesuai lingkup BRS 4.1 | "Jenis zakat tidak dikenali." |
| tanggal_hitung | Datetime | Disimpan ISO 8601, tampil DD MMM YYYY | Wajib | Tidak melebihi waktu server | "Tanggal perhitungan tidak valid." |
| nilai_harta | Decimal(18,2) | Rupiah | Wajib | ≥ 0; disimpan terenkripsi (NFR-004) | "Nilai harta tidak valid." |
| nominal_zakat | Decimal(18,2) | Rupiah | Wajib | ≥ 0; 0 jika belum wajib | "Nominal zakat tidak valid." |

## Filter (usulan)
| Field | Tipe data | Format | Wajib | Aturan validasi | Pesan kesalahan |
|---|---|---|---|---|---|
| filter_jenis | Enum | Pilihan; bawaan "Semua jenis" | Opsional | Salah satu jenis_zakat atau Semua | "Pilih jenis zakat dari daftar." |
| tanggal_dari | Date | DD/MM/YYYY | Opsional | Tidak melebihi hari ini | "Tanggal awal tidak boleh di masa depan." |
| tanggal_sampai | Date | DD/MM/YYYY | Opsional | ≥ tanggal_dari | "Tanggal akhir harus sama atau setelah tanggal awal." |
