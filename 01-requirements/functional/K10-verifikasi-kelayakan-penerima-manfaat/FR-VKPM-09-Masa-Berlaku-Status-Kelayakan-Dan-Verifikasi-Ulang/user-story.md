# User Story: FR-VKPM-09 Masa Berlaku Status Kelayakan dan Verifikasi Ulang

**Subsistem:** Verifikasi Kelayakan Penerima Manfaat (Kelompok 10), Modul K8, Baitulmal Tazkia (BMTZ)
**Penulis:** Muhammad Rizqy Nur Ramadhani
**Rujukan:** FR-VKPM-09 · SRS Verifikasi Kelayakan Penerima Manfaat v2.0 (draf), 18 November 2026 · Design System dan Panduan UI BMTZ v0.1 (draf), 11 November 2026 · Status: DRAF
**Modul / Prioritas:** M5 Masa berlaku, verifikasi ulang, dan rekap · Must
**Aktor:** Pihak berwenang; petugas verifikasi
**Task / Use case:** T-08 · UC-09 Mengelola masa berlaku dan verifikasi ulang
**Terkait:** FR-VKPM-01 (penugasan survei ulang), FR-VKPM-07 (keputusan), FR-VKPM-10 (rekap), FR-VKPM-11 (hak akses), FR-VKPM-12 (status ke Kelompok 9)

> Semua data contoh adalah data sintetis. Contoh pada acceptance criteria memakai tanggal dari FR (18/11/2026); mockup memakai acuan hari ini 13/12/2026 agar selaras dengan mockup FR-VKPM-07.

---

## Ringkasan Kebutuhan

Sebagai **pihak berwenang dan petugas verifikasi**, saya ingin setiap status **Layak** memiliki masa berlaku (patokan 12 bulan, peringatan 30 hari sebelum jatuh tempo), daftar penerima yang mendekati atau melewati masa berlaku, serta penugasan survei ulang oleh petugas, agar kelayakan penerima manfaat BMTZ selalu mutakhir dan tidak berlaku tanpa batas waktu.

---

## Daftar User Story

### US-09-01: Melihat ringkasan dan tabel masa berlaku

**Sebagai** pihak berwenang atau petugas verifikasi,
**saya ingin** membuka tab **Verifikasi ulang** dan melihat kartu ringkasan serta tabel masa berlaku,
**agar** saya tahu penerima mana yang perlu ditindaklanjuti.

**Acceptance criteria**
- **Given** saya login sebagai pihak berwenang atau petugas verifikasi, **When** saya membuka tab **Verifikasi ulang**, **Then** sistem menampilkan kartu "Jatuh tempo 30 hari ke depan" dan "Sudah lewat masa berlaku", lalu tabel dengan kolom Penerima, Layak sejak, Berlaku sampai, Status, dan Aksi.
- **Given** hanya penerima berstatus "Layak" yang memiliki masa berlaku, **Then** penerima dengan status lain tidak tampil pada tabel (BR-09-01).
- **Given** tabel tampil, **When** saya mencari atau memilih filter lalu menekan Enter, **Then** tabel diperbarui dan jumlah hasil ditampilkan; bila kosong, tampil "Belum ada data" (Panduan UI 4.3; baris pencarian ini usulan, tidak tertulis di FR).

---

### US-09-02: Tanggal berakhir dihitung otomatis

**Sebagai** pihak berwenang,
**saya ingin** tanggal berakhir dihitung otomatis saat keputusan "Layak" disimpan,
**agar** tidak ada perhitungan manual dan tidak ada status Layak tanpa masa berlaku.

**Acceptance criteria**
- **Given** keputusan "Layak" disimpan pada 10/11/2026 dengan lama berlaku 12 bulan, **When** tanggal berakhir dihitung, **Then** tanggal berakhir adalah 10/11/2027 (BR-09-02).
- **Given** keputusan selain "Layak" (mis. "Tidak layak"), **When** keputusan disimpan, **Then** tidak ada masa berlaku yang dibuat (BR-09-01).
- **Given** keputusan "Layak" disimpan lewat FR-VKPM-07, **Then** masa berlaku ditetapkan dalam satu operasi dengan penyimpanan keputusan.

