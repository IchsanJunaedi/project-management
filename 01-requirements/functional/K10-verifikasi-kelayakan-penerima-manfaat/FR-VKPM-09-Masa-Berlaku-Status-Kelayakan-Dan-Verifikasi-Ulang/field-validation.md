# Field Validation: FR-VKPM-09 Masa Berlaku Status Kelayakan dan Verifikasi Ulang

**Subsistem:** Verifikasi Kelayakan Penerima Manfaat (Kelompok 10), Modul K8, BMTZ
**Layar:** Masa berlaku dan verifikasi ulang, tab Verifikasi ulang (lihat `ui-mockup/`)
**Aktor:** Pihak berwenang (mengubah pengaturan); petugas verifikasi (menugaskan survei ulang)
**Rujukan:** FR-VKPM-09, BR-09-01 s.d. BR-09-09 · Design System dan Panduan UI BMTZ v0.1 (draf) · Status: DRAF

> Pesan bertanda **(usulan)** belum tertulis di SRS dan perlu dikonfirmasi. Pesan bertanda **(Panduan UI)** mengikuti Design System dan Panduan UI BMTZ v0.1. Validasi rentang diperiksa di server (BR-09-07); validasi di klien hanya membantu pengguna. Semua data contoh adalah data sintetis.

---

## 1. Field Input (diisi pihak berwenang, formulir Pengaturan masa berlaku)

| No | Field | Label di UI | Komponen | Wajib | Panjang / Rentang | Format dan validasi | Default / keadaan awal | Pesan galat |
| -- | ----- | ----------- | -------- | ----- | ----------------- | ------------------- | ---------------------- | ----------- |
| 1 | Lama berlaku | Lama berlaku (bulan) * | Isian angka | Ya | 1 sampai 60 | Bilangan bulat; hanya angka | 12 (patokan) | "Lama berlaku harus 1 sampai 60 bulan." |
| 2 | Peringatan sebelum jatuh tempo | Peringatan sebelum jatuh tempo (hari) * | Isian angka | Ya | 0 sampai 180 | Bilangan bulat; hanya angka | 30 (patokan) | "Isi 0 sampai 180 hari." |

Nomor pada kolom **No** sama dengan nomor penanda pada mockup (penanda 3 adalah tombol Simpan pengaturan).

Isian kosong, huruf, desimal, atau angka negatif (usulan): ditolak dengan pesan galat field yang sama, karena semuanya berarti nilai bukan bilangan bulat dalam rentang.

Ketentuan tampilan field (Panduan UI 3.3): label di atas kolom berukuran 12 px, kolom wajib bertanda `*`, pesan galat tepat di bawah kolom yang bermasalah, dan keadaan kolom: normal, fokus (garis navy tebal), galat (garis merah plus pesan), hanya-baca (latar abu). Teks bantu di bawah kolom saat tidak galat: "Isi 1 sampai 60 bulan (patokan 12)." dan "Isi 0 sampai 180 hari (patokan 30)."

### Aksi

| Elemen | Jenis tombol (Panduan UI 3.2) | Perilaku |
| ------ | ----------------------------- | -------- |
| Simpan pengaturan | Utama (navy), satu per kartu | Menjalankan validasi; bila lolos, menyimpan lama berlaku dan peringatan lalu menampilkan kotak berhasil |
| Batal | Sekunder (garis navy) | Membatalkan perubahan; isian kembali ke nilai tersimpan tanpa menyimpan (usulan) |
| Tugaskan survei ulang | Tautan navy tebal di kolom Aksi (Panduan UI 3.6) | Membuka FR-VKPM-01 untuk penerima pada baris; hanya muncul pada status Jatuh tempo atau Perlu verifikasi ulang |
| Kembali ke beranda | Utama (navy), pada halaman akses ditolak | Kembali ke Beranda |

Urutan tombol dari kiri: aksi utama, lalu sekunder.

---

## 2. Field Tampilan Baca Saja (tidak dapat diubah)

| Kartu / Field | Isi yang ditampilkan | Contoh (sintetis) | Catatan |
| ------------- | -------------------- | ----------------- | ------- |
| Kartu "Jatuh tempo 30 hari ke depan" | Jumlah penerima Layak dalam rentang peringatan | 3 | Angka 30 mengikuti nilai peringatan yang tersimpan |
| Kartu "Sudah lewat masa berlaku" | Jumlah penerima berstatus Perlu verifikasi ulang | 1 | Harus sama dengan rekap FR-VKPM-10 |
| Kolom Penerima | Nama penerima | Keluarga Contoh E | Hanya penerima yang berstatus Layak atau sedang melewati masa berlaku |
| Kolom Layak sejak | Tanggal keputusan Layak | 10/11/2025 | dd/mm/yyyy |
| Kolom Berlaku sampai | Tanggal keputusan + lama berlaku | 10/11/2026 | dd/mm/yyyy; dihitung sistem (BR-09-02) |
| Kolom Status | Badge status masa berlaku | Perlu verifikasi ulang (oranye) | Lihat tabel status di bawah; teks selalu menyertai warna |
| Kolom Aksi | Tautan atau tanda "-" | Tugaskan survei ulang | "-" bila status Berlaku |

