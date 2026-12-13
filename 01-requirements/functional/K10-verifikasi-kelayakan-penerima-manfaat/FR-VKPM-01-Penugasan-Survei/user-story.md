# FR-VKPM-01 Penugasan survei menurut wilayah

Status: DRAF. Kelompok 10, Verifikasi Kelayakan Penerima Manfaat.

| Atribut | Isi |
|---|---|
| Prioritas | Must |
| Aktor | Petugas verifikasi (pelaku utama); Pendamping (penerima tugas) |
| Sumber | Lembar pendaftaran Kelompok 10; Berita Acara BMT-KKS-001 modul K8 |
| Task proses | T-01 Menugaskan survei ke pendamping |
| Bergantung pada | Data pemohon dan wilayah pendampingan beserta masa berlakunya dari Kelompok 9 (belum ada kontrak API) |

## User story

- **US-01.** Sebagai **petugas verifikasi**, saya ingin melihat daftar pemohon yang menunggu penugasan, supaya saya tahu pemohon mana yang perlu ditugaskan.
- **US-02.** Sebagai **petugas verifikasi**, saya ingin menugaskan kunjungan survei atas pemohon kepada pendamping yang wilayah pendampingannya mencakup wilayah pemohon, supaya survei dilakukan oleh pendamping yang memang bertugas di wilayah itu.
- **US-03.** Sebagai **petugas verifikasi**, saya ingin pendamping yang wilayahnya tidak mencakup pemohon, atau yang masa berlaku wilayahnya sudah habis, tidak muncul sebagai pilihan, supaya saya tidak salah menugaskan.
- **US-04.** Sebagai **pendamping**, saya ingin melihat tugas survei yang ditujukan kepada saya pada daftar "Survei saya", supaya saya tahu pemohon mana yang harus dikunjungi dan kapan.
- **US-05.** Sebagai **petugas verifikasi**, saya ingin mengganti pendamping sebelum hasil survei dikirim, dengan penugasan lama tetap tercatat, supaya perubahan penugasan dapat ditelusuri.

## Alur

- **Prakondisi:** petugas sudah login; ada pemohon berstatus "Menunggu penugasan" dari Kelompok 9.
- **Alur utama:**
  1. Petugas membuka daftar "Antrean survei" dan memilih pemohon.
  2. Sistem menampilkan pendamping yang wilayah pendampingannya berlaku dan mencakup wilayah pemohon.
  3. Petugas memilih pendamping dan mengisi tanggal kunjungan.
  4. Petugas menekan "Tugaskan survei"; sistem menyimpan.
  5. Status pemohon menjadi "Ditugaskan" dan tugas muncul di "Survei saya" milik pendamping.
- **Alur alternatif:**
  - Penugasan ulang ke pendamping lain sebelum hasil survei dikirim.
  - Penugasan survei ulang untuk verifikasi ulang (lihat FR-VKPM-09, di SRS v2.0: FR-VKPM-09).
- **Alur kegagalan:**
  - Tidak ada pendamping yang wilayahnya mencakup pemohon: sistem menampilkan pesan dan memberi pemohon penanda "Perlu wilayah pendamping".
  - Pendamping belum dipilih atau tanggal kunjungan tidak valid: sistem menampilkan pesan galat dan petugas memperbaiki isian (pesan ada di `field-validation.md`).
- **Pascakondisi:** pendamping melihat tugas pada daftar "Survei saya"; pengerjaan hasil survei dilanjutkan di FR-VKPM-02.

Diagram alur: [bpmn.xml](bpmn.xml).

## Keterkaitan dengan FR lain

| FR | Hubungan | Hal yang disepakati |
|---|---|---|
| FR-VKPM-02 (hasil survei) | Pendamping membuka tugas dari "Survei saya" dan mengisi hasil survei | Layar "Survei saya" milik FR ini; FR-VKPM-02 memakainya sebagai pintu masuk |
| FR-VKPM-09 (masa berlaku dan verifikasi ulang) | Pemohon "Perlu verifikasi ulang" ditugaskan lagi lewat FR ini, status kembali "Ditugaskan" | Data yang diserahkan cukup pengenal pemohon; hasil survei lama tetap tersimpan dan tidak ditimpa |
| FR-VKPM-10 (daftar dan rekap) | Rekap menghitung status "Menunggu penugasan" dan "Ditugaskan" | Nama status sama persis; penanda "Perlu wilayah pendamping" boleh jadi filter |
| FR-VKPM-11 (peran dan hak akses wilayah) | Menentukan siapa boleh menugaskan dan melihat tugas | Pendamping hanya melihat tugas miliknya |
| Kelompok 9 (pendataan) | Sumber data pemohon dan wilayah pendampingan | Fitur ini hanya membaca data; pengembangan awal memakai data sintetis |

## Acceptance criteria

1. **Given** pemohon di Kec. Contoh dan pendamping dengan wilayah Kec. Contoh yang masih berlaku, **When** petugas menugaskan survei dengan tanggal kunjungan, **Then** status pemohon menjadi "Ditugaskan" dan tugas muncul di daftar pendamping tersebut.
2. **Given** pendamping dengan wilayah di kecamatan lain, **When** petugas membuka pilihan pendamping, **Then** pendamping itu tidak tampil sebagai pilihan.
3. **Given** pendamping yang masa berlaku wilayahnya sudah habis, **When** petugas membuka pilihan pendamping, **Then** pendamping itu tidak tampil sebagai pilihan.
4. **Given** tidak ada pendamping yang wilayahnya mencakup pemohon, **When** petugas membuka pilihan pendamping, **Then** sistem memberi pemohon penanda "Perlu wilayah pendamping". *(dari alur kegagalan di atas)*
5. **Given** petugas mengisi tanggal kunjungan sebelum hari ini, **When** petugas menekan "Tugaskan survei", **Then** penugasan ditolak dengan pesan "Tanggal kunjungan tidak boleh sebelum hari ini." *(dari aturan field)*
6. **Given** pendamping A dan pendamping B masing-masing punya tugas, **When** pendamping A membuka "Survei saya", **Then** hanya tugas milik pendamping A yang tampil. *(dari aturan akses, menunggu konfirmasi FR-VKPM-11)*

## UI mockup

Tiga layar:

1. **Antrean survei** (petugas): daftar pemohon menunggu penugasan, dengan penanda "Perlu wilayah pendamping".

   ![Antrean survei](ui-mockup/daftar-pemohon.png)

2. **Tugaskan survei** (petugas): kartu data calon penerima, formulir penugasan, daftar pendamping di wilayah. Ini layar input utama.

   ![Tugaskan survei](ui-mockup/penugasan-survei.png)

3. **Survei saya** (pendamping): daftar tugas milik pendamping.

   ![Survei saya](ui-mockup/survei-saya.png)

Rincian field dan aturannya ada di [field-validation.md](field-validation.md).

## Catatan

- Wilayah pendampingan per pendamping dan masa berlakunya ditetapkan Kelompok 9; fitur ini hanya membacanya. Pengembangan awal memakai data sintetis.
- Wilayah yang berakhir hari ini masih tampil hari itu dan tidak tampil keesokan harinya.
- "Perlu wilayah pendamping" adalah penanda pada pemohon, bukan status baru, sehingga diagram status pemohon tidak berubah. FR-VKPM-10 dapat memakainya sebagai filter.
- Seluruh data pada mockup adalah data fiktif.

Skenario pengujian: `02-testing/functional/K10-verifikasi-kelayakan-penerima-manfaat/FR-VKPM-01-Penugasan-Survei/test-scenario.md`.
