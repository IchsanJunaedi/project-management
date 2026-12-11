# FR-PPTD-003 Pengaturan hak akses berdasarkan role

Status: DRAF. Kelompok 10, Pelaporan Publik dan Transparansi Dana (repo: K12-portal-transparansi-publik). Di dokumen Functional Requirements kelompok 10 fitur ini bernama FR-003. Nomor resmi klaster (FR-K?-NNN) menyusul setelah penomoran disepakati antarkelompok.

| Atribut | Isi |
|---|---|
| Prioritas | Must |
| Aktor | Administrator Sistem |
| Sumber | Dokumen Functional Requirements kelompok 10 (draf usulan) |
| Task proses | Semua proses |
| Bergantung pada | Login (FR-PPTD-001) |

## User story

- **US-01.** Sebagai **administrator sistem**, saya ingin menetapkan satu role pada setiap akun, supaya setiap pengguna hanya mengakses menu dan operasi sesuai tugasnya.
- **US-02.** Sebagai **administrator sistem**, saya ingin mengaktifkan atau menonaktifkan akun, supaya akun yang tidak lagi dipakai tidak dapat masuk.
- **US-03.** Sebagai **pihak berwenang**, saya ingin perubahan role tercatat dengan pelaku dan waktu, supaya perubahan hak akses dapat ditelusuri.

## Alur

- **Prakondisi:** pengguna login sebagai Administrator Sistem.
- **Alur utama:**
  1. Administrator membuka menu kelola akun dan peran.
  2. Administrator memilih atau membuat akun, lalu menetapkan role dan status aktif atau nonaktif.
  3. Sistem memvalidasi aturan satu role per akun dan perlindungan admin terakhir.
  4. Sistem menyimpan, mencatat perubahan role, dan memberlakukan matriks hak akses pada akses berikutnya.
- **Alur alternatif:**
  - Pengguna dengan role Publik tidak memiliki akun dan hanya mengakses area publik.
- **Alur kegagalan:**
  - Akun tanpa role atau lebih dari satu role: sistem menolak.
  - Menghapus atau menonaktifkan admin terakhir: sistem menolak.
  - Pengguna non-admin mencoba mengubah role: sistem menolak dengan status 403.
  - Operasi di luar hak: sistem menolak akses.
- **Pascakondisi:** hak akses berlaku pada akses berikutnya dan perubahan tercatat.

Diagram alur: [bpmn.xml](bpmn.xml).

## Acceptance criteria

1. **Given** pengguna berrole Staf Program, **When** pengguna membuka menu verifikasi, **Then** sistem menolak akses (100% pada skenario uji).
2. **Given** administrator mengubah role sebuah akun, **When** perubahan disimpan, **Then** perubahan tercatat dengan pelaku dan waktu.
3. **Given** pengguna publik, **When** pengguna mencoba fungsi tambah, ubah, atau hapus, **Then** sistem menolak.
4. **Given** hanya tersisa satu admin aktif, **When** administrator menonaktifkan atau menghapusnya, **Then** sistem menolak.

## UI mockup

- [ui-mockup/kelola-akun-peran.png](ui-mockup/kelola-akun-peran.png)
