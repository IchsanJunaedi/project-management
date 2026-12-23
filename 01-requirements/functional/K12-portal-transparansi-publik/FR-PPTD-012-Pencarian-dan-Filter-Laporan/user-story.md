# FR-PPTD-012 Pencarian dan filter laporan

Status: DRAF. Kelompok 10, Pelaporan Publik dan Transparansi Dana (repo: K12-portal-transparansi-publik). Padanan SRS v1.2: FR-PPTD-12. Nomor resmi klaster menyusul setelah penomoran disepakati antarkelompok.

| Atribut | Isi |
|---|---|
| Prioritas | Should |
| Aktor | Publik, staf internal |
| Sumber | SRS Pelaporan Publik dan Transparansi Dana v1.2 (draf usulan) |
| Task proses, use case, modul | T-10; UC-12; M9 |

## User story

- **US-01.** Sebagai **pengguna publik**, saya ingin mencari dan menyaring laporan berdasarkan periode, program, dan jenis, supaya saya cepat menemukan laporan yang saya butuhkan.
- **US-02.** Sebagai **pengguna publik**, saya ingin mengunduh laporan hasil pencarian, supaya saya dapat menyimpan laporan.

## Alur

- **Deskripsi:** Mencari dan menyaring laporan berdasarkan periode, program, dan jenis
- **Input:** Kata kunci, rentang periode, program, jenis laporan
- **Proses:** Menyaring laporan terpublikasi (publik) atau semua status (internal)
- **Output:** Daftar laporan sesuai kriteria dan tombol unduh
- **Aturan validasi:** Rentang tanggal valid; hasil kosong menampilkan pesan informatif

Diagram alur: [bpmn.xml](bpmn.xml).

## Acceptance criteria

1. **Given** terdapat laporan terpublikasi untuk beberapa periode dan program, **When** pengguna mengisi filter periode dan program, **Then** hasil hanya memuat laporan yang sesuai seluruh filter.
2. **Given** laporan berstatus Draf, **When** publik mencari laporan tersebut, **Then** laporan tidak ditemukan.
3. **Given** filter yang tidak cocok dengan laporan mana pun, **When** pengguna mencari, **Then** sistem menampilkan pesan informatif.

## UI mockup

- [ui-mockup/cari-laporan.png](ui-mockup/cari-laporan.png)
