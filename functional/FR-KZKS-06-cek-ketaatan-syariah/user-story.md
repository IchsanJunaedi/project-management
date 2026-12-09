# FR-KZKS-06 – Cek Ketaatan Syariah

| Item | Keterangan |
|---|---|
| Modul / Prioritas | M2 / Must (SRS: High) |
| Referensi | SRS FR-006, 2.3; BRS BR-02, BR-03; NFR-001, NFR-002, NFR-005 |
| Artefak terkait | `bpmn.xml`, `field-validation.md`, `ui mockup/mockup.png` |

## User story
**As a** muzaki,
**I want** memeriksa nisab, haul, jenis harta, dan tarif pada perhitungan zakat saya,
**So that** saya tahu apakah perhitungannya Sesuai atau Perlu Ditinjau beserta alasannya.

## Aturan pemeriksaan
> **Wajib divalidasi ahli syariah sebelum rilis** (SRS 2.3): nisab setara 85 gram emas, tarif 2,5%, haul 1 tahun hijriah.

| Pemeriksaan | Lolos jika | Alasan jika tidak lolos |
|---|---|---|
| Jenis harta | Termasuk penghasilan, tabungan/uang, emas, perak, perdagangan, atau investasi | Jenis harta di luar lingkup aplikasi |
| Nisab | Nilai ≥ nisab dan zakat dihitung, atau nilai < nisab dan zakat Rp0 | Status kewajiban tidak cocok dengan nisab |
| Haul (maal) | Sudah haul dan zakat dihitung, atau belum haul dan zakat Rp0 | Zakat dihitung padahal belum haul, atau sebaliknya |
| Haul (penghasilan) | Tidak diperiksa (SRS FR-001 hanya mensyaratkan nisab) | – |
| Tarif dan nominal | Jika wajib: tarif sama dengan parameter berlaku dan nominal = nilai × tarif | Tarif atau nominal berbeda |

Status **Sesuai** jika semua pemeriksaan yang berlaku lolos. Selain itu **Perlu Ditinjau**.

## Acceptance criteria
1. **AC-01** Sistem memeriksa jenis harta, nisab, haul, dan tarif.
2. **AC-02** Sistem menampilkan status Sesuai atau Perlu Ditinjau.
3. **AC-03** Setiap pemeriksaan menampilkan hasil dan alasan.
4. **AC-04** Parameter dibaca dari data parameter yang berlaku (FR-KZKS-03), bukan ditulis di kode.
5. **AC-05** Parameter yang belum diverifikasi diberi penanda "menunggu validasi ahli syariah".
6. **AC-06** Hasil tampil maksimal 2 detik; dapat dipakai tanpa login.

## Alur utama
1. Muzaki memilih Cek Ketaatan (dari hasil hitung atau riwayat).
2. Muzaki mengisi atau mengonfirmasi data.
3. Sistem memvalidasi input dan mengambil parameter.
4. Sistem memeriksa jenis harta, nisab, haul, lalu tarif.
5. Sistem menampilkan status dan alasan.

## Alur alternatif
- **A1 Input tidak valid:** pesan kesalahan tampil, pengguna memperbaiki.
- **A2 Parameter tidak tersedia:** pemeriksaan dibatalkan, tidak ada status yang ditampilkan.
- **A3 Ada pemeriksaan gagal:** status Perlu Ditinjau beserta alasannya.

## Perlu dikonfirmasi tim dan ahli syariah
- Makna "Sesuai" di sini adalah perhitungan konsisten dengan aturan, termasuk kasus belum wajib dengan zakat Rp0.
- Dasar nisab zakat penghasilan (bulanan atau tahunan, bruto atau setelah pengeluaran pokok). SRS FR-001 menyebut input pengeluaran pokok tanpa menetapkan periode.
- Nisab perak tidak ditetapkan di SRS. Sampai ditetapkan, pemeriksaan perak tidak boleh memakai angka asumsi.
- Ketentuan nisab dan haul per jenis investasi dan perdagangan.
- Penjelasan dasar hukum diambil dari FR-KZKS-04; fitur ini tidak menulis dalil sendiri.
