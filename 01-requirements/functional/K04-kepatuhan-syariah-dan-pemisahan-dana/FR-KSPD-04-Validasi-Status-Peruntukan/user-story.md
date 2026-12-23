# FR-KSPD-04 — Validasi Status Peruntukan

## Ringkasan
Sistem mencegah penggunaan peruntukan yang tidak aktif/ditutup sesuai aturan dari subsistem pemilik. Pengajuan pada peruntukan tertutup ditolak atau diarahkan sesuai kebijakan yang berlaku.

**Sumber kebutuhan:** SRS Kelompok 4, MOD-01, FR-004 (halaman 6).  
**Prioritas:** Should (S).  
**Jenis:** Turunan / perlu validasi.

## User Story
Sebagai **staf keuangan**, saya ingin sistem memeriksa status peruntukan sebelum pengajuan penggunaan/perpindahan dana dilanjutkan, sehingga dana hanya diajukan melalui peruntukan yang memenuhi aturan pemilik.

## Kriteria Penerimaan
1. Saat pengguna memilih peruntukan, sistem membaca status peruntukan yang tersedia dari referensi pemilik.
2. Jika status menunjukkan peruntukan tidak aktif/ditutup, sistem menolak pengajuan atau mengarahkannya sesuai kebijakan yang telah disepakati.
3. Sistem menampilkan alasan bahwa peruntukan tidak dapat digunakan berdasarkan status sumber.
4. Jika status belum tersedia atau tidak dapat dipastikan, sistem tidak menganggap peruntukan aktif; pengajuan ditahan sampai status dapat diverifikasi.
5. Peruntukan dengan status yang dinyatakan dapat digunakan oleh aturan pemilik dapat melanjutkan ke validasi berikutnya.
6. Pemeriksaan status dilakukan sebelum pengajuan diteruskan ke proses persetujuan.

## Catatan
SRS menyatakan pengajuan pada peruntukan tertutup ditolak atau diarahkan sesuai kebijakan pemilik. Definisi status aktif/nonaktif/ditutup dan perilaku untuk status lain harus dikonfirmasi dengan pemilik daftar peruntukan.
