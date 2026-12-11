# Field Validation — FR-PPTD-010-Dashboard-Transparansi

| Field | Tipe | Validasi | Pesan gagal |
|---|---|---|---|
| Peruntukan dana | String/enum atau nilai dari API | Wajib tersedia pada respons API; tidak boleh null untuk tampilan aktif; sanitasi output; hanya data agregat. | Data peruntukan dana tidak valid atau belum tersedia. |
| Penghimpunan | Angka integer non-negatif | Wajib tersedia pada respons API; tidak boleh null untuk tampilan aktif; sanitasi output; hanya data agregat. | Data penghimpunan tidak valid atau belum tersedia. |
| Posisi dana | Angka integer non-negatif | Wajib tersedia pada respons API; tidak boleh null untuk tampilan aktif; sanitasi output; hanya data agregat. | Data posisi dana tidak valid atau belum tersedia. |
| Penggunaan dana | Angka integer non-negatif | Wajib tersedia pada respons API; tidak boleh null untuk tampilan aktif; sanitasi output; hanya data agregat. | Data penggunaan dana tidak valid atau belum tersedia. |
| Jumlah penerima per asnaf | Angka integer non-negatif | Nilai hanya kategori asnaf yang disediakan sumber; tidak memuat identitas individu. | Data jumlah penerima per asnaf tidak valid atau belum tersedia. |
| Jumlah penerima per wilayah | Angka integer non-negatif | Gunakan kode wilayah administrasi Kemendagri; label wilayah berasal dari referensi resmi. | Data jumlah penerima per wilayah tidak valid atau belum tersedia. |
| Pembaruan terakhir | String/enum atau nilai dari API | Wajib tersedia pada respons API; tidak boleh null untuk tampilan aktif; sanitasi output; hanya data agregat. | Data pembaruan terakhir tidak valid atau belum tersedia. |

## Validasi lintas-field dan aturan bisnis
- Timestamp pembaruan harus menunjukkan waktu snapshot data, bukan waktu halaman dibuka.
- Jika salah satu API sumber gagal, tampilkan status data tidak tersedia dan timestamp snapshot terakhir; jangan mengganti nilai dengan 0 tanpa penjelasan.
- Data rekap penerima manfaat harus agregat; cegah inferensi identitas melalui kombinasi asnaf dan wilayah. Rekap kecil disembunyikan atau digabung sesuai kebijakan sekretariat.
- Periode laporan harus konsisten antar sumber; data beda waktu diberi penanda.
- Semua konten publik hanya berasal dari laporan berstatus disetujui/terbit.
- Validasi peran: staf portal menyusun, sekretariat memeriksa dan menyetujui; publik hanya baca.
