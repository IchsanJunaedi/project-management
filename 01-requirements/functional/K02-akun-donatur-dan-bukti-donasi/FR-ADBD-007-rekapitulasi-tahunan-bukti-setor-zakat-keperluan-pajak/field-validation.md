# Field Validation — HIDDEN-FR Rekapitulasi Tahunan Bukti Setor Zakat

<aside>
**STATUS: KANDIDAT / BELUM DISAHKAN.** Workbook mendukung kebutuhan rekapitulasi tahunan, tetapi format pajak, kontrak API, dan sejumlah aturan bisnis masih terbuka. Nilai teknis di bawah yang tidak disebut sumber merupakan usulan rancangan yang perlu persetujuan.
</aside>

| Field | Tipe | Wajib | Aturan validasi | Pesan/hasil |
|---|---|---:|---|---|
| `account_id` | ID internal | Ya (sistem) | Diambil dari sesi autentikasi; tidak boleh diterima sebagai identitas pemilik dari input bebas. | Akses akun lain ditolak. |
| `selected_year` | Integer | Ya | Tahun kalender empat digit; tidak boleh lebih besar dari tahun berjalan. Rentang tahun historis maksimum perlu ditetapkan BMTZ. | “Pilih tahun yang valid.” |
| `period_start` | Date (sistem) | Ya | Awal periode adalah 1 Januari pada tahun terpilih. | Dibentuk sistem. |
| `period_end` | Date (sistem) | Ya | Akhir periode adalah 31 Desember pada tahun terpilih; aturan zona waktu mengikuti kontrak API. | Dibentuk sistem. |
| `donation_reference` | String | Ya per transaksi | Harus berasal dari API Penerimaan Donasi; tidak boleh dibuat atau diubah oleh modul rekapitulasi. | Baris tidak valid tidak dimasukkan dan dicatat sebagai kesalahan integrasi. |
| `donation_date` | Date/time | Ya per transaksi | Harus memiliki format tanggal/waktu valid dari API dan berada dalam periode tahun yang diminta. | “Data tanggal transaksi tidak valid.” |
| `donation_status` | Enum | Ya per transaksi | Hanya status final `Berhasil` dihitung. Pemetaan status sumber ke status final harus disepakati di kontrak API. | Status selain berhasil dikecualikan. |
| `allocation` / `peruntukan` | String/enum | Jika disediakan API | Ditampilkan sesuai nilai sumber; jangan mengarang kategori bila kosong. | Tampilkan “Tidak tersedia” bila opsional dan kosong. |
| `amount` | Decimal/money | Ya per transaksi | Harus numerik, tidak negatif, dan menggunakan mata uang/precision sesuai kontrak sumber. | “Nominal transaksi tidak valid.” |
| `transaction_count` | Integer (sistem) | Ya | Jumlah transaksi berhasil unik pada periode tersebut; deduplikasi menggunakan referensi transaksi sumber. | Dihitung sistem. |
| `annual_total` | Decimal/money (sistem) | Ya | Jumlah `amount` dari transaksi berhasil unik; harus sama dengan penjumlahan rincian. | Total ditampilkan setelah seluruh data tervalidasi. |
| `generated_at` | Timestamp (sistem) | Ya | Waktu pembuatan dokumen. | Dibentuk sistem. |
| `document_status` | Enum (sistem) | Ya | `READY`, `NO_DATA`, atau `FAILED`; status gagal tidak boleh menampilkan hasil lama sebagai hasil baru. | Pesan sesuai status. |
| `download_format` | Enum | Ya saat unduh | Format yang diizinkan (misalnya PDF) harus ditetapkan BMTZ; rancangan mockup mengasumsikan unduhan PDF sebagai usulan. | “Format unduhan belum tersedia.” |

## Validasi data dan perhitungan

1. Identitas akun hanya berasal dari sesi login.
2. Permintaan data dilakukan melalui kontrak API subsistem Penerimaan Donasi. Tidak ada foreign key lintas proyek atau akses langsung ke database kelompok lain.
3. Rekapitulasi menggunakan data sumber terkini; jangan menampilkan cache lama seolah-olah merupakan hasil terbaru.
4. Hanya transaksi berstatus berhasil yang masuk ke jumlah transaksi dan total nominal. Pemetaan nilai status harus dikonfirmasi pada kontrak API.
5. Referensi transaksi harus unik dalam hasil rekapitulasi agar transaksi tidak terhitung dua kali.
6. Total tahunan harus sama dengan jumlah seluruh nominal transaksi yang ditampilkan.
7. Transaksi di luar rentang tahun terpilih tidak boleh dimasukkan.
8. Jika API gagal, respons parsial, atau data tidak dapat diverifikasi, proses pembuatan dokumen dihentikan dan pengguna diberi pesan yang jelas.
9. Rekapitulasi hanya menampilkan data milik donatur yang sedang login.
10. Dokumen wajib diberi label “Rekapitulasi donasi — bukan bukti potong pajak resmi” sampai ada keputusan tertulis dari BMTZ.

## Hal yang belum ditetapkan sumber

- Format bukti setor zakat yang diterima kantor pajak.
- Apakah semua kategori donasi/zakat masuk ke rekapitulasi atau hanya kategori tertentu.
- Definisi status final dan perlakuan transaksi dikembalikan/dibatalkan.
- Aturan tahun fiskal atau kalender dan zona waktu transaksi.
- Batas tahun historis yang dapat diminta.
- Format keluaran, tanda tangan/stempel, nomor dokumen, dan masa berlaku.
- Target waktu respons API, pagination, volume maksimum, dan mekanisme retry.
- Masa simpan file hasil unduhan serta kebijakan audit.

**Catatan:** Jangan mengubah rekapitulasi ini menjadi “bukti potong pajak” atau menyatakan otomatis memenuhi persyaratan perpajakan tanpa konfirmasi resmi BMTZ.
