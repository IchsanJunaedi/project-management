# Field Validation — K11
## Laporan Penghimpunan dan Tutup Periode

**Cakupan:** FR-03 Penyajian posisi dana per peruntukan; FR-04 Validasi pra-tutup periode & pernyataan setoran booth; FR-05 Pengesahan tutup periode & perlindungan snapshot.

Dokumen ini menjadi acuan validasi antarmuka dan aturan bisnis. Parameter yang belum diputuskan (misalnya toleransi selisih, ukuran maksimum file, dan daftar format bukti) ditandai **perlu konfigurasi/konfirmasi**, bukan diasumsikan.

---

## 1. FR-03 — Penyajian posisi dana per peruntukan

| Field/elemen | Tipe | Wajib | Aturan validasi/perilaku |
|---|---|---:|---|
| Periode laporan | Pilihan periode | Ya | Harus dipilih; periode harus tersedia dan dapat diakses pengguna. |
| Peruntukan | Referensi master | Sistem | Nama harus berasal dari master peruntukan; jangan menerima label bebas untuk agregasi. |
| Total penghimpunan | Mata uang, read-only | Sistem | Dihitung dari transaksi penghimpunan valid pada periode dan peruntukan terkait. |
| Total alokasi/penggunaan | Mata uang, read-only | Sistem | Dihitung dari transaksi alokasi/penggunaan valid sesuai definisi bisnis. |
| Saldo | Mata uang, read-only | Sistem | Dihitung dengan rumus bisnis yang disepakati; rumus harus konsisten di seluruh laporan. |
| Total keseluruhan | Mata uang, read-only | Sistem | Agregasi seluruh peruntukan yang ditampilkan; harus konsisten dengan rincian. |
| Rincian transaksi | Daftar, read-only | Sistem | Hanya menampilkan transaksi yang termasuk dalam perhitungan dan sesuai hak akses. |

**Aturan tampilan**
- Gunakan format mata uang yang konsisten (misalnya Rupiah).
- Bedakan nilai nol dari data yang belum tersedia.
- Jika tidak ada data, tampilkan empty state yang informatif.
- Nilai hasil perhitungan tidak boleh dapat diedit langsung dari layar laporan.

## 2. FR-04 — Validasi pra-tutup periode

| Pemeriksaan | Aturan | Dampak jika gagal |
|---|---|---|
| Kelengkapan transaksi | Atribut wajib pada transaksi periode harus terisi. | Memblokir pengajuan |
| Klasifikasi peruntukan | Transaksi yang diwajibkan harus memiliki peruntukan valid. | Memblokir pengajuan |
| Status transaksi | Hanya status transaksi yang diizinkan kebijakan yang masuk perhitungan. | Memblokir jika ada status bermasalah |
| Rekonsiliasi | Selisih mengikuti toleransi yang ditetapkan pemilik proses. | Memblokir jika di luar toleransi |
| Pernyataan setoran booth | Booth yang wajib menyetor harus memiliki pernyataan untuk periode tersebut. | Memblokir pengajuan |
| Bukti/nomor referensi setoran | Wajib jika ditentukan kebijakan proses. | Memblokir sesuai konfigurasi |

**Hasil validasi minimal**
- Periode yang diperiksa.
- Waktu pemeriksaan.
- Status keseluruhan: **Lulus** atau **Perlu Perbaikan**.
- Jumlah pemeriksaan lulus dan gagal.
- Daftar temuan, tingkat dampak, dan petunjuk perbaikan.

Sistem harus menjalankan ulang validasi ketika data yang relevan berubah. Aksi **Ajukan Tutup Periode** tidak tersedia/disabled jika masih ada temuan pemblokir.

## 3. FR-04 — Form pernyataan setoran booth

| Field | Tipe | Wajib | Aturan validasi | Contoh pesan |
|---|---|---:|---|---|
| Booth | Dropdown/master | Ya | Harus memilih booth terdaftar dan aktif. | Pilih booth yang valid. |
| Periode | Periode | Ya | Harus sama dengan periode yang sedang diperiksa. | Periode tidak sesuai. |
| Nominal setoran | Angka/mata uang | Ya | Harus numerik dan lebih besar dari nol; batas maksimum mengikuti kebijakan. | Masukkan nominal setoran yang valid. |
| Tanggal setoran | Tanggal | Ya | Format tanggal valid dan sesuai rentang tanggal yang diizinkan. | Periksa tanggal setoran. |
| Nomor referensi | Teks | Kondisional | Wajib jika kebijakan mewajibkan; panjang/karakter mengikuti konfigurasi. | Nomor referensi wajib diisi. |
| Bukti setoran | Unggah berkas | Kondisional | Format dan ukuran maksimum mengikuti konfigurasi sistem. | Format atau ukuran file tidak sesuai. |
| Keterangan | Teks | Tidak | Batasi panjang sesuai konfigurasi; hindari karakter kontrol. | Keterangan melebihi batas. |

**Aturan penyimpanan**
- Simpan pembuat dan waktu pencatatan secara otomatis.
- Cegah pengiriman ganda untuk pernyataan yang sama sesuai kunci unik yang disepakati.
- Tampilkan status penyimpanan dan pesan kegagalan dengan jelas.

## 4. FR-05 — Pengesahan tutup periode

| Field/aksi | Tipe | Wajib | Aturan validasi/perilaku |
|---|---|---:|---|
| Ringkasan pengajuan | Read-only | Sistem | Menampilkan posisi dana, hasil validasi, dan pernyataan booth. |
| Keputusan | Pilihan Setujui/Tolak | Ya | Harus dipilih sebelum disimpan. |
| Alasan penolakan | Teks | Jika Tolak | Wajib jika keputusan Tolak; simpan bersama keputusan. |
| Identitas approver | Otomatis | Sistem | Diambil dari akun yang sedang masuk; tidak boleh diinput manual. |
| Waktu pengesahan | Otomatis | Sistem | Dicatat oleh server saat keputusan berhasil disimpan. |

## 5. FR-05 — Perlindungan snapshot periode

| Elemen | Aturan validasi/perilaku |
|---|---|
| Identitas snapshot | Unik dan terhubung dengan satu periode yang disahkan. |
| Isi snapshot | Menyimpan ringkasan posisi dana serta referensi data sumber saat pengesahan. |
| Metadata | Simpan periode, waktu pembuatan, approver, dan status snapshot. |
| Hak akses | Snapshot final hanya dapat diakses sesuai role/permission. |
| Perlindungan | Snapshot read-only pada operasi normal; perubahan transaksi berikutnya tidak mengubah snapshot. |
| Status periode | Status menjadi Ditutup hanya setelah snapshot berhasil dibuat dan diverifikasi tersimpan. |
| Pembukaan kembali | Jika diizinkan, wajib melalui otorisasi dan audit trail. |

## 6. Validasi umum dan keamanan
1. Validasi sisi klien harus diulang di sisi server.
2. Jangan mengubah status menjadi **Ditutup** jika proses pengesahan atau pembuatan snapshot gagal.
3. Aksi persetujuan dan pembuatan snapshot harus idempotent untuk mencegah duplikasi akibat klik berulang.
4. Catat audit trail untuk pemeriksaan, pengajuan, persetujuan, penolakan, snapshot, dan pembukaan kembali.
5. Jangan menghapus atau menimpa snapshot final tanpa prosedur otorisasi yang disetujui.
6. Pesan kesalahan harus menyebutkan field/masalah dan cara memperbaikinya.
