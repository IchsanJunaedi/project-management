# FR-VKPM-02 Pencatatan hasil survei, izin, dan foto

Status: DRAF. Kelompok 10, Verifikasi Kelayakan Penerima Manfaat.

| Atribut | Isi |
|---|---|
| Prioritas | Must (hasil survei); Should (foto) |
| Aktor | Pendamping (pelaku utama); Petugas verifikasi (pemeriksa kelengkapan) |
| Sumber | Lembar pendaftaran Kelompok 10 |
| Task proses | T-02 Mencatat hasil survei di lapangan; T-03 Memeriksa kelengkapan hasil survei |
| Bergantung pada | FR-VKPM-01 (penugasan survei, status "Ditugaskan"); data pemohon dari Kelompok 9 (belum ada kontrak API) |

## User story

- **US-01.** Sebagai **pendamping**, saya ingin mencatat hasil kunjungan survei (tanggal, orang yang ditemui, status tempat tinggal, kondisi sosial-ekonomi, dan catatan), supaya hasil survei tersimpan terkait pemohon yang saya kunjungi.
- **US-02.** Sebagai **pendamping**, saya ingin menyimpan hasil survei sebagai draf dan melanjutkannya nanti, supaya pengisian tidak hilang bila belum selesai di lapangan.
- **US-03.** Sebagai **pendamping**, saya ingin menambahkan foto keadaan tempat tinggal hanya bila penerima manfaat mengizinkan, dan izin itu tercatat, supaya foto tidak diambil tanpa persetujuan.
- **US-04.** Sebagai **petugas verifikasi**, saya ingin memeriksa hasil survei lalu menyatakannya lengkap atau mengembalikannya ke pendamping dengan catatan, supaya hasil yang kurang dapat dilengkapi sebelum dinilai.
- **US-05.** Sebagai **pendamping**, saya ingin melihat catatan pengembalian dari petugas, supaya saya tahu bagian mana yang harus dilengkapi.

## Alur

- **Prakondisi:** pendamping sudah login; ada penugasan atas namanya (pemohon berstatus "Ditugaskan", tugas tampil di "Survei saya" pada FR-VKPM-01).
- **Alur utama:**
  1. Pendamping membuka tugas dari daftar "Survei saya".
  2. Pendamping mengisi tanggal kunjungan, orang yang ditemui, status tempat tinggal, kondisi sosial-ekonomi, dan catatan pendamping.
  3. Bila penerima manfaat mengizinkan, pendamping mencentang izin foto dan menambahkan foto.
  4. Pendamping menekan "Kirim hasil survei"; sistem memeriksa kolom wajib dan foto, lalu menyimpan hasil survei dan menunggu pemeriksaan petugas.
  5. Petugas membuka hasil pada layar "Pemeriksaan hasil" dan menyatakan hasil lengkap.
  6. Status pemohon menjadi "Survei selesai".
- **Alur alternatif:**
  - Pendamping menekan "Simpan sebagai draf" lalu melanjutkan di lain waktu.
  - Petugas menyatakan hasil tidak lengkap dan mengembalikannya dengan catatan. Status pemohon tetap "Ditugaskan"; pendamping melihat catatan pengembalian pada "Survei saya" dan layar Hasil survei, melengkapi, lalu mengirim ulang.
  - Penerima manfaat tidak mengizinkan foto: bagian foto dikosongkan, hasil survei tetap dapat dikirim.
  - Tanpa koneksi: pencatatan dan pengiriman mengikuti FR-VKPM-03 (di SRS v2.0: FR-VKPM-03).
- **Alur kegagalan:**
  - Kolom wajib kosong atau foto tidak valid: sistem menampilkan pesan galat dan pendamping memperbaiki isian (pesan ada di `field-validation.md`).
  - Foto ditambahkan tanpa izin dicentang: sistem menolak dan tombol tambah foto tidak aktif.
  - Petugas memilih "Tidak lengkap" tanpa catatan pengembalian: sistem menolak dan meminta catatan.
- **Pascakondisi:** hasil survei tersimpan terkait pemohon. Sistem hanya mencatat; penilaian kelayakan dilakukan manusia di FR-VKPM-05 (di SRS v2.0: FR-VKPM-05).

Diagram alur: [bpmn.xml](bpmn.xml).

## Keterkaitan dengan FR lain

