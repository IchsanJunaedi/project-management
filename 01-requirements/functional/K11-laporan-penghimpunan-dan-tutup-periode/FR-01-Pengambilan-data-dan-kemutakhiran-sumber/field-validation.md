# Field Validation — FR-01

Validasi berikut berlaku pada filter dan input tindakan FR-01A/FR-01B. Metadata respons API merupakan keluaran baca-saja yang tetap divalidasi sistem.

| Nama Field | Tipe Data | Wajib/Opsional | Aturan Validasi/Format | Pesan Error |
|---|---|---|---|---|
| Pemilihan Sumber Hulu | ID sumber (string/UUID), tunggal atau multi-pilih | Wajib saat tarik/sinkronkan; opsional pada tampilan daftar | Harus berasal dari daftar sumber aktif; minimal satu dipilih; pilihan duplikat dihapus | “Pilih minimal satu sumber hulu yang aktif.” |
| Periode — Tanggal Mulai | Tanggal `YYYY-MM-DD` | Wajib jika filter periode dipakai | Tanggal valid, tidak setelah tanggal akhir, dan berada pada rentang yang didukung sumber | “Tanggal mulai tidak valid atau melebihi tanggal akhir.” |
| Periode — Tanggal Akhir | Tanggal `YYYY-MM-DD` | Wajib jika filter periode dipakai | Tanggal valid dan sama dengan/setelah tanggal mulai | “Tanggal akhir tidak valid atau lebih awal dari tanggal mulai.” |
| Status Kemutakhiran | Enum `UP_TO_DATE`, `PENDING`, `ISSUE`, `FAILED` | Opsional sebagai filter; wajib sebagai hasil sistem | Hanya nilai enum; pengguna tidak dapat mengubah status hasil secara manual | “Status kemutakhiran tidak dikenali. Muat ulang data.” |
| Catatan Tindak Lanjut/Keterangan Kendala | Teks | Opsional; wajib saat aksi catat tindak lanjut untuk sumber bermasalah | 5–1.000 karakter setelah trim; bukan spasi saja; tanpa data pribadi/kredensial | “Isi keterangan 5–1.000 karakter dan jangan sertakan data pribadi atau rahasia.” |
| Aksi Tarik Ulang | Perintah aksi | Wajib saat tombol dipilih | Hanya untuk status PENDING/ISSUE/FAILED; cegah pengiriman ganda saat proses berjalan | “Sumber tidak dapat ditarik ulang saat ini. Periksa status atau tunggu proses sebelumnya selesai.” |
| Timestamp Sumber | Date-time ISO 8601 | Wajib pada respons valid | Dapat diparse, memiliki zona waktu/offset, dan tidak melewati toleransi waktu masa depan | “Timestamp sumber tidak valid; data tidak dapat dinyatakan mutakhir.” |
| Ringkasan Respons/Metadata Batch | Objek/JSON sesuai kontrak | Wajib pada respons berhasil | Skema, versi, periode, dan identitas batch sesuai kontrak; nilai nominal tidak dihitung ulang | “Struktur respons tidak sesuai kontrak sumber. Data ditandai tidak sinkron.” |

## Aturan Status
- **Up-to-date:** pengambilan berhasil, kontrak data valid, dan timestamp memenuhi ambang yang disetujui.
- **Tertunda/Perlu Update (`PENDING`):** data valid tetapi belum memenuhi ambang kemutakhiran atau belum tersedia untuk periode diminta.
- **Kendala/Tidak Sinkron (`ISSUE`):** respons diterima tetapi gagal pemeriksaan kontrak/konsistensi.
- **Gagal Tarik (`FAILED`):** sumber tidak merespons, permintaan gagal, atau timeout.

Ambang kemutakhiran dan rentang periode maksimum **perlu konfirmasi pemilik sumber**.

