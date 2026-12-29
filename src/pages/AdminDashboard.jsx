import { useEffect, useMemo, useState } from 'react'
import PageShell, { Spinner } from './PageShell.jsx'
import AdminLoginPage from './AdminLoginPage.jsx'
import { api, formatRp, getAdminToken, setAdminToken } from '../lib/api.js'
import { snapshotKonten, terapkanKonten } from '../data.js'
import SiteContentEditor from './SiteContentEditor.jsx'
import AdminOverview from './AdminOverview.jsx'
import PhotoField from './PhotoField.jsx'

const ORDER_STATUSES = [
  'Menunggu Konfirmasi',
  'Diproses',
  'Siap Dikirim/Diambil',
  'Selesai',
]

const RESELLER_STATUSES = ['Baru', 'Dihubungi', 'Selesai']

const emptyProduct = {
  nama: '',
  kategori: 'kulit_dimsum',
  isi: 40,
  harga: 10000,
  foto: '',
  tebal: '',
  cocok: '',
  ket: '',
  is_available: true,
}

const NAV_TABS = [
  { id: 'overview', label: 'Ringkasan', group: 'Dashboard' },
  { id: 'orders', label: 'Pesanan', group: 'Operasional' },
  { id: 'products', label: 'Produk', group: 'Operasional' },
  { id: 'resellers', label: 'Reseller', group: 'Operasional' },
  { id: 'content', label: 'Konten Website', group: 'Website' },
]

const TAB_DESCRIPTIONS = {
  overview: 'Ringkasan operasional dan aktivitas terbaru.',
  orders: 'Cari pesanan dan perbarui status pengerjaan.',
  products: 'Atur harga, detail katalog, dan ketersediaan stok.',
  content: 'Perbarui informasi dan materi yang tampil di website.',
  resellers: 'Tinjau pengajuan dan kelola status calon mitra.',
}

function AdminNavigation({ tab, setTab, search, setSearch, onNavigate }) {
  const query = search.trim().toLocaleLowerCase('id-ID')
  const filtered = NAV_TABS.filter((item) => !query || `${item.label} ${item.group}`.toLocaleLowerCase('id-ID').includes(query))
  const groups = [...new Set(filtered.map((item) => item.group))]

  return (
    <div className="space-y-4">
      <label className="relative block">
        <span className="sr-only">Cari menu dashboard</span>
        <svg viewBox="0 0 24 24" className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-krem/45" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></svg>
        <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari menu…" className="bj-input !py-2.5 !pl-9 !text-xs" />
      </label>
      {filtered.length === 0 ? <p className="px-2 py-3 text-xs text-krem/50">Menu tidak ditemukan.</p> : groups.map((group) => (
        <section key={group}>
          <p className="mb-1.5 px-2 text-[10px] font-semibold tracking-[0.12em] text-krem/45 uppercase">{group}</p>
          <div className="space-y-1">
            {filtered.filter((item) => item.group === group).map((item) => {
              const active = tab === item.id
              return <button key={item.id} type="button" onClick={() => { setTab(item.id); onNavigate?.() }} aria-current={active ? 'page' : undefined} className={`flex min-h-10 w-full items-center gap-3 rounded-xl px-3 text-left text-xs font-medium transition-colors ${active ? 'bg-aksen/12 text-aksen' : 'text-krem/70 hover:bg-kopi/60 hover:text-krem'}`}><TabIcon id={item.id} className="h-4 w-4 shrink-0" /><span>{item.label}</span>{active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-aksen" />}</button>
            })}
          </div>
        </section>
      ))}
    </div>
  )
}

function TabIcon({ id, className = 'h-4 w-4' }) {
  if (id === 'overview') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" rx="2" />
        <rect x="14" y="3" width="7" height="7" rx="2" />
        <rect x="3" y="14" width="7" height="7" rx="2" />
        <rect x="14" y="14" width="7" height="7" rx="2" />
      </svg>
    )
  }
  if (id === 'orders') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
        <rect x="9" y="3" width="6" height="4" rx="1" />
        <path d="M9 12h6M9 16h4" />
      </svg>
    )
  }
  if (id === 'products') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m7.5 4.27 9 5.15M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
        <path d="m3.3 7 8.7 5 8.7-5M12 22V12" />
      </svg>
    )
  }
  if (id === 'content') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6 3.75h8l4 4V20a.75.75 0 0 1-.75.75h-10.5A.75.75 0 0 1 6 20Z" />
        <path d="M14 4v4h4M9 13h6M9 16.5h6" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}

