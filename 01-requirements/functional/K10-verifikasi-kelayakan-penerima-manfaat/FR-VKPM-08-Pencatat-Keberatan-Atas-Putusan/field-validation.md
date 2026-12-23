# Field Validation: FR-VKPM-08 Pencatatan Keberatan atas Keputusan

**Subsistem:** Verifikasi Kelayakan Penerima Manfaat (Kelompok 10), Modul K8, BMTZ
**Layar:** Keberatan, tab Keputusan (lihat `ui-mockup/`)
**Aktor:** Petugas verifikasi (mencatat); pihak berwenang (meninjau, menolak, menyetujui)
**Rujukan:** FR-VKPM-08, BR-08-01 s.d. BR-08-09 · Design System dan Panduan UI BMTZ v0.1 (draf) · Status: DRAF

> **[USULAN]** = belum ada pada mockup yang disetujui atau belum ditetapkan FR. Pesan bertanda **(usulan)** belum tertulis di SRS. Pesan **(Panduan UI)** mengikuti Design System dan Panduan UI BMTZ v0.1. Semua data contoh adalah data sintetis.

## Daftar screen

| Kode | Screen | Pengguna | File mockup |
| --- | --- | --- | --- |
| S-08-01 | Catat keberatan | Petugas verifikasi | ui-mockup/01-catat-keberatan.png |
| S-08-02 | Galat validasi | Petugas verifikasi | ui-mockup/02-catat-keberatan-galat.png |
| S-08-03 | Keberatan terlambat, peringatan [USULAN] | Petugas verifikasi | ui-mockup/03-catat-keberatan-terlambat.png |
| S-08-04 | Tinjauan keberatan | Pihak berwenang | ui-mockup/04-tinjauan-keberatan.png |
| S-08-05 | Keputusan atas keberatan terlambat [USULAN] | Pihak berwenang | ui-mockup/05-keberatan-terlambat-opsi.png |
| S-08-06 | Konfirmasi Tolak keberatan [USULAN] | Pihak berwenang | ui-mockup/06-konfirmasi-tolak.png |
| S-08-07 | Keberatan tersimpan | Petugas verifikasi | ui-mockup/07-keberatan-tersimpan.png |
| S-08-08 | Akses ditolak (403) | Peran tanpa hak | ui-mockup/08-akses-ditolak.png |

---

## 1. Field Input

Nomor pada kolom **No** sama dengan nomor penanda pada mockup. Penanda 5, 8, 11, dan 12 adalah tombol.

| No | Field | Label di UI | Komponen | Wajib | Panjang / Rentang | Format dan validasi | Default / keadaan awal | Pesan galat |
| -- | ----- | ----------- | -------- | ----- | ----------------- | ------------------- | ---------------------- | ----------- |
| 1 | Tanggal diterima | Tanggal diterima * | Tanggal | Ya | Tidak melewati hari ini | dd/mm/yyyy | Hari ini (usulan) | "Tanggal tidak boleh setelah hari ini." |
| 2 | Cara penerimaan | Diterima melalui * | Dropdown | Ya | Datang ke kantor, Telepon, Pesan, Lain | Salah satu pilihan | "Pilih cara penerimaan" | "Pilih cara penerimaan." |
| 3 | Alasan keberatan | Alasan keberatan * | Textarea + penghitung | Ya | 1 sampai 1000 karakter | Tidak kosong | Kosong, dengan placeholder | "Alasan wajib diisi." |
| 4 | Dicatat oleh [USULAN] | Dicatat oleh (otomatis) | Hanya-baca | Otomatis | - | Akun yang login | Petugas Contoh | - |
| 6 | Peninjau | Peninjau * | Dropdown | Ya | Daftar pihak berwenang | Salah satu pilihan | Belum dipilih (mockup: terisi contoh) | "Pilih peninjau." [USULAN] |
| 7 | Hasil tinjauan | Hasil tinjauan * | Radio | Ya | Putusan dipertahankan, Putusan diubah | Salah satu pilihan | Belum dipilih (mockup: terisi contoh) | "Pilih hasil tinjauan." |
| 9 | Opsi keberatan terlambat [USULAN] | Opsi pihak berwenang * | Radio | Bila terlambat | Tolak, Tidak ditolak | Salah satu pilihan | Belum dipilih (mockup: terisi contoh) | "Pilih tolak atau tidak ditolak" |
| 10 | Dasar penolakan [USULAN] | Dasar penolakan * | Textarea + penghitung | Bila Tolak | 1 sampai 500 karakter | Tidak kosong | Kosong; aktif hanya bila Tolak | "Dasar penolakan wajib diisi" |

