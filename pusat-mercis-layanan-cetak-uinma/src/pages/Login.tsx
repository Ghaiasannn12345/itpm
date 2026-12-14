import { useState } from 'react'
import { useNavigate, Link } from 'react-router'
import { useApp } from '../store/AppContext'
import { PackageIcon, MailIcon, LockIcon, EyeIcon, EyeOffIcon } from '../components/Icons'

export default function Login() {
  const navigate = useNavigate()
  const { setUser, showToast } = useApp()
  const [form, setForm] = useState({ email: '', password: '', remember: false })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async () => {
    if (!form.email || !form.password) { setError('Email/NIM dan password wajib diisi'); return }
    setLoading(true); setError('')

    // Simulate auth — detect role from email
    await new Promise(r => setTimeout(r, 800))

    if (form.email.includes('vendor')) {
      setUser({ name: 'Toko Mercis UINMA', nim: 'VND-001', email: form.email, phone: '081234567890', role: 'vendor' })
      showToast('Selamat datang, Vendor!')
      navigate('/vendor')
    } else if (form.email.includes('admin')) {
      setUser({ name: 'Admin UINMA', nim: 'ADM-001', email: form.email, phone: '081234567890', role: 'admin' })
      showToast('Selamat datang, Admin!')
      navigate('/admin')
    } else {
      setUser({ name: 'Ahmad Rizky Pratama', nim: '20210001234', email: form.email, phone: '081234567890', role: 'mahasiswa' })
      showToast('Selamat datang kembali!')
      navigate('/beranda')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex" style={{ background: '#F8FAFC', fontFamily: "'Poppins', sans-serif" }}>
      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-between w-[480px] shrink-0 p-12 relative overflow-hidden" style={{ background: '#0F5132' }}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 80% 20%, #FBBF24, transparent 50%), radial-gradient(circle at 20% 80%, #22C55E, transparent 50%)' }} />
        <div className="relative">
          <div className="flex items-center gap-3 mb-12">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#FBBF24' }}>
              <PackageIcon size={20} className="text-white" />
            </div>
            <div>
              <p className="font-bold text-white">Pusat Mercis UINMA</p>
              <p className="text-xs" style={{ color: 'rgba(255,255,255,0.6)' }}>Platform Kampus Digital</p>
            </div>
          </div>
          <h2 className="text-3xl font-bold text-white mb-4 leading-tight">
            Merchandise &<br />Cetak Dokumen<br />Lebih Mudah
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.7)' }} className="text-sm leading-relaxed">
            Platform digital kampus UINMA untuk pembelian merchandise dan layanan cetak/jilid dokumen mahasiswa.
          </p>
        </div>
        <div className="relative grid grid-cols-3 gap-3">
          {[
            { label: 'Mahasiswa Aktif', val: '8.400+' },
            { label: 'Produk', val: '120+' },
            { label: 'Pesanan/Bulan', val: '1.200+' },
          ].map(s => (
            <div key={s.label} className="rounded-xl p-4" style={{ background: 'rgba(255,255,255,0.1)' }}>
              <p className="text-xl font-bold text-white">{s.val}</p>
              <p className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.6)' }}>{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-sm">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: '#0F5132' }}>
              <PackageIcon size={16} className="text-white" />
            </div>
            <p className="font-bold text-sm" style={{ color: '#0F5132' }}>Pusat Mercis UINMA</p>
          </div>

          <h1 className="text-2xl font-bold mb-1" style={{ color: '#1F2937' }}>Masuk ke Akun</h1>
          <p className="text-sm mb-8" style={{ color: '#6B7280' }}>Gunakan Email atau NIM untuk masuk</p>

          {error && (
            <div className="mb-4 px-4 py-3 rounded-lg text-sm" style={{ background: '#FEF2F2', border: '1px solid #FCA5A5', color: '#DC2626' }}>
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: '#374151' }}>Email atau NIM</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#9CA3AF' }}><MailIcon size={18} /></span>
                <input
                  type="text"
                  placeholder="email@uinma.ac.id atau NIM"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm outline-none transition-all"
                  style={{ border: '1px solid #E5E7EB', color: '#1F2937', background: 'white' }}
                  onFocus={e => (e.target.style.borderColor = '#0F5132', e.target.style.boxShadow = '0 0 0 3px rgba(15,81,50,0.1)')}
                  onBlur={e => (e.target.style.borderColor = '#E5E7EB', e.target.style.boxShadow = 'none')}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: '#374151' }}>Password</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#9CA3AF' }}><LockIcon size={18} /></span>
                <input
                  type={showPass ? 'text' : 'password'}
                  placeholder="Kata sandi"
                  value={form.password}
                  onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                  className="w-full pl-10 pr-10 py-2.5 rounded-lg text-sm outline-none transition-all"
                  style={{ border: '1px solid #E5E7EB', color: '#1F2937', background: 'white' }}
                  onFocus={e => (e.target.style.borderColor = '#0F5132', e.target.style.boxShadow = '0 0 0 3px rgba(15,81,50,0.1)')}
                  onBlur={e => (e.target.style.borderColor = '#E5E7EB', e.target.style.boxShadow = 'none')}
                  onKeyDown={e => e.key === 'Enter' && handleLogin()}
                />
                <button type="button" onClick={() => setShowPass(p => !p)} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: '#9CA3AF' }}>
                  {showPass ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.remember} onChange={e => setForm(f => ({ ...f, remember: e.target.checked }))}
                  className="w-4 h-4 rounded accent-green-800" />
                <span className="text-sm" style={{ color: '#6B7280' }}>Ingat saya</span>
              </label>
              <Link to="/lupa-password" className="text-sm font-medium no-underline" style={{ color: '#0F5132' }}>
                Lupa Password?
              </Link>
            </div>

            <button
              onClick={handleLogin}
              disabled={loading}
              className="w-full py-3 rounded-lg text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-95 disabled:opacity-70"
              style={{ background: '#0F5132' }}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                  Memproses...
                </span>
              ) : 'Masuk'}
            </button>
          </div>

          <p className="text-center text-sm mt-6" style={{ color: '#6B7280' }}>
            Belum punya akun?{' '}
            <Link to="/daftar" className="font-semibold no-underline" style={{ color: '#0F5132' }}>Daftar sekarang</Link>
          </p>

          <div className="mt-8 pt-6" style={{ borderTop: '1px solid #E5E7EB' }}>
            <p className="text-xs text-center mb-3" style={{ color: '#9CA3AF' }}>Akun demo</p>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'Mahasiswa', email: 'mahasiswa@uinma.ac.id' },
                { label: 'Vendor', email: 'vendor@uinma.ac.id' },
                { label: 'Admin', email: 'admin@uinma.ac.id' },
              ].map(d => (
                <button key={d.label} onClick={() => setForm({ email: d.email, password: 'demo123', remember: false })}
                  className="py-2 rounded-lg text-xs font-medium transition-colors hover:bg-green-50"
                  style={{ border: '1px solid #E5E7EB', color: '#6B7280' }}>
                  {d.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
