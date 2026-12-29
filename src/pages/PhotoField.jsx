import { useEffect, useRef, useState } from 'react'

const PRESETS = {
  logo: { title: 'Logo usaha', width: 640, height: 640, minWidth: 640, minHeight: 640, ratioLabel: '1:1 persegi' },
  product: { title: 'Foto produk', width: 1200, height: 1200, minWidth: 1000, minHeight: 1000, ratioLabel: '1:1 persegi' },
  hero: { title: 'Foto cerita pembuka', width: 1000, height: 1000, minWidth: 1000, minHeight: 1000, ratioLabel: '1:1 persegi' },
  gallery: { title: 'Foto galeri', width: 1000, height: 1250, minWidth: 1000, minHeight: 1250, ratioLabel: '4:5 potret' },
  recipe: { title: 'Foto resep', width: 1200, height: 900, minWidth: 1200, minHeight: 900, ratioLabel: '4:3 lanskap' },
}

function photoUrl(value, kind) {
  if (!value) return kind === 'logo' ? '/logo-bj.png' : ''
  if (/^(https?:\/\/|\/)/i.test(value)) return value
  return `/foto/${value}-1200.webp`
}

function CropDialog({ file, kind, onClose, onUpload }) {
  const preset = PRESETS[kind]
  const [source, setSource] = useState('')
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [imageInfo, setImageInfo] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [dragging, setDragging] = useState(false)
  const previewRef = useRef(null)
  const dragRef = useRef(null)

  useEffect(() => {
    const objectUrl = URL.createObjectURL(file)
    const image = new Image()
    image.onload = () => setImageInfo({ width: image.naturalWidth, height: image.naturalHeight })
    image.onerror = () => setError('Browser tidak dapat membaca file foto ini.')
    image.src = objectUrl
    setSource(objectUrl)
    return () => URL.revokeObjectURL(objectUrl)
  }, [file])

  const saveCrop = async () => {
    if (!imageInfo || !source) return
    setError('')
    setSaving(true)
    try {
      const image = new Image()
      image.src = source
      await image.decode()

      const ratio = preset.width / preset.height
      let cropWidth = image.naturalWidth
      let cropHeight = cropWidth / ratio
      if (cropHeight > image.naturalHeight) {
        cropHeight = image.naturalHeight
        cropWidth = cropHeight * ratio
      }
      cropWidth /= zoom
      cropHeight /= zoom
      const maxX = Math.max(0, image.naturalWidth - cropWidth)
      const maxY = Math.max(0, image.naturalHeight - cropHeight)
      const frame = previewRef.current?.getBoundingClientRect()
      const previewScale = frame ? Math.max(frame.width / image.naturalWidth, frame.height / image.naturalHeight) : 1
      const cropX = Math.max(0, Math.min(maxX, maxX / 2 - pan.x / (previewScale * zoom)))
      const cropY = Math.max(0, Math.min(maxY, maxY / 2 - pan.y / (previewScale * zoom)))

      const canvas = document.createElement('canvas')
      canvas.width = preset.width
      canvas.height = preset.height
      const context = canvas.getContext('2d')
      if (!context) throw new Error('Browser tidak dapat membuka editor foto.')
      context.imageSmoothingQuality = 'high'
      context.drawImage(image, cropX, cropY, cropWidth, cropHeight, 0, 0, preset.width, preset.height)
      const croppedFile = await new Promise((resolve, reject) => canvas.toBlob((blob) => blob ? resolve(new File([blob], `${kind}-berkah-jaya.webp`, { type: 'image/webp' })) : reject(new Error('Foto gagal diproses.')), 'image/webp', 0.9))
      await onUpload(croppedFile)
      onClose()
    } catch (caught) {
      setError(caught.message || 'Foto gagal diunggah.')
    } finally {
      setSaving(false)
    }
  }

  const previewAspect = `${preset.width} / ${preset.height}`
  const sourceTooSmall = imageInfo && (imageInfo.width < preset.minWidth || imageInfo.height < preset.minHeight)

  const movePhoto = (event) => {
    if (!dragRef.current || !imageInfo || !previewRef.current) return
    const dx = event.clientX - dragRef.current.x
    const dy = event.clientY - dragRef.current.y
    dragRef.current = { x: event.clientX, y: event.clientY }
    const frame = previewRef.current.getBoundingClientRect()
    const scale = Math.max(frame.width / imageInfo.width, frame.height / imageInfo.height) * zoom
    const maxX = Math.max(0, (imageInfo.width * scale - frame.width) / 2)
    const maxY = Math.max(0, (imageInfo.height * scale - frame.height) / 2)
    setPan((current) => ({
      x: Math.max(-maxX, Math.min(maxX, current.x + dx)),
      y: Math.max(-maxY, Math.min(maxY, current.y + dy)),
    }))
  }

  return (
    <div className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-black/75 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section role="dialog" aria-modal="true" aria-labelledby="crop-title" className="bj-card my-4 w-full max-w-xl rounded-3xl p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div><h2 id="crop-title" className="font-hias text-2xl font-medium">Atur {preset.title.toLowerCase()}</h2><p className="mt-1 text-xs text-krem/60">Rasio keluaran {preset.ratioLabel} · {preset.width} × {preset.height} px · WebP</p></div>
          <button type="button" onClick={onClose} aria-label="Tutup editor foto" className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-garis text-krem/75 hover:border-aksen hover:text-aksen">×</button>
        </div>

        <div
          ref={previewRef}
          className={`mx-auto mt-5 w-full max-w-[340px] overflow-hidden rounded-2xl bg-black/50 ${dragging ? 'cursor-grabbing' : 'cursor-grab'}`}
          style={{ aspectRatio: previewAspect, touchAction: 'none' }}
          onPointerDown={(event) => { dragRef.current = { x: event.clientX, y: event.clientY }; setDragging(true); event.currentTarget.setPointerCapture(event.pointerId) }}
          onPointerMove={movePhoto}
          onPointerUp={() => { dragRef.current = null; setDragging(false) }}
          onPointerCancel={() => { dragRef.current = null; setDragging(false) }}
        >
          {source && <img src={source} alt="Pratinjau crop foto" draggable="false" className="h-full w-full select-none object-cover" style={{ transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})` }} />}
          <div className="pointer-events-none relative -mt-full h-full w-full" aria-hidden="true">
            <div className="absolute inset-0 grid grid-cols-3 divide-x divide-white/35"><i /><i /><i /></div>
            <div className="absolute inset-0 grid grid-rows-3 divide-y divide-white/35"><i /><i /><i /></div>
          </div>
        </div>

        <p className={`mt-3 text-center text-[11px] ${sourceTooSmall ? 'text-merah' : 'text-krem/55'}`}>Sumber: {imageInfo ? `${imageInfo.width} × ${imageInfo.height} px` : 'membaca ukuran foto…'} · Maksimal 15 MB</p>
        {sourceTooSmall && <p className="mt-1 text-center text-[11px] text-merah">Resolusi sumber belum memenuhi minimum {preset.minWidth} × {preset.minHeight} px.</p>}
        <div className="mt-4 flex items-center gap-4">
          <label className="min-w-0 flex-1 text-xs text-krem/70">Zoom
            <input type="range" min="1" max="2.5" step="0.01" value={zoom} onChange={(event) => setZoom(Number(event.target.value))} className="mt-2 block w-full accent-[var(--aksen)]" />
          </label>
          <button type="button" onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }) }} className="shrink-0 rounded-full border border-garis px-3 py-2 text-[11px] text-krem/75 hover:border-aksen">Atur ulang</button>
        </div>
        <p className="mt-2 text-center text-[11px] text-krem/50">Tarik foto untuk mengatur posisi crop.</p>
        {error && <p role="alert" className="mt-4 rounded-xl border border-merah/50 bg-merah/15 px-3 py-2 text-xs text-krem">{error}</p>}
        <div className="mt-5 flex justify-end gap-2">
          <button type="button" onClick={onClose} disabled={saving} className="rounded-full border border-garis px-4 py-2.5 text-xs font-medium text-krem/75 hover:border-aksen">Batal</button>
          <button type="button" onClick={saveCrop} disabled={!imageInfo || sourceTooSmall || saving} className="min-w-32 rounded-full bg-merah px-4 py-2.5 text-xs font-semibold text-krem disabled:opacity-60">{saving ? 'Memproses…' : 'Crop & Unggah'}</button>
        </div>
      </section>
    </div>
  )
}

export default function PhotoField({ label, value, kind, help, onChange, onUpload }) {
  const preset = PRESETS[kind]
  const [file, setFile] = useState(null)
  const [error, setError] = useState('')
  const currentUrl = photoUrl(value, kind)

  const selectFile = (event) => {
    const next = event.target.files?.[0]
    event.target.value = ''
    if (!next) return
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(next.type)) {
      setError('Pilih foto JPG, PNG, atau WebP.')
      return
    }
    if (next.size > 15 * 1024 * 1024) {
      setError('Ukuran foto asli maksimal 15 MB.')
      return
    }
    setError('')
    setFile(next)
  }

  return (
    <div className="rounded-2xl border border-garis p-3">
      <div className="flex items-center gap-3">
        <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-kopi/40" style={{ aspectRatio: `${preset.width} / ${preset.height}` }}>
          {currentUrl && <img src={currentUrl} alt={`Pratinjau ${label.toLowerCase()}`} className="h-full w-full object-cover" />}
        </div>
        <div className="min-w-0 flex-1"><p className="text-xs font-medium text-krem/85">{label}</p><p className="mt-1 text-[10px] text-krem/50">{preset.ratioLabel} · minimal {preset.minWidth} × {preset.minHeight} px</p>{help && <p className="mt-1 text-[10px] leading-snug text-krem/45">{help}</p>}</div>
        <label className="inline-flex min-h-9 shrink-0 cursor-pointer items-center rounded-full border border-garis px-3 text-[11px] font-semibold hover:border-aksen hover:text-aksen">Ganti foto<input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={selectFile} /></label>
      </div>
      {error && <p role="alert" className="mt-2 text-[11px] text-merah">{error}</p>}
      {file && <CropDialog file={file} kind={kind} onClose={() => setFile(null)} onUpload={async (cropped) => { const url = await onUpload(cropped, kind); onChange(url) }} />}
    </div>
  )
}
