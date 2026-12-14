import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useApp } from '../store/AppContext'
import { Navbar, MobileNav } from '../components/Navbar'
import { UserIcon, MapPinIcon, CreditCardIcon, TruckIcon, CheckIcon, ArrowRightIcon } from '../components/Icons'

const fmt = (n: number) => 'Rp ' + n.toLocaleString('id-ID')

export default function Checkout() {
  const navigate = useNavigate()
  const { cart, user } = useApp()
  const [form, setForm] = useState({
    name: user?.name || '',
    nim: user?.nim || '',
    phone: user?.phone || '',
    pickup: 'kampus',
    payment: 'transfer',
  })

  const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0)
  const serviceFee = 2000
  const shippingFee = form.pickup === 'kirim' ? 10000 : 0
  const total = subtotal + serviceFee + shippingFee

  const PAYMENTS = [
    { id: 'transfer', label: 'Transfer Bank', sub: 'BNI / BRI / Mandiri', icon: '🏦' },
    { id: 'gopay', label: 'GoPay', sub: 'Bayar via GoPay', icon: '💚' },
    { id: 'ovo', label: 'OVO', sub: 'Bayar via OVO', icon: '💜' },
    { id: 'dana', label: 'DANA', sub: 'Bayar via DANA', icon: '💙' },
  ]

  return (
    <div style={{ background: '#F8FAFC', fontFamily: "'Poppins', sans-serif", minHeight: '100vh', paddingBottom: 80 }}>
      <Navbar />

      <div className="max-w-5xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold mb-1" style={{ color: '#1F2937' }}>Checkout</h1>
        <p className="text-sm mb-8" style={{ color: '#6B7280' }}>Lengkapi informasi pesanan</p>

        {/* Progress */}
        <div className="flex items-center gap-2 mb-8">
          {['Keranjang', 'Checkout', 'Pembayaran', 'Selesai'].map((step, i) => (
            <div key={step} className="flex items-center gap-2">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{ background: i <= 1 ? '#0F5132' : '#E5E7EB', color: i <= 1 ? 'white' : '#9CA3AF' }}>
                  {i < 1 ? <CheckIcon size={14} /> : i + 1}
                </div>
                <span className="text-sm font-medium hidden sm:block" style={{ color: i <= 1 ? '#0F5132' : '#9CA3AF' }}>{step}</span>
              </div>
              {i < 3 && <div className="w-8 h-0.5 rounded" style={{ background: i < 1 ? '#0F5132' : '#E5E7EB' }} />}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-5">

            {/* Data pemesan */}
            <div className="bg-white rounded-xl p-5" style={{ border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
              <div className="flex items-center gap-2 mb-4">
                <UserIcon size={18} style={{ color: '#0F5132' } as any} />
                <h3 className="font-semibold" style={{ color: '#1F2937' }}>Data Pemesan</h3>
              </div>
              <div className="space-y-3">
                {[
                  { k: 'name', label: 'Nama Lengkap', placeholder: 'Nama sesuai KTM' },
                  { k: 'nim', label: 'NIM', placeholder: '20210001234' },
                  { k: 'phone', label: 'Nomor HP', placeholder: '081234567890' },
                ].map(f => (
                  <div key={f.k}>
                    <label className="block text-sm font-medium mb-1.5" style={{ color: '#374151' }}>{f.label}</label>
                    <input
                      type="text"
                      placeholder={f.placeholder}
                      value={(form as any)[f.k]}
                      onChange={e => setForm(p => ({ ...p, [f.k]: e.target.value }))}
                      className="w-full px-3 py-2.5 rounded-lg text-sm outline-none"
                      style={{ border: '1px solid #E5E7EB', color: '#1F2937' }}
                      onFocus={e => { e.target.style.borderColor = '#0F5132'; e.target.style.boxShadow = '0 0 0 3px rgba(15,81,50,0.1)' }}
                      onBlur={e => { e.target.style.borderColor = '#E5E7EB'; e.target.style.boxShadow = 'none' }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Metode pengambilan */}
            <div className="bg-white rounded-xl p-5" style={{ border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
              <div className="flex items-center gap-2 mb-4">
                <MapPinIcon size={18} style={{ color: '#0F5132' } as any} />
                <h3 className="font-semibold" style={{ color: '#1F2937' }}>Metode Pengambilan</h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: 'kampus', label: 'Ambil di Kampus', sub: 'Gedung A Lt.1 — Gratis', icon: MapPinIcon },
                  { id: 'kirim', label: 'Pengiriman', sub: 'Layanan kurir — Rp 10.000', icon: TruckIcon },
                ].map(m => (
                  <button key={m.id} onClick={() => setForm(p => ({ ...p, pickup: m.id }))}
                    className="text-left p-4 rounded-xl relative transition-all"
                    style={{ border: `1.5px solid ${form.pickup === m.id ? '#0F5132' : '#E5E7EB'}`, background: form.pickup === m.id ? '#E8F5EE' : 'white' }}>
                    {form.pickup === m.id && (
                      <span className="absolute top-3 right-3 w-5 h-5 rounded-full flex items-center justify-center" style={{ background: '#0F5132' }}>
                        <CheckIcon size={12} className="text-white" />
                      </span>
                    )}
                    <m.icon size={20} style={{ color: form.pickup === m.id ? '#0F5132' : '#6B7280' } as any} />
                    <p className="font-semibold text-sm mt-2" style={{ color: '#1F2937' }}>{m.label}</p>
                    <p className="text-xs mt-0.5" style={{ color: '#6B7280' }}>{m.sub}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Metode pembayaran */}
            <div className="bg-white rounded-xl p-5" style={{ border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
              <div className="flex items-center gap-2 mb-4">
                <CreditCardIcon size={18} style={{ color: '#0F5132' } as any} />
                <h3 className="font-semibold" style={{ color: '#1F2937' }}>Metode Pembayaran</h3>
              </div>
              <div className="space-y-2">
                {PAYMENTS.map(p => (
                  <button key={p.id} onClick={() => setForm(f => ({ ...f, payment: p.id }))}
                    className="w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all"
                    style={{ border: `1.5px solid ${form.payment === p.id ? '#0F5132' : '#E5E7EB'}`, background: form.payment === p.id ? '#E8F5EE' : 'white' }}>
                    <span className="text-xl">{p.icon}</span>
                    <div className="flex-1">
                      <p className="font-medium text-sm" style={{ color: '#1F2937' }}>{p.label}</p>
                      <p className="text-xs" style={{ color: '#6B7280' }}>{p.sub}</p>
                    </div>
                    {form.payment === p.id && (
                      <span className="w-5 h-5 rounded-full flex items-center justify-center shrink-0" style={{ background: '#0F5132' }}>
                        <CheckIcon size={12} className="text-white" />
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Summary */}
          <div>
            <div className="bg-white rounded-xl p-5 sticky top-20" style={{ border: '1px solid #E5E7EB', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <h3 className="font-semibold mb-4" style={{ color: '#1F2937' }}>Ringkasan Pesanan</h3>
              <div className="space-y-2 mb-4">
                {cart.map(item => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="truncate flex-1 mr-2" style={{ color: '#6B7280' }}>{item.name} ×{item.qty}</span>
                    <span style={{ color: '#1F2937' }}>{fmt(item.price * item.qty)}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-2 text-sm pt-3" style={{ borderTop: '1px solid #E5E7EB' }}>
                <div className="flex justify-between"><span style={{ color: '#6B7280' }}>Subtotal</span><span style={{ color: '#1F2937' }}>{fmt(subtotal)}</span></div>
                <div className="flex justify-between"><span style={{ color: '#6B7280' }}>Biaya layanan</span><span style={{ color: '#1F2937' }}>{fmt(serviceFee)}</span></div>
                {shippingFee > 0 && <div className="flex justify-between"><span style={{ color: '#6B7280' }}>Ongkir</span><span style={{ color: '#1F2937' }}>{fmt(shippingFee)}</span></div>}
              </div>
              <div className="flex justify-between items-center py-3 mt-2 mb-4" style={{ borderTop: '1px solid #E5E7EB' }}>
                <span className="font-semibold" style={{ color: '#1F2937' }}>Total</span>
                <span className="font-bold text-lg" style={{ color: '#0F5132' }}>{fmt(total)}</span>
              </div>
              <button
                onClick={() => navigate('/pembayaran', { state: { total, payment: form.payment } })}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-95"
                style={{ background: '#0F5132' }}
              >
                Bayar Sekarang <ArrowRightIcon size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
      <MobileNav />
    </div>
  )
}
