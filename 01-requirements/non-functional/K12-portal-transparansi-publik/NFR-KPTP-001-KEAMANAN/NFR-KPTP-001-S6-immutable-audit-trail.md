### File: NFR-KPTP-001-KEAMANAN/NFR-KPTP-001-S6-immutable-audit-trail.md

# NFR-KPTP-001-S6 — Jejak Audit Tidak Dapat Diubah (Immutable Audit Trail)

**Status:** WAJIB (FR-014, BR-05). Mekanisme `X-Correlation-ID` adalah usulan prompt.

## Deskripsi Spesifikasi
- Setiap perubahan data penting (tambah, ubah, hapus, verifikasi, persetujuan, publikasi, penarikan) menghasilkan entri log.
- Setiap entri memuat: **pelaku, waktu, objek, nilai lama, nilai baru, dan alasan** (FR-014).
- Log bersifat **append-only**: pengguna aplikasi tidak dapat mengubah atau menghapus entri (FR-014 AC3).
- Penulisan log berada dalam **transaksi basis data yang sama** dengan perubahan data, sehingga perubahan tanpa log tidak mungkin tersimpan (NFR-S9 SRS).
- Waktu memakai zona **WIB** (AS-05).
- *Usulan:* setiap entri membawa `X-Correlation-ID` untuk penelusuran lintas permintaan.

## Metrik / Kriteria Penerimaan
| Parameter | Target | Sumber |
|---|---|---|
| Perubahan data tanpa entri log | 0 | FR-014 AC2 |
| Entri log yang dapat diubah/dihapus oleh pengguna aplikasi | 0 | FR-014 AC3 |
| Field wajib terisi pada setiap entri | 6 dari 6 | FR-014 |

## Referensi SRS/FR
FR-014, BR-05, NFR-S9, AS-05

## Skenario Pengujian
1. **T:** Ubah nominal pemasukan dari 500.000 menjadi 600.000 dengan alasan → log memuat nilai lama, nilai baru, pelaku, waktu, dan alasan.
2. **T:** Coba ubah atau hapus entri log dari antarmuka → ditolak.
3. **T (atomik):** Simulasikan galat saat penulisan log → perubahan data ikut dibatalkan.
