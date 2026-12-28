import { formatRp } from '../lib/api.js'

function statusColor(status) {
  if (status === 'Selesai') return 'bg-emerald-500'
  if (status === 'Siap Dikirim/Diambil') return 'bg-aksen'
  if (status === 'Diproses') return 'bg-amber-400'
  return 'bg-merah'
}

function Summary({ label, value, detail }) {
  return (
    <div className="bj-card relative overflow-hidden rounded-2xl p-5">
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-xs font-medium text-krem/60">{label}</p>
        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-aksen/55" />
      </div>
      <p className="text-[clamp(1.45rem,2vw,1.8rem)] font-semibold tracking-tight text-krem tabular-nums">{value}</p>
      <p className="mt-2 text-[11px] text-krem/50">{detail}</p>
    </div>
  )
}

export default function AdminOverview({ orders, products, resellers, stats, setTab }) {
  return (
    <div className="space-y-6">
      <section aria-label="Ringkasan usaha" className="bj-admin-summary-grid grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Summary label="Nilai semua pesanan" value={formatRp(stats.omzet)} detail={`${orders.length} transaksi tercatat`} />
        <Summary label="Menunggu konfirmasi" value={stats.menunggu} detail="Pesanan yang perlu diperiksa" />
        <Summary label="Produk tersedia" value={`${stats.tersedia} / ${products.length}`} detail="Varian yang bisa dipesan" />
        <Summary label="Inquiry reseller baru" value={stats.resellerBaru} detail={`${resellers.length} pengajuan total`} />
      </section>

      <section className="bj-card overflow-hidden rounded-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-garis px-5 py-4 sm:px-6">
          <div>
            <h2 className="text-base font-semibold">Pesanan terbaru</h2>
            <p className="mt-0.5 text-xs text-krem/55">Maksimal lima pesanan terakhir.</p>
          </div>
          <button type="button" onClick={() => setTab('orders')} className="rounded-xl border border-garis px-3.5 py-2 text-xs font-medium text-krem/75 transition-colors hover:border-aksen hover:text-aksen">Buka semua pesanan</button>
        </div>

        {orders.length === 0 ? (
          <p className="px-5 py-10 text-center text-sm text-krem/55">Belum ada pesanan masuk.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="bg-kopi/20 text-xs text-krem/55">
                <tr><th className="px-5 py-3 font-medium">Kode / pelanggan</th><th className="px-5 py-3 font-medium">Produk</th><th className="px-5 py-3 font-medium">Status</th><th className="px-5 py-3 text-right font-medium">Total</th></tr>
              </thead>
              <tbody className="divide-y divide-garis">
                {orders.slice(0, 5).map((order) => (
                  <tr key={order.id} className="hover:bg-kopi/20">
                    <td className="px-5 py-3.5"><p className="font-medium text-krem">{order.customer_name}</p><p className="mt-0.5 text-xs text-aksen">{order.order_code}</p></td>
                    <td className="px-5 py-3.5 text-krem/75">{order.product_name}<span className="mt-0.5 block text-xs text-krem/50">{order.quantity} pak</span></td>
                    <td className="px-5 py-3.5"><span className="inline-flex items-center gap-2 text-xs text-krem/80"><span className={`h-2 w-2 rounded-full ${statusColor(order.status)}`} />{order.status}</span></td>
                    <td className="px-5 py-3.5 text-right font-semibold tabular-nums">{formatRp(order.total_price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => setTab('products')} className="rounded-xl bg-aksen px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-[filter,transform] hover:brightness-105 active:scale-[0.98]">Kelola produk</button>
        <button type="button" onClick={() => setTab('content')} className="rounded-xl border border-garis bg-white px-4 py-2.5 text-xs font-medium text-krem/75 hover:border-aksen hover:text-aksen">Ubah konten website</button>
        <button type="button" onClick={() => setTab('resellers')} className="rounded-xl border border-garis bg-white px-4 py-2.5 text-xs font-medium text-krem/75 hover:border-aksen hover:text-aksen">Lihat reseller</button>
      </div>
    </div>
  )
}
