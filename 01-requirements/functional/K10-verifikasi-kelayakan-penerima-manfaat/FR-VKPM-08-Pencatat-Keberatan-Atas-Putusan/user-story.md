# User Story: FR-VKPM-08 Pencatatan Keberatan atas Keputusan

**Subsistem:** Verifikasi Kelayakan Penerima Manfaat (Kelompok 10), Modul K8, Baitulmal Tazkia (BMTZ)
**Penulis:** Muhammad Rizqy Nur Ramadhani
**Rujukan:** FR-VKPM-08 · SRS Verifikasi Kelayakan Penerima Manfaat v2.0 (draf), 18 November 2026 · Design System dan Panduan UI BMTZ v0.1 (draf), 11 November 2026 · Status: DRAF
**Modul / Prioritas:** M4 Keputusan dan keberatan · Must
**Aktor:** Petugas verifikasi; pihak berwenang
**Task:** T-07
**Terkait:** FR-VKPM-07 (keputusan), FR-VKPM-09 (masa berlaku), FR-VKPM-10 (rekap), FR-VKPM-11 (hak akses)

> Semua data contoh adalah data sintetis. Mockup memakai acuan hari ini 13/12/2026, sama dengan FR-VKPM-07 dan FR-VKPM-09; skenario keberatan terlambat memakai acuan 29/01/2027. Tanda **[USULAN]** berarti elemen belum ada pada mockup yang sudah disetujui. Tanda **[menunggu konfirmasi]** berarti menunggu keterangan BMTZ.

---

## Ringkasan Kebutuhan

Sebagai **petugas verifikasi dan pihak berwenang**, saya ingin keberatan penerima manfaat atas keputusan kelayakan tercatat, ditinjau, dan bila perlu menghasilkan keputusan baru, agar keputusan dapat dikoreksi tanpa menghapus riwayat dan tanpa penolakan otomatis oleh sistem.

---

## Daftar user story

| ID | Aktor | Prioritas | Ringkasan |
| --- | --- | --- | --- |
| US-08-01 | Petugas verifikasi | Must | Mencatat keberatan atas keputusan |
| US-08-02 | Petugas verifikasi | Must | Melihat keputusan lama saat mencatat keberatan |
| US-08-03 | Pihak berwenang | Must | Meninjau keberatan dan mempertahankan putusan |
| US-08-04 | Pihak berwenang | Must | Meninjau keberatan dan mengubah putusan |
| US-08-05 | Petugas verifikasi | Must | Mendapat peringatan untuk keberatan terlambat [USULAN] |
| US-08-06 | Pihak berwenang | Must | Menolak keberatan terlambat [USULAN] |
| US-08-07 | Pihak berwenang | Must | Menahan keberatan terlambat yang tidak ditolak [USULAN] |
| US-08-08 | Pihak berwenang | Should | Melihat riwayat keputusan dan pilihan keberatan |
| US-08-09 | Pengelola BMTZ | Must | Membatasi hak akses pencatatan dan peninjauan |

## US-08-01 Mencatat keberatan atas keputusan

**Sebagai** petugas verifikasi,
**saya ingin** mencatat keberatan yang disampaikan penerima manfaat (tanggal diterima, cara penerimaan, alasan),
**agar** keberatan tersimpan dan dapat ditinjau pihak berwenang.

**Acceptance criteria**
- **Given** keputusan "Tidak layak" sudah tersimpan, **When** petugas mengisi tanggal diterima, cara penerimaan, dan alasan lalu menekan **Catat keberatan**, **Then** status menjadi "Keberatan diajukan", keputusan lama tetap tersimpan, dan tampil kotak berhasil "Keberatan tersimpan."
- **Given** alasan kosong, **When** petugas menekan **Catat keberatan**, **Then** sistem menampilkan "Alasan wajib diisi." dan tidak menyimpan.
- **Given** cara penerimaan belum dipilih, **When** petugas menekan **Catat keberatan**, **Then** sistem menampilkan "Pilih cara penerimaan." dan tidak menyimpan.
- **Given** tanggal diterima setelah hari ini, **When** petugas menekan **Catat keberatan**, **Then** sistem menampilkan "Tanggal tidak boleh setelah hari ini." dan tidak menyimpan.
- **Given** keputusan belum tersimpan, **When** petugas ingin mencatat keberatan, **Then** keberatan tidak dapat dicatat (BR-08-01).

## US-08-02 Melihat keputusan lama saat mencatat keberatan

**Sebagai** petugas verifikasi,
**saya ingin** melihat putusan, tanggal, pemutus, dan dasar keputusan yang diajukan keberatan,
**agar** saya mencatat keberatan pada keputusan yang benar.

