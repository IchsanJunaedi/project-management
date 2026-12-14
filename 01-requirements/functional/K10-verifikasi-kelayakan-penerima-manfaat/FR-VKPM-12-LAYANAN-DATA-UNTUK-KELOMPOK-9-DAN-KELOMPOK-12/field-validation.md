# Field Validation FR-K8-021 Layanan data untuk Kelompok 9 dan Kelompok 12

Status: DRAF. Panjang, rentang, dan format di bawah adalah usulan tim yang menunggu persetujuan kontrak antarsistem.

Fitur ini tidak memiliki input pengguna. Catatan ini mendeskripsikan validasi permintaan API dan keluaran yang boleh diterima.

## Parameter permintaan

| Parameter atau header | Tipe | Wajib | Panjang atau rentang | Format dan validasi | Respons galat |
|---|---|---|---|---|---|
| Kredensial API | Header | Ya | Sesuai kontrak autentikasi | Kredensial aktif milik Kelompok 9 atau 12 | `401` atau `403` |
| ID penerima | String | Untuk endpoint status Kelompok 9 | Sesuai ID Kelompok 9 | Tidak boleh kosong; harus dikenali | `400` atau `404` sesuai kontrak |
| Periode | Rentang tanggal | Tidak untuk rekap | Tanggal awal tidak boleh setelah tanggal akhir | `YYYY-MM-DD` | `400` |
| Kode wilayah | String | Tidak untuk rekap | Kode administrasi Kemendagri yang sah | Tidak boleh berupa kode tidak dikenal | `400` |
| Asnaf | Pilihan | Tidak untuk rekap | Delapan asnaf atau seluruh | Harus salah satu nilai enum | `400` |

## Data yang ditampilkan atau dikembalikan

| Data | Konsumen | Aturan |
|---|---|---|
| Status kelayakan | Kelompok 9 | Status keputusan terkini |
| Tanggal keputusan | Kelompok 9 | Format ISO 8601 atau sesuai kontrak |
| Masa berlaku | Kelompok 9 | Tanggal mulai dan berakhir |
| Jumlah per asnaf | Kelompok 12 | Agregat tanpa identitas perseorangan |
| Jumlah per kode wilayah | Kelompok 12 | Menggunakan kode wilayah Kemendagri |
| Waktu pembaruan | Kelompok 12 | Waktu agregat terakhir diperbarui |

## Aturan antar-field dan aturan bisnis

| No | Aturan |
|---|---|
| 1 | Rekap Kelompok 12 tidak boleh memuat nama, NIK, alamat, foto, atau identitas penerima. |
| 2 | Status Kelompok 9 harus berasal dari keputusan terbaru penerima tersebut. |
| 3 | Waktu pembaruan rekap wajib ada pada respons Kelompok 12. |
| 4 | Endpoint hanya menerima kredensial yang memiliki hak pada konsumen atau sumber daya yang diminta. |
| 5 | Jumlah rekap API harus cocok dengan rekap layar FR-K8-019 untuk dataset dan periode yang sama. |
| 6 | Nama endpoint, metode HTTP, versi skema, dan format autentikasi dirinci dalam dokumen OpenAPI dan masih menunggu konfirmasi. |
