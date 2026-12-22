# FR-015: Pencatatan Jejak Audit Rekonsiliasi

**User Story**
Sebagai auditor atau staf keuangan, saya ingin setiap perubahan status rekonsiliasi, sinkronisasi, dan impor file settlement tercatat di audit log yang tidak bisa diubah sembarangan, agar penelusuran selisih dan kepatuhan selalu siap.

**Acceptance Criteria (Given-When-Then)**
- **Given** status transaksi atau file settlement berubah, **When** proses selesai, **Then** tersimpan `audit_id`, `actor_id`, timestamp ISO-8601, nilai lama/baru, dan `file_hash` (jika ada).
- **Given** file settlement dengan `file_hash` dan periode yang sama diunggah ulang, **When** sistem memvalidasi, **Then** ditandai `DUPLICATE_FILE` dan dicatat di audit log tanpa menambah transaksi ganda.