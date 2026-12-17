# Field Validation — FR-PDDB-07 [USULAN] Pengambilan dan Penyimpanan Cache Daftar Program

Dokumen ini mengikuti Konvensi Bersama v1.1: nama field `snake_case` berprefiks `id_`, tabel 7 kolom baku, dan enum internal dipisahkan dari label tampilan. Nilai bertanda *(usulan)* belum ditetapkan di dokumen requirement.

Keterangan kolom **Wajib**: Ya, Tidak, atau Kondisional.

## 1. Data Program pada Cache Lokal

Setiap entri program yang disimpan di IndexedDB dan ditampilkan pada form pencatatan donasi (FR-PDDB-01).

| Field | Label UI | Tipe | Wajib | Validasi | Pesan error | Keterangan |
|---|---|---|---|---|---|---|
| `id_program` | Program | Select | Kondisional | Wajib dipilih jika peruntukan memerlukan program spesifik; nilai harus cocok dengan daftar program aktif di cache lokal. | Pilih program donasi. | Kanonik (prefiks `id_`). Terhubung ke entitas donasi. Kepemilikan master di Kelompok 1. |
| `nama_program` | Nama Program | String | Ya | Min. 2 karakter, maks. 120 karakter; tidak boleh kosong pada data cache. | Data nama program tidak valid. | Ditampilkan pada opsi dropdown form pencatatan donasi. |
| `status_program` | Status Program | Enum | Ya | Nilai valid: `AKTIF` atau `NONAKTIF`. Hanya program berstatus `AKTIF` yang ditampilkan untuk transaksi baru. | Program sudah tidak aktif dipilih. | Mencegah pencatatan donasi ke program yang sudah ditutup. Hanya untuk status program, bukan status sesi booth. |

## 2. Metadata Cache

| Field | Label UI | Tipe | Wajib | Validasi | Pesan error | Keterangan |
|---|---|---|---|---|---|---|
| `sumber_data` | Sumber Daftar | Enum | Ya | Nilai valid: `API_PUSAT` atau `LOCAL_CACHE`. | Sumber daftar program tidak dikenali. | Read-only metadata untuk indikator kesiapan offline. |
| `waktu_pembaruan_cache` | Terakhir Diperbarui | DateTime | Kondisional | Format ISO 8601; wajib terisi apabila `status_cache = TERSEDIA`. | Waktu pembaruan cache tidak valid. | Ditampilkan sebagai info pembaruan terakhir kepada petugas (format tampilan `DD/MM/YYYY HH:mm WIB`). |
| `status_cache` | Status Cache | Enum | Ya | Nilai valid: `TERSEDIA` atau `KOSONG` *(usulan)*. | Status cache lokal tidak valid. | Menentukan apakah form dapat memakai cache saat offline. |

## 3. Kontrol Layar

| Field | Label UI | Tipe | Wajib | Validasi | Pesan error | Keterangan |
|---|---|---|---|---|---|---|
| `aksi_segarkan_program` | Segarkan daftar program | Action | Tidak | Aktif hanya saat perangkat online; tidak boleh berjalan ganda saat proses sebelumnya belum selesai. | Tidak ada koneksi. Daftar program lokal tetap dipakai. | Memicu pengambilan ulang daftar dari Kelompok 1 (IF-01). |

## 4. Respons Layanan Kelompok 1 (IF-01)

Validasi sisi aplikasi booth sebelum respons disimpan ke cache. Kontrak final menunggu konfirmasi Kelompok 1.

| Field | Label UI | Tipe | Wajib | Validasi | Pesan error | Keterangan |
|---|---|---|---|---|---|---|
| `daftar_program[]` | — | Array | Ya | Minimal 1 item; tiap item memuat `id_program`, `nama_program`, `status_program`. | Daftar program dari sistem pusat tidak valid. | Jika tidak valid, cache lama tidak ditimpa. |
| `id_program` | — | String | Ya | Tidak kosong; unik dalam satu respons. | Data program tidak valid. | Item dengan `id_program` ganda dilewati dan dicatat sebagai galat. |
| `waktu_respons` | — | DateTime | Tidak | Format ISO 8601 bila ada. | — | Dipakai sebagai dasar `waktu_pembaruan_cache`; bila kosong dipakai jam perangkat. *(usulan)* |
| `batas_waktu_permintaan` | — | Integer (detik) | Ya | 1–60; nilai awal 10 *(usulan)*. | — | Melewati batas dianggap gagal/timeout (AC-07-04). |

## 5. Tabel Transisi `status_cache`

| Dari | Kondisi | Ke | Catatan |
|---|---|---|---|
| `KOSONG` | Respons Kelompok 1 berhasil dan lolos validasi | `TERSEDIA` | `waktu_pembaruan_cache` dan `sumber_data = API_PUSAT` terisi |
| `TERSEDIA` | Penyegaran berhasil | `TERSEDIA` | Cache diganti seluruhnya; waktu pembaruan diperbarui |
| `TERSEDIA` | Penyegaran gagal / timeout / respons tidak valid | `TERSEDIA` | Cache lama dipertahankan; `sumber_data = LOCAL_CACHE` |
| `KOSONG` | Penyegaran gagal / offline | `KOSONG` | Peringatan daftar program belum tersedia (AC-07-03) |

Status `TERSEDIA` tidak kembali ke `KOSONG` kecuali data lokal dihapus (misalnya pembersihan data peramban) *(usulan)*.

## 6. Pesan Layar

| Kondisi | Pesan |
|---|---|
| Cache kosong dan offline | "Daftar program belum tersedia. Sambungkan perangkat ke jaringan untuk memuat daftar awal." |
| Memakai cache lokal | "Daftar program terakhir diperbarui {waktu_pembaruan_cache}." |
| Penyegaran gagal, cache tersedia | "Gagal memperbarui daftar program. Daftar terakhir tetap dipakai." |
| Penyegaran berhasil | "Daftar program diperbarui." |
| Program dipilih sudah tidak aktif | "Program sudah tidak aktif dipilih." |

## 7. Catatan Konsistensi

1. Nama field kanonik `id_program` (prefiks `id_` sesuai Konvensi Bersama v1.1).
2. `AKTIF` / `NONAKTIF` hanya untuk program; status sesi booth tetap `OPEN` / `CLOSED`.
3. Kelompok 7 hanya membaca dan menyimpan salinan; tidak ada field yang mengubah master program.
