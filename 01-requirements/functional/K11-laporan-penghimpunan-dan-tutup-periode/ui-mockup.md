# UI Mockup — Laporan Penghimpunan dan Tutup Periode
## Cakupan FR-06 s.d. FR-10

**Bentuk:** Wireframe tekstual (low-fidelity)  
**Status:** Konsep awal untuk didiskusikan; bukan desain visual final.

## 1. Halaman Peninjauan Pra-Tutup (FR-06)

```text
+--------------------------------------------------------------------+
| LOGO / BAITULMAL TAZKIA                     Pengguna: Petugas Keuangan|
+--------------------------------------------------------------------+
| Laporan Penghimpunan > Tutup Periode > Peninjauan Pra-Tutup         |
|                                                                    |
| Periode: [ Bulan v ] [ Tahun v ]                 [Tampilkan]        |
|                                                                    |
| Ringkasan Penghimpunan                                              |
| +----------------------+----------------------+------------------+ |
| | Total per kanal      | Total per peruntukan | Status settlement| |
| +----------------------+----------------------+------------------+ |
|                                                                    |
| Status Data Sumber                                                  |
| +----------------------+----------------------+------------------+ |
| | Subsistem            | Status               | Waktu pengambilan| |
| +----------------------+----------------------+------------------+ |
| | Penerimaan Donasi    | Tersedia/Status      | tanggal & waktu  | |
| | Pembayaran Digital   | Tersedia/Status      | tanggal & waktu  | |
| | Kepatuhan Syariah    | Tersedia/Status      | tanggal & waktu  | |
| +----------------------+----------------------+------------------+ |
|                                                                    |
| Dana tercocokkan: [nilai]       Belum tercocokkan: [nilai]          |
|                                                                    |
| [Ambil Ulang Data]                         [Lanjut ke Setoran Booth]|
+--------------------------------------------------------------------+
```

**Komponen:** pemilih periode, kartu ringkasan, tabel status sumber, ringkasan settlement, tombol ambil ulang, tombol lanjut.

## 2. Form Pernyataan Setoran Booth (FR-07)

```text
+--------------------------------------------------------------------+
| Laporan Penghimpunan > Tutup Periode > Pernyataan Setoran Booth     |
+--------------------------------------------------------------------+
| Periode: [bulan/tahun — otomatis]                                   |
|                                                                    |
| Jumlah uang tunai dihimpun       [ Rp __________________ ]          |
| Jumlah uang disetorkan           [ Rp __________________ ]          |
|                                                                    |
| Selisih (dihitung sistem)        [ Rp __________________ ]          |
| Status selisih                  [Sesuai/Kurang/Lebih — otomatis]    |
| Keterangan selisih               [____________________________]     |
|                                                                    |
|                                      [Batal] [Simpan Pernyataan]    |
+--------------------------------------------------------------------+
```

**Komponen:** input nominal, nilai selisih read-only, keterangan kondisional, tombol simpan. Lampiran bukti setoran tidak ditampilkan sebagai field wajib karena status kewajibannya perlu dikonfirmasi kepada PIC.

## 3. Halaman Pengesahan Periode (FR-08)

```text
+--------------------------------------------------------------------+
| Laporan Penghimpunan > Tutup Periode > Pengesahan                   |
+--------------------------------------------------------------------+
| Periode: [bulan/tahun]                                              |
|                                                                    |
| Ringkasan Pra-Tutup                                                  |
| - Rekap penghimpunan                                                |
| - Status dana settlement                                            |
| - Pernyataan setoran booth                                          |
| - Catatan selisih                                                   |
|                                                                    |
| Keputusan:                                                          |
| [Sahkan Tutup Periode]                 [Tolak Tutup Periode]         |
|                                                                    |
| Jika menolak:                                                       |
| Alasan penolakan: [___________________________________________]    |
|                                                                    |
| Catatan: Keputusan hanya tersedia bagi pengguna berwenang.          |
+--------------------------------------------------------------------+
```

**Komponen:** ringkasan read-only, tombol sahkan/tolak, dialog konfirmasi, field alasan penolakan yang muncul saat memilih tolak.

## 4. Halaman Snapshot Periode (FR-09)

```text
+--------------------------------------------------------------------+
| Laporan Penghimpunan > Arsip Periode                                |
+--------------------------------------------------------------------+
| Periode: [bulan/tahun]          Status: DISAHKAN                     |
| ID Snapshot: [otomatis]                                            |
| Disahkan oleh: [nama pengguna]                                      |
| Waktu pengesahan: [tanggal & waktu]                                 |
|                                                                    |
| Ringkasan snapshot                                                  |
| [Tampilkan data laporan yang tersimpan]                             |
|                                                                    |
| Waktu pengambilan data sumber                                       |
| [Tabel subsistem dan timestamp]                                     |
|                                                                    |
| Status: Snapshot tersimpan — hanya untuk dilihat                    |
+--------------------------------------------------------------------+
```

**Komponen:** metadata pengesahan, ringkasan snapshot, timestamp sumber, tampilan read-only. Tidak menyediakan tombol edit snapshot.

## 5. Form Penyesuaian Pasca-Tutup (FR-10)

```text
+--------------------------------------------------------------------+
| Laporan Penghimpunan > Penyesuaian Periode                           |
+--------------------------------------------------------------------+
| Periode berjalan: [bulan/tahun v]                                   |
| Periode asal:     [pilih periode yang telah ditutup v]              |
|                                                                    |
| Jenis penyesuaian: [Penambahan/Pengurangan v]                       |
| Nominal:           [Rp __________________________]                  |
| Alasan koreksi:    [___________________________________________]   |
|                    [___________________________________________]   |
|                                                                    |
| Catatan: Penyesuaian dicatat pada periode berjalan.                 |
| Snapshot periode asal tidak diubah.                                |
|                                                                    |
|                                      [Batal] [Simpan Penyesuaian]   |
+--------------------------------------------------------------------+
```

**Komponen:** pemilih periode berjalan, pemilih periode asal yang telah ditutup, jenis penyesuaian, nominal, alasan, tombol simpan.

## 6. Catatan UX dan aksesibilitas

1. Tampilkan periode aktif secara jelas pada setiap halaman.
2. Beri label yang jelas untuk dana tercocokkan dan belum tercocokkan.
3. Nilai hasil perhitungan otomatis ditampilkan sebagai read-only.
4. Pesan validasi diletakkan dekat field yang bermasalah.
5. Tombol pengesahan hanya ditampilkan/diaktifkan bagi pengguna berwenang.
6. Snapshot periode yang disahkan ditampilkan sebagai read-only.
7. Konfirmasi diperlukan sebelum tindakan pengesahan.
8. Alasan penolakan ditampilkan ketika keputusan penolakan dipilih.

## 7. Hal yang perlu dikonfirmasi

- Nama menu dan label yang digunakan organisasi.
- Apakah pengguna dapat mengunduh laporan dari halaman snapshot.
- Apakah bukti setoran booth perlu diunggah.
- Apakah koreksi memerlukan alur persetujuan tambahan.
- Informasi apa saja yang wajib ditampilkan pada ringkasan pra-tutup.
