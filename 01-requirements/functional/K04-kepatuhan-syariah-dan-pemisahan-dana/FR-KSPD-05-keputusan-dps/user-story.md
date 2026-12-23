# FR-K4-005 — Keputusan DPS

| Atribut | Detail |
|---|---|
| ID FR | FR-K4-005 (FR-05 pada dokumen BMTZ-K4-FR-001 v0.2) |
| Modul | MOD-05 — Modul Keputusan DPS |
| Klaster | K04 — Kepatuhan Syariah dan Pemisahan Dana |
| ID sumber (traceability) | FR-040 – FR-045 |
| Prioritas | Must |
| Status | Draf v0.2, belum baseline. Mandat dan keputusan resmi DPS **PERLU KONFIRMASI** |
| Skenario uji terkait | AT-16, AT-17, AT-18 |
| Aturan bisnis | DPS-01, DPS-02, DPS-03, DPS-04 |
| NFR terkait | NFR-001, NFR-002, NFR-007 |
| Diagram proses | [bpmn.xml](bpmn.xml) |
| Spesifikasi field | [field-validation.md](field-validation.md) |
| Mockup UI | [ui-mockup/](ui-mockup/) |

## 1. Deskripsi

Sistem mengelola keputusan Dewan Pengawas Syariah (DPS) yang bernomor, berversi, dan memiliki tanggal berlaku. Keputusan ini menjadi acuan aturan syariah, antara lain **kadar hak amil**, **golongan asnaf**, dan **perlakuan sisa dana program**. Sistem **tidak menetapkan nilai aturan sendiri** (DPS-04): nilai selalu bersumber dari keputusan resmi.

Sistem mempertahankan semua versi terdahulu agar keputusan yang dipakai pada transaksi lama tetap dapat ditelusuri (DPS-03).

## 2. Aktor dan Hak Akses

Berdasarkan Matriks Akses Awal (bagian 2.5 dokumen sumber; wajib divalidasi BMTZ).

| Aktor | Hak pada FR ini |
|---|---|
| Perwakilan DPS | Membuat, mengubah draf, menetapkan, dan menerbitkan versi baru keputusan sesuai mandat |
| Auditor / pimpinan | Baca saja: melihat keputusan, versi aktif, riwayat versi, dan audit trail |
| Administrator subsistem | Administrasi teknis terbatas; **tidak** menetapkan keputusan |
| Staf keuangan | Tidak dapat mengelola keputusan. Hak lihat **PERLU KONFIRMASI** |
| Pejabat penyetuju | Tidak dapat mengelola keputusan. Hak lihat **PERLU KONFIRMASI** |

## 3. User Story

### US-DPS-001 — Mencatat keputusan DPS

> Sebagai **perwakilan DPS yang berwenang**, saya ingin **mencatat keputusan dengan nomor versi dan tanggal berlaku**, agar **sistem menggunakan aturan yang sah**.

**Acceptance criteria (dari dokumen sumber)**

- AC-1: Keputusan hanya dapat ditetapkan oleh pengguna yang memiliki kewenangan sesuai mandat BMTZ/DPS.
- AC-2: Catatan keputusan memuat nomor, versi, tanggal ditetapkan, tanggal berlaku, ruang lingkup, dan dokumen pendukung.

**Acceptance criteria tambahan (USULAN, perlu ditinjau)**

- AC-3: Jika nomor atau versi kosong, sistem menolak penyimpanan dan menampilkan "Nomor dan versi keputusan wajib diisi." (DPS-01)
- AC-4: Perubahan terhadap keputusan yang sudah berstatus Berlaku disimpan sebagai **versi baru**, bukan menimpa versi lama. (DPS-03)
- AC-5: Setiap pembuatan dan penetapan keputusan tercatat di audit trail (pelaku, waktu, tindakan, objek, hasil). (AUD-01)
- AC-6: Pengguna tanpa kewenangan ditolak saat mencoba menetapkan keputusan, dan percobaan itu dicatat di audit trail. (AT-18, SEC-02)

**Skenario Gherkin (USULAN)**

```gherkin
Skenario: Perwakilan DPS menetapkan keputusan baru
  Diketahui saya login sebagai Perwakilan DPS yang berwenang
  Dan saya membuka formulir "Keputusan DPS baru"
  Ketika saya mengisi nomor, versi, tanggal ditetapkan, tanggal mulai berlaku,
         ruang lingkup, isi ketentuan, dan melampirkan dokumen pendukung
  Dan saya memilih "Tetapkan"
  Maka sistem menyimpan keputusan sebagai versi baru
  Dan versi sebelumnya dengan ruang lingkup yang sama tetap tersimpan
  Dan sistem mencatat audit trail penetapan

Skenario: Pengguna tanpa kewenangan mencoba menetapkan keputusan
  Diketahui saya login sebagai Staf keuangan
  Ketika saya mencoba membuka formulir atau memanggil aksi "Tetapkan"
  Maka sistem menolak dengan "Anda tidak memiliki hak akses untuk tindakan ini."
  Dan sistem mencatat percobaan akses tersebut
```

### US-DPS-002 — Menelusuri versi keputusan

> Sebagai **auditor**, saya ingin **melihat keputusan yang berlaku saat transaksi dilakukan**, agar **dasar syariahnya dapat diverifikasi**.

**Acceptance criteria (dari dokumen sumber)**

