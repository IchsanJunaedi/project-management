# User Story — FR-K4-007 Pengguna, Audit, dan Operasi

| Atribut | Detail |
|---|---|
| ID FR | FR-07 (folder: `FR-K4-007`) |
| Modul | Modul Pengguna, Audit, dan Operasi (MOD-07) |
| Subsistem | Kepatuhan Syariah dan Pemisahan Dana — Kelompok 4 |
| Sumber | `BMTZ-K4-FR-001` v0.2 (Bagian 3 dan Bagian 4 — FR-07); pemetaan ID SRS sumber FR-060–FR-063 |
| Prioritas | Must |
| Status | Draf, belum baseline. Detail kebijakan akses/retensi **perlu konfirmasi** BMTZ |

**Keterangan penanda**

- **[SUMBER]** — langsung berasal dari Requirement Document.
- **[USULAN]** — rincian yang disusun untuk memperjelas perilaku; perlu ditinjau.
- **[PERLU KONFIRMASI]** — butuh keputusan tertulis BMTZ sebelum implementasi final.

## Ringkasan User Story

| ID | Judul | Peran | Prioritas | Uji | Sumber |
|---|---|---|---|---|---|
| US-SEC-001 | Login staf | Staf internal | Must | AT-22, AT-23 | [SUMBER] |
| US-SEC-002 | Membatasi akses berdasarkan peran | Administrator | Must | AT-24 | [SUMBER] |
| US-AUD-001 | Menelusuri aktivitas | Auditor | Must | AT-25 | [SUMBER] |
| US-OPS-001 | Memantau status layanan dan integrasi | Administrator / petugas operasi | Must | AT-26 | [USULAN] diturunkan dari FR-063, OPS-01, NFR-005 |

---

## US-SEC-001 — Login staf

> **Sebagai** staf internal,
> **saya ingin** masuk menggunakan akun Google yang sah,
> **agar** dapat mengakses fungsi sesuai peran saya.

**Acceptance Criteria**

| ID | Diberikan | Ketika | Maka | Sumber |
|---|---|---|---|---|
| AC-SEC-001-1 | Staf memiliki akun Google yang terdaftar dan berstatus aktif di tabel peran lokal | Staf memilih "Masuk dengan Google" dan berhasil autentikasi di Google | Sistem memverifikasi sesi login, membuat sesi, lalu menampilkan Beranda dengan menu sesuai perannya | [SUMBER] |
| AC-SEC-001-2 | Akun Google valid tetapi **tidak terdaftar** di tabel pengguna lokal | Staf mencoba masuk | Akses ditolak dengan pesan *"Silakan login menggunakan akun yang terdaftar."* dan tidak ada sesi yang dibuat | [SUMBER] |
| AC-SEC-001-3 | Akun terdaftar tetapi berstatus **nonaktif** | Staf mencoba masuk | Akses ditolak; sistem menampilkan pesan bahwa akun nonaktif dan menyarankan menghubungi administrator | [SUMBER] |
| AC-SEC-001-4 | Autentikasi di Google dibatalkan, gagal, atau token identitas tidak valid | Google mengembalikan hasil ke sistem | Sistem tidak membuat sesi dan menampilkan pesan gagal login | [USULAN] |
| AC-SEC-001-5 | Staf sedang login dan tidak ada aktivitas melewati batas waktu tidak aktif | Staf melakukan aksi berikutnya | Sesi dinyatakan berakhir dan staf diarahkan ke halaman login dengan pesan sesi berakhir | [USULAN] batas waktu **[PERLU KONFIRMASI]** |
| AC-SEC-001-6 | Setiap percobaan login (berhasil, gagal, ditolak) | Hasil akhir percobaan diketahui | Sistem mencatat audit trail: pelaku (email), waktu, jenis tindakan, hasil | [USULAN] selaras AUD-01 |
| AC-SEC-001-7 | Staf sedang login | Staf memilih "Keluar" | Sesi diakhiri dan peristiwa logout dicatat | [USULAN] |

