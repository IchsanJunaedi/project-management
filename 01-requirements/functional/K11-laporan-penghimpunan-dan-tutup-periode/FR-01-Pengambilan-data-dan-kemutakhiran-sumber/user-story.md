# User Story — FR-01 Pengambilan Data Hulu & Monitoring Kemutakhiran Sumber

- **ID:** FR-01
- **Aktor utama:** Petugas Penghimpunan
- **Aktor pendukung:** Keuangan
- **Prasyarat:** Pengguna telah masuk melalui satu login terpusat dan memiliki hak akses FR-01. Data sumber tersedia melalui API/antarmuka yang disepakati. Tidak ada form login pada layar fitur.
- **Keluaran:** Data hulu beserta status kemutakhiran, timestamp, dan catatan kendala. Data yang lolos pemeriksaan tersedia sebagai masukan FR-02.

## User Story Utama
Sebagai **Petugas Penghimpunan**, saya ingin mengambil dan memantau data dari sumber hulu agar data untuk rekapitulasi penghimpunan memiliki status kemutakhiran dan kendala yang dapat ditelusuri.

## Skenario Utama (Normal)
1. Petugas membuka **FR-01 — Monitoring Sumber**.
2. Sistem menampilkan daftar sumber, periode/batch, status, timestamp pembaruan, dan ringkasan data.
3. Petugas memilih sumber dan periode yang diperlukan.
4. Petugas menjalankan **Ambil/Sinkronkan Data Hulu** atau **Tarik Data** pada sumber tertentu.
5. Sistem meminta data dan memeriksa keberhasilan respons serta kesesuaiannya dengan kontrak data.
6. Jika data berhasil diterima, valid, sinkron, dan memenuhi ambang kemutakhiran yang disepakati, sistem memperbarui timestamp dan status menjadi **Up-to-date**.
7. Sistem menampilkan hasil; data yang lolos pemeriksaan siap digunakan FR-02.

## Skenario Alternatif/Kendala
- **Data tertunda:** respons valid tetapi timestamp berada di luar ambang kemutakhiran. Sistem memberi status **Tertunda/Perlu Update**, menampilkan timestamp, dan tidak menandainya Up-to-date.
- **Data tidak sinkron/anomali:** respons diterima tetapi struktur, periode, identitas batch, atau metadata tidak sesuai kontrak. Sistem memberi status **Kendala/Tidak Sinkron**, menyimpan ringkasan masalah, dan tidak meneruskan data sebagai data siap pakai FR-02.
- **Gagal tarik/sumber tidak tersedia:** permintaan gagal atau timeout. Sistem mencatat waktu percobaan dan ringkasan kegagalan, lalu memberi status **Gagal Tarik/Kendala**. Petugas dapat mencoba ulang atau mencatat tindak lanjut; sistem tidak membuat nilai pengganti.
- **Penanganan:** Petugas membuka detail sumber, meninjau masalah, lalu memilih **Coba Tarik Ulang** atau **Catat Keterangan/Tandai Dicek**. Status hanya berubah berdasarkan hasil pemeriksaan baru yang valid.

## Acceptance Criteria
| ID | Kriteria penerimaan |
|---|---|
| AC-01.1 | Pengguna berhak akses dapat melihat daftar sumber beserta status dan timestamp terakhir. |
| AC-01.2 | Petugas dapat memilih sumber dan menjalankan pengambilan; sistem menampilkan hasil untuk setiap sumber. |
| AC-01.3 | Status Up-to-date hanya diberikan jika respons berhasil, sesuai kontrak, dan timestamp memenuhi ambang yang disetujui. |
| AC-01.4 | Data tertunda, tidak sinkron, atau gagal tarik ditampilkan dengan status dan ringkasan kendala serta tidak ditandai Up-to-date. |
| AC-01.5 | Detail menampilkan nama sumber, periode/batch, timestamp sumber, waktu percobaan terakhir, status, dan kendala bila ada. |
| AC-01.6 | Petugas dapat mencoba ulang dan/atau menyimpan catatan tindak lanjut; tindakan dan waktunya tercatat. |
| AC-01.7 | Hanya data lolos pemeriksaan yang ditandai siap untuk FR-02; FR-01 tidak mengubah substansi data sumber. |
| AC-01.8 | Layar menampilkan role aktif tanpa meminta login ulang. |

## Batasan dan Asumsi
- Integrasi melalui API/antarmuka resmi; tidak mengakses basis data sumber secara langsung.
- FR-01 tidak menghitung ulang nominal, mengubah transaksi sumber, atau mengarang data.
- Daftar sumber, kontrak payload, ambang kemutakhiran, aturan retry, dan pemetaan status perlu dikonfirmasi dengan pemilik sumber.
- Gunakan data dummy/sintetis sampai persetujuan pemrosesan data proyek ditetapkan; hindari data pribadi.

