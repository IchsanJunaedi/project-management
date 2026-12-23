# FR-PPTD-014 Jejak audit perubahan data

Status: DRAF. Kelompok 10, Pelaporan Publik dan Transparansi Dana (repo: K12-portal-transparansi-publik). Padanan SRS v1.2: FR-PPTD-14. Nomor resmi klaster menyusul setelah penomoran disepakati antarkelompok.

| Atribut | Isi |
|---|---|
| Prioritas | Must |
| Aktor | Sistem (otomatis); administrator sistem dan auditor (melihat) |
| Sumber | SRS Pelaporan Publik dan Transparansi Dana v1.2 (draf usulan) |
| Task proses, use case, modul | Semua; UC-14; M11 |

## User story

- **US-01.** Sebagai **administrator sistem**, saya ingin semua perubahan data penting tercatat otomatis (pelaku, waktu, objek, nilai lama dan baru, alasan), supaya setiap perubahan dapat ditelusuri.
- **US-02.** Sebagai **auditor atau administrator**, saya ingin mencari dan menyaring log berdasarkan pengguna, objek, dan waktu, supaya saya dapat memeriksa perubahan tertentu dengan cepat.
- **US-03.** Sebagai **pihak berwenang**, saya ingin log tidak dapat diubah atau dihapus pengguna aplikasi, supaya jejak audit dapat dipercaya (BR-05).

## Alur

- **Deskripsi:** Mencatat setiap perubahan data penting agar dapat ditelusuri (BR-05)
- **Input:** Peristiwa perubahan (tambah, ubah, hapus, verifikasi, persetujuan, publikasi)
- **Proses:** Menyimpan pelaku, waktu, objek, nilai lama, nilai baru, alasan
- **Output:** Daftar log yang dapat dicari dan disaring
- **Aturan validasi:** Log tidak dapat diubah atau dihapus oleh pengguna aplikasi

Diagram alur: [bpmn.xml](bpmn.xml).

## Acceptance criteria

1. **Given** staf keuangan mengubah nominal pemasukan dari 500.000 menjadi 600.000 melalui koreksi beralasan, **When** administrator membuka log, **Then** log memuat pelaku, waktu, objek, nilai lama 500.000, nilai baru 600.000, dan alasan.
2. **Given** perubahan pada pemasukan, pengeluaran, program, penyaluran, dan laporan, **When** administrator menyaring log berdasarkan objek, **Then** setiap perubahan tersebut menghasilkan satu atau lebih entri log lengkap.
3. **Given** pengguna aplikasi mencoba mengubah atau menghapus entri log, **When** pengguna menyimpan perubahan, **Then** sistem menolak.

## UI mockup

- [ui-mockup/log-audit.png](ui-mockup/log-audit.png)
