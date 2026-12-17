# Field Validation — FR-PDDB-08 [USULAN] Pelihat Riwayat Transaksi Lokal dan Cetak Ulang Tanda Terima

Dokumen ini mengikuti Konvensi Bersama v1.1: nama field `snake_case` berprefiks `id_`, tabel 7 kolom baku, dan enum internal dipisahkan dari label tampilan. Nilai bertanda *(usulan)* belum ditetapkan di dokumen requirement.

Layar riwayat bersifat **hanya baca**. Semua field data transaksi di bawah tidak dapat diedit dari layar ini.

Keterangan kolom **Wajib**: Ya, Tidak, atau Kondisional.

## 1. Data Transaksi pada Riwayat

| Field | Label UI | Tipe | Wajib | Validasi | Pesan error | Keterangan |
|---|---|---|---|---|---|---|
| `id_donasi` | ID Donasi | UUID v7 | Ya | Harus merujuk pada primary key transaksi yang tersimpan di penyimpanan lokal perangkat. | Data transaksi lokal tidak ditemukan. | Kanonik (menggantikan `id_donasi_lokal`). Read-only. |
| `id_sesi` | Sesi Booth | UUID | Ya | Merujuk pada sesi booth terkait transaksi (status `OPEN` atau `CLOSED`). | Data sesi booth tidak valid. | Digunakan untuk mengelompokkan riwayat per sesi. |
| `nomor_rujukan` | No. Rujukan | String | Ya | Read-only; harus sama persis dengan nomor rujukan awal saat transaksi disimpan. | Nomor rujukan tidak valid. | Tidak boleh berubah atau dibuat ulang saat cetak ulang. |
| `waktu_catat` | Waktu Transaksi | DateTime | Ya | Format ISO 8601 (tampilan `DD/MM/YYYY HH:mm WIB`); read-only sesuai waktu pencatatan awal. | Waktu transaksi tidak valid. | Kanonik (menggantikan `created_at` / `waktu_transaksi`). |
| `nama_donatur` | Nama Donatur | String | Tidak | Read-only; maks. 100 karakter. Ditampilkan sebagai "Hamba Allah" jika `tampil_anonim = true` atau nama kosong. | — | Nama tetap tersimpan jika diisi (kebutuhan bukti resmi Kelompok 2); hanya tampilan yang disamarkan. |
| `tampil_anonim` | Tampil Anonim | Boolean | Ya | Read-only; nilai `true` atau `false` (bawaan `false`). | — | Menentukan nama yang tampil pada daftar dan tanda terima. |
| `nominal` | Nominal | Integer (rupiah) | Ya | Read-only; bilangan bulat > 0. Tampilan `Rp` dengan pemisah ribuan. | Nominal transaksi tidak valid. | Nilai asli saat transaksi dicatat; sama persis pada cetak ulang. |
| `metode_pembayaran` | Metode Bayar | Enum | Ya | Salah satu dari: `CASH`, `QRIS`, `CARD_EDC` (label layar: Tunai, QRIS, EDC/Kartu). | Metode pembayaran tidak dikenali. | Read-only. |
| `ref_eksternal` | Ref. Eksternal | String | Kondisional | Read-only; 6–64 karakter alfanumerik dan tanda hubung `-`; terisi hanya untuk `QRIS` atau `CARD_EDC`. | — | Tampil pada tanda terima bila ada. *(usulan)* |
| `status_sinkron` | Status Sinkronisasi | Enum | Ya | Enum internal: `PENDING`, `SENDING`, `SYNCED`, `FAILED`, `CONFLICT`, `DUPLICATE`, `REJECTED`. | Status sinkronisasi tidak valid. | Ditampilkan ke petugas menggunakan label UI yang ramah pengguna (bagian 4). |

## 2. Filter dan Aksi pada Layar Riwayat

| Field | Label UI | Tipe | Wajib | Validasi | Pesan error | Keterangan |
|---|---|---|---|---|---|---|
| `filter_status` | Filter Status | Select | Tidak | Opsional; nilai `SEMUA` atau salah satu enum `status_sinkron`. | Pilihan filter tidak valid. | Memudahkan petugas mengecek transaksi yang gagal/pending. Nilai awal `SEMUA`. |
| `aksi_cetak_ulang` | Cetak Ulang | Action | Tidak | Memicu pratinjau/cetak tanda terima sementara tanpa mengubah data; cek koneksi printer jika cetak fisik. | Printer tidak terhubung. Gunakan tampilan layar sebagai tanda terima. | Merujuk ke tata letak tanda terima sementara FR-PDDB-05. Hanya aktif jika satu transaksi dipilih. |

## 3. Aturan Cetak Ulang Tanda Terima

| Aspek | Aturan |
|---|---|
| Nomor rujukan | Memakai `nomor_rujukan` asli; tidak menerbitkan nomor baru. |
| Waktu | Memakai `waktu_catat` asli, bukan waktu cetak ulang. |
| Nominal dan metode | Memakai nilai asli transaksi. |
| Nama donatur | "Hamba Allah" jika `tampil_anonim = true` atau nama kosong. |
| Perubahan data | Tidak ada; `status_sinkron` dan antrean sinkronisasi tidak berubah. |
| Printer tidak terhubung | Tanda terima tetap tampil di layar disertai peringatan printer. |

## 4. Pemetaan Enum `status_sinkron` ke Label Tampilan

| Enum internal | Label UI untuk petugas |
|---|---|
| `PENDING` | Menunggu koneksi |
| `SENDING` | Mengirim… |
| `SYNCED` | Terkirim |
| `FAILED` | Gagal kirim, coba lagi |
| `CONFLICT` | Perlu ditinjau |
| `DUPLICATE` | Duplikat |
| `REJECTED` | Ditolak |

Label dapat disesuaikan dengan FR-PDDB-03 dan FR-PDDB-04 agar konsisten di seluruh layar.

## 5. Pesan Layar

| Kondisi | Pesan |
|---|---|
| Belum ada transaksi | "Belum ada transaksi tercatat." |
| Filter tanpa hasil | "Tidak ada transaksi dengan status ini." |
| Printer tidak terhubung | "Printer tidak terhubung. Gunakan tampilan layar sebagai tanda terima." |
| Transaksi tidak ditemukan saat cetak ulang | "Data transaksi lokal tidak ditemukan." |

## 6. Catatan Konsistensi

1. Nama field kanonik `id_donasi`, `id_sesi`, `waktu_catat`, `nomor_rujukan`; bukan `id_donasi_lokal`, `created_at`, atau `waktu_transaksi`.
2. Status sesi memakai `OPEN` / `CLOSED`.
3. Metode pembayaran hanya `CASH`, `QRIS`, `CARD_EDC`.
4. Nama donatur tetap disimpan; hanya tampilan yang disamarkan sebagai "Hamba Allah".
5. FR ini tidak mengubah data dan tidak menggeser rekap atau serah terima Kelompok 8.
