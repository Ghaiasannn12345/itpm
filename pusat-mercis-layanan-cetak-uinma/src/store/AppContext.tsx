import { createContext, useContext, useState, type ReactNode } from 'react'

export type UserRole = 'mahasiswa' | 'vendor' | 'admin'

export interface User {
  name: string
  nim: string
  email: string
  phone: string
  role: UserRole
  avatar?: string
}

export interface CartItem {
  id: number
  name: string
  price: number
  qty: number
  type: 'merchandise' | 'print'
  img?: string
  size?: string
  printConfig?: PrintConfig
}

export interface PrintConfig {
  service: string
  pages: number
  copies: number
  paperSize: string
  color: string
  binding: string
  notes: string
  fileName?: string
}

export interface Order {
  id: string
  date: string
  items: CartItem[]
  total: number
  status: 'dibuat' | 'dikonfirmasi' | 'diproses' | 'dicetak' | 'siap' | 'selesai'
  method: string
}

interface Toast {
  id: number
  message: string
  type: 'success' | 'error' | 'info'
}

interface AppCtx {
  user: User | null
  setUser: (u: User | null) => void
  cart: CartItem[]
  addToCart: (item: CartItem) => void
  removeFromCart: (id: number) => void
  updateQty: (id: number, qty: number) => void
  clearCart: () => void
  orders: Order[]
  addOrder: (o: Order) => void
  updateOrderStatus: (id: string, status: Order['status']) => void
  toasts: Toast[]
  showToast: (msg: string, type?: Toast['type']) => void
  uploadedFile: { name: string; size: string } | null
  setUploadedFile: (f: { name: string; size: string } | null) => void
  printConfig: PrintConfig
  setPrintConfig: (c: PrintConfig) => void
}

const defaultPrint: PrintConfig = {
  service: 'Print',
  pages: 1,
  copies: 1,
  paperSize: 'A4',
  color: 'Hitam Putih',
  binding: '-',
  notes: '',
}

const Ctx = createContext<AppCtx | null>(null)

const DEMO_ORDERS: Order[] = [
  {
    id: 'ORD-2025001',
    date: '28 Des 2025',
    items: [{ id: 1, name: 'Kaos UINMA', price: 95000, qty: 1, type: 'merchandise', img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=80&h=80&fit=crop' }],
    total: 105000,
    status: 'siap',
    method: 'Transfer BRI',
  },
  {
    id: 'ORD-2025002',
    date: '25 Des 2025',
    items: [{ id: 99, name: 'Print Skripsi (120 hal)', price: 36000, qty: 1, type: 'print' }],
    total: 41000,
    status: 'selesai',
    method: 'GoPay',
  },
]

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [cart, setCart] = useState<CartItem[]>([])
  const [orders, setOrders] = useState<Order[]>(DEMO_ORDERS)
  const [toasts, setToasts] = useState<Toast[]>([])
  const [uploadedFile, setUploadedFile] = useState<{ name: string; size: string } | null>(null)
  const [printConfig, setPrintConfig] = useState<PrintConfig>(defaultPrint)

  const addToCart = (item: CartItem) => {
    setCart(prev => {
      const ex = prev.find(c => c.id === item.id && c.size === item.size)
      if (ex) return prev.map(c => c.id === item.id && c.size === item.size ? { ...c, qty: c.qty + item.qty } : c)
      return [...prev, item]
    })
  }

  const removeFromCart = (id: number) => setCart(prev => prev.filter(c => c.id !== id))

  const updateQty = (id: number, qty: number) => {
    if (qty < 1) return removeFromCart(id)
    setCart(prev => prev.map(c => c.id === id ? { ...c, qty } : c))
  }

  const clearCart = () => setCart([])

  const addOrder = (o: Order) => setOrders(prev => [o, ...prev])

  const updateOrderStatus = (id: string, status: Order['status']) =>
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o))

  const showToast = (message: string, type: Toast['type'] = 'success') => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000)
  }

  return (
    <Ctx.Provider value={{
      user, setUser,
      cart, addToCart, removeFromCart, updateQty, clearCart,
      orders, addOrder, updateOrderStatus,
      toasts, showToast,
      uploadedFile, setUploadedFile,
      printConfig, setPrintConfig,
    }}>
      {children}
    </Ctx.Provider>
  )
}

export function useApp() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useApp must be inside AppProvider')
  return ctx
}
