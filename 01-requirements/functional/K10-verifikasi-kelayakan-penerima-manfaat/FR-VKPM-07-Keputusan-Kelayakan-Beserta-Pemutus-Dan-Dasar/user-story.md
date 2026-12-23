# User Story: FR-VKPM-07 Keputusan Kelayakan beserta Pemutus dan Dasar

**Subsistem:** Verifikasi Kelayakan Penerima Manfaat (Kelompok 10), Modul K8, Baitulmal Tazkia (BMTZ)
**Penulis:** Muhammad Rizqy Nur Ramadhani
**Rujukan:** FR-VKPM-07 · SRS Verifikasi Kelayakan Penerima Manfaat v2.0 (draf), 18 November 2026 · Design System dan Panduan UI BMTZ v0.1 (draf), 11 November 2026 · Status: DRAF
**Modul / Prioritas:** M4 Keputusan dan keberatan · Must
**Aktor:** Pihak berwenang
**Task / Use case:** T-05 · UC-07 Memutuskan kelayakan
**Terkait:** FR-VKPM-05 (penilaian), FR-VKPM-06 (asnaf), FR-VKPM-08 (keberatan), FR-VKPM-09 (masa berlaku), FR-VKPM-11 (hak akses)

> Semua data contoh adalah data sintetis.

---

## Ringkasan Kebutuhan

Sebagai **pihak berwenang**, saya ingin menetapkan pemohon **layak** atau **tidak layak** beserta dasar keputusan dan (bila layak) kategori bantuan, agar keputusan kelayakan penerima manfaat BMTZ tercatat, dapat dipertanggungjawabkan, dan tidak ditetapkan otomatis oleh sistem.

---

## Daftar User Story

### US-07-01: Melihat antrean keputusan

**Sebagai** pihak berwenang,
**saya ingin** membuka pemohon dari antrean keputusan (pemohon berstatus "Dinilai"),
**agar** saya dapat memilih pemohon yang siap diputuskan.

**Acceptance criteria**
- **Given** saya login sebagai pihak berwenang, **When** saya membuka tab **Keputusan**, **Then** sistem menampilkan antrean pemohon berstatus "Dinilai".
- **Given** pemohon tidak berstatus "Dinilai", **When** saya mencoba memutuskannya, **Then** sistem tidak mengizinkan, kecuali keputusan baru dari tinjauan keberatan (FR-VKPM-08).
- **Given** antrean tampil, **When** saya mencari atau memilih filter lalu menekan Enter, **Then** tabel diperbarui dan jumlah hasil ditampilkan; bila kosong, tampil "Belum ada data" (Panduan UI 4.3).

---

### US-07-02: Meninjau penilaian dan survei sebelum memutuskan

**Sebagai** pihak berwenang,
**saya ingin** melihat ringkasan hasil penilaian dan hasil survei pemohon dalam kartu baca saja pada layar keputusan,
**agar** keputusan saya didasarkan pada data yang sudah diverifikasi tanpa berpindah layar.

**Acceptance criteria**
- **Given** saya membuka pemohon dari antrean, **When** layar "Putuskan kelayakan" tampil, **Then** kartu **Penilaian** (jumlah kriteria memenuhi, penilai, tanggal, asnaf) dan kartu **Survei** (pendamping, tanggal, foto dengan izin, catatan) tampil dan tidak dapat diubah.
- **Given** saya membuka data penerima pada layar ini, **When** layar tampil, **Then** pembukaan itu tercatat pada catatan akses (BR-07-08, FR-VKPM-11).

---

### US-07-03: Memutuskan pemohon layak

**Sebagai** pihak berwenang,
**saya ingin** memilih putusan "Layak", mengisi dasar keputusan, dan memilih kategori bantuan apa pun dari daftar kategori BMTZ,
**agar** pemohon berstatus "Layak" dan dapat menerima bantuan sesuai kategori yang saya tetapkan.

**Acceptance criteria**
- **Given** pemohon berstatus "Dinilai", **When** saya memilih "Layak", mengisi dasar, memilih kategori "Pendidikan", lalu menekan **Simpan keputusan**, **Then** status menjadi "Layak" dan putusan, dasar, kategori, pemutus, dan waktu tersimpan.
- **Given** saya memilih "Layak", **When** saya membuka daftar kategori bantuan, **Then** semua kategori bantuan BMTZ dapat dipilih tanpa pembatasan jenis (BR-07-04).
- **Given** saya memilih "Layak" tanpa kategori, **When** saya menyimpan, **Then** sistem menolak dengan pesan "Pilih kategori bantuan."
- **Given** keputusan "Layak" berhasil disimpan, **Then** sistem menetapkan masa berlaku melalui FR-VKPM-09 dan menampilkan kotak berhasil "Keputusan tersimpan. Status pemohon menjadi Layak."

---

### US-07-04: Memutuskan pemohon tidak layak

**Sebagai** pihak berwenang,
**saya ingin** memutuskan pemohon "Tidak layak" beserta dasarnya tanpa perlu memilih kategori bantuan,
**agar** penolakan tercatat jelas dengan alasannya.

**Acceptance criteria**
- **Given** saya memilih "Tidak layak", **When** layar diperbarui, **Then** kolom kategori bantuan tidak aktif dan tidak wajib.
- **Given** saya memilih "Tidak layak" dan mengisi dasar, **When** saya menekan **Simpan keputusan**, **Then** sistem meminta konfirmasi dengan kalimat yang menyebut pemohon ("Tetapkan Keluarga Contoh A tidak layak?") karena menolak selalu meminta konfirmasi (Panduan UI bab 5).
- **Given** dialog konfirmasi tampil, **When** saya menekan **Tetapkan tidak layak**, **Then** status pemohon menjadi "Tidak layak"; **When** saya menekan **Batal**, **Then** tidak ada yang tersimpan dan isian tetap.
- **Given** saya memilih "Tidak layak" tanpa dasar, **When** saya menyimpan, **Then** sistem menolak dan meminta dasar ("Dasar keputusan wajib diisi.").

