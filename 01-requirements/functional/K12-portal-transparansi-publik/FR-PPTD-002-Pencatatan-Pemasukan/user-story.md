# FR-PPTD-002 Pengelolaan data pemasukan

Status: DRAF. Kelompok 10, Pelaporan Publik dan Transparansi Dana (repo: K12-portal-transparansi-publik). Padanan SRS v1.2: FR-PPTD-02. Nomor resmi klaster menyusul setelah penomoran disepakati antarkelompok.

| Atribut | Isi |
|---|---|
| Prioritas | Must |
| Aktor | Staf keuangan |
| Sumber | SRS Pelaporan Publik dan Transparansi Dana v1.2 (draf usulan) |
| Task proses, use case, modul | T-01; UC-02; M2, M12 |

## User story

- **US-01.** Sebagai **staf keuangan**, saya ingin mencatat dana masuk beserta bukti (tanggal, sumber, nominal, kategori, program tujuan), supaya seluruh pemasukan tercatat rapi dan dapat diverifikasi.
- **US-02.** Sebagai **staf keuangan**, saya ingin melihat, mengubah, dan membatalkan data pemasukan yang belum terverifikasi, supaya kesalahan input dapat diperbaiki sebelum masuk laporan.
- **US-03.** Sebagai **staf keuangan**, saya ingin koreksi data yang sudah terverifikasi tercatat dengan alasan, supaya perubahan pada angka final tetap dapat ditelusuri.

## Alur

- **Deskripsi:** Mencatat, melihat, mengubah, dan membatalkan data dana masuk
- **Input:** Tanggal, sumber dana, nominal, kategori, keterangan, berkas bukti, program tujuan (opsional)
- **Proses:** Validasi data, simpan dengan status Menunggu Verifikasi, catat pada audit trail
- **Output:** Data pemasukan tersimpan dan tampil pada daftar pemasukan
- **Aturan validasi:** Nominal lebih dari nol; tanggal tidak melebihi tanggal hari ini; bukti berformat PDF, JPG, atau PNG dengan ukuran maksimum 5 MB (AS-07); data berstatus Terverifikasi tidak dapat diubah langsung

Diagram alur: [bpmn.xml](bpmn.xml).

## Acceptance criteria

1. **Given** staf keuangan sudah login, **When** staf menyimpan pemasukan bertanggal hari ini, sumber “Donasi daring (sintetis)”, nominal 500.000, kategori “Umum”, dan bukti PDF berukuran 1 MB, **Then** sistem menyimpan data berstatus Menunggu Verifikasi dan menampilkannya pada daftar pemasukan.
2. **Given** formulir berisi nominal 0 atau bukti berformat selain PDF, JPG, dan PNG, **When** staf menyimpan, **Then** sistem menolak dengan pesan yang menyebut kolom dan alasannya dan tidak menyimpan data.
3. **Given** pemasukan berstatus Terverifikasi, **When** staf mengubah nominal secara langsung, **Then** sistem mengarahkan ke mekanisme koreksi dan mencatat koreksi pada audit trail.

## UI mockup

- [ui-mockup/form-pemasukan.png](ui-mockup/form-pemasukan.png)
