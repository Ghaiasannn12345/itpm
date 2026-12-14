import { useNavigate } from 'react-router'
import { useApp } from '../store/AppContext'
import { Navbar, MobileNav } from '../components/Navbar'
import { CheckCircleIcon, ClockIcon, PackageIcon, PrintIcon, ChevronRightIcon } from '../components/Icons'

const STEPS = [
  { key: 'dibuat', label: 'Pesanan Dibuat', sub: 'Pesananmu telah diterima' },
  { key: 'dikonfirmasi', label: 'Pembayaran Dikonfirmasi', sub: 'Pembayaran telah diverifikasi' },
  { key: 'diproses', label: 'Sedang Diproses', sub: 'Pesanan sedang disiapkan' },
  { key: 'dicetak', label: 'Sedang Dicetak/Disiapkan', sub: 'Produk sedang dicetak/dikemas' },
  { key: 'siap', label: 'Siap Diambil/Dikirim', sub: 'Silakan ambil di lokasi' },
  { key: 'selesai', label: 'Selesai', sub: 'Pesanan telah selesai' },
]

const ORDER_STATUS_ORDER = ['dibuat', 'dikonfirmasi', 'diproses', 'dicetak', 'siap', 'selesai']
const fmt = (n: number) => 'Rp ' + n.toLocaleString('id-ID')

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

export default function Tracking() {
  const navigate = useNavigate()
  const { orders } = useApp()

  return (
    <div style={{ background: '#F8FAFC', fontFamily: "'Poppins', sans-serif", minHeight: '100vh', paddingBottom: 80 }}>
      <Navbar />

      <div className="max-w-5xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold mb-1" style={{ color: '#1F2937' }}>Tracking Pesanan</h1>
        <p className="text-sm mb-8" style={{ color: '#6B7280' }}>Pantau status pesananmu secara real-time</p>

        {orders.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">📦</div>
            <p className="font-medium" style={{ color: '#1F2937' }}>Belum ada pesanan</p>
          </div>
        ) : (
          <div className="space-y-5">
            {orders.map(order => {
              const currentIdx = ORDER_STATUS_ORDER.indexOf(order.status)
              return (
                <div key={order.id} className="bg-white rounded-2xl overflow-hidden" style={{ border: '1px solid #E5E7EB', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                  {/* Header */}
                  <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: '1px solid #E5E7EB', background: '#F8FAFC' }}>
                    <div>
                      <p className="font-bold" style={{ color: '#0F5132' }}>{order.id}</p>
                      <p className="text-xs mt-0.5" style={{ color: '#9CA3AF' }}>{order.date} · {order.method}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <StatusBadge status={order.status} />
                      <p className="font-bold text-sm" style={{ color: '#1F2937' }}>{fmt(order.total)}</p>
                    </div>
                  </div>

                  <div className="px-6 py-5 grid lg:grid-cols-2 gap-6">
                    {/* Items */}
                    <div>
                      <p className="text-xs font-semibold mb-3" style={{ color: '#9CA3AF' }}>ITEM PESANAN</p>
                      <div className="space-y-2">
                        {order.items.map((item, i) => (
                          <div key={i} className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: '#E8F5EE' }}>
                              {item.type === 'print' ? <PrintIcon size={18} style={{ color: '#0F5132' } as any} /> : <PackageIcon size={18} style={{ color: '#0F5132' } as any} />}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium truncate" style={{ color: '#1F2937' }}>{item.name}</p>
                              <p className="text-xs" style={{ color: '#6B7280' }}>{fmt(item.price)} × {item.qty}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Timeline */}
                    <div>
                      <p className="text-xs font-semibold mb-3" style={{ color: '#9CA3AF' }}>STATUS TIMELINE</p>
                      <div className="space-y-0">
                        {STEPS.map((step, i) => {
                          const done = i <= currentIdx
                          const active = i === currentIdx
                          return (
                            <div key={step.key} className="flex gap-3">
                              <div className="flex flex-col items-center">
                                <div className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-all"
                                  style={{ background: done ? '#0F5132' : '#E5E7EB', border: active ? '2px solid #0F5132' : 'none' }}>
                                  {done
                                    ? <CheckCircleIcon size={14} className="text-white" />
                                    : <div className="w-2 h-2 rounded-full" style={{ background: '#9CA3AF' }} />
                                  }
                                </div>
                                {i < STEPS.length - 1 && (
                                  <div className="w-0.5 h-6 mt-0.5 rounded" style={{ background: i < currentIdx ? '#0F5132' : '#E5E7EB' }} />
                                )}
                              </div>
                              <div className="pb-4">
                                <p className="text-sm font-medium leading-none" style={{ color: done ? '#1F2937' : '#9CA3AF' }}>{step.label}</p>
                                {active && <p className="text-xs mt-0.5" style={{ color: '#6B7280' }}>{step.sub}</p>}
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
      <MobileNav />
    </div>
  )
}
