// Adegan 3D: selembar kulit dimsum yang diisi, dilipat, lalu dikukus.
import * as THREE from 'three'

const R = 1.4 // jari-jari kulit
const DASAR = 0.55 // bagian tengah yang tetap datar saat dilipat
const TEBAL = 0.035
const RING = 36
const SISI = 168

const batas = (n) => Math.min(Math.max(n, 0), 1)
const halus = (t) => t * t * (3 - 2 * t)
const campur = (a, b, t) => a + (b - a) * t

// Keadaan benda di tiap adegan (indeks = nomor adegan).
const KUNCI = [
  { miring: 56, putar: 0, x: 1.75, y: -0.2, skala: 1.15, lipat: 0, isi: 0, kukus: 0 },
  { miring: 48, putar: 0.9, x: 0, y: -0.05, skala: 1.1, lipat: 0, isi: 0, kukus: 0 },
  { miring: -13, putar: 1.9, x: 0, y: -0.35, skala: 1.25, lipat: 0, isi: 0, kukus: 0 },
  { miring: 34, putar: 2.7, x: 1.05, y: -0.3, skala: 1.05, lipat: 0, isi: 1, kukus: 0 },
  { miring: 10, putar: 4.2, x: -1.15, y: -0.5, skala: 1.3, lipat: 1, isi: 1, kukus: 0 },
  { miring: 12, putar: 5.2, x: 0.95, y: -0.45, skala: 0.7, lipat: 1, isi: 1, kukus: 1 },
]

function keadaan(s) {
  const i = Math.min(Math.floor(s), KUNCI.length - 2)
  // Tahan sebentar di tiap adegan, lalu berpindah dengan mulus.
  const t = halus(batas((s - i - 0.2) / 0.7))
  const k = {}
  for (const n in KUNCI[0]) k[n] = campur(KUNCI[i][n], KUNCI[i + 1][n], t)
  return k
}

const acak = (i) => {
  const v = Math.sin(i * 127.1 + 11.7) * 43758.5453
  return v - Math.floor(v)
}

// Tekstur dibuat lewat kanvas, jadi tidak perlu file gambar.
function tekstur(ukuran, dasar, lapisan) {
  const c = document.createElement('canvas')
  c.width = c.height = ukuran
  const g = c.getContext('2d')
  g.fillStyle = dasar
  g.fillRect(0, 0, ukuran, ukuran)
  let n = 0
  for (const [jumlah, warna, min, max, alfa] of lapisan) {
    g.fillStyle = warna
    for (let i = 0; i < jumlah; i++) {
      g.globalAlpha = alfa * (0.4 + acak(n++) * 0.6)
      g.beginPath()
      g.arc(acak(n++) * ukuran, acak(n++) * ukuran, min + acak(n++) ** 3 * (max - min), 0, Math.PI * 2)
      g.fill()
    }
  }
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  return t
}

function lembut(warna) {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const g = c.getContext('2d')
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64)
  r.addColorStop(0, `rgba(${warna},1)`)
  r.addColorStop(0.5, `rgba(${warna},0.35)`)
  r.addColorStop(1, `rgba(${warna},0)`)
  g.fillStyle = r
  g.fillRect(0, 0, 128, 128)
  return new THREE.CanvasTexture(c)
}

