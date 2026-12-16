# Field Validation FR-K8-019 Daftar, pencarian, dan rekap verifikasi

Status: DRAF. Panjang, rentang, dan format di bawah adalah usulan tim yang menunggu persetujuan BMTZ.

Layar: **Daftar dan rekap verifikasi** ([ui-mockup/daftar-rekap-verifikasi.png](ui-mockup/daftar-rekap-verifikasi.png)).

## Field masukan

| Field | Tipe | Wajib | Panjang atau rentang | Format dan validasi | Pesan galat |
|---|---|---|---|---|---|
| Cari nama | Teks | Tidak | Maksimal 100 karakter | Pencarian nama atau kata kunci; spasi di awal dan akhir diabaikan | Tidak ada |
| Wilayah | Pilihan | Tidak | Pilihan kode wilayah yang dapat diakses | Cakupan dibatasi peran pengguna | Tidak ada |
| Status | Pilihan | Tidak | Status proses atau keputusan resmi | Bisa memilih satu atau seluruh status | Tidak ada |
| Asnaf | Pilihan | Tidak | Delapan asnaf atau seluruh | Harus salah satu pilihan yang tersedia | Tidak ada |
| Tanggal mulai | Tanggal | Tidak | Format `DD/MM/YYYY` | Harus tanggal sah dan tidak setelah tanggal akhir | "Tanggal akhir tidak boleh sebelum tanggal awal." |
| Tanggal akhir | Tanggal | Tidak | Format `DD/MM/YYYY` | Harus tanggal sah dan tidak sebelum tanggal mulai | "Tanggal akhir tidak boleh sebelum tanggal awal." |

## Data yang ditampilkan (hanya baca)

| Data | Sumber | Aturan |
|---|---|---|
| Nama penerima | Subsistem atau Kelompok 9 | Ditampilkan hanya dalam cakupan akses |
| Wilayah dan pendamping | Kelompok 9 dan penugasan | Tidak dapat diubah pada layar ini |
| Status | Subsistem verifikasi | Status keputusan terkini |
| Jumlah per status | Hasil agregasi filter | Harus sama dengan jumlah baris yang memenuhi filter |
| Jumlah per asnaf | Hasil agregasi filter | Tidak boleh memakai identitas perseorangan |

## Aturan antar-field dan aturan bisnis

| No | Aturan |
|---|---|
| 1 | Semua filter digabung dengan operator AND. |
| 2 | Rekap dihitung dari himpunan hasil filter yang sama dengan tabel. |
| 3 | Pendamping tidak memperoleh hasil di luar wilayahnya meskipun filter memintanya. |
| 4 | Hasil filter disusun berdasarkan kolom yang dipilih pengguna atau urutan standar, menunggu konfirmasi. |
| 5 | Jika tidak ada data, sistem menampilkan "Tidak ada data." |

## Elemen layar

| Elemen | Jenis | Perilaku |
|---|---|---|
| Kolom pencarian dan filter | Formulir | Memperbarui daftar dan rekap setelah pencarian dijalankan |
| Kartu status | Angka | Menampilkan jumlah setiap status |
| Layak per asnaf | Angka | Menampilkan jumlah penerima layak per asnaf |
| Tabel penerima | Tabel | Menampilkan nama, wilayah, pendamping, dan status |
