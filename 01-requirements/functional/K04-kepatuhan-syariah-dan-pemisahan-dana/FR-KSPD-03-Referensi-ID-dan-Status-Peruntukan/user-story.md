# FR-KSPD-03 — Referensi ID dan Status Peruntukan

## Ringkasan
Sistem menyimpan ID referensi dan status peruntukan yang berasal dari subsistem pemilik agar referensi yang digunakan pada Subsistem Kepatuhan Syariah dan Pemisahan Dana dapat dikenali dan ditelusuri.

**Sumber kebutuhan:** SRS Kelompok 4, MOD-01, FR-003 (halaman 6).  
**Prioritas:** Should (S).  
**Jenis:** Turunan / perlu validasi.

## User Story
Sebagai **staf keuangan atau pengguna internal yang berwenang**, saya ingin melihat ID referensi dan status setiap peruntukan dari subsistem pemilik, sehingga saya dapat memilih dan menelusuri peruntukan berdasarkan data sumber yang benar.

## Kriteria Penerimaan
1. Sistem menyimpan ID referensi peruntukan yang diterima dari subsistem pemilik.
2. Sistem menyimpan status peruntukan sebagaimana diberikan oleh subsistem pemilik.
3. Setiap data referensi dapat ditelusuri ke sumber/pemilik datanya.
4. ID referensi dan status ditampilkan pada daftar referensi peruntukan.
5. Jika data sumber belum tersedia atau gagal diperbarui, sistem menampilkan keadaan data yang belum tersedia/gagal diperbarui dan tidak mengarang status.
6. Format status, kontrak pertukaran data, dan mekanisme sinkronisasi mengikuti kesepakatan antarsubsistem; belum ditetapkan dalam SRS.

## Catatan
Daftar peruntukan/program berasal dari subsistem pemilik daftar peruntukan (IF-001, SRS halaman 9). Endpoint, payload, protokol, autentikasi API, dan frekuensi sinkronisasi belum ditentukan. Mockup menggunakan data contoh, bukan data produksi.
