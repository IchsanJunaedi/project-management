# FR-K8-013 Pengelolaan kriteria kelayakan tertulis

Status: DRAF. Kelompok 10, Verifikasi Kelayakan Penerima Manfaat (klaster K8). Nomor melanjutkan Kelompok 9 (FR-K8-001 sampai 009). Di SRS v2.0 fitur ini bernama FR-VKPM-04.

| Atribut | Isi |
|---|---|
| Prioritas | Must |
| Aktor | Pihak berwenang (pelaku utama) |
| Sumber | Lembar pendaftaran Kelompok 10 (kriteria tertulis) |
| Task proses | T-04 Menilai kelayakan dan menggolongkan asnaf |
| Bergantung pada | Peran dan hak akses pihak berwenang (FR-K8-020, di SRS v2.0: FR-VKPM-11); isi kriteria tertulis resmi dari BMTZ |

## User story

- **US-01.** Sebagai **pihak berwenang**, saya ingin mengelola kriteria kelayakan tertulis BMTZ sebagai data (menambah dan mengubah kode, uraian, jenis jawaban, serta penanda wajib dinilai), supaya perubahan kebijakan kriteria tidak memerlukan perubahan kode program.
- **US-02.** Sebagai **pihak berwenang**, saya ingin menerbitkan versi baru saat kriteria berubah, supaya penilaian berikutnya memakai versi terbaru sementara penilaian lama tetap mengacu ke versi saat dinilai.
- **US-03.** Sebagai **pihak berwenang**, saya ingin melihat daftar kriteria beserta riwayat versi sebelumnya, supaya perubahan kriteria antarperiode dapat ditelusuri.

## Alur

- **Prakondisi:** pihak berwenang sudah login dan memiliki hak akses mengelola kriteria.
- **Alur utama:**
  1. Pihak berwenang membuka menu pengelolaan kriteria kelayakan.
  2. Sistem menampilkan daftar kriteria versi berlaku beserta tombol tambah kriteria dan terbitkan versi baru.
  3. Pihak berwenang menambah atau mengubah butir kriteria (kode, uraian, jenis jawaban, status wajib dinilai).
  4. Pihak berwenang menekan "Terbitkan versi baru"; sistem mengunci versi baru dan memberlakukannya untuk penilaian berikutnya.
- **Alur alternatif:**
  - Melihat daftar kriteria pada versi sebelumnya sebagai baca saja untuk penelusuran riwayat.
- **Alur kegagalan:**
  - Kode kriteria sudah dipakai pada versi yang sama atau panjang kode di luar batas: sistem menolak dan meminta kode lain.
  - Uraian kriteria kosong: sistem menampilkan pesan galat dan pihak berwenang memperbaiki isian (pesan ada di `field-validation.md`).
  - Pengguna bukan pihak berwenang mencoba mengubah kriteria: sistem menolak dengan status 403.
- **Pascakondisi:** versi baru kriteria berlaku untuk penilaian baru; seluruh penilaian lama tetap mengacu ke versi kriteria saat dinilai.

Diagram alur: [bpmn.xml](bpmn.xml).

## Acceptance criteria

1. **Given** kriteria versi 1 berlaku, **When** pihak berwenang menerbitkan versi 2, **Then** penilaian berikutnya memakai versi 2 dan penilaian lama tetap mengacu ke versi 1.
2. **Given** kode kriteria sudah dipakai pada versi yang sama, **When** pihak berwenang menyimpan, **Then** sistem menolak dan meminta kode lain.
3. **Given** pengguna bukan pihak berwenang, **When** mencoba mengubah kriteria, **Then** sistem menolak dengan 403.
4. **Given** pihak berwenang mengisi kode kriteria 2 karakter dengan uraian valid, **When** menyimpan kriteria, **Then** kriteria diterima. *(dari skenario batas di SRS)*
5. **Given** pihak berwenang mengisi kode kriteria 11 karakter atau mengosongkan uraian, **When** menyimpan kriteria, **Then** sistem menolak dengan pesan galat. *(dari aturan field)*

## UI mockup

Dua layar:
1. **Kelola kriteria kelayakan** (tabel daftar kriteria versi berlaku, pemilih riwayat versi, tombol ubah per baris, tambah kriteria, dan terbitkan versi baru).
2. **Tambah / Ubah kriteria kelayakan** (formulir masukan kode, uraian, jenis jawaban, dan penanda wajib dinilai).

![Kelola kriteria kelayakan](ui-mockup/kelola-kriteria.png)

![Tambah atau ubah kriteria kelayakan](ui-mockup/tambah-kriteria.png)

Rincian field dan aturannya ada di [field-validation.md](field-validation.md).

## Catatan dan hal yang belum pasti

- Daftar kriteria kelayakan tertulis resmi dari BMTZ masih menunggu konfirmasi; pengembangan awal memakai data contoh.
- Seluruh alur di atas masih **dugaan** sampai dikonfirmasi BMTZ. Mockup adalah wireframe usulan dengan data fiktif.

Skenario pengujian: `02-testing/functional/K10-verifikasi-kelayakan-penerima-manfaat/FR-VKPM-04-Kelola-Kriteria/test-scenario.md`.
