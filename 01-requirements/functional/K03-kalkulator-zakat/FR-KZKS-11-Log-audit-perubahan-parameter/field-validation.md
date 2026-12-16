# FR-KZKS-11 — Validasi Field

Aturan di bawah adalah **asumsi desain**.

## Field Input (Filter)
| Field | Nama teknis | Tipe data | Wajib | Aturan |
|---|---|---|---|---|
| Dari tanggal | `tgl_dari` | date | Tidak | Tidak melebihi hari ini |
| Sampai tanggal | `tgl_sampai` | date | Tidak | Tidak melebihi hari ini; ≥ Dari tanggal |
| Parameter | `parameter` | enum | Tidak | Semua (default), Harga emas, Nisab, Tarif, Haul |
| Diubah oleh | `pengguna` | enum | Tidak | Semua (default) atau daftar Admin |

## Field Data Log (diisi sistem, hanya baca)
| Field | Nama teknis | Tipe data | Wajib | Aturan |
|---|---|---|---|---|
| ID log | `id_log` | string | Ya | Unik |
| Waktu perubahan | `waktu` | datetime | Ya | Waktu server, ditampilkan WIB |
| Diubah oleh | `id_pengguna` | string | Ya | ID akun Admin |
| Parameter | `parameter` | enum | Ya | Sesuai daftar parameter |
| Aksi | `aksi` | enum | Ya | Tambah, Ubah |
| Nilai lama | `nilai_lama` | decimal | Tidak | Kosong jika aksi Tambah |
| Nilai baru | `nilai_baru` | decimal | Ya | Berbeda dari nilai lama |
| Satuan | `satuan` | enum | Ya | Rp/gram, gram, persen, tahun |
| Tanggal berlaku | `tgl_berlaku` | date | Ya | Diambil dari FR-KZKS-03 |

## Pesan
| Kode | Kondisi | Pesan |
|---|---|---|
| E11-01 | Dari > Sampai | Tanggal awal tidak boleh melewati tanggal akhir. |
| E11-02 | Tanggal tidak valid / masa depan | Masukkan tanggal yang valid dan tidak melebihi hari ini. |
| E11-03 | Tidak berhak | Anda tidak memiliki akses ke halaman ini. |
| E11-04 | Log gagal ditulis | Perubahan dibatalkan karena log audit gagal disimpan. Silakan coba lagi. |
| E11-05 | Gagal memuat | Log gagal dimuat. Silakan coba lagi. |
| I11-01 | Hasil kosong | Tidak ada perubahan yang cocok dengan filter. |

## Contoh Input
| Kasus | Valid | Tidak valid |
|---|---|---|
| Rentang tanggal | 01/11/2026 – 30/11/2026 | 30/11/2026 – 01/11/2026 (E11-01) |
| Satu sisi | hanya "Dari tanggal" diisi | tanggal besok (E11-02) |
