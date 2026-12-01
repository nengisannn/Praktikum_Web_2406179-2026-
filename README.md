# Praktikum Web - Modul 8

Proyek Next.js 16 dengan registrasi mahasiswa, login, session cookie, dashboard, dan halaman profil terproteksi.

## Persiapan

1. Pastikan Laragon dan MySQL berjalan.
2. Buat database bernama `db_praktikum_modul8` melalui HeidiSQL.
3. Salin `.env.example` menjadi `.env`, lalu sesuaikan `DATABASE_URL`.
4. Buka terminal pada folder proyek dan jalankan:

```bash
npm install
npx prisma db push
npx prisma generate
npm run dev
```

5. Buka `http://localhost:3000`, buat akun melalui menu Registrasi Akun, lalu login.
6. Setelah login, buka dashboard dan pilih **Lihat Profil Saya**.

## Fitur yang ditambahkan

- Kolom `nim` bertipe `String?` pada model `User`.
- Form registrasi menerima NIM secara opsional dan menyimpannya ke MySQL.
- Session login menyimpan NIM agar dapat ditampilkan di profil.
- Halaman `/dashboard/profile` membaca data dari cookie `praktikum_session`.
- `proxy.ts` melindungi seluruh rute `/dashboard`, termasuk `/dashboard/profile`.
- `.env.example` menyediakan template `DATABASE_URL`, `APP_NAME`, dan `SESSION_SECRET`.

## Catatan

File `.env.example` hanya template. Jangan mengunggah file `.env` yang berisi kredensial asli ke GitHub.
