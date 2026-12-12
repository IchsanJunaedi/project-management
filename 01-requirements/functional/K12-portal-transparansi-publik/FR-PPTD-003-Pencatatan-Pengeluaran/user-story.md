# FR-PPTD-003 Pengelolaan data pengeluaran

Status: DRAF. Kelompok 10, Pelaporan Publik dan Transparansi Dana (repo: K12-portal-transparansi-publik). Padanan SRS v1.2: FR-PPTD-03. Nomor resmi klaster menyusul setelah penomoran disepakati antarkelompok.

| Atribut | Isi |
|---|---|
| Prioritas | Must |
| Aktor | Staf keuangan |
| Sumber | SRS Pelaporan Publik dan Transparansi Dana v1.2 (draf usulan) |
| Task proses, use case, modul | T-02; UC-03; M3, M12 |

## User story

- **US-01.** Sebagai **staf keuangan**, saya ingin mencatat dana keluar (program maupun operasional) beserta bukti wajib, supaya setiap pengeluaran memiliki dasar yang dapat diperiksa.
- **US-02.** Sebagai **staf keuangan**, saya ingin mengaitkan pengeluaran dengan program yang aktif, supaya penggunaan dana per program dapat dilaporkan.

## Alur

- **Deskripsi:** Mencatat, melihat, mengubah, dan membatalkan data dana keluar (program maupun operasional)
- **Input:** Tanggal, nominal, kategori, pihak penerima pembayaran, program terkait (opsional), keterangan, berkas bukti
- **Proses:** Validasi data, simpan dengan status Menunggu Verifikasi, catat pada audit trail
- **Output:** Data pengeluaran tersimpan dan tampil pada daftar pengeluaran
- **Aturan validasi:** Nominal lebih dari nol; bukti wajib dilampirkan; program terkait harus berstatus aktif; aturan ubah data seperti FR-PPTD-02

Diagram alur: [bpmn.xml](bpmn.xml).

## Acceptance criteria

1. **Given** staf keuangan sudah login, **When** staf menyimpan pengeluaran bernominal 250.000, kategori “Operasional”, penerima pembayaran “CV Contoh (sintetis)”, dan bukti JPG, **Then** sistem menyimpan data berstatus Menunggu Verifikasi dan menampilkannya pada daftar pengeluaran.
2. **Given** formulir pengeluaran tanpa berkas bukti, **When** staf menyimpan, **Then** sistem menolak dan tidak menyimpan data.
3. **Given** program terkait berstatus Nonaktif, **When** staf memilih program tersebut, **Then** sistem menolak penyimpanan.

## UI mockup

- [ui-mockup/form-pengeluaran.png](ui-mockup/form-pengeluaran.png)
