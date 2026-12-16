## 3. FR-009 — Penerimaan Webhook

Simpan ke: `bmtz-project-management\01-requirements\functional\FR-K5-009-PENERIMAAN-WEBHOOK\fr.md`[cite: 4]

```markdown
# FUNCTIONAL REQUIREMENT (FR)
## FR-009 — PENERIMAAN WEBHOOK
**Sistem Donasi Berulang dan Kanal Pembayaran Digital**

- **Organisasi:** Baitulmal Tazkia
- **Versi:** 0.1 — Draft Awal
- **Status:** Untuk ditinjau dan divalidasi
- **Tanggal acuan:** 21 Oktober 2026

---

### A. Identitas Kebutuhan

| Atribut | Keterangan |
| :--- | :--- |
| **ID Kebutuhan** | FR-009 |
| **Nama Kebutuhan** | Penerimaan Webhook |
| **Aktor Utama** | Payment gateway / sistem pembayaran |
| **Tujuan** | Menerima pemberitahuan status transaksi secara aman, memverifikasi keasliannya, dan mencegah pemrosesan event duplikat berulang kali. |
| **Prioritas** | Belum ditentukan |
| **Status** | Draft awal; belum menjadi persyaratan final klien |

---

### B. Deskripsi Functional Requirement

Sistem menerima event/callback webhook dari payment gateway, memverifikasi keaslian sumber/signature sebelum memperbarui status transaksi, serta memastikan event duplikat tidak mengubah transaksi secara berulang kali.

#### 1. Format Outline
- Penerimaan callback/webhook status transaksi dari payment gateway.
- Verifikasi keaslian sumber/signature atau kredensial webhook.
- Deduplikasi event agar event yang sama tidak memicu perubahan status berulang.
- **Batasan:** FR-009 berfokus pada penerimaan, verifikasi keaslian, dan deduplikasi webhook. Kontrak API resmi dan detail payload mengikuti dokumentasi vendor gateway.

#### 2. Proses Bisnis
**Aktor:** Payment gateway dan sistem.

1. Payment gateway mengirimkan event webhook status transaksi ke endpoint sistem.
2. Sistem memverifikasi keaslian sumber/signature webhook.
3. Jika tidak valid, sistem menolak event dan mencatat kejadian pada log/audit.
4. Jika valid, sistem memeriksa apakah event tersebut sudah pernah diproses (deduplikasi).
5. Jika belum diproses, sistem memperbarui status transaksi satu kali secara logis dan mencatat jejak proses.

> **Alur alternatif yang perlu diputuskan:** Penanganan event duplikat, webhook terlambat, serta status transaksi yang masih belum pasti (`pending`/`unknown`) yang memerlukan pemeriksaan/rekonsiliasi status.

#### 3. Field, Tipe Data, dan Validasi
*Tabel berikut merupakan usulan awal berdasarkan kebutuhan keamanan & integritas draft SRS; format payload resmi mengikuti dokumentasi gateway.*

| Field Usulan | Tipe Data | Validasi Usulan | Status |
| :--- | :--- | :--- | :--- |
| **Signature / Header Auth** | `String` | Wajib valid sesuai mekanisme autentikasi/signature vendor | Perlu konfirmasi |
| **ID Event / Korelasi** | `String` | Wajib ada; dipakai untuk mencegah pemrosesan ulang event duplikat | Perlu konfirmasi |
| **ID Transaksi Gateway** | `String` | Wajib ada dan mengacu ke transaksi yang tercatat di sistem | Perlu konfirmasi |
| **Status Transaksi** | `ENUM` / String | Dipetakan ke status resmi gateway/sistem secara konsisten | Perlu konfirmasi |
| **Waktu Kejadian** | `DATETIME` / Timestamp | Dicatat untuk keperluan audit dan penanganan urutan/keterlambatan event | Perlu konfirmasi |

#### 4. UI Mockup
*FR-009 merupakan antarmuka mesin-ke-mesin (endpoint webhook) tanpa halaman UI pengguna langsung; berikut ilustrasi ringkas alur verifikasi & respons:*

```text
+-------------------------------------------------------+
| [ PAYMENT GATEWAY ] --(POST Webhook + Signature)-->   |
|                        [ ENDPOINT WEBHOOK SISTEM ]    |
|                        1. Validasi Signature          |
|                        2. Cek Duplikasi Event         |
|                        3. Update Status (Sekali)      |
|                        4. Respons (Target P95 <= 2s)  |
+-------------------------------------------------------+