### Nilai status

| Status | Kondisi | Badge (palet design system) |
| ------ | ------- | --------------------------- |
| Berlaku | Hari ini di luar rentang peringatan sebelum tanggal berakhir | Hijau (arti sukses), sama dengan "Layak" di FR-VKPM-07 |
| Jatuh tempo N hari | Hari ini dalam rentang peringatan sebelum tanggal berakhir, termasuk hari jatuh tempo tepat (BR-09-03) | Oranye (arti menunggu/perlu perhatian), sama dengan "Dinilai" di FR-VKPM-07 |
| Perlu verifikasi ulang | Tanggal berakhir terlewati tanpa verifikasi ulang (BR-09-04) | Oranye (arti perlu perhatian) |

Nama dan warna badge status perlu disepakati dengan pemilik Design System (bab 3.4 dan 10 poin 4).

---

## 3. Field Otomatis oleh Sistem

| Field | Sumber | Aturan |
| ----- | ------ | ------ |
| Masa berlaku | Keputusan "Layak" (FR-VKPM-07) | Hanya status Layak yang memiliki masa berlaku (BR-09-01) |
| Tanggal berakhir | Tanggal keputusan + lama berlaku | Dihitung otomatis saat keputusan Layak disimpan; contoh 10/11/2026 menjadi 10/11/2027 (BR-09-02) |
| Daftar jatuh tempo | Tanggal berakhir dan nilai peringatan | Penerima tampil bila hari ini berada dalam rentang peringatan sebelum tanggal berakhir (BR-09-03) |
| Status Perlu verifikasi ulang | Pergantian hari | Otomatis bila tanggal berakhir terlewati tanpa verifikasi ulang; bukan penetapan kelayakan (BR-09-04) |
| Penugasan survei ulang | Tindakan petugas | Tidak pernah ditugaskan otomatis oleh sistem (BR-09-05) |
| Riwayat masa berlaku | Masa berlaku sebelumnya | Masa lama menjadi riwayat; masa baru dihitung dari keputusan baru; tidak dihapus (BR-09-06) |
| Pengiriman ke Kelompok 9 | Tanggal berakhir dan status | Dikirim lewat API FR-VKPM-12 (BR-09-09) |

---

## 4. Aturan Antarfield

| Kondisi | Perilaku |
| ------- | -------- |
| Lama berlaku dan peringatan | Dua field berdiri sendiri; keduanya wajib; tidak ada field yang menonaktifkan field lain |
| Status penerima = Layak | Memiliki masa berlaku (tanggal mulai dan tanggal berakhir) |
| Status penerima bukan Layak | Tidak memiliki masa berlaku dan tidak tampil pada tabel |
| Status = Jatuh tempo atau Perlu verifikasi ulang | Aksi "Tugaskan survei ulang" tampil |
| Status = Berlaku | Aksi tidak tampil (tanda "-") |
| Peran = Petugas | Formulir Pengaturan masa berlaku disembunyikan; kartu, tabel, dan aksi tetap tampil |
| Keputusan baru Layak disimpan setelah survei ulang | Masa berlaku dihitung ulang dari keputusan baru; masa lama menjadi riwayat |

---

## 5. Waktu dan Urutan Validasi

**Kapan validasi berjalan (Panduan UI bab 5):** saat pengguna meninggalkan kolom dan saat menekan Simpan pengaturan. Isian pengguna tidak dihapus ketika terjadi galat. Isian yang belum valid ditandai setelah Simpan pengaturan ditekan.

**Urutan saat Simpan pengaturan:**

1. Peran = pihak berwenang? Bila tidak, tolak dengan 403 dan tampilkan halaman "Anda tidak memiliki akses".
2. Lama berlaku terisi, bilangan bulat, 1 sampai 60? Bila tidak: "Lama berlaku harus 1 sampai 60 bulan."
3. Peringatan terisi, bilangan bulat, 0 sampai 180? Bila tidak: "Isi 0 sampai 180 hari."
4. Bila ada galat pada langkah 2 dan 3, tampilkan semua galat sekaligus di bawah kolom terkait dan kotak galat di atas isi halaman.
5. Bila valid, simpan pengaturan; tampilkan kotak berhasil.

**Penetapan atau perhitungan ulang masa berlaku** dan penulisan riwayat dilakukan sebagai satu operasi; bila gagal, semua perubahan dibatalkan (BR-09-08, NFR-S7).

---

## 6. Pesan Galat dan Sistem

