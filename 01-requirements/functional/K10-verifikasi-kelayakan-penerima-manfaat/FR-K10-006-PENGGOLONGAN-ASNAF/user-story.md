# FR-K10-006 Penggolongan menurut delapan asnaf

Status: DRAF. Kelompok 10, Verifikasi Kelayakan Penerima Manfaat. Di SRS v2.0 fitur ini bernama FR-VKPM-06.

| Atribut | Isi |
|---|---|
| Prioritas | Must |
| Aktor | Petugas verifikasi (pelaku utama) |
| Sumber | Lembar pendaftaran Kelompok 10 (delapan asnaf untuk dana zakat) |
| Task proses | T-04 Menilai kelayakan dan menggolongkan asnaf |
| Bergantung pada | Penilaian kelayakan menurut kriteria sudah disimpan (FR-K10-005, di SRS v2.0: FR-VKPM-05); daftar asnaf resmi yang dipakai BMTZ |

## User story

- **US-01.** Sebagai **petugas verifikasi**, saya ingin memilih sumber dana (zakat, infak, atau sedekah) untuk penerima manfaat yang telah dinilai, supaya perlakuan penggolongan asnaf menyesuaikan jenis dananya.
- **US-02.** Sebagai **petugas verifikasi**, saya ingin memilih tepat satu dari delapan golongan asnaf (fakir, miskin, amil, muallaf, riqab, gharimin, fisabilillah, ibnu sabil) dan menuliskan dasar penggolongannya apabila sumber dananya zakat, supaya penyaluran zakat sesuai ketentuan syariah.
- **US-03.** Sebagai **petugas verifikasi**, saya ingin tetap dapat menyimpan penggolongan tanpa mengisi asnaf apabila sumber dananya infak atau sedekah, supaya proses verifikasi tidak terhambat oleh aturan khusus zakat.

## Alur

- **Prakondisi:** petugas verifikasi sudah login; penilaian kelayakan pemohon (FR-K10-005) sudah disimpan.
- **Alur utama:**
  1. Petugas membuka bagian penggolongan asnaf pada pemohon yang sudah dinilai.
  2. Petugas memilih sumber dana (`Zakat`).
  3. Petugas memilih tepat satu golongan asnaf dari delapan pilihan dan mengisi dasar penggolongan.
  4. Petugas menekan "Simpan golongan"; sistem menyimpan penggolongan dan mengubah status pemohon menjadi "Dinilai".
- **Alur alternatif:**
  - Sumber dana dipilih `Infak` atau `Sedekah`: golongan asnaf dan dasar penggolongan tidak wajib diisi; sistem langsung menerima dan mengubah status menjadi "Dinilai".
- **Alur kegagalan:**
  - Sumber dana `Zakat` tetapi golongan asnaf belum dipilih atau dasar penggolongan kosong: sistem menolak penyimpanan dan menampilkan pesan galat (pesan ada di `field-validation.md`).
- **Pascakondisi:** penggolongan tersimpan dan status pemohon menjadi "Dinilai", siap diputuskan kelayakannya oleh pihak berwenang (FR-K10-007).

Diagram alur: [bpmn.xml](bpmn.xml).

## Acceptance criteria

1. **Given** sumber dana zakat, **When** petugas memilih asnaf "Miskin" dan menulis dasarnya, **Then** penggolongan tersimpan dan status menjadi "Dinilai".
2. **Given** sumber dana zakat, **When** petugas menyimpan tanpa asnaf, **Then** sistem menolak dan meminta asnaf.
3. **Given** sumber dana infak, **When** petugas menyimpan tanpa asnaf, **Then** sistem menerima.
4. **Given** sumber dana zakat, **When** petugas menyimpan dengan dasar penggolongan kosong, **Then** sistem menolak dengan pesan "Dasar wajib diisi." *(dari aturan field)*

## UI mockup

Satu layar: **Penggolongan delapan asnaf** (pilihan sumber dana, pilihan satu golongan asnaf, kolom dasar penggolongan, dan tombol simpan golongan).

![Penggolongan delapan asnaf](ui-mockup/penggolongan-asnaf.png)

Rincian field dan aturannya ada di [field-validation.md](field-validation.md).

## Catatan dan hal yang belum pasti

- Daftar asnaf yang dipakai BMTZ (termasuk kemungkinan penyesuaian istilah atau apakah seluruh delapan asnaf aktif) menunggu konfirmasi resmi BMTZ; sementara mengacu pada ketentuan delapan asnaf (UU No. 23 Tahun 2011).
- Seluruh alur di atas masih **dugaan** sampai dikonfirmasi BMTZ. Mockup adalah wireframe usulan dengan data fiktif.

Skenario pengujian: `02-testing/functional/K10-verifikasi-kelayakan-penerima-manfaat/FR-K10-006-PENGGOLONGAN-ASNAF/test-scenario.md`.
