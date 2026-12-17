# NFR-010: Ketahanan Integrasi dan Penanganan Kegagalan Layanan Eksternal

| Atribut | Keterangan |
|---|---|
| ID Kebutuhan | `NFR-010` |
| Kelompok | `NFR-PD-K1-005 (Keandalan)` |
| Kategori | Reliability — integrasi/kegagalan |
| Prioritas | `TBD` |
| Status | `DRAF` |
| Business Requirement | `TBD` |
| FR Terkait | `FR-001–005, FR-018–019` |
| Standar Acuan | `ISO/IEC 25010` |
| Metode Verifikasi | T (Test), I (Inspection) |

## Deskripsi Kebutuhan
Kegagalan layanan eksternal tidak boleh membuat K1 menyatakan transaksi atau kuitansi berhasil secara palsu. Kegagalan pengiriman WhatsApp dicatat, sementara catatan donasi dan kuitansi yang telah terbentuk tetap tersimpan. Mekanisme *retry* tidak boleh menimbulkan duplikasi.

## Ukuran / Kriteria Terukur
- Pada kondisi layanan eksternal gagal/*timeout*/*error*, K1 tidak menandai transaksi atau pengiriman kuitansi terkait sebagai berhasil secara palsu.
- Kegagalan layanan WhatsApp tercatat pada sistem/log, dan data donasi beserta kuitansi yang telah terbentuk tetap tersimpan utuh.
- Eksekusi *retry* menghasilkan 0 duplikasi catatan donasi maupun kuitansi.
- Nilai *timeout*, *backoff*, batas *retry*, dan mekanisme rekonsiliasi ditetapkan pada kontrak integrasi (`D-NFR-09`, `D-NFR-10`: `TBD`).

## Konsekuensi Teknis
- Alur penyimpanan donasi/kuitansi perlu dipisahkan statusnya dari status pengiriman notifikasi WhatsApp agar kegagalan kanal pengiriman tidak menggugurkan catatan donasi/kuitansi yang sah.
- Pemanggilan layanan eksternal wajib dilengkapi batas *timeout*, strategi *backoff* dan batas *retry*, pencatatan kegagalan, serta mekanisme *idempotency*/rekonsiliasi agar pengulangan atau *callback* duplikat/terlambat tidak menimbulkan duplikasi (`D-NFR-09`, `D-NFR-10`).
- Pengujian integrasi harus membedakan kegagalan internal K1 dengan kegagalan layanan pihak ketiga.

## Metode Verifikasi
- **Test (`T`):** Simulasi skenario *timeout*, HTTP *error*, *callback* terlambat/duplikat, layanan eksternal mati, dan eksekusi *retry* untuk memverifikasi ketepatan status, retensi catatan donasi/kuitansi, pencatatan kegagalan WhatsApp, serta nihil duplikasi.
- **Inspection (`I`):** Pemeriksaan penetapan parameter *timeout*, *backoff*, batas *retry*, dan prosedur rekonsiliasi pada kontrak integrasi (`D-NFR-09`, `D-NFR-10`).
