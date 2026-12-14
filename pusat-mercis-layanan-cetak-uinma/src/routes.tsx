import { createBrowserRouter, Navigate } from 'react-router'
import Login from './pages/Login'
import Register from './pages/Register'
import Homepage from './pages/Homepage'
import Katalog from './pages/Katalog'
import DetailProduk from './pages/DetailProduk'
import PrintJilid from './pages/PrintJilid'
import UploadDokumen from './pages/UploadDokumen'
import Keranjang from './pages/Keranjang'
import Checkout from './pages/Checkout'
import Pembayaran from './pages/Pembayaran'
import Tracking from './pages/Tracking'
import DashboardMahasiswa from './pages/DashboardMahasiswa'
import DashboardVendor from './pages/DashboardVendor'
import DashboardAdmin from './pages/DashboardAdmin'
import Profile from './pages/Profile'

// Simple forgot password stub
function LupaPassword() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#F8FAFC', fontFamily: "'Poppins', sans-serif" }}>
      <div style={{ textAlign: 'center', maxWidth: 400, padding: 24 }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🔑</div>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: '#1F2937', marginBottom: 8 }}>Lupa Password</h2>
        <p style={{ fontSize: 14, color: '#6B7280', marginBottom: 24 }}>Masukkan email kampus untuk menerima link reset password.</p>
        <input type="email" placeholder="email@uinma.ac.id" style={{ width: '100%', padding: '10px 14px', borderRadius: 8, border: '1px solid #E5E7EB', fontSize: 14, outline: 'none', marginBottom: 12 }} />
        <button style={{ width: '100%', padding: '12px', borderRadius: 8, background: '#0F5132', color: 'white', fontSize: 14, fontWeight: 600, border: 'none', cursor: 'pointer' }}>
          Kirim Link Reset
        </button>
        <a href="/login" style={{ display: 'block', marginTop: 16, fontSize: 14, color: '#0F5132', textDecoration: 'none', fontWeight: 500 }}>← Kembali ke Login</a>
      </div>
    </div>
  )
}

export const router = createBrowserRouter([
  { path: '/', element: <Navigate to="/login" replace /> },
  { path: '/login', Component: Login },
  { path: '/daftar', Component: Register },
  { path: '/lupa-password', Component: LupaPassword },
  { path: '/beranda', Component: Homepage },
  { path: '/katalog', Component: Katalog },
  { path: '/produk/:id', Component: DetailProduk },
  { path: '/print', Component: PrintJilid },
  { path: '/upload', Component: UploadDokumen },
  { path: '/keranjang', Component: Keranjang },
  { path: '/checkout', Component: Checkout },
  { path: '/pembayaran', Component: Pembayaran },
  { path: '/pesanan', Component: Tracking },
  { path: '/dashboard', Component: DashboardMahasiswa },
  { path: '/vendor', Component: DashboardVendor },
  { path: '/admin', Component: DashboardAdmin },
  { path: '/profil', Component: Profile },
  { path: '*', element: <Navigate to="/login" replace /> },
])
