import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { usaha } from '../data.js'
import { formatRp } from '../lib/api.js'

function KukusanMark() {
  return (
    <svg className="receipt-kukusan" viewBox="0 0 104 78" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M30 18c-5-5 5-8 1-14M48 15c-5-5 5-8 1-13M66 18c-5-5 5-8 1-14" opacity=".65" />
        <path d="M10 43c0-9 19-16 42-16s42 7 42 16-19 16-42 16S10 52 10 43Z" />
        <path d="M10 43v13c0 9 19 16 42 16s42-7 42-16V43M13 54c7 8 23 13 39 13s32-5 39-13" />
        <path d="M22 45c0-6 5-13 10-16 5 3 10 10 10 16-4 4-16 4-20 0ZM25 39l4 5m3-10v9m6-5-3 6" />
        <path d="M42 39c0-6 5-13 10-16 5 3 10 10 10 16-4 4-16 4-20 0ZM45 33l4 5m3-10v9m6-5-3 6" />
        <path d="M62 45c0-6 5-13 10-16 5 3 10 10 10 16-4 4-16 4-20 0ZM65 39l4 5m3-10v9m6-5-3 6" />
        <path d="M20 59v5m11-2v6m11-4v7m10-7v7m11-7v7m11-9v6m11-9v5" opacity=".7" />
      </g>
    </svg>
  )
}

export default function OrderReceipt({ preview = false, date, code, customer, phone, address, status, product, quantity, total, notes }) {
  const unitPrice = quantity ? Number(total || 0) / Number(quantity) : 0
  return (
    <article className="struk-cetak order-receipt">
      <header className="receipt-header">
        <div className="receipt-brand">
          <img src={usaha.logo || '/logo-bj.png'} alt="" />
          <div>
            <p className="receipt-name">{usaha.nama}</p>
            <p className="receipt-location">{usaha.kota}</p>
          </div>
        </div>
        <KukusanMark />
      </header>
      <div className="receipt-heading">
        <div>
          <p className="receipt-eyebrow">{preview ? 'Pratinjau' : 'Bukti pesanan'}</p>
          <h2>Struk Pesanan</h2>
        </div>
        <span className="receipt-status">{preview ? 'Pratinjau' : status || 'Tersimpan'}</span>
      </div>
      <div className="receipt-meta">
        <div><span>Kode pesanan</span><strong>{code || 'Setelah disimpan'}</strong></div>
        <div><span>Tanggal</span><strong>{date} WIB</strong></div>
        {customer && <div><span>Pemesan</span><strong>{customer}</strong></div>}
        {phone && <div><span>WhatsApp</span><strong>{phone}</strong></div>}
        {address && <div><span>Alamat / pengambilan</span><strong>{address}</strong></div>}
      </div>
      <div className="receipt-items">
        <p className="receipt-eyebrow">Rincian produk</p>
        {product ? (
          <div className="receipt-item">
            <div><strong>{product}</strong><span>{quantity} pak × {formatRp(unitPrice)}</span></div>
            <strong>{formatRp(total)}</strong>
          </div>
        ) : <p className="receipt-empty">Pilih produk untuk melihat rincian.</p>}
        {notes && <p className="receipt-note">Catatan: {notes}</p>}
      </div>
      <div className="receipt-total">
        <span>Total pesanan</span>
        <strong>{formatRp(total)}</strong>
      </div>
      <footer className="receipt-footer">
        <span aria-hidden="true">◆</span>
        {preview ? 'Kode pesanan muncul setelah disimpan.' : 'Terima kasih. Tunjukkan struk ini saat pengambilan pesanan.'}
        <span aria-hidden="true">◆</span>
      </footer>
    </article>
  )
}

export function ReceiptPrintPreview({ receipt, onClose }) {
  const closeButton = useRef(null)

  useEffect(() => {
    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButton.current?.focus()
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
      previousFocus?.focus?.()
    }
  }, [onClose])

  return createPortal(
    <div className="receipt-print-overlay" role="dialog" aria-modal="true" aria-label="Pratinjau cetak struk">
      <div className="receipt-print-dialog">
        <div className="no-print receipt-print-actions">
          <div>
            <h2>Pratinjau cetak</h2>
            <p>Tekan Cetak untuk memilih printer atau Simpan sebagai PDF.</p>
          </div>
          <button ref={closeButton} type="button" onClick={onClose}>Tutup</button>
        </div>
        <OrderReceipt {...receipt} />
        <div className="no-print receipt-print-actions">
          <p>Jika dialog tidak muncul, gunakan menu Cetak di browser.</p>
          <button type="button" onClick={() => window.print()}>Cetak / Simpan PDF</button>
        </div>
      </div>
    </div>,
    document.body,
  )
}
