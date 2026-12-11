# Field Validation — FR-PPTD-008-Penyusunan-Laporan

| Field | Tipe | Validasi | Pesan gagal |
|---|---|---|---|
| Nama laporan | String/enum atau nilai dari API | Wajib tersedia pada respons API; tidak boleh null untuk tampilan aktif; sanitasi output; hanya data agregat. | Data nama laporan tidak valid atau belum tersedia. |
| Periode awal | String/enum atau nilai dari API | Wajib; format YYYY-MM atau rentang tanggal valid; periode akhir >= periode awal. | Data periode awal tidak valid atau belum tersedia. |
| Periode akhir | String/enum atau nilai dari API | Wajib; format YYYY-MM atau rentang tanggal valid; periode akhir >= periode awal. | Data periode akhir tidak valid atau belum tersedia. |
| Tanggal penyusunan | Tanggal/waktu | Wajib tersedia pada respons API; tidak boleh null untuk tampilan aktif; sanitasi output; hanya data agregat. | Data tanggal penyusunan tidak valid atau belum tersedia. |
| Data penghimpunan | Angka integer non-negatif | Wajib tersedia pada respons API; tidak boleh null untuk tampilan aktif; sanitasi output; hanya data agregat. | Data data penghimpunan tidak valid atau belum tersedia. |
| Posisi dana | Angka integer non-negatif | Wajib tersedia pada respons API; tidak boleh null untuk tampilan aktif; sanitasi output; hanya data agregat. | Data posisi dana tidak valid atau belum tersedia. |
| Penggunaan dana | Angka integer non-negatif | Wajib tersedia pada respons API; tidak boleh null untuk tampilan aktif; sanitasi output; hanya data agregat. | Data penggunaan dana tidak valid atau belum tersedia. |
| Rekap penerima manfaat | String/enum atau nilai dari API | Wajib tersedia pada respons API; tidak boleh null untuk tampilan aktif; sanitasi output; hanya data agregat. | Data rekap penerima manfaat tidak valid atau belum tersedia. |

## Validasi lintas-field dan aturan bisnis
- Timestamp pembaruan harus menunjukkan waktu snapshot data, bukan waktu halaman dibuka.
- Jika salah satu API sumber gagal, tampilkan status data tidak tersedia dan timestamp snapshot terakhir; jangan mengganti nilai dengan 0 tanpa penjelasan.
- Data rekap penerima manfaat harus agregat; cegah inferensi identitas melalui kombinasi asnaf dan wilayah. Rekap kecil disembunyikan atau digabung sesuai kebijakan sekretariat.
- Periode laporan harus konsisten antar sumber; data beda waktu diberi penanda.
- Semua konten publik hanya berasal dari laporan berstatus disetujui/terbit.
- Validasi peran: staf portal menyusun, sekretariat memeriksa dan menyetujui; publik hanya baca.