Ketentuan tampilan field (Panduan UI 3.3): label 12 px di atas kolom, kolom wajib bertanda `*`, pesan galat tepat di bawah kolom, keadaan normal, fokus (garis navy tebal), galat (garis merah plus pesan), hanya-baca (latar abu).

### Aksi

Urutan dari kiri: aksi utama, lalu sekunder. Teks tombol berupa kata kerja. Satu tombol utama per kartu.

| Tombol | Jenis (warna) | Screen | Pengguna | Efek | Kondisi aktif |
| --- | --- | --- | --- | --- | --- |
| Catat keberatan | Utama (navy) | S-08-01 sampai S-08-03 | Petugas verifikasi | Menyimpan keberatan; status "Keberatan diajukan", atau "Menunggu persetujuan" bila terlambat; menulis riwayat | Keputusan sudah tersimpan |
| Batal | Sekunder (garis navy) | Semua screen formulir | Semua | Kembali tanpa menyimpan | Selalu |
| Simpan hasil tinjauan | Utama (navy) | S-08-04 | Pihak berwenang | Menyimpan hasil tinjauan, mengubah status, menulis riwayat | Status "Keberatan diajukan" atau sudah disetujui untuk ditinjau |
| Buat keputusan baru | Sekunder; nonaktif (abu) sampai Putusan diubah dipilih | S-08-04 | Pihak berwenang | Membuka layar Putuskan kelayakan (FR-VKPM-07) | Hasil tinjauan = Putusan diubah. Teks bantu menjelaskan alasan nonaktif |
| Tolak keberatan [USULAN] | Bahaya (merah), selalu minta konfirmasi | S-08-05, S-08-06 | Pihak berwenang | Menolak keberatan, mencatat dasar, riwayat | Opsi Tolak dipilih dan dasar terisi |
| Simpan pilihan [USULAN] | Utama (navy), menggantikan Tolak keberatan | S-08-05 | Pihak berwenang | Menyimpan opsi Tidak ditolak; status tetap Menunggu persetujuan | Opsi Tidak ditolak dipilih |
| Setujui untuk ditinjau [USULAN] | Sukses (hijau); nonaktif (abu) sebelum Tidak ditolak tersimpan | S-08-05 | Pihak berwenang | Melepas penahanan; keberatan masuk ke tinjauan | Opsi Tidak ditolak sudah tersimpan |
| Kembali ke beranda | Utama (navy) | S-08-08 | Semua | Kembali ke Beranda | Selalu |

---

## 2. Field Tampilan Baca Saja (tidak dapat diubah)

Kartu diberi badge **Hanya baca**, sama dengan FR-VKPM-07.

| Kartu / Field | Isi | Contoh (sintetis) | Catatan |
| ------------- | --- | ----------------- | ------- |
| Putusan | Keputusan tersimpan (FR-VKPM-07) | Tidak layak | Badge merah pada judul |
| Waktu keputusan | dd/mm/yyyy dan jam 24 jam | 13/12/2026 10:40 | Dicatat sistem (BR-07-05) |
| Pemutus | Akun pihak berwenang | Pejabat Contoh | |
| Dasar keputusan | Teks | Penghasilan di atas batas pada KR-01 | |
| Tanggal diterima, Diterima melalui, Dicatat oleh, Alasan keberatan | Keberatan tersimpan | 13/12/2026, Datang ke kantor, Petugas Contoh | S-08-04, S-08-05, S-08-07 |

---

## 3. Field Otomatis oleh Sistem

| Field | Sumber | Aturan |
| ----- | ------ | ------ |
| Dicatat oleh dan waktu pencatatan | Akun yang login, waktu server | Tidak dapat diubah dari antarmuka (usulan) |
| Status keberatan | Hasil pencatatan atau tinjauan | Lihat tabel status |
| Riwayat | Setiap perubahan | Satu operasi dengan penyimpanan (BR-08-08) |
| Masa berlaku | FR-VKPM-09 | Ditetapkan bila keputusan baru "Layak" (BR-07-07, BR-09-02) |
| Catatan akses | FR-VKPM-11 | Ditulis saat data penerima dibuka (BR-08-09) |

