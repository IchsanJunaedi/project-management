# Field Validation FR-VKPM-09 Masa berlaku status kelayakan dan verifikasi ulang

**Subsistem Verifikasi Kelayakan Penerima Manfaat (Kelompok 10), Modul K8, Baitulmal Tazkia (BMTZ)**

Rujukan: kamus data FR-VKPM-09 dan SRS 3.2.2 serta 3.1.1.2. Status: DRAF. Validasi rentang diperiksa di sisi server (BR-09-07); validasi di sisi klien hanya membantu pengguna. Data contoh adalah data sintetis.

## 1. Field input: formulir Pengaturan masa berlaku

Screen: `01-masa-berlaku-dan-verifikasi-ulang.png` (kondisi normal) dan `02-pengaturan-masa-berlaku-galat.png` (kondisi galat). Hak akses: hanya pihak berwenang.

| Field | Label | Tipe | Rentang | Wajib | Nilai bawaan | Format dan validasi | Pesan galat |
| --- | --- | --- | --- | --- | --- | --- | --- |
| lama_berlaku_bulan | Lama berlaku (bulan) | Bilangan bulat | 1 sampai 60 | Ya | 12 | Hanya angka | Lama berlaku harus 1 sampai 60 bulan. |
| peringatan_hari | Peringatan sebelum jatuh tempo (hari) | Bilangan bulat | 0 sampai 180 | Ya | 30 | Hanya angka | Isi 0 sampai 180 hari. |

Aksi: tombol **Simpan pengaturan**.

### Aturan nilai uji

| Field | Nilai | Hasil |
| --- | --- | --- |
| Lama berlaku | 1 | Diterima (batas bawah) |
| Lama berlaku | 12 | Diterima (patokan) |
| Lama berlaku | 60 | Diterima (batas atas) |
| Lama berlaku | 0 | Ditolak, pesan galat lama berlaku |
| Lama berlaku | 61 | Ditolak, pesan galat lama berlaku |
| Peringatan | 0 | Diterima (batas bawah) |
| Peringatan | 30 | Diterima (patokan) |
| Peringatan | 180 | Diterima (batas atas) |
| Peringatan | 181 | Ditolak, pesan galat peringatan |

### Usulan yang perlu dikonfirmasi

Dokumen FR hanya mendefinisikan dua pesan galat di atas. Untuk isian kosong, huruf, desimal, atau angka negatif, usulan: tampilkan pesan galat yang sama dengan field terkait, karena semuanya berarti nilai bukan bilangan bulat dalam rentang. Mohon dikonfirmasi ke pembimbing sebelum diimplementasikan.

## 2. Field tampilan (hanya baca): tabel masa berlaku

| Field | Label | Tipe | Format | Keterangan |
| --- | --- | --- | --- | --- |
| penerima | Penerima | Teks | Nama penerima (contoh: Keluarga Contoh B) | Hanya penerima yang pernah berstatus "Layak" |
| layak_sejak | Layak sejak | Tanggal | DD/MM/YYYY | Tanggal keputusan "Layak" |
| berlaku_sampai | Berlaku sampai | Tanggal | DD/MM/YYYY | Tanggal keputusan + lama berlaku (BR-09-02) |
| status | Status | Label | Lihat tabel status | Dihitung sistem |
| aksi | Aksi | Tautan | Tugaskan survei ulang | Muncul hanya pada status jatuh tempo atau Perlu verifikasi ulang; membuka FR-VKPM-01 |

### Nilai status

| Status | Kondisi | Warna label (usulan) |
| --- | --- | --- |
| Berlaku | Hari ini lebih dari batas peringatan sebelum tanggal berakhir | Hijau |
| Jatuh tempo N hari | Hari ini dalam rentang peringatan sebelum tanggal berakhir, termasuk hari jatuh tempo tepat (BR-09-03) | Kuning |
| Perlu verifikasi ulang | Tanggal berakhir terlewati tanpa verifikasi ulang (BR-09-04) | Merah |

## 3. Field tampilan: kartu ringkasan

| Field | Label | Tipe | Keterangan |
| --- | --- | --- | --- |
| jumlah_jatuh_tempo | Jatuh tempo 30 hari ke depan | Angka | Jumlah penerima dalam rentang peringatan; angka 30 mengikuti nilai pengaturan |
| jumlah_terlewati | Sudah lewat masa berlaku | Angka | Jumlah penerima berstatus Perlu verifikasi ulang |

Jumlah "Perlu verifikasi ulang" pada kartu harus sama dengan jumlah pada rekap (FR-VKPM-10).

## 4. Aturan akses dan kesalahan sistem

| Kondisi | Perilaku |
| --- | --- |
| Pengguna tanpa hak mengubah pengaturan menyimpan formulir | Ditolak dengan 403 |
| Nilai di luar rentang | Tidak disimpan; pesan galat tampil di bawah field; field diberi tanda galat |
| Penghitungan ulang masa berlaku gagal saat menulis riwayat | Dibatalkan seluruhnya; satu operasi (BR-09-08, NFR-S7) |

## 5. Menunggu konfirmasi

- Apakah tanggal berakhir termasuk hari berlaku atau tidak (batas hari terakhir).
- Pesan galat untuk isian kosong dan non-angka (lihat usulan pada bagian 1).
- Pesan sukses setelah Simpan pengaturan belum didefinisikan di FR.
