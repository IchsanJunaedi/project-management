# Test Scenario NFR-VKPM-001-KEAMANAN

Status: DRAF. Data uji memakai data sintetis.

## NFR-S1: Autentikasi Akun Google, TOTP, dan Sesi

**Kriteria lulus:** Akun tidak terdaftar atau nonaktif ditolak 100%; staf tanpa TOTP tidak dapat mengakses data penerima; masa sesi maksimal 8 jam (usulan).

| ID Uji | Jenis | Kondisi awal | Langkah | Hasil diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|---|
| TS-S1-01 | Positif | Staf aktif, TOTP terdaftar | Login akun Google, masukkan kode TOTP benar | Masuk, hanya menu sesuai peran tampil | | Belum diuji |
| TS-S1-02 | Negatif | Akun nonaktif; akun tak terdaftar; staf dengan kode TOTP salah | Coba login dengan masing-masing akun | Ketiganya ditolak, data penerima tidak bisa diakses | | Belum diuji |
| TS-S1-03 | Negatif | Sesi aktif | Diamkan lebih dari 8 jam lalu buka data penerima | Diminta login ulang | | Belum diuji |

## NFR-S2: Enkripsi Data Pribadi saat Transit dan Disimpan

**Kriteria lulus:** TLS 1.2 atau lebih baru untuk seluruh komunikasi; AES-256 untuk basis data, berkas foto, cadangan, dan data lokal.

| ID Uji | Jenis | Kondisi awal | Langkah | Hasil diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|---|
| TS-S2-01 | Positif | Lingkungan uji dengan HTTPS | Pindai TLS; periksa konfigurasi enkripsi basis data, berkas foto, cadangan | Hanya TLS 1.2+; semua penyimpanan AES-256 | | Belum diuji |
| TS-S2-02 | Negatif | Server berjalan | Akses lewat HTTP atau TLS 1.1 | Ditolak atau dialihkan ke HTTPS tanpa data terkirim | | Belum diuji |

## NFR-S3: Kontrol Akses menurut Peran dan Wilayah di Server

**Kriteria lulus:** Permintaan langsung tanpa hak, termasuk tautan ke penerima di luar wilayah pendamping, ditolak dengan HTTP 403; pendamping hanya melihat tugas miliknya.

| ID Uji | Jenis | Kondisi awal | Langkah | Hasil diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|---|
| TS-S3-01 | Positif | Pendamping wilayah Kec. A | Buka penerima di Kec. A yang ditugaskan kepadanya | Data tampil | | Belum diuji |
| TS-S3-02 | Negatif | Pendamping wilayah Kec. A | Buka tautan langsung penerima di Kec. B | HTTP 403 | | Belum diuji |
| TS-S3-03 | Negatif | Login sebagai petugas verifikasi | Kirim permintaan API simpan keputusan | HTTP 403, tidak ada data berubah | | Belum diuji |

## NFR-S4: Kepatuhan UU Pelindungan Data Pribadi

**Kriteria lulus:** Tidak ada foto tersimpan tanpa izin tercatat; foto ditolak bila izin tidak dicentang; masa retensi data ditetapkan BMTZ sebelum rilis; tidak ada pelacak pihak ketiga; data pengembangan dan uji memakai data sintetis.

| ID Uji | Jenis | Kondisi awal | Langkah | Hasil diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|---|
| TS-S4-01 | Positif | Penerima mengizinkan foto | Centang izin, unggah foto, kirim; periksa permintaan jaringan | Foto tersimpan dengan catatan izin; tidak ada panggilan ke pelacak pihak ketiga | | Belum diuji |
| TS-S4-02 | Negatif | Izin foto tidak dicentang | Kirim foto lewat permintaan API langsung | Ditolak, tidak ada foto tersimpan | | Belum diuji |

## NFR-S5: Catatan Akses Data Penerima Bersifat Append-Only

**Kriteria lulus:** 100% pembukaan detail tercatat; tidak ada endpoint atau UI untuk mengubah atau menghapus catatan, termasuk bagi Admin.