### Nilai status

Badge selalu berisi teks. Satu arti satu warna.

| Status | Arti | Badge | Dibuat oleh |
| --- | --- | --- | --- |
| Keberatan diajukan | Dalam batas waktu, menunggu tinjauan | Abu-biru (warna "Diajukan") | Catat keberatan |
| Menunggu persetujuan [USULAN] | Keberatan terlambat, ditahan | Oranye (warna "Menunggu") | Catat keberatan (terlambat) |
| Ditolak [USULAN] | Keberatan terlambat ditolak | Merah (warna "Ditolak") | Tolak keberatan |
| Putusan dipertahankan | Status kembali ke putusan semula | Mengikuti status putusan semula | Simpan hasil tinjauan |
| Putusan diubah | Keputusan baru berlaku; lama jadi riwayat | Mengikuti status keputusan baru | Simpan hasil tinjauan + FR-VKPM-07 |
| Tidak layak (penanda keputusan) | Putusan yang diajukan keberatan | Merah | FR-VKPM-07 |

Nama status baru dan pemetaan warna ini perlu disepakati dengan penyusun Design System sebelum dipakai (dokumen itu, bab 3.4 dan 10).

---

## 4. Aturan Antarfield

| Kondisi | Perilaku |
| ------- | -------- |
| Tanggal diterima melewati batas waktu pengajuan | Kotak peringatan tampil; simpan tetap diizinkan; status "Menunggu persetujuan" [USULAN] |
| Hasil tinjauan = Putusan diubah | Tombol Buat keputusan baru aktif |
| Opsi = Tolak | Dasar penolakan aktif dan wajib |
| Opsi = Tidak ditolak | Dasar penolakan nonaktif; tombol utama menjadi Simpan pilihan |
| Opsi Tidak ditolak belum tersimpan | Setujui untuk ditinjau nonaktif |
| Peran tidak berhak | Tombol disembunyikan; akses langsung menampilkan halaman 403 |

---

## 5. Waktu dan Urutan Validasi

**Kapan validasi berjalan (Panduan UI bab 5):** saat pengguna meninggalkan kolom dan saat menyimpan. Isian tidak dihapus ketika terjadi galat.

**Urutan saat menyimpan:**

1. Peran sesuai aksi? Bila tidak, tolak dengan 403.
2. Keputusan sudah tersimpan (pencatatan) atau status keberatan sesuai (tinjauan)? Bila tidak, tolak.
3. Semua field wajib valid? Bila tidak, tampilkan semua galat sekaligus di bawah kolom dan kotak galat di atas isi.
4. Bila aksi Tolak, tampilkan dialog konfirmasi. Batal tidak menyimpan apa pun.
5. Simpan data, status, dan riwayat (serta masa berlaku bila keputusan baru Layak) sebagai satu operasi; bila gagal, batalkan semua.

### Dialog konfirmasi [USULAN]

| Aksi | Judul | Isi | Tombol |
| --- | --- | --- | --- |
| Tolak keberatan | "Tolak keberatan Keluarga Contoh C?" | "Keberatan akan ditolak dengan dasar yang Anda isi. Keputusan "Tidak layak" tanggal 13/12/2026 tetap berlaku. Pilihan ini dicatat pada riwayat beserta nama dan waktunya." | Tolak keberatan (bahaya), Batal (sekunder) |

Kalimat konfirmasi wajib menyebut objeknya (nama penerima dan keputusan).

---

## 6. Pesan Galat dan Sistem

