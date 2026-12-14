import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useApp } from '../store/AppContext'
import { Navbar, MobileNav } from '../components/Navbar'
import { PrintIcon, FileIcon, UploadIcon, ChevronRightIcon, CheckIcon } from '../components/Icons'

const SERVICES = [
  { id: 'Print', label: 'Print', icon: PrintIcon, desc: 'Cetak dokumen hitam putih atau berwarna', pricePerPage: 300 },
  { id: 'Fotocopy', label: 'Fotocopy', icon: FileIcon, desc: 'Fotocopy dokumen dengan cepat', pricePerPage: 200 },
  { id: 'Jilid', label: 'Jilid', icon: BookIcon, desc: 'Jilid spiral, ring, soft/hard cover', pricePerPage: 0 },
  { id: 'Print + Jilid', label: 'Print + Jilid', icon: PackageIcon, desc: 'Paket cetak dan jilid lengkap', pricePerPage: 350 },
]

const PAPER_SIZES = ['A4', 'F4/Folio', 'A3', 'Letter']
const BINDINGS = ['-', 'Ring Binding', 'Soft Cover', 'Hard Cover', 'Spiral']

function BookIcon({ size = 20, style }: any) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>
}
function PackageIcon({ size = 20, style }: any) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M16.5 9.4l-9-5.19M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 002 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
}

