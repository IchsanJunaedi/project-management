# Field Validation & Error Handling — FR-07: Penyusunan Laporan & Ekspor Data Siap Jurnal Balaka

## Informasi Fitur

* **Kode Fitur:** FR-07
* **Judul Modul:** Laporan dan Penghimpunan Tutup Periode
* **Fokus Validasi:** Status Periode Tutup Buku, Klasifikasi Dana ZIS/DSKL, Mapping COA Balaka, Keseimbangan Saldo/Jurnal, dan Pencegahan Duplikasi Ekspor

---

## Tabel Aturan Validasi Input & Data

| Nama Field / Parameter | Tipe Data | Wajib (Required) | Aturan Validasi | Kondisi Error | Pesan Error (UI / API) |
| :--- | :--- | :---: | :--- | :--- | :--- |
| `periode_id` | `STRING` | Ya | Periode laporan/batch ekspor wajib berstatus `CLOSED`. | Periode belum dipilih atau masih berstatus `OPEN`/`DRAFT`. | `"Penyusunan laporan resmi dan ekspor jurnal Balaka hanya berlaku untuk periode yang berstatus Closed."` |
| `jenis_keluaran` | `ENUM` | Ya | Nilai wajib salah satu dari: `LAPORAN_PIMPINAN`, `LAPORAN_BAZNAS`, `JURNAL_BALAKA`. | Jenis keluaran tidak valid atau kosong. | `"Pilih jenis keluaran laporan atau ekspor jurnal Balaka terlebih dahulu."` |
| `klasifikasi_dana_zis` | `ENUM` | Ya (System) | Seluruh pos transaksi pada laporan wajib terpetakan ke: `ZAKAT`, `INFAK_SEDEKAH`, `AMIL`, `DSKL`. | Ditemukan transaksi tanpa kategori pos dana syariah. | `"Terdapat transaksi yang belum memiliki klasifikasi dana syariah (Zakat/Infak/Amil/DSKL)."` |
| `kode_coa_balaka_debit` & `kredit` | `STRING` | Ya (Jurnal Balaka) | Wajib terisi dan sesuai master kode akun (*Chart of Accounts*) sistem akuntansi Balaka. | Ditemukan baris transaksi dengan kode COA Balaka kosong atau tidak dikenali. | `"Terdapat baris transaksi yang belum terpetakan ke kode COA Balaka."` |
| `keseimbangan_nominal` | `DECIMAL` | Ya (System) | Laporan: `(Saldo Awal + Penerimaan) - (Penyaluran + Saldo Akhir) == 0`; Jurnal Balaka: `SUM(Debit) - SUM(Kredit) == 0`. | Hasil selisih neraca atau selisih Debit-Kredit `!= 0`. | `"Data tidak seimbang (Unbalanced). Periksa selisih saldo atau pasangan Debit-Kredit sebelum mengunduh."` |
| `status_ekspor_balaka` | `BOOLEAN` | Ya (System) | Jika batch sudah berstatus `EXPORTED`, wajib menyertakan konfirmasi ulang (`confirm_reexport = true`). | Upaya ekspor ulang batch `EXPORTED` tanpa konfirmasi. | `"Batch ini sudah berstatus Exported. Konfirmasi ekspor ulang diperlukan untuk mencegah duplikasi jurnal di Balaka."` |
| `format_dokumen` | `ENUM` | Ya | Laporan mendukung `PDF` / `XLSX`; Jurnal Balaka mendukung `CSV` / `XLSX`. | Format ekspor tidak didukung untuk jenis keluaran terpilih. | `"Format file tidak sesuai dengan jenis dokumen yang dipilih."` |

---

## Penanganan Kondisi Error Sistem (Error Handling)

| Kode Kondisi | Skenario Error | Tindakan Sistem | Status HTTP |
| :--- | :--- | :--- | :---: |
| `ERR_FR07_01` | Periode yang dipilih masih berstatus `OPEN` atau `DRAFT` | Menonaktifkan tombol unduh/ekspor dan menampilkan banner peringatan status periode. | `422 Unprocessable Entity` |
| `ERR_FR07_02` | Ditemukan baris transaksi tanpa kode COA Balaka atau saldo tidak seimbang | Menyorot baris bermasalah pada tabel pratinjau dengan warna merah dan memblokir proses ekspor. | `422 Unprocessable Entity` |
| `ERR_FR07_03` | Upaya ekspor ulang batch `EXPORTED` tanpa konfirmasi pengguna | Menampilkan dialog konfirmasi risiko jurnal ganda sebelum mengizinkan pembuatan file ulang. | `409 Conflict` |