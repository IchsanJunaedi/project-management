# Field Validation FR-VKPM-02 Pencatatan hasil survei, izin, dan foto

Status: DRAF. Dokumen ini mendeskripsikan masukan pengguna di layar, bukan skema basis data.

Layar: **Hasil survei** ([ui-mockup/hasil-survei.png](ui-mockup/hasil-survei.png)), **Hasil survei dikembalikan** ([ui-mockup/hasil-survei-dikembalikan.png](ui-mockup/hasil-survei-dikembalikan.png)), dan **Pemeriksaan hasil** ([ui-mockup/pemeriksaan-hasil.png](ui-mockup/pemeriksaan-hasil.png)).

## Field masukan (diisi pendamping)

| Field | Tipe | Wajib | Panjang atau rentang | Format dan validasi | Pesan galat |
|---|---|---|---|---|---|
| Tanggal kunjungan | Tanggal | Ya | Tidak melewati hari ini | Format tanggal sah, `DD/MM/YYYY` (sesuai mockup) | "Tanggal kunjungan tidak boleh setelah hari ini." |
| Orang yang ditemui | Teks | Ya | 1 sampai 100 karakter | Tidak kosong | "Orang yang ditemui wajib diisi." |
| Status tempat tinggal | Pilihan (dropdown) | Ya | Milik sendiri, Sewa, Menumpang, Lain | Salah satu pilihan | "Pilih status tempat tinggal." |
| Kondisi sosial-ekonomi | Teks | Ya | 1 sampai 1000 karakter | Tidak kosong | "Kondisi wajib diisi." |
| Catatan pendamping | Teks | Ya | 1 sampai 1000 karakter | Tidak kosong | "Catatan wajib diisi." |
| Izin foto | Kotak centang | Ya | Ya atau tidak; bawaan tidak | Tanpa centang, foto tidak dapat ditambahkan | Tidak ada |
| Foto | Berkas gambar | Tidak (hanya bila izin foto dicentang) | JPG atau PNG; maksimal 5 MB per foto; maksimal 5 foto | Jenis dan ukuran diperiksa | "Foto harus JPG atau PNG dan tidak lebih dari 5 MB." |

## Field masukan (diisi petugas verifikasi, layar Pemeriksaan hasil)

| Field | Tipe | Wajib | Panjang atau rentang | Format dan validasi | Pesan galat |
|---|---|---|---|---|---|
| Pernyataan hasil | Pilihan (radio): Lengkap atau Tidak lengkap | Ya | Salah satu pilihan | - | "Pilih pernyataan hasil." |
| Catatan pengembalian | Teks | Ya bila "Tidak lengkap" | Maksimal 500 karakter | Tidak boleh kosong atau hanya spasi | "Catatan pengembalian wajib diisi." (kosong) atau "Catatan pengembalian maksimal 500 karakter." (terlalu panjang) |

## Data yang ditampilkan (hanya baca)

| Data | Sumber | Aturan |
|---|---|---|
| Nama calon penerima (keluarga) pada judul layar | Kelompok 9 | Tidak dapat diubah |
| Status pemohon | Subsistem ini | Tidak dapat diubah di layar ini |
| Catatan pengembalian dari petugas (bila ada) | Subsistem ini | Tampil bagi pendamping sebagai spanduk di layar Hasil survei dan penanda di "Survei saya"; tidak dapat diubah |
| Hasil survei dan foto pada layar Pemeriksaan hasil | Subsistem ini | Hanya baca untuk petugas; foto hanya tampil bila izin dicentang dan akses foto tercatat  |

## Aturan antar-field dan aturan bisnis

| No | Aturan |
|---|---|
| 1 | Foto hanya dapat ditambahkan bila izin foto dicentang. Bila tidak dicentang, tombol tambah foto tidak aktif dan bagian foto dikosongkan. |
| 2 | Maksimal 5 foto per hasil survei. Foto keenam ditolak. |
| 3 | Foto 5 MB tepat diterima; lebih dari 5 MB ditolak. Hanya JPG atau PNG. |
| 4 | "Simpan sebagai draf" menyimpan isian dan dapat dilanjutkan kemudian; isian dibuka kembali tanpa perubahan. Pemeriksaan kolom wajib dilakukan saat "Kirim hasil survei". |
| 5 | "Kirim hasil survei" memeriksa kolom wajib dan foto. Bila valid, hasil tersimpan terkait pemohon dan menunggu pemeriksaan petugas; status pemohon masih "Ditugaskan". |
| 6 | Petugas yang menyatakan hasil tidak lengkap wajib menyertakan catatan. Status tetap "Ditugaskan" dan pendamping melihat catatan itu. |
| 7 | Petugas yang menyatakan hasil lengkap mengubah status pemohon menjadi "Survei selesai". |
| 8 | Sistem hanya mencatat hasil survei; penilaian kelayakan dilakukan manusia. |
| 9 | Perilaku saat izin foto dicabut setelah foto ditambahkan: foto yang sudah ditambahkan ikut dihapus dari isian dan pendamping diberi tahu sebelum izin dilepas. |
| 10 | Mode luring memakai aturan validasi yang sama persis dengan mode daring (lihat FR-VKPM-03). |
| 11 | Petugas memeriksa hanya hasil yang sudah dikirim; hasil draf tidak muncul di layar Pemeriksaan hasil. |

## Elemen layar

| Elemen | Jenis | Perilaku |
|---|---|---|
| Tanggal kunjungan, Orang yang ditemui, Tempat tinggal | Kolom | Wajib |
| Kondisi sosial-ekonomi, Catatan pendamping | Kolom teks | Wajib |
| Penerima manfaat mengizinkan pengambilan foto | Kotak centang | Bila tidak dicentang, foto tidak dapat ditambahkan |
| Foto 1, Foto 2, + Tambah foto | Berkas gambar | JPG atau PNG; maksimal 5 MB; maksimal 5 foto |
| Simpan sebagai draf | Tombol | Draf dapat dilanjutkan |
| Kirim hasil survei | Tombol | Memeriksa kolom wajib dan foto, lalu mengirim |
| Spanduk catatan pengembalian | Pemberitahuan | Tampil di layar Hasil survei bila petugas mengembalikan hasil |
| Lengkap / Tidak lengkap | Pilihan radio (layar Pemeriksaan hasil) | Lengkap mengubah status menjadi "Survei selesai"; Tidak lengkap mengembalikan ke pendamping |
| Catatan pengembalian | Kolom teks (layar Pemeriksaan hasil) | Wajib bila Tidak lengkap |
| Simpan pemeriksaan | Tombol (layar Pemeriksaan hasil) | Menyimpan pernyataan hasil |