// Geometri kulit: permukaan atas, bawah, dan tepi. Bentuknya dihitung ulang saat dilipat.
function buatKulit() {
  const titik = (RING + 1) * (SISI + 1)
  const posisi = new Float32Array(titik * 2 * 3)
  const uv = new Float32Array(titik * 2 * 2)
  const indeks = []
  const id = (lapis, r, s) => lapis * titik + r * (SISI + 1) + s
  for (let lapis = 0; lapis < 2; lapis++) {
    for (let r = 0; r <= RING; r++) {
      for (let s = 0; s <= SISI; s++) {
        const a = (s / SISI) * Math.PI * 2
        uv.set([0.5 + (Math.cos(a) * r) / RING / 2, 0.5 + (Math.sin(a) * r) / RING / 2], id(lapis, r, s) * 2)
        if (r < RING && s < SISI) {
          const [p, q, t, u] = [id(lapis, r, s), id(lapis, r, s + 1), id(lapis, r + 1, s), id(lapis, r + 1, s + 1)]
          if (lapis === 0) indeks.push(p, q, t, q, u, t)
          else indeks.push(p, t, q, q, t, u)
        }
      }
    }
  }
  for (let s = 0; s < SISI; s++) {
    const [p, q, t, u] = [id(0, RING, s), id(0, RING, s + 1), id(1, RING, s), id(1, RING, s + 1)]
    indeks.push(p, q, t, q, u, t)
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(posisi, 3))
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2))
  geo.setIndex(indeks)

  const bentuk = (lipat) => {
    let jari = 0
    let tinggi = 0
    const panjang = R / RING
    for (let r = 0; r <= RING; r++) {
      const u = r / RING
      const naik = halus(batas((u - DASAR) / 0.2))
      const sudut = lipat * 1.42 * naik
      if (r > 0) {
        jari += Math.cos(sudut) * panjang
        tinggi += Math.sin(sudut) * panjang
      }
      const dinding = batas((u - DASAR) / (1 - DASAR))
      for (let s = 0; s <= SISI; s++) {
        const a = (s / SISI) * Math.PI * 2
        const lipit = Math.sin(a * 16) * 0.075 * lipat * dinding
        const tepi = Math.sin(a * 5 + 1) * 0.004 + Math.sin(a * 13) * 0.003
        const rr = jari * (1 + lipit + tepi * u - 0.1 * lipat * dinding)
        const h = tinggi + (Math.sin(a * 8 + 2) * 0.07 * lipat + Math.sin(a * 3) * 0.02) * dinding * dinding
        const x = Math.cos(a) * rr
        const z = Math.sin(a) * rr
        posisi.set([x, h, z], id(0, r, s) * 3)
        posisi.set([x + Math.cos(a) * Math.sin(sudut) * TEBAL, h - Math.cos(sudut) * TEBAL, z + Math.sin(a) * Math.sin(sudut) * TEBAL], id(1, r, s) * 3)
      }
    }
    geo.attributes.position.needsUpdate = true
    geo.computeVertexNormals()
    geo.computeBoundingSphere()
  }
  bentuk(0)
  return { geo, bentuk }
}

function buatIsian() {
  const grup = new THREE.Group()
  const bola = new THREE.SphereGeometry(0.72, 96, 64)
  const p = bola.attributes.position
  const v = new THREE.Vector3()
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i)
    const k = 1 + Math.sin(v.x * 17) * Math.sin(v.y * 19) * Math.sin(v.z * 15) * 0.09 + Math.sin(v.x * 7 + v.z * 9) * 0.04
    p.setXYZ(i, v.x * k, v.y * k * 0.58, v.z * k)
  }
  bola.computeVertexNormals()
  const peta = tekstur(512, '#b98268', [[500, '#8d5642', 3, 18, 0.8], [700, '#e6b79a', 2, 12, 0.8], [220, '#5c7a36', 2, 7, 0.9]])
  const daging = new THREE.Mesh(bola, new THREE.MeshStandardMaterial({ map: peta, bumpMap: peta, bumpScale: 2.5, roughness: 0.55 }))
  daging.castShadow = daging.receiveShadow = true
  grup.add(daging)

  // Taburan wortel di atas isian
  const kubus = new THREE.BoxGeometry(0.075, 0.06, 0.075)
  const wortel = new THREE.MeshStandardMaterial({ color: '#ec7a1f', roughness: 0.5 })
  for (let i = 0; i < 26; i++) {
    const a = acak(i + 40) * Math.PI * 2
    const r = Math.sqrt(acak(i + 90)) * 0.34
    const m = new THREE.Mesh(kubus, wortel)
    m.position.set(Math.cos(a) * r, 0.41 * Math.sqrt(1 - (r / 0.75) ** 2) + 0.015, Math.sin(a) * r)
    m.rotation.set(acak(i) * 2, acak(i + 1) * 3, acak(i + 2) * 2)
    m.castShadow = true
    grup.add(m)
  }
  return grup
}

