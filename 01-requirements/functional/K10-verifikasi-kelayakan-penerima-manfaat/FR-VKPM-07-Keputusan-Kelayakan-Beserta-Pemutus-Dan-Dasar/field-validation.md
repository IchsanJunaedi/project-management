# Field Validation: FR-VKPM-07 Keputusan Kelayakan beserta Pemutus dan Dasar

**Subsistem:** Verifikasi Kelayakan Penerima Manfaat (Kelompok 10), Modul K8, BMTZ
**Layar:** Putuskan kelayakan (lihat `ui-mockup/`)
**Aktor:** Pihak berwenang
**Rujukan:** FR-VKPM-07, BR-07-01 s.d. BR-07-08 · Status: DRAF

> Pesan galat bertanda **(usulan)** belum tertulis di SRS dan perlu dikonfirmasi.

---

## 1. Field Input (diisi pihak berwenang)

| No | Field | Label di UI | Tipe | Wajib | Panjang / Rentang | Format dan validasi | Default | Pesan galat |
| -- | ----- | ----------- | ---- | ----- | ----------------- | ------------------- | ------- | ----------- |
| 1 | Putusan | Putusan | Pilihan (radio) | Ya | Layak, Tidak layak | Salah satu pilihan | Belum dipilih | "Pilih putusan." |
| 2 | Kategori bantuan | Kategori bantuan | Pilihan (dropdown) | Ya, bila Putusan = Layak | Semua kategori bantuan BMTZ (tanpa pembatasan jenis) | Salah satu pilihan dari daftar kategori BMTZ | Belum dipilih; nonaktif bila Putusan belum dipilih atau Tidak layak | "Pilih kategori bantuan." |
| 3 | Dasar keputusan | Dasar keputusan | Teks (textarea) | Ya | 1 sampai 500 karakter | Tidak kosong; panjang maksimal 500 karakter | Kosong | "Dasar keputusan wajib diisi." |

### Aksi

| Elemen | Jenis | Perilaku |
| ------ | ----- | -------- |
| Simpan keputusan | Tombol | Menjalankan validasi; bila lolos, menyimpan putusan, dasar, kategori, pemutus, dan waktu |
| Batal / Kembali | Tombol | Kembali ke antrean keputusan tanpa menyimpan (usulan) |

---

## 2. Field Tampilan Baca Saja (tidak dapat diubah)

| Kartu | Isi yang ditampilkan | Contoh (sintetis) | Catatan |
| ----- | -------------------- | ----------------- | ------- |
| Penilaian | Jumlah kriteria memenuhi, penilai, tanggal penilaian, asnaf | 2 dari 3 kriteria memenuhi; Petugas Contoh, 20/11/2026; asnaf Miskin | Kartu baca saja; hanya peran berwenang |
| Survei | Pendamping survei, tanggal, jumlah foto dengan izin, catatan | Pendamping Contoh 1, 20/11/2026; foto 2 dengan izin; atap bocor di dua titik | Kartu baca saja; hanya peran berwenang |
| Penanda status | Status pemohon | Dinilai | Berubah menjadi Layak / Tidak layak setelah disimpan |

---

## 3. Field Otomatis oleh Sistem (bukan input pengguna)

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
| Putusan belum dipilih | Kategori bantuan nonaktif (usulan); Simpan tetap memunculkan "Pilih putusan." |
| Status pemohon bukan "Dinilai" | Tidak dapat diputuskan, kecuali keputusan baru dari tinjauan keberatan (FR-VKPM-08) |

---

## 5. Urutan Validasi saat Simpan keputusan

1. Peran = pihak berwenang? Bila tidak, tolak dengan 403.
2. Status pemohon = "Dinilai" (atau keputusan baru dari tinjauan keberatan)? Bila tidak, tolak.
3. Putusan terpilih? Bila tidak: "Pilih putusan."
4. Dasar keputusan terisi dan 1 sampai 500 karakter? Bila tidak: "Dasar keputusan wajib diisi."
5. Bila Putusan = Layak, kategori bantuan terpilih? Bila tidak: "Pilih kategori bantuan."
6. Simpan putusan, riwayat, dan masa berlaku (bila Layak) sebagai satu operasi; bila gagal, batalkan semua.

Pesan galat ditampilkan di dekat field terkait; semua galat field yang gagal ditampilkan sekaligus.

---

## 6. Pesan Galat dan Sistem

| Situasi | Pesan | Sumber |
| ------- | ----- | ------ |
| Putusan belum dipilih | "Pilih putusan." | SRS / FR-VKPM-07 |
| Dasar kosong | "Dasar keputusan wajib diisi." | SRS / FR-VKPM-07 |
| Layak tanpa kategori | "Pilih kategori bantuan." | SRS / FR-VKPM-07 |
| Pengguna bukan pihak berwenang | Akses ditolak (HTTP 403). Teks: "Anda tidak memiliki akses ke layar ini." | Kode 403 dari SRS; teks (usulan) |
| Pemohon bukan berstatus "Dinilai" | "Pemohon ini tidak dapat diputuskan karena statusnya bukan Dinilai." | (usulan) |
| Penyimpanan gagal | "Keputusan gagal disimpan. Tidak ada perubahan yang tersimpan. Coba lagi." | (usulan) |
| Penyimpanan berhasil | "Keputusan tersimpan." | (usulan) |
| Catatan kaki layar | "Sistem tidak memutuskan sendiri. Putusan tersimpan bersama pemutus, waktu, dan dasar." | SRS / FR-VKPM-07 |

---

## 7. Nilai Batas (Boundary) Dasar Keputusan

| Input | Hasil |
| ----- | ----- |
| Kosong (0 karakter) | Ditolak: "Dasar keputusan wajib diisi." |
| 1 karakter | Diterima |
| 500 karakter | Diterima |
| 501 karakter | Ditolak |

Usulan: UI menampilkan penghitung karakter (mis. `0/500`) dan membatasi input pada 500 karakter. Input yang hanya berisi spasi diperlakukan sebagai kosong (usulan).

---

## 8. Hal yang Menunggu Konfirmasi

- Isi daftar kategori bantuan BMTZ (sistem menerima semuanya) dan nama pejabat pemutus.
- Pemisahan penilai dan pemutus (CR-01, Diusulkan) belum berlaku.
- Teks pesan bertanda (usulan) di atas.
