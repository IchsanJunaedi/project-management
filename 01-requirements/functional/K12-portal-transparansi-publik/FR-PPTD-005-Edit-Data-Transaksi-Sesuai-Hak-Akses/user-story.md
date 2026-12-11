# FR-PPTD-005 Edit data transaksi sesuai hak akses

Status: DRAF. Kelompok 10, Pelaporan Publik dan Transparansi Dana (repo: K12-portal-transparansi-publik). Di dokumen Functional Requirements kelompok 10 fitur ini bernama FR-005. Nomor resmi klaster (FR-K?-NNN) menyusul setelah penomoran disepakati antarkelompok.

| Atribut | Isi |
|---|---|
| Prioritas | Must |
| Aktor | Staf Keuangan; Administrator Sistem (koreksi, AS-08) |
| Sumber | Dokumen Functional Requirements kelompok 10 (draf usulan) |
| Task proses | T-01 dan T-02 (perbaikan transaksi) |
| Bergantung pada | FR-PPTD-004 dan FR Input Dana Keluar (belum dinomori di repo); revisi laporan pada FR Revisi Laporan (belum dinomori di repo); riwayat perubahan transaksi pada FR Riwayat Perubahan (belum dinomori di repo) |

## User story

- **US-01.** Sebagai **staf keuangan**, saya ingin memperbaiki transaksi yang ditolak atau perlu dikoreksi beserta alasan, supaya data tetap akurat dan perubahannya dapat dipertanggungjawabkan.
- **US-02.** Sebagai **administrator sistem**, saya ingin mengoreksi transaksi sesuai hak akses, supaya kesalahan yang tidak dapat diperbaiki pencatat tetap dapat dibereskan.
- **US-03.** Sebagai **pihak berwenang**, saya ingin transaksi pada laporan terpublikasi hanya diubah lewat revisi laporan, supaya angka yang sudah publik tidak berubah diam-diam.

## Alur

- **Prakondisi:** transaksi ada dan pengguna berhak atas transaksi tersebut.
- **Alur utama:**
  1. Pengguna membuka transaksi yang akan diubah.
  2. Sistem memeriksa role dan status transaksi.
  3. Pengguna mengisi nilai baru dan alasan perubahan lalu menyimpan.
  4. Sistem menyimpan perubahan dan nilai lama serta baru pada riwayat, lalu mengembalikan status menjadi Menunggu Verifikasi.
- **Alur alternatif:**
  - Transaksi berstatus Ditolak diperbaiki: status kembali Menunggu Verifikasi.
  - Transaksi Terverifikasi dikoreksi: status kembali Menunggu Verifikasi.
- **Alur kegagalan:**
  - Alasan kosong atau kurang dari 10 karakter: sistem menolak.
  - Staf Program membuka formulir edit transaksi keuangan: sistem menolak.
  - Transaksi sudah masuk laporan terpublikasi: sistem menolak perubahan langsung dan mengarahkan ke revisi laporan (FR Revisi Laporan, belum dinomori di repo).
- **Pascakondisi:** transaksi diperbarui, berstatus Menunggu Verifikasi, dan riwayat tercatat.

Diagram alur: [bpmn.xml](bpmn.xml).

## Acceptance criteria

1. **Given** formulir edit, **When** staf menyimpan tanpa alasan, **Then** sistem menolak.
2. **Given** pengguna berrole Staf Program, **When** pengguna membuka formulir edit transaksi keuangan, **Then** sistem menolak akses.
3. **Given** transaksi Terverifikasi, **When** transaksi dikoreksi, **Then** status menjadi Menunggu Verifikasi dan riwayat memuat nilai lama serta baru.
4. **Given** transaksi pada laporan terpublikasi, **When** pengguna mengubah transaksi langsung, **Then** sistem menolak.

## UI mockup

- [ui-mockup/form-edit-transaksi.png](ui-mockup/form-edit-transaksi.png)
