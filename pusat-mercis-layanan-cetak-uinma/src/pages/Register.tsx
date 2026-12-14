import { useState } from 'react'
import { useNavigate, Link } from 'react-router'
import { useApp } from '../store/AppContext'
import { PackageIcon, UserIcon, MailIcon, PhoneIcon, LockIcon, EyeIcon, EyeOffIcon } from '../components/Icons'

export default function Register() {
  const navigate = useNavigate()
  const { showToast } = useApp()
  const [form, setForm] = useState({ name: '', nim: '', email: '', phone: '', password: '', confirm: '' })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.name) e.name = 'Nama wajib diisi'
    if (!form.nim) e.nim = 'NIM wajib diisi'
    if (!form.email) e.email = 'Email wajib diisi'
    if (!form.phone) e.phone = 'No HP wajib diisi'
    if (form.password.length < 6) e.password = 'Password minimal 6 karakter'
    if (form.password !== form.confirm) e.confirm = 'Password tidak cocok'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleRegister = async () => {
    if (!validate()) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 1000))
    showToast('Pendaftaran berhasil! Silakan masuk.')
    navigate('/login')
    setLoading(false)
  }

  const inp = (field: keyof typeof form, label: string, type = 'text', Icon: any, placeholder: string) => (
    <div>
      <label className="block text-sm font-medium mb-1.5" style={{ color: '#374151' }}>{label}</label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#9CA3AF' }}><Icon size={18} /></span>
        <input
          type={field === 'password' || field === 'confirm' ? (showPass ? 'text' : 'password') : type}
          placeholder={placeholder}
          value={form[field]}
          onChange={e => setForm(f => ({ ...f, [field]: e.target.value }))}
          className="w-full pl-10 pr-4 py-2.5 rounded-lg text-sm outline-none transition-all"
          style={{
            border: `1px solid ${errors[field] ? '#EF4444' : '#E5E7EB'}`,
            color: '#1F2937', background: 'white',
          }}
          onFocus={e => { e.target.style.borderColor = '#0F5132'; e.target.style.boxShadow = '0 0 0 3px rgba(15,81,50,0.1)' }}
          onBlur={e => { e.target.style.borderColor = errors[field] ? '#EF4444' : '#E5E7EB'; e.target.style.boxShadow = 'none' }}
        />
      </div>
      {errors[field] && <p className="text-xs mt-1" style={{ color: '#EF4444' }}>{errors[field]}</p>}
    </div>
  )

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4" style={{ background: '#F8FAFC', fontFamily: "'Poppins', sans-serif" }}>
      <div className="w-full max-w-md">
        <div className="flex items-center gap-2.5 justify-center mb-8">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: '#0F5132' }}>
            <PackageIcon size={20} className="text-white" />
          </div>
          <div>
            <p className="font-bold" style={{ color: '#0F5132' }}>Pusat Mercis UINMA</p>
            <p className="text-xs" style={{ color: '#9CA3AF' }}>Platform Kampus Digital</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8" style={{ border: '1px solid #E5E7EB', boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}>
          <h1 className="text-xl font-bold mb-1" style={{ color: '#1F2937' }}>Buat Akun Baru</h1>
          <p className="text-sm mb-6" style={{ color: '#6B7280' }}>Lengkapi data diri sebagai mahasiswa UINMA</p>

          <div className="space-y-4">
            {inp('name', 'Nama Lengkap', 'text', UserIcon, 'Ahmad Rizky Pratama')}
            {inp('nim', 'NIM', 'text', UserIcon, '20210001234')}
            {inp('email', 'Email Kampus', 'email', MailIcon, 'mahasiswa@uinma.ac.id')}
            {inp('phone', 'Nomor HP', 'tel', PhoneIcon, '081234567890')}

            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: '#374151' }}>Password</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#9CA3AF' }}><LockIcon size={18} /></span>
                <input
                  type={showPass ? 'text' : 'password'}
                  placeholder="Minimal 6 karakter"
                  value={form.password}
                  onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                  className="w-full pl-10 pr-10 py-2.5 rounded-lg text-sm outline-none"
                  style={{ border: `1px solid ${errors.password ? '#EF4444' : '#E5E7EB'}`, color: '#1F2937' }}
                  onFocus={e => { e.target.style.borderColor = '#0F5132'; e.target.style.boxShadow = '0 0 0 3px rgba(15,81,50,0.1)' }}
                  onBlur={e => { e.target.style.borderColor = errors.password ? '#EF4444' : '#E5E7EB'; e.target.style.boxShadow = 'none' }}
                />
                <button type="button" onClick={() => setShowPass(p => !p)} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: '#9CA3AF' }}>
                  {showPass ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
                </button>
              </div>
              {errors.password && <p className="text-xs mt-1" style={{ color: '#EF4444' }}>{errors.password}</p>}
            </div>

            {inp('confirm', 'Konfirmasi Password', 'password', LockIcon, 'Ulangi password')}

            <button
              onClick={handleRegister}
              disabled={loading}
              className="w-full py-3 rounded-lg text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-95 disabled:opacity-70"
              style={{ background: '#0F5132' }}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                  Mendaftarkan...
                </span>
              ) : 'Daftar Sekarang'}
            </button>
          </div>
        </div>

        <p className="text-center text-sm mt-4" style={{ color: '#6B7280' }}>
          Sudah punya akun?{' '}
          <Link to="/login" className="font-semibold no-underline" style={{ color: '#0F5132' }}>Masuk</Link>
        </p>
      </div>
    </div>
  )
}
