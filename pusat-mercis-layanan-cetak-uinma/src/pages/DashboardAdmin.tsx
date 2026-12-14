import { useState } from 'react'
import { useApp } from '../store/AppContext'
import { PackageIcon, UsersIcon, BarChartIcon, CreditCardIcon, HomeIcon, SettingsIcon, ChevronRightIcon, CheckCircleIcon, ClockIcon, FileIcon } from '../components/Icons'

const fmt = (n: number) => 'Rp ' + n.toLocaleString('id-ID')

const MOCK_USERS = [
  { name: 'Ahmad Rizky Pratama', nim: '20210001234', email: 'ahmad@uinma.ac.id', status: 'Aktif' },
  { name: 'Siti Nurhaliza', nim: '20210001235', email: 'siti@uinma.ac.id', status: 'Aktif' },
  { name: 'Budi Santoso', nim: '20210001236', email: 'budi@uinma.ac.id', status: 'Aktif' },
  { name: 'Dewi Ayu', nim: '20210001237', email: 'dewi@uinma.ac.id', status: 'Nonaktif' },
]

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

export default function DashboardAdmin() {
  const { orders } = useApp()
  const [activeSection, setActiveSection] = useState<'dashboard' | 'pesanan' | 'users'>('dashboard')
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null)

  const totalRevenue = orders.filter(o => o.status === 'selesai').reduce((s, o) => s + o.total, 0)

  const SECTIONS = [
    { id: 'dashboard', label: 'Dashboard', icon: HomeIcon },
    { id: 'users', label: 'Users', icon: UsersIcon },
    { id: 'pesanan', label: 'Pesanan', icon: PackageIcon },
    { id: 'vendor', label: 'Vendor', icon: FileIcon },
    { id: 'laporan', label: 'Laporan', icon: BarChartIcon },
    { id: 'pengaturan', label: 'Pengaturan', icon: SettingsIcon },
  ]

  const detailOrder = orders.find(o => o.id === selectedOrder)

  return (
    <div style={{ background: '#F8FAFC', fontFamily: "'Poppins', sans-serif", minHeight: '100vh' }}>
      {/* Admin Navbar */}
      <nav className="bg-white sticky top-0 z-50" style={{ borderBottom: '1px solid #E5E7EB', boxShadow: '0 1px 8px rgba(0,0,0,0.04)' }}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between" style={{ height: 64 }}>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: '#0F5132' }}>
              <PackageIcon size={16} className="text-white" />
            </div>
            <div>
              <p className="font-bold text-sm" style={{ color: '#1F2937' }}>Admin Panel</p>
              <p className="text-xs" style={{ color: '#9CA3AF' }}>Pusat Mercis UINMA</p>
            </div>
          </div>
          <span className="text-xs font-semibold px-3 py-1.5 rounded-full" style={{ background: '#FEE2E2', color: '#DC2626' }}>Admin</span>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8 flex gap-6">
        {/* Sidebar */}
        <aside className="w-52 shrink-0 hidden lg:block">
          <div className="bg-white rounded-2xl p-4 sticky top-20" style={{ border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
            <div className="space-y-1">
              {SECTIONS.map(s => (
                <SidebarLink key={s.id} icon={s.icon} label={s.label} active={activeSection === s.id} onClick={() => setActiveSection(s.id as any)} />
              ))}
            </div>
          </div>
        </aside>

        {/* Main */}
        <div className="flex-1 min-w-0">
          <div className="mb-6">
            <h1 className="text-2xl font-bold" style={{ color: '#1F2937' }}>Dashboard Admin</h1>
            <p className="text-sm mt-0.5" style={{ color: '#6B7280' }}>Pantau seluruh aktivitas platform</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {[
              { label: 'Total Pesanan', val: orders.length, icon: PackageIcon, bg: '#E8F5EE', color: '#0F5132' },
              { label: 'Total Mahasiswa', val: 8420, icon: UsersIcon, bg: '#EDE9FE', color: '#7C3AED' },
              { label: 'Total Vendor', val: 3, icon: FileIcon, bg: '#FEF3C7', color: '#D97706' },
              { label: 'Pendapatan', val: fmt(totalRevenue || 2750000), icon: CreditCardIcon, bg: '#E0F2FE', color: '#0284C7', isText: true },
            ].map(s => (
              <div key={s.label} className="bg-white rounded-xl p-4" style={{ border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs font-medium" style={{ color: '#6B7280' }}>{s.label}</p>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: s.bg }}>
                    <s.icon size={16} style={{ color: s.color } as any} />
                  </div>
                </div>
                <p className="text-2xl font-bold" style={{ color: '#1F2937' }}>{s.isText ? s.val : s.val.toLocaleString('id-ID')}</p>
              </div>
            ))}
          </div>

          {/* Users table or Orders table */}
          {activeSection === 'users' ? (
            <div className="bg-white rounded-xl overflow-hidden" style={{ border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
              <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: '1px solid #E5E7EB' }}>
                <h2 className="font-semibold" style={{ color: '#1F2937' }}>Data Mahasiswa</h2>
                <span className="text-xs px-2.5 py-1 rounded-full font-medium" style={{ background: '#E8F5EE', color: '#0F5132' }}>8.420 total</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr style={{ background: '#F8FAFC', borderBottom: '1px solid #E5E7EB' }}>
                      {['Nama', 'NIM', 'Email', 'Status', 'Aksi'].map(h => (
                        <th key={h} className="text-left px-5 py-3 text-xs font-semibold" style={{ color: '#6B7280' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {MOCK_USERS.map((u, i) => (
                      <tr key={i} style={{ borderBottom: i < MOCK_USERS.length - 1 ? '1px solid #F3F4F6' : 'none' }}>
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: '#E8F5EE', color: '#0F5132' }}>
                              {u.name.charAt(0)}
                            </div>
                            <p className="text-sm font-medium" style={{ color: '#1F2937' }}>{u.name}</p>
                          </div>
                        </td>
                        <td className="px-5 py-3 text-sm" style={{ color: '#6B7280' }}>{u.nim}</td>
                        <td className="px-5 py-3 text-sm" style={{ color: '#6B7280' }}>{u.email}</td>
                        <td className="px-5 py-3">
                          <span className="text-xs font-semibold px-2.5 py-1 rounded-full"
                            style={{ background: u.status === 'Aktif' ? '#E8F5EE' : '#F3F4F6', color: u.status === 'Aktif' ? '#0F5132' : '#6B7280' }}>
                            {u.status}
                          </span>
                        </td>
                        <td className="px-5 py-3">
                          <button className="text-xs px-3 py-1.5 rounded-lg font-medium hover:bg-gray-50" style={{ border: '1px solid #E5E7EB', color: '#6B7280' }}>Detail</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl overflow-hidden" style={{ border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
              <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: '1px solid #E5E7EB' }}>
                <h2 className="font-semibold" style={{ color: '#1F2937' }}>Pesanan Terbaru</h2>
                <div className="flex gap-2">
                  <button onClick={() => setActiveSection('users')} className="text-xs px-3 py-1.5 rounded-lg font-medium hover:bg-gray-50" style={{ border: '1px solid #E5E7EB', color: '#6B7280' }}>
                    Lihat Users
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr style={{ background: '#F8FAFC', borderBottom: '1px solid #E5E7EB' }}>
                      {['No. Pesanan', 'Item', 'Total', 'Metode', 'Status', 'Aksi'].map(h => (
                        <th key={h} className="text-left px-5 py-3 text-xs font-semibold" style={{ color: '#6B7280' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order, i) => {
                      const s = STATUS_LABELS[order.status] || STATUS_LABELS.dibuat
                      return (
                        <tr key={order.id} style={{ borderBottom: i < orders.length - 1 ? '1px solid #F3F4F6' : 'none' }}>
                          <td className="px-5 py-3">
                            <p className="font-semibold text-sm" style={{ color: '#0F5132' }}>{order.id}</p>
                            <p className="text-xs" style={{ color: '#9CA3AF' }}>{order.date}</p>
                          </td>
                          <td className="px-5 py-3">
                            <p className="text-sm" style={{ color: '#1F2937' }}>{order.items[0]?.name}</p>
                          </td>
                          <td className="px-5 py-3">
                            <p className="font-semibold text-sm" style={{ color: '#1F2937' }}>{fmt(order.total)}</p>
                          </td>
                          <td className="px-5 py-3 text-sm" style={{ color: '#6B7280' }}>{order.method}</td>
                          <td className="px-5 py-3">
                            <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: s.bg, color: s.color }}>{s.label}</span>
                          </td>
                          <td className="px-5 py-3">
                            <button onClick={() => setSelectedOrder(order.id)} className="text-xs px-3 py-1.5 rounded-lg font-medium hover:bg-gray-50" style={{ border: '1px solid #E5E7EB', color: '#6B7280' }}>
                              Detail
                            </button>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Detail order modal */}
      {detailOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6" style={{ background: 'rgba(0,0,0,0.4)' }}>
          <div className="bg-white rounded-2xl w-full max-w-md" style={{ boxShadow: '0 24px 64px rgba(0,0,0,0.15)' }}>
            <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: '1px solid #E5E7EB' }}>
              <h3 className="font-semibold" style={{ color: '#1F2937' }}>Detail Pesanan</h3>
              <button onClick={() => setSelectedOrder(null)} style={{ color: '#6B7280' }}>✕</button>
            </div>
            <div className="px-6 py-5 space-y-3">
              {[['No. Pesanan', detailOrder.id], ['Tanggal', detailOrder.date], ['Metode', detailOrder.method], ['Total', fmt(detailOrder.total)]].map(([k, v]) => (
                <div key={k} className="flex justify-between text-sm">
                  <span style={{ color: '#6B7280' }}>{k}</span>
                  <span className="font-medium" style={{ color: '#1F2937' }}>{v}</span>
                </div>
              ))}
              <div className="pt-3" style={{ borderTop: '1px solid #E5E7EB' }}>
                {detailOrder.items.map((item, i) => (
                  <div key={i} className="flex justify-between text-sm mb-1">
                    <span style={{ color: '#1F2937' }}>{item.name} ×{item.qty}</span>
                    <span style={{ color: '#6B7280' }}>{fmt(item.price * item.qty)}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="px-6 pb-5">
              <button onClick={() => setSelectedOrder(null)} className="w-full py-2.5 rounded-xl text-sm font-semibold hover:opacity-90" style={{ background: '#0F5132', color: 'white' }}>Tutup</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
