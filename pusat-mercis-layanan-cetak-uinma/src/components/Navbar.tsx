import { Link, useNavigate, useLocation } from 'react-router'
import { useApp } from '../store/AppContext'
import { PackageIcon, CartIcon, BellIcon, UserIcon, HomeIcon, PrintIcon, FileIcon, SearchIcon } from './Icons'

export function Navbar() {
  const { user, cart } = useApp()
  const location = useLocation()
  const navigate = useNavigate()
  const totalItems = cart.reduce((s, c) => s + c.qty, 0)

  const links = [
    { to: '/beranda', label: 'Beranda' },
    { to: '/katalog', label: 'Katalog' },
    { to: '/print', label: 'Print & Jilid' },
    { to: '/pesanan', label: 'Pesanan' },
    { to: '/profil', label: 'Profil' },
  ]

  const isActive = (to: string) => location.pathname === to || location.pathname.startsWith(to + '/')

  return (
    <nav className="bg-white sticky top-0 z-50" style={{ borderBottom: '1px solid #E5E7EB', boxShadow: '0 1px 8px rgba(0,0,0,0.04)' }}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between" style={{ height: 64 }}>
        <Link to="/beranda" className="flex items-center gap-2.5 no-underline">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: '#0F5132' }}>
            <PackageIcon size={16} className="text-white" />
          </div>
          <div>
            <p className="font-bold text-sm leading-none" style={{ color: '#0F5132' }}>Pusat Mercis</p>
            <p className="text-xs leading-none mt-0.5" style={{ color: '#9CA3AF' }}>UINMA</p>
          </div>
        </Link>

        <div className="flex items-center gap-1">
          {links.map(l => (
            <Link
              key={l.to}
              to={l.to}
              className="px-4 py-2 rounded-lg text-sm font-medium transition-all no-underline"
              style={{
                background: isActive(l.to) ? '#E8F5EE' : 'transparent',
                color: isActive(l.to) ? '#0F5132' : '#6B7280',
                fontWeight: isActive(l.to) ? 600 : 400,
              }}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('/keranjang')}
            className="relative w-9 h-9 rounded-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
            style={{ color: '#6B7280' }}
          >
            <CartIcon size={20} />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center text-white" style={{ background: '#EF4444' }}>
                {totalItems}
              </span>
            )}
          </button>
          <button className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-gray-50 transition-colors relative" style={{ color: '#6B7280' }}>
            <BellIcon size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full" style={{ background: '#EF4444' }} />
          </button>
          <button onClick={() => navigate('/profil')} className="flex items-center gap-2 pl-2">
            <div className="w-8 h-8 rounded-full overflow-hidden" style={{ border: '2px solid #0F5132', background: '#E8F5EE' }}>
              <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=32&h=32&fit=crop&auto=format" alt="avatar" className="w-full h-full object-cover" />
            </div>
            <span className="text-sm font-medium" style={{ color: '#1F2937' }}>{user?.name?.split(' ')[0] || 'Mahasiswa'}</span>
          </button>
        </div>
      </div>
    </nav>
  )
}

export function MobileNav() {
  const location = useLocation()
  const tabs = [
    { to: '/beranda', label: 'Beranda', Icon: HomeIcon },
    { to: '/katalog', label: 'Katalog', Icon: PackageIcon },
    { to: '/print', label: 'Print', Icon: PrintIcon },
    { to: '/pesanan', label: 'Pesanan', Icon: FileIcon },
    { to: '/profil', label: 'Profil', Icon: UserIcon },
  ]
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white z-50 md:hidden" style={{ borderTop: '1px solid #E5E7EB', boxShadow: '0 -2px 12px rgba(0,0,0,0.06)' }}>
      <div className="flex items-center justify-around px-2 py-2" style={{ height: 60 }}>
        {tabs.map(({ to, label, Icon }) => {
          const active = location.pathname === to
          return (
            <Link key={to} to={to} className="flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl no-underline" style={{ background: active ? '#E8F5EE' : 'transparent' }}>
              <Icon size={20} className="" style={{ color: active ? '#0F5132' : '#9CA3AF' } as any} />
              <span className="text-xs font-medium" style={{ color: active ? '#0F5132' : '#9CA3AF' }}>{label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
