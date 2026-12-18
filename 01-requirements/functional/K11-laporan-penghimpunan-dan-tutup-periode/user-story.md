# User Story — K11
## Laporan Penghimpunan dan Tutup Periode

**Peran dokumentasi:** Technical Writer  
**Ruang lingkup:** FR-03, FR-04, dan FR-05  
**Aktor utama:** Admin Keuangan dan Supervisor/Approver

> Catatan analisis: aturan nominal, toleransi selisih rekonsiliasi, daftar peruntukan, dan kewajiban bukti setoran perlu dikonfirmasi kepada Product Owner/pemilik proses sebelum menjadi aturan produksi.

---

## FR-03 — Penyajian posisi dana per peruntukan

### US-03.1 — Melihat posisi dana
Sebagai **Admin Keuangan**, saya ingin melihat posisi dana yang dikelompokkan berdasarkan peruntukan agar saya dapat mengetahui jumlah dana yang dihimpun, dialokasikan/digunakan, dan saldo setiap peruntukan pada periode tertentu.

**Acceptance Criteria**
1. Pengguna dapat memilih periode laporan yang tersedia dan berhak diakses.
2. Sistem menampilkan daftar peruntukan yang memiliki data pada periode terpilih.
3. Setiap baris peruntukan menampilkan total penghimpunan, total alokasi/penggunaan, dan saldo.
4. Sistem menampilkan total keseluruhan berdasarkan rincian yang ditampilkan.
5. Nilai ditampilkan dalam format mata uang yang konsisten.
6. Data ringkasan dan rincian menggunakan periode serta sumber transaksi yang sama.
7. Jika tidak terdapat transaksi, sistem menampilkan keadaan kosong dan nilai nol; sistem tidak membuat data contoh seolah-olah data aktual.
8. Pengguna hanya dapat melihat data sesuai hak aksesnya.

### US-03.2 — Meninjau rincian posisi dana
Sebagai **Admin Keuangan**, saya ingin meninjau rincian pembentuk nilai posisi dana agar saya dapat menelusuri asal angka pada laporan.

**Acceptance Criteria**
1. Pengguna dapat membuka rincian transaksi dari peruntukan yang dipilih, jika fitur drill-down tersedia.
2. Rincian menampilkan informasi transaksi yang relevan, seperti tanggal, nomor referensi, jenis transaksi, dan nominal.
3. Total rincian konsisten dengan nilai ringkasan sesuai aturan pembukuan yang ditetapkan.
4. Transaksi yang dibatalkan/tidak valid tidak ikut dihitung sesuai aturan status transaksi.

---

## FR-04 — Validasi pra-tutup periode & pernyataan setoran booth

### US-04.1 — Menjalankan validasi pra-tutup
Sebagai **Admin Keuangan**, saya ingin menjalankan validasi pra-tutup periode agar kekurangan atau ketidaksesuaian data dapat diperbaiki sebelum permohonan tutup periode diajukan.

**Acceptance Criteria**
1. Sistem menyediakan aksi **Periksa Pra-Tutup** untuk periode yang dipilih.
2. Sistem memeriksa kelengkapan data transaksi dan atribut wajib.
3. Sistem memeriksa kesesuaian klasifikasi peruntukan.
4. Sistem memeriksa status rekonsiliasi berdasarkan aturan yang telah ditetapkan.
5. Sistem memeriksa kelengkapan pernyataan setoran booth yang diwajibkan.
6. Hasil validasi menampilkan status keseluruhan serta daftar pemeriksaan yang lulus dan perlu perbaikan.
7. Setiap temuan menjelaskan masalah dan data/aksi yang perlu diperbaiki.
8. Permohonan tutup periode tidak dapat diajukan jika masih ada temuan yang bersifat memblokir.
9. Setelah perbaikan, Admin dapat menjalankan validasi ulang.

### US-04.2 — Mencatat pernyataan setoran booth
Sebagai **Petugas Booth/Admin yang berwenang**, saya ingin mengisi pernyataan setoran booth agar setoran booth pada periode tersebut tercatat dan dapat diverifikasi sebelum tutup periode.

**Acceptance Criteria**
1. Form menyediakan pilihan booth dan periode.
2. Form memuat nominal setoran, tanggal setoran, dan keterangan.
3. Sistem memvalidasi field wajib, format nominal, dan format tanggal.
4. Nomor referensi dan bukti setoran dapat diminta sesuai kebijakan proses.
5. Pernyataan tersimpan dengan identitas pengguna dan waktu pencatatan.
6. Status pernyataan dapat dilihat oleh Admin Keuangan pada pemeriksaan pra-tutup.
7. Pengguna mendapat konfirmasi berhasil atau pesan kesalahan yang dapat ditindaklanjuti.

---

## FR-05 — Pengesahan tutup periode & perlindungan snapshot

### US-05.1 — Meninjau dan mengesahkan tutup periode
Sebagai **Supervisor/Approver**, saya ingin meninjau pengajuan tutup periode dan memberikan keputusan agar hanya periode yang memenuhi persyaratan yang disahkan sebagai final.

**Acceptance Criteria**
1. Approver dapat melihat identitas periode dan ringkasan posisi dana.
2. Approver dapat melihat hasil validasi pra-tutup dan pernyataan setoran booth.
3. Approver dapat memilih keputusan Setujui atau Tolak.
4. Penolakan wajib disertai alasan.
5. Keputusan mencatat identitas approver dan waktu keputusan secara otomatis.
6. Pengajuan yang ditolak kembali ke proses perbaikan dan validasi ulang.
7. Snapshot hanya dibuat setelah pengesahan berhasil.

### US-05.2 — Melindungi snapshot periode
Sebagai **Admin Keuangan/Auditor**, saya ingin snapshot periode yang telah disahkan terlindungi dari perubahan agar laporan final tetap konsisten dan dapat ditelusuri.

**Acceptance Criteria**
1. Snapshot menyimpan ringkasan posisi dana dan referensi data pada saat pengesahan.
2. Snapshot memiliki identitas periode, waktu pembuatan, dan identitas approver.
3. Snapshot final hanya dapat dilihat oleh pengguna yang memiliki hak akses.
4. Snapshot bersifat read-only pada alur operasional normal.
5. Perubahan transaksi setelah periode ditutup tidak mengubah snapshot final.
6. Sistem menampilkan status periode **Ditutup**.
7. Jika pembukaan kembali periode diperbolehkan, tindakan tersebut harus melalui otorisasi khusus dan tercatat pada audit trail.
8. Kegagalan pembuatan snapshot tidak boleh menyebabkan periode ditandai Ditutup.

---

## Alur status periode yang disarankan

`Draft → Validasi Pra-Tutup → Siap Diajukan → Menunggu Persetujuan → Ditolak / Disetujui → Ditutup`

- **Ditolak:** kembali ke proses perbaikan dan validasi ulang.
- **Disetujui:** sistem membuat snapshot final.
- **Ditutup:** periode terkunci dari perubahan operasional normal.
