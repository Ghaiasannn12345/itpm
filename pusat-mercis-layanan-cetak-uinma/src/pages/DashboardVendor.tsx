import { useState } from 'react'
import { useApp } from '../store/AppContext'
import { PackageIcon, PrintIcon, ClockIcon, CheckCircleIcon, ChevronRightIcon, FileIcon, HomeIcon, BarChartIcon, SettingsIcon, UsersIcon } from '../components/Icons'

const fmt = (n: number) => 'Rp ' + n.toLocaleString('id-ID')

const STATUS_NEXT: Record<string, string> = {
  dibuat: 'dikonfirmasi',
  dikonfirmasi: 'diproses',
  diproses: 'dicetak',
  dicetak: 'siap',
  siap: 'selesai',
  selesai: 'selesai',
}

const STATUS_LABELS: Record<string, { label: string; bg: string; color: string }> = {
  dibuat: { label: 'Dibuat', bg: '#F3F4F6', color: '#6B7280' },
  dikonfirmasi: { label: 'Dikonfirmasi', bg: '#DBEAFE', color: '#1D4ED8' },
  diproses: { label: 'Diproses', bg: '#FEF3C7', color: '#D97706' },
  dicetak: { label: 'Dicetak', bg: '#E0F2FE', color: '#0284C7' },
  siap: { label: 'Siap Diambil', bg: '#E8F5EE', color: '#0F5132' },
  selesai: { label: 'Selesai', bg: '#E8F5EE', color: '#0F5132' },
}

function SidebarLink({ icon: Icon, label, active, onClick }: any) {
  return (
    <button onClick={onClick}
      className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all text-left"
      style={{ background: active ? '#E8F5EE' : 'transparent', color: active ? '#0F5132' : '#6B7280' }}>
      <Icon size={18} style={{ color: active ? '#0F5132' : '#9CA3AF' } as any} />
      {label}
    </button>
  )
}

