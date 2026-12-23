# Skenario uji fungsional — FR-08 Pengendalian Akses Berbasis Peran (RBAC) & Jejak Audit

| Item | Keterangan |
|------|------------|
| ID repo | FR-08 (K11) |
| Modul | Laporan dan Penghimpunan Tutup Periode |
| Acuan | `01-requirements/functional/K11-laporan-penghimpunan-dan-tutup-periode/FR-8-Pengendalian-akses-berbasis-peran-(RBAC)-&-jejak-audit/` |
| Kontributor | Abrar Danendra Kurnia Putra |
| Tanggal | 23 Des 2026 |
| Status | Siap commit repo |
| Lingkung uji | Web aplikasi Baitulmal Tazkia; menu **Audit dan peran**; 4 peran RBAC |

## Definisi singkat

| Istilah | Arti dalam uji |
|---------|----------------|
| RBAC | *Role-Based Access Control* — pembatasan akses menu dan aksi berdasarkan peran pengguna |
| Jejak audit | Log aktivitas *append-only* (hanya tambah; tidak ada ubah/hapus) |
| Data pribadi mentah | Informasi sensitif donatur/pengguna yang tidak boleh tampil langsung di tabel log audit |
| Peran | `Staf Keuangan`, `PIC Keuangan`, `Pimpinan`, `Administrator` |

## Matriks pelacakan

| Sumber | Cakupan |
|--------|---------|
| Acceptance criteria | AC-01 … AC-06 |
| Aturan bisnis | RB-08-01 … RB-08-05 |
| Alur alternatif | ALT-01 … ALT-02 |
| Alur pengecualian | EXC-01 … EXC-03 |

| AC | Skenario utama |
|----|----------------|
| AC-01 | TC-08-01, TC-08-02 |
| AC-02 | TC-08-03, TC-08-04 |
| AC-03 | TC-08-05, TC-08-06, TC-08-07, TC-08-08 |
| AC-04 | TC-08-09, TC-08-INT-01 |
| AC-05 | TC-08-10, TC-08-11 |
| AC-06 | TC-08-12, TC-08-INT-02 |

## Prasyarat umum (positif)

| ID | Prasyarat |
|----|-----------|
| PRE-08-01 | Tersedia akun uji untuk masing-masing peran: `Staf Keuangan`, `PIC Keuangan`, `Pimpinan`, `Administrator`. |
| PRE-08-02 | Tersedia data aktivitas sebelumnya pada tabel **Jejak audit** (hasil `Berhasil` dan `Ditolak`). |
| PRE-08-03 | Menu **Audit dan peran** aktif pada sidebar bagian **Kontrol**. |

---

## 1. Jejak audit (append-only & privasi)

| ID skenario | Prioritas | AC / RB | Prasyarat | Langkah uji | Data uji | Hasil yang diharapkan |
|-------------|-----------|---------|-----------|-------------|----------|----------------------|
| TC-08-01 | Tinggi | AC-01, RB-08-01 | PRE-08-01 … 03 (`PIC Keuangan`) | Buka menu **Audit dan peran** → amati tabel **Jejak audit** | Baris log: `Validasi paket Balaka` (`PKT-2026-11`), `Pengesahan tutup periode` (`SNP-2026-11`) | Tabel menampilkan kolom **Waktu, Pelaku, Aksi, Objek, Hasil** dengan badge status `Berhasil` / `Ditolak` yang sesuai. |
| TC-08-02 | Tinggi | AC-01, RB-08-02 | PRE-08-01 … 03 | Periksa seluruh kolom dan isi tiap baris pada tabel **Jejak audit** | Seluruh baris log | Tidak terdapat **data pribadi mentah** (mis. email pribadi, nomor telepon, NIK) pada log audit. |
| TC-08-03 | Tinggi | AC-02, RB-08-03 | PRE-08-01 … 03 (`PIC Keuangan`) | 1. Cari tombol **Ubah** atau **Hapus** di halaman **Audit dan peran**.<br>2. Pastikan tidak ada aksi edit/delete baris log. | Role: `PIC Keuangan` | **Tidak ada tombol ubah atau hapus**; jejak audit bersifat hanya tambah (*append-only*). |
| TC-08-04 | Tinggi | AC-02, EXC-01 | Akses langsung API/endpoint bila ada | Coba kirim request ubah/hapus ke endpoint log audit | Request `PUT`/`DELETE` | Ditolak oleh sistem; isi tabel jejak audit tetap utuh. |

---

## 2. Pengendalian akses berbasis peran (RBAC)

