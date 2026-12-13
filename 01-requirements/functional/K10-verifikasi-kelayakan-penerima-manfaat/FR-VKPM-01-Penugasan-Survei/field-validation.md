# Field Validation FR-VKPM-01 Penugasan survei menurut wilayah

Status: DRAF. Dokumen ini mendeskripsikan masukan pengguna di layar, bukan skema basis data.

Layar: **Antrean survei** ([ui-mockup/daftar-pemohon.png](ui-mockup/daftar-pemohon.png)), **Tugaskan survei** ([ui-mockup/penugasan-survei.png](ui-mockup/penugasan-survei.png)), dan **Survei saya** ([ui-mockup/survei-saya.png](ui-mockup/survei-saya.png)).

## Field masukan (diisi petugas)

| Field | Tipe | Wajib | Panjang atau rentang | Format dan validasi | Pesan galat |
|---|---|---|---|---|---|
| Pendamping | Pilihan (dropdown, juga dapat dipilih dari tabel di bawahnya) | Ya | Hanya pendamping yang wilayah pendampingannya mencakup wilayah pemohon dan masa berlakunya masih aktif | Harus salah satu pilihan yang tampil | "Pilih pendamping." |
| Tanggal kunjungan | Tanggal | Ya | Hari ini atau sesudahnya | Format tanggal sah, `DD/MM/YYYY` (sesuai mockup) | "Tanggal kunjungan tidak boleh sebelum hari ini." |
| Catatan untuk pendamping | Teks | Tidak | 0 sampai 500 karakter | Tidak ada format khusus | Tidak ada |

## Data yang ditampilkan (hanya baca)

| Data | Sumber | Aturan |
|---|---|---|
| Nama calon penerima (keluarga) | Kelompok 9 | Tidak dapat diubah |
| Alamat dan kode wilayah | Kelompok 9 | Tidak dapat diubah |
| Daftar pendamping di wilayah: nama, wilayah pendampingan, beban survei (jumlah tugas aktif) | Kelompok 9 (wilayah) dan subsistem ini (beban survei) | Tidak dapat diubah di layar ini |

## Aturan antar-field dan aturan bisnis

| No | Aturan |
|---|---|
| 1 | Pilihan pendamping hanya memuat pendamping yang wilayah pendampingannya mencakup wilayah pemohon dan masa berlaku wilayahnya masih aktif. Pendamping di luar wilayah tidak tampil. |
| 2 | Bila tidak ada pendamping yang memenuhi aturan 1, pemohon ditandai "Perlu wilayah pendamping" dan penugasan tidak dapat disimpan. |
| 3 | Tombol "Tugaskan survei" menyimpan penugasan dan mengubah status pemohon dari "Menunggu penugasan" menjadi "Ditugaskan". |
| 4 | Penugasan dapat diganti ke pendamping lain sebelum hasil survei dikirim. Penugasan lama tetap tercatat dan yang baru berlaku. |
| 5 | Masa berlaku wilayah yang berakhir hari ini: masih tampil hari itu dan tidak tampil keesokan harinya. |
| 6 | "Perlu wilayah pendamping" adalah penanda pada pemohon, bukan status. Penanda hilang setelah ada pendamping yang wilayahnya mencakup pemohon. |

## Layar Antrean survei (petugas)

| Elemen | Jenis | Perilaku |
|---|---|---|
| Cari nama | Teks (pencarian) | Menyaring daftar menurut nama |
| Wilayah | Pilihan | Menyaring menurut wilayah; bawaan "semua" |
| Daftar pemohon | Tabel baca saja | Kolom Nama, Wilayah, Status ("Menunggu penugasan"), Aksi |
| Penanda "Perlu wilayah pendamping" | Penanda | Tampil di baris pemohon yang tidak punya pendamping dengan wilayah berlaku |
| Tugaskan survei (aksi baris) | Tautan | Membuka layar Tugaskan survei; tidak tersedia bila ada penanda |

## Layar Survei saya (pendamping)

| Elemen | Jenis | Perilaku |
|---|---|---|
| Daftar tugas | Tabel baca saja | Kolom Penerima, Alamat, Tanggal kunjungan, Status ("Ditugaskan"), Hasil survei (Belum diisi, Draf, Dikembalikan ada catatan), Aksi |
| Isi hasil survei, Lanjutkan, Lihat catatan (aksi baris) | Tautan | Membuka layar Hasil survei di FR-VKPM-02 |
| Hak lihat | Aturan | Hanya tugas yang ditujukan kepada pendamping yang masuk.  |

## Elemen layar (layar Tugaskan survei)

| Elemen | Jenis | Perilaku |
|---|---|---|
| Data calon penerima | Kartu baca saja | Dari Kelompok 9; tidak dapat diubah |
| Pendamping | Pilihan | Hanya pendamping dengan wilayah berlaku dan mencakup pemohon |
| Tanggal kunjungan | Tanggal | Tidak boleh sebelum hari ini |
| Catatan untuk pendamping | Kolom teks | Opsional, maksimal 500 karakter |
| Tugaskan survei | Tombol | Mengubah status menjadi Ditugaskan |
