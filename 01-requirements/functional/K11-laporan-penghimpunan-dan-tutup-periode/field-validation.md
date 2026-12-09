# Field Validation — Laporan Penghimpunan dan Tutup Periode
**Peran:** Tech Writer | **Cakupan:** FR-06 sampai FR-10

Rancangan field berikut bersifat awal dan perlu disesuaikan dengan standar database/API serta hasil konfirmasi PIC.

## FR-06 — Pra-tutup
| Field | Tipe | Wajib | Validasi |
|---|---|---|---|
| periode_id | ID/String | Ya | Periode harus tersedia |
| tanggal_mulai | Date | Ya | Tidak melewati tanggal akhir |
| tanggal_akhir | Date | Ya | Tidak lebih awal dari tanggal mulai |
| status_validasi | Enum | Ya | belum_diperiksa / valid / perlu_perbaikan |
| catatan_validasi | Text | Kondisional | Diisi jika perlu_perbaikan |

## FR-07 — Setoran booth
| Field | Tipe | Wajib | Validasi |
|---|---|---|---|
| booth_id | ID/String | Ya | Booth terdaftar |
| periode_id | ID/String | Ya | Periode sesuai proses tutup |
| nominal_seharusnya | Decimal | Ya | Angka dan tidak negatif |
| nominal_aktual | Decimal | Ya | Angka dan tidak negatif |
| selisih | Decimal | Otomatis | nominal_aktual - nominal_seharusnya |
| keterangan_selisih | Text | Kondisional | Diisi jika ada selisih sesuai kebijakan |
| pencatat_id | ID/String | Otomatis | Diambil dari akun login |
| waktu_pencatatan | Datetime | Otomatis | Diisi sistem |

## FR-08 — Pengesahan/penolakan
| Field | Tipe | Wajib | Validasi |
|---|---|---|---|
| pengajuan_id | ID/String | Ya | Pengajuan tersedia dan belum diputuskan |
| keputusan | Enum | Ya | disahkan / ditolak |
| alasan_penolakan | Text | Kondisional | Wajib jika ditolak |
| pemeriksa_id | ID/String | Otomatis | Memiliki hak persetujuan |
| waktu_keputusan | Datetime | Otomatis | Diisi sistem |

## FR-09 — Snapshot
| Field | Tipe | Wajib | Validasi |
|---|---|---|---|
| snapshot_id | ID/String | Otomatis | Unik |
| periode_id | ID/String | Ya | Sesuai pengajuan yang disahkan |
| data_snapshot | JSON/struktur | Ya | Salinan data final saat pengesahan |
| dibuat_pada | Datetime | Otomatis | Diisi sistem |
| disahkan_oleh | ID/String | Otomatis | Mengacu pada pemberi pengesahan |
| versi/checksum | String | Konfirmasi | Digunakan bila mekanisme integritas diterapkan |

## FR-10 — Koreksi pasca-tutup
| Field | Tipe | Wajib | Validasi |
|---|---|---|---|
| koreksi_id | ID/String | Otomatis | Unik |
| periode_asal_id | ID/String | Ya | Periode asal sudah ditutup |
| referensi_transaksi_asal | ID/String | Ya | Dapat ditelusuri |
| periode_penyesuaian_id | ID/String | Ya | Periode berjalan |
| nominal_koreksi | Decimal | Ya | Angka; aturan tanda perlu disepakati |
| alasan_koreksi | Text | Ya | Tidak boleh kosong |
| bukti_pendukung | File/Reference | Konfirmasi | Format dan ukuran ditetapkan PIC |
| dibuat_oleh | ID/String | Otomatis | Akun pengguna aktif |
| dibuat_pada | Datetime | Otomatis | Diisi sistem |

## Validasi umum
- Field otomatis tidak diubah manual oleh pengguna.
- Nominal harus berupa angka dan mengikuti format mata uang proyek.
- Sistem menolak field wajib yang kosong atau format tidak sesuai.
- Hak akses mengikuti matriks otorisasi.
- Batas nominal, format bukti, retensi, dan metode snapshot perlu dikonfirmasi PIC.
