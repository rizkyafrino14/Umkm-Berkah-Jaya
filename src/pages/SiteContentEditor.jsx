import { useState } from 'react'
import PhotoField from './PhotoField.jsx'

const inputClass = 'bj-input'

function Field({ label, value, onChange, multiline = false, hint, required = true, type = 'text', inputMode, pattern, maxLength }) {
  const Control = multiline ? 'textarea' : 'input'
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-krem/80">{label}{required ? <span className="ml-1 text-merah" aria-hidden="true">*</span> : <span className="ml-1 text-krem/45">(opsional)</span>}</span>
      <Control className={inputClass} type={multiline ? undefined : type} inputMode={inputMode} pattern={pattern} maxLength={maxLength} required={required} rows={multiline ? 3 : undefined} value={value ?? ''} onChange={(event) => onChange(event.target.value)} />
      {hint && <span className="mt-1 block text-[11px] text-krem/50">{hint}</span>}
    </label>
  )
}

function Section({ title, description, children }) {
  return (
    <section className="bj-card space-y-4 rounded-3xl p-5 sm:p-6">
      <header className="border-b border-garis pb-3">
        <h2 className="font-hias text-2xl font-medium">{title}</h2>
        {description && <p className="mt-1 text-xs text-krem/55">{description}</p>}
      </header>
      {children}
    </section>
  )
}

const labelsKonten = {
  deskripsiHero: 'Deskripsi bagian pembuka', judulGaleri: 'Judul galeri', subjudulGaleri: 'Aksen judul galeri',
  deskripsiProduk: 'Deskripsi katalog', judulProduk: 'Judul katalog', labelLumpia: 'Label kulit lumpia', judulLumpia: 'Judul kulit lumpia',
  deskripsiLumpia: 'Deskripsi kulit lumpia', tombolLumpia: 'Teks tombol kulit lumpia', judulCaraPesan: 'Judul cara pesan',
  judulKisah: 'Judul cerita usaha', deskripsiKisah: 'Deskripsi cerita usaha', judulResep: 'Judul resep',
  deskripsiResep: 'Deskripsi resep', judulSimpan: 'Judul penyimpanan', judulFaq: 'Judul FAQ',
  judulFooter: 'Judul ajakan di footer', aksenFooter: 'Aksen ajakan di footer',
}

const contentGroups = [
  { id: 'identity', label: 'Identitas usaha', summary: 'Nama, kontak, logo, alamat, dan jam usaha.' },
  { id: 'seo', label: 'SEO & domain', summary: 'Alamat website, verifikasi, dan indeks mesin pencari.' },
  { id: 'home', label: 'Halaman utama', summary: 'Teks pembuka, katalog, lumpia, dan ajakan pesan.' },
  { id: 'story', label: 'Cerita usaha', summary: 'Cerita pembuka dan perjalanan Berkah Jaya.' },
  { id: 'media', label: 'Media & galeri', summary: 'Judul dan foto kreasi yang ditampilkan.' },
  { id: 'recipes', label: 'Resep & penyimpanan', summary: 'Resep, bahan, langkah, dan saran penyimpanan.' },
  { id: 'help', label: 'Cara pesan & FAQ', summary: 'Alur pemesanan dan pertanyaan pelanggan.' },
]

const contentKeys = {
  home: ['deskripsiHero', 'deskripsiProduk', 'judulProduk', 'labelLumpia', 'judulLumpia', 'deskripsiLumpia', 'tombolLumpia', 'judulFooter', 'aksenFooter'],
  story: ['judulKisah', 'deskripsiKisah'],
  media: ['judulGaleri', 'subjudulGaleri'],
  recipes: ['judulResep', 'deskripsiResep', 'judulSimpan'],
  help: ['judulCaraPesan', 'judulFaq'],
}

