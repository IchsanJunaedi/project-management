# Field Validation — FR-PPTD-007-Verifikasi-Transaksi

| Field | Tipe | Validasi | Pesan gagal |
|---|---|---|---|
| Periode | String/enum atau nilai dari API | Wajib; format YYYY-MM atau rentang tanggal valid; periode akhir >= periode awal. | Data periode tidak valid atau belum tersedia. |
| Kanal donasi | String/enum atau nilai dari API | Wajib tersedia pada respons API; tidak boleh null untuk tampilan aktif; sanitasi output; hanya data agregat. | Data kanal donasi tidak valid atau belum tersedia. |
| Peruntukan | String/enum atau nilai dari API | Wajib tersedia pada respons API; tidak boleh null untuk tampilan aktif; sanitasi output; hanya data agregat. | Data peruntukan tidak valid atau belum tersedia. |
| Status settlement | String/enum atau nilai dari API | Enum status yang disepakati (mis. cocok/belum cocok atau draft/menunggu/disetujui/ditolak/terbit). | Data status settlement tidak valid atau belum tersedia. |
| Jumlah transaksi cocok | Angka integer non-negatif | Wajib tersedia pada respons API; tidak boleh null untuk tampilan aktif; sanitasi output; hanya data agregat. | Data jumlah transaksi cocok tidak valid atau belum tersedia. |
| Jumlah transaksi belum cocok | Angka integer non-negatif | Wajib tersedia pada respons API; tidak boleh null untuk tampilan aktif; sanitasi output; hanya data agregat. | Data jumlah transaksi belum cocok tidak valid atau belum tersedia. |
| Waktu sinkronisasi | Tanggal/waktu | Wajib tersedia pada respons API; tidak boleh null untuk tampilan aktif; sanitasi output; hanya data agregat. | Data waktu sinkronisasi tidak valid atau belum tersedia. |

## Validasi lintas-field dan aturan bisnis
- Timestamp pembaruan harus menunjukkan waktu snapshot data, bukan waktu halaman dibuka.
- Jika salah satu API sumber gagal, tampilkan status data tidak tersedia dan timestamp snapshot terakhir; jangan mengganti nilai dengan 0 tanpa penjelasan.
- Data rekap penerima manfaat harus agregat; cegah inferensi identitas melalui kombinasi asnaf dan wilayah. Rekap kecil disembunyikan atau digabung sesuai kebijakan sekretariat.
- Periode laporan harus konsisten antar sumber; data beda waktu diberi penanda.
- Semua konten publik hanya berasal dari laporan berstatus disetujui/terbit.
- Validasi peran: staf portal menyusun, sekretariat memeriksa dan menyetujui; publik hanya baca.
