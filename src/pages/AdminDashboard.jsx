import { useEffect, useMemo, useState } from 'react'
import PageShell, { Spinner } from './PageShell.jsx'
import AdminLoginPage from './AdminLoginPage.jsx'
import { api, formatRp, getAdminToken, setAdminToken } from '../lib/api.js'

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
  tebal: '',
  cocok: '',
  ket: '',
  is_available: true,
}

const NAV_TABS = [
  { id: 'overview', label: 'Ringkasan' },
  { id: 'orders', label: 'Pesanan' },
  { id: 'products', label: 'Produk' },
  { id: 'resellers', label: 'Reseller' },
]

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
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}

function statusDotClass(status) {
  if (status === 'Selesai') return 'bg-emerald-500'
  if (status === 'Siap Dikirim/Diambil') return 'bg-aksen'
  if (status === 'Diproses') return 'bg-amber-400'
  return 'bg-merah'
}

export default function AdminDashboard() {
  const [user, setUser] = useState(null)
  const [checkingAuth, setCheckingAuth] = useState(Boolean(getAdminToken()))
  const [tab, setTab] = useState('overview')

  const [orders, setOrders] = useState([])
  const [products, setProducts] = useState([])
  const [resellers, setResellers] = useState([])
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
      const [o, p, r] = await Promise.all([
        api.adminOrders(),
        api.adminProducts(),
        api.adminResellers(),
      ])
      setOrders(o.data || [])
      setProducts(p.data || [])
      setResellers(r.data || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoadingData(false)
    }
  }

  useEffect(() => {
    if (user) loadAll()
  }, [user])

  const stats = useMemo(() => {
    const menunggu = orders.filter((o) => o.status === 'Menunggu Konfirmasi').length
    const diproses = orders.filter((o) => o.status === 'Diproses').length
    const siap = orders.filter((o) => o.status === 'Siap Dikirim/Diambil').length
    const selesai = orders.filter((o) => o.status === 'Selesai').length
    const omzet = orders.reduce((sum, o) => sum + (Number(o.total_price) || 0), 0)
    const selesaiOmzet = orders
      .filter((o) => o.status === 'Selesai')
      .reduce((sum, o) => sum + (Number(o.total_price) || 0), 0)
    const tersedia = products.filter((p) => p.is_available).length
    const resellerBaru = resellers.filter((r) => r.status === 'Baru').length

    const statusBars = [
      { label: 'Baru', full: 'Menunggu Konfirmasi', count: menunggu },
      { label: 'Proses', full: 'Diproses', count: diproses },
      { label: 'Siap', full: 'Siap Dikirim/Diambil', count: siap },
      { label: 'Selesai', full: 'Selesai', count: selesai },
    ]
    const maxBar = Math.max(1, ...statusBars.map((b) => b.count))

    return {
      menunggu,
      diproses,
      siap,
      selesai,
      omzet,
      selesaiOmzet,
      tersedia,
      resellerBaru,
      statusBars,
      maxBar,
    }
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
      <PageShell title="Admin" accent="Berkah Jaya">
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
    <PageShell wide>
      {/* Header sambutan ala bento dashboard */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-aksen uppercase">Panel Pengelola</p>
          <h1 className="mt-1 font-hias text-3xl font-medium sm:text-4xl">
            Selamat Datang, <span className="emas text-aksen">{user.name || 'Admin'}</span>
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {tanggalHariIni && (
            <span className="rounded-full border border-garis bg-arang/80 px-4 py-2 text-xs font-medium text-krem/80">
              {tanggalHariIni}
            </span>
          )}
          <button
            type="button"
            onClick={loadAll}
            className="rounded-full border border-garis bg-arang/80 px-4 py-2 text-xs font-medium text-krem/85 transition-[color,border-color,transform] duration-200 ease-halus hover:border-aksen hover:text-aksen active:scale-[0.97]"
          >
            Muat Ulang
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-full border border-merah/50 bg-merah/10 px-4 py-2 text-xs font-medium text-krem transition-[color,border-color,background-color,transform] duration-200 ease-halus hover:bg-merah hover:text-krem active:scale-[0.97]"
          >
            Keluar
          </button>
        </div>
      </div>

      {notice && (
        <div className="bj-alert-in mb-5 rounded-2xl border border-aksen/50 bg-aksen/15 px-4 py-3 text-sm text-aksen">
          {notice}
        </div>
      )}
      {error && (
        <div className="bj-alert-in mb-5 rounded-2xl border border-merah/50 bg-merah/15 px-4 py-3 text-sm text-krem">
          {error}
        </div>
      )}

      {/* Layout dengan rail ikon vertikal di desktop & pill bar di mobile */}
      <div className="grid gap-6 lg:grid-cols-[68px_1fr] lg:items-start">
        {/* Sidebar Rail */}
        <aside aria-label="Navigasi Dashboard" className="lg:sticky lg:top-24">
          <div className="flex flex-wrap gap-2 rounded-3xl border border-garis bg-arang/85 p-2 shadow-sm lg:flex-col lg:items-center lg:py-3">
            {NAV_TABS.map((item) => {
              const aktif = tab === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  title={item.label}
                  aria-label={item.label}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-2xl px-3.5 py-2.5 text-xs font-medium transition-[color,background-color,transform] duration-200 ease-halus active:scale-95 lg:h-11 lg:w-11 lg:justify-center lg:rounded-full lg:p-0 ${
                    aktif
                      ? 'bg-aksen text-kopi shadow-sm'
                      : 'text-krem/70 hover:bg-kopi/60 hover:text-krem'
                  }`}
                >
                  <TabIcon id={item.id} className="h-4 w-4 shrink-0" />
                  <span className="lg:hidden">{item.label}</span>
                </button>
              )
            })}
          </div>
        </aside>

        {/* Konten Utama */}
        <div className="min-w-0">
          {loadingData ? (
            <div className="bj-card flex items-center gap-3 rounded-3xl p-8 text-sm text-krem/70">
              <Spinner /> Memuat data dashboard...
            </div>
          ) : tab === 'overview' ? (
            <div className="space-y-6">
              {/* Baris atas: 3 Kartu Bento */}
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {/* Kartu 1: Highlight Nilai Pesanan */}
                <div className="bj-card flex flex-col justify-between rounded-3xl p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-krem">Ringkasan Penjualan</p>
                      <p className="text-xs text-krem/55">Akumulasi seluruh pesanan</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setTab('orders')}
                      aria-label="Lihat semua pesanan"
                      className="grid h-9 w-9 place-items-center rounded-full border border-garis text-xs text-krem/75 transition-[color,border-color,transform] duration-200 ease-halus hover:border-aksen hover:text-aksen active:scale-90"
                    >
                      ↗
                    </button>
                  </div>

                  <div className="mt-4 rounded-2xl bg-aksen p-5 text-kopi shadow-md">
                    <p className="text-[11px] font-semibold tracking-wider uppercase opacity-80">Total Nilai Pesanan</p>
                    <p className="mt-2 font-hias text-3xl font-semibold tabular-nums sm:text-4xl">
                      {formatRp(stats.omzet)}
                    </p>
                    <div className="mt-4 flex items-center justify-between text-xs opacity-85">
                      <span>{orders.length} transaksi</span>
                      <span>Selesai: {formatRp(stats.selesaiOmzet)}</span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between rounded-2xl border border-garis bg-kopi/40 px-4 py-3">
                    <div>
                      <p className="text-[11px] text-krem/60">Menunggu Konfirmasi</p>
                      <p className="font-hias text-2xl font-semibold text-krem tabular-nums">
                        {stats.menunggu} pesanan
                      </p>
                    </div>
                    <span className="rounded-full bg-merah/20 px-2.5 py-1 text-[11px] font-semibold text-merah">
                      Perlu aksi
                    </span>
                  </div>
                </div>

                {/* Kartu 2: Distribusi Status Pesanan (Bar Chart) */}
                <div className="bj-card flex flex-col justify-between rounded-3xl p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-krem">Status Pesanan</p>
                      <p className="text-xs text-krem/55">Sebaran alur produksi</p>
                    </div>
                    <span className="rounded-full bg-aksen/15 px-3 py-1 text-[11px] font-semibold text-aksen">
                      {orders.length} total
                    </span>
                  </div>

                  <div className="mt-6 grid h-44 grid-cols-4 items-end gap-3 border-b border-garis pb-3">
                    {stats.statusBars.map((bar) => {
                      const pct = Math.max(18, Math.round((bar.count / stats.maxBar) * 100))
                      const highlight = bar.count === stats.maxBar && bar.count > 0
                      return (
                        <button
                          key={bar.label}
                          type="button"
                          onClick={() => {
                            setOrderStatusFilter(bar.full)
                            setTab('orders')
                          }}
                          className="group flex h-full flex-col items-center justify-end gap-2"
                        >
                          <span className="rounded-full bg-kopi/70 px-2 py-0.5 text-[10px] font-semibold text-krem tabular-nums">
                            {bar.count}
                          </span>
                          <div
                            style={{ height: `${pct}%` }}
                            className={`w-full rounded-t-2xl transition-[height,filter] duration-300 ease-halus group-hover:brightness-110 ${
                              highlight ? 'bg-aksen' : 'bg-aksen/35'
                            }`}
                          />
                        </button>
                      )
                    })}
                  </div>
                  <div className="mt-2 grid grid-cols-4 gap-3 text-center text-[11px] font-medium text-krem/60">
                    {stats.statusBars.map((b) => (
                      <span key={b.label}>{b.label}</span>
                    ))}
                  </div>
                </div>

                {/* Kartu 3: Katalog & Kemitraan */}
                <div className="bj-card flex flex-col justify-between rounded-3xl p-5 sm:p-6 md:col-span-2 xl:col-span-1">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-krem">Katalog & Reseller</p>
                      <p className="text-xs text-krem/55">Ketersediaan stok & mitra</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setTab('products')}
                      aria-label="Kelola produk"
                      className="grid h-9 w-9 place-items-center rounded-full border border-garis text-xs text-krem/75 transition-[color,border-color,transform] duration-200 ease-halus hover:border-aksen hover:text-aksen active:scale-90"
                    >
                      ↗
                    </button>
                  </div>

                  <div className="my-5 space-y-4">
                    <div className="rounded-2xl border border-garis bg-kopi/40 p-4">
                      <div className="flex items-baseline justify-between">
                        <span className="text-xs text-krem/65">Varian Aktif</span>
                        <span className="font-hias text-3xl font-semibold text-krem tabular-nums">
                          {stats.tersedia}
                          <span className="text-base text-krem/45">/{products.length}</span>
                        </span>
                      </div>
                      <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-kopi/80">
                        <div
                          className="h-full rounded-full bg-aksen transition-[width] duration-500 ease-halus"
                          style={{
                            width: `${products.length ? Math.round((stats.tersedia / products.length) * 100) : 0}%`,
                          }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between rounded-2xl border border-garis bg-kopi/40 p-4">
                      <div>
                        <p className="text-xs text-krem/65">Inquiry Reseller</p>
                        <p className="mt-0.5 font-hias text-2xl font-semibold text-krem tabular-nums">
                          {resellers.length} pengajuan
                        </p>
                      </div>
                      <span className="rounded-full bg-aksen/15 px-3 py-1 text-xs font-semibold text-aksen">
                        {stats.resellerBaru} baru
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setTab('products')}
                      className="rounded-full bg-aksen px-4 py-2.5 text-xs font-semibold text-kopi transition-[transform,filter] duration-200 ease-halus hover:brightness-110 active:scale-[0.98]"
                    >
                      Kelola Produk
                    </button>
                    <button
                      type="button"
                      onClick={() => setTab('resellers')}
                      className="rounded-full border border-garis bg-kopi/50 px-4 py-2.5 text-xs font-medium text-krem transition-[color,border-color,transform] duration-200 ease-halus hover:border-aksen hover:text-aksen active:scale-[0.98]"
                    >
                      Cek Reseller
                    </button>
                  </div>
                </div>
              </div>

              {/* Baris bawah: Tabel Pesanan Terbaru + Reseller Terbaru */}
              <div className="grid gap-5 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
                <div className="bj-card min-w-0 rounded-3xl p-5 sm:p-6">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div>
                      <h2 className="font-hias text-2xl font-medium">Pesanan Terbaru</h2>
                      <p className="text-xs text-krem/55">5 transaksi terakhir masuk</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setTab('orders')}
                      className="rounded-full border border-garis px-3.5 py-1.5 text-xs font-medium text-krem/80 transition-[color,border-color,transform] duration-200 ease-halus hover:border-aksen hover:text-aksen active:scale-[0.97]"
                    >
                      Lihat semua →
                    </button>
                  </div>

                  {orders.length === 0 ? (
                    <p className="py-6 text-center text-sm text-krem/60">Belum ada pesanan masuk.</p>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[520px] text-left text-xs sm:text-sm">
                        <thead className="border-b border-garis text-[11px] text-krem/55">
                          <tr>
                            <th className="py-2.5 pr-3 font-medium">Pelanggan</th>
                            <th className="px-3 py-2.5 font-medium">Produk</th>
                            <th className="px-3 py-2.5 font-medium">Status</th>
                            <th className="py-2.5 pl-3 text-right font-medium">Total</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-garis">
                          {orders.slice(0, 5).map((o) => (
                            <tr key={o.id} className="hover:bg-kopi/30">
                              <td className="py-3 pr-3">
                                <p className="font-medium text-krem">{o.customer_name}</p>
                                <p className="text-[11px] text-aksen tabular-nums">{o.order_code}</p>
                              </td>
                              <td className="px-3 py-3 text-krem/80">
                                {o.product_name}
                                <span className="block text-[11px] text-krem/55">{o.quantity} pak</span>
                              </td>
                              <td className="px-3 py-3">
                                <span className="inline-flex items-center gap-1.5 text-xs text-krem/85">
                                  <span className={`h-2 w-2 rounded-full ${statusDotClass(o.status)}`} />
                                  {o.status}
                                </span>
                              </td>
                              <td className="py-3 pl-3 text-right font-semibold text-krem tabular-nums">
                                {formatRp(o.total_price)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                <div className="bj-card min-w-0 rounded-3xl p-5 sm:p-6">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div>
                      <h2 className="font-hias text-2xl font-medium">Calon Mitra</h2>
                      <p className="text-xs text-krem/55">Inquiry reseller terbaru</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setTab('resellers')}
                      className="rounded-full border border-garis px-3.5 py-1.5 text-xs font-medium text-krem/80 transition-[color,border-color,transform] duration-200 ease-halus hover:border-aksen hover:text-aksen active:scale-[0.97]"
                    >
                      Semua →
                    </button>
                  </div>

                  {resellers.length === 0 ? (
                    <p className="py-6 text-center text-sm text-krem/60">Belum ada inquiry reseller.</p>
                  ) : (
                    <div className="space-y-3">
                      {resellers.slice(0, 4).map((r) => (
                        <div
                          key={r.id}
                          className="flex items-center justify-between gap-3 rounded-2xl border border-garis bg-kopi/40 p-3.5"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-krem">{r.name}</p>
                            <p className="truncate text-xs text-krem/55">
                              {r.city} · {r.estimated_volume}
                            </p>
                          </div>
                          <span className="shrink-0 rounded-full bg-aksen/15 px-2.5 py-1 text-[11px] font-semibold text-aksen">
                            {r.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : tab === 'orders' ? (
            <div className="space-y-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <input
                  type="search"
                  className="bj-input !rounded-full sm:max-w-xs"
                  placeholder="Cari kode, nama, HP, atau produk..."
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                />
                <select
                  className="bj-input !rounded-full sm:w-56"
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

              <div className="bj-card overflow-x-auto rounded-3xl p-2 sm:p-4">
                {filteredOrders.length === 0 ? (
                  <p className="p-8 text-center text-sm text-krem/60">
                    {orders.length === 0 ? 'Belum ada pesanan masuk.' : 'Tidak ada pesanan yang cocok dengan filter.'}
                  </p>
                ) : (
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
                )}
              </div>
            </div>
          ) : tab === 'products' ? (
            <div className="grid gap-6 lg:grid-cols-[360px_minmax(0,1fr)] lg:items-start">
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

              <div className="bj-card min-w-0 overflow-x-auto rounded-3xl p-2 sm:p-4">
                <table className="w-full min-w-[600px] text-left text-sm">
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
                </table>
              </div>
            </div>
          ) : (
            <div className="bj-card overflow-x-auto rounded-3xl p-2 sm:p-4">
              {resellers.length === 0 ? (
                <p className="p-8 text-center text-sm text-krem/60">Belum ada inquiry reseller.</p>
              ) : (
                <table className="w-full min-w-[760px] text-left text-sm">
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
                </table>
              )}
            </div>
          )}
        </div>
      </div>
    </PageShell>
  )
}