| Situasi | Pesan | Sumber |
| ------- | ----- | ------ |
| Lama berlaku di luar 1 sampai 60 | "Lama berlaku harus 1 sampai 60 bulan." (di bawah kolom) | SRS / FR-VKPM-09 |
| Peringatan di luar 0 sampai 180 | "Isi 0 sampai 180 hari." (di bawah kolom) | SRS / FR-VKPM-09 |
| Ada galat isian saat simpan | Kotak galat di atas isi: "Data tidak dapat disimpan. Periksa isian yang bertanda merah." (tetap sampai ditutup atau diperbaiki) | Panduan UI 3.5 |
| Penyimpanan berhasil | Kotak berhasil: "Pengaturan masa berlaku tersimpan." (hilang sendiri setelah beberapa detik) | Panduan UI 3.5; teks (usulan) |
| Penyimpanan gagal | Kotak galat: "Pengaturan tidak dapat disimpan. Tidak ada perubahan yang tersimpan; coba lagi." | (usulan) |
| Pengguna bukan pihak berwenang | Halaman "Anda tidak memiliki akses" (HTTP 403): "Pengaturan masa berlaku hanya dapat diubah oleh pihak berwenang. Hubungi administrator bila Anda memerlukan akses." Menu dan formulir pengaturan disembunyikan bagi peran lain | Kode 403 dari SRS; teks mengikuti pola FR-VKPM-07 (usulan) |
| Tabel tanpa baris | "Belum ada data" | Panduan UI 4.3 |
| Kotak informasi di atas formulir | "Setelah survei ulang selesai, keputusan baru dibuat lewat tab Keputusan (FR-VKPM-07). Masa berlaku lama tersimpan sebagai riwayat." | BR-09-06; teks (usulan) |
| Catatan kaki layar | "Sistem tidak menugaskan survei ulang sendiri. Penugasan dilakukan petugas lewat FR-VKPM-01." | BR-09-05 |

---

## 7. Nilai Batas (Boundary)

| Field | Input | Hasil |
| ----- | ----- | ----- |
| Lama berlaku | 0 | Ditolak: "Lama berlaku harus 1 sampai 60 bulan." |
| Lama berlaku | 1 | Diterima |
| Lama berlaku | 12 | Diterima (patokan) |
| Lama berlaku | 60 | Diterima |
| Lama berlaku | 61 | Ditolak |
| Peringatan | -1 | Ditolak: "Isi 0 sampai 180 hari." |
| Peringatan | 0 | Diterima |
| Peringatan | 30 | Diterima (patokan) |
| Peringatan | 180 | Diterima |
| Peringatan | 181 | Ditolak |
| Daftar jatuh tempo | Sisa 30 hari | Tampil |
| Daftar jatuh tempo | Sisa 31 hari | Belum tampil (Berlaku) |
| Daftar jatuh tempo | Hari jatuh tempo tepat | Tampil sebagai jatuh tempo |
| Status karena waktu | Hari berganti setelah tanggal berakhir | Perlu verifikasi ulang (bergantung konfirmasi batas hari terakhir) |

Metode verifikasi: uji dengan tanggal sistem dimajukan (SRS Bab 4).

---

## 8. Format Tampilan (Panduan UI 3.6 dan bab 7)

| Data | Format |
| ---- | ------ |
| Tanggal | dd/mm/yyyy (mis. 10/11/2026) |
| Angka kartu | Bilangan bulat |
| Aksi per baris tabel | Tautan navy tebal di kolom paling kanan ("Tugaskan survei ulang") |
| Penamaan tombol | Kata kerja jelas; "Simpan pengaturan", "Batal", "Kembali ke beranda" |
| Hasil pencarian tabel | Diperbarui setelah Enter atau pilih filter; menampilkan jumlah hasil (pola Panduan UI 4.3; usulan) |
| Tabel kosong | "Belum ada data" |
| Halaman panjang | Tabel lebih dari 20 baris dibagi halaman |

---

## 9. Hal yang Menunggu Konfirmasi

- Apakah tanggal berakhir termasuk hari berlaku (batas hari terakhir).
- Pengingat lewat kanal di luar aplikasi (CR-02) tidak termasuk FR ini sampai disetujui.
- Efek perubahan pengaturan: FR menulis "tanggal keputusan + 12 bulan"; perlu dipastikan angka itu mengikuti nilai tersimpan pada formulir dan apakah hanya berlaku untuk keputusan berikutnya.
- Jalur keputusan baru setelah survei ulang: FR-VKPM-07 hanya memutuskan pemohon berstatus "Dinilai" (atau keputusan baru dari keberatan, FR-VKPM-08). Perlu dipastikan survei ulang diikuti penilaian ulang (FR-VKPM-05), serta perlakuan masa berlaku lama bila keputusan baru "Tidak layak".
- Teks pesan bertanda (usulan) di atas, termasuk pesan untuk isian kosong dan non-angka.
- Posisi menu: mockup mengikuti FR-VKPM-07 (Penyaluran dan Donatur). Sesuaikan bila arsitek menetapkan lain.
- Nama dan warna badge status "Berlaku", "Jatuh tempo N hari", dan "Perlu verifikasi ulang" perlu disepakati dengan pemilik Design System.
- Baris pencarian dan filter tabel mengikuti Panduan UI 4.3 dan tidak disebut di FR.
