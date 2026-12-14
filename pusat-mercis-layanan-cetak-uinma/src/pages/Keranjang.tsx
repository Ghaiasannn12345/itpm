import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useApp } from '../store/AppContext'
import { Navbar, MobileNav } from '../components/Navbar'
import { TrashIcon, PlusIcon, MinusIcon, PackageIcon, PrintIcon, ArrowRightIcon } from '../components/Icons'

const fmt = (n: number) => 'Rp ' + n.toLocaleString('id-ID')

export default function Keranjang() {
  const navigate = useNavigate()
  const { cart, removeFromCart, updateQty, showToast } = useApp()
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null)

  const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0)
  const serviceFee = 2000
  const total = subtotal + serviceFee

  const handleRemove = (id: number) => {
    removeFromCart(id)
    showToast('Item dihapus dari keranjang')
    setDeleteConfirm(null)
  }

  if (cart.length === 0) return (
    <div style={{ background: '#F8FAFC', fontFamily: "'Poppins', sans-serif", minHeight: '100vh', paddingBottom: 80 }}>
      <Navbar />
      <div className="max-w-3xl mx-auto px-6 py-20 text-center">
        <div className="text-6xl mb-4">🛒</div>
        <h2 className="text-xl font-semibold mb-2" style={{ color: '#1F2937' }}>Keranjang Kosong</h2>
        <p className="text-sm mb-6" style={{ color: '#6B7280' }}>Belum ada item di keranjangmu. Yuk mulai belanja!</p>
        <div className="flex justify-center gap-3">
          <button onClick={() => navigate('/katalog')} className="px-6 py-3 rounded-xl text-sm font-semibold transition-all hover:opacity-90" style={{ background: '#0F5132', color: 'white' }}>
            Lihat Merchandise
          </button>
          <button onClick={() => navigate('/print')} className="px-6 py-3 rounded-xl text-sm font-semibold transition-all hover:bg-green-50" style={{ border: '1.5px solid #0F5132', color: '#0F5132' }}>
            Layanan Print
          </button>
        </div>
      </div>
      <MobileNav />
    </div>
  )

  return (
    <div style={{ background: '#F8FAFC', fontFamily: "'Poppins', sans-serif", minHeight: '100vh', paddingBottom: 80 }}>
      <Navbar />

      <div className="max-w-5xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold mb-1" style={{ color: '#1F2937' }}>Keranjang</h1>
        <p className="text-sm mb-6" style={{ color: '#6B7280' }}>{cart.length} item dalam keranjang</p>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Items */}
          <div className="lg:col-span-2 space-y-3">
            {cart.map(item => (
              <div key={item.id} className="bg-white rounded-xl p-4" style={{ border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
                <div className="flex gap-4">
                  {item.img ? (
                    <img src={item.img} alt={item.name} className="w-16 h-16 rounded-lg object-cover shrink-0" style={{ background: '#E8F5EE' }} />
                  ) : (
                    <div className="w-16 h-16 rounded-lg flex items-center justify-center shrink-0" style={{ background: '#E8F5EE' }}>
                      {item.type === 'print' ? <PrintIcon size={24} style={{ color: '#0F5132' } as any} /> : <PackageIcon size={24} style={{ color: '#0F5132' } as any} />}
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: item.type === 'print' ? '#FEF3C7' : '#E8F5EE', color: item.type === 'print' ? '#D97706' : '#0F5132' }}>
                          {item.type === 'print' ? 'Print & Jilid' : 'Merchandise'}
                        </span>
                        <p className="font-medium text-sm mt-1 leading-snug" style={{ color: '#1F2937' }}>{item.name}</p>
                        {item.size && <p className="text-xs mt-0.5" style={{ color: '#9CA3AF' }}>Ukuran: {item.size}</p>}
                        {item.printConfig && (
                          <p className="text-xs mt-0.5" style={{ color: '#9CA3AF' }}>
                            {item.printConfig.service} · {item.printConfig.pages} hal · {item.printConfig.copies} copy · {item.printConfig.color}
                          </p>
                        )}
                      </div>
                      <button
                        onClick={() => setDeleteConfirm(item.id)}
                        className="p-1.5 rounded-lg hover:bg-red-50 transition-colors shrink-0"
                        style={{ color: '#9CA3AF' }}
                      >
                        <TrashIcon size={16} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <p className="font-bold text-sm" style={{ color: '#0F5132' }}>{fmt(item.price)}</p>
                      {item.type === 'merchandise' ? (
                        <div className="flex items-center gap-2">
                          <button onClick={() => updateQty(item.id, item.qty - 1)} className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors" style={{ border: '1px solid #E5E7EB', color: '#6B7280' }}>
                            <MinusIcon size={14} />
                          </button>
                          <span className="w-8 text-center text-sm font-semibold" style={{ color: '#1F2937' }}>{item.qty}</span>
                          <button onClick={() => updateQty(item.id, item.qty + 1)} className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-gray-100 transition-colors" style={{ border: '1px solid #E5E7EB', color: '#6B7280' }}>
                            <PlusIcon size={14} />
                          </button>
                        </div>
                      ) : (
                        <span className="text-sm font-medium" style={{ color: '#6B7280' }}>1 pesanan</span>
                      )}
                      <p className="text-sm font-bold" style={{ color: '#1F2937' }}>{fmt(item.price * item.qty)}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div>
            <div className="bg-white rounded-xl p-5 sticky top-20" style={{ border: '1px solid #E5E7EB', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <h3 className="font-semibold mb-4" style={{ color: '#1F2937' }}>Ringkasan Pesanan</h3>
              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between">
                  <span style={{ color: '#6B7280' }}>Subtotal ({cart.length} item)</span>
                  <span style={{ color: '#1F2937' }}>{fmt(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: '#6B7280' }}>Biaya layanan</span>
                  <span style={{ color: '#1F2937' }}>{fmt(serviceFee)}</span>
                </div>
              </div>
              <div className="flex justify-between items-center py-3 mb-4" style={{ borderTop: '1px solid #E5E7EB', borderBottom: '1px solid #E5E7EB' }}>
                <span className="font-semibold" style={{ color: '#1F2937' }}>Total</span>
                <span className="font-bold text-lg" style={{ color: '#0F5132' }}>{fmt(total)}</span>
              </div>
              <button
                onClick={() => navigate('/checkout')}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-95"
                style={{ background: '#0F5132' }}
              >
                Lanjut Checkout <ArrowRightIcon size={18} />
              </button>
              <button onClick={() => navigate('/katalog')} className="w-full text-center mt-3 text-sm" style={{ color: '#6B7280' }}>
                Lanjut Belanja
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Delete confirm modal */}
      {deleteConfirm !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6" style={{ background: 'rgba(0,0,0,0.4)' }}>
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm" style={{ boxShadow: '0 24px 64px rgba(0,0,0,0.15)' }}>
            <h3 className="font-semibold text-lg mb-2" style={{ color: '#1F2937' }}>Hapus Item?</h3>
            <p className="text-sm mb-5" style={{ color: '#6B7280' }}>Item ini akan dihapus dari keranjangmu.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirm(null)} className="flex-1 py-2.5 rounded-xl text-sm font-semibold transition-colors hover:bg-gray-50" style={{ border: '1.5px solid #E5E7EB', color: '#6B7280' }}>Batal</button>
              <button onClick={() => handleRemove(deleteConfirm)} className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90" style={{ background: '#EF4444' }}>Hapus</button>
            </div>
          </div>
        </div>
      )}

      <MobileNav />
    </div>
  )
}
