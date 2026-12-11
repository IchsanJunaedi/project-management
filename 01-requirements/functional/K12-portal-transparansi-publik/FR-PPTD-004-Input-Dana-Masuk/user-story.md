# FR-PPTD-004 Input dana masuk

Status: DRAF. Kelompok 10, Pelaporan Publik dan Transparansi Dana (repo: K12-portal-transparansi-publik). Di dokumen Functional Requirements kelompok 10 fitur ini bernama FR-004. Nomor resmi klaster (FR-K?-NNN) menyusul setelah penomoran disepakati antarkelompok.

| Atribut | Isi |
|---|---|
| Prioritas | Must |
| Aktor | Staf Keuangan |
| Sumber | Dokumen Functional Requirements kelompok 10 (draf usulan) |
| Task proses | T-01 Mencatat dana masuk |
| Bergantung pada | Login dan role (FR-PPTD-001, 003); bukti pada FR Unggah Bukti Transaksi (belum dinomori di repo); verifikasi pada FR-PPTD-007 Verifikasi Transaksi |

## User story

- **US-01.** Sebagai **staf keuangan**, saya ingin mencatat dana masuk (tanggal, sumber, nominal, kategori, program tujuan, keterangan), supaya seluruh pemasukan tercatat rapi dan dapat diverifikasi.
- **US-02.** Sebagai **staf keuangan**, saya ingin mendapat nomor transaksi unik setiap kali menyimpan, supaya setiap pemasukan dapat dirujuk tanpa ambigu.
- **US-03.** Sebagai **pihak berwenang**, saya ingin pemasukan yang belum diverifikasi tidak tampil di laporan final maupun publik, supaya angka publik hanya berasal dari data yang sudah diperiksa.

## Alur

- **Prakondisi:** login sebagai Staf Keuangan dan kategori pemasukan tersedia.
- **Alur utama:**
  1. Staf keuangan membuka formulir tambah pemasukan.
  2. Staf mengisi tanggal, sumber dana, nominal, kategori, program tujuan (opsional), dan keterangan.
  3. Staf menekan Simpan.
  4. Sistem memvalidasi data, membuat nomor transaksi unik, menyimpan berstatus Menunggu Verifikasi, dan mencatat riwayat.
- **Alur alternatif:**
  - Pemasukan diinput manual (AS-15); pada versi berikutnya dapat diimpor dari modul donasi (belum ditetapkan).
- **Alur kegagalan:**
  - Nominal 0 atau negatif, atau lebih dari 2 desimal: sistem menolak.
  - Tanggal lebih dari hari ini: sistem menolak.
  - Sumber dana atau kategori kosong: sistem menolak.
  - Program yang dipilih berstatus nonaktif: sistem menolak.
- **Pascakondisi:** pemasukan tersimpan berstatus Menunggu Verifikasi dan belum tampil di laporan final maupun publik.

Diagram alur: [bpmn.xml](bpmn.xml).

## Acceptance criteria

1. **Given** formulir pemasukan, **When** staf menyimpan nominal 0 atau negatif, **Then** sistem menolak.
2. **Given** formulir pemasukan, **When** staf menyimpan tanggal esok hari, **Then** sistem menolak.
3. **Given** data valid, **When** staf menyimpan, **Then** sistem membuat nomor transaksi unik dan status Menunggu Verifikasi.
4. **Given** pemasukan berstatus Menunggu Verifikasi, **When** publik membuka dashboard, **Then** pemasukan tersebut tidak tampil.

## UI mockup

- [ui-mockup/form-pemasukan.png](ui-mockup/form-pemasukan.png)
