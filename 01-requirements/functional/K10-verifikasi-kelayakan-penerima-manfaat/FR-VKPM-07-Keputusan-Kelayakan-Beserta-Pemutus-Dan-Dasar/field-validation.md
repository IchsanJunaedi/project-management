# Field Validation: FR-VKPM-07 Keputusan Kelayakan beserta Pemutus dan Dasar

**Subsistem:** Verifikasi Kelayakan Penerima Manfaat (Kelompok 10), Modul K8, BMTZ
**Layar:** Putuskan kelayakan (lihat `ui-mockup/`)
**Aktor:** Pihak berwenang
**Rujukan:** FR-VKPM-07, BR-07-01 s.d. BR-07-08 · Design System dan Panduan UI BMTZ v0.1 (draf) · Status: DRAF

> Pesan bertanda **(usulan)** belum tertulis di SRS dan perlu dikonfirmasi. Pesan bertanda **(Panduan UI)** mengikuti Design System dan Panduan UI BMTZ v0.1.

---

## 1. Field Input (diisi pihak berwenang)

| No | Field | Label di UI | Komponen | Wajib | Panjang / Rentang | Format dan validasi | Default / keadaan awal | Pesan galat |
| -- | ----- | ----------- | -------- | ----- | ----------------- | ------------------- | ---------------------- | ----------- |
| 1 | Putusan | Putusan * | Pilihan (radio) | Ya | Layak, Tidak layak | Salah satu pilihan | Belum dipilih | "Pilih putusan." |
| 2 | Kategori bantuan | Kategori bantuan * (tanda * tampil bila putusan Layak) | Pilihan (dropdown) | Ya, bila Putusan = Layak | Semua kategori bantuan BMTZ (tanpa pembatasan jenis) | Salah satu pilihan dari daftar kategori BMTZ | Nonaktif (latar abu) dengan teks bantu selama putusan belum Layak | "Pilih kategori bantuan." |
| 3 | Dasar keputusan | Dasar keputusan * | Teks (textarea) + penghitung karakter | Ya | 1 sampai 500 karakter | Tidak kosong; maksimal 500 karakter | Kosong; placeholder "Tuliskan dasar keputusan (1 sampai 500 karakter)" | "Dasar keputusan wajib diisi." |

Ketentuan tampilan field (Panduan UI 3.3): label di atas kolom berukuran 12 px, kolom wajib bertanda `*`, pesan galat tepat di bawah kolom yang bermasalah, dan keadaan kolom: normal, fokus (garis navy tebal), galat (garis merah plus pesan), hanya-baca (latar abu).

### Aksi

| Elemen | Jenis tombol (Panduan UI 3.2) | Perilaku |
| ------ | ----------------------------- | -------- |
| Simpan keputusan | Utama (navy), satu per layar | Menjalankan validasi; bila lolos dan putusan Layak, langsung menyimpan putusan, dasar, kategori, pemutus, dan waktu; bila putusan Tidak layak, meminta konfirmasi dahulu |
| Batal | Sekunder (garis navy) | Kembali ke antrean keputusan tanpa menyimpan |
| Tetapkan tidak layak (dialog konfirmasi) | Bahaya (merah) | Mengonfirmasi penyimpanan putusan Tidak layak |
| Batal (dialog konfirmasi) | Sekunder | Menutup dialog; isian tetap, belum tersimpan |

Urutan tombol dari kiri: aksi utama, lalu sekunder.

---

## 2. Field Tampilan Baca Saja (tidak dapat diubah)

