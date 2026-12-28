// Semua data usaha ada di file ini.

export const usaha = {
  nama: 'Berkah Jaya',
  kota: 'Kabupaten Semarang', // penting supaya ditemukan di Google
  whatsapp: '6285191333190',
  alamat: 'Cabean Kulon, Karang Duren, Kec. Tengaran',
  peta: 'https://www.google.com/maps/search/?api=1&query=-7.387041,110.519735',
  jam: '', // isi kalau sudah pasti, contoh: 'Senin–Sabtu, 07.00–16.00'
  logo: '/logo-bj.png',
  fotoHero: '/foto/kulit-bulat-640.webp',
  // Alamat web setelah deploy, tanpa garis miring di akhir. Contoh: 'https://lembarrasa.vercel.app'
  url: 'https://berkahjaya.rplxsata.com',
  // Kode dari Google Search Console (isi "content" pada meta google-site-verification).
  verifikasiGoogle: 'JrRytzdXTKapZ3ltcGWRcfxLs0u7syBc9KXCEV1QkmY',
  // Kalau true: Google diminta TIDAK mengindeks halaman.
  contoh: false,
}

export const konten = {
  deskripsiHero: 'Kulit dimsum buatan rumahan. Tipis, lentur, dan gampang dibentuk, untuk dapurmu atau jualanmu.',
  judulGaleri: 'Satu kulit, banyak kreasi',
  subjudulGaleri: 'jadi apa saja',
  deskripsiProduk: 'Pilih sesuai jenis dimsum yang mau kamu buat.',
  judulProduk: 'Pilih ukuran kulitmu',
  labelLumpia: 'Kami juga bikin',
  judulLumpia: 'Kulit lumpia',
  deskripsiLumpia: 'Untuk lumpia, sosis solo, dan jajanan gulung lainnya. Ukuran, isi per pak, dan harganya bisa kamu tanyakan langsung lewat WhatsApp.',
  tombolLumpia: 'Tanya harga kulit lumpia',
  judulCaraPesan: 'Cara pesan',
  judulKisah: 'Kisah Berkah Jaya',
  deskripsiKisah: 'Dari satu ide di pasar sampai dapur produksi di Tengaran.',
  judulResep: 'Coba di dapurmu.',
  deskripsiResep: 'Empat resep, tinggal pilih mau masak yang mana.',
  judulSimpan: 'Biar tetap lentur.',
  judulFaq: 'Sering ditanyakan.',
  judulFooter: 'Siap bikin',
  aksenFooter: 'dimsum?',
}

export const cerita = [
  ['Bukan sekadar kulit.', 'Ini yang menentukan dimsummu rapi atau sobek, kenyal atau keras.'],
  ['Setipis ini.', 'Tebal ± 0,6 mm. Cukup tipis supaya isiannya yang terasa, cukup kuat supaya tidak bocor.'],
  ['Diisi penuh.', 'Satu sendok makan isian di tengah. Kulitnya tetap lentur mengikuti bentuk.'],
  ['Dilipat rapi.', 'Naikkan sisinya, cubit, rapikan. Jadilah siomay.'],
  ['Dikukus hangat.', '15–20 menit, lalu siap disajikan.'],
]

export const caraPesan = [
  ['Pilih ukuran', 'Tentukan kulit bulat atau kotak sesuai dimsum yang mau dibuat.'],
  ['Kirim pesan', 'Hitung jumlahnya di kalkulator, lalu kirim lewat WhatsApp. Pesannya sudah terisi otomatis.'],
  ['Terima kulit', 'Kami balas untuk memastikan stok, ongkos kirim, dan cara bayar.'],
]

export const kisah = [
  ['Berawal dari pasar', 'Idenya muncul dari budhe yang berjualan sosis solo di pasar. Dari situ terlihat peluang: orang selalu mencari kulit yang tipis, lentur, dan mudah dibentuk untuk jajanan mereka.'],
  ['Didukung keluarga', 'Keluarga mendukung penuh. Dorongan itu bertemu dengan keinginan lama untuk punya usaha sendiri, dan jadilah Berkah Jaya.'],
  ['Mesin pertama', 'Usaha ini dirintis dari nol, pelan-pelan, sampai akhirnya bisa membeli mesin pembuat kulit sendiri. Mesinnya dipesan khusus, harganya mahal, dan pengerjaannya memakan sekitar dua bulan.'],
  ['Tetap bertahan', 'Kini tantangannya harga bahan baku yang terus naik. Kualitas kulit tetap dijaga, supaya pelanggan mendapat hasil yang sama setiap kali memesan.'],
]

