# Field Validation FR-K10-005 Penilaian kelayakan menurut kriteria

Status: DRAF. Panjang, rentang, dan format di bawah adalah usulan tim yang menunggu persetujuan BMTZ. Dokumen ini mendeskripsikan masukan pengguna di layar, bukan skema basis data.

Layar: **Penilaian kelayakan** ([ui-mockup/penilaian-kriteria.png](ui-mockup/penilaian-kriteria.png)).

## Field masukan (diisi petugas verifikasi)

| Field | Tipe | Wajib | Panjang atau rentang | Format dan validasi | Pesan galat |
|---|---|---|---|---|---|
| Penilaian per kriteria | Pilihan per baris | Ya (untuk kriteria bertanda wajib dinilai) | `Memenuhi`, `Tidak memenuhi`, atau `Tidak dapat dinilai` | Setiap kriteria wajib pada versi berlaku harus dipilih salah satu | "Nilai kriteria [Kode]." (contoh: "Nilai kriteria KR-01.") |
| Catatan penilai | Teks | Ya | 1 sampai 1000 karakter | Tidak boleh kosong atau hanya spasi | "Catatan wajib diisi." |

## Data yang ditampilkan (hanya baca)

| Data | Sumber | Aturan |
|---|---|---|
| Tanggal kunjungan | FR-K10-002 (hasil survei) | Tidak dapat diubah di layar ini |
| Orang yang ditemui | FR-K10-002 (hasil survei) | Tidak dapat diubah di layar ini |
| Status tempat tinggal | FR-K10-002 (hasil survei) | Tidak dapat diubah di layar ini |
| Kondisi sosial-ekonomi | FR-K10-002 (hasil survei) | Tidak dapat diubah di layar ini |
| Catatan pendamping | FR-K10-002 (hasil survei) | Tidak dapat diubah di layar ini |
| Foto hasil survei | FR-K10-002 (hasil survei) | Hanya tampil jika izin foto dicentang pada hasil survei; tidak dapat diubah di layar ini |
| Daftar kriteria versi berlaku (kode, uraian, wajib dinilai) | FR-K10-004 (kelola kriteria) | Mengikuti versi kriteria aktif saat penilaian dibuat; tidak dapat diubah di layar ini |
| Ringkasan jumlah kriteria terpenuhi | Subsistem ini | Dihitung sistem (contoh: `2 dari 3`); hanya informasi, bukan keputusan kelayakan |

## Aturan antar-field dan aturan bisnis

| No | Aturan |
|---|---|
| 1 | Semua kriteria versi berlaku yang bertanda "Wajib dinilai" harus memiliki nilai sebelum penilaian dapat disimpan. |
| 2 | Sistem mencatat versi kriteria yang berlaku saat penyimpanan, identitas penilai, dan waktu penyimpanan. |
| 3 | Meskipun seluruh kriteria bernilai "Memenuhi", sistem tidak pernah mengubah status pemohon menjadi "Layak"; keputusan kelayakan hanya ditetapkan oleh pihak berwenang (FR-K10-007). |
| 4 | Status pemohon berubah menjadi "Dinilai" setelah penilaian disimpan dan penggolongan asnaf (bila dana zakat, FR-K10-006) dilengkapi. |

## Elemen layar

| Elemen | Jenis | Perilaku |
|---|---|---|
| Ringkasan hasil survei | Kartu baca saja | Menampilkan tanggal kunjungan, orang yang ditemui, status tempat tinggal, kondisi sosial-ekonomi, catatan pendamping, dan foto (jika ada izin) dari FR-K10-002 |
| Kriteria versi berlaku | Pilihan per baris | Memilih `Memenuhi`, `Tidak memenuhi`, atau `Tidak dapat dinilai` |
| Ringkasan | Teks | Menampilkan jumlah kriteria terpenuhi; bukan keputusan |
| Catatan penilai | Kolom teks | Wajib diisi |
| Simpan penilaian | Tombol | Memvalidasi isian lalu menyimpan penilaian |
