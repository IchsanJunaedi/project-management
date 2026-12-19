# Field & Validation — FR-K08-07: Pencatatan, Penelusuran, dan Penyelesaian Selisih Kas

## Daftar Field / Atribut Data
| Nama Field | Tipe Data | Wajib? | Aturan & Validasi |
| :--- | :--- | :--- | :--- |
| `id_selisih` | String (PK) | Ya | Identitas unik tiket selisih kas, contoh sintetis: `SLS-20261203-01`. |
| `sumber_tahap` | Enum | Ya | Menunjukkan asal selisih, misal: `PENCOCOKAN_SESI_BOOTH` atau `REKONSILIASI_BANK`. |
| `id_referensi` | String | Ya | ID referensi terkait, contoh sintetis: `SESI-BTH02-20261203-01` atau `STR-20261203-01`. |
| `nominal_selisih` | Decimal / Int | Ya | Nilai selisih rupiah (negatif untuk kurang, positif untuk lebih; tidak boleh `0`). |
| `status_selisih` | Enum | Ya | Status alur bertahap: `TERBUKA`, `DALAM_PENELUSURAN`, `SELESAI`. |
| `kronologi_penelusuran` | Text | Opsional / Bertahap | Catatan klarifikasi, hitung ulang pecahan, dan hasil penelusuran (`T-09`). |
| `catatan_penyelesaian` | Text | Wajib saat `SELESAI` | Dasar atau keterangan penyelesaian tertulis yang wajib diisi sebelum status `SELESAI` (`T-11`). |
| `id_aktor` | String | Ya | ID pelaku/pengguna (gunakan ID sintetis saat pengembangan, misal: `KEU-SINTETIS-001`). |
| `waktu_ubah` | Timestamp | Ya | Waktu pencatatan/pembaruan format ISO 8601 WIB (`YYYY-MM-DDTHH:mm:ss+07:00`). |

## Aturan Bisnis & Validasi
1. **Nominal Tidak Boleh Nol:** `nominal_selisih` wajib bernilai angka dan tidak sama dengan `0`.
2. **Keterangan Penyelesaian Wajib untuk `SELESAI`:** Jika status diubah menjadi `SELESAI` tanpa keterangan penyelesaian tertulis, sistem menolak penyimpanan (`TC-07`).
3. **Larangan Penghapusan:** Tiket selisih kas tidak boleh dihapus; seluruh perubahan dicatat dalam transaksi aman (`ACID`).
4. **Otorisasi & Bahasa Validasi:** Akses mengikuti `RBAC` dan pesan kesalahan ditampilkan dalam bahasa Indonesia yang jelas.
5. **Data Sintetis:** Seluruh data uji di tahap pengembangan menggunakan data sintetis sesuai ketentuan UU PDP.