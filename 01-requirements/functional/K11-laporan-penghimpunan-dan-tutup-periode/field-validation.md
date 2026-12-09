# Field Validation
## Laporan Penghimpunan dan Tutup Periode — FR-06 s.d. FR-10

**Status:** Rancangan validasi konseptual. Tipe data dan batas maksimum perlu disesuaikan dengan keputusan desain dan hasil wawancara PIC.

## 1. FR-06 — Peninjauan Pra-Tutup

| Field | Tipe konseptual | Wajib | Aturan validasi |
|---|---|---:|---|
| `period_month` | Integer | Ya | Nilai 1–12. |
| `period_year` | Integer | Ya | Tahun valid sesuai periode operasional. |
| `source_system` | String/enum | Ya | Mengidentifikasi subsistem sumber. |
| `source_status` | Enum | Ya | Misalnya `AVAILABLE`, `UNAVAILABLE`, `ERROR`; nilai final disepakati tim. |
| `retrieved_at` | DateTime | Ya jika data berhasil diambil | Menyimpan waktu pengambilan dari masing-masing sumber. |
| `channel_summary` | Collection | Sesuai data | Rekap per kanal; tidak boleh menggabungkan status settlement yang berbeda. |
| `fund_allocation_summary` | Collection | Sesuai data | Rekap per peruntukan sesuai data sumber. |
| `settlement_status` | Enum | Ya untuk item terkait | Membedakan sudah tercocokkan dan belum/masih proses. |
| `amount` | Decimal | Ya untuk nilai nominal | Tidak menerima teks; presisi dan batas nominal mengikuti standar keuangan yang ditetapkan. |

## 2. FR-07 — Pernyataan Setoran Booth

| Field | Tipe konseptual | Wajib | Aturan validasi |
|---|---|---:|---|
| `period_id` | Identifier | Ya | Harus merujuk periode yang sedang diproses. |
| `cash_collected_amount` | Decimal | Ya | Nominal non-negatif. |
| `cash_deposited_amount` | Decimal | Ya | Nominal non-negatif. |
| `difference_amount` | Decimal (hasil hitung) | Otomatis | Dihitung sistem: `cash_collected_amount - cash_deposited_amount`. |
| `difference_note` | Text | Kondisional | Wajib jika selisih tidak sama dengan nol; panjang maksimum perlu ditentukan. |
| `declaration_status` | Enum | Ya | Pilihan status pernyataan ditetapkan bersama PIC. |
| `declared_by` | Identifier pengguna | Otomatis | Diambil dari sesi pengguna, bukan diketik bebas. |
| `declared_at` | DateTime | Otomatis | Diisi waktu server saat penyimpanan. |

**Aturan tambahan:** Sistem menampilkan apakah selisih merupakan kekurangan atau kelebihan berdasarkan tanda nilai selisih. Jangan menetapkan toleransi selisih sebelum ada keputusan PIC.

## 3. FR-08 — Pengesahan/Penolakan

| Field | Tipe konseptual | Wajib | Aturan validasi |
|---|---|---:|---|
| `period_id` | Identifier | Ya | Harus merujuk periode yang akan diputuskan. |
| `decision` | Enum | Ya | `APPROVE` atau `REJECT` (kode internal dapat disesuaikan). |
| `decision_reason` | Text | Wajib saat ditolak | Tidak boleh kosong jika keputusan penolakan. |
| `decided_by` | Identifier pengguna | Otomatis | Pengguna harus memiliki hak keputusan. |
| `decided_at` | DateTime | Otomatis | Diisi waktu server. |
| `period_status` | Enum | Otomatis | Status diperbarui sesuai hasil keputusan. |

## 4. FR-09 — Snapshot

| Field | Tipe konseptual | Wajib | Aturan validasi |
|---|---|---:|---|
| `snapshot_id` | Identifier | Otomatis | Unik untuk setiap snapshot. |
| `period_id` | Identifier | Ya | Merujuk periode yang disahkan. |
| `snapshot_data` | JSON/object | Ya | Salinan nilai laporan pada saat pengesahan. |
| `source_timestamps` | Collection | Ya | Menyimpan waktu pengambilan data tiap subsistem. |
| `approved_by` | Identifier pengguna | Ya | Merujuk pengesah. |
| `approved_at` | DateTime | Ya | Waktu pengesahan. |
| `created_at` | DateTime | Otomatis | Waktu snapshot dibuat. |
| `snapshot_status` | Enum | Ya | Menandai snapshot berhasil dibuat/tersimpan. |

**Aturan perlindungan:** Snapshot yang telah tersimpan untuk periode disahkan tidak boleh diperbarui oleh proses pengambilan data biasa. Laporan periode tersebut dibaca dari snapshot.

## 5. FR-10 — Koreksi Pasca-Tutup

| Field | Tipe konseptual | Wajib | Aturan validasi |
|---|---|---:|---|
| `adjustment_id` | Identifier | Otomatis | Unik untuk setiap penyesuaian. |
| `current_period_id` | Identifier | Ya | Periode berjalan tempat penyesuaian dicatat. |
| `original_period_id` | Identifier | Ya | Harus merujuk periode asal yang telah ditutup. |
| `adjustment_type` | Enum | Ya | Jenis penambahan/pengurangan; nilai final disepakati tim. |
| `adjustment_amount` | Decimal | Ya | Nominal positif; arah penyesuaian ditentukan oleh `adjustment_type`. |
| `adjustment_reason` | Text | Ya | Alasan koreksi harus diisi. |
| `recorded_by` | Identifier pengguna | Otomatis | Diambil dari sesi pengguna. |
| `recorded_at` | DateTime | Otomatis | Diisi waktu server. |

## 6. Validasi umum

1. Validasi dilakukan di sisi server meskipun validasi sisi antarmuka juga diterapkan.
2. Field nominal harus menggunakan tipe numerik desimal, bukan teks bebas.
3. Field identitas pengguna dan waktu pencatatan diisi sistem bila memungkinkan.
4. Pesan kesalahan harus menjelaskan field yang perlu diperbaiki.
5. Data snapshot periode asal tidak boleh ditimpa oleh penyesuaian periode berjalan.
6. Ketentuan panjang teks, presisi nominal, mata uang, zona waktu, dan batas maksimum harus ditetapkan dalam keputusan desain.

## 7. Pertanyaan yang harus diputuskan

- Apakah jumlah setoran boleh lebih besar dari jumlah dihimpun dan bagaimana perlakuannya?
- Apakah bukti setoran berupa file wajib?
- Apakah selisih nol tetap memerlukan catatan?
- Apakah settlement yang belum selesai menjadi warning atau memblokir pengesahan?
- Apakah koreksi memerlukan persetujuan sebelum masuk laporan periode berjalan?