function buatKukusan() {
  const grup = new THREE.Group()
  const serat = tekstur(512, '#a8743f', [[1400, '#6d451f', 0.6, 3, 0.7], [900, '#d9a86a', 0.6, 3, 0.7]])
  serat.wrapS = serat.wrapT = THREE.RepeatWrapping
  serat.repeat.set(5, 1)
  const kayu = new THREE.MeshStandardMaterial({ map: serat, roughness: 0.65, side: THREE.DoubleSide })
  const dinding = (r, h) => new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 96, 1, true), kayu)
  const luar = dinding(2.45, 0.8)
  const dalam = dinding(2.3, 0.8)
  luar.position.y = dalam.position.y = 0.2
  grup.add(luar, dalam)
  for (const [y, t] of [[0.6, 0.085], [0.05, 0.05], [-0.2, 0.085]]) {
    const cincin = new THREE.Mesh(new THREE.TorusGeometry(2.38, t, 14, 120), kayu)
    cincin.rotation.x = Math.PI / 2
    cincin.position.y = y
    cincin.castShadow = true
    grup.add(cincin)
  }
  for (let x = -2.1; x <= 2.1; x += 0.3) {
    const bilah = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.07, 2 * Math.sqrt(2.3 ** 2 - x ** 2)), kayu)
    bilah.position.set(x, -0.12, 0)
    bilah.receiveShadow = true
    grup.add(bilah)
  }
  return grup
}

// Talenan kayu bundar dengan serat dan sisa tepung.
function buatTalenan() {
  const c = document.createElement('canvas')
  c.width = c.height = 1024
  const g = c.getContext('2d')
  g.fillStyle = '#7a4a28'
  g.fillRect(0, 0, 1024, 1024)
  for (let i = 0; i < 420; i++) {
    const y = acak(i + 3) * 1024
    g.strokeStyle = acak(i + 5) > 0.5 ? '#4d2c16' : '#a06c3e'
    g.globalAlpha = 0.15 + acak(i + 7) * 0.3
    g.lineWidth = 1 + acak(i + 9) * 7
    g.beginPath()
    g.moveTo(0, y)
    g.bezierCurveTo(340, y + (acak(i + 11) - 0.5) * 60, 680, y + (acak(i + 13) - 0.5) * 60, 1024, y + (acak(i + 15) - 0.5) * 30)
    g.stroke()
  }
  g.fillStyle = '#f6ecd9'
  for (let i = 0; i < 1500; i++) {
    const a = acak(i + 21) * 6.283
    const r = 340 + (acak(i + 23) - 0.5) * 260
    g.globalAlpha = acak(i + 25) * 0.45
    g.beginPath()
    g.arc(512 + Math.cos(a) * r, 512 + Math.sin(a) * r, 0.6 + acak(i + 27) ** 4 * 6, 0, 6.283)
    g.fill()
  }
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8
  const atas = new THREE.MeshStandardMaterial({ map: t, roughness: 0.72, transparent: true })
  const samping = new THREE.MeshStandardMaterial({ color: '#5a351c', roughness: 0.7, transparent: true })
  const m = new THREE.Mesh(new THREE.CylinderGeometry(1.78, 1.74, 0.16, 96), [samping, atas, samping])
  m.position.y = -0.14
  m.receiveShadow = m.castShadow = true
  return { m, bahan: [atas, samping] }
}

