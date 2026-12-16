# Field Validation – Modul Setoran Bank
**Proyek:** Sistem Serah Terima dan Penerimaan Kas Booth  
**Fitur:** FR-05 dan FR-06

## A. Formulir Pencatatan Setoran (FR-05)

| Field | Tipe | Wajib | Aturan validasi | Pesan kesalahan |
|---|---|---:|---|---|
| ID Setoran | String (sistem) | Otomatis | Dibuat sistem, unik, tidak dapat diedit pengguna | ID setoran gagal dibuat. Coba kembali. |
| Tanggal Setoran | Date | Ya | Format tanggal valid; tidak boleh di masa depan kecuali diizinkan kebijakan | Tanggal setoran tidak valid. |
| Rekening Tujuan | Pilihan/master rekening | Ya | Harus dipilih dari rekening terdaftar dan berstatus aktif | Pilih rekening tujuan yang aktif. |
| Nama Bank | String (master) | Otomatis | Mengikuti rekening yang dipilih; tidak diketik bebas | Data bank tidak ditemukan. |
| Nomor Rekening | String (master) | Otomatis | Ditampilkan tersamarkan; nilai lengkap hanya untuk proses berizin | Rekening tujuan tidak valid. |
| Nama Pemilik Rekening | String (master) | Otomatis | Mengikuti data rekening terdaftar | Data pemilik rekening tidak ditemukan. |
| Nominal Setoran | Decimal / integer rupiah | Ya | Angka positif, lebih dari 0; maksimal mengikuti batas sistem; tidak menerima huruf atau nilai negatif | Nominal harus berupa angka lebih dari Rp0. |
| Referensi Setoran | String | Kondisional | Jika diisi, panjang dan karakter dibatasi; unik bila berasal dari nomor bukti bank | Referensi tidak valid atau sudah digunakan. |
| Keterangan | Text | Tidak | Maksimal 500 karakter; sanitasi karakter berbahaya | Keterangan maksimal 500 karakter. |
| Bukti Setor | File | Ya sebelum pengajuan | PDF/JPG/JPEG/PNG; maksimal 5 MB; file tidak boleh kosong; periksa MIME type dan ekstensi | File harus PDF/JPG/PNG dan maksimal 5 MB. |

## B. Data Mutasi Rekening dari API (FR-06)

| Field | Tipe | Wajib | Aturan validasi |
|---|---|---:|---|
| External Mutation ID | String | Ya | Identitas unik dari sumber; wajib memiliki unique constraint |
| Account Identifier | String/token | Ya | Harus merujuk rekening tujuan yang dikenal sistem |
| Transaction Date | DateTime | Ya | Format tanggal/waktu valid dan zona waktu disepakati |
| Amount | Decimal / integer | Ya | Nilai numerik positif untuk mutasi kredit yang akan dicocokkan |
| Transaction Type | Enum | Ya | Hanya mutasi masuk/kredit yang relevan untuk setoran |
| Bank Reference | String | Tidak | Disimpan jika tersedia; dinormalisasi sebelum dibandingkan |
| Source/System | String | Ya | Sumber integrasi terautentikasi dan dikenali |
| Payload ID / Idempotency Key | String | Ya | Mencegah pemrosesan payload yang sama berulang kali |

## C. Validasi Pencocokan Mutasi (FR-06)

1. **Rekening:** rekening mutasi harus sama dengan rekening tujuan pada catatan setoran.
2. **Nominal:** nominal kredit harus sama dengan nominal setoran. Perbedaan biaya bank hanya boleh ditangani melalui aturan bisnis yang disetujui, bukan toleransi tersembunyi.
3. **Tanggal:** tanggal mutasi dibandingkan dengan tanggal setoran menggunakan rentang hari yang ditetapkan tim proyek.
4. **Referensi:** nomor referensi menjadi penguat pencocokan jika tersedia.
5. **Tipe transaksi:** hanya mutasi masuk/kredit yang dapat dipasangkan dengan setoran.
6. **Ambiguitas:** jika ada lebih dari satu kandidat atau data penting tidak sesuai, status menjadi Perlu Pemeriksaan.
7. **Anti-duplikasi:** satu External Mutation ID hanya boleh terhubung ke satu setoran aktif. Terapkan unique constraint di database dan transaksi atomik saat memasangkan.
8. **Idempotensi API:** pengiriman ulang event yang sama tidak boleh membuat mutasi baru atau pasangan baru.
9. **Audit trail:** catat siapa, kapan, tindakan, hasil, dan alasan perubahan/pembatalan pencocokan.

## D. Validasi Keamanan dan Teknis
- Validasi dilakukan di frontend dan di backend; validasi frontend tidak menggantikan backend.
- Periksa ekstensi sekaligus MIME type file; jangan mempercayai nama file dari pengguna.
- Buat nama penyimpanan file secara acak/berdasarkan ID, bukan memakai nama asli sebagai path.
- Batasi akses bukti setor berdasarkan peran pengguna.
- Lindungi endpoint API dengan autentikasi dan komunikasi HTTPS.
- Simpan nominal menggunakan tipe decimal/integer rupiah, bukan floating point.
- Jangan tampilkan nomor rekening lengkap pada daftar umum.
- Catat kegagalan integrasi dan sediakan retry yang idempoten.

## E. Status Data
| Status | Makna |
|---|---|
| Draft | Data setoran belum diajukan |
| Menunggu Mutasi | Setoran tersimpan dan menunggu data mutasi |
| Cocok | Setoran berhasil dipasangkan dengan satu mutasi |
| Perlu Pemeriksaan | Tidak ada kandidat pasti atau ditemukan ketidaksesuaian |
| Ditolak | Setoran/pencocokan ditolak oleh petugas berwenang |
| Dibatalkan | Catatan atau pasangan dibatalkan dengan alasan dan audit trail |
