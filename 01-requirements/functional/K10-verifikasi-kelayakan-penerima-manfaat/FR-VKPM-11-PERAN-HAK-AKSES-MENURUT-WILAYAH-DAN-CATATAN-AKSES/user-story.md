# FR-K8-020 Peran, hak akses menurut wilayah, dan catatan akses

Status: DRAF. Kelompok 10, Verifikasi Kelayakan Penerima Manfaat (klaster K8). Di SRS v2.0 fitur ini bernama FR-VKPM-11.

| Atribut | Isi |
|---|---|
| Prioritas | Must (peran dan akses); Should (catatan akses) |
| Aktor | Admin |
| Sumber | Lembar pendaftaran (RBAC; tabel peran; TOTP) |
| Task proses | T-01 sampai T-09 |
| Bergantung pada | Akun Google, tabel peran, dan data wilayah pendampingan dari Kelompok 9 |

## User story

- **US-01.** Sebagai **Admin**, saya ingin menambah akun Google beserta perannya, supaya akun yang berwenang dapat masuk ke subsistem.
- **US-02.** Sebagai **Admin**, saya ingin mengaktifkan atau menonaktifkan akun dan melihat status TOTP, supaya hak akses dapat dikelola.
- **US-03.** Sebagai **pendamping**, saya hanya ingin membuka data penerima pada wilayah pendampingan saya, supaya data di luar wilayah tidak dapat diakses.
- **US-04.** Sebagai **staf**, saya ingin wajib menyelesaikan TOTP pada login, supaya autentikasi memiliki lapisan kedua.
- **US-05.** Sebagai **Admin**, saya ingin melihat catatan pembukaan data penerima, supaya aktivitas akses dapat diaudit.

## Alur

- **Prakondisi:** Admin sudah login; autentikasi Google dan konfigurasi peran tersedia.
- **Alur utama:**
  1. Admin membuka halaman peran dan wilayah.
  2. Admin memasukkan akun Google dan memilih peran.
  3. Sistem memvalidasi akun dan menyimpan akun serta perannya.
  4. Sistem menampilkan wilayah dari data Kelompok 9 untuk peran pendamping.
  5. Pengguna membuka data sesuai haknya; sistem mencatat siapa, data apa, dan kapan.
- **Alur alternatif:**
  - Admin mengaktifkan atau menonaktifkan akun.
  - Admin membuka tab catatan akses yang bersifat hanya baca.
- **Alur kegagalan:**
  - Akun Google tidak valid atau sudah terdaftar: sistem menolak.
  - Peran belum dipilih: sistem menolak.
  - Pendamping mencoba tautan langsung ke penerima di luar wilayah: sistem menjawab 403.
  - Akun nonaktif: login ditolak.
- **Pascakondisi:** akun baru dapat login sesuai perannya; pembukaan data dicatat.

Diagram alur: [bpmn.xml](bpmn.xml).

## Acceptance criteria

1. **Given** pendamping dengan wilayah Kec. Contoh, **When** pendamping membuka penerima di Kec. Lain lewat tautan langsung, **Then** sistem menolak dengan 403.
2. **Given** Admin menambah akun dan peran, **When** Admin menyimpan, **Then** akun dapat login dan hanya melihat menu perannya.
3. **Given** pengguna membuka data penerima, **When** Admin melihat catatan akses, **Then** catatan menampilkan pengguna, penerima, dan waktu.
4. **Given** akun nonaktif, **When** akun mencoba login, **Then** login ditolak.

## UI mockup

Satu layar: **Peran dan wilayah** (daftar akun, formulir tambah akun, wilayah baca saja, dan catatan akses).

![Peran dan wilayah](ui-mockup/peran-dan-wilayah.png)

Rincian field dan aturannya ada di [field-validation.md](field-validation.md).

## Catatan dan hal yang belum pasti

- Tabel peran lengkap dan daftar menu tiap peran menunggu konfirmasi.
- Masa berlaku wilayah pendamping ditangani sebagai data Kelompok 9.
- Aturan akses untuk pihak berwenang dan petugas verifikasi menunggu tabel peran final.
- Seluruh alur masih draf sampai dikonfirmasi BMTZ. Mockup memakai data sintetis.

Skenario pengujian: `02-testing/functional/FR-K8-020-PERAN-HAK-AKSES-DAN-CATATAN-AKSES/test-scenario.md`.
