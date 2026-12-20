# Validasi Field — FR-STKB-04 (FR-04): Serah Terima Kas Tahap 2 (Koordinator Booth ke Bagian Keuangan)

**Entitas Target:** `serah_terima_kas` (`tahap_serah_terima = TAHAP_2`) & `rincian_pecahan_kas`  
**Alur Proses:** T-04 (Serahkan kas ke Bagian Keuangan) & T-05 (Konfirmasi penerimaan kas & pecahan uang)  

## 1. Field Header & Rincian Pecahan Uang

| Nama Field | Label UI | Tipe Data | Wajib | Aturan Validasi | Pesan Kesalahan (Bahasa Indonesia) |
| --- | --- | --- | --- | --- | --- |
| `id_serah_terima` | ID Serah Terima Tahap 2 | String (PK, Read-only) | Otomatis | Dibuat otomatis oleh sistem (contoh format: `ST2-20261203-01`) | — |
| `id_sesi` | Referensi Sesi Booth | String (FK -> `sesi_booth_ringkasan`) | Ya | Wajib merujuk pada sesi yang sah di basis data Kelompok 8 | `Referensi sesi booth wajib dipilih dan harus valid.` |
| `tahap_serah_terima` | Tahap Serah Terima | Enum | Otomatis / Ya | Tetap bernilai `TAHAP_2` pada alur Koordinator ke Bagian Keuangan | `Tahap serah terima tidak sesuai untuk formulir Tahap 2.` |
| `id_penyerah` | Penyerah (Koordinator) | String (Read-only) | Ya | Terisi identitas Koordinator Booth (data pribadi sintetis selama pengembangan, mis. `KOORD-SINTETIS-002`) | `ID penyerah (Koordinator Booth) wajib terisi.` |
| `id_penerima` | Penerima (Bagian Keuangan) | String (Read-only / Pilihan) | Ya | Wajib merujuk pada akun Bagian Keuangan BMTZ (mis. `KEU-SINTETIS-001`) dan tidak boleh sama dengan `id_penyerah` | `ID penerima (Bagian Keuangan) wajib valid dan berbeda dari penyerah.` |
| `nominal_pecahan` | Pecahan Uang | Integer (Rp) | Ya | Nominal pecahan rupiah valid (contoh pada mockup: `100000`, `50000`) | `Nominal pecahan uang tidak valid.` |
| `jumlah_lembar_keping` | Jumlah Lembar | Integer | Ya | Bilangan bulat non-negatif (`>= 0`) | `Jumlah lembar/keping harus berupa bilangan bulat minimal 0.` |
| `subtotal` | Subtotal | Numeric / Integer | Otomatis | Dihitung otomatis oleh sistem: `nominal_pecahan × jumlah_lembar_keping` | — |
| `nominal_total` | Total Kas Diterima Bagian Keuangan | Numeric / Integer | Otomatis / Wajib Cocok | Wajib sama dengan penjumlahan seluruh `subtotal` pada `rincian_pecahan_kas` | `Total kas diterima tidak sesuai dengan jumlah seluruh subtotal pecahan uang.` |

## 2. Validasi Konfirmasi Dua Pihak & Status Siap Setor

| Nama Field | Label UI | Tipe Data | Wajib | Aturan Validasi | Pesan Kesalahan / Perilaku Sistem |
| --- | --- | --- | --- | --- | --- |
| `konfirmasi_penyerah` | Konfirmasi Koordinator Booth | Boolean + Timestamp WIB | Ya | Hanya dapat dilakukan oleh akun berperan Koordinator Booth yang sesuai dengan `id_penyerah` | `Akses ditolak: hanya Koordinator Booth penyerah yang dapat mengonfirmasi penyerahan.` (`HTTP 403`) |
| `konfirmasi_penerima` | Konfirmasi Bagian Keuangan BMTZ | Boolean + Timestamp WIB | Ya (untuk `SELESAI`) | Hanya dapat dilakukan oleh akun berperan Bagian Keuangan BMTZ yang sesuai dengan `id_penerima` | `Akses ditolak: hanya Bagian Keuangan BMTZ penerima yang dapat mengonfirmasi penerimaan kas.` (`HTTP 403`) |
| `status_konfirmasi` | Status Serah Terima | Enum | Otomatis | Tetap `MENUNGGU_KONFIRMASI` jika baru satu pihak mengonfirmasi; berubah menjadi `SELESAI` (siap setor ke bank) hanya setelah kedua pihak mengonfirmasi | `Serah terima Tahap 2 belum dapat diselesaikan sebelum Koordinator Booth dan Bagian Keuangan sama-sama mengonfirmasi.` |
| `waktu_konfirmasi` | Stempel Waktu Konfirmasi | DateTime (ISO 8601 WIB) | Otomatis | Diisi stempel waktu server saat masing-masing pihak menekan konfirmasi | — |

## 3. Aturan Validasi Keamanan, Keandalan & Audit

- **Integritas ACID (NFR-04):** Pembaruan status `serah_terima_kas`, validasi `rincian_pecahan_kas`, dan pencatatan perubahan dieksekusi dalam satu transaksi database; kegagalan di tengah proses membatalkan seluruh perubahan (*rollback* 100%).
- **RBAC & Autentikasi (NFR-03):** Wajib autentikasi Google OIDC (+ TOTP untuk akses data pribadi spesifik); akses lintas peran (mis. Petugas Booth mencoba menyetujui penerimaan Bagian Keuangan) ditolak `HTTP 403`.
- **Anti-Hapus & Audit Trail (FR-08):** Seluruh perubahan status serah terima Tahap 2 dicatat permanen (*append-only*) pada log audit beserta ID pelaku, status sebelum/sesudah, dan timestamp ISO 8601 WIB.
- **Usability (USA-01 & USA-02):** Input dan konfirmasi dapat diselesaikan dalam maksimal 3 langkah layar pada viewport `>= 360 px` tanpa gulir horizontal; seluruh pesan kesalahan berbahasa Indonesia yang menjelaskan cara memperbaiki kesalahan tanpa *stack trace*.
- **Perlindungan Data (UU No. 27 Tahun 2022):** Seluruh data pengujian dan contoh identitas staf wajib menggunakan data sintetis.