export const produk = [
  { id: 'kecil', foto: 'kulit-bulat-kecil', nama: 'Kulit Bulat 7 cm', isi: 50, harga: 9000, tebal: '± 0,5 mm', cocok: 'Siomay mini', ket: 'Ukuran sekali suap, pas untuk jualan porsian.' },
  { id: 'sedang', foto: 'kulit-bulat', nama: 'Kulit Bulat 8,5 cm', isi: 40, harga: 10000, tebal: '± 0,6 mm', cocok: 'Dimsum ayam & udang', ket: 'Ukuran serbaguna, paling gampang dibentuk.', unggulan: true },
  { id: 'kotak', foto: 'kulit-kotak', nama: 'Kulit Kotak 9 cm', isi: 40, harga: 11000, tebal: '± 0,6 mm', cocok: 'Pangsit & dimsum mentai', ket: 'Bentuk kotak untuk lipatan yang lebih bervariasi.' },
]

export const proses = [
  { foto: 'tepung', potret: true, posisi: '50% 55%', judul: 'Tepung & air', teks: 'Semua berawal dari tepung, air, dan sedikit garam yang diuleni sampai kalis.' },
  { foto: 'giling', samping: true, balik: true, posisi: '38% 50%', judul: 'Digiling tipis', teks: 'Adonan digiling berulang sampai tipis, rata, dan tetap lentur.' },
  { foto: 'isi', samping: true, posisi: '50% 50%', judul: 'Diisi penuh', teks: 'Lipat, cubit, bentuk. Kulit membungkus isian dengan rapi.' },
  { foto: 'kukus', posisi: '78% 60%', judul: 'Dikukus hangat', teks: 'Lima belas sampai dua puluh menit, dimsum siap disajikan.' },
]

// Resep dan saran simpan bersifat umum. Cocokkan dengan pemilik usaha.
export const resep = [
  {
    nama: 'Dimsum ayam udang', foto: 'melipat', porsi: '40 buah', waktu: '± 60 menit', kulit: 'Kulit Bulat 8,5 cm',
    bahan: ['500 g daging ayam giling', '150 g udang cincang', '1 butir putih telur', '4 sdm tepung tapioka', '3 siung bawang putih halus', '1 sdm saus tiram', '1 sdm minyak wijen', '1 sdt garam, 1 sdt gula, ½ sdt merica', 'Wortel parut untuk hiasan'],
    langkah: [
      ['Campur isian', 'Aduk daging, udang, putih telur, dan bumbu sampai lengket. Masukkan tapioka, aduk rata.'],
      ['Dinginkan', 'Simpan adonan di kulkas 30 menit supaya mudah dibentuk.'],
      ['Isi kulit', 'Taruh 1 sendok makan isian di tengah kulit, naikkan sisinya, rapikan, beri wortel.'],
      ['Kukus', 'Olesi alas kukusan dengan minyak, lalu kukus 15–20 menit sampai isian matang.'],
    ],
  },
  {
    nama: 'Siomay ayam jamur', foto: 'siomay', porsi: '50 buah', waktu: '± 50 menit', kulit: 'Kulit Bulat 7 cm',
    bahan: ['400 g daging ayam giling', '150 g jamur cincang, peras airnya', '2 batang daun bawang iris', '1 butir telur', '5 sdm tepung tapioka', '4 siung bawang putih halus', '1 sdm kecap asin', '1 sdm minyak wijen', '1 sdt garam, ½ sdt merica'],
    langkah: [
      ['Tumis jamur', 'Tumis jamur sampai kering dan harum, lalu dinginkan supaya isian tidak berair.'],
      ['Campur isian', 'Satukan ayam, jamur, telur, daun bawang, dan bumbu. Masukkan tapioka terakhir.'],
      ['Bentuk siomay', 'Isi kulit kecil dengan 2 sendok teh adonan, biarkan bagian atasnya terbuka.'],
      ['Kukus', 'Kukus 15 menit di air yang sudah mendidih. Sajikan dengan saus sambal.'],
    ],
  },
  {
    nama: 'Dimsum sayur tahu', foto: 'isi', porsi: '40 buah', waktu: '± 45 menit', kulit: 'Kulit Bulat 8,5 cm',
    bahan: ['300 g tahu putih, peras airnya', '150 g wortel parut', '150 g kol iris halus', '100 g jagung pipil', '3 sdm tepung tapioka', '3 siung bawang putih halus', '1 sdm saus tiram', '1 sdm minyak wijen', '1 sdt garam, ½ sdt merica'],
    langkah: [
      ['Layukan sayur', 'Tumis wortel, kol, dan jagung 3 menit saja supaya masih renyah.'],
      ['Campur tahu', 'Hancurkan tahu, campur dengan sayur, bumbu, dan tapioka.'],
      ['Isi kulit', 'Taruh 1 sendok makan isian, lipat pinggirnya berlipit, tekan sampai menempel.'],
      ['Kukus', 'Kukus 12–15 menit sampai kulitnya bening.'],
    ],
  },
  {
    nama: 'Dimsum kuncup udang', foto: 'sajian', porsi: '30 buah', waktu: '± 55 menit', kulit: 'Kulit Kotak 9 cm',
    bahan: ['450 g udang kupas, cincang kasar', '100 g daging ayam giling', '1 butir putih telur', '3 sdm tepung tapioka', '2 siung bawang putih halus', '1 ruas jahe parut', '1 sdm minyak wijen', '1 sdt garam, 1 sdt gula', 'Daun bawang untuk taburan'],
    langkah: [
      ['Siapkan udang', 'Keringkan udang dengan tisu dapur, cincang kasar supaya teksturnya terasa.'],
      ['Campur isian', 'Aduk udang, ayam, putih telur, jahe, dan bumbu searah sampai lengket.'],
      ['Bentuk kuncup', 'Taruh isian di tengah kulit kotak, satukan keempat sudutnya ke atas, lalu pelintir sedikit.'],
      ['Kukus', 'Kukus 15–18 menit sampai udang berubah jingga. Tabur daun bawang.'],
    ],
  },
]

