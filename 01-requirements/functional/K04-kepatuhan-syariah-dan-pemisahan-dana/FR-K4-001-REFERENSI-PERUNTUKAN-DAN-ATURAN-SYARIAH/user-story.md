# User Stories — Referensi Peruntukan dan Aturan Syariah

**Modul:** MOD-01  
**Rentang kebutuhan:** FR-001–FR-004  
**Subsistem:** Kepatuhan Syariah dan Pemisahan Dana  
**Organisasi:** Baitulmal Tazkia (BMTZ) — Kelompok 4  
**Versi/status:** 0.1 — draf untuk validasi klien; belum baseline

## Konteks dan tujuan

Sistem menyediakan referensi peruntukan dana dan program terikat beserta aturan syariah yang menjadi dasar pencatatan posisi dana. Referensi mengikuti sumber data atau kelompok pemilik yang berwenang. Sistem tidak membuat aturan syariah sendiri.

## US-REF-001 — Melihat daftar peruntukan

**Sebagai** staf keuangan,  
**Saya ingin** melihat daftar peruntukan yang aktif,  
**Agar** pencatatan dana menggunakan kategori yang benar.

### Acceptance criteria
1. Ketika daftar referensi berhasil dimuat, sistem menampilkan kode, nama, jenis, status, dan sumber referensi peruntukan yang tersedia.
2. Ketika referensi tidak tersedia, sistem menampilkan informasi bahwa data belum tersedia.
3. Sistem tidak mengizinkan pemilihan kategori yang tidak valid.

## US-REF-002 — Melihat aturan syariah peruntukan

**Sebagai** staf keuangan atau auditor,  
**Saya ingin** melihat aturan syariah yang terkait dengan peruntukan,  
**Agar** saya dapat memeriksa dasar penggunaan dana.

### Acceptance criteria
1. Ketika pengguna memilih peruntukan, sistem menampilkan aturan atau dokumen rujukan yang telah disediakan pihak berwenang.
2. Jika aturan belum dikonfirmasi atau tidak memiliki sumber resmi, sistem menandainya sebagai **Perlu Validasi**.
3. Sistem tidak menganggap aturan yang belum dikonfirmasi sebagai keputusan final.

## Keterkaitan kebutuhan

| ID | Kapabilitas yang dicakup |
|---|---|
| FR-001 | Menyediakan dan menampilkan daftar referensi peruntukan yang bersumber dari master data yang disepakati. |
| FR-002 | Menampilkan identitas dan jenis dana untuk setiap peruntukan. |
| FR-003 | Menampilkan aturan/dokumen syariah beserta sumber dan versinya. |
| FR-004 | Menandai referensi atau aturan yang belum lengkap/belum tervalidasi dan membatasi penggunaannya sesuai status. |

> Catatan: pemetaan uraian per FR di atas merupakan pengelompokan dokumentasi untuk rentang FR-001–FR-004; rincian sumber yang eksplisit tersedia pada dokumen FR MOD-01 dan aturan REF-01 s.d. REF-03.