**Aturan terkait:** SEC-01, AUD-01. **Skenario uji:** AT-22 (happy path), AT-23 (negative).

---

## US-SEC-002 — Membatasi akses berdasarkan peran

> **Sebagai** administrator,
> **saya ingin** mengelola pemetaan peran,
> **agar** setiap pengguna hanya dapat melakukan tindakan yang diizinkan.

**Acceptance Criteria**

| ID | Diberikan | Ketika | Maka | Sumber |
|---|---|---|---|---|
| AC-SEC-002-1 | Pengguna sudah login dengan suatu peran | Pengguna melakukan tindakan melihat, membuat, menyetujui, mengubah referensi, atau mengelola keputusan | Sistem memeriksa izin peran pada matriks kewenangan sebelum tindakan dijalankan | [SUMBER] |
| AC-SEC-002-2 | Pengguna tidak memiliki izin untuk suatu tindakan | Pengguna mencoba tindakan itu (termasuk lewat URL/API langsung) | Tindakan ditolak dengan pesan *"Anda tidak memiliki hak akses untuk tindakan ini."* dan percobaan **dicatat** di audit trail | [SUMBER] |
| AC-SEC-002-3 | Pengguna berperan Administrator subsistem atau tanpa peran penyetuju | Pengguna mencoba menyetujui/menolak transaksi keuangan | Ditolak dengan pesan *"Persetujuan hanya dapat dilakukan oleh pejabat berwenang."* | [SUMBER] SEC-03, AT-24 |
| AC-SEC-002-4 | Administrator membuka Manajemen Pengguna | Administrator menambah pengguna dengan email Google, nama, peran, dan status | Pengguna tersimpan di tabel pengguna lokal dan dapat login bila berstatus aktif | [USULAN] |
| AC-SEC-002-5 | Administrator mengubah peran atau status pengguna | Perubahan disimpan | Perubahan berlaku pada permintaan berikutnya pengguna terkait; alasan dan nilai sebelum/sesudah dicatat di audit trail | [USULAN] selaras AUD-01 |
| AC-SEC-002-6 | Administrator mencoba menonaktifkan atau menurunkan peran akunnya sendiri, atau akun Administrator aktif terakhir | Administrator menyimpan | Sistem menolak agar tidak terjadi kehilangan akses administrasi | [USULAN] |
| AC-SEC-002-7 | Pengguna login dengan peran tertentu | Pengguna melihat menu aplikasi | Hanya menu/fungsi yang diizinkan perannya yang ditampilkan; menu lain disembunyikan | [USULAN] |

**Aturan terkait:** SEC-02, SEC-03, AUD-01. **Skenario uji:** AT-24 (negative).

---

## US-AUD-001 — Menelusuri aktivitas

> **Sebagai** auditor,
> **saya ingin** meninjau aktivitas penting,
> **agar** perubahan saldo dan keputusan dapat dipertanggungjawabkan.

**Acceptance Criteria**

| ID | Diberikan | Ketika | Maka | Sumber |
|---|---|---|---|---|
| AC-AUD-001-1 | Terjadi aktivitas penting (perubahan saldo, hak amil, transaksi, keputusan DPS, konfigurasi peran) | Aktivitas selesai atau ditolak | Sistem mencatat **pelaku, waktu, jenis tindakan, objek, dan hasil** secara otomatis | [SUMBER] |
| AC-AUD-001-2 | Catatan audit sudah tersimpan | Pengguna biasa (termasuk Administrator) mencoba mengubah atau menghapusnya | Tidak ada fungsi untuk mengubah/menghapus; catatan hanya dapat dibaca | [SUMBER] |
| AC-AUD-001-3 | Auditor membuka halaman Audit Trail | Auditor memfilter berdasarkan rentang waktu, pelaku, modul/objek, jenis tindakan, dan hasil | Sistem menampilkan catatan yang sesuai, terurut dari yang terbaru | [USULAN] |
| AC-AUD-001-4 | Suatu perubahan saldo baru saja disimpan | Auditor meninjau audit trail | Entri perubahan saldo muncul beserta referensi transaksi dan identitas pelaku | [SUMBER] AT-25 |
| AC-AUD-001-5 | Pengguna dengan peran selain auditor membuka Audit Trail | Halaman dimuat | Cakupan data dibatasi sesuai matriks akses (Staf: terbatas; Penyetuju/DPS: sesuai kewenangan; Administrator: operasional; Auditor: penuh) | [SUMBER] matriks 2.5 — rincian cakupan **[PERLU KONFIRMASI]** |
| AC-AUD-001-6 | Auditor memilih satu entri | Detail dibuka | Sistem menampilkan ID log, waktu, pelaku & peran, tindakan, objek, hasil, serta nilai sebelum/sesudah bila relevan | [USULAN] |

