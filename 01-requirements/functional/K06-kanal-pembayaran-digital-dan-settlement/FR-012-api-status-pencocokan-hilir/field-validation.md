# Field Validation — FR-012 (API Status Pencocokan Hilir)

| Nama Field | Tipe Data | Wajib | Aturan Validasi | Pesan Error |
| :--- | :--- | :--- | :--- | :--- |
| `authorization` | String (Header) | Ya | Token autentikasi layanan antar-modul yang valid | HTTP 401: Akses API tidak sah |
| `start_date` | Date (`YYYY-MM-DD`) | Ya | Format ISO-8601 dan tidak melebihi `end_date` | HTTP 400: Parameter rentang tanggal tidak valid |
| `end_date` | Date (`YYYY-MM-DD`) | Ya | Format ISO-8601, maksimal rentang 31 hari per permintaan | HTTP 400: Rentang tanggal maksimal 31 hari |
