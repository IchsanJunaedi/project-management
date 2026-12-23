# Field Validation & Error Handling — FR-06: Pencatatan Koreksi Pasca-Tutup di Periode Berjalan

## Informasi Fitur

* **Kode Fitur:** FR-06
* **Judul Modul:** Laporan dan Penghimpunan Tutup Periode
* **Fokus Validasi:** Penguncian Periode Lampau (*Closed*), Referensi Transaksi Asal, Keseimbangan Jurnal Penyesuaian, dan Alasan Koreksi

---

## Tabel Aturan Validasi Input & Data

| Nama Field / Parameter | Tipe Data | Wajib (Required) | Aturan Validasi | Kondisi Error | Pesan Error (UI / API) |
| :--- | :--- | :---: | :--- | :--- | :--- |
| `periode_asal_id` | `STRING` | Ya | Wajib mengacu pada periode buku yang telah berstatus `CLOSED`. | Periode asal kosong atau masih berstatus `OPEN`. | `"Pilih periode tutup buku (Closed) yang menjadi objek koreksi pasca-tutup."` |
| `periode_berjalan_id` | `STRING` | Ya (System) | Otomatis terisi dengan ID periode akuntansi aktif yang berstatus `OPEN` saat ini. | Tidak ada periode berjalan aktif (`OPEN`) atau mencoba memaksa tanggal ke periode `CLOSED`. | `"Jurnal koreksi wajib dibukukan pada periode berjalan (Open) dan tidak dapat mengubah periode yang sudah ditutup."` |
| `transaksi_referensi_id` | `STRING` | Ya | ID transaksi penghimpunan/penyaluran harus valid dan terdaftar di dalam `periode_asal_id`. | ID referensi kosong atau tidak ditemukan di periode asal. | `"ID transaksi referensi wajib dipilih dari daftar transaksi periode asal."` |
| `kode_akun_debit` | `STRING` | Ya | Kode akun COA Debit penyesuaian harus aktif dan terdaftar di master COA. | Akun Debit kosong atau tidak valid. | `"Akun COA Debit koreksi wajib dipilih."` |
| `kode_akun_kredit` | `STRING` | Ya | Kode akun COA Kredit penyesuaian harus aktif dan tidak boleh identik dengan `kode_akun_debit`. | Akun Kredit kosong atau sama dengan akun Debit. | `"Akun COA Kredit koreksi tidak valid atau sama dengan akun Debit."` |
| `nominal_penyesuaian` | `DECIMAL` | Ya | Numerik positif (`> 0`), bukan `NaN`/`NULL`, dengan `SUM(Debit) == SUM(Kredit)`. | Nominal `<= 0` atau selisih Debit dan Kredit `!= 0`. | `"Nominal koreksi harus lebih dari Rp 0 dan total Debit wajib sama dengan total Kredit."` |
| `alasan_koreksi` | `TEXT` | Ya | Teks narasi wajib diisi minimal **15 karakter** dan maksimal **500 karakter** yang menjelaskan dasar penyesuaian. | Kosong, hanya spasi, atau panjang `< 15` karakter. | `"Alasan koreksi pasca-tutup wajib diisi minimal 15 karakter untuk kebutuhan audit."` |

---

## Penanganan Kondisi Error Sistem (Error Handling)

| Kode Kondisi | Skenario Error | Tindakan Sistem | Status HTTP |
| :--- | :--- | :--- | :---: |
| `ERR_FR06_01` | Upaya pengubahan/penghapusan langsung data pada periode berstatus `CLOSED` | Menolak permintaan mutasi dan mengarahkan pengguna menggunakan form Jurnal Koreksi Periode Berjalan. | `403 Forbidden` |
| `ERR_FR06_02` | `Total Debit` penyesuaian tidak sama dengan `Total Kredit` (`Unbalanced`) | Memblokir tombol **Simpan Jurnal Koreksi** dan menampilkan selisih nominal pada ringkasan jurnal. | `422 Unprocessable Entity` |
| `ERR_FR06_03` | Alasan koreksi tidak memenuhi batas minimal 15 karakter | Menampilkan pesan validasi di bawah kolom alasan dan membatalkan penyimpanan. | `400 Bad Request` |