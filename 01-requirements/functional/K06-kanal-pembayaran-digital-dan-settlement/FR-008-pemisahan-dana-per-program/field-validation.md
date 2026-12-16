# Field Validation — FR-008 (Pemisahan Alokasi Dana)

| Nama Field | Tipe Data | Wajib | Aturan Validasi | Pesan Error |
| :--- | :--- | :--- | :--- | :--- |
| `fund_category` | Enum | Ya | Hanya menerima `ZAKAT`, `INFAK_SEDEKAH`, `WAKAF`, atau `KEMANUSIAAN` | Kategori dana syariah tidak valid |
| `program_account_code` | String | Ya | Harus cocok dengan kode akun COA BMTZ yang aktif | Kode akun program tidak ditemukan |
| `allocated_amount` | Numeric | Ya | Total alokasi seluruh pos harus sama persis dengan `gross_amount` | Total alokasi dana tidak seimbang |