export const simpan = [
  ['Suhu ruang', 'Beberapa jam', 'Tutup dengan kain lembap supaya tidak kering.'],
  ['Kulkas', '2–3 hari', 'Bungkus rapat agar tidak menyerap bau.'],
  ['Freezer', '± 1 bulan', 'Cairkan di kulkas sebelum dipisahkan.'],
]

export const tanyaJawab = [
  ['Kenapa kulit dimsum mudah sobek?', 'Biasanya karena kering. Tutup kulit yang belum dipakai dengan kain lembap, dan biarkan kulit beku melunak dulu sebelum dipisahkan.'],
  ['Kenapa dimsum lengket di kukusan?', 'Olesi alas dengan sedikit minyak, atau alasi dengan daun pisang atau kertas kukus berlubang.'],
  ['Berapa lembar kulit untuk 100 dimsum?', 'Siapkan sekitar 105 lembar, jadi ada cadangan 5% kalau ada yang sobek. Kalkulator di halaman ini menghitungnya otomatis.'],
  ['Apakah ada kulit lumpia?', 'Ada. Untuk ukuran, isi per pak, dan harga kulit lumpia, tanyakan langsung lewat WhatsApp.'],
  ['Bagaimana cara memesan kulit dimsum?', 'Hitung kebutuhan di kalkulator, isi nama dan alamat, lalu tekan tombol pesan lewat WhatsApp.'],
]

export const pameran = [
  { foto: 'siomay', judul: 'Siomay', teks: 'Favorit untuk jualan.' },
  { foto: 'isi', judul: 'Dimsum sayur', teks: 'Isian sesukamu.' },
  { foto: 'melipat', judul: 'Lipat di rumah', teks: 'Seru dikerjakan bareng.' },
  { foto: 'sajian', judul: 'Kuncup kukus', teks: 'Lipitan di puncak.' },
  { foto: 'kukus', judul: 'Hangat disajikan', teks: 'Langsung dari kukusan.' },
]

const gantiArray = (asli, baru) => {
  if (Array.isArray(baru)) asli.splice(0, asli.length, ...baru)
}

export function snapshotKonten() {
  return JSON.parse(JSON.stringify({ usaha, konten, cerita, pameran, caraPesan, kisah, resep, simpan, tanyaJawab }))
}

export function terapkanKonten(data) {
  if (!data || typeof data !== 'object') return
  if (data.usaha) Object.assign(usaha, data.usaha)
  if (data.konten) Object.assign(konten, data.konten)
  gantiArray(cerita, data.cerita)
  gantiArray(pameran, data.pameran)
  gantiArray(caraPesan, data.caraPesan)
  gantiArray(kisah, data.kisah)
  gantiArray(resep, data.resep)
  gantiArray(simpan, data.simpan)
  gantiArray(tanyaJawab, data.tanyaJawab)
}

export function terapkanProduk(data) {
  if (!Array.isArray(data) || data.length === 0) return null
  const daftar = data
    .filter((item) => item.kategori !== 'kulit_lumpia')
    .map((item) => ({
      id: item.id,
      foto: item.foto || 'kulit-bulat',
      nama: item.nama,
      kategori: item.kategori,
      isi: Number(item.isi),
      harga: Number(item.harga),
      tebal: item.tebal || '',
      cocok: item.cocok || '',
      ket: item.ket || '',
      unggulan: Boolean(item.unggulan),
      is_available: Boolean(item.is_available),
    }))
  if (daftar.length > 0) gantiArray(produk, daftar)
  return daftar.find((item) => item.unggulan) || daftar[0] || null
}