---

### US-09-03: Peringatan jatuh tempo

**Sebagai** petugas verifikasi,
**saya ingin** penerima yang mendekati tanggal berakhir muncul pada daftar jatuh tempo,
**agar** survei ulang dapat dijadwalkan sebelum masa berlaku habis.

**Acceptance criteria**
- **Given** penerima berlaku sampai 05/12/2026 dan peringatan 30 hari, **When** tanggal hari ini 18/11/2026, **Then** penerima tampil pada daftar jatuh tempo dengan status "Jatuh tempo 17 hari" (BR-09-03).
- **Given** hari ini tepat tanggal berakhir, **When** daftar ditampilkan, **Then** penerima tetap tampil sebagai jatuh tempo.
- **Given** penerima berlaku lebih dari 30 hari lagi, **Then** statusnya "Berlaku" dan tidak ada aksi pada barisnya.

---

### US-09-04: Menugaskan survei ulang

**Sebagai** petugas verifikasi,
**saya ingin** menugaskan survei ulang dari daftar jatuh tempo,
**agar** kelayakan penerima dapat dikonfirmasi sebelum atau sesudah masa berlaku habis.

**Acceptance criteria**
- **Given** penerima berstatus jatuh tempo atau "Perlu verifikasi ulang", **When** saya memilih tautan **Tugaskan survei ulang**, **Then** sistem membuka FR-VKPM-01 (BR-09-05).
- **Given** tidak ada tindakan petugas, **Then** sistem tidak menugaskan survei ulang sendiri.
- Catatan kaki layar: "Sistem tidak menugaskan survei ulang sendiri. Penugasan dilakukan petugas lewat FR-VKPM-01."

---

### US-09-05: Status otomatis bila masa berlaku terlewati

**Sebagai** pihak berwenang,
**saya ingin** status penerima berubah menjadi "Perlu verifikasi ulang" bila masa berlaku terlewati tanpa verifikasi ulang,
**agar** penerima tidak terus berstatus Layak tanpa dasar.

**Acceptance criteria**
- **Given** tanggal berakhir telah lewat tanpa verifikasi ulang, **When** hari berganti, **Then** status menjadi "Perlu verifikasi ulang" (BR-09-04).
- Perubahan ini adalah perubahan status karena waktu, bukan penetapan kelayakan oleh pihak berwenang.
- **Given** status berubah, **Then** jumlah "Perlu verifikasi ulang" pada rekap (FR-VKPM-10) sama dengan jumlah pada daftar.

---

### US-09-06: Masa berlaku baru dan riwayat

**Sebagai** pihak berwenang,
**saya ingin** masa berlaku baru dihitung dari keputusan baru dan masa lama tersimpan sebagai riwayat,
**agar** jejak masa berlaku dapat ditelusuri.

**Acceptance criteria**
- **Given** survei ulang ditugaskan dan keputusan baru "Layak" disimpan lewat tab **Keputusan** (FR-VKPM-07), **When** tanggal berakhir dihitung ulang, **Then** masa berlaku baru dihitung dari keputusan baru (BR-09-06).
- **Then** masa berlaku lama tersimpan sebagai riwayat dan tidak dihapus.
- **Given** salah satu langkah penyimpanan gagal, **Then** seluruh perubahan dibatalkan (BR-09-08, NFR-S7).

---

### US-09-07: Mengatur lama berlaku dan peringatan

**Sebagai** pihak berwenang,
**saya ingin** mengatur lama berlaku dan waktu peringatan,
**agar** masa berlaku sesuai kebijakan BMTZ.