---

### US-07-05: Mewajibkan dasar keputusan

**Sebagai** pihak berwenang,
**saya ingin** sistem mewajibkan dasar keputusan (1 sampai 500 karakter) untuk putusan layak maupun tidak layak,
**agar** setiap keputusan dapat dipertanggungjawabkan.

**Acceptance criteria**
- **Given** dasar kosong, **When** saya menyimpan, **Then** ditolak dengan "Dasar keputusan wajib diisi."
- **Given** dasar 500 karakter, **When** saya menyimpan, **Then** diterima.
- **Given** dasar 501 karakter, **When** saya menyimpan, **Then** ditolak.
- **Given** ada isian yang tidak valid, **When** saya meninggalkan kolom atau menekan Simpan, **Then** pesan galat tampil tepat di bawah kolom, kotak "Data tidak dapat disimpan. Periksa isian yang bertanda merah." tampil di atas isi, dan isian saya tidak dihapus.

---

### US-07-06: Keputusan hanya dibuat oleh manusia

**Sebagai** pengelola BMTZ,
**saya ingin** status "Layak" hanya berubah lewat tindakan pihak berwenang,
**agar** tidak ada penetapan kelayakan otomatis, sekalipun seluruh kriteria terpenuhi.

**Acceptance criteria**
- **Given** pemohon berstatus "Dinilai" dan seluruh kriteria terpenuhi, **When** tidak ada pihak berwenang yang memutuskan, **Then** status tetap "Dinilai" (BR-07-02).
- Catatan kaki layar menampilkan: "Sistem tidak memutuskan sendiri. Putusan tersimpan bersama pemutus, waktu, dan dasar."

---

### US-07-07: Pencatatan pemutus dan waktu otomatis

**Sebagai** auditor/pengelola BMTZ,
**saya ingin** akun pemutus dan waktu keputusan tercatat otomatis oleh sistem dan tidak dapat diubah dari antarmuka,
**agar** jejak keputusan dapat ditelusuri dan dipercaya.

**Acceptance criteria**
- **Given** keputusan tersimpan, **Then** akun pemutus dan waktu keputusan terisi otomatis (BR-07-05).
- Tidak ada kolom input untuk pemutus atau waktu pada layar; keduanya hanya ditampilkan baca saja setelah tersimpan.

---

### US-07-08: Riwayat keputusan dan keputusan baru setelah keberatan

**Sebagai** pihak berwenang,
**saya ingin** membuat keputusan baru setelah tinjauan keberatan melalui layar yang sama, dengan keputusan lama tetap tersimpan sebagai riwayat,
**agar** perubahan putusan transparan dan tidak ada data keputusan yang hilang.

**Acceptance criteria**
- **Given** ada tinjauan keberatan (FR-VKPM-08), **When** saya menyimpan keputusan baru (mis. "Tidak layak"), **Then** kedua keputusan tercatat, yang terbaru berlaku, yang lama menjadi riwayat (BR-07-06).
- Keputusan tidak dapat dihapus dari antarmuka.

---

### US-07-09: Pembatasan akses

**Sebagai** pengelola BMTZ,
**saya ingin** hanya peran pihak berwenang yang dapat membuka layar dan menyimpan keputusan,
**agar** data penerima dan keputusan kelayakan terlindungi.

**Acceptance criteria**
- **Given** pengguna bukan pihak berwenang, **When** membuka layar atau memanggil endpoint keputusan, **Then** ditolak dengan kode 403 dan tampil halaman "Anda tidak memiliki akses" (BR-07-01, Panduan UI bab 5).
- Menu dan tombol keputusan disembunyikan bagi peran yang tidak berhak.

---

### US-07-10: Penyimpanan atomik

**Sebagai** pengelola BMTZ,
**saya ingin** penyimpanan keputusan, riwayat, dan penetapan masa berlaku dilakukan sebagai satu operasi,
**agar** data tidak berada dalam keadaan setengah tersimpan.

**Acceptance criteria**
- **Given** salah satu langkah penyimpanan gagal, **Then** seluruh perubahan dibatalkan dan status pemohon tidak berubah (BR-07-07, NFR-S7).

---

### US-07-11: Tampilan konsisten dengan sistem BMTZ

**Sebagai** pengguna BMTZ,
**saya ingin** layar keputusan memakai tampilan dan perilaku yang sama dengan layar proyek lain,
**agar** sistem mudah dipelajari dan dipakai.

**Acceptance criteria**
- Layar memakai kerangka standar: top bar putih dengan logo Tazkia Baitulmal, sidebar navy, tab submenu dengan tab aktif bergaris emas, dan area isi berlatar #EEF3FB.
- Warna, huruf (Arial), tombol, kolom isian, badge status, kotak pesan, dan format tanggal dd/mm/yyyy mengikuti Design System dan Panduan UI BMTZ v0.1.

---

## Di Luar Cakupan / Menunggu Konfirmasi

- Isi daftar kategori bantuan BMTZ (sistem menerima semuanya) dan nama pejabat pemutus.
- Pemisahan penilai dan pemutus (CR-01, status Diusulkan) tidak berlaku sampai disetujui lewat change control.
- Langkah konfirmasi "Tidak layak" berasal dari Panduan UI (menolak selalu meminta konfirmasi), bukan dari FR-VKPM-07; perlu disetujui bila FR ingin ditambah.
- Posisi menu dan nama serta warna badge status menunggu kesepakatan dengan pemilik Design System.
