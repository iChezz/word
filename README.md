# Lensa Newsroom

Website berita editorial dengan pengalaman publik, ruang pembaca, dan newsroom admin. Aplikasi menggunakan React, Netlify Identity, Netlify Functions, serta Netlify Database dengan Drizzle ORM.

## Fitur

- Beranda berita, kanal, pencarian, artikel detail, dan tampilan responsif.
- Registrasi serta login pembaca melalui Netlify Identity.
- Dashboard pembaca untuk menyimpan dan menghapus koleksi berita.
- Dashboard admin untuk statistik, daftar artikel, pembuatan, penyuntingan, penerbitan, dan penghapusan berita.
- Data awal berisi lima kanal dan enam artikel contoh.

## Menjalankan lokal

```bash
npm install
/opt/buildhome/node-deps/node_modules/.bin/netlify dev --port 8889
```

Buka `http://localhost:8889`. Netlify Dev diperlukan agar Identity, Functions, dan Database tersedia bersama aplikasi.

## Menetapkan admin

Daftarkan pengguna, lalu buka **Project configuration → Identity → Users** pada Netlify. Tambahkan role `admin` pada pengguna yang menjadi pengelola newsroom. Role diperiksa kembali di setiap endpoint admin sehingga operasi tulis tidak hanya dilindungi dari sisi antarmuka.

## Struktur utama

- `src/` — antarmuka publik, autentikasi, dashboard user, dan dashboard admin.
- `netlify/functions/` — API artikel, kategori, bookmark, serta statistik admin.
- `db/schema.ts` — skema sumber Netlify Database.
- `netlify/database/migrations/` — migrasi dan data awal yang diterapkan saat deploy.
