# Test Scenario & Test Case: TS-01 Pengambilan Data Hulu dan Monitoring Kemutakhiran Sumber

## Informasi Dokumen
- **ID Functional Requirement:** FR-01
- **ID Test Scenario:** TS-01
- **Modul:** Laporan Penghimpunan dan Tutup Periode (K11)
- **Deskripsi:** Menguji pengambilan data hulu secara read-only, pencatatan waktu percobaan dan keberhasilan, validasi status kemutakhiran, serta penanganan kegagalan integrasi.
- **Acuan:** User Story FR-01, Acceptance Criteria AC-1 sampai AC-3, dan `field-validation.md` FR-01.
- **Jenis data:** Data sintetis/dummy; tidak menggunakan data pribadi atau data produksi.

## Prasyarat dan Catatan
1. Penguji telah masuk melalui login terpusat dan memiliki hak akses FR-01. Login bukan bagian dari pengujian layar fitur ini.
2. Sumber uji menggunakan kode sumber resmi yang telah didaftarkan pada lingkungan pengujian.
3. Kontrak API, batas periode aktif, dan ambang kemutakhiran harus disediakan/ditetapkan oleh pemilik sistem sebelum pengujian terkait dijalankan.
4. Simulasi API gagal/timeout dilakukan pada lingkungan pengujian, bukan dengan mengganggu layanan produksi.
5. Status `Pending` berarti test case belum dieksekusi; hasil aktual harus diisi setelah pengujian.

## Daftar Test Case

