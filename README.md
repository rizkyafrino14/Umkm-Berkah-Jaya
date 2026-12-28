# Berkah Jaya

Website katalog dan pemesanan produk Berkah Jaya, usaha rumahan yang menjual kulit dimsum dan kulit lumpia. Proyek ini berisi frontend React dan API Laravel yang terpisah.

## Observasi UMKM

Pada 15 Desember 2026, tim melakukan observasi langsung ke Berkah Jaya untuk menggali informasi usaha secara lebih lengkap. Observasi ini mencakup cerita berdirinya usaha, jenis produk, harga tiap varian, serta proses produksi. Informasi tersebut menjadi bahan untuk menyusun isi katalog dan merancang fitur website agar sesuai dengan kebutuhan usaha.

Pemilik Berkah Jaya menjelaskan bahwa setiap lembar kulit diproduksi dengan menjaga kebersihan dan sterilitas. Produksi menggunakan mesin modern, dengan kualitas yang dijaga dan harga yang tetap terjangkau bagi pelanggan.

## Fitur

- Beranda berisi profil usaha, katalog, resep, tips penyimpanan, FAQ, dan kalkulator kebutuhan kulit.
- Pemesanan produk, ringkasan/struk, serta tautan konfirmasi melalui WhatsApp.
- Pelacakan pesanan menggunakan kode pesanan.
- Pengajuan reseller.
- Panel admin untuk mengelola produk dan stok, memperbarui status pesanan, serta meninjau pengajuan reseller.
- Tampilan responsif dan empat pilihan tema: Kopi Espresso, Krem & Kopi, Kertas & Terracotta, serta Gading & Daun Pisang.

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

Isi juga `ADMIN_NAME`, `ADMIN_EMAIL`, dan `ADMIN_PASSWORD` di `.env`. Password admin wajib minimal 16 karakter. Tidak ada lagi kredensial admin bawaan di source code.

```bash
php artisan key:generate
php artisan migrate --seed
php artisan serve
```

API lokal berjalan di `http://127.0.0.1:8000`. Seeder menyiapkan data produk awal dan membuat atau memperbarui akun admin dari nilai `ADMIN_*` di `.env`.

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
| `GET` | `/api/site-content` | Konten publik untuk website |
| `GET` | `/api/admin/me` | Memeriksa sesi admin (token) |
| `POST` | `/api/admin/logout` | Keluar dari panel admin (token) |
| `GET` | `/api/admin/site-content` | Membaca konten CMS (token) |
| `PUT` | `/api/admin/site-content` | Menyimpan konten CMS (token) |
| `POST` | `/api/admin/site-content/logo` | Mengunggah logo (token) |
| `POST` | `/api/admin/site-content/image` | Mengunggah foto ter-crop sesuai jenis konten (token) |
| `GET` | `/api/admin/products` | Daftar produk admin (token) |
| `POST` | `/api/admin/products` | Menambah produk (token) |
| `PUT` | `/api/admin/products/{id}` | Mengubah produk (token) |
| `DELETE` | `/api/admin/products/{id}` | Menghapus produk (token) |
| `GET` | `/api/admin/orders` | Daftar pesanan admin (token) |
| `PATCH` | `/api/admin/orders/{id}/status` | Memperbarui status pesanan (token) |
| `GET` | `/api/admin/reseller-inquiries` | Daftar inquiry reseller (token) |
| `PATCH` | `/api/admin/reseller-inquiries/{id}/status` | Memperbarui status calon reseller (token) |

Endpoint admin lain dan detail validasi tersedia di `backend/routes/api.php` serta controller pada `backend/app/Http/Controllers/Api/`.

Panel CMS mengelompokkan konten usaha, halaman, resep, dan FAQ. Foto menerima JPG, PNG, atau WebP; editor menyediakan crop sebelum unggah. Logo berbentuk persegi, foto hero persegi, galeri rasio 4:5, dan foto resep rasio 4:3. Migrasi `site_settings` harus dijalankan sebelum endpoint konten dipakai.

## Kesesuaian dengan penilaian VibeIT

E-GuideBook memberi bobot pada lima aspek berikut. Tabel ini menjelaskan bagian proyek yang bisa ditunjukkan saat demo; tabel ini bukan prediksi nilai juri.

| Aspek | Bobot | Bagian proyek yang ditunjukkan |
| --- | ---: | --- |
| Kesesuaian tema dan ide | 15% | Website berfokus pada UMKM Berkah Jaya, cerita usaha, katalog kulit dimsum dan lumpia, serta jalur pemesanan. |
| Fungsionalitas | 25% | Katalog, kalkulator, pemesanan, struk, pelacakan, pengajuan reseller, autentikasi admin, CMS, pengelolaan produk dan status. |
| UI/UX Design | 15% | Empat tema, navigasi dan interaksi, layout responsif, halaman admin yang dikelompokkan, dan penanganan scroll di adegan animasi. |
| Kreativitas dan inovasi | 25% | Animasi Three.js, alur pemesanan khusus produk UMKM, kalkulator kebutuhan, dan konten edukasi resep serta penyimpanan. |
| Implementasi VibeCoding | 20% | README mencatat brief, iterasi, keputusan yang diterima atau ditolak, dan perbaikan yang dipicu oleh temuan penggunaan. |

