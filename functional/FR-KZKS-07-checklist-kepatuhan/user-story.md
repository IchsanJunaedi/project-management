# FR-KZKS-07 – Checklist Kepatuhan dan Panduan Penyaluran

| Item | Keterangan |
|---|---|
| Modul / Prioritas | M2 / Should (SRS: Medium) |
| Referensi | SRS FR-007; BRS BR-03, 4.2; NFR-002, NFR-003 |
| Artefak terkait | `bpmn.xml`, `field-validation.md`, `ui mockup/mockup.png` |

## User story
**As a** muzaki,
**I want** mengikuti checklist menghitung, membayar, dan menyalurkan zakat disertai panduan,
**So that** saya dapat memastikan kewajiban zakat saya terlaksana melalui lembaga resmi.

## Acceptance criteria
1. **AC-01** Tampil tiga butir: hitung zakat, bayar zakat, salurkan melalui lembaga resmi.
2. **AC-02** Pengguna dapat menandai tiap butir selesai.
3. **AC-03** Progres (0–3) diperbarui setiap perubahan.
4. **AC-04** Panduan penyaluran tampil dan menyebut lembaga amil resmi (BAZNAS/LAZ).
5. **AC-05** Aplikasi tidak memproses pembayaran (di luar lingkup BRS 4.2); butir "bayar" adalah pernyataan pengguna.

## Panduan penyaluran (draf konten, perlu ditinjau ahli syariah)
1. Pastikan nominal zakat dari hasil perhitungan.
2. Pilih BAZNAS atau LAZ yang berizin resmi; periksa izinnya di kanal resmi.
3. Bayar di luar aplikasi melalui kanal resmi lembaga tersebut.
4. Simpan bukti setor.
5. Kembali ke checklist dan tandai selesai.

## Alur utama
1. Muzaki membuka halaman checklist.
2. Sistem memuat status dan menampilkan tiga butir beserta panduan.
3. Muzaki membaca panduan dan menandai butir.
4. Sistem memperbarui progres.
5. Setelah 3/3, tampil keterangan checklist lengkap.

## Alur alternatif
- **A1 Tamu:** checklist berlaku hanya selama sesi browser.
- **A2 Batal tanda:** pengguna menghapus centang, progres berkurang.
- **A3 Keluar sebelum lengkap:** pengguna login dapat melanjutkan nanti.
- **A4 Gagal menyimpan:** centang dikembalikan dan tampil pesan galat.

## Perlu dikonfirmasi tim
- Penyimpanan progres untuk pengguna login, sesi sementara untuk tamu, dan pembatalan centang tidak diatur SRS.
- Apakah checklist melekat pada satu perhitungan (asumsi saat ini) atau satu per pengguna.
- Daftar lembaga resmi tidak disediakan di BRS/SRS, sehingga mockup tidak mencantumkan rekening atau tautan.
