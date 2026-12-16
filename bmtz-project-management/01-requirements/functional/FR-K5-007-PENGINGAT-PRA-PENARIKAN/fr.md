# FUNCTIONAL REQUIREMENT (FR)
## FR-007 — PENGINGAT PRA-PENARIKAN (H-1)
**Sistem Donasi Berulang dan Kanal Pembayaran Digital**

- **Organisasi:** Baitulmal Tazkia
- **Versi:** 0.1 — Draft Awal
- **Status:** Untuk ditinjau dan divalidasi
- **Tanggal acuan:** 21 Oktober 2026

---

### A. Identitas Kebutuhan

| Atribut | Keterangan |
| :--- | :--- |
| **ID Kebutuhan** | FR-007 |
| **Nama Kebutuhan** | Pengingat Pra-Penarikan (H-1) |
| **Aktor Utama** | Scheduler / sistem notifikasi / donatur |
| **Tujuan** | Mengingatkan donatur H-1 sebelum jadwal penarikan donasi berulang dilakukan. |
| **Prioritas** | Belum ditentukan |
| **Status** | Draft awal; belum menjadi persyaratan final klien |

---

### B. Deskripsi Functional Requirement

Sistem menjadwalkan notifikasi pengingat H-1 sebelum tanggal penarikan donasi berulang sesuai kanal yang disetujui. Pengingat dijadwalkan untuk tagihan yang memenuhi syarat agar tidak terjadi penjadwalan ganda pada periode yang sama.

#### 1. Format Outline
- Penjadwalan otomatis pengingat H-1 sebelum tanggal penarikan donasi berulang.
- Penyesuaian kanal pengiriman sesuai konfigurasi/kanal yang disetujui.
- Pencegahan duplikasi jadwal pengingat untuk kesediaan dan periode yang sama.
- **Batasan:** FR-007 berfokus pada penjadwalan dan pengiriman pengingat pra-penarikan. Eksekusi penagihan dan notifikasi pasca-penarikan diatur pada FR terpisah.

#### 2. Proses Bisnis
**Aktor:** Scheduler / notifikasi sistem dan donatur.

1. Sistem mendeteksi kesediaan donasi berulang yang memenuhi syarat dan mendekati jadwal penarikan (H-1).
2. Sistem memeriksa aturan kalender, zona waktu, dan status kesediaan/tagihan.
3. Sistem memastikan belum ada notifikasi pengingat yang terjadwal untuk periode tersebut.
4. Sistem menjadwalkan satu notifikasi pengingat H-1 sesuai kanal yang dikonfigurasi.
5. Sistem mencatat status penjadwalan/pengiriman notifikasi.

> **Alur alternatif yang perlu diputuskan:** Kegagalan pengiriman dari penyedia notifikasi (dicatat sesuai kebijakan retry; tidak boleh mengubah status pembayaran) serta penanganan tanggal akhir bulan / zona waktu.

#### 3. Field, Tipe Data, dan Validasi
*Tabel berikut merupakan usulan awal berdasarkan entitas konseptual dan aturan bisnis draft SRS; detail skema dan kanal memerlukan konfirmasi.*

| Field Usulan | Tipe Data | Validasi Usulan | Status |
| :--- | :--- | :--- | :--- |
| **ID Notifikasi** | `UUID` / String | Wajib ada dan unik | Perlu konfirmasi |
| **ID Kesediaan / Tagihan** | `UUID` / String | Wajib mengacu ke data kesediaan/tagihan yang valid | Perlu konfirmasi |
| **Periode Tagihan** | `VARCHAR` / String | Mengikuti aturan kalender dan zona waktu yang disepakati | Perlu konfirmasi |
| **Jadwal Kirim (H-1)** | `DATETIME` / Timestamp | Sesuai aturan H-1 sebelum jadwal penarikan | Perlu konfirmasi |
| **Kanal Notifikasi** | `ENUM` / String | Harus termasuk kanal yang disetujui/dikonfigurasi | Perlu konfirmasi |
| **Status Pengiriman** | `ENUM` / String | Tercatat (terjadwal/terkirim/gagal) tanpa data sensitif berlebih | Perlu konfirmasi |

#### 4. UI Mockup
*FR-007 terutama berjalan otomatis di latar belakang melalui scheduler; tampilan berikut merupakan ilustrasi pesan pengingat ke donatur (bukan desain final):*

```text
+-------------------------------------------------------+
| [ PENGINGAT DONASI BERULANG — BAITULMAL TAZKIA ]      |
|                                                       |
| Assalamu'alaikum [Nama Donatur],                      |
| Donasi berulang Anda untuk program [Program]          |
| dijadwalkan pada [Tanggal Penagihan].                 |
|                                                       |
| Kelola kesediaan Anda: [ Link Dashboard Donatur ]      |
+-------------------------------------------------------+