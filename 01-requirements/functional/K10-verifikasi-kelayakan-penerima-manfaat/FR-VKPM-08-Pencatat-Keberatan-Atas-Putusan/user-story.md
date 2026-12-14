# User Story FR-VKPM-08 Pencatatan keberatan atas keputusan

**Subsistem Verifikasi Kelayakan Penerima Manfaat (Kelompok 10), Baitulmal Tazkia (BMTZ)**

Penulis: Muhammad Rizqy Nur Ramadhani · Rujukan: FR-VKPM-08, SRS Verifikasi Kelayakan Penerima Manfaat v2.0 (draf) · Status: DRAF

Semua data contoh adalah data sintetis. Tanda **[USULAN]** berarti elemen belum ada pada mockup yang sudah disetujui dan perlu penyesuaian mockup. Tanda **[menunggu konfirmasi]** berarti menunggu keterangan BMTZ.

## Aktor

| Aktor | Peran pada fitur ini |
| --- | --- |
| Petugas verifikasi | Mencatat keberatan yang disampaikan penerima manfaat |
| Pihak berwenang | Meninjau keberatan, menyimpan hasil tinjauan, memilih Tolak atau Tidak ditolak untuk keberatan terlambat |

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

**Sebagai** petugas verifikasi, **saya ingin** mencatat keberatan yang disampaikan penerima manfaat (tanggal diterima, cara penerimaan, alasan), **agar** keberatan tersimpan dan dapat ditinjau pihak berwenang.

Acceptance criteria:
- **Given** keputusan "Tidak layak" sudah tersimpan, **When** petugas mengisi tanggal diterima, cara penerimaan, dan alasan lalu menekan **Catat keberatan**, **Then** status menjadi "Keberatan diajukan" dan keputusan lama tetap tersimpan.
- **Given** alasan kosong, **When** petugas menekan **Catat keberatan**, **Then** sistem menampilkan "Alasan wajib diisi." dan tidak menyimpan.
- **Given** cara penerimaan belum dipilih, **When** petugas menekan **Catat keberatan**, **Then** sistem menampilkan "Pilih cara penerimaan." dan tidak menyimpan.
- **Given** tanggal diterima setelah hari ini, **When** petugas menekan **Catat keberatan**, **Then** sistem menampilkan "Tanggal tidak boleh setelah hari ini." dan tidak menyimpan.
- **Given** keputusan belum tersimpan, **When** petugas ingin mencatat keberatan, **Then** keberatan tidak dapat dicatat (BR-08-01).

## US-08-02 Melihat keputusan lama saat mencatat keberatan

**Sebagai** petugas verifikasi, **saya ingin** melihat putusan, tanggal, pemutus, dan dasar keputusan yang diajukan keberatan, **agar** saya mencatat keberatan pada keputusan yang benar.

Acceptance criteria:
- **Given** petugas membuka layar keberatan, **When** layar tampil, **Then** kartu baca saja menampilkan putusan, tanggal, pemutus, dan dasar keputusan.
- **Given** kartu keputusan tampil, **When** petugas mencoba mengubah isinya, **Then** isi tidak dapat diubah.
- **Given** data penerima dibuka, **When** layar tampil, **Then** pembukaan dicatat pada catatan akses (BR-08-09).

## US-08-03 Meninjau keberatan dan mempertahankan putusan

**Sebagai** pihak berwenang, **saya ingin** memilih peninjau dan hasil "Putusan dipertahankan", **agar** keberatan selesai dan putusan semula tetap berlaku.

Acceptance criteria:
- **Given** keberatan berstatus "Keberatan diajukan", **When** pihak berwenang memilih "Putusan dipertahankan" lalu menekan **Simpan hasil tinjauan**, **Then** status kembali ke putusan semula dan hasil tinjauan tercatat.
- **Given** hasil tinjauan belum dipilih, **When** pihak berwenang menekan **Simpan hasil tinjauan**, **Then** sistem menampilkan "Pilih hasil tinjauan." dan tidak menyimpan.

## US-08-04 Meninjau keberatan dan mengubah putusan

**Sebagai** pihak berwenang, **saya ingin** memilih "Putusan diubah" dan membuat keputusan baru, **agar** keputusan yang berlaku sesuai hasil tinjauan tanpa menghapus keputusan lama.

