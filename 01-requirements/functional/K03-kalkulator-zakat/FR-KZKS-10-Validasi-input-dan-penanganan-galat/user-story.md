# FR-KZKS-10 — Validasi Input dan Penanganan Galat

| Modul | Prioritas | Status | Ref. BR | Ref. SRS |
|---|---|---|---|---|
| M1 | Must | Usulan | BR-01, BR-02 | FR-001, FR-002, NFR-001, NFR-002, NFR-003 |

## Tujuan Fitur
Memastikan input kalkulator zakat lengkap dan wajar sebelum dihitung, serta memberi pesan yang jelas saat terjadi kesalahan.

**Batas lingkup:** fitur ini hanya lapisan validasi dan penanganan galat. Rumus dan hasil zakat tetap milik FR-KZKS-01 dan FR-KZKS-02. Penilaian nisab, haul, dan kepatuhan bukan galat input dan tidak ditangani di sini.

## User Story
- **US-10.1** Sebagai **Muzaki**, saya ingin diberi tahu field mana yang salah, sehingga saya bisa memperbaikinya dengan cepat.
- **US-10.2** Sebagai **Muzaki**, saya ingin isian saya tidak hilang saat terjadi gangguan, sehingga saya tidak perlu mengisi ulang.
- **US-10.3** Sebagai **Muzaki**, saya ingin input tidak wajar ditolak sebelum dihitung, sehingga hasil zakat dapat dipercaya.

## Aktor
| Aktor | Keterlibatan |
|---|---|
| Muzaki | Mengisi dan memperbaiki input |
| Sistem | Memvalidasi di klien dan server, menampilkan pesan, mencatat galat teknis |

## Prakondisi
Halaman kalkulator terbuka. Login tidak diperlukan untuk menghitung.

## Alur Utama
1. Muzaki memilih jenis zakat.
2. Muzaki mengisi field.
3. Sistem memformat angka dan memvalidasi field saat fokus berpindah.
4. Muzaki menekan **Hitung Zakat**.
5. Sistem memvalidasi seluruh field di klien.
6. Sistem memvalidasi ulang di server.
7. Sistem meneruskan data valid ke proses perhitungan (FR-KZKS-01/02).
8. Hasil ditampilkan.

## Alur Alternatif
- **A1 Perbaikan:** pesan galat hilang begitu field menjadi valid.
- **A2 Peringatan:** pengeluaran pokok lebih besar dari penghasilan memunculkan peringatan W10-01; perhitungan tetap boleh dilanjutkan.
- **A3 Reset:** Muzaki menekan **Kosongkan**; semua field dan pesan dibersihkan.

## Kondisi Gagal
| Kode | Kondisi | Respons |
|---|---|---|
| F1 | Field tidak valid | Ringkasan galat di atas form, pesan per field, fokus ke galat pertama |
| F2 | Server menolak data | Pesan per field dari server ditampilkan |
| F3 | Parameter (nisab/harga emas) belum tersedia | Pesan E10-08; perhitungan dihentikan |
| F4 | Koneksi putus atau waktu habis | Pesan E10-09 dengan tombol **Coba Lagi** |
| F5 | Galat internal | Pesan E10-10 dengan kode referensi; detail teknis tidak ditampilkan |

## Acceptance Criteria
- **AC-10.1** *Given* field wajib kosong, *when* Hitung ditekan, *then* perhitungan tidak berjalan dan E10-01 tampil pada field tersebut.
- **AC-10.2** *Given* input negatif atau bukan angka, *then* sistem menolak dengan E10-02 atau E10-03.
- **AC-10.3** *Given* lebih dari satu galat, *then* semua ditampilkan sekaligus dan fokus pindah ke galat pertama.
- **AC-10.4** *Given* validasi klien dilewati (request langsung ke server), *then* server tetap menolak data tidak valid.
- **AC-10.5** *Given* terjadi E10-09 atau E10-10, *then* isian pengguna tetap ada.
- **AC-10.6** *Given* parameter belum tersedia, *then* sistem tidak menampilkan angka zakat apa pun.
- **AC-10.7** Pesan galat tampil tidak hanya dengan warna (ada ikon dan teks) dan terbaca di layar mobile.
- **AC-10.8** Untuk input valid, hasil tampil maksimal 2 detik (NFR-002).

## Asumsi / Perlu Dikonfirmasi
1. Daftar field kalkulator adalah asumsi dari FR-001 dan FR-002. **Samakan dengan pemilik FR-KZKS-01 dan 02.**
2. Periode penghasilan (per bulan atau per tahun) belum diatur; mockup memakai "per bulan".
3. Batas maksimum angka dan jumlah desimal adalah batas teknis usulan, bukan ketentuan syariah.
4. Kewajiban haul belum terpenuhi ditangani FR-KZKS-02/06, bukan dianggap input salah.
