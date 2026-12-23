# Field Validation — FR-011 (Penandaan Transaksi Berselisih)

| Nama Field | Tipe Data | Wajib | Aturan Validasi | Pesan Error |
| :--- | :--- | :--- | :--- | :--- |
| `discrepancy_type` | Enum | Tidak | Hanya menerima `FEE_DIFF`, `PENDING_SETTLEMENT`, `DIRECT_TRANSFER`, atau `OTHER` | Kategori selisih tidak valid |
| `status` | Enum | Ya (Auto) | Bernilai `UNMATCHED` untuk setiap item yang belum terselesaikan | Status selisih tidak valid |
