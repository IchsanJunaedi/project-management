# FR-PPTD-002 Logout

Status: DRAF. Kelompok 10, Pelaporan Publik dan Transparansi Dana (repo: K12-portal-transparansi-publik). Di dokumen Functional Requirements kelompok 10 fitur ini bernama FR-002. Nomor resmi klaster (FR-K?-NNN) menyusul setelah penomoran disepakati antarkelompok.

| Atribut | Isi |
|---|---|
| Prioritas | Must |
| Aktor | Seluruh pengguna internal |
| Sumber | Dokumen Functional Requirements kelompok 10 (draf usulan) |
| Task proses | Semua proses |
| Bergantung pada | Sesi dari FR-PPTD-001 |

## User story

- **US-01.** Sebagai **pengguna internal**, saya ingin keluar dari aplikasi secara manual, supaya akun saya aman saat perangkat dipakai orang lain.
- **US-02.** Sebagai **pengguna internal**, saya ingin diperingatkan bila formulir belum disimpan saat keluar, supaya data yang sedang saya isi tidak hilang tanpa sengaja.
- **US-03.** Sebagai **administrator sistem**, saya ingin sesi berakhir otomatis setelah 30 menit tanpa aktivitas, supaya sesi yang ditinggalkan tidak disalahgunakan.

## Alur

- **Prakondisi:** pengguna sedang login.
- **Alur utama:**
  1. Pengguna menekan Keluar.
  2. Sistem memeriksa apakah ada formulir yang belum disimpan.
  3. Sistem menghapus sesi dan membatalkan token.
  4. Sistem mencatat peristiwa logout, mengarahkan ke halaman login, dan menampilkan pesan konfirmasi.
- **Alur alternatif:**
  - Tidak ada aktivitas selama 30 menit (AS-04): sistem mengakhiri sesi secara otomatis dan mengarahkan ke halaman login.
- **Alur kegagalan:**
  - Formulir belum disimpan: sistem menampilkan peringatan dan pengguna memilih tetap di halaman atau tetap keluar.
  - Sesi sudah tidak aktif: sistem mengarahkan ke halaman login tanpa kesalahan.
- **Pascakondisi:** sesi tidak berlaku dan halaman internal tidak dapat dibuka kembali tanpa login.

Diagram alur: [bpmn.xml](bpmn.xml).

## Acceptance criteria

1. **Given** pengguna sudah logout, **When** pengguna membuka alamat halaman internal, **Then** sistem mengarahkan ke halaman login.
2. **Given** pengguna login tanpa aktivitas selama 30 menit, **When** pengguna melakukan aksi berikutnya, **Then** sesi sudah berakhir dan pengguna diarahkan ke login.
3. **Given** pengguna menekan Keluar, **When** logout berhasil, **Then** peristiwa logout tercatat.
4. **Given** formulir belum disimpan, **When** pengguna menekan Keluar, **Then** sistem menampilkan peringatan sebelum keluar.

## UI mockup

- [ui-mockup/beranda.png](ui-mockup/beranda.png)
