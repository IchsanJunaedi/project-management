# FR-PPTD-001 Login admin

Status: DRAF. Kelompok 10, Pelaporan Publik dan Transparansi Dana (repo: K12-portal-transparansi-publik). Di dokumen Functional Requirements kelompok 10 fitur ini bernama FR-001. Nomor resmi klaster (FR-K?-NNN) menyusul setelah penomoran disepakati antarkelompok.

| Atribut | Isi |
|---|---|
| Prioritas | Must |
| Aktor | Administrator Sistem, Staf Keuangan, Staf Program, Verifikator, Pihak Berwenang |
| Sumber | Dokumen Functional Requirements kelompok 10 (draf usulan) |
| Task proses | Semua proses (pintu masuk aplikasi) |
| Bergantung pada | Akun dan role dari FR-PPTD-003 |

## User story

- **US-01.** Sebagai **pengguna internal**, saya ingin masuk dengan nama pengguna dan kata sandi, supaya hanya pengguna berwenang yang dapat membuka fitur pengelolaan.
- **US-02.** Sebagai **pengguna internal**, saya ingin langsung melihat beranda sesuai role setelah login, supaya saya hanya melihat menu yang relevan dengan tugas saya.
- **US-03.** Sebagai **administrator sistem**, saya ingin akun terkunci sementara setelah 5 kali gagal berturut-turut, supaya percobaan menebak kata sandi dapat dicegah.

## Alur

- **Prakondisi:** pengguna belum login dan akun sudah dibuat dan berstatus aktif.
- **Alur utama:**
  1. Pengguna membuka halaman login.
  2. Pengguna mengisi nama pengguna dan kata sandi lalu menekan Masuk.
  3. Sistem memeriksa akun aktif dan membandingkan hash kata sandi.
  4. Sistem membuat sesi, mencatat login, dan menampilkan beranda sesuai role dalam maksimal 3 detik.
- **Alur alternatif:**
  - Pengguna membuka alamat halaman internal tanpa login: sistem mengarahkan ke halaman login.
- **Alur kegagalan:**
  - Kredensial salah: sistem menampilkan pesan umum yang tidak menyebut bagian mana yang salah, mencatat percobaan gagal, dan tidak membuat sesi.
  - Percobaan gagal ke-5 berturut-turut: sistem mengunci akun selama 15 menit (AS-03).
  - Nama pengguna atau kata sandi kosong: sistem menolak dengan pesan wajib diisi.
- **Pascakondisi:** sesi aktif terbentuk dan login tercatat; atau akun terkunci.

Diagram alur: [bpmn.xml](bpmn.xml).

## Acceptance criteria

1. **Given** akun aktif dengan kredensial valid, **When** pengguna menekan Masuk, **Then** beranda sesuai role tampil dalam maksimal 3 detik.
2. **Given** kredensial salah, **When** pengguna menekan Masuk, **Then** sistem menampilkan pesan umum dan tidak membuat sesi.
3. **Given** pengguna sudah gagal login 4 kali berturut-turut, **When** pengguna gagal untuk ke-5 kali, **Then** akun terkunci selama 15 menit.
4. **Given** pengguna belum login, **When** pengguna membuka alamat halaman internal, **Then** sistem mengarahkan ke halaman login.
5. **Given** nama pengguna atau kata sandi kosong, **When** pengguna menekan Masuk, **Then** sistem menolak dengan pesan wajib diisi.

## UI mockup

- [ui-mockup/login.png](ui-mockup/login.png)
- [ui-mockup/beranda.png](ui-mockup/beranda.png)
