# FR-K4-005 — Field dan Validasi: Keputusan DPS

Legenda status: **SUMBER** = tertulis di dokumen BMTZ-K4-FR-001 v0.2. **USULAN** = penjelasan tambahan dari penyusun dokumen ini, perlu ditinjau. **PERLU KONFIRMASI** = menunggu keputusan BMTZ atau DPS.

## 1. Formulir Keputusan DPS (tambah / versi baru)

| No | Field | Tipe/kontrol | Wajib | Sumber data | Validasi | Pesan galat | Status |
|---|---|---|---|---|---|---|---|
| 1 | Nomor keputusan | Text | Ya | Input | Wajib; unik sesuai kebijakan. USULAN: maks. 100 karakter, tanpa spasi di awal/akhir | Nomor dan versi keputusan wajib diisi. / Nomor keputusan sudah digunakan. | SUMBER (wajib, unik); batas dan format USULAN |
| 2 | Versi | Text/angka | Ya | Input sistem/pengguna | Wajib. USULAN: bilangan bulat positif, unik per nomor, default = versi terakhir + 1 | Nomor dan versi keputusan wajib diisi. | SUMBER (wajib); aturan lain USULAN |
| 3 | Tanggal ditetapkan | Date picker | Ya | Input | Wajib; format tanggal valid. USULAN: tidak boleh lebih dari hari ini | Tanggal ditetapkan wajib diisi. | SUMBER (wajib) |
| 4 | Tanggal mulai berlaku | Date picker | Ya | Input | Wajib; format tanggal valid. USULAN: tidak boleh sebelum tanggal ditetapkan (**PERLU KONFIRMASI** bila boleh berlaku surut) | Tanggal mulai berlaku wajib diisi. / Tanggal mulai berlaku tidak boleh sebelum tanggal ditetapkan. | SUMBER (wajib); relasi tanggal USULAN |
| 5 | Ruang lingkup | Multi-select | Ya | Pilihan: Kadar hak amil, Asnaf, Sisa program, Lainnya | Minimal satu dipilih. USULAN: bila memilih "Lainnya", kolom keterangan ruang lingkup wajib | Pilih minimal satu ruang lingkup. | SUMBER (min. satu); keterangan "Lainnya" USULAN |
| 6 | Isi ketentuan | Textarea / dokumen | Ya | Keputusan resmi | Wajib. USULAN: tidak boleh hanya spasi. Isi mengikuti keputusan resmi, sistem tidak menghitung atau mengisi nilai sendiri (DPS-04) | Ketentuan harus merujuk keputusan resmi. | SUMBER (wajib, DPS-04) |
| 7 | Dokumen pendukung | File upload | USULAN: wajib saat Tetapkan, opsional saat Draft | Berkas keputusan resmi | USULAN: PDF; maks. 10 MB. Format dan ukuran **PERLU KONFIRMASI** | Lampirkan dokumen keputusan resmi. / Format berkas tidak didukung. | AC US-DPS-001 menyebut "dokumen pendukung"; aturan berkas USULAN |
| 8 | Status | Status (read-only) | — | Draft / Berlaku / Tidak berlaku | Mengikuti otorisasi; tidak dapat diisi bebas oleh pengguna | — | SUMBER |

### Field sistem (otomatis, tidak diisi pengguna; USULAN)

| Field | Keterangan |
|---|---|
| Dibuat oleh / waktu dibuat | Akun Google pelaku dan waktu server |
| Ditetapkan oleh / waktu ditetapkan | Perwakilan DPS yang menekan Tetapkan |
| Versi sebelumnya | Rujukan ke versi yang digantikan (bila ada) |
| Periode berlaku | Tanggal mulai berlaku sampai satu hari sebelum versi pengganti mulai berlaku |

## 2. Daftar dan Riwayat Keputusan (USULAN)

| Komponen | Tipe | Keterangan |
|---|---|---|
| Pencarian | Text | Cari berdasarkan nomor keputusan |
| Filter ruang lingkup | Select | Semua / Kadar hak amil / Asnaf / Sisa program / Lainnya |
| Filter status | Select | Semua / Draft / Berlaku / Tidak berlaku |
| Tabel daftar | Tabel | Nomor, versi, ruang lingkup, tanggal ditetapkan, tanggal mulai berlaku, status, aksi |
| Telusuri per tanggal | Date picker | Menampilkan versi yang berlaku pada tanggal transaksi (US-DPS-002) |
| Linimasa versi | Daftar | Versi aktif dan versi terdahulu beserta periode berlaku; tanpa aksi hapus |

## 3. Aturan Validasi

| ID | Aturan | Pemicu | Hasil |
|---|---|---|---|
| DPS-01 | Nomor dan versi wajib dan dapat ditelusuri | Simpan Draft / Tetapkan | Tolak dengan "Nomor dan versi keputusan wajib diisi." |
| DPS-02 | Hanya berlaku sesuai tanggal efektif dan otorisasi yang disahkan | Pemakaian keputusan oleh modul lain | Bila belum efektif atau belum disahkan: "Keputusan belum berlaku atau belum disahkan." |
| DPS-03 | Versi lama tidak boleh dihapus atau ditimpa | Simpan versi baru, aksi hapus | Versi baru dibuat terpisah; tidak ada aksi hapus. Pesan informasi: "Riwayat keputusan dipertahankan." |
| DPS-04 | Nilai aturan mengikuti keputusan DPS, sistem tidak menetapkan sendiri | Pengisian isi ketentuan | Isi wajib merujuk keputusan resmi: "Ketentuan harus merujuk keputusan resmi." |
| SEC-02 | Setiap aksi dibatasi RBAC | Semua aksi | "Anda tidak memiliki hak akses untuk tindakan ini." dan dicatat audit |
| AUD-01 | Keputusan DPS memiliki audit trail | Buat, ubah draf, tetapkan, nonaktifkan | Entri audit: pelaku, waktu, tindakan, objek, hasil |

## 4. Matriks Aksi dan Peran (turunan matriks akses awal)

| Aksi | Perwakilan DPS | Auditor | Administrator | Staf keuangan | Pejabat penyetuju |
|---|---|---|---|---|---|
| Melihat daftar dan riwayat | Ya | Ya | Administrasi teknis terbatas | PERLU KONFIRMASI | PERLU KONFIRMASI |
| Membuat draf / versi baru | Ya | Tidak | Tidak | Tidak | Tidak |
| Menetapkan keputusan | Ya | Tidak | Tidak | Tidak | Tidak |
| Menonaktifkan keputusan (USULAN) | Ya | Tidak | Tidak | Tidak | Tidak |
| Menghapus versi | Tidak (tidak tersedia) | Tidak | Tidak | Tidak | Tidak |
| Melihat audit trail keputusan | Sesuai kewenangan | Ya | Operasional | Terbatas | Sesuai kewenangan |
