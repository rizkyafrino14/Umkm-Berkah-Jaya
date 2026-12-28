import { useState } from 'react'
import PageShell, { Spinner } from './PageShell.jsx'
import { api } from '../lib/api.js'

export default function ResellerPage() {
  const [form, setForm] = useState({
    name: '',
    business_name: '',
    phone: '',
    email: '',
    city: '',
    estimated_volume: '',
    message: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await api.createResellerInquiry(form)
      setSent(true)
      setForm({
        name: '',
        business_name: '',
        phone: '',
        email: '',
        city: '',
        estimated_volume: '',
        message: '',
      })
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <PageShell
      active="Reseller"
      eyebrow="Kemitraan & Partai Besar"
      title="Jadi mitra"
      accent="reseller"
      subtitle="Butuh suplai kulit lumpia atau kulit dimsum rutin untuk usaha kuliner, katering, atau toko frozen? Kirimkan data Anda dan tim kami akan segera menghubungi."
    >
      {sent ? (
        <div className="bj-card bj-alert-in p-7 sm:p-9">
          <p className="text-xs font-semibold tracking-[0.16em] text-aksen uppercase">Terkirim</p>
          <h2 className="mt-2 text-3xl font-medium">Inquiry reseller diterima!</h2>
          <p className="mt-3 text-sm leading-relaxed text-krem/70">
            Terima kasih atas minat bermitra dengan Berkah Jaya. Data Anda sudah masuk ke sistem kami dan akan ditindaklanjuti lewat WhatsApp/telepon.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setSent(false)}
              className="inline-flex min-h-11 items-center rounded-full bg-merah px-6 text-sm font-medium text-krem transition-[transform,filter] duration-200 ease-halus hover:brightness-110 active:scale-[0.98]"
            >
              Kirim inquiry lain
            </button>
            <a
              href="#/"
              className="inline-flex min-h-11 items-center rounded-full border border-krem/25 px-6 text-sm text-krem transition-[color,border-color,background-color,transform] duration-200 ease-halus hover:border-aksen hover:text-aksen active:scale-[0.98]"
            >
              Kembali ke beranda
            </a>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bj-card space-y-5 p-6 sm:p-8">
          {error && (
            <div className="bj-alert-in rounded-xl border border-merah/50 bg-merah/15 px-4 py-3 text-sm text-krem">
              {error}
            </div>
          )}

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="r_name" className="mb-1.5 block text-sm text-krem/80">
                Nama Lengkap <span className="text-merah">*</span>
              </label>
              <input
                id="r_name"
                type="text"
                className="bj-input"
                placeholder="Nama Anda"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>
            <div>
              <label htmlFor="r_business" className="mb-1.5 block text-sm text-krem/80">
                Nama Usaha (opsional)
              </label>
              <input
                id="r_business"
                type="text"
                className="bj-input"
                placeholder="Misal: Warung Dimsum Laris"
                value={form.business_name}
                onChange={(e) => setForm({ ...form, business_name: e.target.value })}
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="r_phone" className="mb-1.5 block text-sm text-krem/80">
                No. WhatsApp / HP <span className="text-merah">*</span>
              </label>
              <input
                id="r_phone"
                type="tel"
                inputMode="numeric"
                pattern="[0-9]{10,20}"
                maxLength={20}
                autoComplete="tel-national"
                title="Masukkan 10 sampai 20 angka tanpa spasi atau tanda baca."
                className="bj-input"
                placeholder="08xxxxxxxxxx (angka saja)"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, '').slice(0, 20) })}
                required
              />
            </div>
            <div>
              <label htmlFor="r_email" className="mb-1.5 block text-sm text-krem/80">
                Email (opsional)
              </label>
              <input
                id="r_email"
                type="email"
                className="bj-input"
                placeholder="nama@usaha.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="r_city" className="mb-1.5 block text-sm text-krem/80">
                Kota / Kabupaten <span className="text-merah">*</span>
              </label>
              <input
                id="r_city"
                type="text"
                className="bj-input"
                placeholder="Contoh: Semarang / Salatiga"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                required
              />
            </div>
            <div>
              <label htmlFor="r_vol" className="mb-1.5 block text-sm text-krem/80">
                Perkiraan Kebutuhan / Minggu <span className="text-merah">*</span>
              </label>
              <input
                id="r_vol"
                type="text"
                className="bj-input"
                placeholder="Contoh: 50–100 pak / minggu"
                value={form.estimated_volume}
                onChange={(e) => setForm({ ...form, estimated_volume: e.target.value })}
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="r_msg" className="mb-1.5 block text-sm text-krem/80">
              Pesan / Rincian Kebutuhan (opsional)
            </label>
            <textarea
              id="r_msg"
              rows="4"
              className="bj-input"
              placeholder="Ceritakan varian kulit yang diminati, frekuensi pengambilan, atau pertanyaan lainnya."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
          </div>

          <div className="flex justify-end border-t border-garis pt-5">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-merah px-7 text-sm font-medium text-krem transition-[transform,filter] duration-200 ease-halus hover:scale-[1.02] hover:brightness-110 active:scale-[0.98] disabled:opacity-60"
            >
              {submitting && <Spinner />}
              {submitting ? 'Mengirim...' : 'Kirim Permintaan Kemitraan'}
            </button>
          </div>
        </form>
      )}
    </PageShell>
  )
}
