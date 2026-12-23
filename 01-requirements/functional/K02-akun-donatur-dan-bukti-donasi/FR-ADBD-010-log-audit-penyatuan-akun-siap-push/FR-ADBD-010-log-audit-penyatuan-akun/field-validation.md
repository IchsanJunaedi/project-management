# Field Validation — FR-ADBD-010 Log Audit Penyatuan Akun

## Data log audit

| Field | Wajib | Aturan validasi |
|---|---|---|
| auditId | Ya | ID unik untuk setiap catatan audit; dibuat oleh sistem. |
| eventType | Ya | Hanya nilai aktivitas yang diizinkan: `MERGE_DONATION`, `CANCEL_MERGE`, atau `DETACH_ACCOUNT`. |
| eventTimestamp | Ya | Waktu aktivitas dibuat oleh sistem; menggunakan format tanggal-waktu yang konsisten. |
| actorId | Ya | Identitas petugas/sistem yang melakukan aktivitas; harus dapat ditelusuri. |
| actorRole | Disarankan | Peran pelaku saat aktivitas dilakukan. |
| donorAccountId | Ya jika relevan | ID akun donatur yang menjadi objek aktivitas. |
| relatedDonationId | Jika relevan | ID donasi yang disatukan atau relasinya diputus. |
| sourceAccountId | Jika relevan | ID akun asal pada aktivitas penyatuan/pembatalan. |
| targetAccountId | Jika relevan | ID akun tujuan pada aktivitas penyatuan. |
| reason | Ya untuk pembatalan/pemutusan | Alasan harus diisi dan tidak hanya berisi spasi. |
| resultStatus | Ya | Status hasil aktivitas, misalnya `SUCCESS` atau `FAILED`. |
| metadata | Opsional | Rincian tambahan yang relevan; tidak boleh menyimpan kata sandi, OTP, token, atau rahasia autentikasi. |

## Validasi proses
1. Sistem membuat `auditId` secara unik dan tidak menerima ID audit duplikat.
2. `eventType` harus termasuk daftar aktivitas yang diizinkan.
3. `eventTimestamp` ditetapkan oleh sistem, bukan dipercaya dari input bebas pengguna.
4. `actorId` harus berasal dari sesi pengguna atau identitas layanan yang terautentikasi.
5. ID akun dan donasi harus merujuk pada data yang valid sesuai aktivitas.
6. Aktivitas pembatalan penyatuan harus menyertakan alasan.
7. Aktivitas pemutusan relasi saat penghapusan akun harus mencatat akun yang terdampak dan alasan/proses pemicunya.
8. Data sensitif seperti password, OTP, access token, dan signed URL tidak boleh dimasukkan ke log.
9. Catatan audit bersifat append-only pada alur operasional: koreksi dilakukan dengan catatan audit baru, bukan mengubah jejak lama.
10. Hak akses untuk melihat detail log harus diperiksa di sisi server.

## Contoh data sintetis
```json
{
  "auditId": "AUD-2026-00021",
  "eventType": "MERGE_DONATION",
  "eventTimestamp": "2026-12-23T14:32:17+07:00",
  "actorId": "USR-ADMIN-01",
  "actorRole": "ADMIN",
  "donorAccountId": "DNR-2026-1047",
  "relatedDonationId": "DN-2026-7788",
  "sourceAccountId": "DNR-2026-1047",
  "targetAccountId": "DNR-2026-1047",
  "reason": "Penggabungan data donatur yang sama",
  "resultStatus": "SUCCESS"
}
```

Contoh di atas hanya ilustrasi struktur data, bukan kontrak API final.
