# NFR-K09-S4: Manajemen Sesi JWT, Idle Timeout & Pencabutan Sesi
- **Kategori:** Security
- **Referensi TS:** `FR-UMUM-01` (`TS-UMUM01-008`, `009`), `FR-K9-005` (`TC-K9-005-011`, `012`)
- **Kebutuhan:**
  - Masa aktif token sesi maksimal **8 jam** sejak diterbitkan; *idle timeout* maksimal **60 menit** (59 menit aktif, 61 menit kedaluwarsa).
  - Sesi pengguna wajib langsung gugur (`HTTP 401`) apabila akun dinonaktifkan atau token telah kedaluwarsa.
- **Kriteria Penerimaan:** Seluruh *boundary test* sesi (`59m`/`61m`, `8h`/`>8h`, pencabutan akun) lulus.
