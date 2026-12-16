# FR-002 — Pemantauan Capaian Donasi per Tautan Pembayaran

* **Prioritas MoSCoW:** Must have
* **Sumber Kebutuhan:** Baitulmal Tazkia (BMTZ) — Elisitasi Proses Penghimpunan Digital

## User Story
Sebagai **Penggalang Dana / Admin Program**, saya ingin melihat rekapitulasi jumlah transaksi dan total dana terkumpul pada setiap tautan pembayaran, sehingga saya dapat memantau efektivitas kampanye penggalangan dana secara langsung.

## Acceptance Criteria
1. Sistem menampilkan daftar tautan pembayaran beserta jumlah donatur berhasil, total nominal terkumpul, dan status tautan (`Aktif`, `Kedaluwarsa`, atau `Nonaktif`).
2. Data capaian diperbarui secara otomatis maksimal 5 detik setelah sistem menerima notifikasi *callback* pembayaran berstatus berhasil.
3. Pengguna dapat memfilter daftar tautan berdasarkan nama program dan rentang tanggal pembuatan.