| Kartu / Field | Isi yang ditampilkan | Contoh (sintetis) | Catatan |
| ------------- | -------------------- | ----------------- | ------- |
| Kartu Penilaian | Jumlah kriteria memenuhi, penilai, tanggal penilaian, asnaf | 2 dari 3 kriteria memenuhi; Petugas Contoh, 20/11/2026; asnaf Miskin | Kartu baca saja (badge "Hanya baca"); hanya peran berwenang |
| Kartu Survei | Pendamping survei, tanggal, jumlah foto dengan izin, catatan | Pendamping Contoh 1, 20/11/2026; foto 2 dengan izin; atap bocor di dua titik | Kartu baca saja; hanya peran berwenang |
| Pemutus (otomatis) | Akun pihak berwenang yang login | Pejabat Contoh | Hanya-baca (latar abu), diisi sistem (Panduan UI 3.3) |
| Waktu keputusan (otomatis) | Waktu saat Simpan keputusan | Sebelum disimpan: "Dicatat saat keputusan disimpan"; sesudahnya: 13/12/2026 10:15 | Hanya-baca; format dd/mm/yyyy dan jam 24 jam |
| Badge status pemohon | Status pemohon | Dinilai (oranye), Layak (hijau), Tidak layak (merah) | Teks selalu menyertai warna. Nama dan warna status perlu disepakati dengan pemilik Design System |

---

## 3. Field Otomatis oleh Sistem

| Field | Sumber | Aturan |
| ----- | ------ | ------ |
| Pemutus | Akun pihak berwenang yang login | Dicatat otomatis; tidak dapat diubah dari antarmuka (BR-07-05) |
| Waktu keputusan | Waktu server saat Simpan keputusan | Dicatat otomatis; tidak dapat diubah dari antarmuka (BR-07-05) |
| Status pemohon | Hasil putusan | Menjadi "Layak" atau "Tidak layak" setelah tersimpan (BR-07-02) |
| Masa berlaku | FR-VKPM-09 | Ditetapkan sistem hanya bila putusan Layak, dalam satu operasi dengan penyimpanan (BR-07-07) |
| Riwayat keputusan | Keputusan sebelumnya | Keputusan lama menjadi riwayat; yang terbaru berlaku; tidak dihapus (BR-07-06) |
| Catatan akses | FR-VKPM-11 | Setiap pembukaan data penerima pada layar ini dicatat (BR-07-08) |

---

## 4. Aturan Antarfield

| Kondisi | Perilaku |
| ------- | -------- |
| Putusan = Layak | Kategori bantuan aktif dan wajib; dasar wajib |
| Putusan = Tidak layak | Kategori bantuan nonaktif dan tidak diisi (nilai dikosongkan bila sebelumnya terpilih); dasar wajib |
| Putusan belum dipilih | Kategori bantuan nonaktif dengan teks bantu "Pilih putusan Layak terlebih dahulu"; Simpan tetap memunculkan "Pilih putusan." |
| Status pemohon bukan "Dinilai" | Tidak dapat diputuskan, kecuali keputusan baru dari tinjauan keberatan (FR-VKPM-08) |

---

## 5. Waktu dan Urutan Validasi

**Kapan validasi berjalan (Panduan UI bab 5):** saat pengguna meninggalkan kolom dan saat menekan Simpan keputusan. Isian pengguna tidak dihapus ketika terjadi galat. Isian yang belum valid ditandai setelah Simpan keputusan ditekan.

**Urutan saat Simpan keputusan:**

1. Peran = pihak berwenang? Bila tidak, tolak dengan 403 dan tampilkan halaman "Anda tidak memiliki akses".
2. Status pemohon = "Dinilai" (atau keputusan baru dari tinjauan keberatan)? Bila tidak, tolak.
3. Putusan terpilih? Bila tidak: "Pilih putusan."
4. Dasar keputusan terisi dan 1 sampai 500 karakter? Bila tidak: "Dasar keputusan wajib diisi."
5. Bila Putusan = Layak, kategori bantuan terpilih? Bila tidak: "Pilih kategori bantuan."
6. Bila ada galat pada langkah 3 sampai 5, tampilkan semua galat sekaligus di bawah kolom terkait dan kotak galat di atas isi halaman.
7. Bila Putusan = Tidak layak dan input valid, tampilkan dialog konfirmasi (menolak selalu meminta konfirmasi, Panduan UI bab 5). Bila dibatalkan, tidak ada yang tersimpan dan isian tetap.
8. Simpan putusan, riwayat, dan masa berlaku (bila Layak) sebagai satu operasi; bila gagal, batalkan semua.

---

## 6. Pesan Galat dan Sistem