| ID Uji | Jenis | Kondisi awal | Langkah | Hasil diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|---|
| TS-S5-01 | Positif | Pengguna berhak | Buka detail profil, survei, foto, dan penilaian | Tiap pembukaan tercatat: pengguna, data, waktu | | Belum diuji |
| TS-S5-02 | Negatif | Login sebagai Admin | Coba ubah atau hapus catatan akses lewat UI dan API | Tidak ada fitur; permintaan ditolak | | Belum diuji |

## NFR-S6: Perlindungan Data Survei di Perangkat

**Kriteria lulus:** Data lokal terenkripsi; akses luring terkunci setelah 24 jam tanpa verifikasi ke server (usulan); 0 salinan lokal tersisa setelah status "Terkirim".

| ID Uji | Jenis | Kondisi awal | Langkah | Hasil diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|---|
| TS-S6-01 | Positif | Hasil berstatus Menunggu dikirim | Sambungkan koneksi sampai Terkirim, periksa penyimpanan perangkat | Salinan lokal sudah terhapus | | Belum diuji |
| TS-S6-02 | Negatif | Perangkat luring berisi data survei | Periksa penyimpanan tanpa login; majukan waktu lebih dari 24 jam | Data tidak terbaca; akses terkunci sampai verifikasi ke server | | Belum diuji |

## NFR-S7: Penyimpanan Atomik (Semua Tersimpan atau Tidak Sama Sekali)

**Kriteria lulus:** Bila satu langkah gagal (diuji dengan menyuntikkan galat), seluruh perubahan dibatalkan dan status pemohon tidak berubah.

| ID Uji | Jenis | Kondisi awal | Langkah | Hasil diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|---|
| TS-S7-01 | Positif | Pemohon berstatus Dinilai | Simpan keputusan Layak | Keputusan, status, riwayat, masa berlaku tersimpan semua | | Belum diuji |
| TS-S7-02 | Negatif | Galat disuntikkan pada penyimpanan masa berlaku | Simpan keputusan Layak | Tidak ada yang tersimpan; status tetap Dinilai | | Belum diuji |

## NFR-S8: Keamanan API Antarsistem

**Kriteria lulus:** Kredensial tidak sah ditolak 401/403; respons rekap Kelompok 12 tidak memuat nama, NIK, alamat, foto, atau identitas lain.

| ID Uji | Jenis | Kondisi awal | Langkah | Hasil diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|---|
| TS-S8-01 | Positif | Kredensial sah Kelompok 12 | Panggil API rekap | 200; hanya agregat dan waktu pembaruan | | Belum diuji |
| TS-S8-02 | Negatif | Kredensial salah; kredensial Kelompok 12 | Panggil rekap dengan kredensial salah; panggil endpoint status Kelompok 9 dengan kredensial Kelompok 12 | 401 atau 403 | | Belum diuji |

## NFR-S9: Validasi di Server, Pemeriksaan Unggahan, dan Kredensial

**Kriteria lulus:** Permintaan langsung dengan isian tidak valid ditolak; hanya JPG/PNG (dicek dari isi berkas) maksimal 5 MB dan 5 foto; pemindai rahasia 0 temuan; proteksi CSRF pada aksi ubah data.

| ID Uji | Jenis | Kondisi awal | Langkah | Hasil diharapkan | Hasil aktual | Status |
|---|---|---|---|---|---|---|
| TS-S9-01 | Positif | Pendamping punya tugas | Unggah 5 foto JPG/PNG berukuran tepat 5 MB | Diterima | | Belum diuji |
| TS-S9-02 | Negatif | Pendamping punya tugas | Kirim langsung ke API: berkas PDF diganti nama .jpg, foto lebih dari 5 MB, foto keenam, isian wajib kosong | Semua ditolak server | | Belum diuji |
| TS-S9-03 | Negatif | Sesi aktif; repository proyek | Kirim aksi ubah data tanpa token CSRF; jalankan pemindai rahasia | Permintaan ditolak; 0 temuan | | Belum diuji |