export default function AdminDashboard() {
  const [user, setUser] = useState(null)
  const [checkingAuth, setCheckingAuth] = useState(Boolean(getAdminToken()))
  const [tab, setTab] = useState('overview')
  const [navSearch, setNavSearch] = useState('')
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  const [orders, setOrders] = useState([])
  const [products, setProducts] = useState([])
  const [resellers, setResellers] = useState([])
  const [siteContent, setSiteContent] = useState(() => snapshotKonten())
  const [savingContent, setSavingContent] = useState(false)
  const [loadingData, setLoadingData] = useState(false)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')

  const [orderSearch, setOrderSearch] = useState('')
  const [orderStatusFilter, setOrderStatusFilter] = useState('Semua')

  const [editingId, setEditingId] = useState(null)
  const [productForm, setProductForm] = useState(emptyProduct)
  const [deletingProductId, setDeletingProductId] = useState(null)
  const [savingProduct, setSavingProduct] = useState(false)

  useEffect(() => {
    if (!getAdminToken()) {
      setCheckingAuth(false)
      return
    }
    api
      .me()
      .then((res) => setUser(res.user))
      .catch(() => setAdminToken(''))
      .finally(() => setCheckingAuth(false))
  }, [])

  const loadAll = async () => {
    setLoadingData(true)
    setError('')
    try {
      const [o, p, r, c] = await Promise.all([
        api.adminOrders(),
        api.adminProducts(),
        api.adminResellers(),
        api.adminSiteContent().catch(() => ({ data: null })),
      ])
      setOrders(o.data || [])
      setProducts(p.data || [])
      setResellers(r.data || [])
      if (c.data) {
        const defaults = snapshotKonten()
        setSiteContent({
          ...defaults,
          ...c.data,
          usaha: { ...defaults.usaha, ...c.data.usaha },
          konten: { ...defaults.konten, ...c.data.konten },
        })
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoadingData(false)
    }
  }

  useEffect(() => {
    if (user) loadAll()
  }, [user])

  useEffect(() => {
    if (!mobileNavOpen) return
    const closeOnEscape = (event) => { if (event.key === 'Escape') setMobileNavOpen(false) }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [mobileNavOpen])

  const stats = useMemo(() => {
    const menunggu = orders.filter((o) => o.status === 'Menunggu Konfirmasi').length
    const omzet = orders.reduce((sum, o) => sum + (Number(o.total_price) || 0), 0)
    const tersedia = products.filter((p) => p.is_available).length
    const resellerBaru = resellers.filter((r) => r.status === 'Baru').length

    return { menunggu, omzet, tersedia, resellerBaru }
  }, [orders, products, resellers])

  const filteredOrders = useMemo(() => {
    const q = orderSearch.trim().toLowerCase()
    return orders.filter((o) => {
      if (orderStatusFilter !== 'Semua' && o.status !== orderStatusFilter) return false
      if (!q) return true
      return (
        String(o.order_code || '').toLowerCase().includes(q) ||
        String(o.customer_name || '').toLowerCase().includes(q) ||
        String(o.phone || '').toLowerCase().includes(q) ||
        String(o.product_name || '').toLowerCase().includes(q)
      )
    })
  }, [orders, orderSearch, orderStatusFilter])

  const tanggalHariIni = useMemo(() => {
    try {
      return new Intl.DateTimeFormat('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }).format(new Date())
    } catch {
      return ''
    }
  }, [])

  const flash = (msg) => {
    setNotice(msg)
    setTimeout(() => setNotice(''), 3000)
  }

  const handleSiteContentChange = async (next, shouldSave = false) => {
    setSiteContent(next)
    if (!shouldSave) return
    setSavingContent(true)
    setError('')
    try {
      const response = await api.saveSiteContent(next)
      setSiteContent(response.data)
      terapkanKonten(response.data)
      window.dispatchEvent(new Event('site-content-updated'))
      flash('Konten website berhasil disimpan.')
    } catch (err) {
      setError(err.message)
    } finally {
      setSavingContent(false)
    }
  }

  const handleImageUpload = async (file, kind) => {
    setError('')
    try {
      const response = await api.uploadSiteImage(file, kind)
      flash('Foto berhasil diunggah. Simpan form untuk menerapkannya.')
      return response.data.image_url
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  const handleLogout = async () => {
    try {
      await api.logout()
    } catch {
      // tetap hapus token lokal
    }
    setAdminToken('')
    setUser(null)
  }

  const handleOrderStatus = async (id, status) => {
    try {
      const res = await api.updateOrderStatus(id, status)
      setOrders((prev) => prev.map((item) => (item.id === id ? res.data : item)))
      flash('Status pesanan diperbarui.')
    } catch (err) {
      setError(err.message)
    }
  }

  const handleResellerStatus = async (id, status) => {
    try {
      const res = await api.updateResellerStatus(id, status)
      setResellers((prev) => prev.map((item) => (item.id === id ? res.data : item)))
      flash('Status inquiry reseller diperbarui.')
    } catch (err) {
      setError(err.message)
    }
  }

  const handleToggleStock = async (id) => {
    try {
      const res = await api.toggleProductStock(id)
      setProducts((prev) => prev.map((item) => (item.id === id ? res.data : item)))
      flash('Status stok produk diperbarui.')
    } catch (err) {
      setError(
        err.message.startsWith('No query results for model')
          ? 'Produk ini sudah tidak ada. Muat ulang katalog untuk melihat data terbaru.'
          : err.message,
      )
    }
  }

  const handleSaveProduct = async (e) => {
    e.preventDefault()
    setSavingProduct(true)
    setError('')
    try {
      const payload = {
        ...productForm,
        isi: Number(productForm.isi),
        harga: Number(productForm.harga),
      }
      if (editingId) {
        const res = await api.updateProduct(editingId, payload)
        setProducts((prev) => prev.map((p) => (p.id === editingId ? res.data : p)))
        flash('Produk berhasil diperbarui.')
      } else {
        const res = await api.createProduct(payload)
        setProducts((prev) => [res.data, ...prev])
        flash('Produk baru ditambahkan.')
      }
      setEditingId(null)
      setProductForm(emptyProduct)
    } catch (err) {
      if (editingId && err.message.startsWith('No query results for model')) {
        setEditingId(null)
        setProductForm(emptyProduct)
        try {
          const res = await api.adminProducts()
          setProducts(res.data || [])
        } catch {
          // Tampilkan pesan utama; daftar bisa dimuat ulang lewat tombol dashboard.
        }
        setError('Produk yang sedang diedit sudah dihapus. Form edit dibatalkan; silakan pilih produk yang masih ada.')
      } else {
        setError(err.message)
      }
    } finally {
      setSavingProduct(false)
    }
  }

  const handleEditProduct = (p) => {
    setEditingId(p.id)
    setProductForm({
      nama: p.nama || '',
      kategori: p.kategori || 'kulit_dimsum',
      isi: p.isi || 40,
      harga: p.harga || 0,
      foto: p.foto || '',
      tebal: p.tebal || '',
      cocok: p.cocok || '',
      ket: p.ket || '',
      is_available: Boolean(p.is_available),
    })
  }

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Hapus produk ini dari katalog?')) return
    setDeletingProductId(id)
    setError('')
    try {
      await api.deleteProduct(id)
      setProducts((prev) => prev.filter((p) => p.id !== id))
      if (editingId === id) {
        setEditingId(null)
        setProductForm(emptyProduct)
      }
      flash('Produk dihapus.')
    } catch (err) {
      setError(
        err.message.startsWith('No query results for model')
          ? 'Produk ini sudah dihapus sebelumnya. Katalog telah disegarkan.'
          : err.message,
      )
      if (err.message.startsWith('No query results for model')) {
        setProducts((prev) => prev.filter((p) => p.id !== id))
        if (editingId === id) {
          setEditingId(null)
          setProductForm(emptyProduct)
        }
      }
    } finally {
      setDeletingProductId(null)
    }
  }

  if (checkingAuth) {
    return (
      <PageShell title="Admin" accent="Berkah Jaya" adminPanel>
        <div className="flex items-center gap-3 text-krem/70">
          <Spinner /> Memeriksa sesi admin...
        </div>
      </PageShell>
    )
  }

  if (!user) {
    return <AdminLoginPage onLogin={setUser} />
  }

  return (
    <div className="bj-admin min-h-screen">
      <header className="sticky top-0 z-30 border-b border-garis bg-white/95 backdrop-blur-md">
        <div className="bj-admin-header-content mx-auto max-w-[1440px] px-4 sm:px-6">
          <div className="bj-admin-header-row flex min-h-[68px] items-center justify-between gap-3">
            <a href="#/" className="flex min-w-0 shrink-0 items-center gap-3">
              <img src={siteContent.usaha.logo || '/logo-bj.png'} alt="" width="40" height="40" className="h-10 w-10 shrink-0 rounded-xl border border-garis bg-white object-contain p-1" />
              <span className="min-w-0"><span className="block truncate font-hias text-xl font-semibold sm:text-2xl">{siteContent.usaha.nama}</span><span className="hidden text-[11px] text-krem/55 sm:block">Panel pengelola</span></span>
            </a>
            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              {tanggalHariIni && <span className="hidden rounded-full bg-kopi/60 px-3 py-2 text-xs text-krem/65 xl:inline-flex">{tanggalHariIni}</span>}
              <button type="button" onClick={() => setMobileNavOpen(true)} aria-label="Buka navigasi dashboard" aria-expanded={mobileNavOpen} className="grid h-9 w-9 place-items-center rounded-xl border border-garis text-krem/70 lg:hidden">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
              </button>
              <button type="button" onClick={loadAll} aria-label="Muat ulang data" title="Muat ulang data" className="grid h-9 w-9 place-items-center rounded-xl border border-garis text-krem/70 transition-colors hover:border-aksen hover:text-aksen">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 7v5h-5M4 17v-5h5" /><path d="M5.5 9a7 7 0 0 1 12-2L20 12M4 12l2.5 5a7 7 0 0 0 12-2" /></svg>
              </button>
              <span aria-hidden="true" className="hidden h-9 w-9 place-items-center rounded-full bg-aksen/10 text-xs font-semibold text-aksen sm:grid">{(user.name || 'A').trim().slice(0, 1).toUpperCase()}</span>
              <span className="hidden max-w-32 truncate text-xs font-medium sm:block">{user.name || 'Admin'}</span>
              <button type="button" onClick={handleLogout} className="rounded-xl border border-garis px-2.5 py-2 text-xs font-medium text-krem/75 transition-colors hover:border-merah hover:text-merah sm:px-3.5">Keluar</button>
            </div>
          </div>
        </div>
      </header>

      {mobileNavOpen && <div className="fixed inset-0 z-50 bg-slate-950/35 lg:hidden" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setMobileNavOpen(false) }}>
        <aside role="dialog" aria-modal="true" aria-label="Navigasi dashboard" className="h-full w-[min(86vw,320px)] overflow-y-auto border-r border-garis bg-white p-4 shadow-2xl">
          <div className="mb-4 flex items-center justify-between"><span className="text-sm font-semibold">Navigasi</span><button type="button" onClick={() => setMobileNavOpen(false)} aria-label="Tutup navigasi" className="grid h-9 w-9 place-items-center rounded-xl border border-garis text-lg">×</button></div>
          <AdminNavigation tab={tab} setTab={setTab} search={navSearch} setSearch={setNavSearch} onNavigate={() => setMobileNavOpen(false)} />
        </aside>
      </div>}

      <div className="bj-admin-layout mx-auto grid max-w-[1440px] gap-5 px-4 pb-8 pt-5 sm:px-6 lg:grid-cols-[248px_minmax(0,1fr)] lg:gap-7 lg:pt-7">
        <aside aria-label="Navigasi dashboard" className="hidden lg:sticky lg:top-[88px] lg:block lg:self-start">
          <div className="bj-card rounded-2xl p-3.5">
            <AdminNavigation tab={tab} setTab={setTab} search={navSearch} setSearch={setNavSearch} />
          </div>
        </aside>

        <main className="min-w-0">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <nav aria-label="Breadcrumb" className="mb-2 flex items-center gap-2 text-[11px] text-krem/45"><span>Panel</span><span aria-hidden="true">/</span><span className="font-medium text-krem/70">{NAV_TABS.find((item) => item.id === tab)?.label}</span></nav>
              <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{tab === 'overview' ? `Selamat datang, ${user.name || 'Admin'}` : NAV_TABS.find((item) => item.id === tab)?.label}</h1>
              <p className="mt-1 text-sm text-krem/55">{TAB_DESCRIPTIONS[tab]}</p>
            </div>
          </div>
          {notice && <div className="bj-alert-in mb-4 rounded-xl border border-aksen/30 bg-aksen/10 px-4 py-3 text-sm text-aksen">{notice}</div>}
          {error && <div role="alert" className="bj-alert-in mb-4 rounded-xl border border-merah/30 bg-merah/10 px-4 py-3 text-sm text-merah">{error}</div>}
          {loadingData ? (
            <div className="bj-card flex items-center gap-3 rounded-3xl p-8 text-sm text-krem/70">
              <Spinner /> Memuat data dashboard...
            </div>
          ) : tab === 'overview' ? (
            <AdminOverview orders={orders} products={products} resellers={resellers} stats={stats} setTab={setTab} />
          ) : tab === 'orders' ? (
            <div className="space-y-4">
              <div className="bj-card flex flex-col gap-4 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between">
                <div><h2 className="text-sm font-semibold">Daftar pesanan</h2><p className="mt-1 text-xs text-krem/55">{filteredOrders.length} pesanan ditampilkan dari {orders.length} total.</p></div>
                <div className="grid gap-2 sm:grid-cols-[minmax(210px,1fr)_180px]">
                  <input
                    type="search"
                    className="bj-input"
                    placeholder="Cari kode, nama, HP, produk..."
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                  />
                  <select
                    className="bj-input"
                    value={orderStatusFilter}
                    onChange={(e) => setOrderStatusFilter(e.target.value)}
                    aria-label="Filter status pesanan"
                  >
                    <option value="Semua">Semua Status</option>
                    {ORDER_STATUSES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="bj-card overflow-x-auto rounded-2xl p-2 sm:p-3">
                {filteredOrders.length === 0 ? (
                  <p className="p-8 text-center text-sm text-krem/60">
                    {orders.length === 0 ? 'Belum ada pesanan masuk.' : 'Tidak ada pesanan yang cocok dengan filter.'}
                  </p>
                ) : (
                  <>
                  <div className="bj-admin-wide-table hidden overflow-x-auto xl:block">
                  <table className="w-full min-w-[780px] text-left text-sm">
                    <thead className="border-b border-garis text-[11px] font-semibold tracking-[0.12em] text-aksen uppercase">
                      <tr>
                        <th className="px-4 py-3">Kode</th>
                        <th className="px-4 py-3">Pelanggan</th>
                        <th className="px-4 py-3">Produk</th>
                        <th className="px-4 py-3">Total</th>
                        <th className="px-4 py-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-garis">
                      {filteredOrders.map((o) => (
                        <tr key={o.id} className="transition-colors hover:bg-kopi/35">
                          <td className="px-4 py-3.5 align-top font-semibold text-aksen tabular-nums">{o.order_code}</td>
                          <td className="px-4 py-3.5 align-top">
                            <p className="font-medium text-krem">{o.customer_name}</p>
                            <p className="mt-0.5 text-xs text-krem/60">{o.phone}</p>
                            <p className="mt-0.5 max-w-xs text-xs text-krem/50">{o.address}</p>
                          </td>
                          <td className="px-4 py-3.5 align-top">
                            <p className="font-medium text-krem">{o.product_name}</p>
                            <span className="mt-1 inline-flex rounded-md bg-kopi/65 px-2 py-0.5 text-[11px] text-krem/75">
                              {o.quantity} pak
                            </span>
                          </td>
                          <td className="px-4 py-3.5 align-top font-semibold text-krem tabular-nums">
                            {formatRp(o.total_price)}
                          </td>
                          <td className="px-4 py-3.5 align-top">
                            <select
                              className="bj-input !rounded-full !py-2 !text-xs"
                              value={o.status}
                              onChange={(e) => handleOrderStatus(o.id, e.target.value)}
                            >
                              {ORDER_STATUSES.map((s) => (
                                <option key={s} value={s}>{s}</option>
                              ))}
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  </div>
                  <div className="bj-admin-fold-cards space-y-2 xl:hidden">
                    {filteredOrders.map((o) => (
                      <article key={o.id} className="rounded-xl border border-garis p-3.5">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0"><p className="text-xs font-semibold text-aksen">{o.order_code}</p><h3 className="mt-1 truncate text-sm font-semibold">{o.customer_name}</h3><p className="mt-0.5 text-xs text-krem/55">{o.phone}</p></div>
                          <strong className="shrink-0 text-sm tabular-nums">{formatRp(o.total_price)}</strong>
                        </div>
                        <p className="mt-3 border-t border-garis pt-3 text-xs text-krem/70">{o.product_name} · {o.quantity} pak</p>
                        <select className="bj-input mt-3 !py-2 !text-xs" value={o.status} onChange={(e) => handleOrderStatus(o.id, e.target.value)} aria-label={`Status pesanan ${o.order_code}`}>
                          {ORDER_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </article>
                    ))}
                  </div>
                  </>
                )}
              </div>
            </div>
          ) : tab === 'products' ? (
            <div className="bj-admin-product-layout grid gap-6 lg:grid-cols-[360px_minmax(0,1fr)] lg:items-start">
              <form onSubmit={handleSaveProduct} className="bj-card space-y-4 rounded-3xl p-5 sm:p-6 lg:sticky lg:top-24">
                <div className="border-b border-garis pb-3">
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-aksen uppercase">
                    {editingId ? 'Ubah Data' : 'Form Katalog'}
                  </p>
                  <h2 className="mt-0.5 font-hias text-2xl font-medium">
                    {editingId ? 'Edit Produk' : 'Tambah Produk'}
                  </h2>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-krem/80">Nama Produk</label>
                  <input
                    type="text"
                    className="bj-input"
                    placeholder="Kulit Dimsum Bulat"
                    value={productForm.nama}
                    onChange={(e) => setProductForm({ ...productForm, nama: e.target.value })}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-krem/80">Kategori</label>
                    <select
                      className="bj-input"
                      value={productForm.kategori}
                      onChange={(e) => setProductForm({ ...productForm, kategori: e.target.value })}
                    >
                      <option value="kulit_dimsum">Kulit Dimsum</option>
                      <option value="kulit_lumpia">Kulit Lumpia</option>
                      <option value="dimsum">Dimsum</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-krem/80">Isi / pak</label>
                    <input
                      type="number"
                      min="1"
                      className="bj-input"
                      value={productForm.isi}
                      onChange={(e) => setProductForm({ ...productForm, isi: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-krem/80">Harga (Rp)</label>
                  <input
                    type="number"
                    min="0"
                    className="bj-input"
                    value={productForm.harga}
                    onChange={(e) => setProductForm({ ...productForm, harga: e.target.value })}
                    required
                  />
                </div>

                <PhotoField
                  label="Foto produk"
                  value={productForm.foto}
                  kind="product"
                  help="JPG, PNG, atau WebP. Crop persegi, minimal 1000 × 1000 px."
                  onChange={(url) => setProductForm((current) => ({ ...current, foto: url }))}
                  onUpload={handleImageUpload}
                />

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-krem/80">Keterangan Singkat</label>
                  <textarea
                    rows="2"
                    className="bj-input"
                    placeholder="Cocok untuk siomay, gyoza, atau wonton"
                    value={productForm.ket}
                    onChange={(e) => setProductForm({ ...productForm, ket: e.target.value })}
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-krem/80">Ketebalan</label>
                    <input className="bj-input" placeholder="± 0,6 mm" value={productForm.tebal} onChange={(e) => setProductForm({ ...productForm, tebal: e.target.value })} />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-krem/80">Cocok untuk</label>
                    <input className="bj-input" placeholder="Dimsum ayam" value={productForm.cocok} onChange={(e) => setProductForm({ ...productForm, cocok: e.target.value })} />
                  </div>
                </div>

                <label className="flex items-center gap-2.5 text-xs text-krem/75">
                  <input type="checkbox" checked={productForm.is_available} onChange={(e) => setProductForm({ ...productForm, is_available: e.target.checked })} className="h-4 w-4 accent-[var(--color-aksen)]" />
                  Produk tersedia untuk dipesan
                </label>

                <div className="flex gap-2 pt-2">
                  <button
                    type="submit"
                    disabled={savingProduct || (editingId !== null && deletingProductId === editingId)}
                    className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-merah px-5 text-sm font-medium text-krem transition-[transform,filter] duration-200 ease-halus hover:brightness-110 active:scale-[0.98] disabled:opacity-60"
                  >
                    {savingProduct && <Spinner />}
                    {editingId ? 'Simpan Perubahan' : 'Tambah Produk'}
                  </button>
                  {editingId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(null)
                        setProductForm(emptyProduct)
                      }}
                      className="rounded-full border border-garis px-4 text-xs text-krem/75 hover:border-aksen hover:text-krem"
                    >
                      Batal
                    </button>
                  )}
                </div>
              </form>

              <section className="bj-card min-w-0 overflow-hidden rounded-3xl">
                <div className="flex items-center justify-between gap-3 border-b border-garis px-5 py-4">
                  <div><h2 className="text-sm font-semibold">Katalog produk</h2><p className="mt-1 text-xs text-krem/55">Kelola detail dan ketersediaan setiap varian.</p></div>
                  <span className="rounded-full bg-kopi/70 px-3 py-1.5 text-[11px] font-medium text-krem/70">{products.length} varian</span>
                </div>
                {products.length === 0 ? <p className="px-5 py-10 text-center text-sm text-krem/55">Belum ada produk di katalog.</p> : <>
                <div className="bj-admin-wide-table hidden overflow-x-auto p-2 sm:p-4 xl:block"><table className="w-full min-w-[600px] text-left text-sm">
                  <thead className="border-b border-garis text-[11px] font-semibold tracking-[0.12em] text-aksen uppercase">
                    <tr>
                      <th className="px-4 py-3">Produk</th>
                      <th className="px-4 py-3">Harga</th>
                      <th className="px-4 py-3">Stok</th>
                      <th className="px-4 py-3">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-garis">
                    {products.map((p) => (
                      <tr key={p.id} className="transition-colors hover:bg-kopi/35">
                        <td className="px-4 py-3.5">
                          <p className="font-medium text-krem">{p.nama}</p>
                          <p className="mt-0.5 text-xs text-krem/55">
                            {p.isi} lbr/pak · {p.kategori}
                          </p>
                        </td>
                        <td className="px-4 py-3.5 font-semibold text-krem tabular-nums">{formatRp(p.harga)}</td>
                        <td className="px-4 py-3.5">
                          <button
                            type="button"
                            onClick={() => handleToggleStock(p.id)}
                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-[color,background-color,transform] duration-200 ease-halus active:scale-95 ${
                              p.is_available
                                ? 'bg-aksen/20 text-aksen hover:bg-aksen/30'
                                : 'bg-merah/20 text-merah hover:bg-merah/30'
                            }`}
                          >
                            <span className={`h-1.5 w-1.5 rounded-full ${p.is_available ? 'bg-aksen' : 'bg-merah'}`} />
                            {p.is_available ? 'Tersedia' : 'Habis'}
                          </button>
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex gap-3 text-xs font-medium">
                            <button
                              type="button"
                              disabled={deletingProductId === p.id}
                              onClick={() => handleEditProduct(p)}
                              className="text-aksen hover:underline disabled:cursor-wait disabled:opacity-50"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              disabled={deletingProductId === p.id}
                              onClick={() => handleDeleteProduct(p.id)}
                              className="text-merah hover:underline disabled:cursor-wait disabled:opacity-50"
                            >
                              {deletingProductId === p.id ? 'Menghapus…' : 'Hapus'}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table></div>
                <div className="bj-admin-fold-cards space-y-2 p-3 xl:hidden">
                  {products.map((p) => (
                    <article key={p.id} className="rounded-xl border border-garis p-3.5">
                      <div className="flex items-start justify-between gap-3"><div className="min-w-0"><h3 className="truncate text-sm font-semibold">{p.nama}</h3><p className="mt-1 text-[11px] text-krem/55">{p.isi} lembar/pak · {p.kategori}</p></div><strong className="shrink-0 text-sm tabular-nums">{formatRp(p.harga)}</strong></div>
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-garis pt-3">
                        <button type="button" onClick={() => handleToggleStock(p.id)} className={`rounded-full px-3 py-1.5 text-[11px] font-semibold ${p.is_available ? 'bg-aksen/10 text-aksen' : 'bg-merah/10 text-merah'}`}>{p.is_available ? 'Tersedia' : 'Habis'}</button>
                        <div className="flex gap-3 text-xs font-medium"><button type="button" onClick={() => handleEditProduct(p)} className="text-aksen">Edit</button><button type="button" disabled={deletingProductId === p.id} onClick={() => handleDeleteProduct(p.id)} className="text-merah disabled:opacity-50">{deletingProductId === p.id ? 'Menghapus…' : 'Hapus'}</button></div>
                      </div>
                    </article>
                  ))}
                </div>
                </>}
              </section>
            </div>
          ) : tab === 'content' ? (
            <SiteContentEditor
              value={siteContent}
              onChange={handleSiteContentChange}
              onUploadImage={handleImageUpload}
              saving={savingContent}
            />
          ) : (
            <section className="bj-card overflow-hidden rounded-2xl">
              <div className="flex items-center justify-between gap-3 border-b border-garis px-5 py-4">
                <div><h2 className="text-sm font-semibold">Pengajuan reseller</h2><p className="mt-1 text-xs text-krem/55">Tinjau kontak dan perbarui tindak lanjut mitra.</p></div>
                <span className="rounded-full bg-kopi/70 px-3 py-1.5 text-[11px] font-medium text-krem/70">{resellers.length} pengajuan</span>
              </div>
              {resellers.length === 0 ? (
                <div className="px-5 py-12 text-center"><p className="text-sm font-medium">Belum ada inquiry reseller.</p><p className="mt-1 text-xs text-krem/50">Pengajuan calon mitra akan tampil di sini.</p></div>
              ) : (
                <>
                <div className="bj-admin-wide-table hidden overflow-x-auto p-2 sm:p-3 xl:block"><table className="w-full min-w-[760px] text-left text-sm">
                  <thead className="border-b border-garis text-[11px] font-semibold tracking-[0.12em] text-aksen uppercase">
                    <tr>
                      <th className="px-4 py-3">Calon Mitra</th>
                      <th className="px-4 py-3">Kota & Volume</th>
                      <th className="px-4 py-3">Pesan</th>
                      <th className="px-4 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-garis">
                    {resellers.map((r) => (
                      <tr key={r.id} className="transition-colors hover:bg-kopi/35">
                        <td className="px-4 py-3.5 align-top">
                          <p className="font-medium text-krem">{r.name}</p>
                          <p className="mt-0.5 text-xs text-krem/60">
                            {r.business_name ? `${r.business_name} · ` : ''}{r.phone}
                          </p>
                        </td>
                        <td className="px-4 py-3.5 align-top">
                          <p className="font-medium text-krem">{r.city}</p>
                          <p className="mt-0.5 text-xs text-krem/55">{r.estimated_volume}</p>
                        </td>
                        <td className="max-w-xs px-4 py-3.5 align-top text-krem/75">{r.message || '-'}</td>
                        <td className="px-4 py-3.5 align-top">
                          <select
                            className="bj-input !rounded-full !py-2 !text-xs"
                            value={r.status}
                            onChange={(e) => handleResellerStatus(r.id, e.target.value)}
                          >
                            {RESELLER_STATUSES.map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table></div>
                <div className="bj-admin-fold-cards space-y-2 p-3 xl:hidden">
                  {resellers.map((r) => (
                    <article key={r.id} className="rounded-xl border border-garis p-3.5">
                      <div className="flex items-start justify-between gap-3"><div className="min-w-0"><h3 className="truncate text-sm font-semibold">{r.name}</h3><p className="mt-1 truncate text-xs text-krem/60">{r.business_name ? `${r.business_name} · ` : ''}{r.phone}</p></div><span className="shrink-0 rounded-full bg-aksen/10 px-2.5 py-1 text-[10px] font-semibold text-aksen">{r.city}</span></div>
                      <p className="mt-3 text-xs text-krem/70">Perkiraan volume: {r.estimated_volume}</p>
                      {r.message && <p className="mt-2 rounded-lg bg-kopi/40 p-2.5 text-xs text-krem/65">{r.message}</p>}
                      <select className="bj-input mt-3 !py-2 !text-xs" value={r.status} onChange={(e) => handleResellerStatus(r.id, e.target.value)} aria-label={`Status inquiry dari ${r.name}`}>
                        {RESELLER_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </article>
                  ))}
                </div>
                </>
              )}
            </section>
          )}
        </main>
      </div>
    </div>
  )
}
