# FR-PPTD-013 Pengaduan atau pertanyaan publik (tentatif)

Status: DRAF. Kelompok 10, Pelaporan Publik dan Transparansi Dana (repo: K12-portal-transparansi-publik). Padanan SRS v1.2: FR-PPTD-13. Nomor resmi klaster menyusul setelah penomoran disepakati antarkelompok.

| Atribut | Isi |
|---|---|
| Prioritas | Could |
| Aktor | Publik, staf program (penanggap), pihak berwenang (eskalasi) |
| Sumber | SRS Pelaporan Publik dan Transparansi Dana v1.2 (draf usulan) |
| Task proses, use case, modul | T-11; UC-13; M10 |

## User story

- **US-01.** Sebagai **pengguna publik**, saya ingin mengirim pertanyaan atau pengaduan terkait laporan, supaya keraguan saya dapat dijawab.
- **US-02.** Sebagai **staf program**, saya ingin menanggapi tiket dan memperbarui statusnya, supaya pengaduan tertangani dan tercatat.
- **US-03.** Sebagai **pengguna publik**, saya ingin melihat status tiket lewat nomor tiket, supaya saya tahu perkembangan pengaduan saya.

## Alur

- **Deskripsi:** Publik mengirim pertanyaan atau pengaduan terkait laporan; staf menanggapi
- **Input:** Nama (opsional), surel atau kontak (opsional), isi pesan, tautan laporan terkait (opsional)
- **Proses:** Validasi, simpan dengan nomor tiket, penugasan, tanggapan, perubahan status
- **Output:** Nomor tiket dan status tanggapan
- **Aturan validasi:** Isi pesan wajib dan maksimum 1.000 karakter (AS-07); perlindungan dari pengiriman otomatis (CAPTCHA atau pembatasan frekuensi)

Diagram alur: [bpmn.xml](bpmn.xml).

## Acceptance criteria

1. **Given** fitur pengaduan disepakati dan aktif, **When** publik mengirim pesan berisi 200 karakter tanpa mengisi nama, **Then** sistem menyimpan pesan dan menampilkan nomor tiket.
2. **Given** isi pesan kosong atau lebih dari 1.000 karakter, **When** publik mengirim, **Then** sistem menolak.
3. **Given** tiket pengaduan yang sudah terbit, **When** staf program menanggapi dan memperbarui status, **Then** status dan tanggapan tersimpan dan dapat dilihat pengirim melalui nomor tiket.

## UI mockup

- [ui-mockup/pengaduan-publik.png](ui-mockup/pengaduan-publik.png)
