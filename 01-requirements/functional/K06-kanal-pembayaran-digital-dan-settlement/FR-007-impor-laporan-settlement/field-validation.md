# Field Validation — FR-007 (Impor Laporan Settlement)

| Nama Field | Tipe Data | Wajib | Aturan Validasi | Pesan Error |
| :--- | :--- | :--- | :--- | :--- |
| `settlement_date` | Date (`YYYY-MM-DD`) | Ya | Format tanggal valid dan tidak melebihi tanggal hari ini | Tanggal settlement tidak valid |
| `settlement_file` | File (CSV/XLSX) | Ya (jika unggah manual) | Ukuran maksimal 10 MB, header kolom sesuai template Artivisi | Format atau struktur file settlement tidak sesuai |
| `gateway_ref_id` | String | Ya | Harus ada pada setiap baris transaksi *settlement* | ID referensi transaksi gateway kosong |

## Label di Layar
| Field | Label di layar | Dipakai di |
| :--- | :--- | :--- |
| `settlement_date` | Tanggal settlement (tampil `dd/mm/yyyy`, disimpan `YYYY-MM-DD`) | Form impor (01, 02, 03, 06) |
| `settlement_file` | File settlement | Form impor mode unggah manual (02, 03, 06) |
| `gateway_ref_id` | ID referensi gateway | Tabel rincian (05), tabel baris ditolak (04) |

## Aturan Perilaku
| Kode | Aturan | Perilaku | Layar |
| :--- | :--- | :--- | :--- |
| B-01 | Metode impor wajib dipilih: tarik otomatis dari Artivisi atau unggah file manual (cadangan) | Kolom **File settlement** hanya muncul pada metode unggah manual | 01, 02 |
| B-02 | Kolom **File settlement** wajib hanya pada metode unggah manual | Pada metode API kolom tidak ditampilkan | 01, 02 |
| B-03 | Tanggal settlement tidak boleh melebihi hari ini | Galat di bawah kolom tanggal. Impor tidak berjalan | 06 |
| B-04 | File harus CSV atau XLSX, maksimal 10 MB, header sesuai template | Galat di bawah kolom file. Impor tidak berjalan. Template dapat diunduh dari tautan di bawah kolom | 02, 06 |
| B-05 | Setiap baris wajib punya `gateway_ref_id` dan kolom nominal berformat sesuai standar | Baris yang tidak memenuhi ditolak. Baris lain tetap diimpor | 04 |
| B-06 | Setiap baris valid menyimpan nominal bruto, biaya layanan (MDR), dan nominal bersih | Ditampilkan per baris, dengan angka rata kanan dan format `Rp1.000.000` | 05 |
| B-07 | Selama impor berjalan | Isian hanya-baca dan tombol nonaktif agar impor tidak dijalankan dua kali | 03 |
| B-08 | Setelah impor selesai | Ringkasan menampilkan jumlah baris total, berhasil, ditolak, serta total bruto, MDR, dan bersih | 04 |

## Pesan untuk Pengguna
| Kondisi | Jenis | Teks | Layar |
| :--- | :--- | :--- | :--- |
| Impor berjalan | Informasi | Sedang mengimpor laporan settlement 17/12/2026. Mohon tunggu dan jangan tutup halaman ini. | 03 |
| Impor selesai dengan baris ditolak | Peringatan (tetap sampai ditutup) | Impor selesai dengan catatan. 148 baris berhasil diimpor dan 2 baris ditolak. | 04 |
| `settlement_date` tidak valid | Galat di bawah kolom | Tanggal settlement tidak valid | 06 |
| `settlement_file` tidak sesuai | Galat di bawah kolom | Format atau struktur file settlement tidak sesuai | 06 |
| Form berisi isian tidak valid | Galat di atas halaman | Laporan tidak dapat diimpor. Periksa isian yang bertanda merah. | 06 |
| `gateway_ref_id` kosong | Alasan penolakan baris | ID referensi transaksi gateway kosong | 04 |
| Kolom nominal tidak sesuai | Alasan penolakan baris | Format kolom nominal tidak sesuai standar | 04 |

Catatan: kolom **Pesan Error** di tabel pertama adalah teks baku dari BA. Teks **Format kolom nominal tidak sesuai standar** adalah usulan karena belum ada teks dari BA untuk aturan B-05 pada kolom nominal.
