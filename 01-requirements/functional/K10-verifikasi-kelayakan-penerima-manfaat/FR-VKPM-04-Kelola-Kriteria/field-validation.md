# Field Validation FR-K10-004 Pengelolaan kriteria kelayakan tertulis

Status: DRAF. Panjang, rentang, dan format di bawah adalah usulan tim yang menunggu persetujuan BMTZ. Dokumen ini mendeskripsikan masukan pengguna di layar, bukan skema basis data.

Layar: **Kelola kriteria kelayakan** ([ui-mockup/kelola-kriteria.png](ui-mockup/kelola-kriteria.png)) dan **Tambah / Ubah kriteria kelayakan** ([ui-mockup/tambah-kriteria.png](ui-mockup/tambah-kriteria.png)).

## Field masukan (diisi pihak berwenang)

| Field | Tipe | Wajib | Panjang atau rentang | Format dan validasi | Pesan galat |
|---|---|---|---|---|---|
| Kode kriteria | Teks | Ya | 2 sampai 10 karakter | Alfanumerik dan tanda hubung (contoh: `KR-01`); unik pada versi yang sama | "Kode kriteria sudah dipakai." / "Kode kriteria harus 2 sampai 10 karakter." |
| Uraian kriteria | Teks | Ya | 1 sampai 500 karakter | Tidak boleh kosong atau hanya spasi | "Uraian wajib diisi." |
| Jenis jawaban | Pilihan (dropdown) | Ya | Pilihan tetap: `Memenuhi / Tidak memenuhi / Tidak dapat dinilai` | Harus salah satu pilihan yang tersedia | "Pilih jenis jawaban." |
| Wajib dinilai | Centang (boolean) | Ya | `Ya` atau `Tidak` | Menentukan apakah kriteria wajib diisi saat penilaian (FR-K10-005) | Tidak ada |

## Data yang ditampilkan (hanya baca)

| Data | Sumber | Aturan |
|---|---|---|
| Nomor versi kriteria aktif | Subsistem ini | Bertambah otomatis setiap kali versi baru diterbitkan; tidak dapat diubah manual |
| Daftar kriteria versi berlaku | Subsistem ini | Menampilkan kode, uraian, jenis jawaban, dan status wajib dinilai |
| Riwayat versi sebelumnya | Subsistem ini | Hanya baca; tetap terkunci agar penilaian lama tetap konsisten |

## Aturan antar-field dan aturan bisnis

| No | Aturan |
|---|---|
| 1 | Hanya pengguna dengan peran **Pihak berwenang** yang dapat menambah, mengubah, atau menerbitkan versi kriteria; peran lain ditolak dengan kode 403. |
| 2 | Kode kriteria harus unik di dalam satu versi yang sama. |
| 3 | Tombol "Terbitkan versi baru" mengunci perubahan sebagai versi baru yang berlaku dan memberlakukannya untuk penilaian berikutnya (FR-K10-005). |
| 4 | Penilaian yang sudah tersimpan pada versi sebelumnya tidak berubah dan tetap mengacu ke versi kriteria saat penilaian tersebut dibuat. |

## Elemen layar

| Elemen | Jenis | Perilaku |
|---|---|---|
| Daftar kriteria | Tabel | Menampilkan kolom kode, uraian, jenis jawaban, dan wajib dinilai |
| Tambah kriteria | Tombol | Membuka formulir penambahan butir kriteria baru |
| Terbitkan versi baru | Tombol | Mengunci versi dan memberlakukannya untuk penilaian baru |
