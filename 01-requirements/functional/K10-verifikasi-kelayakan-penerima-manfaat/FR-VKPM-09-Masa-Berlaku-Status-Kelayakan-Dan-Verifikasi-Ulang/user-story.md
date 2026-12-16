# User Story FR-VKPM-09 Masa berlaku status kelayakan dan verifikasi ulang

**Subsistem Verifikasi Kelayakan Penerima Manfaat (Kelompok 10), Modul K8, Baitulmal Tazkia (BMTZ)**

Rujukan: FR-VKPM-09 (UC-09, task T-08, prioritas Must), SRS Verifikasi Kelayakan Penerima Manfaat v2.0 (draf). Status: DRAF. Semua data contoh adalah data sintetis.

## Aktor

| Aktor | Peran pada fitur ini |
| --- | --- |
| Pihak berwenang | Mengatur lama berlaku dan peringatan; memantau masa berlaku |
| Petugas verifikasi | Memantau daftar jatuh tempo dan menugaskan survei ulang |
| Sistem | Menghitung tanggal berakhir, mengubah status karena waktu, mengirim data ke Kelompok 9 |
| Kelompok 9 (sistem eksternal) | Menerima tanggal berakhir dan status lewat API (FR-VKPM-12) |

## Ringkasan

| ID | Sebagai | Kebutuhan | Prioritas |
| --- | --- | --- | --- |
| US-09-01 | Pihak berwenang | Mengatur lama berlaku dan peringatan | Must |
| US-09-02 | Pihak berwenang | Tanggal berakhir terhitung otomatis saat "Layak" | Must |
| US-09-03 | Petugas verifikasi | Melihat penerima yang mendekati atau melewati masa berlaku | Must |
| US-09-04 | Petugas verifikasi | Menugaskan survei ulang | Must |
| US-09-05 | Pihak berwenang | Status berubah otomatis bila masa berlaku terlewati | Must |
| US-09-06 | Pihak berwenang | Masa berlaku baru dan riwayat lama tersimpan setelah verifikasi ulang | Must |
| US-09-07 | Kelompok 9 | Menerima tanggal berakhir dan status terbaru | Must |

## US-09-01 Mengatur masa berlaku

**Sebagai** pihak berwenang, **saya ingin** mengatur lama berlaku dan waktu peringatan status "Layak", **agar** masa berlaku sesuai kebijakan dan petugas diingatkan tepat waktu.

Acceptance criteria:

- **Given** pihak berwenang belum mengubah pengaturan, **When** membuka Pengaturan masa berlaku, **Then** formulir menampilkan patokan 12 bulan dan 30 hari.
- **Given** lama berlaku diisi 1 sampai 60 bulan dan peringatan 0 sampai 180 hari, **When** menekan Simpan pengaturan, **Then** pengaturan tersimpan.
- **Given** lama berlaku di luar 1 sampai 60, **When** menyimpan, **Then** tampil "Lama berlaku harus 1 sampai 60 bulan." dan nilai tidak tersimpan.
- **Given** peringatan di luar 0 sampai 180, **When** menyimpan, **Then** tampil "Isi 0 sampai 180 hari." dan nilai tidak tersimpan.
- **Given** pengguna tanpa hak mengubah pengaturan, **When** mencoba menyimpan, **Then** sistem menolak dengan 403.

## US-09-02 Tanggal berakhir otomatis

**Sebagai** pihak berwenang, **saya ingin** tanggal berakhir dihitung otomatis saat keputusan "Layak" disimpan, **agar** tidak ada perhitungan manual dan tidak ada status Layak tanpa masa berlaku.

Acceptance criteria:

- **Given** keputusan "Layak" disimpan pada 10/11/2026 dengan lama berlaku 12 bulan, **When** tanggal berakhir dihitung, **Then** tanggal berakhir adalah 10/11/2027.
- **Given** status selain "Layak", **When** keputusan disimpan, **Then** tidak ada masa berlaku yang dibuat (BR-09-01).

## US-09-03 Memantau jatuh tempo

**Sebagai** petugas verifikasi, **saya ingin** melihat kartu ringkasan dan tabel masa berlaku, **agar** saya tahu penerima mana yang perlu diverifikasi ulang.

Acceptance criteria:

- **Given** penerima berlaku sampai 05/12/2026 dan peringatan 30 hari, **When** hari ini 18/11/2026, **Then** penerima tampil pada daftar jatuh tempo dengan status "Jatuh tempo 17 hari".
- **Given** hari ini tepat tanggal berakhir, **When** daftar ditampilkan, **Then** penerima tetap tampil sebagai jatuh tempo.
- **Given** halaman dibuka, **Then** kartu menampilkan jumlah jatuh tempo 30 hari ke depan dan jumlah yang sudah lewat masa berlaku, dan tabel memuat Penerima, Layak sejak, Berlaku sampai, Status, Aksi.

## US-09-04 Menugaskan survei ulang

**Sebagai** petugas verifikasi, **saya ingin** menugaskan survei ulang dari daftar jatuh tempo, **agar** kelayakan penerima dapat dikonfirmasi sebelum masa berlaku habis.

Acceptance criteria:

- **Given** penerima berstatus jatuh tempo atau "Perlu verifikasi ulang", **When** petugas memilih Tugaskan survei ulang, **Then** sistem membuka FR-VKPM-01.
- **Given** penerima belum jatuh tempo, **Then** baris tidak menampilkan aksi.
- **Given** tidak ada tindakan petugas, **Then** sistem tidak menugaskan survei ulang sendiri (BR-09-05).

## US-09-05 Status otomatis bila terlewati

**Sebagai** pihak berwenang, **saya ingin** status penerima berubah menjadi "Perlu verifikasi ulang" bila masa berlaku terlewati tanpa verifikasi ulang, **agar** penerima tidak terus berstatus Layak tanpa dasar.

Acceptance criteria:

- **Given** tanggal berakhir telah lewat tanpa verifikasi ulang, **When** hari berganti, **Then** status menjadi "Perlu verifikasi ulang".
- Perubahan ini adalah perubahan status karena waktu, bukan penetapan kelayakan (BR-09-04).

## US-09-06 Masa berlaku baru dan riwayat

**Sebagai** pihak berwenang, **saya ingin** masa berlaku baru dihitung dari keputusan baru dan masa lama tersimpan sebagai riwayat, **agar** jejak masa berlaku dapat ditelusuri.

Acceptance criteria:

- **Given** survei ulang ditugaskan dan keputusan baru "Layak" disimpan, **When** tanggal berakhir dihitung ulang, **Then** masa berlaku baru dihitung dari keputusan baru.
- **Then** masa berlaku lama tersimpan sebagai riwayat, dan penghitungan ulang serta penulisan riwayat terjadi sebagai satu operasi (BR-09-08).

## US-09-07 Pengiriman ke Kelompok 9

**Sebagai** Kelompok 9, **saya ingin** menerima tanggal berakhir dan status terbaru lewat API, **agar** data penerima di sistem kami selalu sinkron.

Acceptance criteria:

- **Given** tanggal berakhir atau status berubah, **When** perubahan tersimpan, **Then** nilai terbaru dikirim lewat FR-VKPM-12 (BR-09-09).

## Di luar cakupan

- Pengingat lewat kanal di luar aplikasi (CR-02) sampai disetujui.

## Menunggu konfirmasi

- Apakah tanggal berakhir termasuk hari berlaku atau tidak (batas hari terakhir).
