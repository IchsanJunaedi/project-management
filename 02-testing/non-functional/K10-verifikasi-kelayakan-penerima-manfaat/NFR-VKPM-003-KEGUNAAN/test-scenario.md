# Test Scenario NFR-VKPM-003-KEGUNAAN

Status: DRAF. Data uji memakai data sintetis.

## NFR-U1: Antarmuka Responsif untuk Lapangan

**Kriteria lulus:** Dapat dipakai pada lebar layar 360 px tanpa gulir horizontal.

| ID Uji | Jenis | Kondisi awal | Langkah | Hasil diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|---|
| TS-U1-01 | Positif | Ponsel atau emulasi lebar 360 px | Isi hasil survei dari Survei saya sampai terkirim | Selesai tanpa gulir horizontal | | Belum diuji |

## NFR-U2: Pesan Galat Informatif dan Isian Tidak Hilang

**Kriteria lulus:** Pesan sesuai dokumen field-validation; tampil di bawah kolom; isian pengguna tidak terhapus saat galat.

| ID Uji | Jenis | Kondisi awal | Langkah | Hasil diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|---|
| TS-U2-01 | Negatif | Form hasil survei terisi sebagian | Kosongkan Kondisi sosial-ekonomi, kirim | Pesan "Kondisi wajib diisi." di bawah kolom; isian lain tetap | | Belum diuji |

## NFR-U3: Konsistensi dengan Design System BMTZ dan Konfirmasi Aksi

**Kriteria lulus:** 100% layar mengikuti Design System dan Panduan UI BMTZ v0.1; dialog konfirmasi menyebut nama objek.

| ID Uji | Jenis | Kondisi awal | Langkah | Hasil diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|---|
| TS-U3-01 | Positif | Design System BMTZ v0.1 tersedia | Periksa tiap layar; pilih Tidak layak lalu simpan | Tampilan sesuai; konfirmasi menyebut nama pemohon | | Belum diuji |

## NFR-U4: Aksesibilitas WCAG AA

**Kriteria lulus:** Kontras teks >= 4,5:1; seluruh form dapat dioperasikan dengan keyboard; status selalu disertai teks, tidak hanya warna.

| ID Uji | Jenis | Kondisi awal | Langkah | Hasil diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|---|
| TS-U4-01 | Positif | Layar utama tersedia | Jalankan pemeriksa aksesibilitas; operasikan form hanya dengan keyboard | Kontras >= 4,5:1; semua kontrol terjangkau; status punya teks | | Belum diuji |
