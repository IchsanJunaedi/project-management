# User Stories
## Laporan Penghimpunan dan Tutup Periode — FR-06 s.d. FR-10

**Status:** Draf untuk validasi PIC.

## US-06 — Meninjau data pra-tutup
**Sebagai** Petugas Keuangan,  
**Saya ingin** memilih periode dan melihat rekapitulasi penghimpunan, status pencocokan/settlement, serta waktu pengambilan data sumber,  
**Sehingga** saya dapat memeriksa kondisi data sebelum periode diajukan untuk pengesahan.

### Acceptance Criteria
- Given saya memiliki hak akses peninjauan, when saya memilih periode, then sistem menampilkan ringkasan sesuai periode.
- Given data settlement tersedia, when ringkasan ditampilkan, then dana tercocokkan dan belum tercocokkan dibedakan.
- Given data berasal dari beberapa subsistem, when data diambil, then waktu pengambilan setiap sumber disimpan.
- Given salah satu sumber gagal diakses, when ringkasan ditampilkan, then status sumber ditandai gagal/belum tersedia dan tidak dianggap nol.

## US-07 — Menyatakan setoran tunai booth
**Sebagai** Petugas Keuangan,  
**Saya ingin** memasukkan jumlah uang tunai yang dihimpun dan jumlah yang disetorkan beserta keterangan selisih,  
**Sehingga** status setoran tunai booth untuk periode tersebut tercatat.

### Acceptance Criteria
- Given periode telah dipilih, when saya memasukkan jumlah dihimpun dan disetorkan, then sistem menghitung selisih.
- Given terdapat selisih, when saya menyimpan pernyataan, then sistem meminta dan menyimpan keterangan selisih.
- Given pernyataan berhasil disimpan, when data dibuka kembali, then nilai, keterangan, pengguna, dan waktu pencatatan ditampilkan.

## US-08 — Mengesahkan atau menolak periode
**Sebagai** Pejabat Berwenang,  
**Saya ingin** menyetujui atau menolak tutup periode setelah memeriksa ringkasan dan pernyataan setoran booth,  
**Sehingga** keputusan tutup periode memiliki catatan yang dapat ditelusuri.

### Acceptance Criteria
- Given saya memiliki hak pengesahan, when saya menyetujui periode, then sistem mencatat status, identitas, dan waktu pengesahan.
- Given saya menolak periode, when saya mengisi alasan penolakan, then sistem menyimpan alasan dan periode tidak berstatus disahkan.
- Given pengesahan berhasil, when sistem memproses keputusan, then sistem menjalankan pembuatan snapshot.

## US-09 — Menyimpan snapshot laporan yang disahkan
**Sebagai** Petugas Keuangan,  
**Saya ingin** sistem menyimpan snapshot laporan saat pengesahan,  
**Sehingga** laporan periode yang telah disahkan tetap konsisten walaupun data sumber berubah kemudian.

### Acceptance Criteria
- Given periode disahkan, when proses pengesahan diproses, then sistem membuat snapshot.
- Given snapshot sudah tersimpan, when laporan periode dibuka kembali, then sistem menampilkan snapshot.
- Given data sumber berubah setelah periode ditutup, when snapshot dibuka, then isi snapshot tidak berubah.

## US-10 — Mencatat koreksi pasca-tutup
**Sebagai** Petugas Keuangan,  
**Saya ingin** mencatat koreksi periode yang telah ditutup sebagai penyesuaian periode berjalan dan menghubungkannya ke periode asal,  
**Sehingga** koreksi dapat ditelusuri tanpa mengubah laporan yang telah disahkan.

### Acceptance Criteria
- Given periode asal telah ditutup, when saya mencatat koreksi, then sistem menyimpannya sebagai penyesuaian periode berjalan.
- Given koreksi disimpan, when saya membuka rincian penyesuaian, then referensi periode asal, nominal, jenis, alasan, pengguna, dan waktu tersedia.
- Given koreksi sudah dicatat, when snapshot periode asal dibuka, then snapshot tetap sama.

## Catatan validasi
User story ini menggambarkan kebutuhan yang diturunkan dari lingkup proyek. Aturan rinci seperti role final, lampiran bukti, batas toleransi selisih, dan persetujuan koreksi masih perlu dikonfirmasi kepada PIC.
