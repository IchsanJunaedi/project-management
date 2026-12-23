# Field Validation — HIDDEN-FR Integrasi Donasi Berulang via Signed URL

## 1. Tujuan
Dokumen ini menjelaskan validasi data pada browser dan server ketika donatur meminta akses ke halaman pengelolaan donasi berulang tanpa login ulang. Validasi otorisasi wajib dilakukan di server.

## 2. Daftar Data dan Aturan Validasi

| Data | Sumber | Validasi sisi browser | Validasi sisi server | Pesan / Penanganan |
|---|---|---|---|---|
| `recurringDonationId` | Data riwayat / pilihan donatur | Harus tersedia; format UUID jika kontrak API menggunakan UUID; tidak boleh berupa input bebas yang dapat diedit | Wajib ada, format sesuai kontrak, dan harus terdaftar | “Data donasi berulang tidak ditemukan. Muat ulang halaman riwayat.” |
| Identitas donatur / session | Sesi login | Periksa sesi masih tersedia sebelum mengirim permintaan; jangan mengirim identitas yang diketik pengguna sebagai bukti otorisasi | Verifikasi sesi/token autentikasi dan status akun | “Sesi Anda telah berakhir. Silakan masuk kembali.” |
| Kepemilikan donasi | Relasi akun dan donasi | Tidak dapat dipercaya atau diputuskan hanya di browser | Pastikan donasi berulang dimiliki akun yang sedang terautentikasi | Tolak permintaan; tampilkan “Donasi berulang tidak dapat diakses dari akun ini.” |
| Status donasi | Data dari subsistem | Tombol hanya aktif bila status yang diterima adalah `ACTIVE` | Ambil/verifikasi status terbaru sebelum menerbitkan URL | “Donasi berulang ini sudah tidak aktif.” |
| Respons `signedUrl` | API Donasi Berulang | Wajib berupa URL HTTPS; jangan redirect jika kosong atau format tidak valid | Verifikasi sumber respons, format, dan kebijakan keamanan URL | “Tautan pengelolaan belum dapat dibuat. Silakan coba lagi.” |
| Waktu kedaluwarsa / validitas | API Donasi Berulang | Jika disediakan, pastikan masih berlaku sebelum redirect | Pastikan URL masih berlaku menurut waktu dan mekanisme verifikasi layanan | “Tautan sudah kedaluwarsa. Silakan minta tautan baru.” |
| Status respons API | API Donasi Berulang | Tangani status sukses dan gagal; cegah klik berulang saat proses berjalan | Validasi kode/status dan struktur payload | “Layanan pengelolaan donasi sedang tidak tersedia. Coba lagi nanti.” |

## 3. Aturan Validasi Detail
1. `recurringDonationId` harus berasal dari data riwayat yang ditampilkan sistem, bukan dari parameter yang dipercaya begitu saja.
2. Server harus memeriksa kepemilikan donasi terhadap akun yang sedang login pada setiap permintaan.
3. Status aktif harus dikonfirmasi kembali oleh server/subsistem sebelum signed URL diterbitkan.
4. Browser hanya boleh melakukan redirect ke URL HTTPS yang berasal dari respons API tepercaya dan telah lolos validasi.
5. Jangan menyimpan signed URL pada local storage, session storage, atau log aplikasi.
6. Jangan menampilkan signed URL/token di pesan error atau console browser.
7. Jika API timeout, gagal, atau mengembalikan payload tidak lengkap, jangan melakukan redirect.
8. Klik tombol dinonaktifkan sementara selama permintaan berlangsung untuk mencegah request ganda.

## 4. Contoh Struktur Permintaan API
Contoh konseptual; nama endpoint dan atribut final harus disesuaikan dengan kontrak API subsistem Donasi Berulang.

```http
POST /api/recurring-donations/{recurringDonationId}/management-link
Authorization: Bearer <access_token>
Content-Type: application/json
```

## 5. Contoh Respons Berhasil
```json
{
  "status": "success",
  "data": {
    "signedUrl": "https://recurring.example/management/<temporary-signed-token>",
    "expiresAt": "2026-12-21T14:10:00+07:00"
  }
}
```

`expiresAt` di atas hanya contoh format, bukan ketentuan durasi. URL dan token contoh tidak dapat digunakan.

## 6. Contoh Respons Gagal
```json
{
  "status": "error",
  "code": "LINK_EXPIRED",
  "message": "Management link is expired"
}
```

## 7. Konsistensi Browser dan Server
- Browser memberikan validasi awal untuk pengalaman pengguna.
- Server menjadi sumber keputusan akhir untuk autentikasi, kepemilikan, status donasi, dan validitas respons.
- Semua kegagalan harus menghasilkan pesan yang aman, jelas, dan tidak membocorkan token atau informasi internal.
