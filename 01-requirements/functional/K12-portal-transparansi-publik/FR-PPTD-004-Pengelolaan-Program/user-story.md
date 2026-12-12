# FR-PPTD-004 Pengelolaan data program

Status: DRAF. Kelompok 10, Pelaporan Publik dan Transparansi Dana (repo: K12-portal-transparansi-publik). Padanan SRS v1.2: FR-PPTD-04. Nomor resmi klaster menyusul setelah penomoran disepakati antarkelompok.

| Atribut | Isi |
|---|---|
| Prioritas | Must |
| Aktor | Staf program; pihak berwenang (persetujuan, apabila disyaratkan, Q-06) |
| Sumber | SRS Pelaporan Publik dan Transparansi Dana v1.2 (draf usulan) |
| Task proses, use case, modul | T-03; UC-04; M4 |

## User story

- **US-01.** Sebagai **staf program**, saya ingin membuat dan mengubah program yang didanai (nama, periode, target dana, status), supaya dana dapat dikelompokkan dan dilaporkan per program.
- **US-02.** Sebagai **staf program**, saya ingin menonaktifkan program yang sudah memiliki transaksi, bukan menghapusnya, supaya riwayat transaksi tidak hilang.

## Alur

- **Deskripsi:** Mengelola program yang didanai beserta statusnya
- **Input:** Nama program, deskripsi, periode, target dana, status
- **Proses:** Validasi, simpan, ubah status (Aktif, Selesai, Nonaktif), catat pada audit trail
- **Output:** Daftar dan detail program
- **Aturan validasi:** Nama program unik; tanggal selesai tidak lebih awal dari tanggal mulai; program yang sudah memiliki transaksi tidak dapat dihapus, hanya dinonaktifkan

Diagram alur: [bpmn.xml](bpmn.xml).

## Acceptance criteria

1. **Given** staf program sudah login, **When** staf menyimpan program “Bantuan Pendidikan 2026 (sintetis)” dengan periode 1 Januari sampai 31 Desember 2026 dan target dana 50.000.000, **Then** sistem menyimpan program dan menampilkannya pada daftar program.
2. **Given** nama program yang sama sudah ada, **When** staf menyimpan program dengan nama tersebut, **Then** sistem menolak karena nama harus unik.
3. **Given** program sudah memiliki transaksi, **When** staf menghapus program, **Then** sistem menolak penghapusan, hanya menyediakan pilihan menonaktifkan, dan mencatat perubahan status pada audit trail.

## UI mockup

- [ui-mockup/kelola-program.png](ui-mockup/kelola-program.png)