export default function DashboardVendor() {
  const { orders, updateOrderStatus, showToast } = useApp()
  const [activeTab, setActiveTab] = useState<'all' | 'active' | 'done'>('all')
  const [selected, setSelected] = useState<string | null>(null)

  const filteredOrders = orders.filter(o => {
    if (activeTab === 'active') return o.status !== 'selesai'
    if (activeTab === 'done') return o.status === 'selesai'
    return true
  })

  const handleUpdateStatus = (id: string, current: string) => {
    const next = STATUS_NEXT[current]
    if (next === current) return
    updateOrderStatus(id, next as any)
    showToast(`Status pesanan diperbarui ke: ${STATUS_LABELS[next]?.label || next}`)
    setSelected(null)
  }

  const selectedOrder = orders.find(o => o.id === selected)

  return (
    <div style={{ background: '#F8FAFC', fontFamily: "'Poppins', sans-serif", minHeight: '100vh' }}>
      {/* Vendor Navbar */}
      <nav className="bg-white sticky top-0 z-50" style={{ borderBottom: '1px solid #E5E7EB', boxShadow: '0 1px 8px rgba(0,0,0,0.04)' }}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between" style={{ height: 64 }}>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: '#FBBF24' }}>
              <PackageIcon size={16} className="text-white" />
            </div>
            <div>
              <p className="font-bold text-sm" style={{ color: '#1F2937' }}>Portal Vendor</p>
              <p className="text-xs" style={{ color: '#9CA3AF' }}>Pusat Mercis UINMA</p>
            </div>
          </div>
          <span className="text-xs font-semibold px-3 py-1.5 rounded-full" style={{ background: '#FEF3C7', color: '#D97706' }}>Vendor</span>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8 flex gap-6">
        {/* Sidebar */}
        <aside className="w-52 shrink-0 hidden lg:block">
          <div className="bg-white rounded-2xl p-4 sticky top-20" style={{ border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
            <div className="space-y-1">
              <SidebarLink icon={HomeIcon} label="Dashboard" active />
              <SidebarLink icon={FileIcon} label="Pesanan Masuk" />
              <SidebarLink icon={PackageIcon} label="Produk" />
              <SidebarLink icon={PrintIcon} label="Layanan Print" />
              <SidebarLink icon={BarChartIcon} label="Riwayat" />
              <SidebarLink icon={SettingsIcon} label="Profil" />
            </div>
          </div>
        </aside>

        {/* Main */}
        <div className="flex-1 min-w-0">
          <div className="mb-6">
            <h1 className="text-2xl font-bold" style={{ color: '#1F2937' }}>Dashboard Vendor</h1>
            <p className="text-sm mt-0.5" style={{ color: '#6B7280' }}>Toko Mercis UINMA</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {[
              { label: 'Pesanan Baru', val: orders.filter(o => o.status === 'dibuat').length, color: '#DC2626', bg: '#FEE2E2', icon: PackageIcon },
              { label: 'Diproses', val: orders.filter(o => ['dikonfirmasi', 'diproses', 'dicetak'].includes(o.status)).length, color: '#D97706', bg: '#FEF3C7', icon: ClockIcon },
              { label: 'Siap Diambil', val: orders.filter(o => o.status === 'siap').length, color: '#0284C7', bg: '#E0F2FE', icon: ChevronRightIcon },
              { label: 'Selesai', val: orders.filter(o => o.status === 'selesai').length, color: '#0F5132', bg: '#E8F5EE', icon: CheckCircleIcon },
            ].map(s => (
              <div key={s.label} className="bg-white rounded-xl p-4" style={{ border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs font-medium" style={{ color: '#6B7280' }}>{s.label}</p>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: s.bg }}>
                    <s.icon size={16} style={{ color: s.color } as any} />
                  </div>
                </div>
                <p className="text-3xl font-bold" style={{ color: '#1F2937' }}>{s.val}</p>
              </div>
            ))}
          </div>

          {/* Orders table */}
          <div className="bg-white rounded-xl overflow-hidden" style={{ border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
            <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: '1px solid #E5E7EB' }}>
              <h2 className="font-semibold" style={{ color: '#1F2937' }}>Pesanan Masuk</h2>
              <div className="flex gap-1">
                {[['all', 'Semua'], ['active', 'Aktif'], ['done', 'Selesai']].map(([val, label]) => (
                  <button key={val} onClick={() => setActiveTab(val as any)}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
                    style={{ background: activeTab === val ? '#0F5132' : 'transparent', color: activeTab === val ? 'white' : '#6B7280' }}>
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr style={{ background: '#F8FAFC', borderBottom: '1px solid #E5E7EB' }}>
                    {['No. Pesanan', 'Item', 'Total', 'Status', 'Aksi'].map(h => (
                      <th key={h} className="text-left px-5 py-3 text-xs font-semibold" style={{ color: '#6B7280' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order, i) => {
                    const s = STATUS_LABELS[order.status] || STATUS_LABELS.dibuat
                    return (
                      <tr key={order.id} style={{ borderBottom: i < filteredOrders.length - 1 ? '1px solid #F3F4F6' : 'none' }}>
                        <td className="px-5 py-3">
                          <p className="font-semibold text-sm" style={{ color: '#0F5132' }}>{order.id}</p>
                          <p className="text-xs" style={{ color: '#9CA3AF' }}>{order.date}</p>
                        </td>
                        <td className="px-5 py-3">
                          <p className="text-sm" style={{ color: '#1F2937' }}>{order.items[0]?.name}</p>
                          {order.items.length > 1 && <p className="text-xs" style={{ color: '#9CA3AF' }}>+{order.items.length - 1} item lain</p>}
                        </td>
                        <td className="px-5 py-3">
                          <p className="font-semibold text-sm" style={{ color: '#1F2937' }}>{fmt(order.total)}</p>
                        </td>
                        <td className="px-5 py-3">
                          <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: s.bg, color: s.color }}>{s.label}</span>
                        </td>
                        <td className="px-5 py-3">
                          <div className="flex gap-2">
                            <button onClick={() => setSelected(order.id)}
                              className="text-xs px-3 py-1.5 rounded-lg font-medium transition-colors hover:bg-gray-50"
                              style={{ border: '1px solid #E5E7EB', color: '#6B7280' }}>
                              Detail
                            </button>
                            {order.status !== 'selesai' && (
                              <button onClick={() => handleUpdateStatus(order.id, order.status)}
                                className="text-xs px-3 py-1.5 rounded-lg font-medium text-white transition-all hover:opacity-90"
                                style={{ background: '#0F5132' }}>
                                Proses
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Detail modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6" style={{ background: 'rgba(0,0,0,0.4)' }}>
          <div className="bg-white rounded-2xl w-full max-w-md" style={{ boxShadow: '0 24px 64px rgba(0,0,0,0.15)' }}>
            <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: '1px solid #E5E7EB' }}>
              <h3 className="font-semibold" style={{ color: '#1F2937' }}>Detail Pesanan</h3>
              <button onClick={() => setSelected(null)} className="text-sm" style={{ color: '#6B7280' }}>✕</button>
            </div>
            <div className="px-6 py-5 space-y-3">
              <div className="flex justify-between text-sm">
                <span style={{ color: '#6B7280' }}>No. Pesanan</span>
                <span className="font-bold" style={{ color: '#0F5132' }}>{selectedOrder.id}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span style={{ color: '#6B7280' }}>Tanggal</span>
                <span style={{ color: '#1F2937' }}>{selectedOrder.date}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span style={{ color: '#6B7280' }}>Metode</span>
                <span style={{ color: '#1F2937' }}>{selectedOrder.method}</span>
              </div>
              <div className="pt-3" style={{ borderTop: '1px solid #E5E7EB' }}>
                <p className="text-xs font-semibold mb-2" style={{ color: '#9CA3AF' }}>ITEM</p>
                {selectedOrder.items.map((item, i) => (
                  <div key={i} className="flex justify-between text-sm mb-1">
                    <span style={{ color: '#1F2937' }}>{item.name} ×{item.qty}</span>
                    <span style={{ color: '#6B7280' }}>{fmt(item.price * item.qty)}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between font-bold text-sm pt-2" style={{ borderTop: '1px solid #E5E7EB' }}>
                <span style={{ color: '#1F2937' }}>Total</span>
                <span style={{ color: '#0F5132' }}>{fmt(selectedOrder.total)}</span>
              </div>
            </div>
            <div className="flex gap-3 px-6 pb-5">
              <button onClick={() => setSelected(null)} className="flex-1 py-2.5 rounded-xl text-sm font-semibold hover:bg-gray-50" style={{ border: '1.5px solid #E5E7EB', color: '#6B7280' }}>Tutup</button>
              {selectedOrder.status !== 'selesai' && (
                <button onClick={() => handleUpdateStatus(selectedOrder.id, selectedOrder.status)}
                  className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white hover:opacity-90" style={{ background: '#0F5132' }}>
                  Update Status → {STATUS_LABELS[STATUS_NEXT[selectedOrder.status]]?.label}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