export default function SiteContentEditor({ value, onChange, onUploadImage, saving }) {
  const [activeGroup, setActiveGroup] = useState('identity')
  if (!value) return null
  const update = (section, key, next) => onChange({ ...value, [section]: { ...value[section], [key]: next } })
  const updateItem = (section, index, next) => {
    const list = [...value[section]]
    list[index] = next
    onChange({ ...value, [section]: list })
  }
  const setPair = (section, index, column, next) => {
    const item = [...value[section][index]]
    item[column] = next
    updateItem(section, index, item)
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-krem/60">Ubah informasi usaha dan teks yang tampil di halaman publik. Kolom bertanda * wajib diisi.</p>
        <button type="submit" form="site-content-form" disabled={saving} className="inline-flex min-h-11 items-center justify-center rounded-full bg-merah px-5 text-sm font-semibold text-krem disabled:opacity-60">{saving ? 'Menyimpan…' : 'Simpan Perubahan'}</button>
      </div>

      <div className="bj-admin-content-layout grid gap-4 lg:grid-cols-[220px_minmax(0,1fr)] lg:items-start">
        <nav aria-label="Kelompok konten website" className="bj-card flex gap-2 overflow-x-auto rounded-2xl p-2 lg:sticky lg:top-24 lg:flex-col lg:gap-1">
          {contentGroups.map((group) => (
            <button key={group.id} type="button" onClick={() => setActiveGroup(group.id)} aria-pressed={activeGroup === group.id} className={`min-w-[160px] rounded-xl px-3 py-2.5 text-left transition-colors lg:min-w-0 ${activeGroup === group.id ? 'bg-aksen text-white shadow-sm' : 'text-krem/75 hover:bg-kopi/45 hover:text-krem'}`}>
              <span className="block text-xs font-semibold">{group.label}</span>
              <span className={`mt-1 hidden text-[10px] leading-snug lg:block ${activeGroup === group.id ? 'text-white/80' : 'text-krem/45'}`}>{group.summary}</span>
            </button>
          ))}
        </nav>

      <form id="site-content-form" onSubmit={(event) => { event.preventDefault(); onChange(value, true) }} className="min-w-0 space-y-5">
        {activeGroup === 'identity' && <Section title="Identitas usaha" description="Informasi dasar yang dipakai di header, kontak, dan hasil pencarian.">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Nama usaha" value={value.usaha.nama} onChange={(v) => update('usaha', 'nama', v)} />
            <Field label="Kota / wilayah" value={value.usaha.kota} required={false} onChange={(v) => update('usaha', 'kota', v)} />
            <Field label="Nomor WhatsApp (10–20 angka)" value={value.usaha.whatsapp} type="tel" inputMode="numeric" pattern="[0-9]{10,20}" maxLength={20} onChange={(v) => update('usaha', 'whatsapp', v.replace(/\D/g, '').slice(0, 20))} />
            <Field label="Jam operasional" value={value.usaha.jam} required={false} onChange={(v) => update('usaha', 'jam', v)} />
            <Field label="Alamat" value={value.usaha.alamat} required={false} onChange={(v) => update('usaha', 'alamat', v)} />
            <Field label="Tautan peta" value={value.usaha.peta} required={false} onChange={(v) => update('usaha', 'peta', v)} />
          </div>
          <PhotoField label="Logo usaha" value={value.usaha.logo} kind="logo" help="Dipakai di header dan footer." onChange={(url) => update('usaha', 'logo', url)} onUpload={onUploadImage} />
        </Section>}

        {activeGroup === 'seo' && <Section title="SEO dan domain" description="Pengaturan nama domain dan verifikasi situs di Google Search Console.">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Alamat website" value={value.usaha.url} required={false} onChange={(v) => update('usaha', 'url', v)} />
            <Field label="Kode verifikasi Google" value={value.usaha.verifikasiGoogle} required={false} onChange={(v) => update('usaha', 'verifikasiGoogle', v)} />
          </div>
          <label className="flex items-start gap-3 border-t border-garis pt-4 text-xs text-krem/75">
            <input type="checkbox" checked={Boolean(value.usaha.contoh)} onChange={(event) => update('usaha', 'contoh', event.target.checked)} className="mt-0.5 accent-[var(--aksen)]" />
            <span>Tandai website sebagai contoh agar mesin pencari tidak mengindeksnya.</span>
          </label>
        </Section>}

        {(activeGroup === 'home' || activeGroup === 'story' || activeGroup === 'media' || activeGroup === 'recipes' || activeGroup === 'help') && <Section title={contentGroups.find((group) => group.id === activeGroup)?.label || 'Konten'} description="Teks yang tampil di bagian website ini.">
          <div className="grid gap-4 md:grid-cols-2">{(contentKeys[activeGroup] || []).map((key) => <Field key={key} label={labelsKonten[key] || key} value={value.konten[key]} multiline={String(value.konten[key] || '').length > 65} onChange={(v) => update('konten', key, v)} />)}</div>
        </Section>}

        {activeGroup === 'story' && <Section title="Cerita pembuka" description="Foto utama yang tampil di samping animasi 3D pada adegan pembuka.">
          <PhotoField label="Foto cerita pembuka" value={value.usaha.fotoHero} kind="hero" help="Gunakan foto produk atau proses produksi yang jelas." onChange={(url) => update('usaha', 'fotoHero', url)} onUpload={onUploadImage} />
          <div className="space-y-4">{value.cerita.map(([title, text], i) => <div key={i} className="grid gap-3 rounded-2xl border border-garis p-4 md:grid-cols-2"><Field label={`Adegan ${i + 1}: judul`} value={title} onChange={(v) => setPair('cerita', i, 0, v)} /><Field label="Teks" value={text} multiline onChange={(v) => setPair('cerita', i, 1, v)} /></div>)}</div>
        </Section>}

        {activeGroup === 'story' && <Section title="Kisah usaha" description="Perjalanan dan informasi latar usaha.">
          <div className="space-y-3">{value.kisah.map(([title, text], i) => <div key={i} className="grid gap-3 rounded-2xl border border-garis p-4 md:grid-cols-2"><Field label="Judul" value={title} onChange={(v) => setPair('kisah', i, 0, v)} /><Field label="Cerita" value={text} multiline onChange={(v) => setPair('kisah', i, 1, v)} /></div>)}</div>
        </Section>}

        {activeGroup === 'media' && <Section title="Galeri" description="Foto isi dengan nama aset lokal atau URL gambar yang tersedia.">
          <div className="space-y-4">{value.pameran.map((item, i) => <div key={i} className="space-y-3 rounded-2xl border border-garis p-4"><PhotoField label={`Foto galeri ${i + 1}`} value={item.foto} kind="gallery" onChange={(url) => updateItem('pameran', i, { ...item, foto: url })} onUpload={onUploadImage} /><div className="grid gap-3 md:grid-cols-2"><Field label="Judul" value={item.judul} onChange={(v) => updateItem('pameran', i, { ...item, judul: v })} /><Field label="Deskripsi" value={item.teks} onChange={(v) => updateItem('pameran', i, { ...item, teks: v })} /></div></div>)}</div>
        </Section>}

        {activeGroup === 'help' && <Section title="Cara pesan" description="Langkah yang ditampilkan kepada pelanggan sebelum memesan.">
          <div className="space-y-3">{value.caraPesan.map(([title, text], i) => <div key={i} className="grid gap-3 rounded-2xl border border-garis p-4 md:grid-cols-2"><Field label="Judul langkah" value={title} onChange={(v) => setPair('caraPesan', i, 0, v)} /><Field label="Penjelasan" value={text} multiline onChange={(v) => setPair('caraPesan', i, 1, v)} /></div>)}</div>
        </Section>}

        {activeGroup === 'recipes' && <Section title="Resep" description="Bahan ditulis satu item per baris. Foto menerima nama aset lokal atau URL.">
          <div className="space-y-5">{value.resep.map((recipe, i) => <article key={i} className="space-y-3 rounded-2xl border border-garis p-4"><h3 className="font-medium text-aksen">Resep {i + 1}</h3><PhotoField label={`Foto resep ${i + 1}`} value={recipe.foto} kind="recipe" onChange={(url) => updateItem('resep', i, { ...recipe, foto: url })} onUpload={onUploadImage} /><div className="grid gap-3 sm:grid-cols-2"><Field label="Nama resep" value={recipe.nama} onChange={(v) => updateItem('resep', i, { ...recipe, nama: v })} /><Field label="Porsi" value={recipe.porsi} onChange={(v) => updateItem('resep', i, { ...recipe, porsi: v })} /><Field label="Waktu" value={recipe.waktu} onChange={(v) => updateItem('resep', i, { ...recipe, waktu: v })} /><Field label="Jenis kulit" value={recipe.kulit} onChange={(v) => updateItem('resep', i, { ...recipe, kulit: v })} /><Field label="Bahan (satu per baris)" value={(recipe.bahan || []).join('\n')} multiline onChange={(v) => updateItem('resep', i, { ...recipe, bahan: v.split('\n').map((line) => line.trim()).filter(Boolean) })} /></div><div className="space-y-2"><p className="text-xs font-medium text-krem/75">Langkah</p>{recipe.langkah.map(([title, text], step) => <div key={step} className="grid gap-3 rounded-xl bg-kopi/30 p-3 sm:grid-cols-2"><Field label={`Langkah ${step + 1}`} value={title} onChange={(v) => { const langkah = [...recipe.langkah]; langkah[step] = [v, langkah[step][1]]; updateItem('resep', i, { ...recipe, langkah }) }} /><Field label="Petunjuk" value={text} multiline onChange={(v) => { const langkah = [...recipe.langkah]; langkah[step] = [langkah[step][0], v]; updateItem('resep', i, { ...recipe, langkah }) }} /></div>)}</div></article>)}</div>
        </Section>}

        {activeGroup === 'recipes' && <Section title="Penyimpanan kulit" description="Panduan masa simpan dan cara menjaga kulit tetap lentur.">
          <div className="space-y-3">{value.simpan.map((item, i) => <div key={i} className="grid gap-3 rounded-2xl border border-garis p-4 md:grid-cols-3">{item.map((text, col) => <Field key={col} label={['Tempat', 'Lama', 'Saran'][col]} value={text} multiline={col === 2} onChange={(v) => setPair('simpan', i, col, v)} />)}</div>)}</div>
        </Section>}

        {activeGroup === 'help' && <Section title="Pertanyaan umum" description="Pertanyaan yang sering ditanyakan dan jawabannya.">
          <div className="space-y-3">{value.tanyaJawab.map((item, i) => <div key={i} className="grid gap-3 rounded-2xl border border-garis p-4 md:grid-cols-2"><Field label="Pertanyaan" value={item[0]} onChange={(v) => setPair('tanyaJawab', i, 0, v)} /><Field label="Jawaban" value={item[1]} multiline onChange={(v) => setPair('tanyaJawab', i, 1, v)} /></div>)}</div>
        </Section>}

      </form>
      </div>
    </div>
  )
}
