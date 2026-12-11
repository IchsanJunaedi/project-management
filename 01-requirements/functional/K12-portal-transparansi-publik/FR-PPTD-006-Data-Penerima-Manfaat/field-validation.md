# Field Validation — FR-PPTD-006-Data-Penerima-Manfaat

| Field | Tipe | Validasi | Pesan gagal |
|---|---|---|---|
| Kode wilayah | String/enum atau nilai dari API | Gunakan kode wilayah administrasi Kemendagri; label wilayah berasal dari referensi resmi. | Data kode wilayah tidak valid atau belum tersedia. |
| Periode laporan | String/enum atau nilai dari API | Wajib; format YYYY-MM atau rentang tanggal valid; periode akhir >= periode awal. | Data periode laporan tidak valid atau belum tersedia. |
| Jumlah penerima manfaat layak | Angka integer non-negatif | Wajib tersedia pada respons API; tidak boleh null untuk tampilan aktif; sanitasi output; hanya data agregat. | Data jumlah penerima manfaat layak tidak valid atau belum tersedia. |
| Jumlah per asnaf | Angka integer non-negatif | Nilai hanya kategori asnaf yang disediakan sumber; tidak memuat identitas individu. | Data jumlah per asnaf tidak valid atau belum tersedia. |
| Jumlah per wilayah | Angka integer non-negatif | Gunakan kode wilayah administrasi Kemendagri; label wilayah berasal dari referensi resmi. | Data jumlah per wilayah tidak valid atau belum tersedia. |
| Waktu data diambil | Tanggal/waktu | Wajib tersedia pada respons API; tidak boleh null untuk tampilan aktif; sanitasi output; hanya data agregat. | Data waktu data diambil tidak valid atau belum tersedia. |

## Validasi lintas-field dan aturan bisnis
- Timestamp pembaruan harus menunjukkan waktu snapshot data, bukan waktu halaman dibuka.
- Jika salah satu API sumber gagal, tampilkan status data tidak tersedia dan timestamp snapshot terakhir; jangan mengganti nilai dengan 0 tanpa penjelasan.
- Data rekap penerima manfaat harus agregat; cegah inferensi identitas melalui kombinasi asnaf dan wilayah. Rekap kecil disembunyikan atau digabung sesuai kebijakan sekretariat.
- Periode laporan harus konsisten antar sumber; data beda waktu diberi penanda.
- Semua konten publik hanya berasal dari laporan berstatus disetujui/terbit.
- Validasi peran: staf portal menyusun, sekretariat memeriksa dan menyetujui; publik hanya baca.
# Field Validation — FR-PPTD-006-Data-Penerima-Manfaat

| Field | Tipe | Validasi | Pesan gagal |
|---|---|---|---|
| Kode wilayah | String/enum atau nilai dari API | Gunakan kode wilayah administrasi Kemendagri; label wilayah berasal dari referensi resmi. | Data kode wilayah tidak valid atau belum tersedia. |
| Periode laporan | String/enum atau nilai dari API | Wajib; format YYYY-MM atau rentang tanggal valid; periode akhir >= periode awal. | Data periode laporan tidak valid atau belum tersedia. |
| Jumlah penerima manfaat layak | Angka integer non-negatif | Wajib tersedia pada respons API; tidak boleh null untuk tampilan aktif; sanitasi output; hanya data agregat. | Data jumlah penerima manfaat layak tidak valid atau belum tersedia. |
| Jumlah per asnaf | Angka integer non-negatif | Nilai hanya kategori asnaf yang disediakan sumber; tidak memuat identitas individu. | Data jumlah per asnaf tidak valid atau belum tersedia. |
| Jumlah per wilayah | Angka integer non-negatif | Gunakan kode wilayah administrasi Kemendagri; label wilayah berasal dari referensi resmi. | Data jumlah per wilayah tidak valid atau belum tersedia. |
| Waktu data diambil | Tanggal/waktu | Wajib tersedia pada respons API; tidak boleh null untuk tampilan aktif; sanitasi output; hanya data agregat. | Data waktu data diambil tidak valid atau belum tersedia. |

## Validasi lintas-field dan aturan bisnis
- Timestamp pembaruan harus menunjukkan waktu snapshot data, bukan waktu halaman dibuka.
- Jika salah satu API sumber gagal, tampilkan status data tidak tersedia dan timestamp snapshot terakhir; jangan mengganti nilai dengan 0 tanpa penjelasan.
- Data rekap penerima manfaat harus agregat; cegah inferensi identitas melalui kombinasi asnaf dan wilayah. Rekap kecil disembunyikan atau digabung sesuai kebijakan sekretariat.
- Periode laporan harus konsisten antar sumber; data beda waktu diberi penanda.
- Semua konten publik hanya berasal dari laporan berstatus disetujui/terbit.
- Validasi peran: staf portal menyusun, sekretariat memeriksa dan menyetujui; publik hanya baca.