## Materi yang diminta panitia

Bagian ini menjadi daftar cek untuk pengumpulan lomba. Isi identitas tim, poster, video, dan surat pernyataan dengan data asli sebelum mengirim formulir.

- [ ] Poster PDF maksimal 10 MB, dengan logo UII dan sekolah, foto serta nama anggota, nama tim dan sekolah, QR menuju repo publik ini, dan QR menuju video demo YouTube.
- [ ] Video YouTube berdurasi 3–5 menit. Pembuka menampilkan identitas tim, anggota, sekolah, dan logo; isi menjelaskan karya lalu mendemokan alur website secara lengkap.
- [ ] Repositori GitHub berstatus publik. Deskripsi dan URL repo sama dengan yang ditulis pada poster.
- [ ] Surat pernyataan diisi lengkap untuk keaslian karya, penggunaan AI, anti-plagiarisme, dan kesediaan hadir di Informatics Expo UII 2026.
- [ ] Pastikan poster, video, dan repo dapat dibuka tanpa permintaan akses serta menyebut proyek yang sama.

Untuk video demo, prioritaskan alur pengunjung dari melihat produk sampai membuat dan melacak pesanan, lalu tunjukkan login admin, pengelolaan katalog, dan perubahan konten melalui CMS. Jelaskan proses vibe coding menggunakan riwayat prompt yang benar-benar dipakai dan keputusan tim, termasuk saran AI yang ditolak.

## Kredit aset pihak ketiga

Kredit ringkas juga ditampilkan di footer website. Tautan sumber dan lisensi yang tercatat untuk aset foto:

| Aset | Kreator | Sumber | Lisensi |
| --- | --- | --- | --- |
| Daun bawang | HungryHuy / Huy Vu | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Finely_chopped_green_onion_on_cutting_board.jpg), [post asli](https://www.hungryhuy.com/vietnamese-scallions-oil-garnish-recipe-cach-lam-mo-hanh/) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| Cabai | qoo monster | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Sliced_red_chillis_in_soy.jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| Wortel | Sunny Bunny | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Slices_of_carrot.jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| Kulit bulat | 褒忠國中 雲端網 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Dumpling_wrappers_at_a_culinary_class_in_Baozhong_Junior_High_School_2014-10-31.jpg) | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| Kulit pangsit | Susan Slater | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Wonton_wrapper.jpg) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/); foto dipotong dan warnanya diolah untuk tekstur visual. |

Font dan paket perangkat lunak tercantum pada `package.json` dan `backend/composer.json`. Logo Berkah Jaya merupakan aset usaha; foto unggahan admin disimpan di server dan dikecualikan dari Git.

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

6. Pastikan `storage/` dan `bootstrap/cache/` dapat ditulis oleh PHP. Hindari menjalankan `DatabaseSeeder` di produksi jika tidak ingin data katalog diatur ulang ke nilai seeder.
7. Buat atau rotasi akun admin dengan mengisi `ADMIN_NAME`, `ADMIN_EMAIL`, dan password unik minimal 16 karakter di `.env`, lalu jalankan `php artisan config:clear` dan `php artisan db:seed --class=AdminUserSeeder --force`. Setelah itu jalankan kembali `php artisan config:cache`. Seeder admin ini tidak mengubah katalog produk.
8. Cek `https://api.berkahjaya.rplxsata.com/api/products` dan coba alur pesanan, pelacakan, login admin, pengelolaan katalog, serta pengajuan reseller.

## Catatan keamanan

- Jangan commit atau mengirim isi `.env`, token admin, `APP_KEY`, maupun password database.
- Gunakan HTTPS untuk frontend dan API.
- Gunakan password admin unik dan kuat di hosting.
- Biarkan `APP_DEBUG=false` di produksi.
- Kode pesanan baru memakai nilai acak. Endpoint pelacakan publik hanya mengembalikan kode, produk, jumlah, total, status, dan waktu; nama serta alamat pemesan tetap hanya tersedia di panel admin.
- Endpoint pesanan, pelacakan, inquiry reseller, dan login memiliki batas permintaan per menit.
- Setelah ada perubahan backend, deploy file backend yang berubah; setelah perubahan frontend atau URL API, build ulang dan unggah `dist/`.

## Catatan proses VibeCoding

Pengembangan dilakukan bertahap dengan bantuan AI untuk mengeksplorasi kebutuhan backend UMKM, memahami struktur React dan Laravel, mendiagnosis deployment API, serta menyempurnakan alur katalog dan pesanan. Keputusan fitur dan penerimaan hasil tetap ditinjau bersama pemilik proyek.

| Tahap | Yang dikerjakan | Cara memeriksa hasil |
| --- | --- | --- |
| Perencanaan | Menentukan kebutuhan katalog, order, pelacakan, reseller, dan dashboard admin | Mencocokkan fitur dengan kebutuhan usaha |
| Implementasi | Menghubungkan halaman React ke endpoint Laravel dan database | Membuka katalog API dan mencoba alur pada browser |
| Debugging | Melacak kegagalan deploy, versi PHP, koneksi database, serta kasus edit-hapus produk | Membaca pesan error dan memeriksa hasil endpoint |
| Iterasi | Membatasi data pribadi pada pelacakan, mengacak kode baru, dan menghapus kredensial bawaan | Review source, build frontend, lalu cek endpoint dan halaman live |

### Pemeriksaan bug scroll animasi dan menu tema

Pada iterasi sebelumnya, halaman pernah terasa terkunci di adegan dimsum yang sedang dikukus. Hal serupa juga dilaporkan saat menu tema dibuka. Pemeriksaan pada situs live menunjukkan halaman dapat digulir melewati adegan “Dikukus hangat” menuju bagian “Satu kulit, banyak kreasi”. Di layar sentuh, swipe singkat pada adegan maju atau mundur satu langkah; menahan jari tidak memicu perpindahan adegan. `overflow-hidden` membatasi isi visual di viewport, sedangkan tinggi section tetap menyediakan jarak scroll halaman.

### Prompt awal yang digunakan di Claude Code

Berikut brief awal yang dibuat untuk mengarahkan pembuatan website. Prompt ini meminta sedikitnya tiga tema; implementasi saat ini menyediakan empat.

```text
Please create a landing page for "UMKM Berkah Jaya," a business specializing in the production of *lumpia* (spring roll) wrappers and *dim sum*, following the specifications provided in the e-guidebook. The website should incorporate animations created using Three.js. The technology stack is as follows:
Frontend: React 19, Vite, Tailwind CSS 4, and Three.js.
Backend: Laravel 13, PHP 8.4.1 (or newer), MySQL, and Laravel Sanctum.
The frontend must interact with the backend via a JSON-based REST API.
Additionally, please source appropriate assets that align with the chosen theme, ensuring that the original creator/source is credited for each. All features must be fully functional as intended. Please provide at least three different theme options for the website so that I may choose the one I prefer.
```

### Prompt lanjutan untuk UI, responsivitas, dan SEO

Berikut bagian prompt lanjutan yang dibagikan untuk perbaikan UI, responsivitas, dan SEO.

```text
Overall, it’s still in very poor shape. You need to improve it—pay close attention to the UI and ensure it’s fully responsive across different devices, such as mobile phones and tablets. Also, consider SEO so that it appears on the first page of Google search results; you could use third-party tools to help streamline the SEO process. In short, you need a complete UI overhaul. Make the images look more realistic, and provide more detailed information.
```

### Prompt ke-3 untuk aksen visual

```text
Tambahkan aksen berupa irisan cabai dan sayuran lain yang sesuai dengan tema dim sum, agar halaman tidak terlihat kosong.
```

### Saran AI yang tidak dipakai

AI menyarankan agar semua gambar dibuat menjadi animasi. Saran tersebut ditolak karena tim ingin foto produk tetap terlihat nyata dan informasi visual produk lebih mudah dipercaya. Animasi dipakai sebagai aksen pada bagian tertentu, bukan menggantikan seluruh foto.

### Iterasi dashboard dan CMS

Setelah prompt awal, arahan berikutnya meminta dashboard admin yang sederhana, responsif di desktop, tablet, ponsel, dan perangkat lipat, lalu diperjelas menjadi panel yang mudah dicari dengan pola navigasi seperti Filament. Konten yang bisa berubah—identitas usaha, nomor telepon, logo, cerita, foto, resep, dan FAQ—dikelompokkan seperti CMS. Untuk foto, arahan meminta batas jenis dan rasio serta crop langsung sebelum unggah. Hasilnya berupa kelompok menu CMS, editor crop, validasi unggahan, dan tabel admin yang beralih menjadi kartu di layar sempit.

### Cara memeriksa hasil

- Jalankan frontend lokal dengan `npm run dev`, lalu buka tampilan utama dan panel admin di desktop serta ukuran layar kecil.
- Jalankan `npm run build` untuk membuat keluaran frontend dan metadata crawl yang disiapkan proyek (`robots.txt` dan `sitemap.xml`). Pastikan URL usaha di pengaturan konten sudah benar sebelum build.
- Jalankan migrasi Laravel sebelum mencoba API konten, lalu cek katalog publik, pemesanan, pelacakan, reseller, dan alur login admin pada lingkungan yang memakai database.
- Untuk demo lomba, tampilkan alur dari sudut pandang pelanggan dan pengelola. README dan riwayat commit membantu menjelaskan iterasi, sementara juri tetap menilai berdasarkan karya yang diserahkan dan ketentuan panitia.