**Acceptance criteria**
- **Given** pihak berwenang belum mengubah pengaturan, **When** membuka Pengaturan masa berlaku, **Then** formulir menampilkan patokan 12 bulan dan 30 hari (BR-09-07).
- **Given** lama berlaku 1 sampai 60 bulan dan peringatan 0 sampai 180 hari, **When** saya menekan **Simpan pengaturan**, **Then** pengaturan tersimpan dan kotak berhasil "Pengaturan masa berlaku tersimpan." tampil di atas halaman.
- **Given** lama berlaku di luar 1 sampai 60, **When** saya menyimpan, **Then** tampil "Lama berlaku harus 1 sampai 60 bulan." tepat di bawah kolom.
- **Given** peringatan di luar 0 sampai 180, **When** saya menyimpan, **Then** tampil "Isi 0 sampai 180 hari." tepat di bawah kolom.
- **Given** ada isian yang tidak valid, **Then** kotak "Data tidak dapat disimpan. Periksa isian yang bertanda merah." tampil di atas isi halaman, nilai tidak tersimpan, dan isian saya tidak dihapus.

---

### US-09-08: Pembatasan akses

**Sebagai** pengelola BMTZ,
**saya ingin** hanya pihak berwenang yang dapat mengubah pengaturan masa berlaku,
**agar** kebijakan masa berlaku tidak diubah oleh peran lain.

**Acceptance criteria**
- **Given** pengguna bukan pihak berwenang, **When** memanggil endpoint pengaturan atau membuka halaman pengaturan langsung, **Then** ditolak dengan kode 403 dan tampil halaman "Anda tidak memiliki akses" (Panduan UI bab 5).
- **Given** pengguna berperan Petugas, **When** membuka tab Verifikasi ulang, **Then** formulir Pengaturan masa berlaku disembunyikan, sedangkan kartu, tabel, dan tautan Tugaskan survei ulang tetap tersedia.

---

### US-09-09: Pengiriman ke Kelompok 9

**Sebagai** Kelompok 9 (sistem eksternal),
**saya ingin** menerima tanggal berakhir dan status terbaru lewat API,
**agar** data penerima di sistem kami selalu sinkron.

**Acceptance criteria**
- **Given** tanggal berakhir atau status berubah, **When** perubahan tersimpan, **Then** nilai terbaru dikirim lewat FR-VKPM-12 (BR-09-09).

---

### US-09-10: Tampilan konsisten dengan sistem BMTZ

**Sebagai** pengguna BMTZ,
**saya ingin** layar masa berlaku memakai tampilan dan perilaku yang sama dengan layar proyek lain,
**agar** sistem mudah dipelajari dan dipakai.

**Acceptance criteria**
- Layar memakai kerangka standar: top bar putih dengan logo Tazkia Baitulmal, sidebar navy dengan menu aktif "Penyaluran dan Donatur", tab submenu dengan tab aktif "Verifikasi ulang" bergaris emas, dan area isi berlatar #EEF3FB.
- Warna, huruf (Arial), tombol, kolom isian, badge status, kotak pesan, dan format tanggal dd/mm/yyyy mengikuti Design System dan Panduan UI BMTZ v0.1, serta sama dengan layar FR-VKPM-07.

---

## Di Luar Cakupan / Menunggu Konfirmasi

- Pengingat lewat kanal di luar aplikasi (CR-02) tidak termasuk FR ini sampai disetujui.
- Apakah tanggal berakhir termasuk hari berlaku (batas hari terakhir).
- Efek perubahan pengaturan terhadap masa berlaku yang sudah berjalan: FR menyebut penghitungan "tanggal keputusan + 12 bulan"; perlu dipastikan apakah angka itu mengikuti nilai pengaturan yang tersimpan, dan apakah berlaku hanya untuk keputusan berikutnya.
- Jalur keputusan baru setelah survei ulang: FR-VKPM-07 hanya memutuskan pemohon berstatus "Dinilai" (atau keputusan baru dari tinjauan keberatan, FR-VKPM-08). Perlu dipastikan bahwa survei ulang diikuti penilaian ulang (FR-VKPM-05) sampai berstatus "Dinilai", dan perlu ditetapkan perlakuan masa berlaku lama bila keputusan baru adalah "Tidak layak".
- Posisi menu mengikuti FR-VKPM-07 (Penyaluran dan Donatur); nama dan warna badge status menunggu kesepakatan dengan pemilik Design System.
- Baris pencarian dan filter tabel berasal dari Panduan UI 4.3, bukan dari FR; perlu disetujui bila FR ingin ditambah.
