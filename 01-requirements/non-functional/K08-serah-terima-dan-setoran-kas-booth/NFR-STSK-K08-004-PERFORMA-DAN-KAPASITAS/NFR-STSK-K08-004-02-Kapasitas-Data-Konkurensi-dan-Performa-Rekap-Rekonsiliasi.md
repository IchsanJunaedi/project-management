# NFR-STSK-K08-004-02: Kapasitas Penyimpanan Transaksi, Audit Log & Performa Rekap

| Atribut | Keterangan |
|---|---|
| **ID NFR** | `NFR-STSK-K08-004-02` |
| **ID SRS Acuan** | `NFR-02` (Kapasitas — Bab 3.4) (`SKPL-BMTZ-K08-2026-v1.1`) |
| **Kategori** | Performa & Kapasitas (`NFR-STSK-K08-004`) |
| **Prioritas** | Tinggi (Must — sesuai `NFR-02` Bab 1.8) |
| **Status** | Draft v1.1 (Selaras `SKPL-BMTZ-K08-2026-v1.1`) |
| **Sumber FR** | `FR-01`, `FR-02`, `FR-04`, `FR-05`, `FR-06`, `FR-07`, `FR-08` |
| **Standar Acuan** | ISO/IEC 25010 (Performance Efficiency — Capacity) |
| **Metode Verifikasi** | **T** (Test/Uji) |

---

## 1. Kebutuhan Tercatat di SRS & FR

- **Target Kapasitas Penyimpanan & Ketahanan Degradasi (`NFR-02`):** Sistem wajib mampu menampung minimal **50.000 catatan serah terima/pecahan** dan **200.000 entri audit log per tahun** tanpa mengalami penurunan waktu respons lebih dari **20%** dibandingkan kondisi *baseline*.
- **Retensi Jangka Panjang (Bab 3.5):** Seluruh data transaksi utama dan log audit *append-only* disimpan minimal **5 tahun** untuk audit keuangan lembaga (proyeksi ≥ 250.000 catatan serah terima/pecahan dan ≥ 1.000.000 entri audit log dalam 5 tahun).

---

## 2. Ukuran / Kriteria Terukur & Aturan Teknis

- **Kapasitas Teruji (`NFR-02`):** Pada basis data berisi minimal **50.000** catatan serah terima/pecahan dan **200.000** entri `audit_log`, waktu respons p95 seluruh endpoint inti tetap **≤ 2,0 detik** dan degradasi terhadap *baseline* kosong tidak melebihi **20%**.
- **Paginasi & Indeks Basis Data Wajib:**
  - Seluruh kueri daftar (`serah_terima_kas`, `setoran_bank`, `selisih_kas`, `audit_log`) menerapkan paginasi server-side (usulan: 20–50 baris/halaman).
  - Indeks basis data dipasang pada kolom pencarian dan relasi utama (`id_sesi`, `tanggal_setoran`, `rekening_tujuan`, `status`, `id_mutasi_bank`, `waktu_ubah`).
- **Stabilitas Konkurensi (`NFR-01` + `NFR-02`):** 50 pengguna bersamaan berjalan tanpa *database deadlock* dan dengan tingkat galat server **< 1%**.

---

## 3. Metode Verifikasi

- **T (Test):** Lakukan *seeding* data sintetis sebanyak 50.000 rekaman serah terima/pecahan dan 200.000 entri `audit_log`; jalankan ulang rangkaian uji latensi `NFR-01` dan bandingkan p95 terhadap *baseline* (kenaikan wajib ≤ 20% dan tetap ≤ 2,0 detik).

---

## 4. Isu Terbuka / Menunggu Finalisasi FR & Konfirmasi

- Strategi pengarsipan/partisi tabel `audit_log` dan *object storage* bukti setor untuk jangka waktu 5 tahun.
