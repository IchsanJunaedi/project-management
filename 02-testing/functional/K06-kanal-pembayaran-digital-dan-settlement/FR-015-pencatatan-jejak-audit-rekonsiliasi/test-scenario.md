# Test Scenario & Test Case: FR-015 - Pencatatan Jejak Audit Rekonsiliasi

## Informasi Dokumen
- **Modul:** K06 - Kanal Pembayaran Digital dan Settlement
- **Functional Requirement:** FR-015 (Pencatatan Jejak Audit Rekonsiliasi)
- **Tipe Pengujian:** Functional Testing

## Daftar Test Case

| ID | Skenario Pengujian | Tipe | Langkah Pengujian | Data Uji | Hasil yang Diharapkan | Status |
|---|---|---|---|---|---|---|
| TC-015-01 | Perekaman jejak audit saat status transaksi / file berubah | Positif | 1. Lakukan perubahan status rekonsiliasi, sinkronisasi, atau impor file settlement.<br>2. Periksa tabel/log jejak audit. | old_status: NONE, 
ew_status: PENDING, ctor_id: USR-001, external_tx_id: EXT-001, ile_hash: SHA-256 valid | Tersimpan udit_id, ctor_id, 	imestamp berformat ISO-8601, old_status, 
ew_status, dan ile_hash (jika ada). | Belum Diuji |
| TC-015-02 | Deteksi file settlement duplikat & pencatatan audit | Negatif | 1. Unggah ulang file settlement dengan ile_hash dan periode yang sama.<br>2. Periksa status respons dan audit log. | ile_hash: sama dengan file sebelumnya, periode sama | Sistem menandai **DUPLICATE_FILE** dan mencatat kejadian tersebut di audit log tanpa menambah transaksi ganda. | Belum Diuji |
| TC-015-03 | Validasi format ile_hash bukan SHA-256 hex 64 karakter | Negatif | 1. Kirim data audit batch dengan ile_hash tidak valid. | ile_hash: hash-pendek | Sistem menolak pencatatan dengan pesan error: **"Hash file tidak valid"**. | Belum Diuji |
| TC-015-04 | Validasi format 	imestamp bukan ISO-8601 | Negatif | 1. Kirim data log audit dengan format waktu tidak valid. | 	imestamp: 28-12-2026 14:00 | Sistem menolak pencatatan dengan pesan error: **"Format waktu tidak valid"**. | Belum Diuji |
| TC-015-05 | Validasi field wajib (external_tx_id, old_status, ctor_id) kosong | Negatif | 1. Kirim data log audit dengan salah satu field wajib dikosongkan. | external_tx_id: kosong | Sistem menolak pencatatan dengan pesan error sesuai field yang kosong (misal: **"ID transaksi eksternal wajib diisi"**). | Belum Diuji |

