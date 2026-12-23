# FR-PPTD-011 Riwayat transaksi dan bukti transaksi

Status: DRAF. Kelompok 10, Pelaporan Publik dan Transparansi Dana (repo: K12-portal-transparansi-publik). Padanan SRS v1.2: FR-PPTD-11. Nomor resmi klaster menyusul setelah penomoran disepakati antarkelompok.

| Atribut | Isi |
|---|---|
| Prioritas | Must |
| Aktor | Publik; staf internal (tampilan lengkap sesuai peran) |
| Sumber | SRS Pelaporan Publik dan Transparansi Dana v1.2 (draf usulan) |
| Task proses, use case, modul | T-10; UC-11; M9, M12 |

## User story

- **US-01.** Sebagai **pengguna publik**, saya ingin melihat riwayat transaksi yang sudah terverifikasi, supaya saya dapat menelusuri penggunaan dana.
- **US-02.** Sebagai **pengguna publik**, saya ingin melihat bukti transaksi yang datanya sensitif sudah disamarkan, supaya privasi pihak terkait tetap terjaga.
- **US-03.** Sebagai **staf internal**, saya ingin melihat riwayat perubahan transaksi, supaya perubahan dapat ditelusuri sesuai peran saya.

## Alur

- **Deskripsi:** Menampilkan daftar transaksi terverifikasi beserta bukti yang boleh dilihat publik
- **Input:** Pilihan transaksi, filter periode atau program
- **Proses:** Mengambil transaksi terverifikasi, menerapkan penyamaran data sensitif pada bukti publik
- **Output:** Daftar riwayat; bukti (setelah penyamaran) dapat dilihat atau diunduh
- **Aturan validasi:** Bukti publik tidak memuat data pribadi (nomor rekening, identitas) tanpa otorisasi; kebijakan tampilan bukti mengikuti Q-09

Diagram alur: [bpmn.xml](bpmn.xml).

## Acceptance criteria

1. **Given** terdapat transaksi Menunggu Verifikasi dan Terverifikasi, **When** publik membuka riwayat transaksi, **Then** hanya transaksi Terverifikasi yang tampil.
2. **Given** bukti transfer yang memuat nomor rekening “1234567890 (sintetis)”, **When** publik membuka bukti, **Then** nomor rekening dan identitas pada bukti tersamarkan.
3. **Given** bukti yang tidak boleh ditampilkan kepada publik, **When** publik membuka transaksi tersebut, **Then** hanya keterangan transaksi yang tampil.
4. **Given** staf internal yang berhak, **When** staf membuka riwayat transaksi, **Then** riwayat perubahan transaksi tampil.

## UI mockup

- [ui-mockup/riwayat-transaksi.png](ui-mockup/riwayat-transaksi.png)
