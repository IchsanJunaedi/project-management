# FR-013: Rekonsiliasi Manual dan WhatsApp

**User Story**
Sebagai staf keuangan/penghimpunan, saya ingin mencocokkan bukti transfer atau mutasi rekening secara manual dan mengirim konfirmasi status donasi via WhatsApp secara terverifikasi, agar rekonsiliasi akurat dan donatur mendapat kabar yang valid.

**Rujukan Konteks**
- Kelompok 6 — Kanal Pembayaran Digital dan Settlement (Baitulmal Tazkia)
- Catatan: gunakan data sintetis untuk dokumentasi dan pengujian.

**Acceptance Criteria (Given-When-Then)**
- **Given** bukti transfer sintetis valid dan transaksi belum direkonsiliasi, **When** staf menandai `MATCHED`, **Then** status diperbarui, audit log tercatat, dan notifikasi WhatsApp terkirim tepat satu kali.
- **Given** transaksi sudah berstatus `MATCHED` atau terdeteksi duplikat, **When** staf memproses ulang, **Then** sistem memblokir pencatatan ganda dan menandai `DUPLICATE`.
- **Given** nominal bukti transfer tidak sesuai dengan tagihan, **When** staf menyimpan hasil cek, **Then** status ditandai `MISMATCH` dan wajib menyertakan catatan selisih.