| TC ID | Skenario Pengujian | Langkah Pengujian | Data Uji | Hasil yang Diharapkan (Expected Result) | Status |
|---|---|---|---|---|---|
| TC-01-01 | Mengambil data dari sumber resmi dengan respons valid (Positive) | 1. Buka FR-01 Monitoring Sumber. 2. Pilih kode sumber resmi yang terdaftar. 3. Isi periode valid. 4. Jalankan Ambil/Sinkronkan Data. 5. Periksa hasil dan timestamp. | `source_system_code`: sumber resmi terdaftar; `period_code`: `2026-01`; respons API valid; timestamp contoh: `2026-01-31T09:30:00+07:00` | Data diterima secara read-only dan dicatat bersama identitas sumber, periode/batch, waktu percobaan, waktu berhasil, serta status yang sesuai. Data sumber tidak berubah. | Pending |
| TC-01-02 | Menolak kode subsistem hulu yang tidak terdaftar (Negative) | 1. Siapkan permintaan pengambilan dengan kode sumber yang tidak ada pada daftar resmi. 2. Jalankan validasi/pengambilan. 3. Amati pesan dan catatan hasil. | `source_system_code`: `SRC-UNKNOWN`; `period_code`: `2026-01` | Sistem menolak permintaan; sumber tidak dianggap valid dan tidak ada data yang ditandai berhasil diambil. Pesan kesalahan ditampilkan dalam bahasa Indonesia. | Pending |
| TC-01-03 | Menolak format periode yang tidak valid (Negative) | 1. Pilih sumber resmi. 2. Masukkan periode dengan format atau nilai bulan tidak valid. 3. Jalankan pengambilan. | `period_code`: `2026-1`, `2026-13`, atau `26-01` (uji masing-masing) | Sistem menolak nilai periode yang tidak sesuai format `YYYY-MM` atau bulan kalender valid. Pengambilan tidak dilanjutkan. | Pending |
| TC-01-04 | Menolak periode yang melewati batas periode aktif (Boundary/Negative) | 1. Pilih sumber resmi. 2. Masukkan periode yang melampaui batas periode aktif yang dikonfigurasi. 3. Jalankan pengambilan. | Periode uji: satu periode setelah batas aktif yang disepakati | Sistem menolak permintaan dan menampilkan pesan yang jelas. Batas periode aktif harus sudah dikonfirmasi; jangan menetapkan batas berdasarkan asumsi penguji. | Pending |
| TC-01-05 | Mencatat waktu percobaan ketika pengambilan berhasil (Positive/Integrity) | 1. Jalankan pengambilan dengan respons API valid. 2. Periksa log/detail percobaan. | `attempted_at`: timestamp ISO-8601 WIB; respons API sukses | `attempted_at` tercatat pada percobaan tersebut dan `last_synced_at` diperbarui ke waktu keberhasilan sesuai hasil sinkronisasi. | Pending |
| TC-01-06 | Mencatat waktu percobaan ketika API gagal atau timeout (Negative) | 1. Simulasikan API gagal/timeout. 2. Jalankan pengambilan. 3. Periksa status, waktu percobaan, dan pesan. | Respons API: error/timeout; `error_code_ref`: kode referensi sintetis | Sistem mencatat `attempted_at`, status `FAILED`, dan `error_code_ref`; menampilkan pesan yang jelas; tidak membuat data atau nominal pengganti. | Pending |
| TC-01-07 | Mempertahankan waktu sinkronisasi sukses terakhir setelah percobaan terbaru gagal (Integrity) | 1. Lakukan sinkronisasi sukses dan catat `last_synced_at`. 2. Lakukan percobaan berikutnya dengan API gagal. 3. Periksa kembali `last_synced_at`. | Percobaan 1: sukses; percobaan 2: timeout; timestamp contoh berbeda | Percobaan gagal tetap mencatat `attempted_at`, tetapi tidak menghapus atau menimpa `last_synced_at` dari percobaan sukses sebelumnya. | Pending |
| TC-01-08 | Menampilkan status PARTIAL dengan referensi error (Negative/Integrity) | 1. Simulasikan respons parsial sesuai kontrak API uji. 2. Jalankan pengambilan. 3. Periksa status dan referensi error. | Respons parsial; `error_code_ref`: `ERR-PART-001` | Sistem menampilkan status `PARTIAL` dan mewajibkan `error_code_ref`. Data parsial tidak dinyatakan sepenuhnya sukses. | Pending |
| TC-01-09 | Menampilkan status STALE ketika data melewati ambang kemutakhiran (Boundary) | 1. Siapkan respons valid dengan timestamp sumber yang lebih lama dari ambang kemutakhiran yang disepakati. 2. Jalankan pengambilan. 3. Periksa status dan timestamp. | Timestamp sumber sintetis yang melewati ambang stale terkonfigurasi | Sistem menandai data `STALE`, menampilkan timestamp yang relevan, dan tidak menyatakannya sebagai data mutakhir. Ambang harus dikonfirmasi sebelum eksekusi. | Pending |
| TC-01-10 | Pengambilan berulang tidak menimbulkan duplikasi transaksi (Integrity) | 1. Jalankan pengambilan untuk sumber dan batch yang sama. 2. Ulangi pengambilan dengan identitas batch yang sama. 3. Bandingkan data yang tersedia untuk proses rekap. | Sumber dan batch sintetis yang sama; dua percobaan pengambilan | Pengambilan berulang tidak menimbulkan duplikasi transaksi pada rekap dan timestamp keberhasilan terakhir tetap tercatat sesuai hasil aktual. | Pending |
| TC-01-11 | Memastikan data hulu tidak berubah setelah pengambilan (Integrity) | 1. Catat kondisi data sintetis pada sumber uji sebelum pengambilan. 2. Jalankan pengambilan. 3. Bandingkan kondisi sumber setelah pengambilan. | Snapshot data sintetis sebelum/sesudah pengambilan | Proses FR-01 bersifat read-only; tidak mengubah catatan atau nilai pada sistem hulu. | Pending |
| TC-01-12 | Memastikan status SUCCESS tidak diberikan pada respons error/timeout (Negative) | 1. Simulasikan respons error atau timeout. 2. Jalankan pengambilan. 3. Periksa `sync_status`. | Respons API error/timeout | Sistem tidak boleh menetapkan `SUCCESS`; status harus mencerminkan kegagalan, waktu percobaan tercatat, dan referensi error tersedia. | Pending |

## Catatan Pelaksanaan
- Isi kolom Status dengan `Pass` atau `Fail` setelah test case dijalankan; pertahankan `Pending` sebelum ada hasil aktual.
- Catat bukti pengujian (screenshot/log sintetis) dan versi build/lingkungan bila tersedia.
- Jika kontrak API, daftar sumber resmi, batas periode aktif, atau ambang kemutakhiran belum disepakati, tandai test case terkait sebagai **Blocked/Belum dapat diuji** pada catatan pelaksanaan; jangan mengarang nilai konfigurasi.
