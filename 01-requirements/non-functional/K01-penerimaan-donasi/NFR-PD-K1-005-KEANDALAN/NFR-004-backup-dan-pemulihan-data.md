# NFR-004: Backup dan Pemulihan Data (Keputusan Proposal RPO & RTO)

| Atribut | Keterangan |
|---|---|
| ID Kebutuhan | `NFR-004` |
| Kelompok | `NFR-PD-K1-005 (Keandalan)` |
| Kategori | Reliability — backup/pemulihan |
| Prioritas | `TBD` |
| Status | `PROPOSAL` |
| Business Requirement | `TBD` |
| FR Terkait | `FR-001–005, FR-018–019` |
| Standar Acuan | `ISO/IEC 25010`, `ISO/IEC 27001` |
| Metode Verifikasi | T (Test), I (Inspection), A (Analysis) |

## Deskripsi Kebutuhan
Data transaksi dan donatur dicadangkan secara *hourly* (setiap 1 jam) sebagai mekanisme *backup* yang diusulkan. Target pemulihan yang diusulkan adalah *Recovery Point Objective* (`RPO`) maksimal 1 jam dan *Recovery Time Objective* (`RTO`) maksimal 4 jam. *Backup* harus dienkripsi, aksesnya dibatasi, disimpan pada media/lokasi terpisah dari *server* utama, dipantau keberhasilannya, dan dapat dipulihkan.

Untuk menjaga konsistensi titik pemulihan, tim perlu menentukan apakah *backup hourly* berupa *snapshot database* atau *backup* penuh/diferensial yang dilengkapi *transaction log*/WAL/PITR. Target proposal ini tidak mencakup jaminan kehilangan data nol (*zero data loss*) dan tidak otomatis memerlukan *synchronous replication*.

## Ukuran / Kriteria Terukur
- **Status Target:** `PROPOSAL` (keputusan proposal tim — belum disahkan BMT dan belum terbukti melalui uji pemulihan; `D-NFR-06`: `TBD`).
- **Jadwal Backup Usulan:** *Hourly* (setiap 1 jam).
- **RPO (*Recovery Point Objective*) Usulan:** Maksimal `1 jam`.
- **RTO (*Recovery Time Objective*) Usulan:** Maksimal `4 jam`.
- **Keamanan & Lokasi Backup:** *Backup* terenkripsi, akses dibatasi, serta disimpan pada media/lokasi terpisah dari *server* utama.
- **Prasyarat Penetapan & Validasi (`TBD`):** Pilihan metode *backup* (*snapshot* vs penuh/diferensial + *transaction log*/WAL/PITR), lokasi dan retensi *backup* (`D-NFR-05`, `D-NFR-06`), kapasitas VPS/*database* (`D-NFR-07`), biaya, sistem *monitoring/alert*, prosedur penanganan *backup* gagal, serta jadwal uji *restore*.

## Konsekuensi Teknis
- Proses *backup* harus dijadwalkan dan dipantau setiap 1 jam; kegagalan atau keterlambatan *job backup* harus memicu notifikasi/*alert* serta tindak lanjut operasional karena *backup hourly* saja tidak menjamin RPO apabila *job* gagal atau terlambat.
- Tim harus memilih mekanisme *backup* yang konsisten dengan *database* yang digunakan (misalnya *snapshot database* atau *backup* penuh/diferensial dengan *transaction log*/WAL/PITR), mengamankan salinan terenkripsi di media/lokasi terpisah dari *server* utama, menentukan masa retensi, serta menguji *restore* secara berkala.
- *Backup hourly* bukan *synchronous replication*; *streaming*/*asynchronous replication* dapat dipertimbangkan kemudian apabila kebutuhan *availability* dan anggaran mendukung, namun bukan bagian dari keputusan proposal ini.
- *Backup* dan *restore* harus diuji terpisah dari mekanisme Docker, dengan *database* serta berkas penting berada pada *persistent storage* di luar siklus hidup *container*.
- Target `RPO ≤ 1 jam` dan `RTO ≤ 4 jam` baru dapat dinyatakan tercapai setelah dibuktikan melalui simulasi kegagalan dan pengukuran waktu *restore*.

## Metode Verifikasi
- **Test (`T`):** Simulasi kegagalan dan uji *restore* terukur (di luar siklus *container* Docker): catat waktu titik pemulihan terakhir yang valid, durasi sejak insiden hingga layanan pulih kembali (`RTO`), integritas/rekonsiliasi transaksi setelah pemulihan, serta keberhasilan eksekusi *backup hourly*.
- **Inspection (`I`):** Pemeriksaan konfigurasi enkripsi *backup*, pembatasan akses, penyimpanan terpisah dari *server* utama, *monitoring/alert* kegagalan *backup*, retensi, dan prosedur penanganan *backup* gagal.
- **Analysis (`A`):** Evaluasi kesesuaian hasil uji *restore* terhadap batas proposal `RPO ≤ 1 jam` dan `RTO ≤ 4 jam`, serta validasi kapasitas infrastruktur dan biaya (`D-NFR-06`, `D-NFR-07`).
