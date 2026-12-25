import { useEffect, useState } from 'react'
import PageShell, { Spinner } from './PageShell.jsx'
import { api, formatRp } from '../lib/api.js'

const STATUS_STEPS = [
  'Menunggu Konfirmasi',
  'Diproses',
  'Siap Dikirim/Diambil',
  'Selesai',
]

function getInitialCode() {
  try {
    const hash = window.location.hash || ''
    const qIndex = hash.indexOf('?')
    if (qIndex === -1) return ''
    return new URLSearchParams(hash.slice(qIndex + 1)).get('kode') || ''
  } catch {
    return ''
  }
}

export default function TrackOrderPage() {
  const [code, setCode] = useState(getInitialCode)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [order, setOrder] = useState(null)

  const searchOrder = async (targetCode) => {
    const clean = targetCode.trim().toUpperCase()
    if (!clean) return
    setLoading(true)
    setError('')
    setOrder(null)
    try {
      const res = await api.trackOrder(clean)
      setOrder(res.data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const initial = getInitialCode()
    if (initial) searchOrder(initial)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    searchOrder(code)
  }

  const currentStep = order ? STATUS_STEPS.indexOf(order.status) : -1

  return (
    <PageShell
      active="Cek Pesanan"
      eyebrow="Pelacakan Pesanan"
      title="Cek status"
      accent="pesanan"
      subtitle="Masukkan kode pesanan unik Anda (contoh: BJ-001) untuk melihat progres pembuatan hingga siap dikirim atau diambil."
    >
      <form onSubmit={handleSubmit} className="bj-card flex flex-col gap-3 p-5 sm:flex-row sm:p-6">
        <input
          type="text"
          className="bj-input font-medium tracking-wider uppercase"
          placeholder="Masukkan kode pesanan (mis. BJ-001)"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-merah px-7 text-sm font-medium text-krem transition-[transform,filter] duration-200 ease-halus hover:scale-[1.02] hover:brightness-110 active:scale-[0.98] disabled:opacity-60"
        >
          {loading && <Spinner />}
          {loading ? 'Mencari...' : 'Lacak Pesanan'}
        </button>
      </form>

      {error && (
        <div className="bj-alert-in mt-5 rounded-xl border border-merah/50 bg-merah/15 px-5 py-4 text-sm text-krem">
          {error}
        </div>
      )}

      {order && (
        <div className="bj-card bj-fade-in mt-6 p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-garis pb-5">
            <div>
              <p className="text-xs text-krem/55">Kode Pesanan</p>
              <h2 className="mt-1 font-hias text-4xl font-semibold text-aksen">{order.order_code}</h2>
            </div>
            <span className="rounded-full border border-aksen/45 bg-aksen/15 px-4 py-1.5 text-xs font-semibold text-aksen">
              {order.status}
            </span>
          </div>

          <ol className="mt-7 grid gap-3 sm:grid-cols-4">
            {STATUS_STEPS.map((label, idx) => {
              const done = currentStep >= idx
              return (
                <li
                  key={label}
                  className={`rounded-xl border p-4 transition-colors ${
                    done
                      ? 'border-aksen/55 bg-aksen/10 text-krem'
                      : 'border-garis bg-kopi/40 text-krem/45'
                  }`}
                >
                  <p className="font-hias text-lg text-aksen">0{idx + 1}</p>
                  <p className="mt-1 text-sm font-medium leading-snug">{label}</p>
                </li>
              )
            })}
          </ol>

          <dl className="mt-7 grid gap-4 border-t border-garis pt-5 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-krem/55">Nama Pemesan</dt>
              <dd className="mt-0.5 font-medium">{order.customer_name}</dd>
            </div>
            <div>
              <dt className="text-krem/55">Produk</dt>
              <dd className="mt-0.5 font-medium">
                {order.product_name} ({order.quantity} pak)
              </dd>
            </div>
            <div>
              <dt className="text-krem/55">Total Harga</dt>
              <dd className="mt-0.5 font-semibold text-aksen">{formatRp(order.total_price)}</dd>
            </div>
            <div>
              <dt className="text-krem/55">Alamat / Pengambilan</dt>
              <dd className="mt-0.5 text-krem/80">{order.address}</dd>
            </div>
          </dl>
        </div>
      )}
    </PageShell>
  )
}