| FR | Hubungan | Hal yang disepakati |
|---|---|---|
| FR-VKPM-01 (penugasan) | Memberi tugas dan layar "Survei saya" sebagai pintu masuk | Status awal "Ditugaskan" |
| FR-VKPM-03 (luring) | Memakai formulir yang sama saat tanpa koneksi | Aturan validasi identik di mode luring dan daring |
| FR-VKPM-05 (penilaian) | Membaca hasil survei setelah status "Survei selesai" | Enam field hanya baca: tanggal kunjungan, orang yang ditemui, status tempat tinggal, kondisi sosial-ekonomi, catatan pendamping, foto (bila izin dicentang). Disepakati dengan pemilik FR-VKPM-05 |
| FR-VKPM-10 (daftar dan rekap) | Rekap menghitung status "Ditugaskan" dan "Survei selesai" | Nama status sama persis |
| FR-VKPM-11 (hak akses) | Menentukan siapa melihat hasil dan foto | Pendamping hanya hasil miliknya; akses foto tercatat |
| FR-VKPM-12 (layanan data) | Menentukan data apa yang dibuka ke Kelompok 9 dan 12 | Hasil survei dan foto tidak dibuka lewat API (data pribadi, NDA) |

## Acceptance criteria

1. **Given** pemohon berstatus "Ditugaskan", **When** pendamping mengirim hasil survei dengan kolom wajib terisi, **Then** hasil tersimpan terkait pemohon dan menunggu pemeriksaan petugas.
2. **Given** izin foto tidak dicentang, **When** pendamping mencoba menambahkan foto, **Then** sistem menolak dan tombol tambah foto tidak aktif.
3. **Given** hasil survei dinyatakan tidak lengkap oleh petugas, **When** petugas mengembalikannya dengan catatan, **Then** status tetap "Ditugaskan" dan pendamping melihat catatan pengembalian.
4. **Given** petugas menyatakan hasil lengkap, **When** petugas menyimpan, **Then** status pemohon menjadi "Survei selesai".
5. **Given** salah satu kolom wajib kosong, **When** pendamping menekan "Kirim hasil survei", **Then** pengiriman ditolak dengan pesan galat pada kolom itu, misalnya "Kondisi wajib diisi." *(dari aturan field)*
6. **Given** foto berformat selain JPG atau PNG, atau berukuran lebih dari 5 MB, **When** pendamping menambahkannya, **Then** foto ditolak dengan pesan "Foto harus JPG atau PNG dan tidak lebih dari 5 MB." *(dari aturan field)*
7. **Given** hasil survei sudah disimpan sebagai draf, **When** pendamping membukanya kembali, **Then** seluruh isian sama seperti saat disimpan. *(dari test scenario)*
8. **Given** petugas memilih "Tidak lengkap" tanpa catatan pengembalian, **When** petugas menyimpan pemeriksaan, **Then** penyimpanan ditolak dan sistem meminta catatan pengembalian. *(dari aturan field, usulan)*

## UI mockup

Empat layar:

1. **Hasil survei** (pendamping, layar input utama): bagian Kunjungan, Kondisi keluarga, Keadaan tempat tinggal (izin dan foto), dan tombol "Simpan sebagai draf" serta "Kirim hasil survei".

   ![Hasil survei](ui-mockup/hasil-survei.png)

2. **Hasil survei dikembalikan** (pendamping): layar yang sama dengan spanduk catatan pengembalian dari petugas.

   ![Hasil survei dikembalikan](ui-mockup/hasil-survei-dikembalikan.png)

3. **Pemeriksaan hasil** (petugas): hasil survei hanya baca, pernyataan lengkap atau tidak lengkap, dan catatan pengembalian.

   ![Pemeriksaan hasil](ui-mockup/pemeriksaan-hasil.png)

4. **Survei saya** (pendamping, pintu masuk): milik FR-VKPM-01, lihat [daftar tugas](../FR-VKPM-01-Penugasan-Survei/ui-mockup/survei-saya.png).

Rincian field dan aturannya ada di [field-validation.md](field-validation.md).

## Catatan

- Catatan pengembalian maksimal 500 karakter dan wajib diisi bila pernyataan hasil "Tidak lengkap".
- Pilihan status tempat tinggal: Milik sendiri, Sewa, Menumpang, Lain.
- Bila izin foto dilepas setelah foto ditambahkan, foto yang sudah ditambahkan ikut dihapus dari isian dan pendamping diberi tahu terlebih dahulu.
- Seluruh data pada mockup adalah data fiktif.

Skenario pengujian: `02-testing/functional/K10-verifikasi-kelayakan-penerima-manfaat/FR-VKPM-02-Hasil-Survei-Izin-Foto/test-scenario.md`.
