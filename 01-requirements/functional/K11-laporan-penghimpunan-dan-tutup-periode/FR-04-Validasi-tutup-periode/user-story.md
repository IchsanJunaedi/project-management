# User Story — Laporan Penghimpunan dan Tutup Periode
**Peran:** Tech Writer | **Bagian:** Orang 2 (FR-06 s.d. FR-10)

## FR-06 — Peninjauan dan validasi pra-tutup periode
Sebagai **Petugas/Admin Penghimpunan**, saya ingin meninjau kelengkapan dan validitas data sebelum periode ditutup, agar kesalahan dapat diperbaiki sebelum pengajuan tutup periode.

**Kriteria penerimaan**
- Sistem menampilkan data dan status pemeriksaan.
- Data kosong/tidak valid diberi penanda.
- Pengajuan tidak dapat dilanjutkan jika masalah wajib belum diselesaikan.
- Hasil pemeriksaan dapat dilihat kembali.

## FR-07 — Pernyataan setoran tunai booth dan pencatatan selisih
Sebagai **Petugas Booth/Keuangan**, saya ingin mencatat nominal setoran tunai booth dan nominal aktual, agar selisih dapat diketahui dan ditelusuri.

**Kriteria penerimaan**
- Pengguna memilih booth dan periode.
- Pengguna mengisi nominal yang seharusnya disetor dan nominal aktual.
- Sistem menghitung selisih secara otomatis.
- Keterangan/bukti selisih dapat dicatat sesuai kebijakan.
- Waktu pencatatan dan identitas pencatat tersimpan.

## FR-08 — Pengesahan atau penolakan tutup periode bulanan
Sebagai **Penanggung Jawab Keuangan**, saya ingin mengesahkan atau menolak pengajuan tutup periode, agar laporan final telah melalui pemeriksaan.

**Kriteria penerimaan**
- Ringkasan pengajuan dan hasil validasi dapat ditinjau.
- Pengesahan hanya dapat dilakukan oleh pengguna berwenang.
- Penolakan wajib disertai alasan.
- Status dan keputusan tersimpan beserta pelaku dan waktunya.

## FR-09 — Pembuatan dan perlindungan snapshot saat pengesahan
Sebagai **Penanggung Jawab Keuangan**, saya ingin sistem membuat snapshot ketika periode disahkan, agar kondisi data saat pengesahan tetap terjaga.

**Kriteria penerimaan**
- Snapshot dibuat setelah pengesahan berhasil.
- Snapshot memuat periode, ringkasan data, waktu, dan pihak yang mengesahkan.
- Snapshot tidak dapat diedit melalui proses perubahan data biasa.
- Koreksi dilakukan melalui pencatatan penyesuaian, bukan menimpa snapshot.

## FR-10 — Pencatatan koreksi pasca-tutup sebagai penyesuaian periode berjalan
Sebagai **Petugas Keuangan**, saya ingin mencatat koreksi transaksi dari periode yang telah ditutup sebagai penyesuaian periode berjalan, agar riwayat periode asal tetap terjaga.

**Kriteria penerimaan**
- Pengguna memilih periode/transaksi asal.
- Nominal, alasan, dan bukti pendukung dicatat sesuai kebijakan.
- Koreksi masuk ke periode berjalan.
- Koreksi memiliki referensi ke data asal.
- Snapshot periode asal tidak berubah.

**Catatan:** Role, kewajiban bukti, aturan nominal, dan hak persetujuan perlu dikonfirmasi kepada PIC.

<<<<<<< HEAD
=======


>>>>>>> kelompok-11
