# NFR-STSK-K08-001-02: Perlindungan Nomor Rekening, Enkripsi & Kepatuhan UU PDP

| Atribut | Keterangan |
|---|---|
| **ID NFR** | `NFR-STSK-K08-001-02` |
| **ID SRS Acuan** | `IF-03`, Bab 1.6, Bab 3.5, Bab 3.7 (`SKPL-BMTZ-K08-2026-v1.1`) |
| **Kategori** | Keamanan, Privasi & Kepatuhan (`NFR-STSK-K08-001`) |
| **Prioritas** | Tinggi (Must) |
| **Status** | Draft v1.1 (Selaras `SKPL-BMTZ-K08-2026-v1.1` & `FR-05`/`FR-06`) |
| **Sumber FR** | `FR-01`, `FR-05` (`US-05.3`, `field-validation.md` Bagian A & D), `FR-06`, `FR-08` |
| **Standar Acuan** | UU No. 27 Tahun 2022 (UU PDP), OWASP Top 10 (A02 Cryptographic Failures), Ketentuan ZIS BMTZ |
| **Metode Verifikasi** | **T** (Test/Uji), **I** (Inspeksi) |

---

## 1. Kebutuhan Tercatat di SRS & FR

- **Kewajiban Data Sintetis Selama Pengembangan & Pengujian (Bab 1.6 & 3.5):** Sebelum perjanjian pemrosesan data antara Baitulmal Tazkia dan STMIK Tazkia serta perjanjian kerahasiaan (NDA) per mahasiswa ditandatangani, seluruh fase pengembangan, contoh payload, dan pengujian **wajib menggunakan data sintetis** (contoh: `STF-SINTETIS-007`, `KOORD-SINTETIS-002`).
- **Perlindungan Data Pribadi Spesifik (Bab 3.5 & 3.7, `FR-08`):** Seluruh atribut data pribadi (`id_petugas_booth`, `id_penyerah`, `id_penerima`, `id_penyetor`) dikelola sesuai UU No. 27 Tahun 2022 (UU PDP) dengan pembatasan akses berbasis peran dan lapisan TOTP.
- **Penyamaran (*Masking*) Nomor Rekening (`FR-05`):** Nomor rekening tujuan wajib ditampilkan tersamarkan pada daftar setoran umum (`US-05.3`, `field-validation.md` Bagian A & D); nomor lengkap hanya untuk proses atau peran berizin.
- **Komunikasi Terenkripsi HTTPS/TLS (`IF-03`, `field-validation.md` Bagian D):** Seluruh komunikasi antarmuka web dan endpoint API lintas kelompok wajib melalui **HTTPS/TLS**.

---

## 2. Ukuran / Kriteria Terukur & Aturan Teknis

- **0% Data Produksi Asli di Lingkungan Dev/Test:** Sebelum DPA & NDA ditandatangani, 100% dataset pengembangan, *seeding*, dan pengujian otomatis menggunakan data sintetis.
- **Masking Nomor Rekening Server-Side *(usulan format)*:** Daftar setoran umum hanya menerima nomor rekening tersamarkan dari server (misalnya menampilkan 4 digit terakhir `**** **** 1234`); 0 nomor rekening penuh dikirim pada payload daftar umum.
- **Standar Enkripsi Transit & Penyimpanan:**
  - Koneksi jaringan wajib **HTTPS (TLS 1.2 atau TLS 1.3)**; HTTP tak terenkripsi ditolak/dialihkan.
  - Bukti setor dan cadangan basis data dienkripsi (*at rest*, usulan: **AES-256**).
- **Masa Simpan Audit (Bab 3.5):** Retensi data sesi, serah terima, setoran, selisih, dan log audit minimal **5 tahun** sesuai kebutuhan audit keuangan lembaga BMTZ.

---

## 3. Metode Verifikasi

- **T (Test):** Periksa payload JSON daftar setoran memastikan masking dilakukan di server; uji penolakan koneksi HTTP tak terenkripsi (wajib TLS ≥ 1.2).
- **I (Inspeksi):** Audit seluruh *seed data*, *fixture* pengujian, dan repositori Git untuk memastikan 0 data pribadi asli BMTZ sebelum DPA/NDA; periksa konfigurasi TLS dan enkripsi *storage*.

---

## 4. Isu Terbuka / Menunggu Finalisasi FR & Konfirmasi

- Penetapan daftar peran yang diizinkan melihat nomor rekening utuh pada halaman detail setoran.
- Prosedur penghapusan/anonimisasi pasca-retensi 5 tahun sesuai kebijakan UU PDP BMTZ.