- AC-1: Sistem menampilkan versi aktif dan versi terdahulu beserta periode berlakunya.
- AC-2: Perubahan keputusan tidak menghapus atau menimpa histori versi sebelumnya.

**Acceptance criteria tambahan (USULAN)**

- AC-3: Auditor dapat memasukkan tanggal transaksi, lalu sistem menunjukkan versi keputusan yang berlaku pada tanggal itu untuk setiap ruang lingkup.
- AC-4: Antarmuka tidak menyediakan aksi hapus untuk versi keputusan mana pun.
- AC-5: Auditor hanya memiliki akses baca. Tombol tambah, ubah, dan tetapkan tidak tersedia.

```gherkin
Skenario: Auditor menelusuri versi yang berlaku pada tanggal transaksi
  Diketahui terdapat dua versi keputusan dengan ruang lingkup "Kadar hak amil"
  Dan versi 1 berlaku sampai sehari sebelum versi 2 mulai berlaku
  Ketika saya login sebagai Auditor dan memasukkan tanggal transaksi
  Maka sistem menampilkan versi yang berlaku pada tanggal tersebut
  Dan menampilkan seluruh versi terdahulu beserta periode berlakunya
```

## 4. Alur Proses

Diagram lengkap ada di [bpmn.xml](bpmn.xml) (buka dengan bpmn.io atau Camunda Modeler). Ada dua proses:

1. **Mencatat keputusan DPS** (US-DPS-001): buka modul, pilih tambah atau versi baru, sistem periksa kewenangan, isi data, validasi, simpan Draft atau Tetapkan, simpan versi baru beserta audit trail, lalu keputusan berlaku pada tanggal mulai berlaku.
2. **Menelusuri versi keputusan** (US-DPS-002): auditor memilih keputusan atau tanggal transaksi, sistem memeriksa hak baca, menampilkan versi aktif dan versi terdahulu, lalu auditor meninjau dasar syariah transaksi.

### Alur alternatif

| Kondisi | Hasil |
|---|---|
| Pengguna tidak berwenang | Akses ditolak dan dicatat audit (AT-18) |
| Data tidak valid (nomor/versi kosong, ruang lingkup kosong, dsb.) | Pesan validasi, pengguna kembali ke formulir |
| Tanggal mulai berlaku belum tercapai | Status ditampilkan sebagai belum berlaku: "Keputusan belum berlaku atau belum disahkan." (DPS-02) |
| Versi baru ditetapkan untuk ruang lingkup yang sama | Versi lama menjadi Tidak berlaku sejak tanggal berlaku versi baru, tetap tersimpan (USULAN) |

## 5. Status Keputusan

| Status | Arti |
|---|---|
| Draft | Belum ditetapkan, belum dipakai sebagai acuan |
| Berlaku | Disahkan dan dipakai sebagai acuan sejak tanggal mulai berlaku |
| Tidak berlaku | Sudah digantikan versi lebih baru atau dinonaktifkan; tetap tersimpan dan dapat ditelusuri |

Aturan perpindahan status (USULAN): Draft → Berlaku (aksi Tetapkan, oleh perwakilan DPS berwenang); Berlaku → Tidak berlaku (otomatis saat versi pengganti mulai berlaku, atau aksi Nonaktifkan oleh perwakilan DPS). Tidak ada perpindahan ke Draft dan tidak ada hapus.

## 6. Aturan Bisnis

| ID | Aturan | Pesan / hasil validasi |
|---|---|---|
| DPS-01 | Keputusan DPS harus memiliki nomor dan versi yang dapat ditelusuri. | Nomor dan versi keputusan wajib diisi. |
| DPS-02 | Keputusan hanya berlaku sesuai tanggal efektif dan otorisasi yang disahkan. | Keputusan belum berlaku atau belum disahkan. |
| DPS-03 | Versi lama harus tetap dapat ditelusuri dan tidak boleh dihapus oleh pembaruan versi baru. | Riwayat keputusan dipertahankan. |
| DPS-04 | Isi aturan mengenai kadar hak amil, asnaf, dan sisa program mengikuti keputusan DPS; sistem tidak menetapkan nilainya sendiri. | Ketentuan harus merujuk keputusan resmi. |

## 7. Keterkaitan dengan FR Lain

- **FR-03 Pencatatan Hak Amil** merujuk keputusan DPS yang berlaku sebagai dasar kadar hak amil.
- **FR-01 Referensi Aturan Syariah** dan **FR-04 Perpindahan Dana** dapat merujuk keputusan tentang asnaf dan sisa dana program.
- **FR-07** menyediakan autentikasi, RBAC, dan audit trail yang dipakai FR ini.

## 8. Isu Terbuka (PERLU KONFIRMASI)

1. Siapa pemegang mandat DPS di sistem, dan bagaimana mandat itu dibuktikan (daftar akun, tabel peran lokal)?
2. Format nomor keputusan dan kebijakan keunikan (unik per nomor saja, atau nomor + versi).
3. Apakah tanggal mulai berlaku boleh lebih awal dari tanggal ditetapkan (berlaku surut)?
4. Apakah penetapan memerlukan persetujuan lebih dari satu perwakilan DPS?
5. Format dan batas ukuran dokumen pendukung, serta masa retensinya (NFR-007).
6. Apakah staf keuangan dan pejabat penyetuju boleh melihat daftar keputusan DPS?
