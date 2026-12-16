# User Stories — Posisi dan Saldo Dana

**Modul:** MOD-02  
**Rentang kebutuhan:** FR-010–FR-013  
**Subsistem:** Kepatuhan Syariah dan Pemisahan Dana  
**Organisasi:** Baitulmal Tazkia (BMTZ) — Kelompok 4  
**Versi/status:** 0.1 — draf untuk validasi klien; belum baseline

## Konteks dan tujuan

Sistem mencatat dan menampilkan posisi saldo secara terpisah untuk zakat, infak, sedekah, dan setiap program terikat. Perhitungan saldo tersedia harus mengikuti definisi yang disetujui BMTZ. Definisi final saldo belum ditetapkan pada sumber.

## US-BAL-001 — Melihat posisi dana

**Sebagai** staf keuangan atau auditor,  
**Saya ingin** melihat posisi saldo per peruntukan,  
**Agar** dapat memantau dana yang tersedia dan terikat.

### Acceptance criteria
1. Ketika pengguna memilih periode atau peruntukan yang valid, sistem menampilkan saldo per kategori dan waktu pembaruan.
2. Saldo untuk zakat, infak, sedekah, dan program terikat ditampilkan terpisah.
3. Sistem tidak menggabungkan saldo yang berbeda peruntukan.

## US-BAL-002 — Mencatat perubahan saldo

**Sebagai** staf pencatat dana,  
**Saya ingin** mencatat transaksi sumber perubahan saldo,  
**Agar** posisi dana selalu dapat ditelusuri.

### Acceptance criteria
1. Ketika data transaksi sumber valid dan disimpan sesuai kewenangan, sistem memperbarui posisi saldo pada peruntukan terkait.
2. Setiap perubahan saldo menyimpan referensi transaksi, waktu, dan identitas pelaku.
3. Penyimpanan perubahan saldo tanpa referensi transaksi ditolak.

## Keterkaitan kebutuhan

| ID | Kapabilitas yang dicakup |
|---|---|
| FR-010 | Menampilkan posisi saldo berdasarkan periode dan/atau peruntukan yang dipilih. |
| FR-011 | Memisahkan saldo zakat, infak, sedekah, dan setiap program terikat. |
| FR-012 | Mencatat transaksi sumber perubahan saldo dan memperbarui posisi pada peruntukan terkait. |
| FR-013 | Menyimpan referensi transaksi, waktu, dan identitas pelaku untuk setiap perubahan saldo. |

> Catatan: pembagian FR-010–FR-013 di atas adalah pengorganisasian dokumentasi terhadap ruang lingkup MOD-02; definisi saldo tersedia/terikat/dapat disalurkan tetap belum ditetapkan dalam dokumen sumber.
