# FR-VKPM-03 Pencatatan hasil survei tanpa koneksi dan sinkronisasi

Status: DRAF. Kelompok 10, Verifikasi Kelayakan Penerima Manfaat.

| Atribut | Isi |
|---|---|
| Prioritas | Must |
| Aktor | Pendamping |
| Sumber | Lembar pendaftaran Kelompok 10 (perangkat tetap bekerja tanpa koneksi) |
| Task proses | T-02 Mencatat hasil survei di lapangan |
| Bergantung pada | FR-VKPM-01 (tugas yang sudah termuat di perangkat); FR-VKPM-02 (formulir hasil survei dan aturan validasinya); FR-VKPM-11 (login dan akun pendamping) |

## User story

- **US-01.** Sebagai **pendamping**, saya ingin tetap bisa mencatat hasil survei dan foto saat tidak ada koneksi, supaya pekerjaan di lapangan tidak berhenti.
- **US-02.** Sebagai **pendamping**, saya ingin hasil yang dicatat tanpa koneksi ditandai "Menunggu dikirim" dan terkirim otomatis saat koneksi pulih, supaya saya tidak perlu mengirim satu per satu.
- **US-03.** Sebagai **pendamping**, saya ingin menekan "Kirim sekarang" untuk mencoba mengirim seluruh antrean, supaya saya bisa memastikan hasil terkirim saat koneksi sudah ada.
- **US-04.** Sebagai **pendamping**, saya ingin hasil yang gagal terkirim tetap aman di perangkat dan dicoba lagi, tanpa hilang atau terkirim ganda, supaya hasil kunjungan tidak rusak.
- **US-05.** Sebagai **pihak BMTZ**, saya ingin data survei di perangkat tidak dapat dibuka bila akun pendamping dinonaktifkan atau perangkat hilang, supaya data pribadi penerima manfaat terlindungi.

## Alur

- **Prakondisi:** pendamping sudah membuka aplikasi saat ada koneksi dan tugasnya sudah termuat di perangkat.
- **Alur utama:**
  1. Pendamping mencatat hasil survei saat tanpa koneksi (formulir sama dengan FR-VKPM-02).
  2. Aplikasi menyimpannya di perangkat dan menandai "Menunggu dikirim".
  3. Saat koneksi pulih, aplikasi mengirim otomatis.
  4. Server menyimpan dan mengonfirmasi.
  5. Tanda berubah menjadi "Terkirim" dan salinan di perangkat dihapus.
- **Alur alternatif:**
  - Pendamping menekan "Kirim sekarang".
  - Ada koneksi saat mencatat: hasil langsung dikirim ke server.
- **Alur kegagalan:**
  - Pengiriman gagal atau terputus: hasil tetap di perangkat, ditandai "Gagal kirim, coba lagi", dan dicoba lagi. Pesan: "Hasil belum terkirim. Akan dicoba lagi saat ada koneksi."
  - Hasil yang sudah ada di server tidak ditimpa tanpa pemberitahuan.
  - Akun pendamping dinonaktifkan atau perangkat hilang: data lokal tidak dapat dibuka tanpa login ulang; hasil yang sudah terkirim tidak terpengaruh.
- **Pascakondisi:** tidak ada hasil survei yang hilang atau terkirim dua kali. Setelah sampai di server, hasil mengikuti alur FR-VKPM-02 (menunggu pemeriksaan petugas).

Diagram alur: [bpmn.xml](bpmn.xml).

## Keterkaitan dengan FR lain

| FR | Hubungan | Hal yang disepakati |
|---|---|---|
| FR-VKPM-01 (penugasan) | Tugas dimuat ke perangkat saat ada koneksi | Hanya tugas milik pendamping yang termuat |
| FR-VKPM-02 (hasil survei) | Formulir, aturan validasi, dan pemeriksaan petugas yang sama | Aturan validasi identik luring dan daring. Setelah terkirim, status pemohon tetap "Ditugaskan" sampai petugas menyatakan lengkap |
| FR-VKPM-11 (hak akses) | Login dan penonaktifan akun | Akun nonaktif tidak dapat membuka data lokal tanpa login ulang |
| Semua FR lain | Status kirim ("Menunggu dikirim", "Gagal kirim", "Terkirim") adalah penanda pengiriman di perangkat, bukan status pemohon | Rekap (FR-VKPM-10) memakai status pemohon, bukan status kirim |

## Acceptance criteria

1. **Given** pendamping telah memuat tugasnya saat ada koneksi dan kini tanpa koneksi, **When** pendamping mengisi dan menyimpan hasil survei, **Then** hasil tersimpan di perangkat dan berstatus "Menunggu dikirim".
2. **Given** hasil survei menunggu dikirim, **When** koneksi pulih, **Then** hasil dikirim otomatis, tercatat di server satu kali, dan tanda berubah menjadi "Terkirim".
3. **Given** pengiriman terputus di tengah jalan, **When** pendamping mengirim ulang, **Then** server tidak membuat catatan ganda dan tidak menimpa hasil yang sudah ada tanpa pemberitahuan.
4. **Given** perangkat hilang atau dikunci, **When** akun pendamping dinonaktifkan, **Then** data lokal tidak dapat dibuka tanpa login ulang dan hasil yang sudah terkirim tidak terpengaruh.
5. **Given** tiga hasil dan 15 foto menunggu dikirim, **When** koneksi pulih, **Then** seluruhnya terkirim tanpa ada yang hilang. *(dari test scenario)*

## UI mockup

Dua layar:

1. **Hasil survei, mode luring** (layar input): formulir FR-VKPM-02 dengan spanduk mode luring.

   ![Hasil survei luring](ui-mockup/hasil-survei-luring.png)

2. **Menunggu dikirim**: daftar hasil yang belum terkirim dengan status kirim dan tombol "Kirim sekarang".

   ![Menunggu dikirim](ui-mockup/menunggu-dikirim.png)

Rincian field dan aturannya ada di [field-validation.md](field-validation.md).

## Catatan

- Data di perangkat hanya dapat dibuka setelah login dan dihapus dari perangkat begitu server mengonfirmasi hasil diterima.
- Bila hasil yang sama sudah ada di server, pendamping diberi pemberitahuan "Hasil ini sudah ada di server", hasil di server tidak diubah, dan hasil di perangkat ditandai "Gagal kirim".
- Seluruh data pada mockup adalah data fiktif.

Skenario pengujian: `02-testing/functional/K10-verifikasi-kelayakan-penerima-manfaat/FR-VKPM-03-Hasil-Survei-Luring/test-scenario.md`.