| ID skenario | Prioritas | AC / RB | Prasyarat | Langkah uji | Data uji | Hasil yang diharapkan |
|-------------|-----------|---------|-----------|-------------|----------|----------------------|
| TC-08-05 | Tinggi | AC-03, RB-08-04 | Login **Staf Keuangan** | Cek menu dan aksi: siapkan data, buat draf koreksi, dan coba sahkan periode | Role: `Staf Keuangan` | Dapat menyiapkan data & draf koreksi (`Berhasil`); **tidak dapat mengesahkan** periode. |
| TC-08-06 | Tinggi | AC-03, RB-08-04 | Login **PIC Keuangan** | Cek menu dan aksi: tinjau, sahkan/tolak, validasi paket, serta coba ubah audit | Role: `PIC Keuangan` | Dapat meninjau, mengesahkan, atau menolak; **tidak dapat mengubah audit**. |
| TC-08-07 | Tinggi | AC-03, RB-08-04 | Login **Pimpinan** | Cek menu dan aksi: lihat & unduh laporan, serta coba sahkan periode | Role: `Pimpinan` | Dapat melihat & mengunduh laporan; **tidak dapat mengesahkan** periode. |
| TC-08-08 | Tinggi | AC-03, RB-08-04 | Login **Administrator** | Cek menu dan aksi: lihat status teknis sumber, serta coba lakukan aksi bisnis | Role: `Administrator` | Dapat melihat status teknis sumber; **tanpa hak bisnis otomatis** (tidak bisa sahkan/koreksi). |
| TC-08-09 | Tinggi | AC-04, EXC-02 | Login akun tanpa izin pengesahan | Coba lakukan aksi **Pengesahan** pada periode aktif (`Nov 2026`) | Pelaku: `Akun tanpa izin`; Objek: `Nov 2026` | Aksi ditolak; tercatat log baru di **Jejak audit** dengan Aksi `Coba mengesahkan` dan Hasil **`Ditolak`**. |
| TC-08-10 | Sedang | AC-05 | PRE-08-03 | Amati tabel **Ringkasan hak akses berdasarkan peran** di bawah tabel **Jejak audit** | 4 peran RBAC | Menampilkan kolom **Peran, Dapat, Batas** sesuai matriks hak akses keempat peran. |
| TC-08-11 | Tinggi | AC-05, EXC-03 | Belum login / sesi berakhir | Akses langsung URL halaman **Audit dan peran** | Sesi tidak valid | Sistem menolak akses dan mengarahkan kembali ke halaman login. |

---

## 3. Alur alternatif & UI

| ID skenario | Prioritas | AC / ALT | Langkah uji | Data uji | Hasil yang diharapkan |
|-------------|-----------|----------|-------------|----------|----------------------|
| TC-08-12 | Sedang | AC-06, ALT-01 | Lakukan aksi pencatatan selisih booth oleh Staf Keuangan → periksa urutan log terbaru | `Catat selisih booth`, `Booth Contoh 2` | Entri terbaru muncul di baris **paling atas** tabel Jejak audit dengan timestamp akurat. |
| TC-08-13 | Rendah | ALT-02 | Klik **Keluar** di pojok kanan atas | — | Sesi pengguna berakhir dengan aman dan kembali ke layar login. |

---

## 4. Integrasi (smoke antar-FR)

| ID skenario | FR terkait | Langkah | Hasil yang diharapkan |
|-------------|------------|---------|----------------------|
| TC-08-INT-01 | FR-07 | PIC Keuangan memvalidasi `PKT-2026-11` → buka **Audit dan peran** | Log `Validasi paket Balaka` pada objek `PKT-2026-11` berstatus `Berhasil`. |
| TC-08-INT-02 | FR-06 | Staf Keuangan mencoba mengesahkan draf koreksi → cek **Audit dan peran** | Percobaan ditolak dan tercatat sebagai log berstatus `Ditolak`. |

---

## Checklist eksekusi

| Ringkasan | Jumlah |
|-----------|--------|
| Kasus fungsional (TC-08-01 … TC-08-13) | 13 |
| Kasus integrasi (TC-08-INT-01 … 02) | 2 |
| **Total** | **15** |

| Prioritas (kasus fungsional) | Tinggi | Sedang | Rendah |
|------------------------------|--------|--------|--------|
| Jumlah | 10 | 2 | 1 |

## Catatan implementasi

1. Sifat *append-only* pada **Jejak audit** wajib dijamin hingga level basis data/API (tidak cukup hanya menyembunyikan tombol di UI).
2. Teks UI pada mockup FR-08 sudah dibersihkan tanpa label *"izin periksa di server"* dan selaras dengan tampilan akhir `Audit dan peran`.

## Template catatan eksekusi

| ID skenario | Tanggal | Tester | Build/versi | Hasil | Bukti | Catatan |
|-------------|---------|--------|-------------|-------|-------|---------|
| TC-08-01 | | | | Lulus / Gagal | | |

**Lokasi repo:** `02-testing/functional/FR-8-Pengendalian-akses-berbasis-peran-(RBAC)-&-jejak-audit/test-scenario.md`
