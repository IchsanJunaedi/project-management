# Field Validation — FR-PD-06: Penetapan Peruntukan dan Validasi Status Buka/Tutup Program

## Informasi Umum
- **ID Kebutuhan:** `FR-PD-06`
- **Modul / Kelompok:** `K01` — Penerimaan Donasi (Baitulmal Tazkia)
- **Referensi UI Mockup:** `ui-mockup/ui-mockup-penetapan-peruntukan-dan-status-program.png`

## Spesifikasi Validasi Field Input & Aturan Status Program

| Nama Field | Label di UI | Tipe Data | Wajib? | Aturan Validasi | Pesan Error / Perilaku Sistem |
| --- | --- | --- | --- | --- | --- |
| `program_id` | Program donasi | String / UUID | Ya | Wajib dipilih dan terdaftar di katalog program donasi sistem. | "Program donasi wajib dipilih." |
| `status_buka_tutup` | Status program | Enum (`OPEN`, `CLOSED`, `EXPIRED`, `QUOTA_FULL`) | Ya (System-Evaluated) | Harus bernilai `OPEN` saat pengajuan diproses, berada dalam rentang tanggal aktif (`tanggal_mulai <= sekarang <= tanggal_selesai`), dan kuota belum penuh. | "Program donasi sedang ditutup atau tidak aktif menerima donasi." / "Periode program telah berakhir." / "Kuota program donasi telah terpenuhi." |
| `peruntukan_id` | Peruntukan donasi | String / UUID / Enum | Ya | Wajib dipilih dan harus termasuk dalam daftar peruntukan/pos penyaluran yang diizinkan untuk `program_id` yang dipilih. | "Peruntukan donasi wajib dipilih." / "Peruntukan tidak sesuai dengan program donasi yang dipilih." |
| `jenis_akad` | Jenis akad / kategori dana | Enum / String | Ya | Harus selaras dengan ketentuan program dan peruntukan yang dipilih (mis. `INFAQ_SEDEKAH`, `ZAKAT`, `WAKAF`, `KEMANUSIAAN`). | "Jenis akad tidak sesuai dengan ketentuan program atau peruntukan." |
| `catatan_peruntukan` | Catatan peruntukan (opsional) | String | Tidak | Opsional; jika diisi, maksimal `250` karakter dan tidak mengandung karakter kontrol berbahaya. | "Catatan peruntukan maksimal 250 karakter." |
| `snapshot_status_program` | Snapshot status saat transaksi | Enum / String (Generated) | Ya (Otomatis) | Dicatat otomatis oleh backend saat validasi berhasil sebagai bukti status program (`OPEN`) dan peruntukan pada saat transaksi dibuat. | Tidak dapat diubah secara manual oleh pengguna setelah transaksi tercatat. |

## Aturan Bisnis & Integritas Data
1. **Validasi Ganda (Tampilan & Server):** Status buka/tutup program ditampilkan di antarmuka untuk membantu pengguna, namun validasi penentu (`OPEN` vs `CLOSED`/`EXPIRED`/`QUOTA_FULL`) wajib dievaluasi ulang di sisi server saat transaksi dikirim.
2. **Pemetaan Peruntukan per Program:** Sistem hanya mengizinkan kombinasi `program_id` dan `peruntukan_id` yang memang terhubung secara sah di konfigurasi program.
3. **Konsistensi Antarmuka:** Penempatan pilihan program, indikator status buka/tutup, pilihan peruntukan, dan pesan validasi mengacu pada `ui-mockup/ui-mockup-penetapan-peruntukan-dan-status-program.png`.