export function buatAdegan(kanvas) {
  const layarSentuh = window.matchMedia('(pointer: coarse)').matches
  const renderer = new THREE.WebGLRenderer({ canvas: kanvas, antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, layarSentuh ? 1.25 : 2))
  renderer.shadowMap.enabled = true
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05

  const scene = new THREE.Scene()
  const kamera = new THREE.PerspectiveCamera(34, 1, 0.1, 40)
  kamera.position.set(0, 2.4, 6.8)
  kamera.lookAt(0, 0, 0)

  scene.add(new THREE.HemisphereLight('#ffe9d2', '#1c0f08', 0.75))
  const utama = new THREE.DirectionalLight('#ffdcb0', 2.6)
  utama.position.set(-3.5, 5, 3)
  utama.castShadow = true
  utama.shadow.mapSize.set(layarSentuh ? 1024 : 2048, layarSentuh ? 1024 : 2048)
  utama.shadow.camera.left = utama.shadow.camera.bottom = -4
  utama.shadow.camera.right = utama.shadow.camera.top = 4
  utama.shadow.bias = -0.0004
  utama.shadow.normalBias = 0.03
  const tepi = new THREE.DirectionalLight('#ffb27a', 1.3)
  tepi.position.set(4, 1.5, -4)
  scene.add(utama, tepi)

  // Serat adonan diambil dari foto kulit asli (kredit di footer).
  const petaKulit = new THREE.TextureLoader().load('/tekstur/adonan.webp')
  petaKulit.colorSpace = THREE.SRGBColorSpace
  petaKulit.anisotropy = 8
  const bahanKulit = new THREE.MeshStandardMaterial({ color: '#f2d9a6', map: petaKulit, bumpMap: petaKulit, bumpScale: 2.4, roughness: 0.78, side: THREE.DoubleSide })
  const { geo, bentuk } = buatKulit()
  const kulit = new THREE.Mesh(geo, bahanKulit)
  kulit.castShadow = kulit.receiveShadow = true
  const isian = buatIsian()
  const utamaGrup = new THREE.Group()
  utamaGrup.add(kulit, isian)

  // Siomay lain yang ikut muncul di kukusan
  const kukusan = buatKukusan()
  const teman = [0, 1, 2, 3, 4].map((i) => {
    const a = (i / 5) * Math.PI * 2 + 0.5
    const g = new THREE.Group()
    const k = new THREE.Mesh(geo, bahanKulit)
    k.castShadow = k.receiveShadow = true
    g.add(k, isian.clone())
    g.children[1].position.y = 0.34
    g.children[1].visible = true
    g.position.set(Math.cos(a) * 1.55, 0, Math.sin(a) * 1.55)
    g.rotation.y = a * 3
    g.scale.setScalar(0.72)
    kukusan.add(g)
    return g
  })
  const panggung = new THREE.Group()
  const talenan = buatTalenan()
  panggung.add(talenan.m, utamaGrup, kukusan)
  scene.add(panggung)

  const petaUap = lembut('245,232,220')
  const uap = Array.from({ length: 26 }, (_, i) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: petaUap, transparent: true, depthWrite: false, opacity: 0 }))
    scene.add(s)
    return { s, i }
  })

  // Irisan dari foto asli (kredit di footer). Ukuran mengikuti benda aslinya.
  const pemuat = new THREE.TextureLoader()
  const irisan = [['bawang', 3, 0.2], ['cabai', 1, 0.3], ['bawang', 6, 0.18], ['wortel', 2, 0.36], ['bawang', 4, 0.17], ['cabai', 3, 0.24], ['bawang', 7, 0.19], ['cabai', 2, 0.32], ['wortel', 3, 0.3], ['bawang', 1, 0.16], ['cabai', 4, 0.27], ['bawang', 5, 0.15]]
  // Daftar diulang supaya ramai; gambarnya dipakai bersama, jadi tetap ringan.
  const gambarIrisan = irisan.map(([nama, nomor]) => {
    const map = pemuat.load(`/irisan/${nama}-${nomor}.webp`)
    map.colorSpace = THREE.SRGBColorSpace
    return map
  })
  const melayang = Array.from({ length: 36 }, (_, i) => {
    const n = (i * 5) % irisan.length
    const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: gambarIrisan[n], transparent: true, depthWrite: false, toneMapped: false, color: '#e6ddd2' }))
    scene.add(m)
    return { m, ukuran: irisan[n][2] }
  })

  const jumlahDebu = 110
  const debuPos = new Float32Array(jumlahDebu * 3)
  const debuGeo = new THREE.BufferGeometry()
  debuGeo.setAttribute('position', new THREE.BufferAttribute(debuPos, 3))
  const debu = new THREE.Points(debuGeo, new THREE.PointsMaterial({ map: lembut('255,240,214'), size: 0.055, transparent: true, depthWrite: false, opacity: 0.45 }))
  scene.add(debu)

  let lipatTerakhir = -1
  let lebar = 0
  let tinggi = 0

  return {
    gambar(s, detik) {
      const w = kanvas.clientWidth
      const h = kanvas.clientHeight
      if (w !== lebar || h !== tinggi) {
        lebar = w
        tinggi = h
        renderer.setSize(w, h, false)
        kamera.aspect = w / h
        kamera.updateProjectionMatrix()
      }
      const tegak = kamera.aspect < 0.95
      // Di layar tegak benda diperkecil, ditaruh di tengah atas supaya teks muat di bawah.
      const muat = tegak ? Math.min(Math.max(kamera.aspect * 1.25, 0.5), 0.7) : Math.min(1, kamera.aspect / 1.5 + 0.1)
      const k = keadaan(s)

      // Di layar tegak, lembar pembuka tetap di tengah dan lebih kecil supaya tidak menimpa judul.
      const awal = tegak ? halus(batas(1 - s)) : 0
      if (Math.abs(k.lipat - lipatTerakhir) > 0.002) {
        bentuk(k.lipat)
        lipatTerakhir = k.lipat
      }

      panggung.position.set(tegak ? 0 : k.x * Math.min(1.2, kamera.aspect / 1.7), k.y + (tegak ? 0.85 - 0.45 * awal : 0), 0)
      panggung.scale.setScalar(k.skala * muat * (1 - 0.3 * awal))
      panggung.rotation.x = THREE.MathUtils.degToRad(k.miring) + Math.sin(detik * 0.7) * 0.025
      panggung.position.y += Math.sin(detik * 0.9) * 0.035
      utamaGrup.rotation.y = k.putar + detik * 0.06
      kukusan.rotation.y = k.putar * 0.25

      // Talenan hilang saat memperlihatkan ketebalan dan saat masuk kukusan.
      const lewat = (a) => halus(batas((s - a) / 0.45))
      const alas = Math.max(1 - lewat(1.2), lewat(2.45) * (1 - lewat(4.2)))
      talenan.m.visible = alas > 0.01
      talenan.bahan.forEach((b) => (b.opacity = alas))

      isian.visible = k.isi > 0.01
      const jatuh = halus(k.isi)
      isian.position.y = campur(2.2, campur(0.16, 0.34, k.lipat), jatuh)
      isian.scale.set(campur(0.3, campur(0.92, 1, k.lipat), jatuh), campur(0.3, campur(0.62, 1, k.lipat), jatuh), campur(0.3, campur(0.92, 1, k.lipat), jatuh))

      kukusan.visible = k.kukus > 0.01
      kukusan.position.y = campur(-2.5, -0.02, halus(k.kukus))
      teman.forEach((t) => t.scale.setScalar(0.72 * halus(batas(k.kukus * 1.4 - 0.4))))

      const panas = halus(batas(k.kukus * 1.3 - 0.3))
      uap.forEach(({ s: sprite, i }) => {
        const umur = (acak(i + 7) + detik * (0.07 + acak(i + 3) * 0.07)) % 1
        sprite.position.set(
          panggung.position.x + (acak(i) - 0.5) * 2.4 * muat + Math.sin(detik * 0.8 + i) * 0.25 * umur,
          panggung.position.y + umur * 2.6,
          (acak(i + 5) - 0.5) * 1.2,
        )
        sprite.scale.setScalar(0.5 + umur * 1.5)
        sprite.material.opacity = panas * Math.sin(umur * Math.PI) * 0.16
      })

      for (let i = 0; i < jumlahDebu; i++) {
        const jatuhDebu = (acak(i + 1) + detik * (0.008 + acak(i + 2) * 0.02) + s * 0.09) % 1
        debuPos.set([(acak(i + 3) - 0.5) * 12 + Math.sin(detik * 0.4 + i) * 0.15, 4 - jatuhDebu * 8, (acak(i + 4) - 0.5) * 5 - 0.5], i * 3)
      }
      debuGeo.attributes.position.needsUpdate = true

      // Irisan melayang di tepi layar supaya tidak menimpa tulisan.
      // Jumlahnya dibatasi menurut lebar layar: HP 14, tablet 24, layar lebar 36.
      const banyak = w < 768 ? 14 : w < 1280 ? 24 : 36
      melayang.forEach(({ m, ukuran }, i) => {
        m.visible = i < banyak
        if (!m.visible) return
        const sisi = i % 2 ? 1 : -1
        const z = (acak(i + 41) - 0.6) * 2
        const setengah = Math.tan(THREE.MathUtils.degToRad(kamera.fov / 2)) * (7.2 - z) * kamera.aspect
        const x = sisi * setengah * (tegak ? 0.98 + acak(i + 11) * 0.08 : sisi < 0 ? 0.985 + acak(i + 11) * 0.06 : 0.9 + acak(i + 11) * 0.13)
        // Disebar rata dari atas ke bawah supaya tidak menggerombol.
        const naik = (Math.floor(i / 2) / Math.ceil(banyak / 2) + (i % 2) * 0.04 + acak(i + 21) * 0.08 + s * (0.12 + (i % 3) * 0.02) + detik * 0.004) % 1
        m.position.set(x + Math.sin(detik * 0.35 + i) * 0.08, naik * 6 - 3, z)
        m.material.rotation = acak(i) * 6.3 + detik * (acak(i + 2) - 0.5) * 0.25
        m.scale.setScalar(ukuran * (tegak ? 0.55 : 0.9 + acak(i + 51) * 0.7))
      })
      renderer.render(scene, kamera)
    },
    buang() {
      renderer.dispose()
    },
  }
}