Acceptance criteria:
- **Given** keberatan berstatus "Keberatan diajukan", **When** pihak berwenang memilih "Putusan diubah" dan membuat keputusan baru lewat FR-VKPM-07, **Then** keputusan baru berlaku dan keputusan lama menjadi riwayat.
- **Given** keputusan lama sudah menjadi riwayat, **When** pengguna membukanya, **Then** keputusan lama tetap dapat dilihat dan tidak dihapus (BR-08-04).

## US-08-05 Mendapat peringatan untuk keberatan terlambat [USULAN]

**Sebagai** petugas verifikasi, **saya ingin** diberi peringatan saat tanggal diterima melewati batas waktu pengajuan, **agar** saya tahu keberatan akan ditahan dan tidak ditolak otomatis.

Acceptance criteria:
- **Given** tanggal diterima melewati batas waktu pengajuan, **When** petugas mencatat keberatan, **Then** sistem menampilkan spanduk peringatan, tetap dapat menyimpan, dan menyimpan keberatan berstatus "Menunggu persetujuan".
- **Given** keberatan terlambat, **When** disimpan, **Then** sistem tidak menolak otomatis dan keputusan lama tetap berlaku (BR-08-06).
- Catatan: angka batas waktu pengajuan ditetapkan BMTZ [menunggu konfirmasi].

## US-08-06 Menolak keberatan terlambat [USULAN]

**Sebagai** pihak berwenang, **saya ingin** memilih **Tolak** disertai dasar penolakan, **agar** keberatan terlambat ditutup dan keputusan semula tetap berlaku.

Acceptance criteria:
- **Given** keberatan berstatus "Menunggu persetujuan", **When** pihak berwenang memilih "Tolak" dengan dasar penolakan, **Then** keberatan ditolak, dasar tercatat, dan keputusan semula tetap berlaku.
- **Given** opsi "Tolak" dipilih, **When** dasar penolakan kosong, **Then** sistem menampilkan "Dasar penolakan wajib diisi" dan tidak menyimpan.
- **Given** pengguna tanpa hak (bukan pihak berwenang), **When** mencoba memilih Tolak, **Then** sistem menolak dengan 403.

## US-08-07 Menahan keberatan terlambat yang tidak ditolak [USULAN]

**Sebagai** pihak berwenang, **saya ingin** memilih **Tidak ditolak** dan menyetujui keberatan untuk ditinjau, **agar** keberatan terlambat tetap dapat diproses bila ada alasan.

Acceptance criteria:
- **Given** keberatan berstatus "Menunggu persetujuan", **When** pihak berwenang memilih "Tidak ditolak", **Then** keberatan tetap ditahan sampai disetujui untuk ditinjau.
- **Given** keberatan ditahan, **When** pihak berwenang menyetujui untuk ditinjau, **Then** keberatan masuk ke tinjauan (US-08-03 atau US-08-04).
- **Given** opsi belum dipilih, **When** pihak berwenang menyimpan, **Then** sistem menampilkan "Pilih tolak atau tidak ditolak".

## US-08-08 Melihat riwayat keputusan dan pilihan keberatan

**Sebagai** pihak berwenang, **saya ingin** melihat riwayat keputusan, hasil tinjauan, serta pilihan Tolak atau Tidak ditolak beserta pemilih dan waktunya, **agar** setiap perubahan dapat ditelusuri.

Acceptance criteria:
- **Given** keberatan dicatat, diubah statusnya, atau dipilih opsinya, **When** operasi selesai, **Then** pencatatan, perubahan status, dan penulisan riwayat tersimpan sebagai satu operasi (BR-08-08).
- **Given** jumlah keberatan pada rekap (FR-VKPM-10), **When** dibandingkan dengan daftar keberatan, **Then** jumlahnya sama.

## US-08-09 Membatasi hak akses

**Sebagai** pengelola BMTZ, **saya ingin** hanya petugas verifikasi yang mencatat keberatan dan hanya pihak berwenang yang menyimpan hasil tinjauan serta memilih opsi tolak atau tidak ditolak, **agar** kewenangan sesuai peran (FR-VKPM-11).

Acceptance criteria:
- **Given** pengguna tanpa hak, **When** mencoba menyimpan hasil tinjauan atau memilih opsi tolak, **Then** permintaan ditolak dengan 403.

## Di luar lingkup

- Penyampaian hasil kepada pemohon tetap manual (T-06).
- Penolakan otomatis tidak diberlakukan (CR-03 tetap ditahan).
- Pelaksana T-07 dan kondisi sekarang proses keberatan [menunggu konfirmasi].