| Situasi | Pesan | Sumber |
| ------- | ----- | ------ |
| Putusan belum dipilih | "Pilih putusan." (di bawah kolom) | SRS / FR-VKPM-07 |
| Dasar kosong | "Dasar keputusan wajib diisi." (di bawah kolom) | SRS / FR-VKPM-07 |
| Layak tanpa kategori | "Pilih kategori bantuan." (di bawah kolom) | SRS / FR-VKPM-07 |
| Ada galat isian saat simpan | Kotak galat di atas isi: "Data tidak dapat disimpan. Periksa isian yang bertanda merah." (tetap sampai ditutup atau diperbaiki) | Panduan UI 3.5 |
| Konfirmasi Tidak layak | Judul: "Tetapkan Keluarga Contoh A tidak layak?" Isi: "Pemohon akan ditetapkan sebagai tidak layak dengan dasar yang Anda isi. Keputusan tercatat bersama pemutus dan waktu, dan tidak dapat dihapus." Tombol: "Tetapkan tidak layak" dan "Batal" | Pola Panduan UI bab 5; teks (usulan) |
| Pengguna bukan pihak berwenang | Halaman "Anda tidak memiliki akses" (HTTP 403). Menu dan tombol keputusan disembunyikan bagi peran lain | Kode 403 dari SRS; teks Panduan UI bab 5 |
| Pemohon bukan berstatus "Dinilai" | "Pemohon ini tidak dapat diputuskan karena statusnya bukan Dinilai." | (usulan) |
| Penyimpanan gagal | Kotak galat: "Keputusan tidak dapat disimpan. Tidak ada perubahan yang tersimpan; coba lagi." | (usulan) |
| Penyimpanan berhasil | Kotak berhasil: "Keputusan tersimpan. Status pemohon menjadi Layak." (atau "Tidak layak"); hilang sendiri setelah beberapa detik | Panduan UI 3.5; teks (usulan) |
| Catatan kaki layar | "Sistem tidak memutuskan sendiri. Putusan tersimpan bersama pemutus, waktu, dan dasar." | SRS / FR-VKPM-07 |

---

## 7. Nilai Batas (Boundary) Dasar Keputusan

| Input | Hasil |
| ----- | ----- |
| Kosong (0 karakter) | Ditolak: "Dasar keputusan wajib diisi." |
| 1 karakter | Diterima |
| 500 karakter | Diterima |
| 501 karakter | Ditolak |

UI menampilkan penghitung karakter (mis. `0/500`) dan membatasi input pada 500 karakter. Input yang hanya berisi spasi diperlakukan sebagai kosong (usulan).

---

## 8. Format Tampilan (Panduan UI 3.6 dan bab 7)

| Data | Format |
| ---- | ------ |
| Tanggal | dd/mm/yyyy (mis. 20/11/2026) |
| Jam | 24 jam (mis. 10:15) |
| Aksi per baris tabel antrean | Tautan navy tebal di kolom paling kanan ("Putuskan") |
| Penamaan tombol | Kata kerja jelas; "Simpan keputusan", "Batal", "Kembali ke antrean" |
| Hasil pencarian antrean | Diperbarui setelah Enter atau pilih filter; menampilkan jumlah hasil |
| Antrean kosong | "Belum ada data" |

---

## 9. Hal yang Menunggu Konfirmasi

- Isi daftar kategori bantuan BMTZ (sistem menerima semuanya) dan nama pejabat pemutus.
- Pemisahan penilai dan pemutus (CR-01, Diusulkan) belum berlaku.
- Teks pesan bertanda (usulan) di atas.
- Posisi menu: FR menyebut menu "Penerima Manfaat", sedangkan Design System hanya memuat empat modul (Penghimpunan, Kanal dan Operasional, Keuangan dan Transparansi, Penyaluran dan Donatur). Mockup menaruhnya di "Penyaluran dan Donatur"; sesuaikan bila arsitek menetapkan lain.
- Nama dan warna badge status "Dinilai", "Layak", "Tidak layak" perlu disepakati dengan pemilik Design System.
