<div align="center">

<img src="public/logo-bj.png" alt="Logo Berkah Jaya" width="88">

# Berkah Jaya

### Kulit dimsum dan kulit lumpia dari Kabupaten Semarang

Katalog produk, kalkulator kebutuhan, pemesanan, pelacakan, dan CMS untuk membantu pelanggan serta pemilik usaha.

[**Kunjungi website**](https://berkahjaya.rplxsata.com) · [Lihat fitur](#fitur-utama) · [Dashboard admin](#login-dashboard-admin) · [Jalankan lokal](#menjalankan-proyek)

<br>

![React 19](https://img.shields.io/badge/React-19-20232a?logo=react&logoColor=61dafb)
![Vite 8](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-3D-000000?logo=threedotjs&logoColor=white)
![Laravel 13](https://img.shields.io/badge/Laravel-13-ff2d20?logo=laravel&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-Database-4479a1?logo=mysql&logoColor=white)

</div>

<br>

## Pratinjau website

<p align="center">
  <a href="https://berkahjaya.rplxsata.com">
    <img src="docs/pratinjau/beranda-dimsum.png" alt="Beranda Berkah Jaya dengan visual dimsum kukus" width="100%">
  </a>
  <br>
  <strong>Beranda — produk dan cerita usaha ditampilkan dengan visual 3D.</strong>
</p>

<br>

<p align="center">
  <img src="docs/pratinjau/galeri-kreasi.png" alt="Galeri kreasi olahan kulit Berkah Jaya" width="100%">
  <br>
  <strong>Galeri kreasi — inspirasi olahan kulit dimsum dan lumpia.</strong>
</p>

<p align="center">
  <a href="https://berkahjaya.rplxsata.com">Buka website</a> ·
  <a href="https://api.berkahjaya.rplxsata.com/api/products">Lihat API katalog</a>
</p>

## Tentang proyek

Berkah Jaya adalah usaha rumahan di Kabupaten Semarang yang memproduksi kulit dimsum dan kulit lumpia. Website ini dibuat agar pelanggan lebih mudah mengenal produk, menghitung kebutuhan, memesan, dan melacak pesanan. Pemilik dapat mengelola produk serta informasi website lewat dashboard admin.

Tim melakukan observasi ke Berkah Jaya pada **15 Desember 2026** untuk menggali cerita usaha, varian dan harga produk, serta proses produksinya. Pemilik menekankan bahwa lembar kulit dibuat dengan menjaga kebersihan dan kualitas, menggunakan mesin produksi, dengan harga yang tetap terjangkau. Hasil observasi menjadi bahan untuk menyusun konten website.

## Fitur utama

| Untuk siapa | Fitur |
| --- | --- |
| **Pelanggan** | Melihat katalog dan harga, menghitung kebutuhan, mengirim pesanan, memperoleh kode pesanan, membuka pratinjau struk, mencetak atau menyimpan PDF, dan melacak statusnya. |
| **Calon reseller** | Mengirim informasi usaha, kontak, kota, dan perkiraan kebutuhan produk melalui formulir kemitraan. |
| **Pemilik usaha** | Mengelola produk, harga, foto, stok, pesanan, pengajuan reseller, dan konten website melalui CMS. |

Website juga menyediakan resep, tips penyimpanan, FAQ, beberapa pilihan tema, serta animasi Three.js. Layout dirancang untuk desktop, tablet, dan ponsel.

## Login dashboard admin

Buka [halaman admin](https://berkahjaya.rplxsata.com/#/admin). Akun admin dibuat dari nilai `ADMIN_EMAIL` dan `ADMIN_PASSWORD` di `backend/.env`; tidak ada akun atau password default. Password harus berisi minimal 16 karakter.

Kredensial tidak dicantumkan di README karena repository dapat dilihat publik. Jika akun belum dibuat atau perlu diperbarui, isi variabel tersebut di `.env`, lalu jalankan `php artisan db:seed --class=AdminUserSeeder --force` dari folder backend.

### Tim

| Peran | Nama |
| --- | --- |
| Ketua | Rizky Mustafa Afrino |
| Anggota | Ali Hafizh Adika |
| Guru pembimbing | Imam Muthohar, S.Pd.Kom |
| Sekolah | SMK Negeri Tengaran |

### Pratinjau dan cetak struk

Setelah pesanan disimpan, pelanggan dapat membuka **Pratinjau Cetak** untuk melihat kode, rincian produk, dan total. Tombol **Cetak / Simpan PDF** membuka dialog cetak browser. Struk menggunakan desain dengan logo Berkah Jaya dan ilustrasi kukusan.

## Teknologi dan arsitektur

| Bagian | Teknologi |
| --- | --- |
| Frontend | React 19, Vite, Tailwind CSS 4, Three.js |
| Backend | Laravel 13, PHP 8.4.1+, Laravel Sanctum |
| Database | MySQL |
| Komunikasi | REST API dengan JSON |

```mermaid
flowchart LR
  P[Pelanggan] --> FE[Frontend React]
  ADM[Admin] --> FE
  FE -->|REST API · JSON| API[Laravel API]
  API --> DB[(MySQL)]
  ADM -->|Sanctum| API
```

## Menjalankan proyek

Siapkan Node.js, PHP 8.4.1 atau lebih baru, Composer, dan MySQL.

<details>
<summary><strong>Backend Laravel</strong></summary>

```bash
cd backend
composer install
```

Salin `.env.example` menjadi `.env`. Isi koneksi MySQL lokal dan `ADMIN_NAME`, `ADMIN_EMAIL`, serta `ADMIN_PASSWORD`. Gunakan password admin minimal 16 karakter.

```bash
php artisan key:generate
php artisan migrate --seed
php artisan serve
```

API berjalan di `http://127.0.0.1:8000`. `DatabaseSeeder` menyiapkan katalog dan akun admin menggunakan nilai `ADMIN_*` dari `.env`.

Untuk mengisi ulang katalog lokal secara terpisah:

```bash
php artisan db:seed --class=ProductSeeder
```

Menjalankan seeder produk lagi akan mengembalikan empat produk ke nilai yang tercatat di seeder.

</details>

<details>
<summary><strong>Frontend React</strong></summary>

Di folder utama proyek, salin `.env.example` menjadi `.env` dan atur URL API lokal:

```env
VITE_API_URL=http://127.0.0.1:8000/api
```

Lalu jalankan:

```bash
npm install
npm run dev
```

Buka alamat yang ditampilkan Vite, biasanya `http://localhost:5173`. Untuk build produksi:

```bash
npm run build
```

Hasil build ada di folder `dist/`.

</details>

## API

| Metode | Endpoint | Kegunaan |
| --- | --- | --- |
| `GET` | `/api/products` | Membaca katalog publik |
| `POST` | `/api/orders` | Membuat pesanan |
| `GET` | `/api/orders/track/{code}` | Melacak pesanan |
| `POST` | `/api/reseller-inquiries` | Mengirim pengajuan reseller |
| `POST` | `/api/admin/login` | Login admin |
| `GET`, `PUT` | `/api/admin/site-content` | Membaca dan menyimpan konten CMS |
| `POST` | `/api/admin/site-content/image` | Mengunggah foto CMS atau produk |
| `GET`, `POST` | `/api/admin/products` | Membaca dan menambah produk |
| `PUT`, `DELETE` | `/api/admin/products/{id}` | Mengubah atau menghapus produk |
| `GET` | `/api/admin/orders` | Membaca pesanan di dashboard |
| `PATCH` | `/api/admin/orders/{id}/status` | Memperbarui status pesanan |
| `GET` | `/api/admin/reseller-inquiries` | Membaca pengajuan reseller |

Endpoint admin dilindungi Laravel Sanctum. Route lengkap tersedia di [`backend/routes/api.php`](backend/routes/api.php).

## Deployment hPanel

<details>
<summary><strong>Frontend</strong></summary>

1. Atur `VITE_API_URL` ke URL API HTTPS, misalnya `https://api.berkahjaya.rplxsata.com/api`.
2. Jalankan `npm run build` dari folder utama proyek.
3. Unggah **isi folder `dist/`** ke `public_html` domain utama.
4. Jika URL API berubah, build ulang sebelum mengunggah.

</details>

<details>
<summary><strong>Backend</strong></summary>

1. Unggah aplikasi Laravel ke folder API. File `artisan`, `app/`, `bootstrap/`, `config/`, dan `vendor/` berada di root aplikasi.
2. Simpan `.env` di server dan atur database, URL API, `FRONTEND_URL`, serta `APP_DEBUG=false`.
3. Arahkan document root ke folder `public/` Laravel atau gunakan front controller yang disiapkan untuk hosting.
4. Pastikan `storage/` dan `bootstrap/cache/` bisa ditulis oleh PHP.
5. Untuk perubahan kode, jalankan `php artisan optimize:clear` dari direktori yang berisi `artisan`. Jalankan migration hanya jika ada migrasi baru.

Jangan jalankan `DatabaseSeeder` di database produksi jika tidak ingin nilai produk disetel ulang.

</details>

## Kredit aset

| Aset | Kreator / sumber | Lisensi |
| --- | --- | --- |
| Daun bawang | HungryHuy / Huy Vu — [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Finely_chopped_green_onion_on_cutting_board.jpg), [post asli](https://www.hungryhuy.com/vietnamese-scallions-oil-garnish-recipe-cach-lam-mo-hanh/) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| Cabai | qoo monster — [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Sliced_red_chillis_in_soy.jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| Wortel | Sunny Bunny — [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Slices_of_carrot.jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| Kulit bulat | 褒忠國中 雲端網 — [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Dumpling_wrappers_at_a_culinary_class_in_Baozhong_Junior_High_School_2014-10-31.jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| Kulit pangsit | Susan Slater — [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Wonton_wrapper.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/); foto dipotong dan warnanya diolah |

Logo Berkah Jaya adalah aset usaha. Foto yang diunggah lewat dashboard disimpan di server dan tidak disertakan di repository. Daftar paket dan font ada di `package.json` dan `backend/composer.json`.

## Keamanan

- Jangan commit `.env`, `APP_KEY`, token admin, atau password database.
- Gunakan HTTPS, password admin kuat, dan `APP_DEBUG=false` di produksi.
- Endpoint pesanan, pelacakan, pengajuan reseller, dan login memiliki pembatasan request.
- Pelacakan publik memakai kode pesanan; data pribadi pelanggan hanya tersedia di panel admin.

## Proses pengembangan

Proyek dikembangkan bertahap: menggali kebutuhan UMKM, membuat katalog dan pemesanan, menambahkan API serta panel admin, lalu memperbaiki UI dan validasi berdasarkan pengujian. AI membantu eksplorasi ide dan debugging; keputusan fitur dan pemeriksaan hasil dilakukan oleh tim.
