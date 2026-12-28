import { useEffect, useMemo, useState } from 'react'
import PageShell, { Spinner } from './PageShell.jsx'
import { api, formatRp } from '../lib/api.js'
import { usaha } from '../data.js'

const KATEGORI_LABEL = {
  semua: 'Semua',
  kulit_dimsum: 'Kulit Dimsum',
  kulit_lumpia: 'Kulit Lumpia',
  dimsum: 'Dimsum',
}

function formatTanggalSekarang(date = new Date()) {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      weekday: 'long',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date)
  } catch {
    return date.toLocaleString('id-ID')
  }
}

export default function OrderPage() {
  const [products, setProducts] = useState([])
  const [loadingProducts, setLoadingProducts] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [kategori, setKategori] = useState('semua')
  const [cari, setCari] = useState('')

  const [form, setForm] = useState({
    product_id: '',
    customer_name: '',
    phone: '',
    address: '',
    quantity: 1,
    notes: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    let active = true
    api
      .getProducts()
      .then((res) => {
        if (!active) return
        const list = res.data || []
        setProducts(list)
        const firstAvailable = list.find((p) => p.is_available) || list[0]
        if (firstAvailable) {
          setForm((prev) => ({ ...prev, product_id: String(firstAvailable.id) }))
        }
      })
      .catch((err) => {
        if (active) setLoadError(err.message)
      })
      .finally(() => {
        if (active) setLoadingProducts(false)
      })
    return () => {
      active = false
    }
  }, [])

  const kategoriList = useMemo(() => {
    const uniq = new Set(products.map((p) => p.kategori).filter(Boolean))
    return ['semua', ...Array.from(uniq)]
  }, [products])

  const filteredProducts = useMemo(() => {
    const q = cari.trim().toLowerCase()
    return products.filter((p) => {
      if (kategori !== 'semua' && p.kategori !== kategori) return false
      if (!q) return true
      return (
        String(p.nama || '').toLowerCase().includes(q) ||
        String(p.ket || '').toLowerCase().includes(q) ||
        String(p.cocok || '').toLowerCase().includes(q)
      )
    })
  }, [products, kategori, cari])

  const selectedProduct = products.find((p) => String(p.id) === String(form.product_id))
  const qty = Math.max(1, Math.min(1000, Number(form.quantity) || 1))
  const estimasiTotal = selectedProduct ? selectedProduct.harga * qty : 0
  const tanggalCetak = useMemo(() => formatTanggalSekarang(), [result])

  const setQty = (next) => {
    const clamped = Math.max(1, Math.min(1000, Number(next) || 1))
    setForm((prev) => ({ ...prev, quantity: clamped }))
  }

  const handleCopyCode = async (code) => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // abaikan bila clipboard tidak tersedia
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const res = await api.createOrder({
        product_id: Number(form.product_id),
        customer_name: form.customer_name.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        quantity: qty,
        notes: form.notes.trim(),
      })
      setResult(res)
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  const resetForm = () => {
    setResult(null)
    setError('')
    setCopied(false)
    setForm((prev) => ({
      ...prev,
      customer_name: '',
      phone: '',
      address: '',
      quantity: 1,
      notes: '',
    }))
  }

  return (
    <PageShell
      wide
      active="Pesan"
      eyebrow="Self-Ordering · Cetak Struk"
      title="Pesan produk"
      accent="Berkah Jaya"
      subtitle="Pilih produk yang tersedia di katalog, lengkapi data, lalu simpan untuk mendapatkan struk verifikasi dan kode pelacakan pesanan."
    >
      {result ? (
        <div className="bj-fade-in mx-auto grid max-w-4xl gap-6 md:grid-cols-[380px_1fr] md:items-start">
          {/* Struk yang siap dicetak */}
          <div className="struk-cetak rounded-3xl border border-dashed border-garis bg-arang p-6 text-krem shadow-xl">
            <div className="border-b border-dashed border-garis pb-4 text-center">
              <p className="font-hias text-2xl font-semibold tracking-wide">{usaha.nama}</p>
              <p className="text-[11px] text-krem/60">{usaha.kota} · Struk Verifikasi Pesanan</p>
              <p className="mt-1.5 text-[11px] text-krem/70">{tanggalCetak} WIB</p>
            </div>

            <div className="space-y-1.5 border-b border-dashed border-garis py-4 text-xs">
              <div className="flex justify-between gap-2">
                <span className="text-krem/60">Kode</span>
                <span className="font-semibold text-aksen tabular-nums">{result.data.order_code}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-krem/60">Pemesan</span>
                <span className="text-right font-medium">{result.data.customer_name}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-krem/60">No. HP</span>
                <span className="tabular-nums">{form.phone}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-krem/60">Status</span>
                <span className="font-semibold">{result.data.status}</span>
              </div>
            </div>

            <div className="border-b border-dashed border-garis py-4 text-xs">
              <p className="mb-2 text-[10px] font-semibold tracking-[0.14em] text-krem/55 uppercase">Detail Order</p>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-medium text-krem">{result.data.product_name}</p>
                  <p className="text-krem/60">{result.data.quantity} pak</p>
                </div>
                <p className="font-semibold tabular-nums">{formatRp(result.data.total_price)}</p>
              </div>
              {form.notes && (
                <p className="mt-2 rounded-lg bg-kopi/50 px-2.5 py-1.5 text-[11px] text-krem/70">
                  Catatan: {form.notes}
                </p>
              )}
            </div>

            <div className="flex items-baseline justify-between pt-4">
              <span className="text-xs font-medium text-krem/70 uppercase">Total</span>
              <span className="font-hias text-3xl font-semibold text-aksen tabular-nums">
                {formatRp(result.data.total_price)}
              </span>
            </div>

            <p className="mt-4 text-center text-[10px] text-krem/50">
              Tunjukkan struk ini saat pengambilan pesanan untuk verifikasi.
            </p>
          </div>

          {/* Panel aksi */}
          <div className="no-print bj-card space-y-5 p-6 sm:p-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-aksen uppercase">Pesanan Tersimpan</p>
              <h2 className="mt-1 font-hias text-3xl font-medium">Siap Cetak & Konfirmasi</h2>
              <p className="mt-2 text-sm text-krem/70">
                Cetak atau simpan struk di samping sebagai bukti verifikasi tanggal dan kode pesanan Anda saat pengambilan.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-aksen px-6 text-sm font-semibold text-kopi shadow-sm transition-[transform,filter] duration-200 ease-halus hover:brightness-110 active:scale-[0.98]"
              >
                Cetak Struk
              </button>
              <button
                type="button"
                onClick={() => handleCopyCode(result.data.order_code)}
                className="inline-flex min-h-11 items-center rounded-full border border-garis bg-kopi/40 px-5 text-sm font-medium text-krem transition-[color,border-color,background-color,transform] duration-200 ease-halus hover:border-aksen hover:text-aksen active:scale-[0.98]"
              >
                {copied ? 'Kode Disalin ✓' : 'Salin Kode'}
              </button>
            </div>

            <div className="flex flex-wrap gap-3 border-t border-garis pt-5">
              <a
                href={result.whatsapp_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-merah px-6 text-sm font-medium text-krem shadow-lg transition-[transform,filter] duration-200 ease-halus hover:brightness-110 active:scale-[0.98]"
              >
                Kirim ke WhatsApp →
              </a>
              <a
                href={`#/cek-pesanan?kode=${encodeURIComponent(result.data.order_code)}`}
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-aksen/45 px-5 text-sm font-medium text-aksen transition-[color,border-color,background-color,transform] duration-200 ease-halus hover:bg-aksen/10 active:scale-[0.98]"
              >
                Lacak
              </a>
            </div>

            <button
              type="button"
              onClick={resetForm}
              className="text-xs text-krem/60 hover:text-krem hover:underline"
            >
              + Buat pesanan baru
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-[1.35fr_380px] lg:items-start">
          {/* Kolom kiri: Katalog menu gaya Self-Ordering */}
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="search"
                value={cari}
                onChange={(e) => setCari(e.target.value)}
                placeholder="Cari varian..."
                className="bj-input !w-full sm:!w-52 !rounded-full !py-2 !text-xs"
              />
              <div className="flex flex-wrap gap-1.5">
                {kategoriList.map((k) => {
                  const aktif = kategori === k
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setKategori(k)}
                      className={`min-h-10 rounded-full px-4 py-2 text-xs font-medium transition-[color,background-color,border-color,transform] duration-200 ease-halus active:scale-[0.97] ${
                        aktif
                          ? 'bg-aksen text-kopi shadow-sm'
                          : 'border border-garis bg-arang/70 text-krem/75 hover:border-aksen/50 hover:text-krem'
                      }`}
                    >
                      {KATEGORI_LABEL[k] || k.replace(/_/g, ' ')}
                    </button>
                  )
                })}
              </div>
            </div>

            {loadError && (
              <div className="bj-alert-in rounded-2xl border border-merah/50 bg-merah/15 px-4 py-3 text-sm text-krem">
                {loadError}
              </div>
            )}

            {loadingProducts ? (
              <div className="bj-card flex items-center gap-3 p-6 text-sm text-krem/65">
                <Spinner /> Memuat katalog produk...
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="bj-card p-8 text-center text-sm text-krem/60">
                Produk tidak ditemukan.
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((p) => {
                  const selected = String(form.product_id) === String(p.id)
                  return (
                    <div
                      key={p.id}
                      onClick={() => p.is_available && setForm((prev) => ({ ...prev, product_id: String(p.id) }))}
                      className={`group flex flex-col justify-between rounded-3xl border p-4 transition-[border-color,background-color,box-shadow,transform] duration-200 ease-halus ${
                        p.is_available ? 'cursor-pointer' : 'cursor-not-allowed opacity-55'
                      } ${
                        selected
                          ? 'border-aksen bg-aksen/10 ring-1 ring-aksen/40 shadow-lg'
                          : 'border-garis bg-arang/80 hover:border-aksen/45 hover:bg-arang'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span className="rounded-full bg-kopi/65 px-2.5 py-0.5 text-[10px] font-medium text-krem/75">
                            {p.isi} lbr/pak
                          </span>
                          {!p.is_available ? (
                            <span className="rounded-full bg-merah px-2 py-0.5 text-[10px] font-semibold text-krem uppercase">
                              Habis
                            </span>
                          ) : selected ? (
                            <span className="rounded-full bg-aksen px-2 py-0.5 text-[10px] font-semibold text-kopi">
                              Dipilih
                            </span>
                          ) : null}
                        </div>
                        <h3 className={`mt-3 font-hias text-xl leading-snug font-semibold ${selected ? 'text-aksen' : 'text-krem'}`}>
                          {p.nama}
                        </h3>
                        <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-krem/60">
                          {p.ket || p.cocok || 'Kulit segar lentur siap olah.'}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-2 border-t border-garis pt-3">
                        <span className="font-hias text-xl font-semibold text-aksen tabular-nums">
                          {formatRp(p.harga)}
                        </span>
                        <button
                          type="button"
                          disabled={!p.is_available}
                          onClick={(e) => {
                            e.stopPropagation()
                            if (selected) {
                              setQty(qty + 1)
                            } else {
                              setForm((prev) => ({ ...prev, product_id: String(p.id), quantity: 1 }))
                            }
                          }}
                          aria-label={`Pilih ${p.nama}`}
                          className={`grid h-10 w-10 place-items-center rounded-full text-sm font-bold transition-[transform,color,background-color,border-color] duration-200 ease-halus active:scale-90 sm:h-9 sm:w-9 ${
                            selected
                              ? 'bg-aksen text-kopi'
                              : 'border border-garis bg-kopi/60 text-krem hover:border-aksen hover:text-aksen'
                          }`}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}

            {/* Form data pemesan */}
            <div className="bj-card space-y-4 p-5 sm:p-6">
              <h2 className="font-hias text-2xl font-medium">Data Pemesan</h2>
              {error && (
                <div className="bj-alert-in rounded-xl border border-merah/50 bg-merah/15 px-4 py-3 text-sm text-krem">
                  {error}
                </div>
              )}
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block text-xs text-krem/70">Nama lengkap <span className="text-merah">*</span>
                <input
                  type="text"
                  className="bj-input"
                  placeholder="Nama Lengkap"
                  aria-label="Nama Lengkap"
                  value={form.customer_name}
                  onChange={(e) => setForm({ ...form, customer_name: e.target.value })}
                  required
                />
                </label>
                <label className="block text-xs text-krem/70">No. WhatsApp / HP (angka saja) <span className="text-merah">*</span>
                <input
                  type="tel"
                  className="bj-input"
                  inputMode="numeric"
                  pattern="[0-9]{10,20}"
                  maxLength={20}
                  autoComplete="tel-national"
                  title="Masukkan 10 sampai 20 angka tanpa spasi atau tanda baca."
                  placeholder="No. WhatsApp / HP (angka saja)"
                  aria-label="No. WhatsApp / HP"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, '').slice(0, 20) })}
                  required
                />
                </label>
              </div>
              <label className="block text-xs text-krem/70">Alamat pengiriman atau pengambilan <span className="text-merah">*</span>
              <textarea
                rows="2"
                className="bj-input"
                placeholder="Alamat pengiriman atau tulis 'Ambil di tempat'"
                aria-label="Alamat Pengiriman"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                required
              />
              </label>
              <input
                type="text"
                className="bj-input"
                placeholder="Catatan tambahan (opsional, mis: ambil besok pagi)"
                aria-label="Catatan tambahan"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
              />
            </div>
          </div>

          {/* Kolom kanan: Pratinjau Struk & Invoice gaya Hiddenfolk */}
          <aside className="space-y-4 lg:sticky lg:top-24">
            <div className="rounded-3xl border border-dashed border-garis bg-arang p-5 shadow-lg">
              <div className="border-b border-dashed border-garis pb-3 text-center">
                <p className="font-hias text-xl font-semibold tracking-wide">{usaha.nama}</p>
                <p className="text-[11px] text-krem/55">Pratinjau Struk Pesanan</p>
                <p className="mt-1 text-[10px] text-krem/60">{tanggalCetak} WIB</p>
              </div>

              <div className="border-b border-dashed border-garis py-4 text-xs">
                <p className="mb-2 text-[10px] font-semibold tracking-[0.14em] text-krem/55 uppercase">Order</p>
                {selectedProduct ? (
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-medium text-krem">{selectedProduct.nama}</p>
                      <p className="text-krem/60">{qty} pak × {formatRp(selectedProduct.harga)}</p>
                    </div>
                    <p className="font-semibold text-krem tabular-nums">{formatRp(estimasiTotal)}</p>
                  </div>
                ) : (
                  <p className="text-krem/50">Belum ada produk dipilih.</p>
                )}

                {selectedProduct && (
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="text-[11px] text-krem/60">Ubah jumlah</span>
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-garis bg-kopi/50 p-1">
                      <button
                        type="button"
                        onClick={() => setQty(qty - 1)}
                        className="grid h-9 w-9 place-items-center rounded-full text-sm transition-colors duration-200 ease-halus hover:bg-arang active:scale-90"
                        aria-label="Kurangi"
                      >
                        −
                      </button>
                      <input
                        type="number"
                        min="1"
                        max="1000"
                        value={form.quantity}
                        onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                        className="w-12 bg-transparent text-center text-xs font-semibold tabular-nums focus:outline-none"
                        aria-label="Jumlah pak"
                      />
                      <button
                        type="button"
                        onClick={() => setQty(qty + 1)}
                        className="grid h-9 w-9 place-items-center rounded-full text-sm transition-colors duration-200 ease-halus hover:bg-arang active:scale-90"
                        aria-label="Tambah"
                      >
                        +
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-baseline justify-between pt-4">
                <span className="text-xs font-medium text-krem/70">Total</span>
                <span className="font-hias text-3xl font-semibold text-aksen tabular-nums">
                  {formatRp(estimasiTotal)}
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting || loadingProducts || !form.product_id}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-merah px-7 text-sm font-medium text-krem shadow-lg transition-[transform,filter] duration-200 ease-halus hover:scale-[1.01] hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting && <Spinner />}
              {submitting ? 'Menyimpan pesanan...' : 'Simpan & Dapatkan Struk →'}
            </button>
          </aside>
        </form>
      )}
    </PageShell>
  )
}