**Acceptance criteria**
- **Given** petugas membuka layar keberatan, **When** layar tampil, **Then** kartu **Hanya baca** menampilkan putusan, waktu keputusan (dd/mm/yyyy dan jam 24 jam), pemutus, dan dasar keputusan, sama dengan yang disimpan FR-VKPM-07.
- **Given** kartu keputusan tampil, **When** petugas mencoba mengubah isinya, **Then** isi tidak dapat diubah.
- **Given** data penerima dibuka, **When** layar tampil, **Then** pembukaan dicatat pada catatan akses (BR-08-09).

## US-08-03 Meninjau keberatan dan mempertahankan putusan

**Sebagai** pihak berwenang,
**saya ingin** memilih peninjau dan hasil "Putusan dipertahankan",
**agar** keberatan selesai dan putusan semula tetap berlaku.

**Acceptance criteria**
- **Given** keberatan berstatus "Keberatan diajukan", **When** pihak berwenang memilih "Putusan dipertahankan" lalu menekan **Simpan hasil tinjauan**, **Then** status kembali ke putusan semula dan hasil tinjauan tercatat.
- **Given** hasil tinjauan belum dipilih, **When** pihak berwenang menekan **Simpan hasil tinjauan**, **Then** sistem menampilkan "Pilih hasil tinjauan." dan tidak menyimpan.

## US-08-04 Meninjau keberatan dan mengubah putusan

**Sebagai** pihak berwenang,
**saya ingin** memilih "Putusan diubah" dan membuat keputusan baru,
**agar** keputusan yang berlaku sesuai hasil tinjauan tanpa menghapus keputusan lama.

**Acceptance criteria**
- **Given** keberatan berstatus "Keberatan diajukan", **When** pihak berwenang memilih "Putusan diubah" dan menekan **Buat keputusan baru**, **Then** sistem membuka layar **Putuskan kelayakan** (FR-VKPM-07), termasuk untuk pemohon yang tidak berstatus "Dinilai".
- **Given** keputusan baru disimpan, **Then** keputusan baru berlaku, keputusan lama menjadi riwayat, dan aturan FR-VKPM-07 tetap berlaku (dasar 1 sampai 500 karakter; kategori bantuan wajib bila Layak; konfirmasi bila Tidak layak).
- **Given** keputusan baru "Layak", **When** tersimpan, **Then** masa berlaku ditetapkan dalam satu operasi dan penerima tampil pada tab **Verifikasi ulang** (FR-VKPM-09, BR-09-02).
- **Given** keputusan lama sudah menjadi riwayat, **When** pengguna membukanya, **Then** keputusan lama tetap dapat dilihat dan tidak dihapus (BR-08-04).

## US-08-05 Mendapat peringatan untuk keberatan terlambat [USULAN]

**Sebagai** petugas verifikasi,
**saya ingin** diberi peringatan saat tanggal diterima melewati batas waktu pengajuan,
**agar** saya tahu keberatan akan ditahan dan tidak ditolak otomatis.

**Acceptance criteria**
- **Given** tanggal diterima melewati batas waktu pengajuan, **When** petugas mencatat keberatan, **Then** sistem menampilkan spanduk peringatan, tetap dapat menyimpan, dan menyimpan keberatan berstatus "Menunggu persetujuan".
- **Given** keberatan terlambat, **When** disimpan, **Then** sistem tidak menolak otomatis dan keputusan lama tetap berlaku (BR-08-06).
- Catatan: angka batas waktu pengajuan ditetapkan BMTZ [menunggu konfirmasi].

## US-08-06 Menolak keberatan terlambat [USULAN]

**Sebagai** pihak berwenang,
**saya ingin** memilih **Tolak** disertai dasar penolakan,
**agar** keberatan terlambat ditutup dan keputusan semula tetap berlaku.

**Acceptance criteria**
- **Given** keberatan berstatus "Menunggu persetujuan", **When** pihak berwenang memilih "Tolak", mengisi dasar, menekan **Tolak keberatan**, lalu mengonfirmasi, **Then** keberatan ditolak, dasar tercatat, dan keputusan semula tetap berlaku.
- **Given** pihak berwenang menekan **Tolak keberatan**, **When** dialog konfirmasi tampil, **Then** kalimat konfirmasi menyebut objeknya (nama penerima dan keputusan), dan memilih **Batal** tidak mengubah apa pun.
- **Given** opsi "Tolak" dipilih, **When** dasar penolakan kosong, **Then** sistem menampilkan "Dasar penolakan wajib diisi" dan tidak menyimpan.
- **Given** pengguna tanpa hak (bukan pihak berwenang), **When** mencoba memilih Tolak, **Then** sistem menolak dengan 403.

