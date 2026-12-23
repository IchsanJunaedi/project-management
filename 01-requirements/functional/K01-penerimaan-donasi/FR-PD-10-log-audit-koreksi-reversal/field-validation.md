# Field Validation — FR-PD-10: Log Audit & Koreksi Reversal

## Informasi Fitur & Endpoint
- **ID Kebutuhan:** FR-PD-10
- **Nama Fitur:** Log Audit & Koreksi Reversal
- **Lokasi Validasi:** Server-side (Audit & Reversal Validation Controller)
- **Referensi Kebijakan:** Standar Audit Keuangan & Kepatuhan Syariah Baitulmal Tazkia

---

## 1. Validasi Input Pengajuan Reversal

| Nama Field | Wajib | Tipe Data | Aturan Validasi | HTTP / Error Code | Pesan Kesalahan |
| :--- | :---: | :--- | :--- | :---: | :--- |
| `original_reference_id` | Ya | String (UUID v7) | Harus berupa UUID v7 valid; transaksi harus ditemukan, berstatus `CONFIRMED`, dan nilai `is_reversed` saat ini harus `false`. | `400` (format tidak valid) / `404` (transaksi tidak ditemukan) / `409` (status bukan CONFIRMED atau sudah direversal) | `Reference ID harus berupa UUID v7 yang valid; transaksi asal harus ditemukan, berstatus CONFIRMED, dan belum pernah direversal.` |
| `reversal_reason` | Ya | String | Minimal 15 karakter, maksimal 255 karakter. Berisi deskripsi alasan koreksi (misal: salah nominal, duplikasi transfer). | `400` | `Alasan koreksi reversal wajib diisi, minimal 15 karakter.` |
| `ba_document_number` | Ya | String | Format berita acara yang sah (contoh: `BA-REV-YYYYMM-NNN`), maksimal 50 karakter. | `400` | `Nomor Dokumen Berita Acara (BA) wajib diisi dengan format yang sah.` |
| `authorized_by` | Ya | String | Nama/ID Auditor Keuangan berwenang (otomatis dari sesi otentikasi staf yang sah). | `403` | `Otorisasi tidak sah. Tindakan reversal hanya dapat dilakukan oleh auditor keuangan berwenang.` |
| `attachment_file` | Tidak | File (PDF/Image) | Maksimal 5 MB, tipe dokumen yang diizinkan: `.pdf`, `.jpg`, `.png`. | `400` | `Format berkas lampiran tidak didukung (harus PDF/JPG/PNG max 5MB).` |

---

## 2. Aturan Bisnis & Integritas Audit Trail

1. **Immutabilitas Catatan (Tidak Dapat Diubah/Dihapus):** Entri yang sudah ditulis ke dalam Log Audit Reversal bersifat permanen (*read-only*). Sistem tidak boleh menyediakan fungsi `UPDATE` atau `DELETE` pada tabel log audit.
2. **Keterkaitan Relasional (Dual-Link):**
   - Transaksi asal diperbarui: `is_reversed = true` & `reversal_reference_id = [New Reversal UUID v7]`.
   - Transaksi baru diterbitkan: `reference_id = [New Reversal UUID v7]` dengan nominal negatif (`-amount`) dan jenis `REVERSAL`.
3. **Pemberitahuan Subsistem Hilir:** Status pembalikan tersedia untuk K2, K4, dan K11 melalui endpoint `GET /api/v1/donations` (`is_reversed: true`) agar laporan keuangan hilir dapat disinkronkan.
4. **Pemantauan Log Audit:** Auditor atau manajemen dapat mencari dan memfilter log berdasarkan Reference ID, pengguna, dokumen, atau tanggal, kemudian mengekspor log ke CSV/PDF. Seluruh tampilan dan ekspor bersifat baca-saja; tidak tersedia fungsi edit atau hapus.

---

## 3. Contoh Format Respons Konflik Transaksi (`HTTP 409`)

```json
{
  "timestamp": "2026-12-16T11:15:00+07:00",
  "status": 409,
  "error": "Conflict",
  "code": "TRANSACTION_ALREADY_REVERSED",
  "message": "Pengajuan reversal ditolak.",
  "details": [
    {
      "field": "original_reference_id",
      "rejected_value": "01945a2c-8b10-7d3e-9a11-4c2b8e1f0001",
      "reason": "Transaksi asal sudah pernah direversal sebelumnya pada 2026-12-16 11:14:02 oleh Siti Rahmawati."
    }
  ]
}