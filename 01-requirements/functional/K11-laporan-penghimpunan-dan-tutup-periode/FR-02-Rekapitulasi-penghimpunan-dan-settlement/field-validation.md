# Field Validation — FR-02

| Nama Field | Tipe Data | Wajib/Opsional | Aturan Validasi/Format | Pesan Error |
|---|---|---|---|---|
| Filter Periode — Mulai | Tanggal `YYYY-MM-DD` | Wajib untuk pencarian periode | Tanggal valid, tidak setelah tanggal akhir, berada pada rentang data tersedia | “Tanggal mulai tidak valid atau melebihi tanggal akhir.” |
| Filter Periode — Akhir | Tanggal `YYYY-MM-DD` | Wajib untuk pencarian periode | Tanggal valid dan sama dengan/setelah tanggal mulai | “Tanggal akhir tidak valid atau lebih awal dari tanggal mulai.” |
| Filter Sumber Penghimpunan | ID sumber (string/UUID) | Opsional; default semua sumber siap | Harus terdaftar dan tersedia dari FR-01; sumber yang belum lolos pemeriksaan diberi penanda dan tidak diam-diam disertakan | “Sumber tidak tersedia atau belum lolos pemeriksaan FR-01.” |
| Status Settlement | Enum `SETTLED`, `PENDING`, `ISSUE` | Opsional sebagai filter; wajib pada setiap batch | Hanya nilai enum/pemetaan kontrak; tidak diedit langsung melalui filter | “Status settlement tidak dikenali. Periksa pemetaan status sumber.” |
| Nominal/Total Penghimpunan | Desimal sesuai kontrak, mata uang IDR | Wajib pada record valid; baca-saja | Numerik non-negatif; presisi dan mata uang sesuai kontrak; agregasi tidak mencampur mata uang/periode | “Nominal tidak valid atau format mata uang tidak sesuai kontrak sumber.” |
| Referensi Transaksi/Batch | String/ID unik | Wajib untuk rincian batch | Tidak kosong; unik dalam ruang lingkup sumber; tampilkan hanya identifier yang diperlukan | “Referensi batch tidak tersedia atau duplikat.” |
| Catatan Kendala Settlement | Teks | Opsional; wajib jika status ISSUE dan sumber tidak menyediakan alasan | 5–1.000 karakter setelah trim; bukan spasi saja; tanpa data pribadi/kredensial | “Isi catatan kendala 5–1.000 karakter dan jangan sertakan data pribadi/rahasia.” |
| Timestamp Pembaruan Sumber | Date-time ISO 8601 | Wajib sebagai metadata asal | Valid dan memiliki zona waktu/offset; ditampilkan bersama zona waktu | “Timestamp sumber tidak valid; kelengkapan rekap tidak dapat dipastikan.” |
| Waktu Konfirmasi Settlement | Date-time ISO 8601 | Wajib untuk SETTLED jika ditetapkan kontrak; opsional selain itu | Valid; tidak lebih awal dari tanggal batch di luar toleransi yang disepakati | “Waktu konfirmasi settlement tidak valid.” |

## Aturan Pengelompokan
- **Settled (`SETTLED`):** batch memiliki konfirmasi settlement sah sesuai kontrak sumber.
- **Pending (`PENDING`):** settlement belum dikonfirmasi/masih menunggu.
- **Kendala (`ISSUE`):** kegagalan atau ketidaksesuaian memerlukan peninjauan.
- Status yang tidak dapat dipetakan ditandai tidak valid/belum lengkap; jangan dipaksakan menjadi Settled.
- Total per status dihitung dari record valid dalam filter yang sama. Tampilkan jumlah batch dan nominal secara terpisah.
- Aturan pembatalan, refund, biaya, dan definisi nominal **perlu konfirmasi PIC Keuangan**.

