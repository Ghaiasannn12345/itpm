import { useNavigate } from 'react-router'
import { useApp } from '../store/AppContext'
import { Navbar, MobileNav } from '../components/Navbar'
import { PackageIcon, PrintIcon, ChevronRightIcon, ClockIcon, CheckCircleIcon, CartIcon, HomeIcon, FileIcon, UserIcon, SettingsIcon } from '../components/Icons'

const fmt = (n: number) => 'Rp ' + n.toLocaleString('id-ID')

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

export default function DashboardMahasiswa() {
  const navigate = useNavigate()
  const { orders, user, cart } = useApp()
  const activeOrders = orders.filter(o => o.status !== 'selesai').length
  const doneOrders = orders.filter(o => o.status === 'selesai').length

  const STATUS_MAP: Record<string, { label: string; bg: string; color: string }> = {
    dibuat: { label: 'Dibuat', bg: '#F3F4F6', color: '#6B7280' },
    dikonfirmasi: { label: 'Dikonfirmasi', bg: '#DBEAFE', color: '#1D4ED8' },
    diproses: { label: 'Diproses', bg: '#FEF3C7', color: '#D97706' },
    dicetak: { label: 'Dicetak', bg: '#E0F2FE', color: '#0284C7' },
    siap: { label: 'Siap Diambil', bg: '#E8F5EE', color: '#0F5132' },
    selesai: { label: 'Selesai', bg: '#E8F5EE', color: '#0F5132' },
  }

  return (
    <div style={{ background: '#F8FAFC', fontFamily: "'Poppins', sans-serif", minHeight: '100vh' }}>
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-8 flex gap-6" style={{ paddingBottom: 80 }}>

        {/* Sidebar */}
        <aside className="w-56 shrink-0 hidden lg:block">
          <div className="bg-white rounded-2xl p-4 sticky top-20" style={{ border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
            <div className="flex items-center gap-3 p-3 mb-4 rounded-xl" style={{ background: '#E8F5EE' }}>
              <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop" alt="avatar" className="w-10 h-10 rounded-full object-cover" />
              <div className="min-w-0">
                <p className="font-semibold text-sm truncate" style={{ color: '#1F2937' }}>{user?.name?.split(' ')[0] || 'Mahasiswa'}</p>
                <p className="text-xs truncate" style={{ color: '#6B7280' }}>{user?.nim || '2021001234'}</p>
              </div>
            </div>
            <div className="space-y-1">
              <SidebarLink icon={HomeIcon} label="Dashboard" active onClick={() => {}} />
              <SidebarLink icon={FileIcon} label="Pesanan" onClick={() => navigate('/pesanan')} />
              <SidebarLink icon={PackageIcon} label="Tracking" onClick={() => navigate('/pesanan')} />
              <SidebarLink icon={CartIcon} label="Keranjang" onClick={() => navigate('/keranjang')} />
              <SidebarLink icon={UserIcon} label="Profil" onClick={() => navigate('/profil')} />
            </div>
          </div>
        </aside>

        {/* Main */}
        <div className="flex-1 min-w-0">
          <div className="mb-6">
            <h1 className="text-2xl font-bold" style={{ color: '#1F2937' }}>Dashboard</h1>
            <p className="text-sm mt-0.5" style={{ color: '#6B7280' }}>Selamat datang, {user?.name?.split(' ')[0] || 'Mahasiswa'} 👋</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {[
              { label: 'Pesanan Aktif', val: activeOrders, icon: ClockIcon, bg: '#FEF3C7', color: '#D97706' },
              { label: 'Pesanan Selesai', val: doneOrders, icon: CheckCircleIcon, bg: '#E8F5EE', color: '#0F5132' },
              { label: 'Total Pesanan', val: orders.length, icon: PackageIcon, bg: '#EDE9FE', color: '#7C3AED' },
              { label: 'Keranjang', val: cart.length, icon: CartIcon, bg: '#FEE2E2', color: '#DC2626' },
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

          {/* Quick actions */}
          <div className="bg-white rounded-xl p-5 mb-5" style={{ border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
            <h2 className="font-semibold mb-4" style={{ color: '#1F2937' }}>Aksi Cepat</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { label: 'Beli Merchandise', icon: PackageIcon, to: '/katalog', bg: '#E8F5EE', color: '#0F5132' },
                { label: 'Layanan Print', icon: PrintIcon, to: '/print', bg: '#FEF3C7', color: '#D97706' },
                { label: 'Lihat Pesanan', icon: FileIcon, to: '/pesanan', bg: '#EDE9FE', color: '#7C3AED' },
                { label: 'Profil Saya', icon: UserIcon, to: '/profil', bg: '#E0F2FE', color: '#0284C7' },
              ].map(a => (
                <button key={a.label} onClick={() => navigate(a.to)}
                  className="flex flex-col items-center p-4 rounded-xl text-center transition-all hover:shadow-md active:scale-95"
                  style={{ border: '1px solid #E5E7EB', background: 'white' }}>
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-2" style={{ background: a.bg }}>
                    <a.icon size={20} style={{ color: a.color } as any} />
                  </div>
                  <p className="text-xs font-medium" style={{ color: '#1F2937' }}>{a.label}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Recent orders */}
          <div className="bg-white rounded-xl overflow-hidden" style={{ border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
            <div className="flex items-center justify-between px-5 py-4" style={{ borderBottom: '1px solid #E5E7EB' }}>
              <h2 className="font-semibold" style={{ color: '#1F2937' }}>Pesanan Terbaru</h2>
              <button onClick={() => navigate('/pesanan')} className="flex items-center gap-1 text-sm font-medium" style={{ color: '#0F5132' }}>
                Lihat semua <ChevronRightIcon size={16} />
              </button>
            </div>
            {orders.length === 0 ? (
              <div className="px-5 py-10 text-center">
                <p className="text-sm" style={{ color: '#9CA3AF' }}>Belum ada pesanan</p>
              </div>
            ) : (
              <div>
                {orders.slice(0, 5).map((order, i) => {
                  const s = STATUS_MAP[order.status] || STATUS_MAP.dibuat
                  return (
                    <div key={order.id} className="flex items-center gap-4 px-5 py-3 hover:bg-gray-50 transition-colors" style={{ borderBottom: i < 4 && i < orders.length - 1 ? '1px solid #F3F4F6' : 'none' }}>
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ background: '#E8F5EE' }}>
                        {order.items[0]?.type === 'print' ? <PrintIcon size={16} style={{ color: '#0F5132' } as any} /> : <PackageIcon size={16} style={{ color: '#0F5132' } as any} />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm" style={{ color: '#1F2937' }}>{order.id}</p>
                        <p className="text-xs truncate" style={{ color: '#6B7280' }}>{order.items[0]?.name}{order.items.length > 1 ? ` +${order.items.length - 1}` : ''} · {order.date}</p>
                      </div>
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full shrink-0" style={{ background: s.bg, color: s.color }}>{s.label}</span>
                      <p className="text-sm font-bold shrink-0" style={{ color: '#1F2937' }}>{fmt(order.total)}</p>
                      <button onClick={() => navigate('/pesanan')} className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors" style={{ color: '#9CA3AF' }}>
                        <ChevronRightIcon size={16} />
                      </button>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
      <MobileNav />
    </div>
  )
}
