# Field Validation — FR-KSPD-04

| Field | Tipe/format usulan | Validasi | Hasil jika gagal |
|---|---|---|---|
| ID Referensi Peruntukan | String | Wajib dipilih dan harus cocok dengan referensi dari subsistem pemilik | Pengajuan tidak dapat dilanjutkan |
| Status Peruntukan | Nilai dari sumber | Wajib tersedia dan dapat dipastikan sebelum pengajuan | Tahan pengajuan; minta data status diperbarui/diverifikasi |
| Aturan Penggunaan | Referensi aturan pemilik | Periksa apakah status mengizinkan penggunaan sesuai kebijakan yang disepakati | Tolak atau arahkan sesuai kebijakan |
| Alasan Penolakan | String | Wajib ditampilkan ketika pengajuan ditolak oleh validasi status | Tampilkan alasan yang jelas kepada pengguna |

## Aturan Validasi
- Status tidak aktif/ditutup: pengajuan ditolak atau diarahkan sesuai kebijakan pemilik.
- Status kosong/tidak dikenal/gagal diambil: jangan menganggap status aktif; tahan pengajuan sampai dapat diverifikasi.
- Status yang memenuhi kebijakan pemilik: lanjutkan ke validasi berikutnya (misalnya kelengkapan data dan kecukupan saldo).
- Validasi harus dilakukan sebelum pengajuan masuk ke proses persetujuan.
- Jangan mengunci daftar status final sebelum disepakati dengan pemilik subsistem.

**Catatan:** Perlakuan untuk status selain aktif/nonaktif/ditutup masih perlu dikonfirmasi.
