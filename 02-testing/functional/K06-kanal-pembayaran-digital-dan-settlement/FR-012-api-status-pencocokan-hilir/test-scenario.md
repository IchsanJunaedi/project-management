# Test Scenario & Test Case: FR-012 - API Status Pencocokan Hilir

## Informasi Dokumen
- **Modul:** K06 - Kanal Pembayaran Digital dan Settlement
- **Functional Requirement:** FR-012 (API Status Pencocokan Hilir)
- **Tipe Pengujian:** Functional Testing

## Daftar Test Case

| ID | Skenario Pengujian | Tipe | Langkah Pengujian | Data Uji | Hasil yang Diharapkan | Status |
|---|---|---|---|---|---|---|
| TC-012-01 | Permintaan API dengan rentang tanggal valid (<= 31 hari) | Positif | 1. Kirim permintaan GET ke endpoint status pencocokan hilir.<br>2. Sertakan parameter tanggal mulai & akhir berjarak <= 31 hari. | start_date=2026-12-01&end_date=2026-12-15 | API mengembalikan respons **200 OK** berupa JSON status pencocokan, dan akses tercatat di log. | Belum Diuji |
| TC-012-02 | Permintaan API dengan rentang tanggal melebihi 31 hari | Negatif | 1. Kirim permintaan GET dengan selisih tanggal mulai & akhir > 31 hari. | start_date=2026-11-01&end_date=2026-12-15 | API menolak permintaan dan mengembalikan respons **400 Bad Request** beserta pesan validasi maksimal 31 hari. | Belum Diuji |
| TC-012-03 | Permintaan API tanpa parameter tanggal wajib | Negatif | 1. Kirim permintaan GET tanpa menyertakan start_date atau end_date. | Parameter kosong | API menolak permintaan dan mengembalikan respons **400 Bad Request** dengan keterangan parameter wajib belum diisi. | Belum Diuji |
| TC-012-04 | Permintaan API dengan rentang tanggal terbalik | Negatif | 1. Kirim permintaan GET dengan start_date lebih besar dari end_date. | start_date=2026-12-20&end_date=2026-12-10 | API mengembalikan respons **400 Bad Request** dengan pesan rentang tanggal tidak valid. | Belum Diuji |

