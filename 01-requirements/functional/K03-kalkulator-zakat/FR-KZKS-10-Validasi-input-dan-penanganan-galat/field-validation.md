# FR-KZKS-10 — Validasi Field

Daftar field dan batas nilai adalah **asumsi desain**; samakan dengan FR-KZKS-01 dan 02.

## Zakat Penghasilan
| Field | Nama teknis | Tipe data | Wajib | Aturan |
|---|---|---|---|---|
| Penghasilan per bulan (Rp) | `penghasilan` | integer | Ya | 0 – 999.999.999.999 |
| Pengeluaran pokok per bulan (Rp) | `pengeluaran_pokok` | integer | Ya | 0 – 999.999.999.999; boleh 0 |

## Zakat Maal
| Field | Nama teknis | Tipe data | Wajib | Aturan |
|---|---|---|---|---|
| Tabungan/uang (Rp) | `tabungan` | integer | Tidak | 0 – 999.999.999.999 |
| Emas (gram) | `emas_gram` | decimal | Tidak | 0 – 1.000.000; maks. 2 desimal |
| Perak (gram) | `perak_gram` | decimal | Tidak | 0 – 1.000.000; maks. 2 desimal |
| Investasi (Rp) | `investasi` | integer | Tidak | 0 – 999.999.999.999 |
| Harta perdagangan (Rp) | `perdagangan` | integer | Tidak | 0 – 999.999.999.999 |
| Tanggal awal kepemilikan | `tanggal_awal_milik` | date | Ya | Tanggal valid, tidak melebihi hari ini |

Aturan gabungan: minimal satu jenis harta bernilai lebih dari 0 (E10-07).

## Aturan Umum
- Angka rupiah diberi pemisah ribuan titik (`10.000.000`); desimal gram memakai koma (`12,5`).
- Saat dikirim ke server, pemisah ribuan dibuang.
- Field opsional yang kosong dihitung 0.
- Validasi dilakukan saat fokus berpindah, saat Hitung, dan diulang di server.

## Pesan Kesalahan
| Kode | Kondisi | Pesan |
|---|---|---|
| E10-01 | Field wajib kosong | {Nama field} wajib diisi. |
| E10-02 | Bukan angka | {Nama field} hanya boleh berisi angka. |
| E10-03 | Negatif | {Nama field} tidak boleh bernilai negatif. |
| E10-04 | Melebihi batas | {Nama field} melebihi batas maksimum. |
| E10-05 | Desimal tidak sesuai | {Nama field}: maksimal {n} angka di belakang koma. |
| E10-06 | Tanggal tidak valid / di masa depan | Masukkan tanggal yang valid dan tidak melebihi hari ini. |
| E10-07 | Semua harta kosong atau 0 | Isi minimal satu jenis harta. |
| E10-08 | Parameter belum tersedia | Perhitungan belum dapat dilakukan karena parameter zakat belum tersedia. Hubungi admin. |
| E10-09 | Koneksi putus / waktu habis | Koneksi bermasalah. Isian Anda aman, silakan coba lagi. |
| E10-10 | Galat internal | Terjadi kesalahan pada sistem. Kode referensi: {kode}. |

Untuk rupiah, `{n}` = 0; untuk gram, `{n}` = 2.

## Peringatan (tidak menghalangi)
| Kode | Kondisi | Pesan |
|---|---|---|
| W10-01 | Pengeluaran pokok > penghasilan | Pengeluaran pokok lebih besar dari penghasilan. Periksa kembali isian Anda. |

## Ringkasan Galat
Jika ada galat, di atas form tampil: "Ada {jumlah} isian yang perlu diperbaiki", diikuti tautan ke tiap field.

## Contoh Input
| Field | Valid | Tidak valid |
|---|---|---|
| Penghasilan | `10.000.000`, `0` | kosong (E10-01), `-5000` (E10-03), `sepuluh` (E10-02) |
| Emas (gram) | `12,5` | `12,555` (E10-05) |
| Tanggal awal milik | `01/01/2026` | tanggal besok (E10-06) |

## Data Log Galat Teknis (diisi sistem)
`kode_referensi`, `waktu`, `halaman`, `jenis_galat`. Nilai keuangan pengguna **tidak** dicatat (NFR-004).
