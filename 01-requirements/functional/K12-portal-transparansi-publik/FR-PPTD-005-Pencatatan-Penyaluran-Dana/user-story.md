# FR-PPTD-005 Pengelolaan data penyaluran dana

Status: DRAF. Kelompok 10, Pelaporan Publik dan Transparansi Dana (repo: K12-portal-transparansi-publik). Padanan SRS v1.2: FR-PPTD-05. Nomor resmi klaster menyusul setelah penomoran disepakati antarkelompok.

| Atribut | Isi |
|---|---|
| Prioritas | Must |
| Aktor | Staf program |
| Sumber | SRS Pelaporan Publik dan Transparansi Dana v1.2 (draf usulan) |
| Task proses, use case, modul | T-04; UC-05; M5, M12 |

## User story

- **US-01.** Sebagai **staf program**, saya ingin mencatat penyaluran dana kepada program atau penerima manfaat beserta bukti, supaya penyaluran dapat dipertanggungjawabkan.
- **US-02.** Sebagai **staf program**, saya ingin penyaluran yang melebihi saldo ditolak, supaya dana yang tersalurkan tidak melampaui dana yang tersedia.

## Alur

- **Deskripsi:** Mencatat penyaluran dana kepada program dan/atau penerima manfaat
- **Input:** Program, penerima manfaat (opsional), tanggal, nominal, bentuk penyaluran, berkas bukti
- **Proses:** Validasi, simpan sebagai transaksi pengeluaran berstatus Menunggu Verifikasi, tautkan ke program
- **Output:** Data penyaluran tersimpan
- **Aturan validasi:** Program wajib dipilih; nominal lebih dari nol; bukti wajib; nominal tidak melebihi saldo terverifikasi program atau dana yang tersedia (Q-07: kebijakan saldo minus)

Diagram alur: [bpmn.xml](bpmn.xml).

## Acceptance criteria

1. **Given** program aktif dengan saldo terverifikasi 5.000.000, **When** staf program menyimpan penyaluran 1.000.000 beserta bukti, **Then** sistem menyimpan penyaluran yang terhubung ke program dan mencatatnya sebagai pengeluaran berstatus Menunggu Verifikasi.
2. **Given** program dengan saldo terverifikasi 5.000.000, **When** staf menyimpan penyaluran 5.000.001, **Then** sistem menolak sesuai kebijakan saldo.
3. **Given** formulir penyaluran tanpa program, **When** staf menyimpan, **Then** sistem menolak dengan pesan bahwa program wajib dipilih.

## UI mockup

- [ui-mockup/form-penyaluran-dana.png](ui-mockup/form-penyaluran-dana.png)
