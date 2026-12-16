# User Story — FR-PPTD-010-Dashboard-Transparansi

## Ringkasan
Menampilkan dashboard publik berisi penghimpunan, posisi dan penggunaan dana per peruntukan serta rekap penerima manfaat anonymized.

## User Story

### US-01
Sebagai sekretariat, saya ingin melihat data rekapitulasi yang relevan agar dapat memastikan informasi yang akan disajikan kepada publik sesuai lingkup transparansi.

**Acceptance Criteria (Given–When–Then)**
- Given pengguna memiliki akses sesuai peran, when halaman dibuka, then data yang relevan ditampilkan.
- Given API sumber tersedia, when data diambil, then nilai dan timestamp snapshot tercatat.
- Given data bersifat sensitif atau rekap sangat kecil, when data akan ditampilkan, then identitas tidak ditampilkan dan rekap dapat disembunyikan/digabung.

### US-02
Sebagai staf portal, saya ingin mengambil data agregat dari API subsistem sumber agar portal tidak menjadi sumber angka dan tidak menyimpan data pribadi.

**Acceptance Criteria (Given–When–Then)**
- Given pengguna memiliki akses sesuai peran, when halaman dibuka, then data yang relevan ditampilkan.
- Given API sumber tersedia, when data diambil, then nilai dan timestamp snapshot tercatat.
- Given data bersifat sensitif atau rekap sangat kecil, when data akan ditampilkan, then identitas tidak ditampilkan dan rekap dapat disembunyikan/digabung.

### US-03
Sebagai pengguna publik, saya ingin membaca informasi transparansi yang telah disetujui agar dapat memahami penghimpunan serta posisi dan penggunaan dana.

**Acceptance Criteria (Given–When–Then)**
- Given pengguna memiliki akses sesuai peran, when halaman dibuka, then data yang relevan ditampilkan.
- Given API sumber tersedia, when data diambil, then nilai dan timestamp snapshot tercatat.
- Given data bersifat sensitif atau rekap sangat kecil, when data akan ditampilkan, then identitas tidak ditampilkan dan rekap dapat disembunyikan/digabung.

## Batasan & Catatan
- Seluruh angka berasal dari API subsistem hulu; portal tidak menghitung ulang angka sumber.
- Tidak menyimpan data pribadi penerima manfaat maupun identitas donatur.
- Data publik harus melalui pemeriksaan/persetujuan sekretariat sebelum publikasi.
- Snapshot disimpan bersama waktu pengambilan agar halaman tetap tersedia saat API hulu tidak aktif.
- PDF yang sudah diterbitkan disimpan immutable (tidak ditimpa).
- Ketentuan rincian data publik dan ambang penyembunyian rekap kecil perlu dikonfirmasi dengan klien.
