# Field Validation FR-VKPM-03 Pencatatan hasil survei tanpa koneksi dan sinkronisasi

Status: DRAF. Dokumen ini mendeskripsikan masukan pengguna di layar, bukan skema basis data.

Layar: **Hasil survei, mode luring** ([ui-mockup/hasil-survei-luring.png](ui-mockup/hasil-survei-luring.png)) dan **Menunggu dikirim** ([ui-mockup/menunggu-dikirim.png](ui-mockup/menunggu-dikirim.png)).

## Field masukan (diisi pendamping)

Formulir pada mode luring **sama persis** dengan formulir FR-VKPM-02 (Tanggal kunjungan, Orang yang ditemui, Status tempat tinggal, Kondisi sosial-ekonomi, Catatan pendamping, Izin foto, Foto). Panjang, format, dan pesan galatnya dipakai dari [FR-VKPM-02](../FR-VKPM-02-Hasil-Survei-Izin-Foto/field-validation.md); fitur ini tidak mendefinisikan ulang agar kedua mode tidak berbeda.

## Data yang ditampilkan (hanya baca, layar Menunggu dikirim)

| Data | Sumber | Aturan |
|---|---|---|
| Penerima | Tugas pendamping (FR-VKPM-01) | Tidak dapat diubah |
| Dicatat (tanggal dan jam) | Perangkat | Waktu hasil disimpan di perangkat |
| Foto (jumlah) | Perangkat | Jumlah foto yang menyertai hasil |
| Status kirim | Aplikasi | Menunggu dikirim, Gagal kirim (coba lagi), atau Terkirim |

## Aturan antar-field dan aturan bisnis

| No | Aturan |
|---|---|
| 1 | Tanpa koneksi, hasil survei disimpan di perangkat dan ditandai "Menunggu dikirim". Validasi kolom wajib dan foto tetap berlaku sebelum hasil disimpan sebagai siap kirim. |
| 2 | Saat koneksi pulih, aplikasi mengirim otomatis seluruh hasil yang menunggu. |
| 3 | Server mencatat setiap hasil satu kali; kiriman ganda ditolak. |
| 4 | Bila pengiriman gagal atau terputus, hasil tetap di perangkat, ditandai "Gagal kirim, coba lagi", dan dicoba lagi. Tidak ada hasil yang hilang. |
| 5 | Hasil yang sudah ada di server tidak ditimpa tanpa pemberitahuan. Pendamping diberi pemberitahuan "Hasil ini sudah ada di server" dan hasil di server tidak diubah. |
| 6 | Setelah server mengonfirmasi, tanda menjadi "Terkirim" dan salinan di perangkat dihapus. |
| 7 | Bila akun pendamping dinonaktifkan atau perangkat hilang, data lokal tidak dapat dibuka tanpa login ulang. Hasil yang sudah terkirim tidak terpengaruh. |
| 8 | Status kirim bukan status pemohon. Status pemohon tetap "Ditugaskan" sampai petugas menyatakan hasil lengkap (FR-VKPM-02). |

## Pesan galat

| Kondisi | Pesan |
|---|---|
| Pengiriman gagal atau tidak ada koneksi | "Hasil belum terkirim. Akan dicoba lagi saat ada koneksi." |

## Elemen layar

| Elemen | Jenis | Perilaku |
|---|---|---|
| Spanduk mode luring | Pemberitahuan | Tampil saat tidak ada koneksi |
| Formulir hasil survei | Formulir | Sama dengan FR-VKPM-02 |
| Daftar menunggu dikirim | Tabel | Hasil, waktu catat, jumlah foto, status kirim |
| Status kirim | Penanda | Menunggu dikirim, Gagal kirim (coba lagi), Terkirim |
| Kirim sekarang | Tombol | Mencoba mengirim seluruh antrean |