## US-08-07 Menahan keberatan terlambat yang tidak ditolak [USULAN]

**Sebagai** pihak berwenang,
**saya ingin** memilih **Tidak ditolak** dan menyetujui keberatan untuk ditinjau,
**agar** keberatan terlambat tetap dapat diproses bila ada alasan.

**Acceptance criteria**
- **Given** keberatan berstatus "Menunggu persetujuan", **When** pihak berwenang memilih "Tidak ditolak", **Then** keberatan tetap ditahan sampai disetujui untuk ditinjau.
- **Given** keberatan ditahan dan opsi "Tidak ditolak" tersimpan, **When** pihak berwenang menekan **Setujui untuk ditinjau**, **Then** keberatan masuk ke tinjauan (US-08-03 atau US-08-04).
- **Given** opsi "Tidak ditolak" belum tersimpan, **When** layar tampil, **Then** tombol **Setujui untuk ditinjau** nonaktif dengan teks bantu alasannya.
- **Given** opsi belum dipilih, **When** pihak berwenang menyimpan, **Then** sistem menampilkan "Pilih tolak atau tidak ditolak".

## US-08-08 Melihat riwayat keputusan dan pilihan keberatan

**Sebagai** pihak berwenang,
**saya ingin** melihat riwayat keputusan, hasil tinjauan, serta pilihan Tolak atau Tidak ditolak beserta pemilih dan waktunya,
**agar** setiap perubahan dapat ditelusuri.

**Acceptance criteria**
- **Given** keberatan dicatat, diubah statusnya, atau dipilih opsinya, **When** operasi selesai, **Then** pencatatan, perubahan status, dan penulisan riwayat tersimpan sebagai satu operasi (BR-08-08).
- **Given** jumlah keberatan pada rekap (FR-VKPM-10), **When** dibandingkan dengan daftar keberatan, **Then** jumlahnya sama.

## US-08-09 Membatasi hak akses

**Sebagai** pengelola BMTZ,
**saya ingin** hanya petugas verifikasi yang mencatat keberatan dan hanya pihak berwenang yang menyimpan hasil tinjauan serta memilih opsi tolak atau tidak ditolak,
**agar** kewenangan sesuai peran (FR-VKPM-11).

**Acceptance criteria**
- **Given** pengguna tanpa hak, **When** membuka layar keberatan, **Then** tombol yang tidak boleh dipakai disembunyikan.
- **Given** pengguna tanpa hak, **When** membuka halaman langsung, **Then** tampil halaman "Anda tidak memiliki akses".
- **Given** pengguna tanpa hak, **When** mencoba menyimpan hasil tinjauan atau memilih opsi tolak, **Then** permintaan ditolak dengan 403.

---

## US-08-10 Tampilan konsisten dengan sistem BMTZ

**Sebagai** pengguna BMTZ,
**saya ingin** layar keberatan memakai tampilan dan perilaku yang sama dengan layar FR-VKPM-07 dan FR-VKPM-09,
**agar** sistem mudah dipelajari dan dipakai.

**Acceptance criteria**
- Layar memakai kerangka standar: top bar putih dengan logo Tazkia Baitulmal, sidebar navy dengan menu aktif "Penyaluran dan Donatur", tab submenu dengan tab aktif "Keputusan" bergaris emas, dan area isi berlatar #EEF3FB.
- Warna, huruf (Arial), tombol, kolom isian, badge status, kotak pesan, dan format tanggal dd/mm/yyyy mengikuti Design System dan Panduan UI BMTZ v0.1.
- Kolom wajib bertanda *, pesan galat tampil tepat di bawah kolom, dan isian tidak dihapus saat galat.
- Catatan kaki layar pencatatan: "Sistem tidak menolak keberatan secara otomatis. Pencatatan dan riwayat disimpan bersama nama dan waktu." [USULAN]

---

## Di Luar Cakupan / Menunggu Konfirmasi

- Penyampaian hasil kepada pemohon tetap manual (T-06).
- Penolakan otomatis tidak diberlakukan (CR-03 tetap ditahan).
- Angka batas waktu pengajuan keberatan dan jalur tinjauan dari BMTZ.
- Apakah tanggal diterima boleh lebih awal dari tanggal keputusan (FR belum mengatur).
- Perlakuan masa berlaku lama bila tinjauan mengubah "Layak" menjadi "Tidak layak" (sama dengan butir terbuka FR-VKPM-09).
- Persetujuan elemen [USULAN], serta nama dan warna badge status baru.
- Pelaksana T-07 dan kondisi proses keberatan saat ini.
