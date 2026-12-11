# Field Validation — FR-PPTD-009-Persetujuan-dan-Publikasi

| Field | Tipe | Validasi | Pesan gagal |
|---|---|---|---|
| ID laporan | String/enum atau nilai dari API | Wajib tersedia pada respons API; tidak boleh null untuk tampilan aktif; sanitasi output; hanya data agregat. | Data id laporan tidak valid atau belum tersedia. |
| Versi laporan | String/enum atau nilai dari API | Wajib tersedia pada respons API; tidak boleh null untuk tampilan aktif; sanitasi output; hanya data agregat. | Data versi laporan tidak valid atau belum tersedia. |
| Penyusun | String/enum atau nilai dari API | Wajib tersedia pada respons API; tidak boleh null untuk tampilan aktif; sanitasi output; hanya data agregat. | Data penyusun tidak valid atau belum tersedia. |
| Tanggal penyusunan | Tanggal/waktu | Wajib tersedia pada respons API; tidak boleh null untuk tampilan aktif; sanitasi output; hanya data agregat. | Data tanggal penyusunan tidak valid atau belum tersedia. |
| Catatan sekretariat | String/enum atau nilai dari API | Wajib tersedia pada respons API; tidak boleh null untuk tampilan aktif; sanitasi output; hanya data agregat. | Data catatan sekretariat tidak valid atau belum tersedia. |
| Keputusan | String/enum atau nilai dari API | Wajib pilih setuju atau tolak; catatan wajib saat menolak. | Data keputusan tidak valid atau belum tersedia. |
| Tanggal persetujuan | Tanggal/waktu | Wajib tersedia pada respons API; tidak boleh null untuk tampilan aktif; sanitasi output; hanya data agregat. | Data tanggal persetujuan tidak valid atau belum tersedia. |
| Status publikasi | String/enum atau nilai dari API | Enum status yang disepakati (mis. cocok/belum cocok atau draft/menunggu/disetujui/ditolak/terbit). | Data status publikasi tidak valid atau belum tersedia. |

## Validasi lintas-field dan aturan bisnis
- Timestamp pembaruan harus menunjukkan waktu snapshot data, bukan waktu halaman dibuka.
- Jika salah satu API sumber gagal, tampilkan status data tidak tersedia dan timestamp snapshot terakhir; jangan mengganti nilai dengan 0 tanpa penjelasan.
- Data rekap penerima manfaat harus agregat; cegah inferensi identitas melalui kombinasi asnaf dan wilayah. Rekap kecil disembunyikan atau digabung sesuai kebijakan sekretariat.
- Periode laporan harus konsisten antar sumber; data beda waktu diberi penanda.
- Semua konten publik hanya berasal dari laporan berstatus disetujui/terbit.
- Validasi peran: staf portal menyusun, sekretariat memeriksa dan menyetujui; publik hanya baca.
