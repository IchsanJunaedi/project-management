# FR-KZKS-12 — Validasi Field

Format dan batas di bawah adalah **asumsi desain**.

## Pengajuan Versi (Admin)
| Field | Nama teknis | Tipe data | Wajib | Aturan |
|---|---|---|---|---|
| Nomor versi | `nomor_versi` | string | Ya | Format `v{mayor}.{minor}`, unik per jenis zakat |
| Jenis zakat | `jenis_zakat` | enum | Ya | Penghasilan, Maal |
| Uraian rumus | `uraian_rumus` | text | Ya | 10–2000 karakter |
| Rujukan | `rujukan` | text | Ya | 5–500 karakter |
| Tanggal berlaku | `tgl_berlaku` | date | Ya | Hari ini atau sesudahnya |
| Ringkasan perubahan | `ringkasan` | text | Ya | 10–500 karakter |
| Parameter saat pengajuan | `snapshot_parameter` | object | Otomatis | Hanya baca: nisab (gram emas), tarif, haul |

**Simpan Draf** hanya mewajibkan nomor versi dan jenis zakat. Semua aturan berlaku saat **Ajukan Review**.

## Keputusan (Ahli Syariah)
| Field | Nama teknis | Tipe data | Wajib | Aturan |
|---|---|---|---|---|
| Keputusan | `keputusan` | enum | Ya | Sahkan, Tolak |
| Catatan review | `catatan` | text | Wajib jika Tolak | Maks. 1000 karakter; minimal 10 jika Tolak |
| Pernyataan pemeriksaan | `pernyataan` | boolean | Wajib jika Sahkan | Harus dicentang |

Diisi sistem: `id_ahli_syariah`, `waktu_keputusan`, `status`.

Jika tanggal berlaku sudah lewat saat versi disahkan, versi berlaku sejak waktu pengesahan (tidak berlaku surut).

## Pesan Kesalahan
| Kode | Kondisi | Pesan |
|---|---|---|
| E12-01 | Nomor versi salah format / duplikat | Gunakan format v1.0 dengan nomor yang belum dipakai. |
| E12-02 | Jenis zakat kosong | Pilih jenis zakat. |
| E12-03 | Uraian rumus tidak valid | Uraian rumus wajib diisi, 10 sampai 2000 karakter. |
| E12-04 | Rujukan / ringkasan tidak valid | {Nama field} wajib diisi sesuai batas karakter. |
| E12-05 | Tanggal berlaku lampau/tidak valid | Tanggal berlaku harus hari ini atau sesudahnya. |
| E12-06 | Tolak tanpa catatan memadai | Isi catatan penolakan minimal 10 karakter. |
| E12-07 | Pernyataan belum dicentang | Centang pernyataan sebelum mengesahkan. |
| E12-08 | Bukan Ahli Syariah | Hanya Ahli Syariah yang dapat memberi keputusan. |
| E12-09 | Status sudah berubah | Status versi sudah berubah. Muat ulang halaman. |
| E12-10 | Gagal simpan | Data gagal disimpan. Silakan coba lagi. |
| E12-11 | Catatan terlalu panjang | Catatan maksimal 1000 karakter. |

## Contoh Input
| Field | Valid | Tidak valid |
|---|---|---|
| Nomor versi | `v1.1` | `versi baru` (E12-01) |
| Tanggal berlaku | hari ini atau besok | kemarin (E12-05) |
| Tolak | catatan "Rujukan belum lengkap." | catatan kosong (E12-06) |
