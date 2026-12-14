import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useApp } from '../store/AppContext'
import { Navbar, MobileNav } from '../components/Navbar'
import { UserIcon, MailIcon, PhoneIcon, LockIcon, LogOutIcon, EditIcon, CheckIcon, CloseIcon } from '../components/Icons'

export default function Profile() {
  const navigate = useNavigate()
  const { user, setUser, showToast } = useApp()
  const [editing, setEditing] = useState(false)
  const [showLogout, setShowLogout] = useState(false)
  const [showChangePw, setShowChangePw] = useState(false)
  const [form, setForm] = useState({
    name: user?.name || 'Ahmad Rizky Pratama',
    nim: user?.nim || '20210001234',
    email: user?.email || 'ahmad@uinma.ac.id',
    phone: user?.phone || '081234567890',
  })
  const [pwForm, setPwForm] = useState({ old: '', new1: '', new2: '' })

  const handleSave = () => {
    if (user) setUser({ ...user, ...form })
    showToast('Profil berhasil diperbarui!')
    setEditing(false)
  }

  const handleChangePw = () => {
    if (!pwForm.old || !pwForm.new1 || !pwForm.new2) { showToast('Isi semua kolom password', 'error'); return }
    if (pwForm.new1 !== pwForm.new2) { showToast('Password baru tidak cocok', 'error'); return }
    showToast('Password berhasil diubah!')
    setShowChangePw(false)
    setPwForm({ old: '', new1: '', new2: '' })
  }

  const handleLogout = () => {
    setUser(null)
    showToast('Berhasil keluar')
    navigate('/login')
  }

  return (
    <div style={{ background: '#F8FAFC', fontFamily: "'Poppins', sans-serif", minHeight: '100vh', paddingBottom: 80 }}>
      <Navbar />

      <div className="max-w-3xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold mb-1" style={{ color: '#1F2937' }}>Profil Saya</h1>
        <p className="text-sm mb-8" style={{ color: '#6B7280' }}>Kelola informasi akun dan pengaturan</p>

        {/* Profile card */}
        <div className="bg-white rounded-2xl p-6 mb-5" style={{ border: '1px solid #E5E7EB', boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop&auto=format"
                  alt="avatar"
                  className="w-20 h-20 rounded-2xl object-cover"
                  style={{ border: '3px solid #E8F5EE' }}
                />
                <button className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center" style={{ background: '#0F5132', border: '2px solid white' }}>
                  <EditIcon size={12} className="text-white" />
                </button>
              </div>
              <div>
                <h2 className="text-xl font-bold" style={{ color: '#1F2937' }}>{form.name}</h2>
                <p className="text-sm mt-0.5" style={{ color: '#6B7280' }}>NIM: {form.nim}</p>
                <span className="inline-block text-xs font-semibold px-2.5 py-1 rounded-full mt-2" style={{ background: '#E8F5EE', color: '#0F5132' }}>Mahasiswa Aktif</span>
              </div>
            </div>
            <button
              onClick={() => editing ? handleSave() : setEditing(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all hover:opacity-90"
              style={editing ? { background: '#0F5132', color: 'white' } : { border: '1.5px solid #0F5132', color: '#0F5132' }}
            >
              {editing ? <><CheckIcon size={16} /> Simpan</> : <><EditIcon size={16} /> Edit Profil</>}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { key: 'name', label: 'Nama Lengkap', icon: UserIcon, type: 'text' },
              { key: 'nim', label: 'NIM', icon: UserIcon, type: 'text' },
              { key: 'email', label: 'Email', icon: MailIcon, type: 'email' },
              { key: 'phone', label: 'Nomor HP', icon: PhoneIcon, type: 'tel' },
            ].map(f => (
              <div key={f.key}>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: '#9CA3AF' }}>{f.label}</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#9CA3AF' }}><f.icon size={16} /></span>
                  <input
                    type={f.type}
                    value={(form as any)[f.key]}
                    onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                    disabled={!editing}
                    className="w-full pl-9 pr-3 py-2.5 rounded-lg text-sm outline-none transition-all"
                    style={{
                      border: `1px solid ${editing ? '#E5E7EB' : 'transparent'}`,
                      background: editing ? 'white' : '#F8FAFC',
                      color: '#1F2937',
                    }}
                    onFocus={e => { if (editing) { e.target.style.borderColor = '#0F5132'; e.target.style.boxShadow = '0 0 0 3px rgba(15,81,50,0.1)' } }}
                    onBlur={e => { e.target.style.borderColor = '#E5E7EB'; e.target.style.boxShadow = 'none' }}
                  />
                </div>
              </div>
            ))}
          </div>

          {editing && (
            <div className="mt-4 flex gap-3">
              <button onClick={handleSave} className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white hover:opacity-90" style={{ background: '#0F5132' }}>Simpan Perubahan</button>
              <button onClick={() => setEditing(false)} className="px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-gray-50" style={{ border: '1.5px solid #E5E7EB', color: '#6B7280' }}>Batal</button>
            </div>
          )}
        </div>

        {/* Security & Settings */}
        <div className="bg-white rounded-2xl overflow-hidden mb-5" style={{ border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
          <div className="px-6 py-4" style={{ borderBottom: '1px solid #E5E7EB' }}>
            <h3 className="font-semibold" style={{ color: '#1F2937' }}>Keamanan & Sandi</h3>
          </div>
          <button
            onClick={() => setShowChangePw(true)}
            className="w-full flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: '#E8F5EE' }}>
                <LockIcon size={18} style={{ color: '#0F5132' } as any} />
              </div>
              <div className="text-left">
                <p className="text-sm font-medium" style={{ color: '#1F2937' }}>Ubah Password</p>
                <p className="text-xs" style={{ color: '#9CA3AF' }}>Perbarui kata sandi akunmu</p>
              </div>
            </div>
            <ChevronRight />
          </button>
        </div>

        {/* Logout */}
        <div className="bg-white rounded-2xl overflow-hidden" style={{ border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
          <button
            onClick={() => setShowLogout(true)}
            className="w-full flex items-center gap-3 px-6 py-4 hover:bg-red-50 transition-colors"
          >
            <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: '#FEE2E2' }}>
              <LogOutIcon size={18} style={{ color: '#DC2626' } as any} />
            </div>
            <p className="text-sm font-medium" style={{ color: '#DC2626' }}>Keluar dari Akun</p>
          </button>
        </div>
      </div>

      {/* Change password modal */}
      {showChangePw && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6" style={{ background: 'rgba(0,0,0,0.4)' }}>
          <div className="bg-white rounded-2xl w-full max-w-sm" style={{ boxShadow: '0 24px 64px rgba(0,0,0,0.15)' }}>
            <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: '1px solid #E5E7EB' }}>
              <h3 className="font-semibold" style={{ color: '#1F2937' }}>Ubah Password</h3>
              <button onClick={() => setShowChangePw(false)} style={{ color: '#6B7280' }}><CloseIcon size={20} /></button>
            </div>
            <div className="px-6 py-5 space-y-3">
              {[
                { k: 'old', label: 'Password Lama', placeholder: '••••••' },
                { k: 'new1', label: 'Password Baru', placeholder: 'Minimal 6 karakter' },
                { k: 'new2', label: 'Konfirmasi Password', placeholder: 'Ulangi password baru' },
              ].map(f => (
                <div key={f.k}>
                  <label className="block text-sm font-medium mb-1.5" style={{ color: '#374151' }}>{f.label}</label>
                  <input type="password" placeholder={f.placeholder} value={(pwForm as any)[f.k]}
                    onChange={e => setPwForm(p => ({ ...p, [f.k]: e.target.value }))}
                    className="w-full px-3 py-2.5 rounded-lg text-sm outline-none" style={{ border: '1px solid #E5E7EB', color: '#1F2937' }}
                    onFocus={e => { e.target.style.borderColor = '#0F5132'; e.target.style.boxShadow = '0 0 0 3px rgba(15,81,50,0.1)' }}
                    onBlur={e => { e.target.style.borderColor = '#E5E7EB'; e.target.style.boxShadow = 'none' }} />
                </div>
              ))}
            </div>
            <div className="flex gap-3 px-6 pb-5">
              <button onClick={() => setShowChangePw(false)} className="flex-1 py-2.5 rounded-xl text-sm font-semibold hover:bg-gray-50" style={{ border: '1.5px solid #E5E7EB', color: '#6B7280' }}>Batal</button>
              <button onClick={handleChangePw} className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white hover:opacity-90" style={{ background: '#0F5132' }}>Simpan</button>
            </div>
          </div>
        </div>
      )}

      {/* Logout confirm */}
      {showLogout && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6" style={{ background: 'rgba(0,0,0,0.4)' }}>
          <div className="bg-white rounded-2xl w-full max-w-sm p-6" style={{ boxShadow: '0 24px 64px rgba(0,0,0,0.15)' }}>
            <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ background: '#FEE2E2' }}>
              <LogOutIcon size={22} style={{ color: '#DC2626' } as any} />
            </div>
            <h3 className="font-semibold text-lg mb-2" style={{ color: '#1F2937' }}>Keluar dari Akun?</h3>
            <p className="text-sm mb-5" style={{ color: '#6B7280' }}>Kamu harus masuk kembali untuk mengakses akun ini.</p>
            <div className="flex gap-3">
              <button onClick={() => setShowLogout(false)} className="flex-1 py-2.5 rounded-xl text-sm font-semibold hover:bg-gray-50" style={{ border: '1.5px solid #E5E7EB', color: '#6B7280' }}>Batal</button>
              <button onClick={handleLogout} className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white hover:opacity-90" style={{ background: '#DC2626' }}>Ya, Keluar</button>
            </div>
          </div>
        </div>
      )}

      <MobileNav />
    </div>
  )
}

function ChevronRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="9 18 15 12 9 6"/>
    </svg>
  )
}
