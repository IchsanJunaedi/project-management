# FR-K8-019 Daftar, pencarian, dan rekap verifikasi

Status: DRAF. Kelompok 10, Verifikasi Kelayakan Penerima Manfaat (klaster K8). Di SRS v2.0 fitur ini bernama FR-VKPM-10.

| Atribut | Isi |
|---|---|
| Prioritas | Should |
| Aktor | Petugas verifikasi; pihak berwenang |
| Sumber | Pertemuan klien (pencarian dan rekap); lembar pendaftaran |
| Task proses | Semua |
| Bergantung pada | FR-K8-020 untuk pembatasan peran dan wilayah; data penerima yang sudah diverifikasi |

## User story

- **US-01.** Sebagai **petugas verifikasi atau pihak berwenang**, saya ingin mencari penerima berdasarkan nama, wilayah, status, asnaf, dan periode, supaya dapat menemukan penerima yang relevan dengan cepat.
- **US-02.** Sebagai **pengguna**, saya ingin melihat rekap jumlah penerima menurut status dan asnaf dari hasil filter yang sama, supaya ringkasan konsisten dengan daftar.
- **US-03.** Sebagai **pendamping**, saya ingin daftar hanya menampilkan penerima pada wilayah yang menjadi cakupan saya, supaya akses data tetap dibatasi.
- **US-04.** Sebagai **pengguna**, saya ingin periode pencarian ditolak jika tanggal akhir mendahului tanggal awal, supaya hasil pencarian tidak keliru.

## Alur

- **Prakondisi:** pengguna sudah login dan memiliki peran yang berwenang melihat daftar.
- **Alur utama:**
  1. Pengguna membuka daftar dan rekap verifikasi.
  2. Sistem menerapkan cakupan wilayah sesuai peran pengguna.
  3. Pengguna mengisi kata kunci dan/atau memilih wilayah, status, asnaf, serta periode.
  4. Sistem menampilkan tabel penerima dan memperbarui kartu rekap.
  5. Pengguna dapat membuka detail penerima yang tampil.
- **Alur alternatif:**
  - Pengguna mengosongkan semua filter: sistem menampilkan seluruh data yang boleh diakses pengguna sesuai pembatasan wilayah.
  - Tidak ada data cocok: sistem menampilkan pesan "Tidak ada data."
- **Alur kegagalan:**
  - Tanggal akhir lebih awal daripada tanggal awal: sistem menolak filter dan menampilkan "Tanggal akhir tidak boleh sebelum tanggal awal."
  - Pengguna mencoba melihat wilayah di luar cakupannya: hasil tidak ditampilkan atau akses ditolak sesuai FR-K8-020.
- **Pascakondisi:** daftar dan rekap menampilkan himpunan data yang sama dengan hasil filter.

Diagram alur: [bpmn.xml](bpmn.xml).

## Acceptance criteria

1. **Given** data terdapat 48 penerima, **When** pengguna menyaring menurut wilayah dan status, **Then** sistem menampilkan hanya penerima yang cocok beserta jumlah rekap yang sesuai.
2. **Given** periode dengan tanggal akhir sebelum tanggal awal, **When** pengguna menyaring, **Then** sistem menolak dan menampilkan "Tanggal akhir tidak boleh sebelum tanggal awal."
3. **Given** pendamping membuka daftar, **When** pendamping mencari penerima di luar wilayahnya, **Then** sistem tidak menampilkan hasil tersebut.
4. **Given** pengguna mengosongkan filter, **When** pencarian dijalankan, **Then** seluruh data dalam cakupan akses pengguna ditampilkan kembali.

## UI mockup

Satu layar: **Daftar dan rekap verifikasi**.

![Daftar dan rekap verifikasi](ui-mockup/daftar-rekap-verifikasi.png)

Rincian field dan aturannya ada di [field-validation.md](field-validation.md).

## Catatan dan hal yang belum pasti

- Definisi tambahan rekap pihak berwenang menunggu konfirmasi klien.
- Maksimum jumlah baris per halaman dan aturan pengurutan belum dikonfirmasi.
- Seluruh alur masih draf sampai dikonfirmasi BMTZ. Mockup memakai data sintetis.

Skenario pengujian: `02-testing/functional/FR-K8-019-DAFTAR-PENCARIAN-DAN-REKAP-VERIFIKASI/test-scenario.md`.
