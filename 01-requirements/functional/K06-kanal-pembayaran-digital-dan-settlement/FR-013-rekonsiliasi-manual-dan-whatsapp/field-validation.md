# Field Validation — FR-013 (Rekonsiliasi Manual & Bukti WhatsApp)

| Nama Field | Tipe Data | Wajib | Aturan Validasi | Pesan Error |
| :--- | :--- | :--- | :--- | :--- |
| `bank_mutation_id` | UUID | Ya | Baris mutasi harus berstatus `UNMATCHED` | Baris mutasi sudah dicocokkan sebelumnya |
| `program_id` | UUID | Ya | Program tujuan donasi harus aktif | Program tujuan wajib dipilih |
| `proof_attachment` | File (JPG/PNG/PDF) | Ya (untuk transfer WA) | Ukuran maksimal 5 MB | Bukti transfer wajib dilampirkan |
| `notes` | String | Ya | Catatan keterangan pencocokan minimal 10 karakter | Keterangan pencocokan wajib diisi minimal 10 karakter |
