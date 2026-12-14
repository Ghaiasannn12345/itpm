import { useNavigate } from 'react-router'
import { useApp } from '../store/AppContext'
import { Navbar, MobileNav } from '../components/Navbar'
import { PrintIcon, PackageIcon, CheckCircleIcon, ArrowRightIcon, ClockIcon, StarIcon, ChevronRightIcon } from '../components/Icons'

const PRODUCTS = [
  { id: 1, name: 'Kaos UINMA Premium', price: 95000, img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop&auto=format', rating: 4.8, sold: 234 },
  { id: 2, name: 'Topi UINMA Snapback', price: 75000, img: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400&h=300&fit=crop&auto=format', rating: 4.9, sold: 187 },
  { id: 3, name: 'Totebag Canvas UINMA', price: 55000, img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop&auto=format', rating: 4.7, sold: 312 },
  { id: 4, name: 'Pin Set UINMA (5 pcs)', price: 35000, img: 'https://images.unsplash.com/photo-1608848461950-0fe51dfc41cb?w=400&h=300&fit=crop&auto=format', rating: 4.6, sold: 156 },
]

const fmt = (n: number) => 'Rp ' + n.toLocaleString('id-ID')

export default function Homepage() {
  const navigate = useNavigate()
  const { orders } = useApp()
  const activeOrders = orders.filter(o => o.status !== 'selesai')

  return (
    <div style={{ background: '#F8FAFC', fontFamily: "'Poppins', sans-serif", minHeight: '100vh' }}>
      <Navbar />

      {/* Hero */}
      <div className="relative overflow-hidden" style={{ background: '#0F5132' }}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 80% 20%, #FBBF24, transparent 50%), radial-gradient(circle at 10% 80%, #22C55E, transparent 50%)' }} />
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20 relative flex items-center gap-12">
          <div className="flex-1">
            <span className="inline-block text-xs font-semibold px-3 py-1.5 rounded-full mb-4" style={{ background: 'rgba(251,191,36,0.2)', color: '#FBBF24' }}>
              Platform Kampus UINMA
            </span>
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
              Cetak Mudah,<br />
              <span style={{ color: '#FBBF24' }}>Merchandise Kampus</span><br />
              Lebih Praktis
            </h1>
            <p className="text-white/70 mb-8 max-w-md leading-relaxed">
              Pesan merchandise kampus & layanan cetak/jilid dokumen dengan cepat tanpa harus antri. Tersedia untuk seluruh mahasiswa UINMA.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => navigate('/print')}
                className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all hover:opacity-90 active:scale-95"
                style={{ background: '#FBBF24', color: '#1F2937' }}
              >
                <PrintIcon size={18} /> Mulai Cetak
              </button>
              <button
                onClick={() => navigate('/katalog')}
                className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all hover:bg-white/20"
                style={{ border: '1.5px solid rgba(255,255,255,0.4)', color: 'white' }}
              >
                <PackageIcon size={18} /> Lihat Merchandise
              </button>
            </div>
          </div>
          <div className="hidden lg:block shrink-0">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&h=320&fit=crop&auto=format"
                alt="Merchandise kampus"
                className="rounded-2xl object-cover"
                style={{ width: 360, height: 280, boxShadow: '0 24px 48px rgba(0,0,0,0.3)' }}
              />
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl px-4 py-3" style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.15)' }}>
                <p className="text-xs font-semibold" style={{ color: '#0F5132' }}>Pesanan Hari Ini</p>
                <p className="text-xl font-bold" style={{ color: '#1F2937' }}>247 <span className="text-sm font-normal text-gray-500">pesanan</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 -mt-8 relative z-10">
          {[
            { val: '8.400+', label: 'Mahasiswa Aktif', color: '#0F5132' },
            { val: '120+', label: 'Produk Tersedia', color: '#0F5132' },
            { val: '< 1 Jam', label: 'Estimasi Cetak', color: '#D97706' },
            { val: '4.9/5', label: 'Rating Layanan', color: '#0F5132' },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-xl px-5 py-4 text-center" style={{ border: '1px solid #E5E7EB', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <p className="text-2xl font-bold mb-1" style={{ color: s.color }}>{s.val}</p>
              <p className="text-xs" style={{ color: '#6B7280' }}>{s.label}</p>
            </div>
          ))}
        </div>

        {/* Services */}
        <section className="mt-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold" style={{ color: '#1F2937' }}>Layanan Kami</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: PrintIcon, title: 'Print Dokumen', desc: 'Cetak hitam putih & berwarna, kertas A4/F4/A3', color: '#E8F5EE', iconColor: '#0F5132', to: '/print' },
              { icon: BookIcon, title: 'Jilid & Binding', desc: 'Ring binding, soft cover, hard cover', color: '#FEF3C7', iconColor: '#D97706', to: '/print' },
              { icon: PackageIcon, title: 'Merchandise', desc: 'Kaos, topi, totebag, aksesori kampus', color: '#EDE9FE', iconColor: '#7C3AED', to: '/katalog' },
              { icon: ClockIcon, title: 'Ekspres 1 Jam', desc: 'Layanan cetak dan jilid cepat kilat', color: '#FEE2E2', iconColor: '#DC2626', to: '/print' },
            ].map(s => (
              <button
                key={s.title}
                onClick={() => navigate(s.to)}
                className="text-left p-5 rounded-xl transition-all hover:shadow-md active:scale-95"
                style={{ background: 'white', border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}
              >
                <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3" style={{ background: s.color }}>
                  <s.icon size={20} style={{ color: s.iconColor } as any} />
                </div>
                <p className="font-semibold text-sm mb-1" style={{ color: '#1F2937' }}>{s.title}</p>
                <p className="text-xs leading-relaxed" style={{ color: '#6B7280' }}>{s.desc}</p>
              </button>
            ))}
          </div>
        </section>

        {/* Merchandise terbaru */}
        <section className="mt-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold" style={{ color: '#1F2937' }}>Merchandise Terbaru</h2>
            <button onClick={() => navigate('/katalog')} className="flex items-center gap-1 text-sm font-medium" style={{ color: '#0F5132' }}>
              Lihat semua <ChevronRightIcon size={16} />
            </button>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {PRODUCTS.map(p => (
              <button
                key={p.id}
                onClick={() => navigate(`/produk/${p.id}`)}
                className="bg-white rounded-xl overflow-hidden text-left transition-all hover:shadow-md group"
                style={{ border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}
              >
                <div className="relative overflow-hidden" style={{ background: '#E8F5EE' }}>
                  <img src={p.img} alt={p.name} className="w-full h-40 object-cover transition-transform duration-300 group-hover:scale-105" />
                </div>
                <div className="p-3">
                  <p className="font-medium text-sm leading-snug mb-1" style={{ color: '#1F2937' }}>{p.name}</p>
                  <div className="flex items-center gap-1 mb-2">
                    <StarIcon size={12} style={{ color: '#FBBF24' } as any} />
                    <span className="text-xs" style={{ color: '#6B7280' }}>{p.rating} ({p.sold})</span>
                  </div>
                  <p className="font-bold text-sm" style={{ color: '#0F5132' }}>{fmt(p.price)}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Pesanan terakhir */}
        {activeOrders.length > 0 && (
          <section className="mt-12">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold" style={{ color: '#1F2937' }}>Pesanan Aktif</h2>
              <button onClick={() => navigate('/pesanan')} className="flex items-center gap-1 text-sm font-medium" style={{ color: '#0F5132' }}>
                Lihat semua <ChevronRightIcon size={16} />
              </button>
            </div>
            <div className="space-y-3">
              {activeOrders.slice(0, 2).map(o => (
                <div key={o.id} className="bg-white rounded-xl px-5 py-4 flex items-center gap-4" style={{ border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: '#E8F5EE' }}>
                    <PackageIcon size={18} style={{ color: '#0F5132' } as any} />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm" style={{ color: '#1F2937' }}>{o.id}</p>
                    <p className="text-xs mt-0.5" style={{ color: '#6B7280' }}>{o.items[0].name}{o.items.length > 1 ? ` +${o.items.length - 1} item` : ''}</p>
                  </div>
                  <StatusBadge status={o.status} />
                  <button onClick={() => navigate('/pesanan')} className="p-2 rounded-lg hover:bg-gray-50 transition-colors" style={{ color: '#6B7280' }}>
                    <ChevronRightIcon size={16} />
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="mt-12 mb-16">
          <div className="rounded-2xl p-8 lg:p-10 flex flex-col lg:flex-row items-center justify-between gap-6" style={{ background: '#0F5132' }}>
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">Butuh cetak skripsi atau dokumen?</h2>
              <p className="text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>Upload file dan kami siapkan dalam hitungan menit. Ambil langsung di kampus.</p>
            </div>
            <button
              onClick={() => navigate('/print')}
              className="shrink-0 flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all hover:opacity-90 active:scale-95"
              style={{ background: '#FBBF24', color: '#1F2937' }}
            >
              Mulai Sekarang <ArrowRightIcon size={18} />
            </button>
          </div>
        </section>
      </div>
      <MobileNav />
    </div>
  )
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { label: string; bg: string; color: string }> = {
    dibuat: { label: 'Dibuat', bg: '#F3F4F6', color: '#6B7280' },
    dikonfirmasi: { label: 'Dikonfirmasi', bg: '#DBEAFE', color: '#1D4ED8' },
    diproses: { label: 'Diproses', bg: '#FEF3C7', color: '#D97706' },
    dicetak: { label: 'Dicetak', bg: '#E0F2FE', color: '#0284C7' },
    siap: { label: 'Siap Diambil', bg: '#E8F5EE', color: '#0F5132' },
    selesai: { label: 'Selesai', bg: '#E8F5EE', color: '#0F5132' },
  }
  const s = map[status] || map.dibuat
  return <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: s.bg, color: s.color }}>{s.label}</span>
}

function BookIcon({ size = 20, style }: { size?: number; style?: any }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={style}>
      <path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/>
    </svg>
  )
}
