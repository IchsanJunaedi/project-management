# FR-K8-021 Layanan data untuk Kelompok 9 dan Kelompok 12

Status: DRAF. Kelompok 10, Verifikasi Kelayakan Penerima Manfaat (klaster K8). Di SRS v2.0 fitur ini bernama FR-VKPM-12.

| Atribut | Isi |
|---|---|
| Prioritas | Must |
| Aktor | Sistem Kelompok 9; sistem Kelompok 12 |
| Sumber | Lembar pendaftaran (pasangan Kelompok 9; rekap Kelompok 12); kode wilayah Kemendagri |
| Task proses | T-09 |
| Bergantung pada | Kontrak API yang disepakati dan kredensial kedua kelompok |

## User story

- **US-01.** Sebagai **sistem Kelompok 9**, saya ingin menerima data pemohon dan wilayah pendampingannya, supaya proses verifikasi memakai data yang sama.
- **US-02.** Sebagai **sistem Kelompok 9**, saya ingin mengambil status kelayakan beserta tanggal keputusan dan masa berlaku, supaya status penerima dapat diperbarui.
- **US-03.** Sebagai **sistem Kelompok 12**, saya ingin mengambil rekap jumlah penerima per asnaf dan wilayah tanpa identitas perseorangan, supaya dapat menyusun rekap lintas wilayah.
- **US-04.** Sebagai **pengelola API**, saya ingin kredensial yang tidak sah ditolak, supaya data hanya diberikan kepada pihak berwenang.

## Alur

- **Prakondisi:** kontrak OpenAPI disepakati; kredensial Kelompok 9 dan Kelompok 12 tersedia.
- **Alur utama:**
  1. Sistem Kelompok 9 mengirim atau menerima data pemohon melalui endpoint yang disepakati.
  2. Sistem Kelompok 9 memanggil endpoint status penerima dengan kredensial sah.
  3. Subsistem mengembalikan status, tanggal keputusan, dan masa berlaku.
  4. Sistem Kelompok 12 memanggil endpoint rekap.
  5. Subsistem mengembalikan jumlah per asnaf dan kode wilayah beserta waktu pembaruan.
- **Alur alternatif:**
  - Data rekap tidak ada: respons mengembalikan jumlah nol atau himpunan kosong sesuai kontrak OpenAPI.
- **Alur kegagalan:**
  - Kredensial tidak sah: 401 atau 403.
  - Parameter periode atau identitas pencarian tidak valid: 400.
  - Penerima atau wilayah tidak ditemukan: status sesuai kontrak OpenAPI.
- **Pascakondisi:** pertukaran data tercatat dan rekap dapat direproduksi.

Diagram alur: [bpmn.xml](bpmn.xml).

## Acceptance criteria

1. **Given** Kelompok 12 memiliki kredensial sah, **When** mengambil rekap per asnaf dan wilayah, **Then** respons memuat jumlah dan waktu pembaruan tanpa nama, NIK, alamat, atau identitas lainnya.
2. **Given** Kelompok 9 memiliki kredensial sah, **When** mengambil status penerima, **Then** respons memuat status kelayakan, tanggal keputusan, dan masa berlaku.
3. **Given** kredensial tidak sah, **When** memanggil API, **Then** sistem menjawab 401 atau 403.
4. **Given** parameter periode tidak valid, **When** Kelompok 12 memanggil API rekap, **Then** sistem menjawab 400.

## UI mockup

Tidak ada layar pengguna. Kontrak antarsistem dirinci dalam dokumen OpenAPI.

Rincian parameter, autentikasi, dan respons ada di [field-validation.md](field-validation.md).

## Catatan dan hal yang belum pasti

- Nama endpoint, versi, format autentikasi, dan skema respons menunggu konfirmasi kontrak bersama Kelompok 9 dan Kelompok 12.
- Format kode wilayah mengikuti kode administrasi Kemendagri.
- Seluruh kontrak masih draf sampai disepakati mitra sistem.

Skenario pengujian: `02-testing/functional/FR-K8-021-LAYANAN-DATA-KEL9-DAN-KEL12/test-scenario.md`.