export default function PrintJilid() {
  const navigate = useNavigate()
  const { printConfig, setPrintConfig, uploadedFile, addToCart, showToast } = useApp()
  const [config, setConfig] = useState(printConfig)

  const update = (k: string, v: any) => setConfig(c => ({ ...c, [k]: v }))

  const pricePerPage = SERVICES.find(s => s.id === config.service)?.pricePerPage || 300
  const estimatedPrice = config.service === 'Jilid'
    ? (config.binding === 'Hard Cover' ? 35000 : config.binding === 'Soft Cover' ? 25000 : 15000)
    : pricePerPage * config.pages * config.copies + (config.binding !== '-' ? 15000 : 0)

  const handleContinue = () => {
    setPrintConfig(config)
    if (!uploadedFile) { navigate('/upload'); return }
    addToCart({
      id: Date.now(),
      name: `${config.service} - ${uploadedFile.name}`,
      price: estimatedPrice,
      qty: 1,
      type: 'print',
      printConfig: { ...config, fileName: uploadedFile.name },
    })
    showToast('Layanan print ditambahkan ke keranjang!')
    navigate('/keranjang')
  }

  return (
    <div style={{ background: '#F8FAFC', fontFamily: "'Poppins', sans-serif", minHeight: '100vh', paddingBottom: 80 }}>
      <Navbar />

      <div className="max-w-5xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold mb-1" style={{ color: '#1F2937' }}>Layanan Print & Jilid</h1>
        <p className="text-sm mb-8" style={{ color: '#6B7280' }}>Konfigurasi layanan cetak dan jilid dokumenmu</p>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-5">

            {/* Service selection */}
            <div className="bg-white rounded-xl p-5" style={{ border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
              <h3 className="font-semibold mb-4" style={{ color: '#1F2937' }}>Pilih Layanan</h3>
              <div className="grid grid-cols-2 gap-3">
                {SERVICES.map(s => (
                  <button
                    key={s.id}
                    onClick={() => update('service', s.id)}
                    className="text-left p-4 rounded-xl transition-all relative"
                    style={{
                      border: `1.5px solid ${config.service === s.id ? '#0F5132' : '#E5E7EB'}`,
                      background: config.service === s.id ? '#E8F5EE' : 'white',
                    }}
                  >
                    {config.service === s.id && (
                      <span className="absolute top-3 right-3 w-5 h-5 rounded-full flex items-center justify-center" style={{ background: '#0F5132' }}>
                        <CheckIcon size={12} className="text-white" />
                      </span>
                    )}
                    <s.icon size={20} style={{ color: config.service === s.id ? '#0F5132' : '#6B7280' } as any} />
                    <p className="font-semibold text-sm mt-2 mb-0.5" style={{ color: '#1F2937' }}>{s.label}</p>
                    <p className="text-xs" style={{ color: '#9CA3AF' }}>{s.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Document upload */}
            <div className="bg-white rounded-xl p-5" style={{ border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
              <h3 className="font-semibold mb-4" style={{ color: '#1F2937' }}>Dokumen</h3>
              {uploadedFile ? (
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl" style={{ background: '#E8F5EE', border: '1px solid #22C55E' }}>
                  <FileIcon size={20} style={{ color: '#22C55E' } as any} />
                  <div className="flex-1">
                    <p className="text-sm font-medium" style={{ color: '#1F2937' }}>{uploadedFile.name}</p>
                    <p className="text-xs" style={{ color: '#6B7280' }}>{uploadedFile.size}</p>
                  </div>
                  <button onClick={() => navigate('/upload')} className="text-xs font-medium px-3 py-1.5 rounded-lg transition-colors hover:bg-green-100" style={{ color: '#0F5132' }}>
                    Ganti
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => navigate('/upload')}
                  className="w-full rounded-xl p-8 flex flex-col items-center justify-center text-center transition-all hover:border-green-500"
                  style={{ border: '2px dashed #E5E7EB', background: '#F8FAFC' }}
                >
                  <UploadIcon size={32} style={{ color: '#0F5132' } as any} />
                  <p className="font-medium mt-3 mb-1" style={{ color: '#1F2937' }}>Unggah Dokumen</p>
                  <p className="text-xs" style={{ color: '#9CA3AF' }}>PDF, DOC, DOCX, JPG, PNG — max 50MB</p>
                  <span className="mt-3 px-4 py-2 rounded-lg text-sm font-semibold text-white" style={{ background: '#0F5132' }}>Pilih File</span>
                </button>
              )}
            </div>

            {/* Configuration */}
            <div className="bg-white rounded-xl p-5 space-y-4" style={{ border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
              <h3 className="font-semibold" style={{ color: '#1F2937' }}>Konfigurasi Cetak</h3>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5" style={{ color: '#374151' }}>Jumlah Halaman</label>
                  <input type="number" min={1} value={config.pages} onChange={e => update('pages', parseInt(e.target.value) || 1)}
                    className="w-full px-3 py-2.5 rounded-lg text-sm outline-none" style={{ border: '1px solid #E5E7EB', color: '#1F2937' }}
                    onFocus={e => { e.target.style.borderColor = '#0F5132'; e.target.style.boxShadow = '0 0 0 3px rgba(15,81,50,0.1)' }}
                    onBlur={e => { e.target.style.borderColor = '#E5E7EB'; e.target.style.boxShadow = 'none' }} />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5" style={{ color: '#374151' }}>Jumlah Copy</label>
                  <input type="number" min={1} value={config.copies} onChange={e => update('copies', parseInt(e.target.value) || 1)}
                    className="w-full px-3 py-2.5 rounded-lg text-sm outline-none" style={{ border: '1px solid #E5E7EB', color: '#1F2937' }}
                    onFocus={e => { e.target.style.borderColor = '#0F5132'; e.target.style.boxShadow = '0 0 0 3px rgba(15,81,50,0.1)' }}
                    onBlur={e => { e.target.style.borderColor = '#E5E7EB'; e.target.style.boxShadow = 'none' }} />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#374151' }}>Ukuran Kertas</label>
                <div className="flex flex-wrap gap-2">
                  {PAPER_SIZES.map(s => (
                    <button key={s} onClick={() => update('paperSize', s)}
                      className="px-3 py-1.5 rounded-lg text-sm font-medium transition-all"
                      style={{ border: `1px solid ${config.paperSize === s ? '#0F5132' : '#E5E7EB'}`, background: config.paperSize === s ? '#E8F5EE' : 'white', color: config.paperSize === s ? '#0F5132' : '#6B7280' }}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#374151' }}>Warna Cetak</label>
                <div className="flex gap-3">
                  {['Hitam Putih', 'Berwarna'].map(c => (
                    <button key={c} onClick={() => update('color', c)}
                      className="flex-1 py-2 rounded-lg text-sm font-medium transition-all"
                      style={{ border: `1.5px solid ${config.color === c ? '#0F5132' : '#E5E7EB'}`, background: config.color === c ? '#E8F5EE' : 'white', color: config.color === c ? '#0F5132' : '#6B7280' }}>
                      {c === 'Hitam Putih' ? '⬛ ' : '🌈 '}{c}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#374151' }}>Jenis Jilid</label>
                <div className="flex flex-wrap gap-2">
                  {BINDINGS.map(b => (
                    <button key={b} onClick={() => update('binding', b)}
                      className="px-3 py-1.5 rounded-lg text-sm font-medium transition-all"
                      style={{ border: `1px solid ${config.binding === b ? '#0F5132' : '#E5E7EB'}`, background: config.binding === b ? '#E8F5EE' : 'white', color: config.binding === b ? '#0F5132' : '#6B7280' }}>
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: '#374151' }}>Catatan Tambahan</label>
                <textarea
                  placeholder="Misal: halaman 1-20 berwarna, sisanya hitam putih"
                  value={config.notes}
                  onChange={e => update('notes', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2.5 rounded-lg text-sm outline-none resize-none"
                  style={{ border: '1px solid #E5E7EB', color: '#1F2937' }}
                  onFocus={e => { e.target.style.borderColor = '#0F5132'; e.target.style.boxShadow = '0 0 0 3px rgba(15,81,50,0.1)' }}
                  onBlur={e => { e.target.style.borderColor = '#E5E7EB'; e.target.style.boxShadow = 'none' }}
                />
              </div>
            </div>
          </div>

          {/* Summary */}
          <div>
            <div className="bg-white rounded-xl p-5 sticky top-20" style={{ border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
              <h3 className="font-semibold mb-4" style={{ color: '#1F2937' }}>Ringkasan</h3>
              <div className="space-y-2 text-sm mb-4">
                {[
                  ['Layanan', config.service],
                  ['Kertas', config.paperSize],
                  ['Halaman', `${config.pages} hal × ${config.copies} copy`],
                  ['Warna', config.color],
                  ['Jilid', config.binding],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between" style={{ borderBottom: '1px solid #F3F4F6', paddingBottom: 8 }}>
                    <span style={{ color: '#6B7280' }}>{k}</span>
                    <span className="font-medium" style={{ color: '#1F2937' }}>{v}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between items-center pt-2 mb-5">
                <span className="font-semibold" style={{ color: '#1F2937' }}>Estimasi Harga</span>
                <span className="font-bold text-lg" style={{ color: '#0F5132' }}>Rp {estimatedPrice.toLocaleString('id-ID')}</span>
              </div>
              <p className="text-xs mb-5" style={{ color: '#9CA3AF' }}>*Harga final dikonfirmasi oleh operator setelah dokumen diterima</p>
              <button
                onClick={handleContinue}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-95"
                style={{ background: '#0F5132' }}
              >
                {uploadedFile ? 'Tambah ke Keranjang' : 'Upload Dokumen Dulu'}
                <ChevronRightIcon size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
      <MobileNav />
    </div>
  )
}
