# Berkah Jaya

Website katalog dan pemesanan produk Berkah Jaya, usaha rumahan yang menjual kulit dimsum dan kulit lumpia. Proyek ini berisi frontend React dan API Laravel yang terpisah.

## Fitur

- Beranda berisi profil usaha, katalog, resep, tips penyimpanan, FAQ, dan kalkulator kebutuhan kulit.
- Pemesanan produk, ringkasan/struk, serta tautan konfirmasi melalui WhatsApp.
- Pelacakan pesanan menggunakan kode pesanan.
- Pengajuan reseller.
- Panel admin untuk mengelola produk dan stok, memperbarui status pesanan, serta meninjau pengajuan reseller.
- Tampilan responsif dan pilihan tema.

## Teknologi

- Frontend: React 19, Vite, Tailwind CSS 4, Three.js.
- Backend: Laravel 13, PHP 8.4.1 atau lebih baru, MySQL, Laravel Sanctum.
- Frontend mengakses backend melalui REST API JSON.

## Struktur proyek

```text
.
├── src/                 # aplikasi React
├── public/              # aset statis frontend
├── dist/                # hasil build frontend (dibuat saat build)
├── backend/             # aplikasi Laravel dan API
└── README.md
```

## Menjalankan di komputer lokal

### 1. Siapkan backend

Pastikan PHP 8.4.1+, Composer, dan MySQL tersedia. Dari folder proyek:

```bash
cd backend
composer install
```

Salin `backend/.env.example` menjadi `backend/.env`, lalu isi koneksi database lokal. Buat database kosong dengan nama yang sama seperti `DB_DATABASE`, kemudian jalankan:

```bash
php artisan key:generate
php artisan migrate --seed
php artisan serve
```

API lokal berjalan di `http://127.0.0.1:8000`. Seeder menyiapkan data produk awal dan akun admin untuk penggunaan lokal. Kredensial awal didefinisikan di `backend/database/seeders/DatabaseSeeder.php`; jangan memakai password awal untuk situs publik.

### 2. Siapkan frontend

Buka terminal kedua di folder utama proyek. Buat `.env` lokal dari `.env.example` dan pastikan `VITE_API_URL` menunjuk ke API lokal:

```env
VITE_API_URL=http://127.0.0.1:8000/api
```

Lalu jalankan:

```bash
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan Vite (biasanya `http://localhost:5173`). Untuk membuat file siap hosting:

```bash
npm run build
```

Hasil frontend ada di `dist/`.

## Endpoint API utama

| Metode | Endpoint | Kegunaan |
| --- | --- | --- |
| `GET` | `/api/products` | Daftar produk publik |
| `POST` | `/api/orders` | Membuat pesanan |
| `GET` | `/api/orders/track/{code}` | Melacak pesanan |
| `POST` | `/api/reseller-inquiries` | Mengirim pengajuan reseller |
| `POST` | `/api/admin/login` | Login admin |
| `GET` | `/api/admin/products` | Daftar produk admin (token) |
| `POST` | `/api/admin/products` | Menambah produk (token) |
| `PUT` | `/api/admin/products/{id}` | Mengubah produk (token) |
| `DELETE` | `/api/admin/products/{id}` | Menghapus produk (token) |
| `GET` | `/api/admin/orders` | Daftar pesanan admin (token) |
| `PATCH` | `/api/admin/orders/{id}/status` | Memperbarui status pesanan (token) |
| `GET` | `/api/admin/reseller-inquiries` | Daftar inquiry reseller (token) |

Endpoint admin lain dan detail validasi tersedia di `backend/routes/api.php` serta controller pada `backend/app/Http/Controllers/Api/`.

## Deployment

### Frontend

1. Atur `VITE_API_URL` ke alamat API HTTPS, misalnya `https://api.berkahjaya.rplxsata.com/api`.
2. Jalankan `npm run build`.
3. Unggah **isi folder `dist/`** ke document root domain frontend, misalnya `public_html`.
4. Pastikan hosting melayani HTTPS dan fallback SPA diarahkan ke `index.html` bila diperlukan.

`VITE_API_URL` dibaca saat proses build. Jika alamat API diubah, build ulang lalu unggah `dist/` terbaru.

### Backend Laravel

1. Gunakan PHP 8.4.1 atau lebih baru, lalu unggah source backend dan dependensi Composer ke hosting.
2. Arahkan document root subdomain API ke `backend/public` bila panel hosting mendukungnya. Folder `app`, `vendor`, `.env`, dan file internal Laravel tidak boleh menjadi folder publik.
3. Siapkan `.env` produksi di server dengan `APP_ENV=production`, `APP_DEBUG=false`, `APP_URL` HTTPS, kredensial database yang benar, dan `FRONTEND_URL` domain frontend.
4. Jangan menaruh `.env` di repository atau membagikan nilainya. Buat `APP_KEY` di server jika belum ada.
5. Jalankan migrasi dengan `php artisan migrate --force`, kemudian bersihkan cache konfigurasi setelah `.env` diperbarui:

   ```bash
   php artisan config:clear
   php artisan config:cache
   ```

6. Pastikan `storage/` dan `bootstrap/cache/` dapat ditulis oleh PHP. Jangan jalankan seeder produksi tanpa mengganti password admin awal.
7. Cek `https://api.berkahjaya.rplxsata.com/api/products` dan coba alur pesanan, pelacakan, login admin, pengelolaan katalog, serta pengajuan reseller.

## Catatan keamanan

- Jangan commit atau mengirim isi `.env`, token admin, `APP_KEY`, maupun password database.
- Gunakan HTTPS untuk frontend dan API.
- Gunakan password admin unik dan kuat di hosting.
- Biarkan `APP_DEBUG=false` di produksi.
- Setelah ada perubahan backend, deploy file backend yang berubah; setelah perubahan frontend atau URL API, build ulang dan unggah `dist/`.