**Aturan terkait:** AUD-01, AMIL-03, DPS-03, BAL-02. **Skenario uji:** AT-25 (happy path).

---

## US-OPS-001 — Memantau status layanan dan integrasi

> **Sebagai** administrator atau petugas operasi,
> **saya ingin** melihat status layanan dan kegagalan integrasi,
> **agar** gangguan dapat dideteksi dan ditindaklanjuti.

*Catatan: Requirement Document tidak memuat user story eksplisit untuk pemantauan operasional; story ini diturunkan dari ringkasan FR-07, aturan OPS-01, NFR-005, dan skenario AT-26. Status: **[USULAN]**.*

**Acceptance Criteria**

| ID | Diberikan | Ketika | Maka | Sumber |
|---|---|---|---|---|
| AC-OPS-001-1 | Pengguna berwenang membuka Dashboard Operasi | Halaman dimuat | Sistem menampilkan status kesehatan layanan (aplikasi, basis data, layanan login Google) dan status penyerahan data ke Balaka, Kelompok 11, Kelompok 12 | [USULAN] OPS-01, NFR-005 |
| AC-OPS-001-2 | Terjadi kegagalan layanan atau integrasi | Kegagalan terdeteksi | Gangguan dicatat di log dengan waktu, sumber, tingkat, dan pesan; pesan *"Gangguan dicatat dan dapat ditinjau petugas operasi."* | [SUMBER] OPS-01 |
| AC-OPS-001-3 | Ada gangguan berstatus terbuka | Petugas operasi meninjau | Petugas dapat menandai gangguan sebagai ditinjau/selesai dan penandaan tercatat di audit trail | [USULAN] |
| AC-OPS-001-4 | Pengguna tanpa hak melihat operasi | Pengguna membuka Dashboard Operasi | Ditolak sesuai SEC-02 dan dicatat | [USULAN] |

**Aturan terkait:** OPS-01, SEC-02. **Skenario uji:** AT-26 (happy path).

---

## Traceability

| User story | FR sumber SRS | Aturan | NFR | Skenario uji | Layar mockup |
|---|---|---|---|---|---|
| US-SEC-001 | FR-060 | SEC-01, AUD-01 | NFR-001 | AT-22, AT-23 | `01-login.html`, `02-beranda.html` |
| US-SEC-002 | FR-061 | SEC-02, SEC-03, AUD-01 | NFR-001 | AT-24 | `03-manajemen-pengguna.html`, `04-matriks-hak-akses.html`, `07-akses-ditolak.html` |
| US-AUD-001 | FR-062 | AUD-01 | NFR-002, NFR-007 | AT-25 | `05-audit-trail.html` |
| US-OPS-001 | FR-063 | OPS-01 | NFR-005 | AT-26 | `06-dashboard-operasi.html` |

> Pemetaan FR-060 s.d. FR-063 ke empat fungsi di atas mengikuti urutan fungsi pada ringkasan FR-07 dan **perlu dicocokkan** dengan SRS Kelompok 4 v0.1 karena dokumen sumber hanya menyebut rentang ID.
