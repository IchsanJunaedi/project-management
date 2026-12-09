# FR-K8-014 Penilaian kelayakan menurut kriteria

Status: DRAF. Kelompok 10, Verifikasi Kelayakan Penerima Manfaat (klaster K8). Nomor melanjutkan Kelompok 9 (FR-K8-001 sampai 009). Di SRS v2.0 fitur ini bernama FR-VKPM-05.

| Atribut | Isi |
|---|---|
| Prioritas | Must |
| Aktor | Petugas verifikasi (pelaku utama) |
| Sumber | Lembar pendaftaran Kelompok 10 |
| Task proses | T-04 Menilai kelayakan dan menggolongkan asnaf |
| Bergantung pada | Hasil survei lapangan (FR-K8-011, di SRS v2.0: FR-VKPM-02); daftar kriteria versi berlaku (FR-K8-013, di SRS v2.0: FR-VKPM-04) |

## User story

- **US-01.** Sebagai **petugas verifikasi**, saya ingin melihat ringkasan hasil survei lapangan saat membuka pemohon berstatus "Survei selesai", supaya saya dapat menilai kriteria berdasarkan fakta lapangan.
- **US-02.** Sebagai **petugas verifikasi**, saya ingin menilai setiap kriteria versi berlaku dengan pilihan memenuhi, tidak memenuhi, atau tidak dapat dinilai serta menulis catatan penilai, supaya dasar penilaian terdokumentasi jelas.
- **US-03.** Sebagai **petugas verifikasi**, saya ingin melihat ringkasan jumlah kriteria yang terpenuhi tanpa sistem menetapkan status "Layak" secara otomatis, supaya kewenangan keputusan tetap berada di tangan pihak berwenang.

## Alur

- **Prakondisi:** petugas verifikasi sudah login; ada pemohon berstatus "Survei selesai" dan kriteria versi aktif sudah tersedia.
- **Alur utama:**
  1. Petugas membuka data pemohon dan membaca ringkasan hasil survei.
  2. Sistem menampilkan daftar kriteria versi berlaku beserta pilihan penilaian per baris.
  3. Petugas menilai setiap kriteria (memenuhi, tidak memenuhi, atau tidak dapat dinilai) dan mengisi catatan penilai.
  4. Petugas menekan "Simpan penilaian"; sistem menyimpan penilaian beserta versi kriteria, identitas penilai, dan waktu simpan, serta menampilkan ringkasan jumlah kriteria terpenuhi.
- **Alur alternatif:**
  - Penilaian dilanjutkan dengan penggolongan delapan asnaf bila pemohon direncanakan menerima dana zakat (lihat FR-K8-015, di SRS v2.0: FR-VKPM-06).
- **Alur kegagalan:**
  - Ada kriteria wajib yang belum dinilai: sistem menolak dan menyebut kode kriteria yang kurang.
  - Catatan penilai kosong: sistem menampilkan pesan galat dan petugas melengkapi catatan (pesan ada di `field-validation.md`).
- **Pascakondisi:** penilaian tersimpan dengan versi kriteria aktif, penilai, dan waktu; status pemohon tidak pernah berubah menjadi "Layak" secara otomatis (keputusan tetap di FR-K8-016).

Diagram alur: [bpmn.xml](bpmn.xml).

## Acceptance criteria

1. **Given** pemohon berstatus "Survei selesai", **When** petugas menilai seluruh kriteria wajib dan menyimpan dengan catatan, **Then** penilaian tersimpan beserta versi kriteria, penilai, dan waktu.
2. **Given** ada kriteria wajib belum dinilai, **When** petugas menyimpan, **Then** sistem menolak dan menyebut kriteria yang kurang.
3. **Given** seluruh kriteria terpenuhi, **When** petugas menyimpan, **Then** status tidak berubah menjadi "Layak"; keputusan tetap di tangan pihak berwenang.
4. **Given** petugas mengosongkan catatan penilai, **When** petugas menekan "Simpan penilaian", **Then** penyimpanan ditolak dengan pesan "Catatan wajib diisi." *(dari aturan field)*

## UI mockup

Satu layar: **Penilaian kelayakan** (kartu ringkasan hasil survei baca saja, daftar kriteria versi berlaku dengan pilihan per baris, ringkasan jumlah terpenuhi, dan kolom catatan penilai).

![Penilaian kelayakan](ui-mockup/penilaian-kriteria.png)

Rincian field dan aturannya ada di [field-validation.md](field-validation.md).

## Catatan dan hal yang belum pasti

- Batas panjang maksimum catatan penilai dan apakah ringkasan tampil langsung saat mengisi atau setelah disimpan menunggu konfirmasi tim/BMTZ.
- Seluruh alur di atas masih **dugaan** sampai dikonfirmasi BMTZ. Mockup adalah wireframe usulan dengan data fiktif.

Skenario pengujian: `02-testing/functional/K10-verifikasi-kelayakan-penerima-manfaat/FR-VKPM-05-Penilaian-Kriteria/test-scenario.md`.
