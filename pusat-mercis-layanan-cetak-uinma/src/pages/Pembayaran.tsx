import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router'
import { useApp } from '../store/AppContext'
import { Navbar, MobileNav } from '../components/Navbar'
import { UploadIcon, CheckCircleIcon, CreditCardIcon, CloseIcon } from '../components/Icons'

const fmt = (n: number) => 'Rp ' + n.toLocaleString('id-ID')

const ORDER_ID = 'ORD-2025' + Math.floor(Math.random() * 9000 + 1000)

export default function Pembayaran() {
  const navigate = useNavigate()
  const location = useLocation()
  const { cart, addOrder, clearCart, showToast } = useApp()
  const total = (location.state as any)?.total || cart.reduce((s, c) => s + c.price * c.qty, 0) + 2000
  const paymentMethod = (location.state as any)?.payment || 'transfer'

  const [uploaded, setUploaded] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [confirmed, setConfirmed] = useState(false)
  const [showConfirmModal, setShowConfirmModal] = useState(false)

  const PAYMENT_INFO: Record<string, { bank: string; no: string; atas: string }> = {
    transfer: { bank: 'BNI', no: '1234567890', atas: 'Pusat Mercis UINMA' },
    gopay: { bank: 'GoPay', no: '0812-3456-7890', atas: 'Pusat Mercis UINMA' },
    ovo: { bank: 'OVO', no: '0812-3456-7890', atas: 'Pusat Mercis UINMA' },
    dana: { bank: 'DANA', no: '0812-3456-7890', atas: 'Pusat Mercis UINMA' },
  }

  const info = PAYMENT_INFO[paymentMethod] || PAYMENT_INFO.transfer

  const simulateUpload = () => {
    setUploading(true)
    setTimeout(() => { setUploading(false); setUploaded(true); showToast('Bukti pembayaran diunggah!') }, 1500)
  }

  const handleConfirm = () => {
    setShowConfirmModal(false)
    setConfirmed(true)
    const order = {
      id: ORDER_ID,
      date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }),
      items: cart.map(c => ({ ...c })),
      total,
      status: 'dibuat' as const,
      method: info.bank,
    }
    addOrder(order)
    clearCart()
    showToast('Pembayaran berhasil dikonfirmasi!')
    setTimeout(() => navigate('/pesanan'), 2000)
  }

  if (confirmed) return (
    <div style={{ background: '#F8FAFC', fontFamily: "'Poppins', sans-serif", minHeight: '100vh' }}>
      <Navbar />
      <div className="max-w-xl mx-auto px-6 py-20 text-center">
        <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: '#E8F5EE' }}>
          <CheckCircleIcon size={40} style={{ color: '#0F5132' } as any} />
        </div>
        <h2 className="text-2xl font-bold mb-2" style={{ color: '#1F2937' }}>Pembayaran Dikonfirmasi!</h2>
        <p className="text-sm mb-2" style={{ color: '#6B7280' }}>Nomor Pesanan: <span className="font-bold" style={{ color: '#0F5132' }}>{ORDER_ID}</span></p>
        <p className="text-sm" style={{ color: '#6B7280' }}>Pesananmu sedang diproses. Kamu akan diarahkan ke halaman tracking...</p>
        <div className="mt-6 w-8 h-8 rounded-full border-4 border-t-transparent animate-spin mx-auto" style={{ borderColor: '#E5E7EB', borderTopColor: '#0F5132' }} />
      </div>
    </div>
  )

  return (
    <div style={{ background: '#F8FAFC', fontFamily: "'Poppins', sans-serif", minHeight: '100vh', paddingBottom: 80 }}>
      <Navbar />

      <div className="max-w-xl mx-auto px-6 py-8">
        <h1 className="text-2xl font-bold mb-1" style={{ color: '#1F2937' }}>Pembayaran</h1>
        <p className="text-sm mb-6" style={{ color: '#6B7280' }}>Selesaikan pembayaran untuk memproses pesananmu</p>

        {/* Order info */}
        <div className="bg-white rounded-xl p-5 mb-4" style={{ border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
          <div className="flex justify-between items-center mb-3">
            <p className="text-sm" style={{ color: '#6B7280' }}>Nomor Pesanan</p>
            <p className="font-bold text-sm" style={{ color: '#0F5132' }}>{ORDER_ID}</p>
          </div>
          <div className="flex justify-between items-center mb-3">
            <p className="text-sm" style={{ color: '#6B7280' }}>Metode Pembayaran</p>
            <p className="font-medium text-sm" style={{ color: '#1F2937' }}>{info.bank}</p>
          </div>
          <div className="flex justify-between items-center pt-3" style={{ borderTop: '1px solid #E5E7EB' }}>
            <p className="font-semibold" style={{ color: '#1F2937' }}>Total Pembayaran</p>
            <p className="font-bold text-xl" style={{ color: '#0F5132' }}>{fmt(total)}</p>
          </div>
        </div>

        {/* Payment info */}
        <div className="bg-white rounded-xl p-5 mb-4" style={{ border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
          <div className="flex items-center gap-2 mb-4">
            <CreditCardIcon size={18} style={{ color: '#0F5132' } as any} />
            <h3 className="font-semibold" style={{ color: '#1F2937' }}>Informasi Pembayaran</h3>
          </div>
          <div className="rounded-xl p-4" style={{ background: '#F8FAFC', border: '1px solid #E5E7EB' }}>
            <p className="text-xs font-medium mb-1" style={{ color: '#9CA3AF' }}>{info.bank}</p>
            <p className="text-2xl font-bold tracking-widest mb-1" style={{ color: '#1F2937' }}>{info.no}</p>
            <p className="text-sm" style={{ color: '#6B7280' }}>a.n. {info.atas}</p>
          </div>
          <div className="mt-3 flex items-start gap-2 px-3 py-2.5 rounded-lg" style={{ background: '#FEF3C7', border: '1px solid #FCD34D' }}>
            <span className="text-sm">⏰</span>
            <p className="text-xs" style={{ color: '#92400E' }}>Selesaikan pembayaran dalam <strong>2 × 24 jam</strong>. Pesanan akan dibatalkan otomatis jika melewati batas waktu.</p>
          </div>
        </div>

        {/* Upload bukti */}
        <div className="bg-white rounded-xl p-5 mb-4" style={{ border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
          <h3 className="font-semibold mb-4" style={{ color: '#1F2937' }}>Upload Bukti Pembayaran</h3>

          {!uploaded ? (
            <button
              onClick={simulateUpload}
              disabled={uploading}
              className="w-full rounded-xl p-6 flex flex-col items-center justify-center transition-all hover:border-green-500 disabled:opacity-70"
              style={{ border: '2px dashed #E5E7EB', background: '#F8FAFC' }}
            >
              {uploading ? (
                <>
                  <div className="w-8 h-8 rounded-full border-4 border-t-transparent animate-spin mb-3" style={{ borderColor: '#E5E7EB', borderTopColor: '#0F5132' }} />
                  <p className="text-sm" style={{ color: '#6B7280' }}>Mengunggah...</p>
                </>
              ) : (
                <>
                  <UploadIcon size={28} style={{ color: '#0F5132' } as any} />
                  <p className="font-medium text-sm mt-3 mb-1" style={{ color: '#1F2937' }}>Upload Bukti Transfer</p>
                  <p className="text-xs" style={{ color: '#9CA3AF' }}>JPG, PNG, PDF — max 5MB</p>
                </>
              )}
            </button>
          ) : (
            <div className="flex items-center gap-3 px-4 py-3 rounded-xl" style={{ background: '#E8F5EE', border: '1px solid #22C55E' }}>
              <CheckCircleIcon size={20} style={{ color: '#22C55E' } as any} />
              <div className="flex-1">
                <p className="font-medium text-sm" style={{ color: '#1F2937' }}>bukti_transfer.jpg</p>
                <p className="text-xs" style={{ color: '#6B7280' }}>1.2 MB · Siap dikonfirmasi</p>
              </div>
              <button onClick={() => setUploaded(false)} style={{ color: '#9CA3AF' }}><CloseIcon size={16} /></button>
            </div>
          )}
        </div>

        <button
          onClick={() => setShowConfirmModal(true)}
          disabled={!uploaded}
          className="w-full py-3.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ background: '#0F5132' }}
        >
          Konfirmasi Pembayaran
        </button>
      </div>

      {/* Confirm modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6" style={{ background: 'rgba(0,0,0,0.4)' }}>
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm" style={{ boxShadow: '0 24px 64px rgba(0,0,0,0.15)' }}>
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-semibold text-lg" style={{ color: '#1F2937' }}>Konfirmasi Pembayaran</h3>
              <button onClick={() => setShowConfirmModal(false)} style={{ color: '#9CA3AF' }}><CloseIcon size={20} /></button>
            </div>
            <p className="text-sm mb-2" style={{ color: '#6B7280' }}>Total yang dikonfirmasi:</p>
            <p className="text-2xl font-bold mb-4" style={{ color: '#0F5132' }}>{fmt(total)}</p>
            <p className="text-sm mb-5" style={{ color: '#6B7280' }}>Pastikan jumlah transfer sudah benar sebelum konfirmasi.</p>
            <div className="flex gap-3">
              <button onClick={() => setShowConfirmModal(false)} className="flex-1 py-2.5 rounded-xl text-sm font-semibold hover:bg-gray-50" style={{ border: '1.5px solid #E5E7EB', color: '#6B7280' }}>Periksa Lagi</button>
              <button onClick={handleConfirm} className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-white hover:opacity-90" style={{ background: '#0F5132' }}>Ya, Konfirmasi</button>
            </div>
          </div>
        </div>
      )}

      <MobileNav />
    </div>
  )
}