| Situasi | Pesan | Sumber |
| ------- | ----- | ------ |
| Ada galat isian saat simpan | "Data tidak dapat disimpan. Periksa isian yang bertanda merah." (tetap sampai ditutup atau diperbaiki) | Panduan UI 3.5 |
| Keberatan terlambat saat dicatat | "Keberatan diterima melewati batas waktu pengajuan. Keberatan tetap dapat dicatat dan akan ditahan dengan status Menunggu persetujuan." | [USULAN] |
| Membuka keberatan ditahan | "Keberatan ini melewati batas waktu pengajuan dan ditahan. Keputusan lama tetap berlaku." | [USULAN] |
| Berhasil | "Keberatan tersimpan." / "Hasil tinjauan tersimpan." / "Keberatan ditolak." (hilang sendiri) | (usulan) |
| Penyimpanan gagal | "Data tidak dapat disimpan. Tidak ada perubahan yang tersimpan; coba lagi." | (usulan) |
| Peran tidak berhak | Halaman "Anda tidak memiliki akses" (HTTP 403): "Halaman Tinjauan keberatan hanya dapat dibuka oleh pihak berwenang. Hubungi administrator bila Anda memerlukan akses." | Panduan UI bab 5; teks (usulan) |

---

## 7. Nilai Batas (Boundary)

| Field | Input | Hasil |
| ----- | ----- | ----- |
| Alasan keberatan | Kosong | Ditolak: "Alasan wajib diisi." |
| Alasan keberatan | 1 atau 1000 karakter | Diterima |
| Alasan keberatan | 1001 karakter | Ditolak (input dibatasi 1000) |
| Dasar penolakan | Kosong | Ditolak: "Dasar penolakan wajib diisi" |
| Dasar penolakan | 1 atau 500 karakter | Diterima |
| Dasar penolakan | 501 karakter | Ditolak (input dibatasi 500) |
| Tanggal diterima | Hari ini | Diterima |
| Tanggal diterima | Besok | Ditolak: "Tanggal tidak boleh setelah hari ini." |

Input yang hanya berisi spasi diperlakukan sebagai kosong (usulan).

---

## 8. Format Tampilan (Panduan UI 3.6 dan bab 7)

| Data | Format |
| ---- | ------ |
| Tanggal | dd/mm/yyyy |
| Jam | 24 jam |
| Penamaan tombol | Kata kerja jelas; urutan aksi utama lalu sekunder |

## 9. Aturan Bisnis, Akses, dan Perilaku

| Kode | Aturan | Hasil bila dilanggar |
| --- | --- | --- |
| VAL-08-01 | Keberatan hanya atas keputusan yang sudah tersimpan (BR-08-01) | Tombol Catat keberatan tidak tersedia |
| VAL-08-02 | Hanya petugas verifikasi mencatat keberatan; hanya pihak berwenang menyimpan hasil tinjauan dan memilih opsi (BR-08-02) | Tombol disembunyikan untuk peran lain; halaman dibuka langsung menampilkan "Anda tidak memiliki akses"; permintaan langsung ditolak dengan 403 |
| VAL-08-03 | Hasil tinjauan hanya dua pilihan (BR-08-03) | "Pilih hasil tinjauan." |
| VAL-08-04 | Putusan diubah selalu membuat keputusan baru; keputusan lama tidak dihapus (BR-08-04) | Keputusan lama tetap dapat dilihat |
| VAL-08-05 | Keberatan terlambat memicu peringatan, tidak menolak otomatis (BR-08-06) | Peringatan tampil; tersimpan berstatus Menunggu persetujuan |
| VAL-08-06 | Pencatatan, perubahan status, dan riwayat satu operasi (BR-08-08, NFR-S7) | Bila gagal, tidak ada yang tersimpan |
| VAL-08-07 | Pembukaan data penerima dicatat pada catatan akses (BR-08-09, FR-VKPM-11) | Entri akses ditulis |
| VAL-08-08 | Validasi dijalankan saat pengguna meninggalkan kolom dan saat menyimpan; isian pengguna tidak dihapus saat galat | Kolom ditandai merah dengan pesan tepat di bawahnya |
| VAL-08-09 | Aksi Tolak selalu meminta konfirmasi yang menyebut objeknya | Tanpa konfirmasi, penolakan tidak diproses |

---

## 10. Hal yang Menunggu Konfirmasi

- Angka batas waktu pengajuan keberatan dan jalur tinjauan.
- Apakah tanggal diterima boleh lebih awal dari tanggal keputusan.
- Perlakuan masa berlaku bila "Layak" diubah menjadi "Tidak layak".
- Persetujuan elemen [USULAN] dan teks pesan (usulan).
- Posisi menu dan nama tab mengikuti FR-VKPM-07; nama dan warna badge status perlu disepakati dengan pemilik Design System.
- Pelaksana T-07.
