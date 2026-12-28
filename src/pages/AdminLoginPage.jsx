import { useState } from 'react'
import PageShell, { Spinner } from './PageShell.jsx'
import { api, setAdminToken } from '../lib/api.js'
import { usaha } from '../data.js'

export default function AdminLoginPage({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await api.login({ email, password })
      setAdminToken(res.token)
      onLogin(res.user)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <PageShell
      eyebrow="Panel Pengelola"
      title="Login"
      accent="Admin"
      subtitle="Masuk untuk mengelola katalog produk, stok, pesanan masuk, dan inquiry reseller Berkah Jaya."
      adminPanel
    >
      <div className="mx-auto max-w-md">
        <form onSubmit={handleSubmit} className="bj-card space-y-5 p-7 sm:p-9">
          <div className="flex items-center gap-3.5 border-b border-garis pb-5">
            <img src={usaha.logo || '/logo-bj.png'} alt="" width="44" height="44" className="h-11 w-11 shrink-0 rounded-xl border border-garis bg-kopi/60 p-1 object-contain" />
            <div>
              <h2 className="font-hias text-2xl leading-tight font-semibold text-krem">{usaha.nama}</h2>
              <p className="text-xs text-krem/60">Akses khusus pengelola toko</p>
            </div>
          </div>

          {error && (
            <div className="bj-alert-in rounded-xl border border-merah/50 bg-merah/15 px-4 py-3 text-sm text-krem">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="admin_email" className="mb-1.5 block text-xs font-medium text-krem/80">
              Email Admin
            </label>
            <input
              id="admin_email"
              type="email"
              className="bj-input"
              placeholder="admin@berkahjaya.id"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="admin_pass" className="mb-1.5 block text-xs font-medium text-krem/80">
              Password
            </label>
            <input
              id="admin_pass"
              type="password"
              className="bj-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-merah px-6 text-sm font-medium text-krem shadow-lg transition-[transform,filter] duration-200 ease-halus hover:scale-[1.01] hover:brightness-110 active:scale-[0.98] disabled:opacity-60"
          >
            {loading && <Spinner />}
            {loading ? 'Memproses...' : 'Masuk Dashboard →'}
          </button>
        </form>
      </div>
    </PageShell>
  )
}
